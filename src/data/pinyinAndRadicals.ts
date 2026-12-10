export interface PinyinSound {
  symbol: string;
  group: string;
  guideVi: string;
  exampleZh: string;
  examplePinyin: string;
  exampleMeaning: string;
  ttsText: string;
}

export interface ToneInfo {
  number: number;
  name: string;
  mark: string;
  pitch: string;
  description: string;
  exampleZh: string;
  examplePinyin: string;
  exampleMeaning: string;
}

export interface RadicalInfo {
  char: string;
  variant?: string;
  pinyin: string;
  hanViet: string;
  meaning: string;
  strokes: number;
  examples: string[];
}

export interface StrokeInfo {
  nameZh: string;
  namePinyin: string;
  nameVi: string;
  symbol: string;
  direction: string;
  exampleZh: string;
}

// 21 Thanh mẫu (Phụ âm đầu)
export const INITIALS: PinyinSound[] = [
  { symbol: 'b', group: 'Âm hai môi', guideVi: 'Đọc gần giống "p" tiếng Việt (không bật hơi)', exampleZh: '爸爸', examplePinyin: 'bàba', exampleMeaning: 'Bố', ttsText: '波，爸爸' },
  { symbol: 'p', group: 'Âm hai môi', guideVi: 'Bật hơi mạnh từ hai môi (gần giống "p" bật hơi)', exampleZh: '朋友', examplePinyin: 'péngyou', exampleMeaning: 'Bạn bè', ttsText: '坡，朋友' },
  { symbol: 'm', group: 'Âm hai môi', guideVi: 'Giống "m" tiếng Việt', exampleZh: '妈妈', examplePinyin: 'māma', exampleMeaning: 'Mẹ', ttsText: '摸，妈妈' },
  { symbol: 'f', group: 'Âm môi răng', guideVi: 'Giống "ph" tiếng Việt', exampleZh: '饭店', examplePinyin: 'fàndiàn', exampleMeaning: 'Nhà hàng', ttsText: '佛，饭店' },

  { symbol: 'd', group: 'Âm đầu lưỡi giữa', guideVi: 'Giống "t" tiếng Việt (không bật hơi)', exampleZh: '大家', examplePinyin: 'dàjiā', exampleMeaning: 'Mọi người', ttsText: '得，大家' },
  { symbol: 't', group: 'Âm đầu lưỡi giữa', guideVi: 'Giống "th" tiếng Việt, bật hơi mạnh', exampleZh: '同学', examplePinyin: 'tóngxué', exampleMeaning: 'Bạn học', ttsText: '特，同学' },
  { symbol: 'n', group: 'Âm đầu lưỡi giữa', guideVi: 'Giống "n" tiếng Việt', exampleZh: '你好', examplePinyin: 'nǐ hǎo', exampleMeaning: 'Xin chào', ttsText: '讷，你好' },
  { symbol: 'l', group: 'Âm đầu lưỡi giữa', guideVi: 'Giống "l" tiếng Việt', exampleZh: '老师', examplePinyin: 'lǎoshī', exampleMeaning: 'Thầy/cô giáo', ttsText: '勒，老师' },

  { symbol: 'g', group: 'Âm cuống lưỡi', guideVi: 'Giống "c/k" tiếng Việt (không bật hơi)', exampleZh: '哥哥', examplePinyin: 'gēge', exampleMeaning: 'Anh trai', ttsText: '哥，哥哥' },
  { symbol: 'k', group: 'Âm cuống lưỡi', guideVi: 'Giống "kh" tiếng Việt, bật hơi mạnh từ cuống họng', exampleZh: '咖啡', examplePinyin: 'kāfēi', exampleMeaning: 'Cà phê', ttsText: '科，咖啡' },
  { symbol: 'h', group: 'Âm cuống lưỡi', guideVi: 'Giữa "h" và "kh" nhẹ tiếng Việt', exampleZh: '汉语', examplePinyin: 'Hànyǔ', exampleMeaning: 'Tiếng Hán', ttsText: '喝，汉语' },

  { symbol: 'j', group: 'Âm mặt lưỡi', guideVi: 'Đọc gần giống "ch" nhẹ, môi dẹt, không bật hơi', exampleZh: '姐姐', examplePinyin: 'jiějie', exampleMeaning: 'Chị gái', ttsText: '鸡，姐姐' },
  { symbol: 'q', group: 'Âm mặt lưỡi', guideVi: 'Giống "j" nhưng bật hơi mạnh, môi dẹt', exampleZh: '请问', examplePinyin: 'qǐngwèn', exampleMeaning: 'Xin hỏi', ttsText: '七，请问' },
  { symbol: 'x', group: 'Âm mặt lưỡi', guideVi: 'Giống "x" tiếng Việt nhẹ, mặt lưỡi áp gần vòm', exampleZh: '谢谢', examplePinyin: 'xièxie', exampleMeaning: 'Cảm ơn', ttsText: '西，谢谢' },

  { symbol: 'zh', group: 'Âm đầu lưỡi sau (uốn lưỡi)', guideVi: 'Uốn đầu lưỡi lên vòm miệng, đọc gần giống "tr" (không bật hơi)', exampleZh: '中国', examplePinyin: 'Zhōngguó', exampleMeaning: 'Trung Quốc', ttsText: '知，中国' },
  { symbol: 'ch', group: 'Âm đầu lưỡi sau (uốn lưỡi)', guideVi: 'Uốn lưỡi như "zh" nhưng bật hơi mạnh', exampleZh: '吃饭', examplePinyin: 'chīfàn', exampleMeaning: 'Ăn cơm', ttsText: '吃，吃饭' },
  { symbol: 'sh', group: 'Âm đầu lưỡi sau (uốn lưỡi)', guideVi: 'Uốn lưỡi đọc giống "s" nặng tiếng Việt', exampleZh: '书本', examplePinyin: 'shūběn', exampleMeaning: 'Sách vở', ttsText: '诗，书本' },
  { symbol: 'r', group: 'Âm đầu lưỡi sau (uốn lưỡi)', guideVi: 'Uốn lưỡi giống "d/r" nhẹ, dây thanh rung, không rung đầu lưỡi', exampleZh: '认识', examplePinyin: 'rènshi', exampleMeaning: 'Quen biết', ttsText: '日，认识' },

  { symbol: 'z', group: 'Âm đầu lưỡi trước (thẳng lưỡi)', guideVi: 'Đầu lưỡi chạm sau răng cửa trên, đọc giống "ch" dẹt không bật hơi', exampleZh: '再见', examplePinyin: 'zàijiàn', exampleMeaning: 'Tạm biệt', ttsText: '资，再见' },
  { symbol: 'c', group: 'Âm đầu lưỡi trước (thẳng lưỡi)', guideVi: 'Như "z" nhưng bật hơi mạnh ra kẽ răng', exampleZh: '菜单', examplePinyin: 'càidān', exampleMeaning: 'Thực đơn', ttsText: '雌，菜单' },
  { symbol: 's', group: 'Âm đầu lưỡi trước (thẳng lưỡi)', guideVi: 'Giống "x" thẳng lưỡi, thoát hơi nhẹ qua kẽ răng', exampleZh: '宿舍', examplePinyin: 'sùshè', exampleMeaning: 'Ký túc xá', ttsText: '思，宿舍' },
];

