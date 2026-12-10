import type { BookNumber, ExerciseQuestion, HskLevel, QuestionType, VocabWord } from '../types';
import { stripPinyinTones } from '../utils/text';

export const DEFAULT_GEMINI_MODEL = 'gemini-3.5-flash-lite';

export const PRESET_GEMINI_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3.5-flash',
  'gemini-3.5-pro',
];

const FALLBACK_CHAIN = [
  'gemini-3.5-flash-lite',
  'gemini-3.5-flash',
  'gemini-3.5-pro',
  'gemini-2.5-flash-lite',
  'gemini-2.5-flash',
  'gemini-2.0-flash',
];

export function getEnvGeminiKey(): string {
  return (import.meta.env.VITE_GEMINI_API_KEY || '').trim();
}

export function resolveApiKey(userKey?: string): string {
  const trimmed = (userKey || '').trim();
  return trimmed || getEnvGeminiKey();
}

function buildModelQueue(primaryModel: string): string[] {
  const clean = primaryModel.replace(/^models\//, '').trim() || DEFAULT_GEMINI_MODEL;
  const set = new Set<string>([clean, ...FALLBACK_CHAIN]);
  return Array.from(set);
}

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

export async function listAvailableModels(apiKey: string): Promise<string[]> {
  const key = resolveApiKey(apiKey);
  if (!key) {
    throw new Error('Vui lòng nhập Gemini API Key trước khi tải danh sách model.');
  }
  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}`;
  const res = await fetch(url);
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Không thể tải danh sách model (HTTP ${res.status}): ${errText.slice(0, 180)}`);
  }
  const json = await res.json();
  const models: string[] = (json.models || [])
    .filter((m: { supportedGenerationMethods?: string[]; name?: string }) =>
      Array.isArray(m.supportedGenerationMethods) &&
      m.supportedGenerationMethods.includes('generateContent') &&
      typeof m.name === 'string' &&
      m.name.includes('gemini')
    )
    .map((m: { name: string }) => m.name.replace(/^models\//, ''));

  const merged = Array.from(new Set([...PRESET_GEMINI_MODELS, ...models]));
  return merged;
}

interface GeminiPart {
  text?: string;
  inlineData?: {
    mimeType: string;
    data: string;
  };
}

interface CallGeminiOptions {
  apiKey?: string;
  model?: string;
  parts: GeminiPart[];
  systemInstruction?: string;
  expectJson?: boolean;
  onStatus?: (msg: string) => void;
}

export async function callGeminiWithFallback(options: CallGeminiOptions): Promise<{ text: string; usedModel: string }> {
  const key = resolveApiKey(options.apiKey);
  if (!key) {
    throw new Error('Chưa có Gemini API Key. Vui lòng vào mục Cài đặt để nhập API Key hoặc cấu hình VITE_GEMINI_API_KEY.');
  }

  const queue = buildModelQueue(options.model || DEFAULT_GEMINI_MODEL);
  let lastError = 'Không thể kết nối tới Gemini API.';

  for (let mIdx = 0; mIdx < queue.length; mIdx++) {
    const modelName = queue[mIdx];
    const maxRetries = 2;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        if (mIdx > 0 && attempt === 0) {
          options.onStatus?.(`Model trước quá tải/không khả dụng, tự động chuyển sang ${modelName}...`);
        } else if (attempt > 0) {
          options.onStatus?.(`Đang thử lại ${modelName} (lần ${attempt + 1})...`);
        }

        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(key)}`;
        const body: Record<string, unknown> = {
          contents: [{ role: 'user', parts: options.parts }],
          generationConfig: {
            temperature: options.expectJson ? 0.4 : 0.65,
            ...(options.expectJson ? { responseMimeType: 'application/json' } : {}),
          },
        };
        if (options.systemInstruction) {
          body.systemInstruction = { parts: [{ text: options.systemInstruction }] };
        }

        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        });

        if (res.ok) {
          const data = await res.json();
          const text = data?.candidates?.[0]?.content?.parts
            ?.map((p: { text?: string }) => p.text || '')
            .join('\n')
            .trim();

          if (!text) {
            throw new Error('Gemini trả về phản hồi rỗng.');
          }
          return { text, usedModel: modelName };
        }

        const errBody = await res.text().catch(() => '');
        lastError = `HTTP ${res.status} (${modelName}): ${errBody.slice(0, 220)}`;

        // 503 (overloaded) / 429 (rate limit): retry with exponential backoff, then fallback
        if (res.status === 503 || res.status === 429) {
          if (attempt < maxRetries) {
            await sleep(900 * Math.pow(2, attempt));
            continue;
          }
          break; // move to next fallback model
        }

        // 404 (model not found on account/region): jump immediately to fallback model
        if (res.status === 404) {
          break;
        }

        // 400 / 401 / 403 -> invalid key or bad request, stop immediately
        if (res.status === 400 || res.status === 401 || res.status === 403) {
          throw new Error(`Lỗi xác thực hoặc yêu cầu Gemini (${res.status}): Kiểm tra lại API Key của bạn.`);
        }

        break;
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        lastError = msg;
        if (msg.includes('Lỗi xác thực')) {
          throw err;
        }
        if (attempt < maxRetries) {
          await sleep(800 * (attempt + 1));
          continue;
        }
      }
    }
  }

  throw new Error(`Đã thử retry & fallback nhưng không thành công. Chi tiết: ${lastError}`);
}

function safeParseJson<T>(raw: string): T {
  const cleaned = raw
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    const firstBrace = cleaned.indexOf('{');
    const firstBracket = cleaned.indexOf('[');
    const start =
      firstBrace === -1
        ? firstBracket
        : firstBracket === -1
          ? firstBrace
          : Math.min(firstBrace, firstBracket);
    const end = Math.max(cleaned.lastIndexOf('}'), cleaned.lastIndexOf(']'));
    if (start >= 0 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1)) as T;
    }
    throw new Error('Không thể phân tích dữ liệu JSON từ Gemini AI.');
  }
}

function normalizeAiQuestions(rawList: unknown[]): ExerciseQuestion[] {
  const validTypes: QuestionType[] = ['multiple_choice', 'fill_blank', 'error_correction', 'sentence_reorder'];
  const result: ExerciseQuestion[] = [];

  rawList.forEach((item, idx) => {
    if (!item || typeof item !== 'object') return;
    const obj = item as Record<string, unknown>;
    const rawType = String(obj.type || 'multiple_choice') as QuestionType;
    const type: QuestionType = validTypes.includes(rawType) ? rawType : 'multiple_choice';
    const prompt = String(obj.prompt || obj.question || '').trim();
    const correctAnswer = String(obj.correctAnswer || obj.answer || '').trim();
    if (!prompt || !correctAnswer) return;

    const options = Array.isArray(obj.options)
      ? obj.options.map((o) => String(o).trim()).filter(Boolean)
      : undefined;
    const words = Array.isArray(obj.words)
      ? obj.words.map((w) => String(w).trim()).filter(Boolean)
      : undefined;
    const acceptedAnswers = Array.isArray(obj.acceptedAnswers)
      ? obj.acceptedAnswers.map((a) => String(a).trim()).filter(Boolean)
      : undefined;

    result.push({
      id: `ai-q-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      type,
      prompt,
      promptZh: obj.promptZh ? String(obj.promptZh).trim() : undefined,
      promptPinyin: obj.promptPinyin ? String(obj.promptPinyin).trim() : undefined,
      options: type === 'multiple_choice' ? (options && options.length >= 2 ? options : [correctAnswer, 'Không có đáp án đúng']) : undefined,
      words: type === 'sentence_reorder' ? (words && words.length >= 2 ? words : correctAnswer.split(/\s+/)) : undefined,
      correctAnswer,
      acceptedAnswers,
      explanation: String(obj.explanation || 'Đáp án đúng theo ngữ pháp tiếng Trung chuẩn.').trim(),
      ttsText: String(obj.ttsText || obj.promptZh || correctAnswer).trim(),
    });
  });

  return result;
}

