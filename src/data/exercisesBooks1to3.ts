import type { ExerciseQuestion, ExerciseSet } from '../types';

function mc(
  id: string,
  prompt: string,
  promptZh: string,
  promptPinyin: string,
  options: string[],
  correctAnswer: string,
  explanation: string,
  ttsText?: string
): ExerciseQuestion {
  return { id, type: 'multiple_choice', prompt, promptZh, promptPinyin, options, correctAnswer, explanation, ttsText: ttsText || promptZh };
}

function fb(
  id: string,
  prompt: string,
  promptZh: string,
  promptPinyin: string,
  correctAnswer: string,
  acceptedAnswers: string[],
  explanation: string,
  ttsText: string
): ExerciseQuestion {
  return { id, type: 'fill_blank', prompt, promptZh, promptPinyin, correctAnswer, acceptedAnswers, explanation, ttsText };
}

function ec(
  id: string,
  prompt: string,
  promptZh: string,
  promptPinyin: string,
  correctAnswer: string,
  acceptedAnswers: string[],
  explanation: string
): ExerciseQuestion {
  return { id, type: 'error_correction', prompt, promptZh, promptPinyin, correctAnswer, acceptedAnswers, explanation, ttsText: correctAnswer };
}

function sr(
  id: string,
  prompt: string,
  words: string[],
  correctAnswer: string,
  explanation: string
): ExerciseQuestion {
  return { id, type: 'sentence_reorder', prompt, words, correctAnswer, explanation, ttsText: correctAnswer };
}

