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

export const BUILTIN_EXERCISES_4_TO_6: ExerciseSet[] = [
  // ==================== BỘ ĐỀ QUYỂN 4 (32 câu) ====================
  {
    id: 'ex-book4',
    title: 'HSK 4 (3.0) — Bộ 1: Liên từ nâng cao, Thương mại & Thành ngữ',
    description: '32 câu chuẩn HSK 4 (3.0): 不是...而是..., 之所以...是因为..., 与其...不如..., 果然/竟然, 除了...以外, thành ngữ cốt lõi.',
    book: 4,
    hsk: 4,
    hskRangeLabel: 'HSK 4',
    topic: 'HSK 4 (3.0) — Trung cấp 4',
    isBuiltIn: true,
    createdAt: 1735689600300,
    questions: [
      mc('b4q1', 'Chọn liên từ hoàn thành cấu trúc đối lập:', '成功____靠运气，____靠日复一日的积累。', 'Chénggōng ____ kào yùnqì, ____ kào rìfùyírì de jīlěi.', ['不是……而是……', '虽然……但是……', '既……又……', '不仅……而且……'], '不是……而是……', 'Bác bỏ vế 1 và khẳng định vế 2 dùng 不是……而是…… ("không phải... mà là...").', '成功不是靠运气，而是靠日复一日的积累。'),
      mc('b4q2', 'Chọn cặp từ nhấn mạnh Kết quả → Nguyên nhân:', '这家餐厅____生意这么火，____菜品新鲜、服务周到。', 'Zhè jiā cāntīng ____ shēngyi zhème huǒ, ____ càipǐn xīnxiān, fúwù zhōudào.', ['之所以……是因为……', '因为……所以……', '只要……就……', '既然……就……'], '之所以……是因为……', 'Đưa kết quả lên trước và giải thích nguyên nhân ở vế sau dùng 之所以……是因为…….', '这家餐厅之所以生意这么火，是因为菜品新鲜、服务周到。'),
      mc('b4q3', 'Chọn cặp từ biểu thị "Thay vì A, chi bằng B":', '____在这里抱怨困难，____马上想办法解决。', '____ zài zhèlǐ bàoyuàn kùnnan, ____ mǎshàng xiǎng bànfǎ jiějué.', ['与其……不如……', '宁可……也不……', '不仅……还……', '无论……都……'], '与其……不如……', '与其 A，不如 B khuyên bỏ cách A kém hiệu quả để chọn cách B tối ưu hơn.', '与其在这里抱怨困难，不如马上想办法解决。'),
      mc('b4q4', 'Chọn phó từ đúng nghĩa "quả nhiên đúng như dự đoán":', '天气预报说下午会降温，出门一看____冷多了。', 'Tiānqì yùbào shuō xiàwǔ huì jiàngwēn, chūmén yíkàn ____ lěng duō le.', ['果然', '竟然', '居然', '反而'], '果然', 'Kết quả trùng khớp hoàn toàn với dự báo trước đó → dùng 果然 (guǒrán).', '天气预报说下午会降温，出门一看果然冷多了。'),
      mc('b4q5', 'Chọn phó từ biểu thị sự bất ngờ ngoài dự liệu:', '谁也没想到，这个新手____在决赛中拿了冠军！', 'Shéi yě méi xiǎngdào, zhège xīnshǒu ____ zài juésài zhōng ná le guànjūn!', ['竟然', '果然', '本来', '幸亏'], '竟然', '竟然 (hoặc 居然) bày tỏ ngạc nhiên vì kết quả vượt xa dự đoán.', '谁也没想到，这个新手竟然在决赛中拿了冠军！'),
      mc('b4q6', 'Chọn từ phù hợp nghĩa loại trừ với 除了...以外:', '除了小王以外，今天全班同学____按时交了作业。', 'Chúle Xiǎo Wáng yǐwài, jīntiān quánbān tóngxué ____ ànshí jiāo le zuòyè.', ['都', '还', '也', '又'], '都', '除了 A 以外，都... mang nghĩa loại trừ A ra khỏi tập thể (chỉ mình Tiểu Vương chưa nộp).', '除了小王以外，今天全班同学都按时交了作业。'),
      mc('b4q7', 'Chọn thành ngữ nghĩa "làm ít công nhiều, hiệu quả gấp đôi":', '掌握正确的学习方法，可以让你____。', 'Zhǎngwò zhèngquè de xuéxí fāngfǎ, kěyǐ ràng nǐ ____.', ['事半功倍', '半途而废', '画蛇添足', '守株待兔'], '事半功倍', '事半功倍 (shì bàn gōng bèi) = công sức bỏ ra một nửa nhưng hiệu quả gấp đôi.', '掌握正确的学习方法，可以让你事半功倍。'),
      mc('b4q8', 'Chọn thành ngữ nghĩa "vẽ rắn thêm chân / làm thừa thãi":', '这篇文章已经写得很完整了，再加最后一段反而____。', 'Zhè piān wénzhāng yǐjīng xiě de hěn wánzhěng le, zài jiā zuìhòu yí duàn fǎn\'ér ____.', ['画蛇添足', '精益求精', '一举两得', '名副其实'], '画蛇添足', '画蛇添足 chỉ việc làm thêm chi tiết thừa thãi khiến tổng thể kém đi.', '这篇文章已经写得很完整了，再加最后一段反而画蛇添足。'),
      mc('b4q9', 'Chọn thành ngữ nghĩa "bỏ cuộc giữa chừng":', '学语言最怕____，每天坚持才是秘诀。', 'Xué yǔyán zuì pà ____, měitiān jiānchí cái shì mìjué.', ['半途而废', '持之以恒', '循序渐进', '脚踏实地'], '半途而废', '半途而废 = bỏ dở giữa đường.', '学语言最怕半途而废，每天坚持才是秘诀。'),
      mc('b4q10', 'Chọn động từ thương mại đúng cho "ký kết hợp đồng":', '双方经过两轮谈判，终于正式____了合作协议。', 'Shuāngfāng jīngguò liǎng lún tánpàn, zhōngyú zhèngshì ____ le hézuò xiéyì.', ['签订', '签字', '登记', '录取'], '签订', '签订 + 合同/协议 (ký kết hợp đồng/thỏa thuận) là kết hợp từ chuẩn.', '双方经过两轮谈判，终于正式签订了合作协议。'),
      mc('b4q11', 'Chọn liên từ nhượng bộ giả định phù hợp:', '____遇到再大的阻力，团队也不会放弃这个创新项目。', '____ yùdào zài dà de zǔlì, tuánduì yě bú huì fàngqì zhège chuàngxīn xiàngmù.', ['即使', '因为', '既然', '虽然'], '即使', '即使……也…… (Cho dù... cũng vẫn...) dùng với vế sau có 也.', '即使遇到再大的阻力，团队也不会放弃这个创新项目。'),
      mc('b4q12', 'Chọn động từ đúng nghĩa "khắc phục (khó khăn)":', '只要大家齐心协力，一定能____眼前的困难。', 'Zhǐyào dàjiā qíxīnxiélì, yídìng néng ____ yǎnqián de kùnnan.', ['克服', '战胜', '避免', '消除'], '克服', '克服困难 (khắc phục khó khăn) là cụm từ cố định chuẩn HSK 4.', '只要大家齐心协力，一定能克服眼前的困难。'),
      mc('b4q13', 'Chọn từ chỉ sắc thái "rất đáng tiếc":', '很____，由于航班延误，我没能赶上开幕式。', 'Hěn ____, yóuyú hángbān yánwù, wǒ méi néng gǎnshàng kāimùshì.', ['遗憾', '后悔', '委屈', '嫉妒'], '遗憾', '遗憾 (yíhàn) = đáng tiếc (vì hoàn cảnh khách quan).', '很遗憾，由于航班延误，我没能赶上开幕式。'),
      mc('b4q14', 'Chọn thành ngữ nghĩa "trong họa có phúc":', '丢了旧工作后他反而找到了更好的平台，真是____。', 'Diū le jiù gōngzuò hòu tā fǎn\'ér zhǎodào le gèng hǎo de píngtái, zhēn shì ____.', ['塞翁失马', '井底之蛙', '对牛弹琴', '拔苗助长'], '塞翁失马', '塞翁失马，焉知非福 = Tái ông mất ngựa, biết đâu lại là phúc.', '真是塞翁失马，焉知非福。'),
      mc('b4q15', 'Chọn câu phản vấn nhấn mạnh sự hiển nhiên:', '这么简单的常识，____你不知道吗？', 'Zhème jiǎndān de chángshí, ____ nǐ bù zhīdào ma?', ['难道', '究竟', '到底', '何必'], '难道', '难道……吗？ nhấn mạnh giọng điệu phản vấn ("Chẳng lẽ... sao?").', '这么简单的常识，难道你不知道吗？'),
      mc('b4q16', 'Chọn từ đúng chỉ "phản hồi của khách hàng":', '我们非常重视每一位用户的真实____。', 'Wǒmen fēicháng zhòngshì měi yí wèi yònghù de zhēnshí ____.', ['反馈', '反映', '汇报', '投诉'], '反馈', '用户反馈 (yònghù fǎnkuì) = phản hồi của người dùng.', '我们非常重视每一位用户的真实反馈。'),

      fb('b4q17', 'Điền liên từ hoàn thành cặp 不是……____……:', '我迟到不是因为睡懒觉，____因为路上出了事故。', 'Wǒ chídào bú shì yīnwèi shuì lǎnjiào, ____ yīnwèi lùshàng chū le shìgù.', '而是', ['érshì', 'ershi'], 'Cấu trúc cố định 不是……而是…….', '我迟到不是因为睡懒觉，而是因为路上出了事故。'),
      fb('b4q18', 'Điền từ hoàn thành cấu trúc 之所以……____……:', '他之所以能说一口地道汉语，____每天坚持朗读。', 'Tā zhīsuǒyǐ néng shuō yì kǒu dìdao Hànyǔ, ____ měitiān jiānchí lǎngdú.', '是因为', ['shì yīnwèi', 'shiyinwei', '因为'], '之所以 + Kết quả + 是因为 + Nguyên nhân.', '他之所以能说一口地道汉语，是因为每天坚持朗读。'),
      fb('b4q19', 'Điền từ nối hoàn thành cấu trúc song song 既……____……:', '这个方案____节省成本，又提高了质量。', 'Zhège fāng\'àn ____ jiéshěng chéngběn, yòu tígāo le zhìliàng.', '既', ['jì', 'ji'], '既……又…… diễn tả đồng thời có hai đặc điểm/ưu điểm.', '这个方案既节省成本，又提高了质量。'),
      fb('b4q20', 'Điền từ hoàn thành câu 除了...以外 mang nghĩa BỔ SUNG:', '除了川菜以外，我____非常喜欢清淡的粤菜。', 'Chúle Chuāncài yǐwài, wǒ ____ fēicháng xǐhuan qīngdàn de Yuècài.', '还', ['也', 'hái', 'hai', 'yě', 'ye'], '除了...以外 đi với 还 hoặc 也 biểu thị bao gồm và bổ sung thêm.', '除了川菜以外，我还非常喜欢清淡的粤菜。'),
      fb('b4q21', 'Điền động từ nghĩa "gánh vác / chịu trách nhiệm":', '既然是你负责的项目，出现问题就应该主动____责任。', 'Jìrán shì nǐ fùzé de xiàngmù, chūxiàn wèntí jiù yīnggāi zhǔdòng ____ zérèn.', '承担', ['chéngdān', 'chengdan'], '承担责任 (gánh vác/chịu trách nhiệm) là kết hợp chuẩn.', '出现问题就应该主动承担责任。'),
      fb('b4q22', 'Điền thành ngữ 4 chữ nghĩa "tiến hành từng bước một":', '学习汉字不能急于求成，必须____。', 'Xuéxí Hànzì bù néng jíyúqiúchéng, bìxū ____.', '循序渐进', ['xúnxùjiànjìn', 'xunxujianjin'], '循序渐进 = tiến từng bước theo trình tự hợp lý.', '学习汉字必须循序渐进。'),

      ec('b4q23', 'Sửa lỗi dùng sai 果然 thay cho 竟然:', '他平时从不运动，今天果然跑完了全程马拉松！', 'Tā píngshí cóng bù yùndòng, jīntiān guǒrán pǎowán le quánchéng mǎlāsōng!', '他平时从不运动，今天竟然跑完了全程马拉松！', ['他平时从不运动，今天竟然跑完了全程马拉松', '他平时从不运动，今天居然跑完了全程马拉松！', '他平时从不运动，今天居然跑完了全程马拉松'], 'Kết quả trái ngược hoàn toàn dự đoán phải dùng 竟然 hoặc 居然, không dùng 果然.'),
      ec('b4q24', 'Sửa lỗi dùng sai cặp 虽然...也... khi nói tình huống giả định:', '虽然明天刮台风，我们也会按时去上班。', 'Suīrán míngtiān guā táifēng, wǒmen yě huì ànshí qù shàngbān.', '即使明天刮台风，我们也会按时去上班。', ['即使明天刮台风，我们也会按时去上班', '哪怕明天刮台风，我们也会按时去上班'], 'Giả thiết cực đoan chưa xảy ra đi với 也 dùng 即使 hoặc 哪怕.'),
      ec('b4q25', 'Sửa lỗi đảo lộn vị trí kết quả và nguyên nhân trong 之所以...是因为...:', '之所以他每天熬夜，是因为他今天精神很差。', 'Zhīsuǒyǐ tā měitiān áoyè, shì yīnwèi tā jīntiān jīngshen hěn chà.', '他今天之所以精神很差，是因为他每天熬夜。', ['他今天之所以精神很差，是因为他每天熬夜'], '之所以 đứng trước KẾT QUẢ (精神很差), 是因为 đứng trước NGUYÊN NHÂN (每天熬夜).'),
      ec('b4q26', 'Sửa lỗi dùng 哪怕 đi với 但是:', '哪怕任务再重，但是我们也要保质保量完成。', 'Nǎpà rènwu zài zhòng, dànshì wǒmen yě yào bǎozhì bǎoliàng wánchéng.', '哪怕任务再重，我们也要保质保量完成。', ['哪怕任务再重，我们也要保质保量完成'], '哪怕 / 即使 đã đi với 也 thì không dùng thêm 但是.'),
      ec('b4q27', 'Sửa lỗi thừa từ phủ định trong câu hỏi phản vấn 难道...吗:', '这么重要的事，难道你没不记得了吗？', 'Zhème zhòngyào de shì, nándào nǐ méi bù jìde le ma?', '这么重要的事，难道你不记得了吗？', ['这么重要的事，难道你不记得了吗'], 'Không dùng đồng thời hai từ phủ định 没不; sửa thành 不记得了吗.'),

      sr('b4q28', 'Sắp xếp thành câu có 之所以...是因为...:', ['是因为', '受到欢迎', '之所以', '产品性价比高', '这个品牌'], '这个品牌之所以受到欢迎是因为产品性价比高', 'S + 之所以 + Kết quả (受到欢迎) + 是因为 + Nguyên nhân (产品性价比高).'),
      sr('b4q29', 'Sắp xếp thành câu có 与其...不如...:', ['与其', '不如', '等待机会', '主动创造机会'], '与其等待机会不如主动创造机会', '与其 + phương án bị động + 不如 + phương án chủ động.'),
      sr('b4q30', 'Sắp xếp thành câu có 不是...而是...:', ['真正打动客户的', '而是', '低廉的价格', '不是', '贴心的服务'], '真正打动客户的不是低廉的价格而是贴心的服务', 'Chủ ngữ + 不是 A + 而是 B.'),
      sr('b4q31', 'Sắp xếp thành câu có 既...又...:', ['既环保', '骑自行车上班', '锻炼身体', '又能'], '骑自行车上班既环保又能锻炼身体', 'Chủ ngữ + 既 + A + 又 + B.'),
      sr('b4q32', 'Sắp xếp thành câu chứa thành ngữ 举足轻重:', ['的作用', '沟通能力', '起着', '在团队合作中', '举足轻重'], '沟通能力在团队合作中起着举足轻重的作用', 'Cụm cố định: 在...中起着举足轻重的作用.'),
    ],
  },

  // ==================== BỘ ĐỀ QUYỂN 5 (32 câu) ====================
  {
    id: 'ex-book5',
    title: 'HSK 5–6 (3.0) — Nghị luận, Hư từ văn viết & Thành ngữ Trung cấp',
    description: '32 câu chuẩn HSK 5–6 (3.0): 非但...反而..., 从而/进而, 鉴于/基于/旨在, 以致/以便, 为...所..., từ vựng kinh tế - AI - môi trường.',
    book: 5,
    hsk: 5,
    hskRangeLabel: 'HSK 5–6',
    topic: 'HSK 5–6 (3.0) — Trung cấp nâng cao',
    isBuiltIn: true,
    createdAt: 1735689600400,
    questions: [
      mc('b5q1', 'Chọn liên từ đúng cho cấu trúc tăng tiến trái chiều:', '面对竞争压力，他____没有退缩，____激发了更大的潜力。', 'Miànduì jìngzhēng yālì, tā ____ méiyǒu tuìsuō, ____ jīfā le gèng dà de qiánlì.', ['非但……反而……', '因为……所以……', '即使……也……', '既……又……'], '非但……反而……', '非但……反而…… = chẳng những không... mà ngược lại còn...', '面对竞争压力，他非但没有退缩，反而激发了更大的潜力。'),
      mc('b5q2', 'Chọn liên từ nối hậu quả ngoài ý muốn (tiêu cực):', '前期调研不够充分，____项目上线后出现不少问题。', 'Qiánqī diàoyán búgòu chōngfèn, ____ xiàngmù shàngxiàn hòu chūxiàn bùshǎo wèntí.', ['以致', '以便', '以免', '从而'], '以致', '以致 (yǐzhì) dẫn ra hậu quả tiêu cực không mong muốn ("đến nỗi mà").', '前期调研不够充分，以致项目上线后出现不少问题。'),
      mc('b5q3', 'Chọn liên từ nối mục đích thuận lợi ("để tiện cho"):', '请把会议资料提前上传到云盘，____大家提前熟悉内容。', 'Qǐng bǎ huìyì zīliào tíqián shàngchuán dào yúnpán, ____ dàjiā tíqián shúxī nèiróng.', ['以便', '以致', '致使', '反之'], '以便', '以便 (yǐbiàn) = để tiện cho mục đích tích cực ở vế sau.', '请把会议资料提前上传到云盘，以便大家提前熟悉内容。'),
      mc('b5q4', 'Chọn giới từ văn viết nghĩa "Xét thấy tình hình...":', '____目前市场需求变化迅速，公司决定调整年度战略。', '____ mùqián shìchǎng xūqiú biànhuà xùnsù, gōngsī juédìng tiáozhěng niándù zhànlüè.', ['鉴于', '旨在', '以便', '进而'], '鉴于', '鉴于 (jiànyú) = xét thấy, căn cứ vào tình huống khách quan nêu ở vế 1.', '鉴于目前市场需求变化迅速，公司决定调整年度战略。'),
      mc('b5q5', 'Chọn động từ văn viết nghĩa "nhằm mục đích":', '这项新政策____鼓励中小企业加快数字化转型。', 'Zhè xiàng xīn zhèngcè ____ gǔlì zhōngxiǎo qǐyè jiākuài shùzìhuà zhuǎnxíng.', ['旨在', '基于', '鉴于', '凭借'], '旨在', '旨在 (zhǐzài) + mục đích = nhằm mục đích...', '这项新政策旨在鼓励中小企业加快数字化转型。'),
      mc('b5q6', 'Chọn cấu trúc bị động văn viết chuẩn:', '她的善良与专业精神，很快____全体员工____认可。', 'Tā de shànliáng yǔ zhuānyè jīngshén, hěn kuài ____ quántǐ yuángōng ____ rènkě.', ['为……所……', '把……给……', '以……为……', '由……而……'], '为……所……', '为 + Tác nhân + 所 + Động từ là cấu trúc bị động trang trọng tương đương 被.', '她的善良与专业精神，很快为全体员工所认可。'),
      mc('b5q7', 'Chọn từ nối thể hiện tiến thêm một bước sâu hơn:', '企业先巩固国内市场，____拓展东南亚跨境电商业务。', 'Qǐyè xiān gǒnggù guónèi shìchǎng, ____ tuòzhǎn Dōngnányà kuàjìng diànshāng yèwù.', ['进而', '反而', '以致', '何况'], '进而', '进而 (jìn\'ér) nối bước tiếp theo ở cấp độ cao/rộng hơn bước trước.', '企业先巩固国内市场，进而拓展东南亚跨境电商业务。'),
      mc('b5q8', 'Chọn giới từ nghĩa "dựa trên cơ sở":', '这项结论是____大量临床实验数据得出的。', 'Zhè xiàng jiélùn shì ____ dàliàng línchuáng shíyàn shùjù déchū de.', ['基于', '旨在', '以致', '以免'], '基于', '基于 (jīyú) + căn cứ/nền tảng = dựa trên cơ sở...', '这项结论是基于大量临床实验数据得出的。'),
      mc('b5q9', 'Chọn động từ văn viết đúng nghĩa "khắc phục, bù đắp (thiếu sót)":', '我们要通过持续优化流程，来____前期经验不足的短板。', 'Wǒmen yào tōngguò chíxù yōuhuà liúchéng, lái ____ qiánqī jīngyàn bùzú de duǎnbǎn.', ['弥补', '削弱', '遏制', '扭转'], '弥补', '弥补短板/不足/损失 = bù đắp thiếu sót/tổn thất.', '我们要通过持续优化流程来弥补不足。'),
      mc('b5q10', 'Chọn thành ngữ nghĩa "ảnh hưởng âm thầm lâu dài":', '父母的言行举止对孩子的成长起着____的作用。', 'Fùmǔ de yánxíng jǔzhǐ duì háizi de chéngzhǎng qǐzhe ____ de zuòyòng.', ['潜移默化', '迎刃而解', '防微杜渐', '刻不容缓'], '潜移默化', '潜移默化 (qián yí mò huà) = ảnh hưởng âm thầm, mưa dầm thấm lâu.', '父母的言行举止对孩子的成长起着潜移默化的作用。'),
      mc('b5q11', 'Chọn thành ngữ nghĩa "lo xa phòng trước khi rủi ro đến":', '面对经济周期波动，企业必须提前做好风险预案，做到____。', 'Miànduì jīngjì zhōuqī bōdòng, qǐyè bìxū tíqián zuòhǎo fēngxiǎn yù\'àn, zuòdào ____.', ['未雨绸缪', '雪中送炭', '亡羊补牢', '大器晚成'], '未雨绸缪', '未雨绸缪 = chuẩn bị phòng ngừa từ trước khi trời đổ mưa.', '企业必须做好风险预案，做到未雨绸缪。'),
      mc('b5q12', 'Chọn thành ngữ nghĩa "vấn đề khó được giải quyết dễ dàng":', '找到症结所在后，剩下的技术难题便____。', 'Zhǎodào zhēngjié suǒzài hòu, shèngxià de jìshù nántí biàn ____.', ['迎刃而解', '半途而废', '适可而止', '厚积薄发'], '迎刃而解', '迎刃而解 = như chẻ tre, giải quyết cực kỳ trôi chảy.', '找到症结所在后，剩下的技术难题便迎刃而解。'),
      mc('b5q13', 'Chọn thành ngữ nghĩa "giúp đỡ đúng lúc khó khăn nhất":', '在公司资金最紧张时，这笔投资真是____。', 'Zài gōngsī zījīn zuì jǐnzhāng shí, zhè bǐ tóuzī zhēn shì ____.', ['雪中送炭', '锦上添花', '量力而行', '一视同仁'], '雪中送炭', '雪中送炭 (tuyết rơi tặng than) = giúp đúng lúc nguy cấp nhất; còn 锦上添花 = tốt rồi lại thêm tốt.', '这笔投资真是雪中送炭。'),
      mc('b5q14', 'Chọn tính từ văn viết đi với "thách thức / tình hình":', '当前全球生态保护面临着十分____的形势。', 'Dāngqián quánqiú shēngtài bǎohù miànlínzhe shífēn ____ de xíngshì.', ['严峻', '严肃', '严格', '严厉'], '严峻', '形势严峻 / 严峻挑战 (tình hình nghiêm trọng/thách thức gay go) là kết hợp từ chuẩn HSK 5.', '当前全球生态保护面临着十分严峻的形势。'),
      mc('b5q15', 'Chọn động từ văn viết nghĩa "ngăn chặn, kiềm chế (xu hướng xấu)":', '有关部门采取有力措施，有效____了非法排放现象。', 'Yǒuguān bùmén cǎiqǔ yǒulì cuòshī, yǒuxiào ____ le fēifǎ páifàng xiànxiàng.', ['遏制', '凸显', '彰显', '蕴含'], '遏制', '遏制 (èzhì) = kiềm chế, ngăn chặn xu hướng tiêu cực lan rộng.', '有关部门采取有力措施，有效遏制了非法排放现象。'),
      mc('b5q16', 'Chọn cụm chuyển ý kết luận toàn bài:', '____，只有平衡效率与公平，社会才能实现长远发展。', '____, zhǐyǒu pínghéng xiàolǜ yǔ gōngpíng, shèhuì cái néng shíxiàn chángyuǎn fāzhǎn.', ['综上所述', '换言之', '与此同时', '除此之外'], '综上所述', '综上所述 = tổng hợp những điều đã trình bày ở trên (dùng mở đầu đoạn kết).', '综上所述，只有平衡效率与公平，社会才能实现长远发展。'),

      fb('b5q17', 'Điền từ hoàn thành cấu trúc tăng tiến trái chiều 非但……____……:', '这次失误非但没有打击他的信心，____让他看清了改进方向。', 'Zhè cì shīwù fēidàn méiyǒu dǎjī tā de xìnxīn, ____ ràng tā kànqīng le gǎijìn fāngxiàng.', '反而', ['fǎn\'ér', 'faner'], '非但……反而…… tạo sự đối lập mạnh mẽ giữa kỳ vọng và thực tế.', '这次失误非但没有打击他的信心，反而让他看清了改进方向。'),
      fb('b5q18', 'Điền từ hoàn thành cấu trúc bị động văn viết 为……____……:', '他的学术成果已逐渐为国际同行____公认。', 'Tā de xuéshù chéngguǒ yǐ zhújiàn wéi guójì tóngháng ____ gōngrèn.', '所', ['suǒ', 'suo'], 'Cấu trúc cố định: 为 + đối tượng + 所 + động từ.', '他的学术成果已逐渐为国际同行所公认。'),
      fb('b5q19', 'Điền giới từ nghĩa "nhờ vào (thực lực/kinh nghiệm)":', '她____扎实的双语功底，顺利通过了同声传译考核。', 'Tā ____ zhāshi de shuāngyǔ gōngdǐ, shùnlì tōngguò le tóngshēng chuányì kǎohé.', '凭借', ['píngjiè', 'pingjie', '凭'], '凭借 (píngjiè) = dựa vào, nhờ vào năng lực/ưu thế.', '她凭借扎实的双语功底通过了考核。'),
      fb('b5q20', 'Điền thành ngữ 4 chữ nghĩa "nước chảy đá mòn":', '只要每天坚持背三十个单词，____，一年后词汇量必然大增。', 'Zhǐyào měitiān jiānchí bèi sānshí gè dāncí, ____, yì nián hòu cíhuìliàng bìrán dàzēng.', '水滴石穿', ['shuǐdīshíchuān', 'shuidishichuan'], '水滴石穿 ví sự kiên trì bền bỉ ắt làm nên kết quả lớn.', '水滴石穿，一年后词汇量必然大增。'),
      fb('b5q21', 'Điền liên từ "từ đó mà" nối biện pháp với kết quả:', '我们优化了算法结构，____大幅降低了服务器能耗。', 'Wǒmen yōuhuà le suànfǎ jiégòu, ____ dàfú jiàngdī le fúwùqì nénghào.', '从而', ['cóng\'ér', 'conger'], '从而 nối hành động/biện pháp trước đó với kết quả đạt được.', '我们优化了算法结构，从而大幅降低了服务器能耗。'),
      fb('b5q22', 'Điền cụm 4 chữ nghĩa "không cần phải nghi ngờ / không cần bàn cãi":', '____，健康是一切事业发展的基石。', '____, jiànkāng shì yíqiè shìyè fāzhǎn de jīshí.', '毋庸置疑', ['毫无疑问', '不可否认', 'wúyōngzhìyí', 'haowuyiwen'], '毋庸置疑 / 毫无疑问 đều diễn tả chân lý hiển nhiên.', '毋庸置疑，健康是一切事业发展的基石。'),

      ec('b5q23', 'Sửa lỗi nhầm lẫn giữa 以致 và 以便:', '我们整理了一份详细清单，以致新员工能快速上手工作。', 'Wǒmen zhěnglǐ le yí fèn xiángxì qīngdān, yǐzhì xīn yuángōng néng kuàisù shàngshǒu gōngzuò.', '我们整理了一份详细清单，以便新员工能快速上手工作。', ['我们整理了一份详细清单，以便新员工能快速上手工作'], 'Mục đích tích cực phải dùng 以便, không dùng 以致 (hậu quả xấu).'),
      ec('b5q24', 'Sửa lỗi nhầm lẫn giữa 鉴于 và 旨在:', '旨在天气骤变，原定户外的音乐会改为室内举行。', 'Zhǐzài tiānqì zhòubiàn, yuándìng hùwài de yīnyuèhuì gǎiwéi shìnèi jǔxíng.', '鉴于天气骤变，原定户外的音乐会改为室内举行。', ['鉴于天气骤变，原定户外的音乐会改为室内举行'], 'Đưa ra nguyên nhân/tình huống khách quan phải dùng 鉴于, không dùng 旨在.'),
      ec('b5q25', 'Sửa lỗi kết hợp từ (động từ + tân ngữ) sai:', '大家要努力提高环境保护的意识水平质量。', 'Dàjiā yào nǔlì tígāo huánjìng bǎohù de yìshí shuǐpíng zhìliàng.', '大家要努力提高环境保护意识。', ['大家要努力提高环境保护意识', '大家要努力增强环境保护意识'], 'Bỏ các danh từ thừa chồng chéo (水平质量); nói gọn là 提高/增强环境保护意识.'),
      ec('b5q26', 'Sửa lỗi dùng sai 锦上添花 thay cho 雪中送炭:', '灾区最缺饮用水时，志愿者送来的物资真是锦上添花。', 'Zāiqū zuì quē yǐnyòngshuǐ shí, zhìyuànzhě sònglái de wùzī zhēn shì jǐnshàngtiānhuā.', '灾区最缺饮用水时，志愿者送来的物资真是雪中送炭。', ['灾区最缺饮用水时，志愿者送来的物资真是雪中送炭'], 'Giúp đỡ trong lúc khốn khó cấp bách phải dùng 雪中送炭.'),
      ec('b5q27', 'Sửa lỗi thiếu 所 trong cấu trúc bị động văn viết 为...所...:', '这座古桥的独特设计为世人赞叹。', 'Zhè zuò gǔqiáo de dútè shèjì wéi shìrén zàntàn.', '这座古桥的独特设计为世人所赞叹。', ['这座古桥的独特设计为世人所赞叹'], 'Cấu trúc bị động văn viết hoàn chỉnh phải có 所 trước động từ: 为世人所赞叹.'),

      sr('b5q28', 'Sắp xếp thành câu nghị luận có 鉴于 và 旨在:', ['出台新规', '旨在', '鉴于数据安全风险上升', '保护用户隐私'], '鉴于数据安全风险上升出台新规旨在保护用户隐私', 'Mở đầu bằng bối cảnh 鉴于..., tiếp theo là chủ thể hành động và mục đích 旨在....'),
      sr('b5q29', 'Sắp xếp thành câu có 一方面...另一方面...:', ['另一方面', '一方面', '人工智能提高了效率', '也带来了就业结构调整'], '一方面人工智能提高了效率另一方面也带来了就业结构调整', 'Cấu trúc phân tích hai mặt vấn đề 一方面...另一方面....'),
      sr('b5q30', 'Sắp xếp thành câu có 从而:', ['降低了物流成本', '提高了配送速度', '从而', '智能调度系统'], '智能调度系统提高了配送速度从而降低了物流成本', 'Biện pháp/kết quả 1 → 从而 → kết quả hệ quả 2.'),
      sr('b5q31', 'Sắp xếp thành câu có thành ngữ 厚积薄发:', ['才能在关键时刻', '唯有平时', '厚积薄发', '脚踏实地'], '唯有平时脚踏实地才能在关键时刻厚积薄发', '唯有 + điều kiện nền tảng + 才能 + kết quả bứt phá.'),
      sr('b5q32', 'Sắp xếp thành câu có 为...所...:', ['其严谨的治学态度', '广大学生', '为', '所敬仰'], '其严谨的治学态度为广大学生所敬仰', 'Chủ ngữ + 为 + Tác nhân + 所 + Động từ.'),
    ],
  },

  // ==================== BỘ ĐỀ QUYỂN 6 (32 câu) ====================
  {
    id: 'ex-book6',
    title: 'HSK 7–9 (3.0 Cao cấp) — Tư duy phản biện, Câu bệnh & Học thuật',
    description: '32 câu bậc Cao cấp HSK 7–9 (3.0): 固然...却..., 与其说...不如说..., 莫过于, sửa lỗi câu bệnh cao cấp & thành ngữ tinh hoa.',
    book: 6,
    hsk: 7,
    hskRangeLabel: 'HSK 7–9',
    topic: 'HSK 7–9 (3.0) — Bậc Cao cấp',
    isBuiltIn: true,
    createdAt: 1735689600500,
    questions: [
      mc('b6q1', 'Chọn liên từ nhượng bộ trang trọng khớp với 却 ở vế sau:', '算法推荐____提升了获取信息的效率，却也容易让人陷入信息茧房。', 'Suànfǎ tuījiàn ____ tíshēng le huòqǔ xìnxī de xiàolǜ, què yě róngyì ràng rén xiànrù xìnxī jiǎnfáng.', ['固然', '既然', '哪怕', '除非'], '固然', '固然……却…… thừa nhận mặt đúng của vế 1 rồi chuyển sang mặt trái/trọng tâm ở vế 2.', '算法推荐固然提升了获取信息的效率，却也容易让人陷入信息茧房。'),
      mc('b6q2', 'Chọn cấu trúc đánh giá tu từ sắc sảo nhất:', '____他是一位出色的管理者，____他是一位善于倾听的引路人。', '____ tā shì yí wèi chūsè de guǎnlǐzhě, ____ tā shì yí wèi shànyú qīngtīng de yǐnlùrén.', ['与其说……不如说……', '不是……而是……', '既然……就……', '宁可……也不……'], '与其说……不如说……', '与其说 A，不如说 B ("Thay vì nói là A, chi bằng nói là B đúng hơn").', '与其说他是一位出色的管理者，不如说他是一位善于倾听的引路人。'),
      mc('b6q3', 'Chọn cấu trúc so sánh nhất văn viết phù hợp:', '跨文化交流中最宝贵的财富，____彼此之间的真诚理解与尊重。', 'Kuàwénhuà jiāoliú zhōng zuì bǎoguì de cáifù, ____ bǐcǐ zhījiān de zhēnchéng lǐjiě yǔ zūnzhòng.', ['莫过于', '不外乎', '以至于', '无非是'], '莫过于', '最……的，莫过于…… = "Không gì ... bằng ...".', '跨文化交流中最宝贵的财富，莫过于彼此之间的真诚理解与尊重。'),
      mc('b6q4', 'Chọn động từ HSK 6 chuẩn nghĩa "gạt bỏ (thành kiến cũ)":', '唯有____狭隘偏见，才能以开放胸怀拥抱多元文明。', 'Wéiyǒu ____ xiá\'ài piānjiàn, cái néng yǐ kāifàng xiōnghuái yōngbào duōyuán wénmíng.', ['摒弃', '捍卫', '秉持', '恪守'], '摒弃', '摒弃 (bìngqì) = dứt khoát loại bỏ thói quen/tư tưởng cũ lạc hậu.', '唯有摒弃狭隘偏见，才能以开放胸怀拥抱多元文明。'),
      mc('b6q5', 'Chọn động từ HSK 6 chuẩn nghĩa "tuân thủ nghiêm ngặt (đạo đức nghề nghiệp)":', '无论身处何种岗位，我们都应当____职业操守与契约精神。', 'Wúlùn shēnchǔ hézhǒng gǎngwèi, wǒmen dōu yīngdāng ____ zhíyè cāoshǒu yǔ qìyuē jīngshén.', ['恪守', '侵蚀', '瓦解', '敷衍'], '恪守', '恪守 (kèshǒu) = giữ gìn, tuân thủ vô cùng nghiêm ngặt (操守/承诺/原则).', '我们都应当恪守职业操守与契约精神。'),
      mc('b6q6', 'Chọn thành ngữ nghĩa "gạn đục khơi trong, bỏ giả lấy thật":', '面对海量网络资讯，读者必须具备____的甄别能力。', 'Miànduì hǎiliàng wǎngluò zīxùn, dúzhě bìxū jùbèi ____ de zhēnbié nénglì.', ['去伪存真', '画龙点睛', '南辕北辙', '弄巧成拙'], '去伪存真', '去伪存真 = loại bỏ thông tin sai lệch giả dối, giữ lại sự thật chân thực.', '读者必须具备去伪存真的甄别能力。'),
      mc('b6q7', 'Chọn thành ngữ nghĩa "lời nói ngắn gọn nhưng đầy đủ hàm ý":', '教授的点评____，几句话便指明了论文修改的核心方向。', 'Jiàoshòu de diǎnpíng ____, jǐ jù huà biàn zhǐmíng le lùnwén xiūgǎi de héxīn fāngxiàng.', ['言简意赅', '绘声绘色', '妙语连珠', '余音绕梁'], '言简意赅', '言简意赅 (yán jiǎn yì gāi) = lời văn cô đọng ngắn gọn mà ý nghĩa đầy đủ sâu sắc.', '教授的点评言简意赅。'),
      mc('b6q8', 'Chọn thành ngữ nghĩa "đánh trúng điểm cốt lõi / nói trúng tim đen":', '这份行业调研报告的分析____，直指供应链瓶颈所在。', 'Zhè fèn hángyè diàoyán bàogào de fēnxī ____, zhízhǐ gōngyìngliàn píngjǐng suǒzài.', ['一针见血', '相得益彰', '举重若轻', '流连忘返'], '一针见血', '一针见血 = phân tích sắc bén trúng ngay bản chất vấn đề.', '这份行业调研报告的分析一针见血。'),
      mc('b6q9', 'Chọn thành ngữ nghĩa "hành động đi ngược hoàn toàn mục tiêu":', '若不了解当地文化盲目照搬方案，结果往往会____。', 'Ruò bù liǎojiě dāngdì wénhuà mángmù zhàobān fāng\'àn, jiéguǒ wǎngwǎng huì ____.', ['南辕北辙', '水到渠成', '顺理成章', '另辟蹊径'], '南辕北辙', '南辕北辙 = muốn đi về Nam nhưng đánh xe lên Bắc (hành động trái ngược mục tiêu).', '盲目照搬方案结果往往会南辕北辙。'),
      mc('b6q10', 'Chọn thành ngữ nghĩa "sống động như thật":', '作家笔下的市井人物个个刻画得____，令读者印象深刻。', 'Zuòjiā bǐxià de shìjǐng rénwù gègè kèhuà de ____, lìng dúzhě yìnxiàng shēnkè.', ['栩栩如生', '博大精深', '源远流长', '耐人寻味'], '栩栩如生', '栩栩如生 dùng miêu tả hình tượng nghệ thuật/nhân vật sống động y như thật.', '作家笔下的人物个个刻画得栩栩如生。'),
      mc('b6q11', 'Chọn từ ẩn dụ đúng chỉ "công cụ vừa có lợi vừa có hại":', '人工智能是一把____，善加引导可造福人类，滥用则暗藏隐患。', 'Réngōng zhìnéng shì yì bǎ ____, shànjiā yǐndǎo kě zàofú rénlèi, lànyòng zé àncáng yǐnhuàn.', ['双刃剑', '试金石', '风向标', '定心丸'], '双刃剑', '双刃剑 (con dao hai lưỡi) diễn tả sự vật tồn tại song song lợi ích và rủi ro.', '人工智能是一把双刃剑。'),
      mc('b6q12', 'Chọn từ ẩn dụ chỉ "bài kiểm tra xác thực giá trị/năng lực":', '实践是检验真理的唯一标准，也是衡量产品价值的____。', 'Shíjiàn shì jiǎnyàn zhēnlǐ de wéiyī biāozhǔn, yě shì héngliáng chǎnpǐn jiàzhí de ____.', ['试金石', '绊脚石', '敲门砖', '压舱石'], '试金石', '试金石 (hòn đá thử vàng) chỉ tiêu chuẩn/thử thách kiểm chứng giá trị thực.', '实践也是衡量产品价值的试金石。'),
      mc('b6q13', 'Chọn tính từ sắc thái chuẩn cho "tay nghề điêu luyện":', '这位非遗传承人的木雕技艺极为____，令人叹为观止。', 'Zhè wèi fēiyí chuánchéngrén de mùdiāo jìyì jíwéi ____, lìng rén tànwéiguānzhǐ.', ['精湛', '雄厚', '繁琐', '窘迫'], '精湛', '技艺精湛 (kỹ nghệ tinh xảo điêu luyện) là cụm từ cố định HSK 6.', '这位传承人的木雕技艺极为精湛。'),
      mc('b6q14', 'Chọn thành ngữ nghĩa "kết hợp hỗ trợ nhau làm cả hai cùng tỏa sáng":', '古典园林的建筑布局与自然山水____，宛如天成。', 'Gǔdiǎn yuánlín de jiànzhù bùjú yǔ zìrán shānshuǐ ____, wǎnrú tiānchéng.', ['相得益彰', '不相上下', '旗鼓相当', '适得其反'], '相得益彰', '相得益彰 = hai yếu tố bổ trợ khiến ưu điểm của nhau càng nổi bật.', '建筑布局与自然山水相得益彰。'),
      mc('b6q15', 'Chọn câu KHÔNG mắc lỗi ngữ pháp (dạng câu bệnh HSK 6):', 'Chọn câu viết chuẩn xác nhất:', '选出没有语病的一项：', [
        '通过反复调研，我们终于找到了解决问题的突破口。',
        '通过反复调研，使我们终于找到了解决问题的突破口。',
        '能否坚持独立思考，是提升批判性思维的关键所在。',
        '他写这篇文章大约用了将近三个小时左右。',
      ], '通过反复调研，我们终于找到了解决问题的突破口。', 'B sai vì 通过...使... làm mất chủ ngữ; C sai lỗi 2 mặt (能否) đi với 1 mặt; D sai lặp nghĩa 大约/将近/左右.', '通过反复调研，我们终于找到了解决问题的突破口。'),
      mc('b6q16', 'Chọn thành ngữ nghĩa "hiểu thấu đáo và vận dụng linh hoạt":', '学习语法不应死记硬背，而要结合真实语境做到____。', 'Xuéxí yǔfǎ bù yīng sǐjìyìngbèi, ér yào jiéhé zhēnshí yǔjìng zuòdào ____.', ['融会贯通', '一知半解', '走马观花', '掩耳盗铃'], '融会贯通', '融会贯通 = kết nối thông suốt mọi kiến thức đã học để vận dụng tự nhiên.', '学习语法要结合真实语境做到融会贯通。'),

      fb('b6q17', 'Điền cụm 4 chữ nghĩa "xét đến tận gốc rễ / suy cho cùng":', '____，提升核心竞争力的关键在于持续创新。', '____, tíshēng héxīn jìngzhēnglì de guānjiàn zàiyú chíxù chuàngxīn.', '归根结底', ['guīgēnjiédǐ', 'guigenjiedi'], '归根结底 dùng tổng kết bản chất cốt lõi nhất của vấn đề.', '归根结底，提升核心竞争力的关键在于持续创新。'),
      fb('b6q18', 'Điền từ hoàn thành cấu trúc 固然……____……:', '高薪固然具有吸引力，____良好的成长空间更值得珍视。', 'Gāoxīn gùrán jùyǒu xīyǐnlì, ____ liánghǎo de chéngzhǎng kōngjiān gèng zhíde zhēnshì.', '但', ['但是', '却', '可是', 'dàn', 'dànshì', 'què'], '固然 thừa nhận vế 1, sau đó chuyển ý bằng 但/但是/却.', '高薪固然具有吸引力，但良好的成长空间更值得珍视。'),
      fb('b6q19', 'Điền động từ HSK 6 nghĩa "lên ý tưởng sáng tạo/phát triển từ cái cũ ra cái mới" (4 chữ):', '传统工艺唯有顺应时代审美、____，才能焕发新生机。', 'Chuántǒng gōngyì wéiyǒu shùnyìng shídài shěnměi, ____, cái néng huànfā xīn shēngjī.', '推陈出新', ['tuīchénchūxīn', 'tuichenchuxin'], '推陈出新 = bỏ cái cũ lỗi thời, sáng tạo cái mới trên nền tảng tinh hoa.', '传统工艺唯有推陈出新，才能焕发新生机。'),
      fb('b6q20', 'Điền thành ngữ 4 chữ nghĩa "bằng cách nào cũng nổi bật giữa đám đông":', '在百名候选人中，他凭借敏锐的洞察力____。', 'Zài bǎi míng hòuxuǎnrén zhōng, tā píngjiè mǐnruì de dòngchálì ____.', '脱颖而出', ['tuōyǐng\'érchū', 'tuoyingerchu'], '脱颖而出 = bộc lộ tài năng xuất sắc vượt trội hẳn lên.', '他凭借敏锐的洞察力脱颖而出。'),
      fb('b6q21', 'Điền cụm 3 chữ hoàn thành cấu trúc "Không gì ... bằng ...":', '人生最令人欣慰的，____见证自己的汗水化为硕果。', 'Rénshēng zuì lìng rén xīnwèi de, ____ jiànzhèng zìjǐ de hànshuǐ huàwéi shuòguǒ.', '莫过于', ['mòguòyú', 'moguoyu'], '最……的，莫过于…… là mẫu câu trang trọng đặc trưng HSK 6.', '人生最令人欣慰的，莫过于见证自己的汗水化为硕果。'),
      fb('b6q22', 'Điền từ ẩn dụ chỉ "lợi thế cạnh tranh bảo vệ doanh nghiệp":', '长期积累的专利技术与品牌信誉，构成了企业最稳固的____。', 'Chángqī jīlěi de zhuānlì jìshù yǔ pǐnpái xìnyù, gòuchéng le qǐyè zuì wěngù de ____.', '护城河', ['hùchénghé', 'huchenghe'], '护城河 (hào bảo vệ thành) được dùng phổ biến trong kinh tế học chỉ lợi thế cạnh tranh bền vững.', '专利技术与品牌信誉构成了企业最稳固的护城河。'),

      ec('b6q23', 'Sửa lỗi mất chủ ngữ (câu bệnh kinh điển HSK 6: 由于...使...):', '由于这次跨文化交流活动，使我深深爱上了中国书法。', 'Yóuyú zhè cì kuàwénhuà jiāoliú huódòng, shǐ wǒ shēnshēn àishàng le Zhōngguó shūfǎ.', '这次跨文化交流活动，使我深深爱上了中国书法。', ['这次跨文化交流活动，使我深深爱上了中国书法', '由于这次跨文化交流活动，我深深爱上了中国书法'], 'Bỏ 由于 hoặc bỏ 使 để khôi phục chủ ngữ rõ ràng cho câu.'),
      ec('b6q24', 'Sửa lỗi lặp nghĩa thừa từ (大约 và 左右 cùng xuất hiện):', '这座历史悠久的石桥大约建于八百年前左右。', 'Zhè zuò lìshǐ yōujiǔ de shíqiáo dàyuē jiànyú bābǎi nián qián zuǒyòu.', '这座历史悠久的石桥大约建于八百年前。', ['这座历史悠久的石桥大约建于八百年前', '这座历史悠久的石桥建于八百年前左右'], '大约 và 左右 đều mang nghĩa "khoảng chừng", chỉ giữ lại một từ.'),
      ec('b6q25', 'Sửa lỗi bất cân xứng hai mặt - một mặt (能否 vs 是...的保证):', '能否保持独立思考，是我们做出正确判断的重要保证。', 'Néngfǒu bǎochí dúlì sīkǎo, shì wǒmen zuòchū zhèngquè pànduàn de zhòngyào bǎozhèng.', '保持独立思考，是我们做出正确判断的重要保证。', ['保持独立思考，是我们做出正确判断的重要保证', '能否保持独立思考，决定着我们能否做出正确判断'], 'Bỏ 能否 ở vế 1 (hoặc thêm 能否 ở vế 2) để cân xứng mặt khẳng định/phủ định.'),
      ec('b6q26', 'Sửa lỗi phủ định kép làm ngược nghĩa (避免...不...):', '为了避免以后不再犯同样的错误，我们要及时复盘总结。', 'Wèile bìmiǎn yǐhòu bú zài fàn tóngyàng de cuòwù, wǒmen yào jíshí fùpán zǒngjié.', '为了避免以后再犯同样的错误，我们要及时复盘总结。', ['为了避免以后再犯同样的错误，我们要及时复盘总结'], 'Động từ 避免 (tránh) đã hàm nghĩa phủ định, bỏ 不 để không bị phản nghĩa.'),
      ec('b6q27', 'Sửa lỗi nhầm sắc thái thành ngữ (无微不至 vs 栩栩如生):', '她把这幅山水画里的松树画得无微不至。', 'Tā bǎ zhè fú shānshuǐhuà lǐ de sōngshù huà de wúwēibúzhì.', '她把这幅山水画里的松树画得栩栩如生。', ['她把这幅山水画里的松树画得栩栩如生'], '无微不至 dùng cho sự chăm sóc chu đáo; miêu tả tranh vẽ sống động phải dùng 栩栩如生.'),

      sr('b6q28', 'Sắp xếp thành câu có 与其说...不如说...:', ['不如说', '是一种生活态度', '极简主义', '与其说', '是一种审美风格'], '极简主义与其说是一种审美风格不如说是一种生活态度', 'Chủ đề + 与其说 A + 不如说 B.'),
      sr('b6q29', 'Sắp xếp thành câu có 固然...却...:', ['却离不开', '技术创新', '固然重要', '人文关怀的引导'], '技术创新固然重要却离不开人文关怀的引导', 'Chủ ngữ + 固然 A + 却 B.'),
      sr('b6q30', 'Sắp xếp thành câu có 莫过于:', ['莫过于', '人生最大的收获', '在不断探索中', '遇见更好的自己'], '人生最大的收获莫过于在不断探索中遇见更好的自己', '最……的 + 莫过于 + Nội dung nhấn mạnh.'),
      sr('b6q31', 'Sắp xếp thành câu học thuật HSK 6:', ['多方核实信源', '做到去伪存真', '面对复杂舆论', '我们应当'], '面对复杂舆论我们应当多方核实信源做到去伪存真', 'Bối cảnh (面对复杂舆论) + Chủ ngữ (我们应当) + Hành động + Kết quả.'),
      sr('b6q32', 'Sắp xếp thành câu chứa thành ngữ 兼容并包:', ['互学互鉴', '跨文化交流', '兼容并包', '唯有', '方能行稳致远'], '跨文化交流唯有兼容并包互学互鉴方能行稳致远', 'Chủ đề + 唯有 + điều kiện + 方能 (mới có thể) + kết quả.'),
    ],
  },
];