export async function generateExercisesWithAI(params: {
  apiKey?: string;
  model?: string;
  book?: BookNumber;
  hsk?: HskLevel;
  topic: string;
  count: number;
  types: QuestionType[];
  onStatus?: (msg: string) => void;
}): Promise<{ questions: ExerciseQuestion[]; usedModel: string }> {
  const systemInstruction = `Bạn là giáo viên Tiếng Trung chuyên sâu chuẩn HSK 3.0 mới (3 Bậc - 9 Cấp: HSK 1 đến HSK 9) và Giáo trình Hán ngữ cho người Việt.
Trả về JSON hợp lệ dạng object {"questions": [...]} KHÔNG kèm markdown.
Mỗi câu hỏi có cấu trúc:
{
  "type": "multiple_choice" | "fill_blank" | "error_correction" | "sentence_reorder",
  "prompt": "Đề bài bằng tiếng Việt (kèm chữ Hán nếu cần)",
  "promptZh": "Câu tiếng Trung chính (nếu có)",
  "promptPinyin": "Pinyin có dấu thanh điệu (nếu có)",
  "options": ["A...", "B...", "C...", "D..."] (chỉ dùng cho multiple_choice, KHÔNG ghi tiền tố A./B. vì giao diện tự gắn),
  "words": ["mảnh 1", "mảnh 2", ...] (chỉ dùng cho sentence_reorder, đã xáo trộn thứ tự),
  "correctAnswer": "Đáp án đúng chính xác (với multiple_choice phải trùng khớp 1 phần tử trong options; với sentence_reorder là câu hoàn chỉnh ghép từ words)",
  "acceptedAnswers": ["các biến thể đáp án chấp nhận được nếu có"],
  "explanation": "Giải thích chi tiết, dễ hiểu bằng tiếng Việt (có phân tích ngữ pháp & nghĩa)",
  "ttsText": "Câu hoặc cụm chữ Hán chuẩn để đọc phát âm zh-CN"
}`;

  const promptText = `Hãy tạo chính xác ${params.count} câu bài tập Tiếng Trung cho người Việt theo đúng khung chuẩn HSK 3.0 (9 cấp).
- Cấp độ mục tiêu: ${params.hsk ? `HSK ${params.hsk} (chuẩn HSK 3.0 — 9 cấp)` : ''} ${params.book ? `/ Giáo trình Hán ngữ Quyển ${params.book}` : ''}
- Chủ đề / Ngữ pháp trọng tâm: ${params.topic}
- Các dạng câu hỏi cần tạo (phân bổ đều): ${params.types.join(', ')}
- Yêu cầu: Chữ Hán giản thể chuẩn, Pinyin chuẩn dấu thanh, độ khó bám sát đúng cấp HSK 3.0 đã chọn, giải thích tiếng Việt rõ ràng.`;

  const { text, usedModel } = await callGeminiWithFallback({
    apiKey: params.apiKey,
    model: params.model,
    systemInstruction,
    parts: [{ text: promptText }],
    expectJson: true,
    onStatus: params.onStatus,
  });

  const parsed = safeParseJson<{ questions?: unknown[] } | unknown[]>(text);
  const arr = Array.isArray(parsed) ? parsed : parsed.questions || [];
  return { questions: normalizeAiQuestions(arr), usedModel };
}

