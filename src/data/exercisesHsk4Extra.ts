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

export const EXTRA_HSK4_EXERCISE: ExerciseSet = {
  id: 'ex-hsk4-2',
  title: 'HSK 4 (3.0) — Bộ 2: Từ gần nghĩa, Cấu trúc & Tình huống thực tế',
  description: '35 câu chuyên sâu bứt phá từ HSK 3 lên HSK 4 (chuẩn 3.0): phân biệt 适应/适合, 严格/严厉, 偶尔/偶然, 及时/按时, 反映/反应, 宁可...也不..., 除非...否则....',
  book: 4,
  hsk: 4,
  hskRangeLabel: 'HSK 4',
  topic: 'HSK 4 (3.0) — Từ gần nghĩa & Ứng dụng',
  isBuiltIn: true,
  createdAt: 1735689600350,
  questions: [
    mc('h4b2q1', 'Chọn từ gần nghĩa đúng giữa 适应 và 适合:', '来到河内工作两个月后，我已经完全____了这里的气候。', 'Láidào Hénèi gōngzuò liǎng gè yuè hòu, wǒ yǐjīng wánquán ____ le zhèlǐ de qìhòu.', ['适应', '适合', '合适', '配合'], '适应', '适应 (thích nghi) đi với chủ ngữ là người thích nghi với hoàn cảnh/khí hậu; 适合 là sự vật phù hợp với người.', '来到河内工作两个月后，我已经完全适应了这里的气候。'),
    mc('h4b2q2', 'Chọn từ đúng chỉ "phù hợp với ai":', '这条淡蓝色的连衣裙非常____你的气质。', 'Zhè tiáo dàn lánsè de liányīqún fēicháng ____ nǐ de qìzhì.', ['适合', '适应', '适当', '合适'], '适合', '适合 (động từ) mang tân ngữ phía sau (适合你/适合你的气质); 合适 (tính từ) không mang tân ngữ trực tiếp.', '这条淡蓝色的连衣裙非常适合你的气质。'),
    mc('h4b2q3', 'Phân biệt 及时 (kịp thời) và 按时 (đúng giờ hẹn):', '幸亏消防员____赶到现场，火势很快得到了控制。', 'Xìngkuī xiāofángyuán ____ gǎndào xiànchǎng, huǒshì hěn kuài dédào le kòngzhì.', ['及时', '按时', '准时', '暂时'], '及时', 'Chữa cháy là tình huống khẩn cấp không hẹn lịch trước → dùng 及时 (kịp thời).', '幸亏消防员及时赶到现场，火势很快得到了控制。'),
    mc('h4b2q4', 'Phân biệt 及时 và 按时 trong ngữ cảnh lịch hẹn cố định:', '无论刮风下雨，她每天都____到公司打卡。', 'Wúlùn guāfēng xiàyǔ, tā měitiān dōu ____ dào gōngsī dǎkǎ.', ['按时', '及时', '暂时', '随时'], '按时', 'Đi làm theo khung giờ quy định sẵn dùng 按时 hoặc 准时.', '无论刮风下雨，她每天都按时到公司打卡。'),
    mc('h4b2q5', 'Phân biệt 严格 (nghiêm ngặt tiêu chuẩn) và 严厉 (gay gắt phê bình):', '我们公司对食品安全的质检标准一向非常____。', 'Wǒmen gōngsī duì shípǐn ānquán de zhìjiǎn biāozhǔn yíxiàng fēicháng ____.', ['严格', '严厉', '严肃', '严重'], '严格', '标准严格 / 要求严格 (tiêu chuẩn/yêu cầu nghiêm ngặt) dùng 严格; thái độ trừng phạt/phê bình gay gắt dùng 严厉.', '我们公司对食品安全的质检标准一向非常严格。'),
    mc('h4b2q6', 'Phân biệt 偶尔 (thỉnh thoảng) và 偶然 (tình cờ ngẫu nhiên):', '平时我很少喝咖啡，只有加班到很晚时才____喝一杯。', 'Píngshí wǒ hěn shǎo hē kāfēi, zhǐyǒu jiābān dào hěn wǎn shí cái ____ hē yì bēi.', ['偶尔', '偶然', '突然', '竟然'], '偶尔', '偶尔 là phó từ chỉ tần suất ít ("thỉnh thoảng"); 偶然 là tính từ chỉ sự tình cờ ngoài dự kiến.', '平时我很少喝咖啡，只有加班到很晚时才偶尔喝一杯。'),
    mc('h4b2q7', 'Phân biệt 偶尔 và 偶然 trong trường hợp gặp gỡ tình cờ:', '我在书店里遇到十年没见的老同学，真是太____了！', 'Wǒ zài shūdiàn lǐ yùdào shí nián méi jiàn de lǎo tóngxué, zhēn shì tài ____ le!', ['偶然', '偶尔', '必然', '忽然'], '偶然', 'Có thể đi sau phó từ mức độ 太 / 很 (太偶然了) chỉ có tính từ 偶然 (tình cờ).', '我在书店里遇到老同学，真是太偶然了！'),
    mc('h4b2q8', 'Phân biệt 反映 (phản ánh) và 反应 (phản ứng/phản xạ):', '遇到紧急情况时，这位司机的____非常敏捷。', 'Yùdào jǐnjí qíngkuàng shí, zhè wèi sījī de ____ fēicháng mǐnjié.', ['反应', '反映', '反馈', '反对'], '反应', '反应敏捷 (phản xạ/phản ứng nhanh nhạy) dùng 反应.', '遇到紧急情况时，这位司机的反应非常敏捷。'),
    mc('h4b2q9', 'Chọn động từ đúng nghĩa "phản ánh tình hình lên cấp trên":', '员工们向人事部门____了食堂菜品过于油腻的问题。', 'Yuángōngmen xiàng rénshì bùmén ____ le shítáng càipǐn guòyú yóunì de wèntí.', ['反映', '反应', '回复', '回答'], '反映', '向...反映情况/问题 (phản ánh vấn đề lên cơ quan/cấp trên) dùng 反映.', '员工们向人事部门反映了食堂的问题。'),
    mc('h4b2q10', 'Phân biệt 珍惜 (trân trọng) và 爱护 (bảo vệ giữ gìn tài sản công):', '请大家自觉____公园里的花草树木，不要随意踩踏。', 'Qǐng dàjiā zìjué ____ gōngyuán lǐ de huācǎo shùmù, búyào suíyì cǎità.', ['爱护', '珍惜', '疼爱', '羡慕'], '爱护', '爱护 công trình công cộng, cây cối, môi trường; 珍惜 thời gian, cơ hội, tình cảm.', '请大家自觉爱护公园里的花草树木。'),
    mc('h4b2q11', 'Chọn liên từ đúng cho cấu trúc kiên quyết "Thà... chứ không...":', '我____自己辛苦一点儿，____不愿意把没检查完的方案交给客户。', "Wǒ ____ zìjǐ xīnkǔ yìdiǎnr, ____ bú yuànyì bǎ méi jiǎnchá wán de fāng'àn jiāogěi kèhù.", ['宁可……也……', '与其……不如……', '虽然……但是……', '既……又……'], '宁可……也……', '宁可 A，也(不) B diễn tả thái độ kiên quyết chấp nhận chịu thiệt A để không làm B.', '我宁可自己辛苦一点儿，也不愿意把没检查完的方案交给客户。'),
    mc('h4b2q12', 'Chọn liên từ hoàn thành cấu trúc "Trừ phi... nếu không thì...":', '____你提前做好充分调研，____很难在激烈的市场中脱颖而出。', '____ nǐ tíqián zuòhǎo chōngfèn diàoyán, ____ hěn nán zài jīliè de shìchǎng zhōng tuōyǐng\'érchū.', ['除非……否则……', '因为……所以……', '不仅……而且……', '无论……都……'], '除非……否则……', '除非 A，否则 B = Trừ phi đạt điều kiện A, nếu không thì sẽ xảy ra kết quả B.', '除非你提前做好充分调研，否则很难脱颖而出。'),
    mc('h4b2q13', 'Chọn cụm giới từ văn viết "Theo quan điểm của tôi":', '____，掌握一门外语不仅是工具，更是看世界的一扇新窗口。', '____, zhǎngwò yì mén wàiyǔ bùjǐn shì gōngjù, gèng shì kàn shìjiè de yí shàn xīn chuāngkǒu.', ['在我看来', '对我来说看', '关于我看来', '以我为主'], '在我看来', '在 + [ai đó] + 看来 = theo cách nhìn/quan điểm của ai đó.', '在我看来，掌握一门外语是看世界的新窗口。'),
    mc('h4b2q14', 'Chọn động từ kết hợp đúng nghĩa "góp phần / có ích cho":', '每天保持半小时有氧运动，非常____提升睡眠质量。', 'Měitiān bǎochí bàn xiǎoshí yǒuyǎng yùndòng, fēicháng ____ tíshēng shuìmián zhìliàng.', ['有助于', '取决于', '属于', '位于'], '有助于', '有助于 + V/Cụm từ = có ích cho, góp phần giúp cho...', '每天有氧运动非常有助于提升睡眠质量。'),
    mc('h4b2q15', 'Chọn động từ văn viết nghĩa "phụ thuộc vào":', '这次项目能否如期上线，很大程度上____团队的配合效率。', 'Zhè cì xiàngmù néngfǒu rúqī shàngxiàn, hěn dà chéngdù shàng ____ tuánduì de pèihé xiàolǜ.', ['取决于', '来源于', '适用于', '处于'], '取决于', '取决于 (qǔjuéyú) = được quyết định bởi, phụ thuộc vào.', '项目能否如期上线很大程度上取决于团队配合效率。'),
    mc('h4b2q16', 'Chọn thành ngữ HSK 4 nghĩa "kết hợp hài hòa giữa làm việc và nghỉ ngơi":', '备考 HSK 四级期间一定要注意____，切忌天天熬夜。', 'Bèikǎo HSK sìjí qījiān yídìng yào zhùyì ____, qièjì tiāntiān áoyè.', ['劳逸结合', '死记硬背', '半途而废', '画蛇添足'], '劳逸结合', '劳逸结合 (láo yì jiéhé) = cân bằng làm việc và nghỉ ngơi hợp lý.', '备考期间一定要注意劳逸结合。'),
    mc('h4b2q17', 'Chọn thành ngữ nghĩa "học đi đôi với hành, ứng dụng thực tế":', '背完生词后要立刻造句和对话，真正做到____。', 'Bèiwán shēngcí hòu yào lìkè zàojù hé duìhuà, zhēnzhèng zuòdào ____.', ['学以致用', '死记硬背', '一知半解', '守株待兔'], '学以致用', '学以致用 = học để vận dụng vào thực tế cuộc sống.', '背完生词后要立刻造句，真正做到学以致用。'),
    mc('h4b2q18', 'Chọn cặp từ phân biệt 丰富 (phong phú) và 充实 (đầy đặn bổ ích):', '这个暑假我既学了汉语又去实习，过得特别____。', 'Zhège shǔjià wǒ jì xué le Hànyǔ yòu qù shíxí, guò de tèbié ____.', ['充实', '丰富', '富裕', '丰盛'], '充实', '过得充实 / 生活充实 (sống ý nghĩa, không lãng phí thời gian) dùng 充实.', '这个暑假我过得特别充实。'),

    fb('h4b2q19', 'Điền động từ "thích nghi" (phân biệt với 适合):', '刚搬到新城市时有点儿不习惯，现在已经慢慢____了。', 'Gāng bāndào xīn chéngshì shí yǒudiǎnr bù xíguàn, xiànzài yǐjīng mànman ____ le.', '适应', ['shìyìng', 'shiying'], 'Chủ ngữ là người quen dần với môi trường mới → 适应.', '现在已经慢慢适应了。'),
    fb('h4b2q20', 'Điền từ "kịp thời" (phân biệt với 按时):', '发现合同数据有误后，我们____联系客户进行了修改。', 'Fāxiàn hétong shùjù yǒuwù hòu, wǒmen ____ liánxì kèhù jìnxíng le xiūgǎi.', '及时', ['jíshí', 'jishi'], 'Xử lý nhanh ngay khi sự cố phát sinh dùng 及时.', '发现数据有误后，我们及时联系客户修改。'),
    fb('h4b2q21', 'Điền từ hoàn thành cấu trúc 宁可……____不……:', '他宁可走二十分钟路回家，____不愿意在高峰期挤地铁。', 'Tā nìngkě zǒu èrshí fēnzhōng lù huíjiā, ____ bú yuànyì zài gāofēngqī jǐ dìtiě.', '也', ['yě', 'ye'], 'Cấu trúc cố định 宁可……也(不)…….', '他宁可走路回家，也不愿意挤地铁。'),
    fb('h4b2q22', 'Điền từ hoàn thành cấu trúc 除非……____……:', '除非天气突然恶化，____明天的爬山活动照常举行。', 'Chúfēi tiānqì tūrán èhuà, ____ míngtiān de páshān huódòng zhàocháng jǔxíng.', '否则', ['不然', 'fǒuzé', 'fouze', 'bùrán'], '除非 đi cặp với 否则 hoặc 不然 ("nếu không thì").', '除非天气恶化，否则明天的活动照常举行。'),
    fb('h4b2q23', 'Điền giới từ nghĩa "với tư cách là":', '____项目负责人，我必须把好每一道质量关。', '____ xiàngmù fùzérén, wǒ bìxū bǎhǎo měi yí dào zhìliàngguān.', '作为', ['zuòwéi', 'zuowei'], '作为 + vai trò/thân phận = Với tư cách là...', '作为项目负责人，我必须把好质量关。'),
    fb('h4b2q24', 'Điền từ hoàn thành cụm "Lấy ... làm chủ yếu":', '我们的日常练习应该以口语和听力____。', 'Wǒmen de rìcháng liànxí yīnggāi yǐ kǒuyǔ hé tīnglì ____.', '为主', ['wéizhǔ', 'weizhu'], '以……为主 là mẫu câu văn viết cực kỳ phổ biến ở HSK 4.', '日常练习应该以口语和听力为主。'),
    fb('h4b2q25', 'Điền thành ngữ 4 chữ nghĩa "rà soát lỗ hổng kiến thức để bù đắp":', '考前最后一周要整理错题本，重点做好____。', 'Kǎoqián zuìhòu yì zhōu yào zhěnglǐ cuòtíběn, zhòngdiǎn zuòhǎo ____.', '查漏补缺', ['chálòubǔquē', 'chaloubuque'], '查漏补缺 = kiểm tra chỗ hổng, bổ sung phần còn thiếu.', '考前最后一周要重点做好查漏补缺。'),

    ec('h4b2q26', 'Sửa lỗi nhầm lẫn 适合 và 适应:', '经过半年锻炼，他已经很适合北方寒冷的冬天了。', 'Jīngguò bànnián duànliàn, tā yǐjīng hěn shìhé Běifāng hánlěng de dōngtiān le.', '经过半年锻炼，他已经很适应北方寒冷的冬天了。', ['经过半年锻炼，他已经很适应北方寒冷的冬天了'], 'Người chủ động quen với khí hậu phải dùng 适应, không dùng 适合.'),
    ec('h4b2q27', 'Sửa lỗi nhầm lẫn 合适 (tính từ) mang tân ngữ trực tiếp:', '这个学习方法非常合适上班族。', 'Zhège xuéxí fāngfǎ fēicháng héshì shàngbānzú.', '这个学习方法非常适合上班族。', ['这个学习方法非常适合上班族', '这个学习方法对上班族非常合适'], '合适 là tính từ không mang tân ngữ trực tiếp; đổi thành động từ 适合.'),
    ec('h4b2q28', 'Sửa lỗi nhầm lẫn 偶尔 (phó từ) làm định ngữ / sau 很:', '这次能够再次相见，真是一件很偶尔的事情。', 'Zhè cì nénggòu zàicì xiāngjiàn, zhēn shì yí jiàn hěn ǒu\'ěr de shìqing.', '这次能够再次相见，真是一件很偶然的事情。', ['这次能够再次相见，真是一件很偶然的事情'], 'Đứng sau 很 và làm định ngữ cho 事情 phải dùng tính từ 偶然.'),
    ec('h4b2q29', 'Sửa lỗi nhầm lẫn 反应 và 反映:', '我们已经把客户的建议反应给技术部门了。', 'Wǒmen yǐjīng bǎ kèhù de jiànyì fǎnyìng gěi jìshù bùmén le.', '我们已经把客户的建议反映给技术部门了。', ['我们已经把客户的建议反映给技术部门了'], 'Báo cáo/truyền đạt ý kiến lên bộ phận liên quan phải viết 反映, không viết 反应.'),
    ec('h4b2q30', 'Sửa lỗi nhầm lẫn 按时 và 及时 trong tình huống khẩn cấp:', '路人发现老人摔倒后，马上按时拨打了急救电话。', 'Lùrén fāxiàn lǎorén shuāidǎo hòu, mǎshàng ànshí bōdǎ le jíjiù diànhuà.', '路人发现老人摔倒后，马上及时拨打了急救电话。', ['路人发现老人摔倒后，马上及时拨打了急救电话', '路人发现老人摔倒后，及时拨打了急救电话'], 'Tình huống cấp cứu đột xuất phải dùng 及时 (kịp thời), không dùng 按时.'),

    sr('h4b2q31', 'Sắp xếp thành câu có 宁可……也不……:', ['多花点儿时间', '我宁可', '也不愿意', '草率交差'], '我宁可多花点儿时间也不愿意草率交差', 'S + 宁可 A + 也不愿意 B.'),
    sr('h4b2q32', 'Sắp xếp thành câu có 在……看来:', ['在我看来', '是学好汉语的', '每天坚持朗读', '最佳捷径'], '在我看来每天坚持朗读是学好汉语的最佳捷径', 'Mở đầu bằng 在我看来, tiếp theo là chủ ngữ 每天坚持朗读 + 是...'),
    sr('h4b2q33', 'Sắp xếp thành câu có 取决于:', ['能否顺利通过考试', '取决于', '平时的日积月累', '很大程度上'], '能否顺利通过考试很大程度上取决于平时的日积月累', 'Chủ ngữ hai mặt (能否...) + 很大程度上 + 取决于 + Yếu tố quyết định.'),
    sr('h4b2q34', 'Sắp xếp thành câu có 除非……否则……:', ['否则', '除非', '很难掌握地道表达', '多听多说'], '除非多听多说否则很难掌握地道表达', '除非 + điều kiện bắt buộc + 否则 + hậu quả.'),
    sr('h4b2q35', 'Sắp xếp thành câu có 以……为主:', ['饮食方面', '清淡和营养均衡', '应当以', '为主'], '饮食方面应当以清淡和营养均衡为主', 'Chủ đề (饮食方面) + 应当以 + Trọng tâm + 为主.'),
  ],
};