// 36 Vận mẫu (6 đơn + 13 kép + 16 mũi + er)
export const FINALS: PinyinSound[] = [
  // 6 Vận mẫu đơn
  { symbol: 'a', group: 'Vận mẫu đơn', guideVi: 'Đọc giống "a" tiếng Việt, mở miệng rộng', exampleZh: '大', examplePinyin: 'dà', exampleMeaning: 'To, lớn', ttsText: '啊，大' },
  { symbol: 'o', group: 'Vận mẫu đơn', guideVi: 'Môi tròn, đọc gần giống "uô/ô"', exampleZh: '我', examplePinyin: 'wǒ', exampleMeaning: 'Tôi', ttsText: '喔，我' },
  { symbol: 'e', group: 'Vận mẫu đơn', guideVi: 'Đọc giống "ơ" pha nhẹ "ưa" tiếng Việt', exampleZh: '喝', examplePinyin: 'hē', exampleMeaning: 'Uống', ttsText: '鹅，喝' },
  { symbol: 'i', group: 'Vận mẫu đơn', guideVi: 'Giống "i"; riêng sau z/c/s/zh/ch/sh/r đọc thành âm "ư"', exampleZh: '一', examplePinyin: 'yī', exampleMeaning: 'Số một', ttsText: '衣，一' },
  { symbol: 'u', group: 'Vận mẫu đơn', guideVi: 'Giống "u" tròn môi', exampleZh: '五', examplePinyin: 'wǔ', exampleMeaning: 'Số năm', ttsText: '乌，五' },
  { symbol: 'ü', group: 'Vận mẫu đơn', guideVi: 'Chu môi tròn như "u" nhưng phát âm "i" (giống "uy" tròn môi)', exampleZh: '鱼', examplePinyin: 'yú', exampleMeaning: 'Con cá', ttsText: '迂，鱼' },

  // 13 Vận mẫu kép
  { symbol: 'ai', group: 'Vận mẫu kép', guideVi: 'Đọc giống "ai" tiếng Việt', exampleZh: '买', examplePinyin: 'mǎi', exampleMeaning: 'Mua', ttsText: '哀，买' },
  { symbol: 'ei', group: 'Vận mẫu kép', guideVi: 'Đọc giống "ây" tiếng Việt', exampleZh: '杯', examplePinyin: 'bēi', exampleMeaning: 'Cái ly', ttsText: '诶，杯' },
  { symbol: 'ao', group: 'Vận mẫu kép', guideVi: 'Đọc giống "ao" tiếng Việt', exampleZh: '好', examplePinyin: 'hǎo', exampleMeaning: 'Tốt', ttsText: '熬，好' },
  { symbol: 'ou', group: 'Vận mẫu kép', guideVi: 'Đọc giống "âu" tiếng Việt', exampleZh: '口', examplePinyin: 'kǒu', exampleMeaning: 'Miệng', ttsText: '欧，口' },
  { symbol: 'ia', group: 'Vận mẫu kép', guideVi: 'Đọc lướt "i-a"', exampleZh: '家', examplePinyin: 'jiā', exampleMeaning: 'Nhà', ttsText: '呀，家' },
  { symbol: 'ie', group: 'Vận mẫu kép', guideVi: 'Đọc gần giống "i-ê"', exampleZh: '写', examplePinyin: 'xiě', exampleMeaning: 'Viết', ttsText: '耶，写' },
  { symbol: 'ua', group: 'Vận mẫu kép', guideVi: 'Đọc giống "oa"', exampleZh: '花', examplePinyin: 'huā', exampleMeaning: 'Hoa', ttsText: '蛙，花' },
  { symbol: 'uo', group: 'Vận mẫu kép', guideVi: 'Đọc giống "ua/uô"', exampleZh: '说', examplePinyin: 'shuō', exampleMeaning: 'Nói', ttsText: '窝，说' },
  { symbol: 'üe', group: 'Vận mẫu kép', guideVi: 'Đọc "ü" lướt sang "ê" (viết ue sau j/q/x/y)', exampleZh: '月', examplePinyin: 'yuè', exampleMeaning: 'Tháng', ttsText: '约，月' },
  { symbol: 'iao', group: 'Vận mẫu kép', guideVi: 'Đọc giống "i-eo / iêu"', exampleZh: '小', examplePinyin: 'xiǎo', exampleMeaning: 'Nhỏ', ttsText: '腰，小' },
  { symbol: 'iu (iou)', group: 'Vận mẫu kép', guideVi: 'Đọc giống "iêu" (lược o khi ghép phụ âm)', exampleZh: '六', examplePinyin: 'liù', exampleMeaning: 'Số sáu', ttsText: '优，六' },
  { symbol: 'uai', group: 'Vận mẫu kép', guideVi: 'Đọc giống "oai"', exampleZh: '快', examplePinyin: 'kuài', exampleMeaning: 'Nhanh', ttsText: '歪，快' },
  { symbol: 'ui (uei)', group: 'Vận mẫu kép', guideVi: 'Đọc giống "uây" (lược e khi ghép phụ âm)', exampleZh: '水', examplePinyin: 'shuǐ', exampleMeaning: 'Nước', ttsText: '威，水' },

  // 16 Vận mẫu mũi
  { symbol: 'an', group: 'Vận mẫu mũi trước', guideVi: 'Đọc giống "an" tiếng Việt', exampleZh: '看', examplePinyin: 'kàn', exampleMeaning: 'Xem', ttsText: '安，看' },
  { symbol: 'en', group: 'Vận mẫu mũi trước', guideVi: 'Đọc giống "ân" tiếng Việt', exampleZh: '人', examplePinyin: 'rén', exampleMeaning: 'Người', ttsText: '恩，人' },
  { symbol: 'in', group: 'Vận mẫu mũi trước', guideVi: 'Đọc giống "in" tiếng Việt', exampleZh: '新', examplePinyin: 'xīn', exampleMeaning: 'Mới', ttsText: '因，新' },
  { symbol: 'un (uen)', group: 'Vận mẫu mũi trước', guideVi: 'Đọc giống "uân"', exampleZh: '春', examplePinyin: 'chūn', exampleMeaning: 'Mùa xuân', ttsText: '温，春' },
  { symbol: 'ün', group: 'Vận mẫu mũi trước', guideVi: 'Đọc "ü + n" (viết un sau j/q/x/y)', exampleZh: '云', examplePinyin: 'yún', exampleMeaning: 'Mây', ttsText: '晕，云' },
  { symbol: 'ian', group: 'Vận mẫu mũi trước', guideVi: 'Đọc giống "iên" tiếng Việt', exampleZh: '天', examplePinyin: 'tiān', exampleMeaning: 'Trời, ngày', ttsText: '烟，天' },
  { symbol: 'uan', group: 'Vận mẫu mũi trước', guideVi: 'Đọc giống "oan"', exampleZh: '晚', examplePinyin: 'wǎn', exampleMeaning: 'Muộn, tối', ttsText: '弯，晚' },
  { symbol: 'üan', group: 'Vận mẫu mũi trước', guideVi: 'Đọc "ü + en" (viết uan sau j/q/x/y)', exampleZh: '远', examplePinyin: 'yuǎn', exampleMeaning: 'Xa', ttsText: '冤，远' },

  { symbol: 'ang', group: 'Vận mẫu mũi sau', guideVi: 'Đọc giống "ang" ngân sâu trong khoang mũi', exampleZh: '忙', examplePinyin: 'máng', exampleMeaning: 'Bận', ttsText: '昂，忙' },
  { symbol: 'eng', group: 'Vận mẫu mũi sau', guideVi: 'Đọc giống "âng" ngân mũi sau', exampleZh: '冷', examplePinyin: 'lěng', exampleMeaning: 'Lạnh', ttsText: '亨，冷' },
  { symbol: 'ing', group: 'Vận mẫu mũi sau', guideVi: 'Đọc giống "ing/inh" nhẹ ngân mũi', exampleZh: '听', examplePinyin: 'tīng', exampleMeaning: 'Nghe', ttsText: '英，听' },
  { symbol: 'ong', group: 'Vận mẫu mũi sau', guideVi: 'Đọc giống "ung/ông" tròn môi', exampleZh: '东', examplePinyin: 'dōng', exampleMeaning: 'Phía Đông', ttsText: '翁，东' },
  { symbol: 'iang', group: 'Vận mẫu mũi sau', guideVi: 'Đọc giống "i-ang"', exampleZh: '想', examplePinyin: 'xiǎng', exampleMeaning: 'Muốn, nhớ', ttsText: '央，想' },
  { symbol: 'uang', group: 'Vận mẫu mũi sau', guideVi: 'Đọc giống "oang"', exampleZh: '黄', examplePinyin: 'huáng', exampleMeaning: 'Màu vàng', ttsText: '汪，黄' },
  { symbol: 'ueng', group: 'Vận mẫu mũi sau', guideVi: 'Đọc giống "uâng" (đứng độc lập viết weng)', exampleZh: '翁', examplePinyin: 'wēng', exampleMeaning: 'Ông lão', ttsText: '翁' },
  { symbol: 'iong', group: 'Vận mẫu mũi sau', guideVi: 'Đọc giống "i-ung"', exampleZh: '用', examplePinyin: 'yòng', exampleMeaning: 'Dùng', ttsText: '拥，用' },

  // Âm cuốn lưỡi
  { symbol: 'er', group: 'Vận mẫu cuốn lưỡi', guideVi: 'Đọc "ơ" đồng thời cuộn đầu lưỡi ngược lên trên', exampleZh: '二', examplePinyin: 'èr', exampleMeaning: 'Số hai', ttsText: '儿，二' },
];