export const BUILTIN_EXERCISES_1_TO_3: ExerciseSet[] = [
  // ==================== BỘ ĐỀ QUYỂN 1 (32 câu) ====================
  {
    id: 'ex-book1',
    title: 'HSK 1 (3.0) — Giao tiếp, Lượng từ & Mẫu câu nền tảng',
    description: '32 câu chuẩn HSK 1 (3.0): biến điệu, câu chữ 是, 二/两, 几/多少, 不/没, 会/能/可以, 还是/或者.',
    book: 1,
    hsk: 1,
    hskRangeLabel: 'HSK 1',
    topic: 'HSK 1 (3.0) — Sơ cấp 1',
    isBuiltIn: true,
    createdAt: 1735689600000,
    questions: [
      mc('b1q1', 'Chọn đáp án đúng hoàn thành câu hỏi quốc tịch:', '请问，你是____人？', 'Qǐngwèn, nǐ shì ____ rén?', ['哪国', '什么国', '多少国', '几国'], '哪国', 'Hỏi "người nước nào" dùng 哪国人 (nǎ guó rén).', '请问，你是哪国人？'),
      mc('b1q2', 'Chọn cách dùng đúng cho số "hai" trước lượng từ 本:', '我买了____本汉语词典。', 'Wǒ mǎi le ____ běn Hànyǔ cídiǎn.', ['两', '二', '俩', '双'], '两', 'Trước lượng từ (本, 个, 斤...) bắt buộc dùng 两 (liǎng), không dùng 二.', '我买了两本汉语词典。'),
      mc('b1q3', 'Chọn lượng từ đúng cho danh từ 苹果 (táo - cân):', '阿姨，我要买三____红苹果。', 'Āyí, wǒ yào mǎi sān ____ hóng píngguǒ.', ['斤', '本', '张', '条'], '斤', '斤 (jīn) là lượng từ đơn vị cân Trung Quốc (500g).', '阿姨，我要买三斤红苹果。'),
      mc('b1q4', 'Chọn động từ năng nguyện đúng diễn tả kỹ năng học được:', '我____说一点儿汉语，但不会写很多汉字。', 'Wǒ ____ shuō yìdiǎnr Hànyǔ, dàn bú huì xiě hěn duō Hànzì.', ['会', '要', '想', '去'], '会', '会 (huì) diễn tả kỹ năng biết làm thông qua học tập.', '我会说一点儿汉语，但不会写很多汉字。'),
      mc('b1q5', 'Chọn từ nối đúng cho câu hỏi lựa chọn:', '请问您喝茶____喝咖啡？', 'Qǐngwèn nín hē chá ____ hē kāfēi?', ['还是', '或者', '和', '但是'], '还是', 'Trong câu hỏi lựa chọn A hay B bắt buộc dùng 还是 (háishi).', '请问您喝茶还是喝咖啡？'),
      mc('b1q6', 'Chọn từ nối đúng cho câu trần thuật lựa chọn:', '周末我常在家看书____去公园散步。', 'Zhōumò wǒ cháng zài jiā kànshū ____ qù gōngyuán sànbù.', ['或者', '还是', '吗', '吧'], '或者', 'Câu trần thuật nêu khả năng "hoặc A hoặc B" dùng 或者 (huòzhě).', '周末我常在家看书或者去公园散步。'),
      mc('b1q7', 'Chọn từ phủ định đúng cho hành động quá khứ hôm qua:', '昨天晚上太冷了，我____去跑步。', 'Zuótiān wǎnshang tài lěng le, wǒ ____ qù pǎobù.', ['没', '不', '别', '非'], '没', 'Phủ định hành động đã không xảy ra trong quá khứ dùng 没(有).', '昨天晚上太冷了，我没去跑步。'),
      mc('b1q8', 'Biến điệu của “不” trong cụm “不是” đọc như thế nào?', '他不是我的老师。', 'Tā ____ wǒ de lǎoshī.', ['bú shì', 'bù shì', 'bǔ shì', 'bū shì'], 'bú shì', '不 (bù) đứng trước âm tiết thanh 4 (shì) biến thành thanh 2: bú shì.', '他不是我的老师。'),
      mc('b1q9', 'Biến điệu của “一” trong cụm “一个” đọc là gì?', '我有一个哥哥。', 'Wǒ yǒu ____ gēge.', ['yí gè', 'yī gè', 'yì gè', 'yǐ gè'], 'yí gè', '一 đứng trước thanh 4 (gè, dù đọc nhẹ vẫn tính gốc thanh 4) biến thành thanh 2: yí gè.', '我有一个哥哥。'),
      mc('b1q10', 'Chọn từ hỏi tuổi phù hợp cho người trưởng thành/bạn bè:', '请问你今年____？', 'Qǐngwèn nǐ jīnnián ____?', ['多大', '几多', '多少岁数', '什么岁'], '多大', 'Hỏi tuổi bạn bè/người lớn dùng 多大 (duō dà); hỏi trẻ nhỏ dưới 10 tuổi dùng 几岁.', '请问你今年多大？'),
      mc('b1q11', 'Chọn câu xin phép lịch sự chính xác nhất:', '请问，我____坐在这里吗？', 'Qǐngwèn, wǒ ____ zuò zài zhèlǐ ma?', ['可以', '会', '想', '是'], '可以', '可以 (kěyǐ) dùng để xin phép hoặc cho phép một cách lịch sự.', '请问，我可以坐在这里吗？'),
      mc('b1q12', 'Chọn lượng từ đúng cho 衣服 (quần áo):', '这____衬衫多少钱？', 'Zhè ____ chènshān duōshao qián?', ['件', '条', '本', '杯'], '件', '件 (jiàn) dùng cho áo/quần áo phía trên; 条 dùng cho quần dài/váy.', '这件衬衫多少钱？'),
      mc('b1q13', 'Chọn lượng từ đúng cho 桌子 (cái bàn):', '房间里有一____大桌子。', 'Fángjiān lǐ yǒu yì ____ dà zhuōzi.', ['张', '把', '个', '条'], '张', '张 (zhāng) dùng cho đồ vật có mặt phẳng như bàn, giường, giấy, ảnh, vé.', '房间里有一张大桌子。'),
      mc('b1q14', 'Chọn câu diễn đạt đúng "7 giờ 45 phút / 8 giờ kém 15":', '现在是七点四十五分，也可以说：', 'Xiànzài shì qī diǎn sìshíwǔ fēn:', ['差一刻八点', '差十五七点', '八点差一刻分', '七点一刻'], '差一刻八点', 'Một khắc (一刻) = 15 phút; 7:45 là 8 giờ kém 1 khắc: 差一刻八点 (hoặc 七点三刻).', '现在差一刻八点。'),
      mc('b1q15', 'Chọn giới từ đúng chỉ phương hướng rẽ trái:', '前面十字路口____左拐就是银行。', 'Qiánmiàn shízì lùkǒu ____ zuǒ guǎi jiù shì yínháng.', ['往', '在', '跟', '给'], '往', '往 (wǎng) + phương hướng + động từ (往左拐 = rẽ trái, 往前走 = đi thẳng).', '前面十字路口往左拐就是银行。'),
      mc('b1q16', 'Chọn cách diễn đạt đúng "Có bao nhiêu sinh viên?":', '你们学校有____留学生？', 'Nǐmen xuéxiào yǒu ____ liúxuéshēng?', ['多少', '几', '什么', '哪'], '多少', 'Không có lượng từ đứng sau và số lượng lớn hơn 10 nên dùng 多少.', '你们学校有多少留学生？'),

      fb('b1q17', 'Điền chữ Hán (hoặc Pinyin) nghĩa là "Họ gì" trong lời chào trang trọng:', '请问您贵____？', 'Qǐngwèn nín guì ____?', '姓', ['xìng', 'xing'], '请问您贵姓？(Xin hỏi quý danh/họ của ngài là gì?) là câu hỏi họ rất lịch sự.', '请问您贵姓？'),
      fb('b1q18', 'Điền động từ "có" (hoặc phủ định "không có"):', '我____去过北京，明年想去看看。', 'Wǒ ____ qùguo Běijīng, míngtiān xiǎng qù kànkan.', '没', ['没有', 'méi', 'méiyǒu', 'mei', 'meiyou'], 'Chưa từng làm gì trong quá khứ dùng 没 hoặc 没有 + V + 过.', '我没去过北京，明年想去看看。'),
      fb('b1q19', 'Điền lượng từ của cà phê (ly/cốc):', '请给我来两____热咖啡。', 'Qǐng gěi wǒ lái liǎng ____ rè kāfēi.', '杯', ['bēi', 'bei'], '杯 (bēi) là lượng từ cho đồ uống đựng trong ly, cốc.', '请给我来两杯热咖啡。'),
      fb('b1q20', 'Điền trợ từ nghi vấn cuối câu hỏi Có/Không:', '明天你去图书馆学习____？', 'Míngtiān nǐ qù túshūguǎn xuéxí ____?', '吗', ['ma'], 'Trợ từ 吗 đặt cuối câu trần thuật biến thành câu hỏi Có/Không.', '明天你去图书馆学习吗？'),
      fb('b1q21', 'Điền giới từ chỉ vị trí "ở":', '我妈妈____医院工作。', 'Wǒ māma ____ yīyuàn gōngzuò.', '在', ['zài', 'zai'], 'Cấu trúc S + 在 + Địa điểm + Động từ.', '我妈妈在医院工作。'),
      fb('b1q22', 'Điền phó từ "đều":', '我们____是越南留学生。', 'Wǒmen ____ shì Yuènán liúxuéshēng.', '都', ['dōu', 'dou'], '都 (dōu) luôn đứng trước động từ/tính từ để bao quát toàn bộ chủ ngữ số nhiều.', '我们都是越南留学生。'),

      ec('b1q23', 'Tìm và viết lại CÂU ĐÚNG (chú ý lỗi dùng 是 trước tính từ):', '今天天气是很热。', 'Jīntiān tiānqì shì hěn rè.', '今天天气很热。', ['今天天气很热'], 'Trước tính từ vị ngữ (很热) không dùng động từ 是.', ),
      ec('b1q24', 'Sửa lại CÂU ĐÚNG (chú ý lỗi dùng thừa 吗 khi có đại từ nghi vấn):', '你叫什么名字吗？', 'Nǐ jiào shénme míngzi ma?', '你叫什么名字？', ['你叫什么名字'], 'Câu đã có đại từ nghi vấn 什么 thì tuyệt đối không thêm 吗 ở cuối.'),
      ec('b1q25', 'Sửa lại CÂU ĐÚNG (chú ý vị trí trạng ngữ địa điểm):', '我学习汉语在图书馆。', 'Wǒ xuéxí Hànyǔ zài túshūguǎn.', '我在图书馆学习汉语。', ['我在图书馆学习汉语'], 'Trạng ngữ địa điểm (在图书馆) phải đặt trước động từ (学习汉语).'),
      ec('b1q26', 'Sửa lại CÂU ĐÚNG (chú ý phủ định động từ 有):', '我不有哥哥，只有一个妹妹。', 'Wǒ bù yǒu gēge, zhǐ yǒu yí gè mèimei.', '我没有哥哥，只有一个妹妹。', ['我没有哥哥，只有一个妹妹', '我没哥哥，只有一个妹妹'], 'Động từ 有 luôn phủ định bằng 没有, không bao giờ nói 不有.'),
      ec('b1q27', 'Sửa lại CÂU ĐÚNG (chú ý phân biệt 二 và 两):', '我买了二斤苹果。', 'Wǒ mǎi le èr jīn píngguǒ.', '我买了两斤苹果。', ['我买了两斤苹果'], 'Trước lượng từ 斤 phải dùng 两 thay cho 二.'),

      sr('b1q28', 'Sắp xếp thành câu tiếng Trung hoàn chỉnh:', ['认识', '很高兴', '你', '我'], '我很高兴认识你', 'Trật tự chuẩn: Chủ ngữ (我) + Vị ngữ cảm xúc (很高兴) + Hành động (认识你).'),
      sr('b1q29', 'Sắp xếp thành câu hoàn chỉnh (Chú ý trật tự thời gian & địa điểm):', ['学习汉语', '每天上午', '在教室', '我们'], '我们每天上午在教室学习汉语', 'Trật tự vàng: Chủ ngữ + Thời gian (每天上午) + Địa điểm (在教室) + Động từ (学习汉语).'),
      sr('b1q30', 'Sắp xếp thành câu hỏi giá tiền:', ['多少钱', '这种', '一斤', '西瓜'], '这种西瓜多少钱一斤', 'Mẫu câu hỏi đơn giá: [Tên hàng] + 多少钱 + [Đơn vị].'),
      sr('b1q31', 'Sắp xếp thành câu hỏi phương tiện đi lại:', ['还是', '你', '坐地铁', '去机场', '打车'], '你坐地铁还是打车去机场', 'Câu hỏi lựa chọn phương tiện: S + [A 还是 B] + 去 + Địa điểm.'),
      sr('b1q32', 'Sắp xếp thành câu giới thiệu gia đình:', ['在河内', '医生', '我爸爸', '是一名'], '我爸爸在河内是一名医生', 'Chủ ngữ (我爸爸) + Địa điểm (在河内) + Vị ngữ (是一名医生).'),
    ],
  },

  // ==================== BỘ ĐỀ QUYỂN 2 (32 câu) ====================
  {
    id: 'ex-book2',
    title: 'HSK 2 (3.0) — Trợ từ 了/着/过, Bổ ngữ trình độ & So sánh 比',
    description: '32 câu chuẩn HSK 2 (3.0): bổ ngữ trình độ 得, 有点儿/一点儿, 就/才, 了/着/过, 把/被 cơ bản, 比.',
    book: 2,
    hsk: 2,
    hskRangeLabel: 'HSK 2',
    topic: 'HSK 2 (3.0) — Sơ cấp 2',
    isBuiltIn: true,
    createdAt: 1735689600100,
    questions: [
      mc('b2q1', 'Chọn trợ từ đúng cho Bổ ngữ trình độ:', '她说汉语说____很流利。', 'Tā shuō Hànyǔ shuō ____ hěn liúlì.', ['得', '的', '地', '着'], '得', 'Sau động từ đánh giá mức độ/trình độ dùng trợ từ kết cấu 得 (de).', '她说汉语说得很流利。'),
      mc('b2q2', 'Chọn từ đúng điền vào câu phàn nàn giá đắt:', '这双鞋____贵，能便宜一点儿吗？', 'Zhè shuāng xié ____ guì, néng piányi yìdiǎnr ma?', ['有点儿', '一点儿', '一下儿', '一会儿'], '有点儿', 'Trước tính từ mang sắc thái không hài lòng dùng 有点儿 (yǒudiǎnr).', '这双鞋有点儿贵，能便宜一点儿吗？'),
      mc('b2q3', 'Chọn 就 hoặc 才 phù hợp ngữ cảnh đến sớm:', '会议九点开始，他八点半____到了。', 'Huìyì jiǔ diǎn kāishǐ, tā bā diǎn bàn ____ dào le.', ['就', '才', '还', '再'], '就', 'Hành động xảy ra sớm hơn dự kiến (và có 了 cuối câu) dùng 就.', '会议九点开始，他八点半就到了。'),
      mc('b2q4', 'Chọn 就 hoặc 才 phù hợp ngữ cảnh đến muộn:', '昨晚作业太多了，我十二点____睡觉。', "Zuówǎn zuòyè tài duō le, wǒ shí'èr diǎn ____ shuìjiào.", ['才', '就', '已经', '刚'], '才', 'Xảy ra muộn hơn mong muốn và không có 了 cuối câu → dùng 才.', '昨晚作业太多了，我十二点才睡觉。'),
      mc('b2q5', 'Chọn trợ từ động thái diễn tả trạng thái đang duy trì:', '教室的门开____呢，我们进去吧。', 'Jiàoshì de mén kāi ____ ne, wǒmen jìnqù ba.', ['着', '了', '过', '得'], '着', '开着呢 biểu thị trạng thái cửa đang ở tình trạng mở.', '教室的门开着呢，我们进去吧。'),
      mc('b2q6', 'Chọn trợ từ động thái diễn tả trải nghiệm đã từng:', '我来中国三年了，还没去____西安。', "Wǒ lái Zhōngguó sān nián le, hái méi qù ____ Xī'ān.", ['过', '了', '着', '到'], '过', 'Phủ định trải nghiệm "chưa từng đi" dùng 没 + V + 过.', '我来中国三年了，还没去过西安。'),
      mc('b2q7', 'Chọn giới từ đúng tạo câu xử lý đồ vật:', '请你____那本词典递给我。', 'Qǐng nǐ ____ nà běn cídiǎn dì gěi wǒ.', ['把', '被', '比', '离'], '把', 'Câu chữ 把: Chủ ngữ tác động lên tân ngữ xác định (那本词典) để chuyển vị trí.', '请你把那本词典递给我。'),
      mc('b2q8', 'Chọn giới từ bị động phù hợp:', '桌上的苹果____弟弟吃完了。', 'Zhuōshàng de píngguǒ ____ dìdi chīwán le.', ['被', '把', '给', '往'], '被', 'Chủ ngữ (quả táo) chịu tác động bị ăn hết bởi em trai → dùng 被.', '桌上的苹果被弟弟吃完了。'),
      mc('b2q9', 'Chọn câu so sánh chữ 比 đúng ngữ pháp:', '今天的气温比昨天____。', 'Jīntiān de qìwēn bǐ zuótiān ____.', ['低得多', '很低', '非常低', '太低'], '低得多', 'Trong câu chữ 比 không dùng 很/非常/太 trước tính từ; muốn nhấn mạnh mức độ phải đặt 得多/多了 sau tính từ.', '今天的气温比昨天低得多。'),
      mc('b2q10', 'Chọn bổ ngữ kết quả đúng cho "tìm thấy":', '我找了半天，终于找____钥匙了！', 'Wǒ zhǎo le bàntiān, zhōngyú zhǎo ____ yàoshi le!', ['到', '完', '懂', '错'], '到', '找到 (zhǎodào) là bổ ngữ kết quả chỉ tìm thấy mục tiêu.', '我找了半天，终于找到钥匙了！'),
      mc('b2q11', 'Chọn bổ ngữ kết quả đúng cho "nghe hiểu":', '老师讲得很慢，我都听____了。', 'Lǎoshī jiǎng de hěn màn, wǒ dōu tīng ____ le.', ['懂', '见', '完', '好'], '懂', '听懂 (tīngdǒng) = nghe hiểu; 听见 = nghe thấy âm thanh.', '老师讲得很慢，我都听懂了。'),
      mc('b2q12', 'Chọn động lượng từ đúng đọc 1 quyển sách từ đầu đến cuối:', '这篇课文我已经读了三____了。', 'Zhè piān kèwén wǒ yǐjīng dú le sān ____ le.', ['遍', '顿', '趟', '把'], '遍', '遍 (biàn) nhấn mạnh quá trình thực hiện trọn vẹn từ đầu đến cuối.', '这篇课文我已经读了三遍了。'),
      mc('b2q13', 'Chọn dạng phủ định đúng của câu so sánh bằng:', '这件衣服____那件那么贵。', 'Zhè jiàn yīfu ____ nà jiàn nàme guì.', ['没有', '不比', '不是', '没比'], '没有', 'A 没有 B (那么) + Adj = A không ... bằng B.', '这件衣服没有那件那么贵。'),
      mc('b2q14', 'Chọn cách dùng đúng vị trí phủ định trong câu chữ 把:', '你____把手机忘在出租车上！', 'Nǐ ____ bǎ shǒujī wàng zài chūzūchē shàng!', ['别', '把别', '不把', '把没'], '别', 'Phó từ phủ định/khuyên ngăn (别, 没, 不要) luôn đứng TRƯỚC 把.', '你别把手机忘在出租车上！'),
      mc('b2q15', 'Chọn câu diễn tả hai hành động làm song song:', '她总是笑____跟大家打招呼。', 'Tā zǒngshì xiào ____ gēn dàjiā dǎ zhāohu.', ['着', '了', '过', '得'], '着', 'V1 + 着 + V2 diễn tả làm V2 trong trạng thái V1 (vừa cười vừa chào hỏi).', '她总是笑着跟大家打招呼。'),
      mc('b2q16', 'Chọn cặp liên từ biểu thị nguyên nhân - kết quả:', '____昨天生病了，____他没来上课。', '____ zuótiān shēngbìng le, ____ tā méi lái shàngkè.', ['因为……所以……', '虽然……但是……', '不但……而且……', '如果……就……'], '因为……所以……', 'Quan hệ nguyên nhân (bị ốm) → kết quả (không đi học) dùng 因为……所以…….', '因为昨天生病了，所以他没来上课。'),

      fb('b2q17', 'Điền trợ từ kết cấu Bổ ngữ trình độ:', '他写汉字写____非常漂亮。', 'Tā xiě Hànzì xiě ____ fēicháng piàoliang.', '得', ['de'], 'Động từ + 得 + 很/非常 + Tính từ đánh giá mức độ.', '他写汉字写得非常漂亮。'),
      fb('b2q18', 'Điền từ chỉ mức độ "một chút" sau tính từ trong câu yêu cầu:', '请你说慢____，我听不清楚。', 'Qǐng nǐ shuō màn ____, wǒ tīng bù qīngchu.', '一点儿', ['点儿', '一点', 'yìdiǎnr', 'yidianr', 'dianr'], 'Adj + 一点儿 diễn tả yêu cầu "hơn một chút" (慢一点儿 = chậm hơn một chút).', '请你说慢一点儿，我听不清楚。'),
      fb('b2q19', 'Điền giới từ câu chữ 把:', '出门前，请____空调和灯都关上。', 'Chūmén qián, qǐng ____ kōngtiáo hé dēng dōu guānshàng.', '把', ['bǎ', 'ba'], '把 + Tân ngữ xác định + Động từ + Bổ ngữ kết quả (关上).', '出门前，请把空调和灯都关上。'),
      fb('b2q20', 'Điền giới từ so sánh hơn:', '坐高铁____坐汽车舒服多了。', 'Zuò gāotiě ____ zuò qìchē shūfu duō le.', '比', ['bǐ', 'bi'], 'Cấu trúc so sánh hơn: A + 比 + B + Adj + 多了.', '坐高铁比坐汽车舒服多了。'),
      fb('b2q21', 'Điền bổ ngữ kết quả "xong":', '今天的作业我已经写____了。', 'Jīntiān de zuòyè wǒ yǐjīng xiě ____ le.', '完', ['好', 'wán', 'wan', 'hǎo', 'hao'], '写完 (viết xong) hoặc 写好 (viết xong/tốt) đều chính xác.', '今天的作业我已经写完了。'),
      fb('b2q22', 'Điền trợ từ kinh nghiệm "đã từng":', '你吃____北京烤鸭吗？', 'Nǐ chī ____ Běijīng kǎoyā ma?', '过', ['guo', 'guò'], 'V + 过 diễn tả đã từng trải qua hành động đó trong quá khứ.', '你吃过北京烤鸭吗？'),

      ec('b2q23', 'Sửa lỗi lặp động từ trong câu Bổ ngữ trình độ:', '她唱中文歌得非常好听。', 'Tā chàng Zhōngwéngē de fēicháng hǎotīng.', '她唱中文歌唱得非常好听。', ['她唱中文歌唱得非常好听', '她的中文歌唱得非常好听'], 'Khi động từ 唱 có tân ngữ 中文歌, phải lặp lại động từ 唱 trước 得.'),
      ec('b2q24', 'Sửa lỗi câu so sánh chữ 比:', '北京的冬天比河内很冷。', 'Běijīng de dōngtiān bǐ Hénèi hěn lěng.', '北京的冬天比河内冷得多。', ['北京的冬天比河内冷得多', '北京的冬天比河内冷多了', '北京的冬天比河内冷'], 'Không dùng 很 trước tính từ trong câu chữ 比; sửa thành 冷得多 hoặc 冷多了.'),
      ec('b2q25', 'Sửa lỗi vị trí từ phủ định trong câu chữ 把:', '我把今天的生词还没记住。', 'Wǒ bǎ jīntiān de shēngcí hái méi jìzhù.', '我还没把今天的生词记住。', ['我还没把今天的生词记住'], 'Phó từ phủ định 还没 phải đứng trước giới từ 把.'),
      ec('b2q26', 'Sửa lỗi phủ định câu quá khứ có 了:', '昨天晚上我没看了电影。', 'Zuótiān wǎnshang wǒ méi kàn le diànyǐng.', '昨天晚上我没看电影。', ['昨天晚上我没看电影', '昨天晚上我没有看电影'], 'Khi đã phủ định bằng 没(有), bắt buộc bỏ trợ từ động thái 了.'),
      ec('b2q27', 'Sửa lỗi dùng sai 才 đi kèm 了 cuối câu:', '他今天早上九点才起床了。', 'Tā jīntiān zǎoshang jiǔ diǎn cái qǐchuáng le.', '他今天早上九点才起床。', ['他今天早上九点才起床'], 'Câu dùng 才 nhấn mạnh sự chậm trễ không đi kèm trợ từ ngữ khí 了 cuối câu.'),

      sr('b2q28', 'Sắp xếp thành câu chữ 把 chuẩn ngữ pháp:', ['收拾干净了', '把', '我', '已经', '房间'], '我已经把房间收拾干净了', 'S (我) + 已经 + 把 + O (房间) + V + Bổ ngữ (收拾干净了).'),
      sr('b2q29', 'Sắp xếp thành câu bị động chữ 被:', ['骑走了', '被人', '我的自行车', '昨天'], '我的自行车昨天被人骑走了', 'Đối tượng chịu tác động (我的自行车) + Thời gian + 被人 + V+C.'),
      sr('b2q30', 'Sắp xếp thành câu so sánh:', ['流利得多', '说得', '比我', '她汉语'], '她汉语说得比我流利得多', 'Chủ đề (她汉语) + 说得 + 比我 + 流利得多.'),
      sr('b2q31', 'Sắp xếp thành câu trạng thái với 着:', ['一幅画', '墙上', '挂着', '教室的'], '教室的墙上挂着一幅画', 'Câu tồn hiện: Nơi chốn (教室的墙上) + V+着 (挂着) + Đối tượng (一幅画).'),
      sr('b2q32', 'Sắp xếp thành câu có 有点儿 và 一点儿:', ['这件外套', '有没有', '大一点儿的', '有点儿小'], '这件外套有点儿小有没有大一点儿的', 'Vế 1 phàn nàn (有点儿小), vế 2 yêu cầu so sánh (大一点儿的).'),
    ],
  },

  // ==================== BỘ ĐỀ QUYỂN 3 (32 câu) ====================
  {
    id: 'ex-book3',
    title: 'HSK 3 (3.0) — Bổ ngữ khả năng/xu hướng, 是…的, 连…都 & Câu phức',
    description: '35 câu chuẩn HSK 3 (3.0): V得C/V不C, 起来/下去/出来, 是...的, 连...都..., 一...就..., 只要/只有, 刚/刚才, 又/再.',
    book: 3,
    hsk: 3,
    hskRangeLabel: 'HSK 3',
    topic: 'HSK 3 (3.0) — Sơ cấp 3',
    isBuiltIn: true,
    createdAt: 1735689600200,
    questions: [
      mc('b3q1', 'Chọn Bổ ngữ khả năng phù hợp nghĩa "không viết ra được":', '这个汉字太复杂了，我一时写____。', 'Zhège Hànzì tài fùzá le, wǒ yìshí xiě ____.', ['不出来', '不下去', '不起来', '不过去'], '不出来', '写不出来 = không nghĩ/viết ra được (出来 biểu thị từ chưa có/ẩn sang hiện ra).', '这个汉字太复杂了，我一时写不出来。'),
      mc('b3q2', 'Chọn bổ ngữ xu hướng mở rộng mang nghĩa "trông có vẻ":', '你今天看____精神不太好，是不是没睡好？', 'Nǐ jīntiān kàn ____ jīngshen bú tài hǎo, shì bu shì méi shuìhǎo?', ['起来', '下去', '出来', '过来'], '起来', '看起来 (kàn qǐlái) = nhìn có vẻ, trông có vẻ.', '你今天看起来精神不太好，是不是没睡好？'),
      mc('b3q3', 'Chọn bổ ngữ xu hướng mang nghĩa "tiếp tục kiên trì":', '学外语很辛苦，但一定要坚持____。', 'Xué wàiyǔ hěn xīnkǔ, dàn yídìng yào jiānchí ____.', ['下去', '起来', '出来', '进来'], '下去', 'V + 下去 biểu thị tiếp tục duy trì hành động đang thực hiện.', '学外语很辛苦，但一定要坚持下去。'),
      mc('b3q4', 'Chọn cặp liên từ đúng cho điều kiện duy nhất:', '____每天坚持练习，____能说一口流利的汉语。', '____ měitiān jiānchí liànxí, ____ néng shuō yì kǒu liúlì de Hànyǔ.', ['只有……才……', '只要……就……', '因为……所以……', '即使……也……'], '只有……才……', 'Đi với 才 ở vế sau là cặp điều kiện duy nhất 只有……才…….', '只有每天坚持练习，才能说一口流利的汉语。'),
      mc('b3q5', 'Chọn 刚 hoặc 刚才 đứng đầu câu trước chủ ngữ:', '____经理打电话找你，你快给他回个电话吧。', '____ jīnglǐ dǎ diànhuà zhǎo nǐ, nǐ kuài gěi tā huí gè diànhuà ba.', ['刚才', '刚', '刚刚', '才'], '刚才', '刚才 là danh từ thời gian nên đứng được đầu câu trước chủ ngữ; 刚 là phó từ chỉ đứng sau chủ ngữ.', '刚才经理打电话找你，你快给他回个电话吧。'),
      mc('b3q6', 'Chọn 又 hoặc 再 cho sự việc đã lặp lại lần nữa:', '昨天刚下过雨，今天怎么____下雨了？', 'Zuótiān gāng xiàguo yǔ, jīntiān zěnme ____ xiàyǔ le?', ['又', '再', '还', '才'], '又', 'Sự việc đã lặp lại thực tế (hôm nay lại mưa rồi) dùng 又 (yòu).', '昨天刚下过雨，今天怎么又下雨了？'),
      mc('b3q7', 'Chọn 又 hoặc 再 cho hành động sẽ lặp lại ở tương lai:', '这次没考好没关系，下个月可以____考一次。', 'Zhè cì méi kǎohǎo méi guānxi, xià gè yuè kěyǐ ____ kǎo yí cì.', ['再', '又', '都', '才'], '再', 'Hành động chưa xảy ra, dự định lặp lại ở tương lai dùng 再 (zài).', '这次没考好没关系，下个月可以再考一次。'),
      mc('b3q8', 'Chọn giới từ phù hợp nghĩa "Cùng với sự phát triển của...":', '____科技的进步，人们出行越来越方便。', '____ kējì de jìnbù, rénmen chūxíng yuè lái yuè fāngbiàn.', ['随着', '关于', '对于', '按照'], '随着', '随着 + cụm danh từ biểu thị sự biến đổi song hành theo thời gian/xu hướng.', '随着科技的进步，人们出行越来越方便。'),
      mc('b3q9', 'Chọn giới từ chỉ thái độ đối với một đối tượng cụ thể:', '我____中国传统文化非常感兴趣。', 'Wǒ ____ Zhōngguó chuántǒng wénhuà fēicháng gǎn xìngqù.', ['对', '关于', '把', '被'], '对', 'Cấu trúc cố định: S + 对 / 对于 + O + 感兴趣.', '我对于中国传统文化非常感兴趣。'),
      mc('b3q10', 'Chọn từ biểu thị "May mà, nhờ có":', '今天出门前带了伞，____没淋湿。', 'Jīntiān chūmén qián dài le sǎn, ____ méi línshī.', ['幸亏', '居然', '根本', '究竟'], '幸亏', '幸亏 (xìngkuī) = may mà, may nhờ có điều kiện thuận lợi nên tránh được việc xấu.', '今天出门前带了伞，幸亏没淋湿。'),
      mc('b3q11', 'Chọn liên từ đúng cho "Nếu không thì":', '我们得快点儿出发，____就要堵车了。', 'Wǒmen děi kuàidiǎnr chūfā, ____ jiù yào dǔchē le.', ['否则', '因此', '于是', '虽然'], '否则', '否则 (fǒuzé) = nếu không thì, bằng không.', '我们得快点儿出发，否则就要堵车了。'),
      mc('b3q12', 'Chọn bổ ngữ khả năng nghĩa "ngồi không đủ/không chứa hết":', '这辆小车太挤了，坐____六个人。', 'Zhè liàng xiǎochē tài jǐ le, zuò ____ liù gè rén.', ['不下', '不上', '不出', '不完'], '不下', 'V + 不下 diễn tả không gian không đủ sức chứa (坐不下 = không đủ chỗ ngồi).', '这辆小车太挤了，坐不下六个人。'),
      mc('b3q13', 'Chọn liên từ đúng cho câu "Đã hứa thì phải làm":', '____你已经答应了别人，就一定要做到。', '____ nǐ yǐjīng dāying le biérén, jiù yídìng yào zuòdào.', ['既然', '即使', '除非', '无论'], '既然', '既然……就…… (Đã... thì...) đưa ra sự thật đã rồi để suy luận kết quả/yêu cầu phía sau.', '既然你已经答应了别人，就一定要做到。'),
      mc('b3q14', 'Chọn từ nhấn mạnh lời khuyên "tuyệt đối đừng":', '明天有重要面试，今晚____别熬夜。', 'Míngtiān yǒu zhòngyào miànshì, jīnwǎn ____ bié áoyè.', ['千万', '几乎', '毕竟', '稍微'], '千万', '千万 (qiānwàn) thường đi với 要 / 别 / 不要 để dặn dò khẩn thiết.', '明天有重要面试，今晚千万别熬夜。'),
      mc('b3q15', 'Chọn giới từ đúng nghĩa "căn cứ theo":', '我们必须____合同规定按时完成任务。', 'Wǒmen bìxū ____ hétong guīdìng ànshí wánchéng rènwu.', ['按照', '由于', '至于', '随着'], '按照', '按照 (ànzhào) = tuân theo, căn cứ theo quy định/tiêu chuẩn.', '我们必须按照合同规定按时完成任务。'),
      mc('b3q16', 'Chọn cấu trúc 越A越B đúng:', '汉语是越学____的语言。', 'Hànyǔ shì yuè xué ____ de yǔyán.', ['越有意思', '很有意思', '越来越有意思', '更有意思'], '越有意思', 'Cấu trúc 越 + V/Adj + 越 + V/Adj diễn tả sự tăng tiến tỷ lệ thuận.', '汉语是越学越有意思的语言。'),

      fb('b3q17', 'Điền bổ ngữ khả năng (phủ định) nghĩa là "không ăn hết nổi":', '这些菜太多了，我一个人吃____。', 'Zhèxiē cài tài duō le, wǒ yígè rén chī ____.', '不完', ['不下', 'bùwán', 'buwan', 'bùxià', 'buxia'], '吃不完 (không ăn hết được) hoặc 吃不下 (ăn không nổi nữa).', '这些菜太多了，我一个人吃不完。'),
      fb('b3q18', 'Điền từ nối cặp với 只要:', '只要你提前准备，明天演讲____不会紧张。', 'Zhǐyào nǐ tíqián zhǔnbèi, míngtiān yǎnjiǎng ____ bú huì jǐnzhāng.', '就', ['jiù', 'jiu'], 'Cặp liên từ cố định: 只要……就…….', '只要你提前准备，明天演讲就不会紧张。'),
      fb('b3q19', 'Điền từ nối cặp với 无论 / 不管:', '无论遇到什么困难，我们____不能轻易放弃。', 'Wúlùn yùdào shénme kùnnan, wǒmen ____ bù néng qīngyì fàngqì.', '都', ['也', 'dōu', 'dou', 'yě', 'ye'], '无论 / 不管 + điều kiện bất kỳ + 都 / 也.', '无论遇到什么困难，我们都不能轻易放弃。'),
      fb('b3q20', 'Điền phó từ nghĩa "nhận ra (bằng tai)":', '一听声音，我就听____是你了！', 'Yì tīng shēngyīn, wǒ jiù tīng ____ shì nǐ le!', '出来', ['chūlái', 'chulai'], '听出来 = nghe và nhận ra (từ chưa biết sang biết rõ).', '一听声音，我就听出来是你了！'),
      fb('b3q21', 'Điền phó từ "vừa mới" (đứng sau chủ ngữ):', '我____毕业两个月，正在找工作。', 'Wǒ ____ bìyè liǎng gè yuè, zhèngzài zhǎo gōngzuò.', '刚', ['刚刚', 'gāng', 'gang'], '刚 có thể đi cùng thời lượng tương đối (毕业两个月), còn 刚才 chỉ nói vài phút trước.', '我刚毕业两个月，正在找工作。'),
      fb('b3q22', 'Điền phó từ nghĩa "sẽ lặp lại":', '这道题我没听懂，请老师____讲一遍吧。', 'Zhè dào tí wǒ méi tīngdǒng, qǐng lǎoshī ____ jiǎng yí biàn ba.', '再', ['zài', 'zai'], 'Yêu cầu lặp lại hành động chưa diễn ra dùng 再.', '这道题我没听懂，请老师再讲一遍吧。'),

      ec('b3q23', 'Sửa lỗi dùng 很 trong cấu trúc 越来越:', '随着练习，他的发音越来越很标准了。', 'Suízhe liànxí, tā de fāyīn yuè lái yuè hěn biāozhǔn le.', '随着练习，他的发音越来越标准了。', ['随着练习，他的发音越来越标准了'], 'Bản thân 越来越 đã mang ý nghĩa mức độ tăng tiến nên không thêm 很 vào sau.'),
      ec('b3q24', 'Sửa lỗi dùng 刚 ở đầu câu trước chủ ngữ:', '刚我看见老师进图书馆了。', 'Gāng wǒ kànjiàn lǎoshī jìn túshūguǎn le.', '刚才我看见老师进图书馆了。', ['刚才我看见老师进图书馆了', '我刚看见老师进图书馆了'], 'Phải đổi 刚 thành 刚才 ở đầu câu, hoặc chuyển 刚 ra sau chủ ngữ 我.'),
      ec('b3q25', 'Sửa lỗi ghép Bổ ngữ khả năng vào câu chữ 把:', '这本小说太厚，我两天把书看不完。', 'Zhè běn xiǎoshuō tài hòu, wǒ liǎng tiān bǎ shū kàn bu wán.', '这本小说太厚，我两天看不完。', ['这本小说太厚，我两天看不完', '这本小说太厚，我两天看不完这本书'], 'Bổ ngữ khả năng (看不完) không dùng trong câu chữ 把.'),
      ec('b3q26', 'Sửa lỗi phối hợp sai cặp liên từ 只有...就...:', '只有多听多说，就能提高口语水平。', 'Zhǐyǒu duō tīng duō shuō, jiù néng tígāo kǒuyǔ shuǐpíng.', '只有多听多说，才能提高口语水平。', ['只有多听多说，才能提高口语水平', '只要多听多说，就能提高口语水平'], '只有 bắt buộc đi với 才; hoặc đổi 只有 thành 只要 để đi với 就.'),
      ec('b3q27', 'Sửa lỗi dùng sai 关于 và 对于 sau chủ ngữ:', '我关于环境保护很关心。', 'Wǒ guānyú huánjìng bǎohù hěn guānxīn.', '我对于环境保护很关心。', ['我对于环境保护很关心', '我对环境保护很关心'], 'Sau chủ ngữ biểu thị thái độ với đối tượng phải dùng 对 hoặc 对于, không dùng 关于.'),

      sr('b3q28', 'Sắp xếp thành câu có 随着 và 越来越:', ['越来越方便', '人们的生活', '随着互联网的发展', '变得'], '随着互联网的发展人们的生活变得越来越方便', 'Trạng ngữ 随着... đứng đầu câu, theo sau là S + 变得 + 越来越方便.'),
      sr('b3q29', 'Sắp xếp thành câu có 只有...才...:', ['才能', '只有', '取得好成绩', '认真复习'], '只有认真复习才能取得好成绩', 'Cấu trúc điều kiện duy nhất: 只有 + điều kiện + 才能 + kết quả.'),
      sr('b3q30', 'Sắp xếp thành câu có Bổ ngữ khả năng:', ['太远了', '黑板上的字', '看不清楚', '我坐得'], '我坐得太远了黑板上的字看不清楚', 'Nêu nguyên nhân (我坐得太远了) rồi kết quả khả năng (黑板上的字看不清楚).'),
      sr('b3q31', 'Sắp xếp thành câu có 刚才 và 又:', ['又打电话', '刚才', '客户', '确认合同了'], '刚才客户又打电话确认合同了', 'Thời gian 刚才 + Chủ ngữ 客户 + 又 + Hành động.'),
      sr('b3q32', 'Sắp xếp thành câu phức 既然...就...:', ['就别再', '既然', '后悔了', '已经决定了'], '既然已经决定了就别再后悔了', '既然 + sự việc đã rồi + 就 + lời khuyên.'),
      mc('b3q33', 'Chọn cấu trúc nhấn mạnh 是……的 đúng cho sự việc đã xảy ra:', '请问，你____怎么来上海的？', 'Qǐngwèn, nǐ ____ zěnme lái Shànghǎi de?', ['是', '有', '在', '被'], '是', 'Câu nhấn mạnh phương thức/thời gian/địa điểm trong quá khứ dùng cấu trúc S + 是 + [thành phần nhấn mạnh] + V + 的.', '请问，你是怎么来上海的？'),
      mc('b3q34', 'Chọn từ nối nhấn mạnh trường hợp cực đoan nhất:', '他今天太忙了，____一口水都还没来得及喝。', 'Tā jīntiān tài máng le, ____ yì kǒu shuǐ dōu hái méi láidejí hē.', ['连', '比', '把', '被'], '连', '连……都/也…… = Ngay cả... cũng...', '他今天太忙了，连一口水都还没来得及喝。'),
      sr('b3q35', 'Sắp xếp thành câu có 一……就……:', ['就开始', '她一回家', '复习生词', '放下书包'], '她一回家放下书包就开始复习生词', '一 + hành động 1 + 就 + hành động 2 nối tiếp ngay lập tức.'),
    ],
  },
];