export async function extractExercisesFromTextChunk(params: {
  apiKey?: string;
  model?: string;
  chunkText: string;
  chunkIndex: number;
  totalChunks: number;
  onStatus?: (msg: string) => void;
}): Promise<{ questions: ExerciseQuestion[]; usedModel: string }> {
  const systemInstruction = `Bạn là trợ lý trích xuất và chuẩn hóa bài tập Tiếng Trung từ tài liệu thô sang JSON chuẩn.
Hãy trích xuất TẤT CẢ các câu hỏi bài tập có trong đoạn văn bản được cung cấp (không bỏ sót, không tự bịa thêm câu ngoài tài liệu).
Trả về JSON dạng {"questions": [...]} với mỗi phần tử:
{
  "type": "multiple_choice" | "fill_blank" | "error_correction" | "sentence_reorder",
  "prompt": "Nội dung câu hỏi rõ ràng bằng tiếng Việt / tiếng Trung",
  "promptZh": "Câu chữ Hán nếu có",
  "promptPinyin": "Pinyin nếu có hoặc tự bổ sung cho dễ học",
  "options": ["đáp án 1", "đáp án 2", ...] (nếu là trắc nghiệm, bỏ ký tự A. B. C. D. đầu dòng),
  "words": ["từ 1", "từ 2", ...] (nếu là sắp xếp câu),
  "correctAnswer": "Đáp án đúng (nếu tài liệu không ghi đáp án, hãy tự giải chính xác theo tiếng Trung chuẩn)",
  "acceptedAnswers": ["các đáp án tương đương nếu có"],
  "explanation": "Giải thích ngắn gọn rõ ràng bằng tiếng Việt",
  "ttsText": "Đoạn chữ Hán để đọc phát âm"
}`;

  const { text, usedModel } = await callGeminiWithFallback({
    apiKey: params.apiKey,
    model: params.model,
    systemInstruction,
    parts: [
      {
        text: `Đoạn tài liệu ${params.chunkIndex + 1}/${params.totalChunks}:\n\n${params.chunkText}`,
      },
    ],
    expectJson: true,
    onStatus: params.onStatus,
  });

  const parsed = safeParseJson<{ questions?: unknown[] } | unknown[]>(text);
  const arr = Array.isArray(parsed) ? parsed : parsed.questions || [];
  return { questions: normalizeAiQuestions(arr), usedModel };
}