export const TONES: ToneInfo[] = [
  {
    number: 1,
    name: 'Thanh 1 (Âm bình)',
    mark: 'ā (55)',
    pitch: 'Cao và ngang đều (5→5)',
    description: 'Giọng cao, kéo đều, ngang bằng không lên xuống — gần giống thanh ngang tiếng Việt nhưng đọc cao và căng hơn một chút.',
    exampleZh: '妈',
    examplePinyin: 'mā',
    exampleMeaning: 'Mẹ',
  },
  {
    number: 2,
    name: 'Thanh 2 (Dương bình)',
    mark: 'á (35)',
    pitch: 'Đi lên cao (3→5)',
    description: 'Đọc từ tầm trung vuốt thẳng lên cao, giống thanh sắc tiếng Việt nhưng nhẹ và mượt hơn.',
    exampleZh: '麻',
    examplePinyin: 'má',
    exampleMeaning: 'Cây gai / tê',
  },
  {
    number: 3,
    name: 'Thanh 3 (Thượng thanh)',
    mark: 'ǎ (214)',
    pitch: 'Xuống thấp rồi đi lên (2→1→4)',
    description: 'Xuống thấp tận đáy họng rồi mới kéo lên (giống thanh hỏi tiếng Việt). Khi ghép với âm khác thường chỉ đọc nửa thanh 3 (2→1).',
    exampleZh: '马',
    examplePinyin: 'mǎ',
    exampleMeaning: 'Con ngựa',
  },
  {
    number: 4,
    name: 'Thanh 4 (Khứ thanh)',
    mark: 'à (51)',
    pitch: 'Đổ dốc nhanh từ cao xuống thấp (5→1)',
    description: 'Đọc mạnh, dứt khoát từ rất cao tụt thẳng xuống thấp — dứt khoát như khi ra lệnh.',
    exampleZh: '骂',
    examplePinyin: 'mà',
    exampleMeaning: 'Mắng',
  },
  {
    number: 0,
    name: 'Thanh nhẹ (Khinh thanh)',
    mark: 'a',
    pitch: 'Nhẹ, ngắn, không ghi dấu',
    description: 'Đọc rất nhẹ và ngắn, cao độ phụ thuộc vào thanh điệu của âm tiết đứng ngay trước nó.',
    exampleZh: '吗',
    examplePinyin: 'ma',
    exampleMeaning: 'Không? (trợ từ)',
  },
];

