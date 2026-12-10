import type { LessonItem } from '../types';

export const LESSONS_BOOKS_1_TO_3: LessonItem[] = [
  // ==================== QUYỂN 1 (HSK 1-2) ====================
  {
    id: 'b1-l1',
    book: 1,
    lessonNumber: 1,
    hsk: 1,
    titleZh: '你好！你叫什么名字？',
    titlePinyin: 'Nǐ hǎo! Nǐ jiào shénme míngzi?',
    titleVi: 'Xin chào! Bạn tên là gì?',
    summary: 'Làm quen chào hỏi cơ bản, giới thiệu tên tuổi, quốc tịch và cách đặt câu hỏi với 吗, 什么, 哪.',
    objectives: [
      'Nắm vững cấu trúc câu chữ 是 và câu phủ định với 不',
      'Đặt câu hỏi Có/Không với trợ từ ngữ khí 吗',
      'Sử dụng đúng biến điệu của thanh 3 (你好 → ní hǎo) và 不 (不是 → bú shì)',
    ],
    dialogue: [
      { speaker: '林月 (Lâm Nguyệt)', hanzi: '你好！请问你贵姓？', pinyin: 'Nǐ hǎo! Qǐngwèn nǐ guìxìng?', meaning: 'Xin chào! Xin hỏi bạn họ gì?' },
      { speaker: '阿明 (A Minh)', hanzi: '你好！我姓阮，叫阮文明。你呢？', pinyin: 'Nǐ hǎo! Wǒ xìng Ruǎn, jiào Ruǎn Wénmíng. Nǐ ne?', meaning: 'Xin chào! Tôi họ Nguyễn, tên Nguyễn Văn Minh. Còn bạn?' },
      { speaker: '林月 (Lâm Nguyệt)', hanzi: '我叫林月。你是越南留学生吗？', pinyin: 'Wǒ jiào Lín Yuè. Nǐ shì Yuènán liúxuéshēng ma?', meaning: 'Tôi tên Lâm Nguyệt. Bạn là du học sinh Việt Nam phải không?' },
      { speaker: '阿明 (A Minh)', hanzi: '是的，我是越南人。我在这儿学习汉语。', pinyin: 'Shì de, wǒ shì Yuènánrén. Wǒ zài zhèr xuéxí Hànyǔ.', meaning: 'Đúng vậy, tôi là người Việt Nam. Tôi học tiếng Trung ở đây.' },
      { speaker: '林月 (Lâm Nguyệt)', hanzi: '你的汉语说得很好！很高兴认识你！', pinyin: 'Nǐ de Hànyǔ shuō de hěn hǎo! Hěn gāoxìng rènshi nǐ!', meaning: 'Tiếng Trung của bạn nói hay lắm! Rất vui được quen bạn!' },
      { speaker: '阿明 (A Minh)', hanzi: '哪里哪里，我才刚开始学。也很高兴认识你！', pinyin: 'Nǎlǐ nǎlǐ, wǒ cái gāng kāishǐ xué. Yě hěn gāoxìng rènshi nǐ!', meaning: 'Đâu có đâu có, tôi mới bắt đầu học thôi. Cũng rất vui được quen bạn!' },
    ],
    grammar: [
      {
        title: 'Câu chữ 是 (Chủ ngữ + 是 + Danh từ)',
        formula: 'S + 是 / 不是 + N',
        explanation: 'Dùng để khẳng định hoặc phủ định bản chất, nghề nghiệp, quốc tịch. Tuyệt đối KHÔNG dùng 是 trước tính từ đơn thuần (không nói 我是很高兴).',
        examples: [
          { hanzi: '我是大学生。', pinyin: 'Wǒ shì dàxuéshēng.', meaning: 'Tôi là sinh viên đại học.' },
          { hanzi: '他不是老师，他是医生。', pinyin: 'Tā bú shì lǎoshī, tā shì yīshēng.', meaning: 'Anh ấy không phải giáo viên, anh ấy là bác sĩ.' },
        ],
        pitfalls: [
          'Lỗi hay gặp của người Việt: dịch thẳng "Tôi là khỏe" thành 我是很好 ❌ → Phải nói 我很好 ✅.',
          'Khi 不 đứng trước 是 (thanh 4), đọc biến điệu thành bú shì.',
        ],
      },
      {
        title: 'Câu hỏi với 吗 và đại từ nghi vấn (什么, 谁, 哪)',
        formula: 'Câu trần thuật + 吗？ | S + V + 什么 / 哪 + N？',
        explanation: 'Khi trong câu đã có đại từ nghi vấn (什么, 谁, 哪, 多少) thì KHÔNG được thêm 吗 ở cuối câu.',
        examples: [
          { hanzi: '你学习汉语吗？', pinyin: 'Nǐ xuéxí Hànyǔ ma?', meaning: 'Bạn có học tiếng Trung không?' },
          { hanzi: '你叫什么名字？', pinyin: 'Nǐ jiào shénme míngzi?', meaning: 'Bạn tên là gì?' },
        ],
        pitfalls: [
          'Không nói 你叫什么名字吗？ ❌ → Bỏ 吗: 你叫什么名字？ ✅.',
        ],
      },
    ],
    linkedExerciseId: 'ex-book1',
  },
  {
    id: 'b1-l2',
    book: 1,
    lessonNumber: 6,
    hsk: 1,
    titleZh: '苹果多少钱一斤？',
    titlePinyin: 'Píngguǒ duōshao qián yì jīn?',
    titleVi: 'Táo bao nhiêu tiền một cân?',
    summary: 'Học cách hỏi giá, mặc cả, dùng lượng từ phổ biến (斤, 个, 块, 毛, 本, 杯) và phân biệt 二 với 两.',
    objectives: [
      'Phân biệt chính xác cách dùng 二 và 两',
      'Nắm cấu trúc Số từ + Lượng từ + Danh từ',
      'Hỏi giá cả, số lượng với 多少 và 几',
    ],
    dialogue: [
      { speaker: '阿明', hanzi: '阿姨，请问苹果多少钱一斤？', pinyin: 'Āyí, qǐngwèn píngguǒ duōshao qián yì jīn?', meaning: 'Cô ơi, xin hỏi táo bao nhiêu tiền một cân ạ?' },
      { speaker: '售货员', hanzi: '这种红苹果六块五一斤，很甜的！你要买几斤？', pinyin: 'Zhè zhǒng hóng píngguǒ liù kuài wǔ yì jīn, hěn tián de! Nǐ yào mǎi jǐ jīn?', meaning: 'Loại táo đỏ này 6 tệ 5 một cân, ngọt lắm! Cháu muốn mua mấy cân?' },
      { speaker: '阿明', hanzi: '我要两斤苹果，还要一斤香蕉。一共多少钱？', pinyin: 'Wǒ yào liǎng jīn píngguǒ, hái yào yì jīn xiāngjiāo. Yígòng duōshao qián?', meaning: 'Cháu lấy hai cân táo, thêm một cân chuối nữa. Tổng cộng bao nhiêu tiền ạ?' },
      { speaker: '售货员', hanzi: '苹果十三块，香蕉四块五，一共十七块五毛。', pinyin: 'Píngguǒ shísān kuài, xiāngjiāo sì kuài wǔ, yígòng shíqī kuài wǔ máo.', meaning: 'Táo 13 tệ, chuối 4 tệ 5, tổng cộng 17 tệ 5 hào.' },
      { speaker: '阿明', hanzi: '给您二十块，麻烦找一下钱。', pinyin: 'Gěi nín èrshí kuài, máfan zhǎo yíxià qián.', meaning: 'Gửi cô 20 tệ, phiền cô thối lại tiền giúp cháu.' },
      { speaker: '售货员', hanzi: '找你两块五，拿好水果，欢迎下次再来！', pinyin: 'Zhǎo nǐ liǎng kuài wǔ, náhǎo shuǐguǒ, huānyíng xiàcì zài lái!', meaning: 'Thối cháu 2 tệ 5, cầm cẩn thận hoa quả nhé, lần sau lại ghé!' },
    ],
    grammar: [
      {
        title: 'Phân biệt 二 (èr) và 两 (liǎng)',
        formula: '两 + Lượng từ + Danh từ | Số đếm, số thứ tự, hàng chục → dùng 二',
        explanation: 'Trước lượng từ (个, 斤, 块, 本...) luôn dùng 两 (không dùng 二). Khi đếm số (一二三), số thứ tự (第二), ngày tháng (二月), hàng chục (二十, 十二) dùng 二.',
        examples: [
          { hanzi: '两本书 / 两个人 / 两块五', pinyin: 'liǎng běn shū / liǎng gè rén / liǎng kuài wǔ', meaning: 'Hai cuốn sách / Hai người / Hai tệ năm' },
          { hanzi: '十二个学生 / 二月二号', pinyin: "shí'èr gè xuésheng / èryuè èrhào", meaning: '12 học sinh / Ngày 2 tháng 2' },
        ],
        pitfalls: [
          'Không nói 二个人 ❌ → Phải nói 两个人 ✅.',
          'Không nói 十两块 ❌ → Phải nói 十二块 ✅.',
        ],
      },
      {
        title: 'Phân biệt 几 (jǐ) và 多少 (duōshao)',
        formula: '几 + Lượng từ + N (số ít < 10) | 多少 + (Lượng từ) + N (số bất kỳ)',
        explanation: 'Sau 几 BẮT BUỘC phải có lượng từ và thường dùng đoán số nhỏ hơn 10. Sau 多少 có thể lược lượng từ, dùng cho số lượng lớn hoặc chưa đoán được.',
        examples: [
          { hanzi: '你家有几口人？', pinyin: 'Nǐ jiā yǒu jǐ kǒu rén?', meaning: 'Nhà bạn có mấy người?' },
          { hanzi: '你们学校有多少学生？', pinyin: 'Nǐmen xuéxiào yǒu duōshao xuésheng?', meaning: 'Trường các bạn có bao nhiêu học sinh?' },
        ],
      },
    ],
    linkedExerciseId: 'ex-book1',
  },
  {
    id: 'b1-l3',
    book: 1,
    lessonNumber: 10,
    hsk: 1,
    titleZh: '你每天几点起床？',
    titlePinyin: 'Nǐ měitiān jǐ diǎn qǐchuáng?',
    titleVi: 'Mỗi ngày bạn thức dậy lúc mấy giờ?',
    summary: 'Nói giờ giấc, thời gian, trật tự trạng ngữ thời gian & địa điểm trong câu tiếng Trung.',
    objectives: [
      'Nắm trật tự vàng: Chủ ngữ + Thời gian + Địa điểm + Động từ',
      'Diễn đạt giờ chuẩn với 点, 分, 半, 刻, 差',
      'Phân biệt 不 và 没(有) trong phủ định thời gian',
    ],
    dialogue: [
      { speaker: '林月', hanzi: '阿明，你每天早上几点起床？', pinyin: 'Āmíng, nǐ měitiān zǎoshang jǐ diǎn qǐchuáng?', meaning: 'A Minh, mỗi sáng bạn thức dậy lúc mấy giờ?' },
      { speaker: '阿明', hanzi: '我一般六点半起床，七点一刻吃早饭。', pinyin: 'Wǒ yìbān liù diǎn bàn qǐchuáng, qī diǎn yí kè chī zǎofàn.', meaning: 'Mình thường dậy lúc 6 giờ rưỡi, 7 giờ 15 ăn sáng.' },
      { speaker: '林月', hanzi: '上午你们八点上课吗？', pinyin: 'Shàngwǔ nǐmen bā diǎn shàngkè ma?', meaning: 'Buổi sáng các bạn vào học lúc 8 giờ à?' },
      { speaker: '阿明', hanzi: '对，差十分八点我就到教室了。下午我常去图书馆复习。', pinyin: 'Duì, chà shí fēn bā diǎn wǒ jiù dào jiàoshì le. Xiàwǔ wǒ cháng qù túshūguǎn fùxí.', meaning: 'Đúng, 8 giờ kém 10 mình đã tới lớp rồi. Buổi chiều mình hay ra thư viện ôn bài.' },
      { speaker: '林月', hanzi: '你真用功！昨天晚上你没去操场跑步吗？', pinyin: 'Nǐ zhēn yònggōng! Zuótiān wǎnshang nǐ méi qù cāochǎng pǎobù ma?', meaning: 'Bạn chăm chỉ thật đấy! Tối qua bạn không ra sân vận động chạy bộ à?' },
      { speaker: '阿明', hanzi: '昨天晚上我没去，因为下雨了，我在宿舍看书。', pinyin: 'Zuótiān wǎnshang wǒ méi qù, yīnwèi xiàyǔ le, wǒ zài sùshè kànshū.', meaning: 'Tối qua mình không đi, vì trời mưa nên mình đọc sách ở ký túc xá.' },
    ],
    grammar: [
      {
        title: 'Trật tự Trạng ngữ Thời gian & Địa điểm',
        formula: 'Chủ ngữ + [Thời gian] + 在 + [Địa điểm] + Động từ + Tân ngữ',
        explanation: 'Khác với tiếng Việt (thường đặt "ở đâu / lúc nào" cuối câu), trong tiếng Trung trạng ngữ thời gian và địa điểm PHẢI đặt trước động từ chính.',
        examples: [
          { hanzi: '我明天上午在图书馆学习汉语。', pinyin: 'Wǒ míngtiān shàngwǔ zài túshūguǎn xuéxí Hànyǔ.', meaning: 'Sáng mai tôi học tiếng Trung ở thư viện.' },
        ],
        pitfalls: [
          'Lỗi dịch ngược kiểu tiếng Việt: 我学习汉语在图书馆明天 ❌ → Phải đưa thời gian & 在+địa điểm lên trước động từ ✅.',
        ],
      },
      {
        title: 'Phân biệt phủ định 不 (bù) và 没 / 没有 (méi)',
        formula: '不 + V (hiện tại, tương lai, thói quen, ý muốn) | 没(有) + V (hành động chưa/không xảy ra trong quá khứ)',
        explanation: 'Phủ định hành động đã xảy ra trong quá khứ (như hôm qua không đi) dùng 没(有). Phủ định thói quen, sự thật hiện tại, tương lai hoặc tính từ dùng 不. Riêng động từ 有 luôn phủ định bằng 没有.',
        examples: [
          { hanzi: '我平时不喝咖啡，昨天也没喝。', pinyin: 'Wǒ píngshí bù hē kāfēi, zuótiān yě méi hē.', meaning: 'Bình thường tôi không uống cà phê, hôm qua cũng không uống.' },
        ],
        pitfalls: [
          'Không nói 昨天我不去学校 ❌ → Phải nói 昨天我没去学校 ✅.',
          'Không nói 我不有钱 ❌ → Phải nói 我没有钱 ✅.',
        ],
      },
    ],
    linkedExerciseId: 'ex-book1',
  },
  {
    id: 'b1-l4',
    book: 1,
    lessonNumber: 15,
    hsk: 1,
    titleZh: '你会说汉语吗？我可以坐这儿吗？',
    titlePinyin: 'Nǐ huì shuō Hànyǔ ma? Wǒ kěyǐ zuò zhèr ma?',
    titleVi: 'Bạn biết nói tiếng Trung không? Tôi có thể ngồi đây không?',
    summary: 'Phân biệt chi tiết bộ ba động từ năng nguyện 会 / 能 / 可以 và cách dùng 还是 vs 或者.',
    objectives: [
      'Phân biệt chính xác 会 (kỹ năng học được), 能 (năng lực/điều kiện), 可以 (được phép)',
      'Phân biệt 还是 (câu hỏi lựa chọn) và 或者 (câu trần thuật lựa chọn)',
    ],
    dialogue: [
      { speaker: '服务员', hanzi: '您好，欢迎光临！请问您喝茶还是喝咖啡？', pinyin: 'Nínhǎo, huānyíng guānglín! Qǐngwèn nín hē chá háishi hē kāfēi?', meaning: 'Chào quý khách! Xin hỏi quý khách uống trà hay cà phê ạ?' },
      { speaker: '阿明', hanzi: '给我一杯绿茶吧。请问我可以坐靠窗的位置吗？', pinyin: 'Gěi wǒ yì bēi lǜchá ba. Qǐngwèn wǒ kěyǐ zuò kàochuāng de wèizhi ma?', meaning: 'Cho tôi một ly trà xanh nhé. Xin hỏi tôi có thể ngồi chỗ gần cửa sổ không?' },
      { speaker: '服务员', hanzi: '当然可以，请坐！您会用微信支付还是支付宝？', pinyin: 'Dāngrán kěyǐ, qǐng zuò! Nín huì yòng Wēixìn zhīfù háishi Zhīfùbǎo?', meaning: 'Tất nhiên được ạ, mời ngồi! Anh biết dùng WeChat Pay hay Alipay không?' },
      { speaker: '阿明', hanzi: '微信或者现金都可以。对了，这儿能免费上网吗？', pinyin: 'Wēixìn huòzhě xiànjīn dōu kěyǐ. Duìle, zhèr néng miǎnfèi shàngwǎng ma?', meaning: 'WeChat hoặc tiền mặt đều được. À, ở đây có thể lên mạng miễn phí không?' },
      { speaker: '服务员', hanzi: '能，无线密码写在菜单下面。明天可能会下雨，出门记得带伞哦。', pinyin: 'Néng, wúxiàn mìmǎ xiě zài càidān xiàmiàn. Míngtiān kěnéng huì xiàyǔ, chūmén jìde dài sǎn o.', meaning: 'Được ạ, mật khẩu Wi-Fi viết ở dưới thực đơn. Ngày mai có thể sẽ mưa, ra ngoài nhớ mang ô nhé.' },
    ],
    grammar: [
      {
        title: 'Phân biệt 会 (huì) — 能 (néng) — 可以 (kěyǐ)',
        formula: '会 = kỹ năng học được / dự đoán "sẽ" | 能 = năng lực đạt mức / điều kiện khách quan | 可以 = xin phép, cho phép',
        explanation: '会 nhấn mạnh biết làm nhờ học tập (会游泳, 会说汉语) hoặc phỏng đoán tương lai (明天会下雨). 能 nhấn mạnh điều kiện khách quan hoặc sức làm đạt con số cụ thể (一分钟能打八十个字). 可以 thường dùng để xin phép lịch sự và phủ định cấm đoán dùng 不能.',
        examples: [
          { hanzi: '我会开车，但是今天喝酒了，不能开车。', pinyin: 'Wǒ huì kāichē, dànshì jīntiān hējiǔ le, bù néng kāichē.', meaning: 'Tôi biết lái xe, nhưng hôm nay uống rượu nên không được lái xe.' },
          { hanzi: '这里不可以抽烟。', pinyin: 'Zhèlǐ bù kěyǐ chōuyān.', meaning: 'Ở đây không được phép hút thuốc.' },
        ],
      },
      {
        title: 'Bẫy hay nhầm: 还是 (háishi) vs 或者 (huòzhě)',
        formula: 'Câu hỏi lựa chọn → 还是 | Câu trần thuật lựa chọn → 或者',
        explanation: 'Trong câu hỏi bắt buộc phải chọn A hay B luôn dùng 还是. Trong câu kể/trần thuật mang nghĩa "hoặc là A hoặc là B đều được" luôn dùng 或者.',
        examples: [
          { hanzi: '你坐地铁还是打车去？', pinyin: 'Nǐ zuò dìtiě háishi dǎchē qù?', meaning: 'Bạn đi tàu điện ngầm hay bắt taxi?' },
          { hanzi: '坐地铁或者打车都可以。', pinyin: 'Zuò dìtiě huòzhě dǎchē dōu kěyǐ.', meaning: 'Đi tàu điện ngầm hoặc bắt taxi đều được.' },
        ],
        pitfalls: [
          'Không nói 你喝茶或者喝咖啡？ ❌ → Phải dùng 还是 ✅.',
          'Lưu ý ngoại lệ: khi nằm trong mệnh đề gián tiếp (我不知道他去还是不去), vẫn dùng 还是 vì mang tính nghi vấn.',
        ],
      },
    ],
    linkedExerciseId: 'ex-book1',
  },

  // ==================== QUYỂN 2 (HSK 2-3) ====================
  {
    id: 'b2-l1',
    book: 2,
    lessonNumber: 2,
    hsk: 2,
    titleZh: '她说汉语说得很流利',
    titlePinyin: 'Tā shuō Hànyǔ shuō de hěn liúlì',
    titleVi: 'Cô ấy nói tiếng Trung rất trôi chảy',
    summary: 'Nắm vững Bổ ngữ trình độ với 得, phân biệt 有点儿 vs 一点儿 và 就 vs 才.',
    objectives: [
      'Thành thạo cấu trúc Bổ ngữ trình độ (lặp động từ khi có tân ngữ)',
      'Phân biệt chính xác 有点儿 (trước tính từ) và 一点儿 (sau tính từ/động từ)',
      'Dùng đúng 就 (sớm/nhanh/thuận lợi) và 才 (muộn/chậm/ít)',
    ],
    dialogue: [
      { speaker: '老师', hanzi: '林月，最近阿明的汉语进步得真快！', pinyin: 'Lín Yuè, zuìjìn Āmíng de Hànyǔ jìnbù de zhēn kuài!', meaning: 'Lâm Nguyệt, gần đây tiếng Trung của A Minh tiến bộ nhanh thật đấy!' },
      { speaker: '林月', hanzi: '是啊，他每天六点就起床背生词，发音发得很标准。', pinyin: 'Shì a, tā měitiān liù diǎn jiù qǐchuáng bèi shēngcí, fāyīn fā de hěn biāozhǔn.', meaning: 'Vâng ạ, ngày nào bạn ấy cũng 6 giờ đã dậy học thuộc từ mới, phát âm rất chuẩn.' },
      { speaker: '老师', hanzi: '不过他的汉字写得有点儿慢，还要多练习一点儿。', pinyin: 'Búguò tā de Hànzì xiě de yǒudiǎnr màn, hái yào duō liànxí yìdiǎnr.', meaning: 'Tuy nhiên chữ Hán bạn ấy viết hơi chậm, cần luyện thêm một chút nữa.' },
      { speaker: '阿明', hanzi: '老师说得对！昨天晚上我写作业写到十一点才睡。', pinyin: 'Lǎoshī shuō de duì! Zuótiān wǎnshang wǒ xiě zuòyè xiě dào shíyī diǎn cái shuì.', meaning: 'Thầy nói đúng ạ! Tối qua em làm bài tập tới tận 11 giờ mới ngủ.' },
      { speaker: '老师', hanzi: '别太累了，只要每天坚持半小时，成绩一定会越来越好。', pinyin: 'Bié tài lèi le, zhǐyào měitiān jiānchí bàn xiǎoshí, chéngjì yídìng huì yuè lái yuè hǎo.', meaning: 'Đừng mệt quá, chỉ cần mỗi ngày kiên trì nửa tiếng, thành tích chắc chắn sẽ càng ngày càng tốt.' },
    ],
    grammar: [
      {
        title: 'Bổ ngữ trình độ với 得 (de)',
        formula: 'S + V + O + V + 得 + 很 + Adj  (hoặc đưa O lên đầu: O + S + V + 得 + Adj)',
        explanation: 'Khi động từ mang tân ngữ (như 说汉语, 写汉字), PHẢI lặp lại động từ trước 得 hoặc đảo tân ngữ lên trước. Phủ định đặt 不 sau 得: 写得不好.',
        examples: [
          { hanzi: '他打篮球打得非常好。', pinyin: 'Tā dǎ lánqiú dǎ de fēicháng hǎo.', meaning: 'Anh ấy chơi bóng rổ rất giỏi.' },
          { hanzi: '他做饭做得不太好吃。', pinyin: 'Tā zuòfàn zuò de bú tài hǎochī.', meaning: 'Anh ấy nấu cơm không ngon lắm.' },
        ],
        pitfalls: [
          'Lỗi kinh điển: 他说汉语得很好 ❌ → Phải lặp động từ: 他说汉语说得很好 ✅.',
        ],
      },
      {
        title: 'Bẫy hay nhầm: 有点儿 vs 一点儿',
        formula: '有点儿 + Adj (hơi... mang sắc thái không hài lòng) | Adj / V + 一点儿 (hơn một chút)',
        explanation: '有点儿 đứng TRƯỚC tính từ để phàn nàn nhẹ (有点儿贵 = hơi đắt). 一点儿 đứng SAU tính từ (để so sánh/yêu cầu: 便宜一点儿 = rẻ hơn chút) hoặc trước danh từ không đếm được (一点儿水).',
        examples: [
          { hanzi: '这件衣服有点儿大，有没有小一点儿的？', pinyin: 'Zhè jiàn yīfu yǒudiǎnr dà, yǒu méiyǒu xiǎo yìdiǎnr de?', meaning: 'Chiếc áo này hơi to, có cái nào nhỏ hơn chút không?' },
        ],
        pitfalls: [
          'Không nói 贵一点儿 rồi hiểu là "hơi đắt" ❌ → Hơi đắt phải là 有点儿贵 ✅.',
        ],
      },
      {
        title: 'Bẫy hay nhầm: 就 (jiù) vs 才 (cái)',
        formula: 'Thời gian + 就 + V + 了 (sớm, nhanh) | Thời gian + 才 + V (muộn, chậm — KHÔNG có 了 cuối câu)',
        explanation: '就 biểu thị hành động xảy ra sớm hơn, nhanh hơn dự kiến (thường đi với 了). 才 biểu thị xảy ra muộn, chậm, ít hoặc khó khăn (KHÔNG dùng trợ từ ngữ khí 了 cuối câu).',
        examples: [
          { hanzi: '电影八点开始，他七点半就到了。', pinyin: 'Diànyǐng bā diǎn kāishǐ, tā qī diǎn bàn jiù dào le.', meaning: 'Phim 8 giờ chiếu, 7 rưỡi anh ấy đã tới rồi.' },
          { hanzi: '电影八点开始，他八点二十才到。', pinyin: 'Diànyǐng bā diǎn kāishǐ, tā bā diǎn èrshí cái dào.', meaning: 'Phim 8 giờ chiếu, mãi 8 giờ 20 anh ấy mới tới.' },
        ],
      },
    ],
    linkedExerciseId: 'ex-book2',
  },
  {
    id: 'b2-l2',
    book: 2,
    lessonNumber: 5,
    hsk: 2,
    titleZh: '我去过长城，门开着呢',
    titlePinyin: 'Wǒ qùguo Chángchéng, mén kāi zhe ne',
    titleVi: 'Tôi đã từng đi Trường Thành, cửa đang mở đấy',
    summary: 'Phân biệt triệt để 3 trợ từ động thái quan trọng nhất tiếng Trung: 了 (hoàn thành/thay đổi), 着 (duy trì trạng thái), 过 (trải nghiệm quá khứ).',
    objectives: [
      'Phân biệt 了1 (sau động từ) và 了2 (cuối câu)',
      'Dùng 着 diễn tả trạng thái đang duy trì & hai hành động song song V1着V2',
      'Dùng 过 nói về kinh nghiệm từng trải và dạng phủ định 没...过',
    ],
    dialogue: [
      { speaker: '林月', hanzi: '阿明，你来北京以后，去过长城吗？', pinyin: 'Āmíng, nǐ lái Běijīng yǐhòu, qùguo Chángchéng ma?', meaning: 'A Minh, từ khi đến Bắc Kinh bạn đã từng đi Trường Thành chưa?' },
      { speaker: '阿明', hanzi: '去过一次！去年秋天我和同学坐着大巴去的，风景美极了。', pinyin: 'Qùguo yí cì! Qùnián qiūtiān wǒ hé tóngxué zuòzhe dàbā qù de, fēngjǐng měi jíle.', meaning: 'Đi một lần rồi! Mùa thu năm ngoái mình ngồi xe buýt lớn đi cùng bạn học, cảnh đẹp tuyệt vời.' },
      { speaker: '林月', hanzi: '那你尝过北京烤鸭没有？', pinyin: 'Nà nǐ chángguo Běijīng kǎoyā méiyǒu?', meaning: 'Thế bạn đã từng nếm thử vịt quay Bắc Kinh chưa?' },
      { speaker: '阿明', hanzi: '吃过了，上个月我买了两只烤鸭，大家吃得特别开心！', pinyin: 'Chīguo le, shàng gè yuè wǒ mǎi le liǎng zhī kǎoyā, dàjiā chī de tèbié kāixīn!', meaning: 'Ăn rồi, tháng trước mình đã mua hai con vịt quay, mọi người ăn vui lắm!' },
      { speaker: '林月', hanzi: '看，教室的灯亮着，门也开着呢，老师已经来了。', pinyin: 'Kàn, jiàoshì de dēng liàngzhe, mén yě kāizhe ne, lǎoshī yǐjīng lái le.', meaning: 'Nhìn kìa, đèn lớp đang sáng, cửa cũng đang mở đấy, thầy giáo đã đến rồi.' },
    ],
    grammar: [
      {
        title: 'Phân biệt bộ ba trợ từ động thái: 了 — 着 — 过',
        formula: 'V + 了 (đã hoàn thành) | V + 着 (đang duy trì trạng thái) | V + 过 (đã từng trải qua)',
        explanation: '了 nhấn mạnh hành động đã hoàn tất (hoặc tình huống mới xuất hiện ở cuối câu). 着 nhấn mạnh kết quả trạng thái đang giữ nguyên (墙上挂着一幅画 = trên tường đang treo 1 bức tranh) hoặc cách thức đi kèm (笑着说 = vừa cười vừa nói). 过 nhấn mạnh trải nghiệm đã từng xảy ra và kết thúc trong quá khứ.',
        examples: [
          { hanzi: '他穿了一件新外套。(đã mặc vào)', pinyin: 'Tā chuān le yí jiàn xīn wàitào.', meaning: 'Anh ấy đã mặc một chiếc áo khoác mới.' },
          { hanzi: '他穿着一件黑外套。(đang mặc trên người)', pinyin: 'Tā chuānzhe yí jiàn hēi wàitào.', meaning: 'Anh ấy đang mặc một chiếc áo khoác đen.' },
          { hanzi: '我没看过这部电影。(chưa từng xem)', pinyin: 'Wǒ méi kànguo zhè bù diànyǐng.', meaning: 'Tôi chưa từng xem bộ phim này.' },
        ],
        pitfalls: [
          'Khi phủ định câu có 了 (quá khứ), PHẢI bỏ 了: 昨天我没买了书 ❌ → 昨天我没买书 ✅.',
          'Khi phủ định câu có 过, GIỮ NGUYÊN 过: 我没去过上海 ✅.',
        ],
      },
    ],
    linkedExerciseId: 'ex-book2',
  },
  {
    id: 'b2-l3',
    book: 2,
    lessonNumber: 10,
    hsk: 2,
    titleZh: '请你把房间收拾干净',
    titlePinyin: 'Qǐng nǐ bǎ fángjiān shōushi gānjìng',
    titleVi: 'Xin bạn hãy dọn dẹp căn phòng sạch sẽ',
    summary: 'Chinh phục hoàn toàn Câu chữ 把 (chủ động xử lý) và Câu chữ 被 (bị động) cùng Bổ ngữ kết quả.',
    objectives: [
      'Nắm vững cấu trúc và 4 điều kiện bắt buộc của câu chữ 把',
      'Sử dụng thành thạo câu bị động chữ 被 / 让 / 叫',
      'Vị trí của phó từ phủ định và động từ năng nguyện trong câu 把 / 被',
    ],
    dialogue: [
      { speaker: '妈妈', hanzi: '阿明，客人们快到了，你快把客厅收拾干净！', pinyin: 'Āmíng, kèrénmen kuài dào le, nǐ kuài bǎ kètīng shōushi gānjìng!', meaning: 'A Minh, khách sắp đến rồi, con mau dọn phòng khách sạch sẽ đi!' },
      { speaker: '阿明', hanzi: '我已经把桌子擦干净了，也把水果洗好放在盘子里了。', pinyin: 'Wǒ yǐjīng bǎ zhuōzi cā gānjìng le, yě bǎ shuǐguǒ xǐhǎo fàng zài pánzi lǐ le.', meaning: 'Con đã lau bàn sạch sẽ rồi, cũng rửa hoa quả đặt lên đĩa rồi ạ.' },
      { speaker: '妈妈', hanzi: '太好了！对了，别把钥匙忘在门外。', pinyin: 'Tài hǎo le! Duìle, bié bǎ yàoshi wàng zài ménwài.', meaning: 'Tốt quá! À, đừng để quên chìa khóa ở ngoài cửa nhé.' },
      { speaker: '阿明', hanzi: '糟糕！桌上的那杯牛奶被小猫打翻了！', pinyin: 'Zāogāo! Zhuōshàng de nà bēi niúnǎi bèi xiǎomāo dǎfān le!', meaning: 'Nguy rồi! Ly sữa trên bàn bị con mèo nhỏ làm đổ mất rồi!' },
      { speaker: '妈妈', hanzi: '没关系，快拿毛巾把地板擦一擦吧。', pinyin: 'Méi guānxi, kuài ná máojīn bǎ dìbǎn cā yì cā ba.', meaning: 'Không sao đâu, mau lấy khăn lau sàn đi con.' },
    ],
    grammar: [
      {
        title: 'Câu chữ 把 (S + 把 + O + V + Thành phần khác)',
        formula: 'S + [Phủ định/Năng nguyện] + 把 + O (xác định) + V + Bổ ngữ / 了 / 着 / lặp V',
        explanation: 'Nhấn mạnh chủ ngữ tác động lên tân ngữ làm thay đổi vị trí, trạng thái hoặc kết quả của tân ngữ. Sau động từ KHÔNG được đứng trơ trọi một mình mà phải có bổ ngữ, 了, 着 hoặc lặp động từ.',
        examples: [
          { hanzi: '请你把作业交给我。', pinyin: 'Qǐng nǐ bǎ zuòyè jiāo gěi wǒ.', meaning: 'Xin bạn nộp bài tập cho tôi.' },
          { hanzi: '你别把手机弄丢了。', pinyin: 'Nǐ bié bǎ shǒujī nòngdiū le.', meaning: 'Bạn đừng làm mất điện thoại đấy.' },
        ],
        pitfalls: [
          'Phó từ phủ định (没, 别, 不要) và động từ năng nguyện (想, 要, 应该) PHẢI đứng TRƯỚC 把, không đứng trước động từ: 我把书没看完 ❌ → 我没把书看完 ✅.',
          'Động từ không biểu thị sự tác động (是, 有, 喜欢, 知道, 看见) không dùng câu chữ 把.',
        ],
      },
      {
        title: 'Câu bị động chữ 被 (S + 被 + [Người gây ra] + V + Thành phần khác)',
        formula: 'S (đối tượng chịu tác động) + 被/让/叫 + (Tác nhân) + V + Thành phần khác',
        explanation: 'Trong câu bị động, 被 có thể lược tác nhân (我的钱包被偷了), còn 让 và 叫 trong khẩu ngữ bắt buộc phải nêu rõ tác nhân phía sau.',
        examples: [
          { hanzi: '那块蛋糕被弟弟吃完了。', pinyin: 'Nà kuài dàngāo bèi dìdi chīwán le.', meaning: 'Miếng bánh kem đó bị em trai ăn hết rồi.' },
        ],
      },
    ],
    linkedExerciseId: 'ex-book2',
  },
  {
    id: 'b2-l4',
    book: 2,
    lessonNumber: 14,
    hsk: 2,
    titleZh: '今天比昨天暖和得多',
    titlePinyin: 'Jīntiān bǐ zuótiān nuǎnhuo de duō',
    titleVi: 'Hôm nay ấm áp hơn hôm qua nhiều',
    summary: 'Toàn bộ cấu trúc câu so sánh hơn (比), so sánh bằng (跟...一样), phủ định so sánh (没有) và Bổ ngữ xu hướng.',
    objectives: [
      'Diễn đạt mức độ chênh lệch trong câu chữ 比 (一点儿, 得多, 多了, số cụ thể)',
      'Tránh lỗi dùng 很 / 非常 trước tính từ trong câu chữ 比',
      'Phân biệt câu phủ định so sánh 没有 và 不比',
    ],
    dialogue: [
      { speaker: '林月', hanzi: '今天天气真好，比昨天暖和多了！', pinyin: 'Jīntiān tiānqì zhēn hǎo, bǐ zuótiān nuǎnhuo duō le!', meaning: 'Thời tiết hôm nay đẹp thật, ấm hơn hôm qua nhiều!' },
      { speaker: '阿明', hanzi: '是啊，昨天最高气温只有十度，今天比昨天高五度呢。', pinyin: 'Shì a, zuótiān zuìgāo qìwēn zhǐyǒu shí dù, jīntiān bǐ zuótiān gāo wǔ dù ne.', meaning: 'Đúng thế, hôm qua nhiệt độ cao nhất chỉ 10 độ, hôm nay cao hơn hôm qua 5 độ đấy.' },
      { speaker: '林月', hanzi: '河内的冬天跟北京一样冷吗？', pinyin: 'Hénèi de dōngtiān gēn Běijīng yíyàng lěng ma?', meaning: 'Mùa đông Hà Nội có lạnh giống Bắc Kinh không?' },
      { speaker: '阿明', hanzi: '河内的冬天没有北京那么冷，但是有点儿潮湿，而且室内没有暖气。', pinyin: 'Hénèi de dōngtiān méiyǒu Běijīng nàme lěng, dànshì yǒudiǎnr cháoshī, érqiě shìnèi méiyǒu nuǎnqì.', meaning: 'Mùa đông Hà Nội không lạnh bằng Bắc Kinh, nhưng hơi ẩm và trong nhà không có máy sưởi.' },
    ],
    grammar: [
      {
        title: 'Câu so sánh chữ 比 và mức độ chênh lệch',
        formula: 'A + 比 + B + Adj + [一点儿 / 得多 / 多了 / Số lượng]  |  A + 比 + B + 还 / 更 + Adj',
        explanation: 'TUYỆT ĐỐI không dùng 很, 非常, 太 trước tính từ trong câu chữ 比. Để nhấn mạnh "hơn rất nhiều", đặt 得多 hoặc 多了 ở SAU tính từ.',
        examples: [
          { hanzi: '弟弟比我高三厘米。', pinyin: 'Dìdi bǐ wǒ gāo sān límǐ.', meaning: 'Em trai cao hơn tôi 3 xăng-ti-mét.' },
          { hanzi: '坐高铁比坐普通火车快得多。', pinyin: 'Zuò gāotiě bǐ zuò pǔtōng huǒchē kuài de duō.', meaning: 'Đi tàu cao tốc nhanh hơn tàu thường rất nhiều.' },
        ],
        pitfalls: [
          'Lỗi sai cực phổ biến: 今天比昨天很热 ❌ → Phải nói 今天比昨天热得多 / 热多了 ✅.',
        ],
      },
      {
        title: 'Phủ định so sánh: A + 没有 + B + (那么/这么) + Adj',
        formula: 'A + 没有 + B + Adj (A không bằng B)',
        explanation: 'Dùng 没有 để nói A kém hơn B. Không dùng 不比 trừ khi muốn phản bác lời khẳng định trước đó ("chẳng hơn đâu").',
        examples: [
          { hanzi: '这家餐厅没有那家贵。', pinyin: 'Zhè jiā cāntīng méiyǒu nà jiā guì.', meaning: 'Nhà hàng này không đắt bằng nhà hàng kia.' },
        ],
      },
    ],
    linkedExerciseId: 'ex-book2',
  },

  // ==================== QUYỂN 3 (HSK 3-4) ====================
  {
    id: 'b3-l1',
    book: 3,
    lessonNumber: 3,
    hsk: 3,
    titleZh: '我听得懂，但是写不出来',
    titlePinyin: 'Wǒ tīng de dǒng, dànshì xiě bu chūlái',
    titleVi: 'Tôi nghe hiểu được, nhưng viết không ra',
    summary: 'Chinh phục Bổ ngữ khả năng (V得C / V不C) và Bổ ngữ xu hướng kép (出来, 起来, 下去, 过来).',
    objectives: [
      'Cấu tạo và ý nghĩa của Bổ ngữ khả năng khẳng định/phủ định',
      'Hiểu các nghĩa mở rộng cực hay của 起来, 下去, 出来',
      'Phân biệt sự khác nhau giữa 不能 + V và V + 不 + C',
    ],
    dialogue: [
      { speaker: '林月', hanzi: '阿明，刚才那篇课文你听得懂吗？', pinyin: 'Āmíng, gāngcái nà piān kèwén nǐ tīng de dǒng ma?', meaning: 'A Minh, bài khóa vừa nãy bạn nghe hiểu được không?' },
      { speaker: '阿明', hanzi: '大部分听得懂，可是有几个生词一时想不起来怎么写。', pinyin: 'Dàbùfen tīng de dǒng, kěshì yǒu jǐ gè shēngcí yìshí xiǎng bu qǐlái zěnme xiě.', meaning: 'Phần lớn nghe hiểu được, nhưng có vài từ mới nhất thời nhớ không ra cách viết.' },
      { speaker: '林月', hanzi: '别着急，这个故事听起来很有意思，只要坚持学下去，肯定能记住！', pinyin: 'Bié zháojí, zhège gùshi tīng qǐlái hěn yǒuyìsi, zhǐyào jiānchí xué xiàqù, kěndìng néng jìzhù!', meaning: 'Đừng vội, câu chuyện này nghe có vẻ rất thú vị, chỉ cần kiên trì học tiếp, chắc chắn sẽ nhớ được!' },
      { speaker: '阿明', hanzi: '对，今天的作业虽然多，但是我晚上一定做得完。', pinyin: 'Duì, jīntiān de zuòyè suīrán duō, dànshì wǒ wǎnshang yídìng zuò de wán.', meaning: 'Đúng vậy, bài tập hôm nay tuy nhiều nhưng tối nay mình nhất định làm xong được.' },
    ],
    grammar: [
      {
        title: 'Bổ ngữ khả năng: V + 得 / 不 + Bổ ngữ kết quả hoặc xu hướng',
        formula: 'Khẳng định: V + 得 + C  |  Phủ định: V + 不 + C  |  Nghi vấn: V得C + V不C？',
        explanation: 'Diễn tả điều kiện chủ quan hoặc khách quan có cho phép đạt được kết quả nào đó hay không (看得懂/看不懂, 买得到/买不到, 吃得完/吃不完, 进得去/进不去).',
        examples: [
          { hanzi: '房间太小，放不下两张床。', pinyin: 'Fángjiān tài xiǎo, fàng bu xià liǎng zhāng chuáng.', meaning: 'Phòng nhỏ quá, kê không vừa hai chiếc giường.' },
          { hanzi: '你一个人拿得了这么多行李吗？', pinyin: 'Nǐ yígè rén ná de liǎo zhème duō xíngli ma?', meaning: 'Một mình bạn cầm xuể từng này hành lý không?' },
        ],
        pitfalls: [
          'Bổ ngữ khả năng KHÔNG dùng trong câu chữ 把: 我把饭吃不完 ❌ → 我吃不完这些饭 ✅.',
        ],
      },
      {
        title: 'Nghĩa mở rộng của 起来, 下去, 出来',
        formula: 'V + 起来 (bắt đầu/nhớ ra/trông có vẻ) | V + 下去 (tiếp tục) | V + 出来 (nhận ra/tạo ra)',
        explanation: '• 起来: đánh giá cảm quan (看起来 = trông có vẻ, 听起来 = nghe có vẻ), bắt đầu hành động (笑起来 = bật cười), hồi tưởng (想起来 = nhớ ra).\n• 下去: duy trì tiếp tục hành động đang làm (说下去 = nói tiếp đi, 坚持下去 = kiên trì tiếp).\n• 出来: nhận diện từ ẩn sang hiện (听出来 = nghe nhận ra giọng ai, 写出来 = viết ra được).',
        examples: [
          { hanzi: '听声音，我一下就听出来是你了！', pinyin: 'Tīng shēngyīn, wǒ yíxià jiù tīng chūlái shì nǐ le!', meaning: 'Nghe giọng là mình nhận ra ngay là bạn rồi!' },
        ],
      },
    ],
    linkedExerciseId: 'ex-book3',
  },
  {
    id: 'b3-l2',
    book: 3,
    lessonNumber: 7,
    hsk: 3,
    titleZh: '虽然压力很大，但是我收获很多',
    titlePinyin: 'Suīrán yālì hěn dà, dànshì wǒ shōuhuò hěn duō',
    titleVi: 'Tuy áp lực rất lớn, nhưng tôi thu hoạch được nhiều',
    summary: 'Hệ thống toàn bộ các cặp liên từ câu phức cốt lõi HSK 3–4 và phân biệt 刚 vs 刚才, 又 vs 再.',
    objectives: [
      'Sử dụng chuẩn cặp liên từ: 虽然...但是..., 不但...而且..., 只要...就..., 只有...才..., 无论...都...',
      'Phân biệt rõ 刚 (phó từ) và 刚才 (danh từ thời gian)',
      'Phân biệt 又 (đã lặp lại) và 再 (sẽ lặp lại)',
    ],
    dialogue: [
      { speaker: '经理', hanzi: '小阮，你刚来公司三个月，适应得怎么样？', pinyin: 'Xiǎo Ruǎn, nǐ gāng lái gōngsī sān gè yuè, shìyìng de zěnmeyàng?', meaning: 'Tiểu Nguyễn, em mới vào công ty được 3 tháng, thích nghi thế nào rồi?' },
      { speaker: '阿明', hanzi: '经理，虽然刚开始工作压力有点儿大，但是同事们都非常热情，我学到了很多东西。', pinyin: 'Jīnglǐ, suīrán gāng kāishǐ gōngzuò yālì yǒudiǎnr dà, dànshì tóngshìmen dōu fēicháng rèqíng, wǒ xuédào le hěn duō dōngxi.', meaning: 'Thưa giám đốc, tuy lúc đầu áp lực công việc hơi lớn, nhưng các đồng nghiệp đều rất nhiệt tình, em học được nhiều điều lắm.' },
      { speaker: '经理', hanzi: '刚才客户又发来一封邮件，说对我们的方案很满意。', pinyin: "Gāngcái kèhù yòu fālái yì fēng yóujiàn, shuō duì wǒmen de fāng'àn hěn mǎnyì.", meaning: 'Vừa nãy khách hàng lại gửi thêm một email, nói rất hài lòng với phương án của chúng ta.' },
      { speaker: '阿明', hanzi: '太棒了！明天我们再开会讨论一下细节，只有准备充分，才能让客户完全放心。', pinyin: 'Tài bàng le! Míngtiān wǒmen zài kāihuì tǎolùn yíxià xìjié, zhǐyǒu zhǔnbèi chōngfèn, cái néng ràng kèhù wánquán fàngxīn.', meaning: 'Tuyệt quá! Ngày mai chúng ta họp bàn thêm chi tiết, chỉ có chuẩn bị đầy đủ mới khiến khách hàng hoàn toàn yên tâm.' },
    ],
    grammar: [
      {
        title: 'Phân biệt 只要...就... vs 只有...才...',
        formula: '只要 A，就 B (điều kiện đủ: chỉ cần A là đủ để B) | 只有 A，才 B (điều kiện duy nhất: chỉ có A mới B)',
        explanation: '只要...就... nhấn mạnh điều kiện dễ đạt, cứ có A là B xảy ra. 只有...才... nhấn mạnh điều kiện duy nhất bắt buộc không thể thiếu.',
        examples: [
          { hanzi: '只要你努力，就能通过HSK四级。', pinyin: 'Zhǐyào nǐ nǔlì, jiù néng tōngguò HSK sìjí.', meaning: 'Chỉ cần bạn nỗ lực là có thể đỗ HSK 4.' },
          { hanzi: '只有坚持每天练习，才能说一口流利的汉语。', pinyin: 'Zhǐyǒu jiānchí měitiān liànxí, cái néng shuō yì kǒu liúlì de Hànyǔ.', meaning: 'Chỉ có kiên trì luyện tập mỗi ngày mới có thể nói tiếng Trung trôi chảy.' },
        ],
      },
      {
        title: 'Bẫy hay nhầm: 刚 (gāng) vs 刚才 (gāngcái)',
        formula: 'S + 刚 + V (+ thời lượng)  |  刚才 + S + V  hoặc  S + 刚才 + V',
        explanation: '刚 là PHÓ TỪ nên CHỈ đứng sau chủ ngữ, trước động từ, có thể mang thời lượng ngắn tương đối (刚来三年). 刚才 là DANH TỪ THỜI GIAN ("vài phút trước"), có thể đứng đầu câu trước chủ ngữ, có thể phủ định trực tiếp phía sau (刚才没下雨).',
        examples: [
          { hanzi: '刚才我给你打电话，你没接。', pinyin: 'Gāngcái wǒ gěi nǐ dǎ diànhuà, nǐ méi jiē.', meaning: 'Vừa nãy mình gọi điện cho bạn mà bạn không nghe máy.' },
          { hanzi: '我刚到家五分钟。', pinyin: 'Wǒ gāng dàojiā wǔ fēnzhōng.', meaning: 'Mình vừa mới về tới nhà được 5 phút.' },
        ],
      },
      {
        title: 'Bẫy hay nhầm: 又 (yòu) vs 再 (zài)',
        formula: '又 = lặp lại đã xảy ra (quá khứ/quy luật) | 再 = lặp lại chưa xảy ra (tương lai/mệnh lệnh)',
        explanation: 'Hôm qua mưa, hôm nay mưa nữa → 今天又下雨了. Ngày mai muốn đi lại lần nữa → 明天再去.',
        examples: [
          { hanzi: '昨天他迟到了，今天又迟到了。', pinyin: 'Zuótiān tā chídào le, jīntiān yòu chídào le.', meaning: 'Hôm qua anh ấy đi muộn, hôm nay lại đi muộn.' },
          { hanzi: '请您再说一遍，好吗？', pinyin: 'Qǐng nín zài shuō yí biàn, hǎo ma?', meaning: 'Xin ngài nói lại một lần nữa được không?' },
        ],
      },
    ],
    linkedExerciseId: 'ex-book3',
  },
  {
    id: 'b3-l3',
    book: 3,
    lessonNumber: 12,
    hsk: 3,
    titleZh: '随着科技的发展，生活越来越方便',
    titlePinyin: 'Suízhe kējì de fāzhǎn, shēnghuó yuè lái yuè fāngbiàn',
    titleVi: 'Cùng với sự phát triển của công nghệ, cuộc sống ngày càng tiện lợi',
    summary: 'Luyện dùng giới từ văn viết trung cấp 随着, 通过, 按照, 关于, 对于 và cấu trúc 越A越B.',
    objectives: [
      'Dùng chuẩn 随着 + Cụm danh từ diễn tả sự biến đổi song hành',
      'Phân biệt 关于 (về mặt phạm vi) và 对于 (đối với đối tượng)',
      'Sử dụng linh hoạt 越来越... và 越...越...',
    ],
    dialogue: [
      { speaker: '主持人', hanzi: '随着互联网和人工智能的发展，大家的生活方式发生了很大的变化。对于无现金支付，您有什么看法？', pinyin: 'Suízhe hùliánwǎng hé réngōng zhìnéng de fāzhǎn, dàjiā de shēnghuó fāngshì fāshēng le hěn dà de biànhuà. Duìyú wúxiànjīn zhīfù, nín yǒu shénme kànfǎ?', meaning: 'Cùng với sự phát triển của Internet và AI, lối sống của mọi người đã thay đổi rất nhiều. Đối với thanh toán không tiền mặt, ông có quan điểm gì?' },
      { speaker: '受访者', hanzi: '我觉得非常方便！现在出门不用带钱包，只要带一部手机，通过扫码就能完成支付。', pinyin: 'Wǒ juéde fēicháng fāngbiàn! Xiànzài chūmén búyòng dài qiánbāo, zhǐyào dài yí bù shǒujī, tōngguò sǎomǎ jiù néng wánchéng zhīfù.', meaning: 'Tôi thấy vô cùng tiện lợi! Giờ ra ngoài không cần mang ví, chỉ cần một chiếc điện thoại, quét mã là thanh toán xong.' },
      { speaker: '主持人', hanzi: '关于信息安全问题，您会不会有点儿担心呢？', pinyin: 'Guānyú xìnxī ānquán wèntí, nín huì bu huì yǒudiǎnr dānxīn ne?', meaning: 'Về vấn đề bảo mật thông tin, ông có hơi lo lắng không?' },
      { speaker: '受访者', hanzi: '只要我们按照正规平台的要求保护好密码，不要随便点击陌生链接，安全系统就会越来越可靠。', pinyin: 'Zhǐyào wǒmen ànzhào zhèngguī píngtái de yāoqiú bǎohù hǎo mìmǎ, búyào suíbiàn diǎnjī mòshēng liànjiē, ānquán xìtǒng jiù huì yuè lái yuè kěkào.', meaning: 'Chỉ cần chúng ta làm theo yêu cầu của nền tảng uy tín để bảo vệ mật khẩu, không tùy tiện bấm link lạ, hệ thống an ninh sẽ ngày càng đáng tin cậy.' },
    ],
    grammar: [
      {
        title: 'Phân biệt 关于 (guānyú) và 对于 (duìyú)',
        formula: '关于 + Chủ đề (thường đứng đầu câu làm tiêu đề/phạm vi) | (S) + 对于 + Đối tượng + V/Adj',
        explanation: '关于 chỉ phạm vi đề cập ("về vấn đề..."), thường đứng trước chủ ngữ hoặc làm tiêu đề sách/bài viết. 对于 chỉ thái độ, cách nhìn nhận đối với đối tượng cụ thể, có thể đứng trước hoặc sau chủ ngữ.',
        examples: [
          { hanzi: '关于这次旅行的计划，我们明天再商量。', pinyin: 'Guānyú zhè cì lǚxíng de jìhuà, wǒmen míngtiān zài shāngliang.', meaning: 'Về kế hoạch chuyến du lịch lần này, ngày mai chúng ta bàn tiếp.' },
          { hanzi: '我对于中国历史非常感兴趣。', pinyin: 'Wǒ duìyú Zhōngguó lìshǐ fēicháng gǎn xìngqù.', meaning: 'Tôi rất hứng thú đối với lịch sử Trung Quốc.' },
        ],
      },
      {
        title: 'Cấu trúc 越来越 + Adj/VP vs 越 A 越 B',
        formula: 'S + 越来越 + Adj  |  S + 越 + V1/Adj1 + 越 + V2/Adj2',
        explanation: '越来越 diễn tả sự biến đổi tăng tiến theo thời gian (KHÔNG thêm 很 vào giữa). 越A越B diễn tả mức độ B thay đổi tỷ lệ thuận theo A.',
        examples: [
          { hanzi: '汉语越学越有意思。', pinyin: 'Hànyǔ yuè xué yuè yǒuyìsi.', meaning: 'Tiếng Trung càng học càng thấy thú vị.' },
        ],
        pitfalls: [
          'Không nói 越来越很好 ❌ → Bỏ 很: 越来越好 ✅.',
        ],
      },
    ],
    linkedExerciseId: 'ex-book3',
  },
  {
    id: 'b3-l4',
    book: 3,
    lessonNumber: 14,
    hsk: 3,
    titleZh: '我是去年九月坐飞机来北京的',
    titlePinyin: 'Wǒ shì qùnián jiǔyuè zuò fēijī lái Běijīng de',
    titleVi: 'Tôi đến Bắc Kinh bằng máy bay vào tháng 9 năm ngoái',
    summary: 'Trọng tâm ngữ pháp HSK 3 (chuẩn 3.0): Câu nhấn mạnh 是……的, Câu tồn hiện, Câu kiêm ngữ & 连……都…… / 一……就…….',
    objectives: [
      'Dùng chuẩn cấu trúc 是……的 để nhấn mạnh thời gian, địa điểm, phương thức của sự việc đã xảy ra',
      'Nắm vững cấu trúc nhấn mạnh cực đoan 连……都/也…… và hành động nối tiếp 一……就……',
      'Dùng tự nhiên câu kiêm ngữ (请/让/叫/派 + Ai + Làm gì) và câu tồn hiện (Nơi chốn + V着/了 + Vật)',
    ],
    dialogue: [
      { speaker: '林月', hanzi: '阿明，你是怎么来上海的？坐高铁还是坐飞机来的？', pinyin: 'Āmíng, nǐ shì zěnme lái Shànghǎi de? Zuò gāotiě háishi zuò fēijī lái de?', meaning: 'A Minh, bạn đến Thượng Hải bằng cách nào thế? Đi tàu cao tốc hay máy bay?' },
      { speaker: '阿明', hanzi: '我是昨天下午坐高铁来的。一下车就去酒店放行李了。', pinyin: 'Wǒ shì zuótiān xiàwǔ zuò gāotiě lái de. Yí xiàchē jiù qù jiǔdiàn fàng xíngli le.', meaning: 'Mình đi tàu cao tốc tới chiều hôm qua. Vừa xuống tàu là qua khách sạn cất hành lý ngay.' },
      { speaker: '林月', hanzi: '真快！你今天忙得连早饭都没吃吧？桌子上放着刚买的热包子，快吃点儿！', pinyin: 'Zhēn kuài! Nǐ jīntiān máng de lián zǎofàn dōu méi chī ba? Zhuōzi shàng fàngzhe gāng mǎi de rè bāozi, kuài chī diǎnr!', meaning: 'Nhanh thật! Hôm nay bạn bận đến nỗi ngay cả bữa sáng cũng chưa ăn đúng không? Trên bàn đang để bánh bao nóng mới mua, mau ăn chút đi!' },
      { speaker: '阿明', hanzi: '怪不得闻起来这么香！下午经理让我去机场接一位客户，现在出发还来得及。', pinyin: "Guàibude wén qǐlái zhème xiāng! Xiàwǔ jīnglǐ ràng wǒ qù jīchǎng jiē yí wèi kèhù, xiànzài chūfā hái láidejí.", meaning: 'Thảo nào ngửi thơm thế! Chiều nay giám đốc bảo mình ra sân bay đón một vị khách, bây giờ xuất phát vẫn còn kịp.' },
    ],
    grammar: [
      {
        title: 'Câu nhấn mạnh 是……的 (nhấn mạnh sự việc đã xảy ra)',
        formula: 'Chủ ngữ + 是 + [Thời gian / Địa điểm / Cách thức / Tác nhân] + V + (O) + 的',
        explanation: 'Dùng khi cả hai người đều đã biết sự việc đó xảy ra rồi, chỉ muốn làm rõ hoặc hỏi thêm về Thời gian, Địa điểm, Phương tiện hoặc Người thực hiện. Khi phủ định đặt 不 trước 是 (不是昨天来的).',
        examples: [
          { hanzi: '我们是在大学图书馆认识的。', pinyin: 'Wǒmen shì zài dàxué túshūguǎn rènshi de.', meaning: 'Chúng tôi quen nhau ở thư viện đại học.' },
          { hanzi: '这幅画不是买的，是我爷爷画的。', pinyin: 'Zhè fú huà bú shì mǎi de, shì wǒ yéye huà de.', meaning: 'Bức tranh này không phải mua, mà là ông nội tôi vẽ đấy.' },
        ],
        pitfalls: [
          'Nếu tân ngữ là danh từ chỉ vật, có thể đặt 的 trước tân ngữ (我是在北京学的汉语), nhưng nếu tân ngữ là đại từ/chỉ người thì 的 đặt cuối câu.',
        ],
      },
      {
        title: 'Cấu trúc nhấn mạnh 连……都 / 也…… và 一……就……',
        formula: '连 + [Trường hợp cực đoan nhất] + 都 / 也 + V  |  S + 一 + V1 + 就 + V2',
        explanation: '连……都/也…… dịch là "Ngay cả... cũng..." dùng nhấn mạnh mức độ cao nhất. 一……就…… dịch là "Vừa/Hễ V1 là V2 xảy ra ngay lập tức".',
        examples: [
          { hanzi: '这道题太简单了，连小学生都会做。', pinyin: 'Zhè dào tí tài jiǎndān le, lián xiǎoxuéshēng dōu huì zuò.', meaning: 'Bài này dễ quá, ngay cả học sinh tiểu học cũng biết làm.' },
          { hanzi: '我一喝咖啡就睡不着觉。', pinyin: 'Wǒ yì hē kāfēi jiù shuì bu zháo jiào.', meaning: 'Tôi hễ uống cà phê là không ngủ được.' },
        ],
      },
    ],
    linkedExerciseId: 'ex-book3',
  },
];