export async function extractExercisesFromMedia(params: {
  apiKey?: string;
  model?: string;
  base64Data: string;
  mimeType: string;
  fileName: string;
  onStatus?: (msg: string) => void;
}): Promise<{ questions: ExerciseQuestion[]; usedModel: string }> {
  const systemInstruction = `Bạn là chuyên gia OCR và chuẩn hóa bài tập Tiếng Trung từ ảnh chụp hoặc file PDF.
Trích xuất TẤT CẢ các câu hỏi có trong tài liệu sang JSON {"questions": [...]}.
Mỗi phần tử gồm: type ("multiple_choice" | "fill_blank" | "error_correction" | "sentence_reorder"), prompt, promptZh, promptPinyin, options (nếu trắc nghiệm), words (nếu sắp xếp câu), correctAnswer (tự giải chính xác nếu file chưa có đáp án), acceptedAnswers, explanation (tiếng Việt), ttsText.`;

  const { text, usedModel } = await callGeminiWithFallback({
    apiKey: params.apiKey,
    model: params.model,
    systemInstruction,
    parts: [
      {
        inlineData: {
          mimeType: params.mimeType,
          data: params.base64Data,
        },
      },
      {
        text: `Hãy trích xuất toàn bộ câu hỏi bài tập tiếng Trung trong tài liệu "${params.fileName}" sang định dạng JSON yêu cầu.`,
      },
    ],
    expectJson: true,
    onStatus: params.onStatus,
  });

  const parsed = safeParseJson<{ questions?: unknown[] } | unknown[]>(text);
  const arr = Array.isArray(parsed) ? parsed : parsed.questions || [];
  return { questions: normalizeAiQuestions(arr), usedModel };
}