export const TONE_SANDHI_RULES = [
  {
    title: 'Biến điệu của hai thanh 3 liền nhau (3 + 3 → 2 + 3)',
    summary: 'Khi hai âm tiết mang thanh 3 đứng sát nhau, âm tiết thứ nhất đọc thành thanh 2 (khi viết Pinyin vẫn giữ nguyên thanh 3).',
    examples: [
      { zh: '你好', written: 'nǐ hǎo', spoken: 'ní hǎo', meaning: 'Xin chào' },
      { zh: '很远', written: 'hěn yuǎn', spoken: 'hén yuǎn', meaning: 'Rất xa' },
      { zh: '水果', written: 'shuǐguǒ', spoken: 'shuíguǒ', meaning: 'Hoa quả' },
    ],
  },
  {
    title: 'Biến điệu của ba thanh 3 liền nhau (3 + 3 + 3)',
    summary: 'Tùy theo cấu trúc từ vựng: dạng (2+1) đọc thành 2 + 2 + 3; dạng (1+2) đọc thành nửa 3 + 2 + 3.',
    examples: [
      { zh: '展览馆', written: 'zhǎnlǎnguǎn (2+1)', spoken: 'zhánlánguǎn (2-2-3)', meaning: 'Nhà triển lãm' },
      { zh: '我很好', written: 'wǒ hěn hǎo (1+2)', spoken: 'wǒ hén hǎo (½3-2-3)', meaning: 'Tôi rất khỏe' },
    ],
  },
  {
    title: 'Biến điệu của “不” (bù)',
    summary: 'Âm gốc của 不 là thanh 4 (bù). Khi đứng trước một âm tiết thanh 4 khác, 不 biến thành thanh 2 (bú). Trước thanh 1, 2, 3 giữ nguyên bù.',
    examples: [
      { zh: '不是', written: 'bù shì', spoken: 'bú shì', meaning: 'Không phải' },
      { zh: '不去', written: 'bù qù', spoken: 'bú qù', meaning: 'Không đi' },
      { zh: '不好', written: 'bù hǎo', spoken: 'bù hǎo (giữ nguyên)', meaning: 'Không tốt' },
    ],
  },
  {
    title: 'Biến điệu của “一” (yī)',
    summary: 'Đứng độc lập/đếm số/số thứ tự đọc thanh 1 (yī). Trước thanh 4 đọc thành thanh 2 (yí). Trước thanh 1, 2, 3 đọc thành thanh 4 (yì).',
    examples: [
      { zh: '第一', written: 'dì-yī', spoken: 'dì-yī (số thứ tự)', meaning: 'Thứ nhất' },
      { zh: '一个', written: 'yī gè', spoken: 'yí gè (trước thanh 4)', meaning: 'Một cái' },
      { zh: '一天', written: 'yī tiān', spoken: 'yì tiān (trước thanh 1)', meaning: 'Một ngày' },
      { zh: '一年', written: 'yī nián', spoken: 'yì nián (trước thanh 2)', meaning: 'Một năm' },
      { zh: '一本', written: 'yī běn', spoken: 'yì běn (trước thanh 3)', meaning: 'Một cuốn' },
    ],
  },
];

