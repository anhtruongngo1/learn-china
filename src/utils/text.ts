/**
 * Chuẩn hóa Pinyin (bỏ dấu thanh điệu) & chuẩn hóa đáp án tiếng Trung khi chấm điểm
 */
const TONE_MAP: Record<string, string> = {
  ā: 'a', á: 'a', ǎ: 'a', à: 'a',
  ē: 'e', é: 'e', ě: 'e', è: 'e',
  ī: 'i', í: 'i', ǐ: 'i', ì: 'i',
  ō: 'o', ó: 'o', ǒ: 'o', ò: 'o',
  ū: 'u', ú: 'u', ǔ: 'u', ù: 'u',
  ǖ: 'v', ǘ: 'v', ǚ: 'v', ǜ: 'v', ü: 'v',
  Ā: 'a', Á: 'a', Ǎ: 'a', À: 'a',
  Ē: 'e', É: 'e', Ě: 'e', È: 'e',
  Ī: 'i', Í: 'i', Ǐ: 'i', Ì: 'i',
  Ō: 'o', Ó: 'o', Ǒ: 'o', Ò: 'o',
  Ū: 'u', Ú: 'u', Ǔ: 'u', Ù: 'u',
  Ǖ: 'v', Ǘ: 'v', Ǚ: 'v', Ǜ: 'v', Ü: 'v',
};

export function stripPinyinTones(input: string): string {
  return input
    .split('')
    .map((ch) => TONE_MAP[ch] ?? ch)
    .join('')
    .toLowerCase()
    .replace(/ü/g, 'u')
    .replace(/\s+/g, ' ')
    .trim();
}

export function stripVietnameseTones(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

export function normalizeAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    // Chuẩn hóa dấu câu Trung - Anh
    .replace(/[，、]/g, ',')
    .replace(/[。．]/g, '.')
    .replace(/[？]/g, '?')
    .replace(/[！]/g, '!')
    .replace(/[；]/g, ';')
    .replace(/[：]/g, ':')
    .replace(/[“”「」『』]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, ' ')
    // Loại bỏ khoảng trắng xung quanh chữ Hán
    .replace(/([\u4e00-\u9fff])\s+([\u4e00-\u9fff])/g, '$1$2')
    .replace(/([\u4e00-\u9fff])\s+([.,!?;:])/g, '$1$2')
    .replace(/[.,!?;:]+$/g, '')
    .trim();
}

export function checkAnswerMatch(userInput: string, correctAnswer: string, acceptedAnswers?: string[]): boolean {
  const normUser = normalizeAnswer(userInput);
  if (!normUser) return false;

  const candidates = [correctAnswer, ...(acceptedAnswers ?? [])];
  for (const cand of candidates) {
    const normCand = normalizeAnswer(cand);
    if (!normCand) continue;
    if (normUser === normCand) return true;
    // Cho phép khớp Pinyin không dấu thanh nếu người dùng gõ pinyin không dấu
    const noToneUser = stripPinyinTones(normUser).replace(/\s+/g, '');
    const noToneCand = stripPinyinTones(normCand).replace(/\s+/g, '');
    if (noToneUser && noToneUser === noToneCand && /^[a-z0-9]+$/.test(noToneCand)) {
      return true;
    }
  }
  return false;
}