export async function explainQuestionWithAI(params: {
  apiKey?: string;
  model?: string;
  question: ExerciseQuestion;
  userAnswer?: string;
  onStatus?: (msg: string) => void;
}): Promise<{ explanation: string; usedModel: string }> {
  const prompt = `Hãy giải thích chi tiết, dễ hiểu bằng tiếng Việt cho câu bài tập Tiếng Trung sau:
- Dạng câu hỏi: ${params.question.type}
- Đề bài: ${params.question.prompt}
${params.question.promptZh ? `- Câu tiếng Trung: ${params.question.promptZh}` : ''}
${params.question.options ? `- Các lựa chọn: ${params.question.options.join(' | ')}` : ''}
- Đáp án đúng: ${params.question.correctAnswer}
${params.userAnswer ? `- Đáp án người học đã chọn/nhập: ${params.userAnswer}` : ''}

Yêu cầu trình bày ngắn gọn, rõ ràng gồm:
1. Phân tích nghĩa & cấu trúc ngữ pháp của câu (kèm Pinyin).
2. Vì sao đáp án đúng là chính xác (và vì sao đáp án sai hay bị nhầm).
3. Cho thêm 1 câu ví dụ tương tự (Chữ Hán + Pinyin + Nghĩa tiếng Việt).`;

  const { text, usedModel } = await callGeminiWithFallback({
    apiKey: params.apiKey,
    model: params.model,
    parts: [{ text: prompt }],
    expectJson: false,
    onStatus: params.onStatus,
  });

  return { explanation: text, usedModel };
}

export async function generateVocabWithAI(params: {
  apiKey?: string;
  model?: string;
  topic: string;
  book: BookNumber;
  hsk: HskLevel;
  count: number;
  existingHanzi: string[];
  onStatus?: (msg: string) => void;
}): Promise<{ words: VocabWord[]; usedModel: string }> {
  const systemInstruction = `Bạn là chuyên gia biên soạn từ vựng Tiếng Trung theo khung chuẩn HSK 3.0 (9 cấp: HSK 1–9) cho người Việt.
Trả về JSON dạng {"words": [...]} gồm các từ mới (KHÔNG trùng danh sách từ đã có).
Mỗi phần tử:
{
  "hanzi": "Chữ Hán giản thể",
  "pinyin": "Pinyin chuẩn có dấu thanh",
  "hanViet": "Âm Hán Việt viết hoa chữ đầu",
  "pos": "Danh từ | Động từ | Tính từ | Phó từ | Giới từ | Liên từ | Lượng từ | Thành ngữ",
  "meaning": "Nghĩa tiếng Việt rõ ràng",
  "example": {
    "hanzi": "Câu ví dụ tự nhiên có chứa từ này",
    "pinyin": "Pinyin của câu ví dụ",
    "meaning": "Nghĩa tiếng Việt của câu ví dụ"
  }
}`;

  const avoidSample = params.existingHanzi.slice(0, 60).join(', ');
  const { text, usedModel } = await callGeminiWithFallback({
    apiKey: params.apiKey,
    model: params.model,
    systemInstruction,
    parts: [
      {
        text: `Tạo ${params.count} từ vựng Tiếng Trung chủ đề "${params.topic}", trình độ chuẩn HSK 3.0 cấp HSK ${params.hsk} (nhóm 1–9 cấp). Tránh lặp các từ: ${avoidSample}`,
      },
    ],
    expectJson: true,
    onStatus: params.onStatus,
  });

  const parsed = safeParseJson<{ words?: Array<Record<string, unknown>> }>(text);
  const rawWords = parsed.words || [];
  const words: VocabWord[] = rawWords
    .filter((w) => w.hanzi && w.pinyin && w.meaning)
    .map((w, i) => {
      const ex = (w.example || {}) as Record<string, string>;
      const pinyin = String(w.pinyin).trim();
      return {
        id: `custom-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
        hanzi: String(w.hanzi).trim(),
        pinyin,
        pinyinPlain: stripPinyinTones(pinyin),
        hanViet: String(w.hanViet || '—').trim(),
        pos: String(w.pos || 'Danh từ').trim(),
        book: params.book,
        lesson: 1,
        hsk: params.hsk,
        topic: params.topic,
        meaning: String(w.meaning).trim(),
        example: {
          hanzi: String(ex.hanzi || `${w.hanzi}。`).trim(),
          pinyin: String(ex.pinyin || pinyin).trim(),
          meaning: String(ex.meaning || w.meaning).trim(),
        },
        isCustom: true,
      };
    });

  return { words, usedModel };
}