export const PINYIN_WRITING_RULES = [
  {
    title: 'Thứ tự ưu tiên đánh dấu thanh điệu: a → o → e → i → u → ü',
    detail: 'Dấu thanh luôn đặt trên nguyên âm đứng trước theo thứ tự a, o, e, i, u, ü. Riêng cặp iu và ui thì đánh dấu vào nguyên âm đứng sau (liù, shuǐ). Khi đánh dấu trên i phải bỏ dấu chấm (nǐ).',
  },
  {
    title: 'Bỏ hai dấu chấm trên “ü” sau j, q, x, y',
    detail: 'Vì j, q, x, y không bao giờ đi với “u” nên khi ghép với ü, üe, üan, ün sẽ lược bỏ hai dấu chấm: ju, qu, xu, yu, jue, quan, xun (đọc vẫn tròn môi như ü). Sau n và l vẫn giữ nguyên ü (nǚ, lǜ).',
  },
  {
    title: 'Quy tắc thêm y / w khi âm tiết không có thanh mẫu',
    detail: 'Vận mẫu bắt đầu bằng i → thêm y (in→yin, ing→ying) hoặc đổi i thành y (ia→ya, ian→yan). Bắt đầu bằng u → thêm w (u→wu) hoặc đổi u thành w (ua→wa, uo→wo). Bắt đầu bằng ü → thêm y và bỏ hai chấm (ü→yu, üe→yue).',
  },
  {
    title: 'Lược viết 3 vận mẫu kép khi ghép thanh mẫu',
    detail: 'iou → iu (liù), uei → ui (shuǐ), uen → un (chūn). Khi không có thanh mẫu phía trước thì viết đầy đủ dạng you, wei, wen.',
  },
  {
    title: 'Dấu cách âm (’)',
    detail: 'Khi âm tiết bắt đầu bằng a, o, e đứng ngay sau âm tiết khác dễ gây nhầm lẫn cách ngắt âm, cần thêm dấu phẩy trên: 西安 (Xī’ān), 平安 (píng’ān), 女儿 (nǚ’ér).',
  },
];

