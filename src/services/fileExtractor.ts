import mammoth from 'mammoth';

export interface ExtractedFileContent {
  mode: 'text' | 'media';
  text?: string;
  base64?: string;
  mimeType?: string;
  pageCount?: number;
}

function readAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error('Không thể đọc file.'));
    reader.readAsDataURL(file);
  });
}

async function extractPdfText(file: File): Promise<{ text: string; pageCount: number }> {
  const pdfjsLib = await import('pdfjs-dist');
  // Sử dụng worker bundled qua Vite URL để không phụ thuộc CDN khi chạy offline/sandbox
  if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
      'pdfjs-dist/build/pdf.worker.min.mjs',
      import.meta.url
    ).toString();
  }

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const pageTexts: string[] = [];

  for (let p = 1; p <= pdf.numPages; p++) {
    const page = await pdf.getPage(p);
    const content = await page.getTextContent();
    const strings = content.items
      .map((item) => ('str' in item ? item.str : ''))
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (strings) {
      pageTexts.push(`--- Trang ${p} ---\n${strings}`);
    }
  }

  return { text: pageTexts.join('\n\n'), pageCount: pdf.numPages };
}

export async function extractFileForAI(file: File): Promise<ExtractedFileContent> {
  const name = file.name.toLowerCase();
  const mime = file.type.toLowerCase();

  // 1. Word .docx
  if (name.endsWith('.docx') || mime.includes('wordprocessingml')) {
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    return { mode: 'text', text: result.value.trim() };
  }

  // 2. Plain text / markdown / csv
  if (name.endsWith('.txt') || name.endsWith('.md') || mime.startsWith('text/')) {
    const text = await file.text();
    return { mode: 'text', text: text.trim() };
  }

  // 3. Images
  if (mime.startsWith('image/') || /\.(png|jpe?g|webp|gif|bmp)$/i.test(name)) {
    const base64 = await readAsBase64(file);
    return {
      mode: 'media',
      base64,
      mimeType: mime || 'image/jpeg',
    };
  }

  // 4. PDF: thử trích xuất văn bản để hỗ trợ không giới hạn số trang/câu; nếu là PDF scan ảnh thì gửi trực tiếp dạng media
  if (name.endsWith('.pdf') || mime === 'application/pdf') {
    try {
      const { text, pageCount } = await extractPdfText(file);
      if (text.replace(/---\s*Trang\s*\d+\s*---/g, '').trim().length > 80) {
        return { mode: 'text', text, pageCount };
      }
    } catch {
      // fallback to multimodal media PDF
    }
    const base64 = await readAsBase64(file);
    return {
      mode: 'media',
      base64,
      mimeType: 'application/pdf',
    };
  }

  throw new Error('Định dạng file chưa được hỗ trợ. Hãy chọn .docx, .pdf, .txt hoặc file ảnh (.jpg, .png, .webp).');
}

/**
 * Chia văn bản lớn thành các đoạn hợp lý (~3200 ký tự) theo ranh giới dòng/câu để trích xuất không giới hạn số câu hỏi
 */
export function splitTextIntoChunks(text: string, maxChunkChars = 3200): string[] {
  const normalized = text.replace(/\r\n/g, '\n').trim();
  if (!normalized) return [];
  if (normalized.length <= maxChunkChars) return [normalized];

  const lines = normalized.split('\n');
  const chunks: string[] = [];
  let current = '';

  for (const line of lines) {
    if ((current + '\n' + line).length > maxChunkChars && current.trim().length > 0) {
      chunks.push(current.trim());
      current = line;
    } else {
      current = current ? `${current}\n${line}` : line;
    }
  }

  if (current.trim().length > 0) {
    chunks.push(current.trim());
  }

  return chunks;
}