// 80 Bộ thủ tiếng Trung thông dụng cốt lõi nhất
export const RADICALS: RadicalInfo[] = [
  { char: '一', pinyin: 'yī', hanViet: 'Nhất', meaning: 'Số một, ngang', strokes: 1, examples: ['三', '上', '下', '天'] },
  { char: '丨', pinyin: 'gǔn', hanViet: 'Cổn', meaning: 'Nét sổ thẳng', strokes: 1, examples: ['中', '丰', '串'] },
  { char: '丶', pinyin: 'zhǔ', hanViet: 'Chủ', meaning: 'Nét chấm', strokes: 1, examples: ['主', '义', '为'] },
  { char: '丿', pinyin: 'piě', hanViet: 'Phiệt', meaning: 'Nét phẩy', strokes: 1, examples: ['久', '么', '乒'] },
  { char: '乙', variant: '乛', pinyin: 'yǐ', hanViet: 'Ất', meaning: 'Vị trí thứ hai', strokes: 1, examples: ['九', '也', '习'] },
  { char: '人', variant: '亻', pinyin: 'rén', hanViet: 'Nhân', meaning: 'Con người', strokes: 2, examples: ['你', '他', '们', '休', '住'] },
  { char: '儿', pinyin: 'ér', hanViet: 'Nhi', meaning: 'Trẻ con, con trai', strokes: 2, examples: ['元', '先', '光', '克'] },
  { char: '入', pinyin: 'rù', hanViet: 'Nhập', meaning: 'Đi vào', strokes: 2, examples: ['全', '内', '两'] },
  { char: '八', variant: '丷', pinyin: 'bā', hanViet: 'Bát', meaning: 'Số tám, chia tách', strokes: 2, examples: ['公', '六', '共', '兴'] },
  { char: '几', pinyin: 'jǐ', hanViet: 'Kỷ', meaning: 'Cái bàn nhỏ, mấy', strokes: 2, examples: ['机', '风', '凡', '亮'] },
  { char: '刀', variant: '刂', pinyin: 'dāo', hanViet: 'Đao', meaning: 'Con dao, cắt', strokes: 2, examples: ['分', '切', '到', '别', '利'] },
  { char: '力', pinyin: 'lì', hanViet: 'Lực', meaning: 'Sức lực', strokes: 2, examples: ['办', '功', '加', '动', '助'] },
  { char: '十', pinyin: 'shí', hanViet: 'Thập', meaning: 'Số mười, đầy đủ', strokes: 2, examples: ['千', '半', '南', '协'] },
  { char: '厂', pinyin: 'chǎng', hanViet: 'Hán / Xưởng', meaning: 'Sườn núi, nhà xưởng', strokes: 2, examples: ['厅', '历', '压', '原', '厚'] },
  { char: '又', pinyin: 'yòu', hanViet: 'Hựu', meaning: 'Bàn tay phải, lại nữa', strokes: 2, examples: ['友', '双', '反', '发', '取'] },
  { char: '冫', pinyin: 'bīng', hanViet: 'Băng', meaning: 'Nước đá, lạnh', strokes: 2, examples: ['冷', '冰', '凉', '冬', '准'] },
  { char: '冖', pinyin: 'mì', hanViet: 'Mịch', meaning: 'Trùm lên, che đậy', strokes: 2, examples: ['写', '军', '农', '冠'] },
  { char: '讠', variant: '言', pinyin: 'yán', hanViet: 'Ngôn', meaning: 'Lời nói, ngôn ngữ', strokes: 2, examples: ['说', '话', '请', '谢', '语', '认'] },
  { char: '阝', variant: '阜 / 邑', pinyin: 'fù / yì', hanViet: 'Phụ / Ấp', meaning: 'Trái: gò đất; Phải: vùng đất', strokes: 2, examples: ['院', '阳', '陈', '都', '邮', '那'] },
  { char: '口', pinyin: 'kǒu', hanViet: 'Khẩu', meaning: 'Cái miệng, lời nói, ăn uống', strokes: 3, examples: ['吃', '喝', '叫', '问', '吗', '听'] },
  { char: '囗', pinyin: 'wéi', hanViet: 'Vi', meaning: 'Vây quanh, bao bọc', strokes: 3, examples: ['国', '回', '园', '因', '图'] },
  { char: '土', pinyin: 'tǔ', hanViet: 'Thổ', meaning: 'Đất đai', strokes: 3, examples: ['地', '在', '坐', '城', '场'] },
  { char: '大', pinyin: 'dà', hanViet: 'Đại', meaning: 'To lớn', strokes: 3, examples: ['天', '太', '夫', '奇', '奖'] },
  { char: '女', pinyin: 'nǚ', hanViet: 'Nữ', meaning: 'Phụ nữ, con gái', strokes: 3, examples: ['好', '妈', '姐', '妹', '她', '姓'] },
  { char: '子', pinyin: 'zǐ', hanViet: 'Tử', meaning: 'Con cái, hạt', strokes: 3, examples: ['学', '字', '孩', '孙', '存'] },
  { char: '宀', pinyin: 'mián', hanViet: 'Miên', meaning: 'Mái nhà, che chở', strokes: 3, examples: ['家', '安', '完', '室', '客', '宿'] },
  { char: '寸', pinyin: 'cùn', hanViet: 'Thốn', meaning: 'Đơn vị tấc, bàn tay', strokes: 3, examples: ['对', '时', '封', '导', '尊'] },
  { char: '小', pinyin: 'xiǎo', hanViet: 'Tiểu', meaning: 'Nhỏ bé', strokes: 3, examples: ['少', '尔', '尖', '尚'] },
  { char: '山', pinyin: 'shān', hanViet: 'Sơn', meaning: 'Ngọn núi', strokes: 3, examples: ['岁', '岛', '岸', '峰', '崇'] },
  { char: '工', pinyin: 'gōng', hanViet: 'Công', meaning: 'Công việc, thợ', strokes: 3, examples: ['左', '巧', '差', '项'] },
  { char: '巾', pinyin: 'jīn', hanViet: 'Cân', meaning: 'Khăn, vải vóc', strokes: 3, examples: ['市', '布', '师', '希', '帮'] },
  { char: '广', pinyin: 'guǎng', hanViet: 'Nghiễm / Quảng', meaning: 'Mái nhà rộng', strokes: 3, examples: ['店', '座', '床', '应', '度', '庭'] },
  { char: '弓', pinyin: 'gōng', hanViet: 'Cung', meaning: 'Cái cung tên', strokes: 3, examples: ['张', '引', '弟', '强', '弹'] },
  { char: '彳', pinyin: 'chì', hanViet: 'Xích', meaning: 'Bước chân nhỏ, đi lại', strokes: 3, examples: ['很', '行', '得', '往', '律', '微'] },
  { char: '氵', variant: '水', pinyin: 'shuǐ', hanViet: 'Thủy', meaning: 'Nước, chất lỏng', strokes: 3, examples: ['汉', '没', '洗', '海', '河', '游', '法'] },
  { char: '扌', variant: '手', pinyin: 'shǒu', hanViet: 'Thủ', meaning: 'Bàn tay, động tác tay', strokes: 3, examples: ['打', '找', '把', '换', '拿', '推', '提'] },
  { char: '忄', variant: '心', pinyin: 'xīn', hanViet: 'Tâm', meaning: 'Trái tim, tình cảm, suy nghĩ', strokes: 3, examples: ['忙', '快', '慢', '懂', '情', '惯', '想'] },
  { char: '艹', variant: '艸', pinyin: 'cǎo', hanViet: 'Thảo', meaning: 'Cây cỏ, thực vật', strokes: 3, examples: ['茶', '菜', '花', '草', '药', '苹', '节'] },
  { char: '辶', variant: '辵', pinyin: 'chuò', hanViet: 'Sước', meaning: 'Bước đi, di chuyển', strokes: 3, examples: ['这', '进', '远', '近', '送', '还', '过'] },
  { char: '纟', variant: '糸', pinyin: 'mì / sī', hanViet: 'Mịch / Ty', meaning: 'Sợi tơ, vải, liên kết', strokes: 3, examples: ['红', '绿', '给', '练', '经', '细', '结'] },
  { char: '饣', variant: '食', pinyin: 'shí', hanViet: 'Thực', meaning: 'Thức ăn, ăn uống', strokes: 3, examples: ['饭', '饮', '饿', '馆', '饺', '饼'] },
  { char: '犭', variant: '犬', pinyin: 'quǎn', hanViet: 'Khuyển', meaning: 'Loài thú, con chó', strokes: 3, examples: ['狗', '猫', '猴', '狮', '独', '猜'] },
  { char: '心', pinyin: 'xīn', hanViet: 'Tâm', meaning: 'Trái tim, tâm trạng', strokes: 4, examples: ['思', '想', '感', '忘', '念', '急'] },
  { char: '户', pinyin: 'hù', hanViet: 'Hộ', meaning: 'Cánh cửa, gia đình', strokes: 4, examples: ['房', '所', '扇', '启'] },
  { char: '手', pinyin: 'shǒu', hanViet: 'Thủ', meaning: 'Bàn tay', strokes: 4, examples: ['看', '拿', '掌', '拳'] },
  { char: '支', pinyin: 'zhī', hanViet: 'Chi', meaning: 'Cành nhánh, chống đỡ', strokes: 4, examples: ['技', '枝', '鼓'] },
  { char: '文', pinyin: 'wén', hanViet: 'Văn', meaning: 'Văn chương, chữ viết', strokes: 4, examples: ['刘', '齐', '斑', '纹'] },
  { char: '方', pinyin: 'fāng', hanViet: 'Phương', meaning: 'Phương hướng, hình vuông', strokes: 4, examples: ['放', '旅', '族', '旁'] },
  { char: '日', pinyin: 'rì', hanViet: 'Nhật', meaning: 'Mặt trời, thời gian, ngày', strokes: 4, examples: ['明', '时', '早', '晚', '星', '晴', '春'] },
  { char: '月', pinyin: 'yuè', hanViet: 'Nguyệt / Nhục', meaning: 'Mặt trăng; cơ thể (bộ nhục)', strokes: 4, examples: ['朋', '期', '服', '脸', '胖', '肚', '脚'] },
  { char: '木', pinyin: 'mù', hanViet: 'Mộc', meaning: 'Cây cối, đồ gỗ', strokes: 4, examples: ['本', '桌', '椅', '树', '校', '机', '果'] },
  { char: '欠', pinyin: 'qiàn', hanViet: 'Khiếm', meaning: 'Thiếu, há miệng thổi/cười', strokes: 4, examples: ['欢', '歌', '次', '欧', '欣'] },
  { char: '止', pinyin: 'zhǐ', hanViet: 'Chỉ', meaning: 'Dừng lại, bàn chân', strokes: 4, examples: ['正', '步', '武', '历', '归'] },
  { char: '火', variant: '灬', pinyin: 'huǒ', hanViet: 'Hỏa', meaning: 'Ngọn lửa, nhiệt độ, nấu nướng', strokes: 4, examples: ['热', '烧', '炒', '烤', '灯', '点', '照'] },
  { char: '父', pinyin: 'fù', hanViet: 'Phụ', meaning: 'Người cha', strokes: 4, examples: ['爸', '爷', '斧'] },
  { char: '牛', variant: '牜', pinyin: 'niú', hanViet: 'Ngưu', meaning: 'Con trâu, con bò', strokes: 4, examples: ['物', '特', '牧', '牵'] },
  { char: '王', variant: '玉', pinyin: 'wáng / yù', hanViet: 'Vương / Ngọc', meaning: 'Vua, viên ngọc quý', strokes: 4, examples: ['现', '班', '球', '理', '环', '玩'] },
  { char: '车', pinyin: 'chē', hanViet: 'Xa', meaning: 'Xe cộ, vận chuyển', strokes: 4, examples: ['轻', '较', '辆', '转', '输', '软'] },
  { char: '贝', pinyin: 'bèi', hanViet: 'Bối', meaning: 'Vỏ sò, tiền bạc, tài sản', strokes: 4, examples: ['贵', '买', '卖', '费', '财', '货', '资'] },
  { char: '见', pinyin: 'jiàn', hanViet: 'Kiến', meaning: 'Nhìn thấy, gặp gỡ', strokes: 4, examples: ['觉', '观', '规', '视', '览'] },
  { char: '风', pinyin: 'fēng', hanViet: 'Phong', meaning: 'Cơn gió', strokes: 4, examples: ['飘', '刮', '飒'] },
  { char: '气', pinyin: 'qì', hanViet: 'Khí', meaning: 'Không khí, hơi thở', strokes: 4, examples: ['氧', '氢', '氛', '汽'] },
  { char: '示', variant: '礻', pinyin: 'shì', hanViet: 'Thị', meaning: 'Tế lễ, phúc lộc, thần linh', strokes: 4, examples: ['祝', '福', '礼', '社', '视', '祖'] },
  { char: '衣', variant: '衤', pinyin: 'yī', hanViet: 'Y', meaning: 'Quần áo, trang phục', strokes: 5, examples: ['衬', '衫', '裤', '裙', '袜', '被', '补'] },
  { char: '田', pinyin: 'tián', hanViet: 'Điền', meaning: 'Ruộng đồng', strokes: 5, examples: ['男', '界', '留', '画', '番', '略'] },
  { char: '疒', pinyin: 'nè', hanViet: 'Nạch', meaning: 'Bệnh tật, đau ốm', strokes: 5, examples: ['病', '疼', '痛', '瘦', '疗', '症'] },
  { char: '白', pinyin: 'bái', hanViet: 'Bạch', meaning: 'Màu trắng, sáng rõ', strokes: 5, examples: ['百', '的', '皇', '皆'] },
  { char: '目', pinyin: 'mù', hanViet: 'Mục', meaning: 'Đôi mắt, nhìn ngắm', strokes: 5, examples: ['看', '眼', '睛', '睡', '相', '省', '盼'] },
  { char: '石', pinyin: 'shí', hanViet: 'Thạch', meaning: 'Đá, cứng rắn', strokes: 5, examples: ['破', '研', '碗', '确', '硬', '碑'] },
  { char: '禾', pinyin: 'hé', hanViet: 'Hòa', meaning: 'Cây lúa, ngũ cốc', strokes: 5, examples: ['和', '秋', '种', '科', '程', '积', '税'] },
  { char: '立', pinyin: 'lì', hanViet: 'Lập', meaning: 'Đứng thẳng, thành lập', strokes: 5, examples: ['站', '亲', '音', '章', '竞', '端'] },
  { char: '钅', variant: '金', pinyin: 'jīn', hanViet: 'Kim', meaning: 'Kim loại, vàng, tiền', strokes: 5, examples: ['钱', '银', '铁', '钟', '错', '锻', '钢'] },
  { char: '竹', variant: '⺮', pinyin: 'zhú', hanViet: 'Trúc', meaning: 'Cây tre, đồ làm bằng tre', strokes: 6, examples: ['笔', '笑', '等', '筷', '第', '简', '算'] },
  { char: '米', pinyin: 'mǐ', hanViet: 'Mễ', meaning: 'Hạt gạo, lương thực', strokes: 6, examples: ['料', '精', '类', '粉', '糖', '粗'] },
  { char: '耳', pinyin: 'ěr', hanViet: 'Nhĩ', meaning: 'Cái tai, lắng nghe', strokes: 6, examples: ['联', '聪', '职', '取', '聊', '闻'] },
  { char: '虫', pinyin: 'chóng', hanViet: 'Trùng', meaning: 'Côn trùng, sâu bọ', strokes: 6, examples: ['虽', '蛋', '蜂', '蝶', '蚁', '融'] },
  { char: '足', variant: '⻊', pinyin: 'zú', hanViet: 'Túc', meaning: 'Bàn chân, chạy nhảy', strokes: 7, examples: ['跑', '跳', '路', '踢', '跟', '跨', '踏'] },
  { char: '雨', pinyin: 'yǔ', hanViet: 'Vũ', meaning: 'Cơn mưa, hiện tượng thời tiết', strokes: 8, examples: ['雪', '雷', '雾', '霜', '零', '需', '震'] },
  { char: '马', pinyin: 'mǎ', hanViet: 'Mã', meaning: 'Con ngựa, nhanh chóng', strokes: 3, examples: ['妈', '吗', '骑', '验', '驾', '骄', '驻'] },
  { char: '鱼', pinyin: 'yú', hanViet: 'Ngư', meaning: 'Loài cá, thủy sản', strokes: 8, examples: ['鲜', '鲸', '鲁', '渔'] },
];

// 8 nét cơ bản của chữ Hán
export const BASIC_STROKES: StrokeInfo[] = [
  { nameZh: '横', namePinyin: 'héng', nameVi: 'Nét Ngang', symbol: '一', direction: 'Viết thẳng từ trái sang phải', exampleZh: '三、十、大' },
  { nameZh: '竖', namePinyin: 'shù', nameVi: 'Nét Sổ', symbol: '丨', direction: 'Viết thẳng từ trên xuống dưới', exampleZh: '中、十、木' },
  { nameZh: '撇', namePinyin: 'piě', nameVi: 'Nét Phẩy', symbol: '丿', direction: 'Viết cong nhẹ từ trên phải xuống dưới trái', exampleZh: '人、八、大' },
  { nameZh: '捺', namePinyin: 'nà', nameVi: 'Nét Mác', symbol: '㇏', direction: 'Viết từ trên trái xuống dưới phải, nhấn nhẹ ở cuối', exampleZh: '人、天、木' },
  { nameZh: '点', namePinyin: 'diǎn', nameVi: 'Nét Chấm', symbol: '丶', direction: 'Chấm nhẹ từ trên xuống hơi chếch phải (hoặc trái)', exampleZh: '六、太、主' },
  { nameZh: '提', namePinyin: 'tí', nameVi: 'Nét Hất', symbol: '㇀', direction: 'Hất nhanh từ dưới trái lên trên phải', exampleZh: '打、冷、习' },
  { nameZh: '折', namePinyin: 'zhé', nameVi: 'Nét Gập', symbol: '┐', direction: 'Viết gập góc đổi hướng liên tục không nhấc bút', exampleZh: '口、日、山' },
  { nameZh: '钩', namePinyin: 'gōu', nameVi: 'Nét Móc', symbol: '亅', direction: 'Móc nhỏ dứt khoát ở phần cuối của nét sổ/ngang/cong', exampleZh: '小、你、我' },
];

// 7 Quy tắc thứ tự nét viết (Bút thuận)
export const STROKE_ORDER_RULES = [
  {
    order: 1,
    title: 'Ngang trước, Sổ sau (先横后竖)',
    detail: 'Khi nét ngang và nét sổ giao nhau, luôn viết nét ngang trước rồi mới viết nét sổ.',
    examples: ['十 (一 → 丨)', '干 (一 → 一 → 丨)'],
  },
  {
    order: 2,
    title: 'Phẩy trước, Mác sau (先撇后捺)',
    detail: 'Khi nét phẩy và nét mác đi đôi với nhau, luôn viết phẩy bên trái trước, mác bên phải sau.',
    examples: ['人 (丿 → ㇏)', '八 (丿 → ㇏)', '大 (一 → 丿 → ㇏)'],
  },
  {
    order: 3,
    title: 'Trên trước, Dưới sau (从上到下)',
    detail: 'Các chữ có kết cấu tầng trên - tầng dưới viết tuần tự từ trên xuống dưới.',
    examples: ['三 (trên → giữa → dưới)', '早 (日 → 十)', '意 (立 → 日 → 心)'],
  },
  {
    order: 4,
    title: 'Trái trước, Phải sau (从左到右)',
    detail: 'Các chữ có kết cấu trái - phải viết xong bộ phận bên trái rồi mới sang bên phải.',
    examples: ['你 (亻 → 尔)', '好 (女 → 子)', '明 (日 → 月)'],
  },
  {
    order: 5,
    title: 'Ngoài trước, Trong sau (先外后内)',
    detail: 'Với chữ có khung bao phía ngoài (chưa đóng kín đáy), viết khung ngoài trước, phần ruột bên trong sau.',
    examples: ['月 (khung ngoài → hai nét ngang trong)', '问 (门 → 口)', '风 (几 → 乂)'],
  },
  {
    order: 6,
    title: 'Vào trước, Đóng sau (先里头后封口)',
    detail: 'Với chữ có khung bao kín hoàn toàn, viết khung trái-trên-phải → viết phần bên trong → cuối cùng mới viết nét ngang đáy đóng cửa lại.',
    examples: ['国 (khung → 玉 → đóng đáy 一)', '回 (khung → 口 → đóng đáy 一)', '日 (khung → 一 → đóng đáy 一)'],
  },
  {
    order: 7,
    title: 'Giữa trước, Hai bên sau (先中间后两边)',
    detail: 'Với chữ có trục đối xứng ở chính giữa, viết nét trục giữa trước rồi mới viết bên trái và bên phải.',
    examples: ['小 (亅 → 左点 → 右点)', '水 (亅 → trái → phải)', '山 (丨 → ∟ → 丨)'],
  },
];
