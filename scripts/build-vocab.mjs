import fs from 'node:fs';
import path from 'node:path';
import { book1Sections } from './vocab/book1.mjs';
import { book2Sections } from './vocab/book2.mjs';
import { book3Sections } from './vocab/book3.mjs';
import { book4Sections } from './vocab/book4.mjs';
import { book5Sections } from './vocab/book5.mjs';
import { book6Sections } from './vocab/book6.mjs';
import { supplementSections } from './vocab/supplement.mjs';
import { hsk2ExtraSections } from './vocab/hsk2_30.mjs';
import { hsk3ExtraSections } from './vocab/hsk3_30.mjs';
import { hsk4ExtraSections } from './vocab/hsk4_30.mjs';
import { hsk34TopupSections } from './vocab/hsk34_topup.mjs';

const TONE_MAP = {
  ā: 'a', á: 'a', ǎ: 'a', à: 'a',
  ē: 'e', é: 'e', ě: 'e', è: 'e',
  ī: 'i', í: 'i', ǐ: 'i', ì: 'i',
  ō: 'o', ó: 'o', ǒ: 'o', ò: 'o',
  ū: 'u', ú: 'u', ǔ: 'u', ù: 'u',
  ǖ: 'v', ǘ: 'v', ǚ: 'v', ǜ: 'v', ü: 'v',
};

function stripPinyin(str) {
  return str
    .split('')
    .map((c) => TONE_MAP[c] || TONE_MAP[c.toLowerCase()] || c)
    .join('')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

const POS_LABELS = {
  n: 'Danh từ',
  np: 'Danh từ',
  nl: 'Danh từ',
  nf: 'Danh từ',
  nt: 'Danh từ',
  na: 'Danh từ',
  v: 'Động từ',
  vi: 'Động từ',
  vp: 'Động từ',
  a: 'Tính từ',
  adv: 'Phó từ',
  prep: 'Giới từ',
  conj: 'Liên từ',
  mw: 'Lượng từ',
  pron: 'Đại từ',
  num: 'Số từ',
  part: 'Trợ từ',
  int: 'Thán từ',
  idiom: 'Thành ngữ',
  expr: 'Cụm từ',
};

function shortMeaning(m) {
  return m.split(/[;,/]/)[0].trim();
}

function buildExample(h, py, code, meaning, idx) {
  const sm = shortMeaning(meaning);
  const templates = {
    n: [
      { hanzi: `我对${h}很感兴趣。`, pinyin: `Wǒ duì ${py} hěn gǎn xìngqù.`, meaning: `Tôi rất hứng thú với ${sm}.` },
      { hanzi: `这个${h}非常实用。`, pinyin: `Zhège ${py} fēicháng shíyòng.`, meaning: `${sm.charAt(0).toUpperCase() + sm.slice(1)} này rất thiết thực.` },
      { hanzi: `请你帮我准备一下${h}。`, pinyin: `Qǐng nǐ bāng wǒ zhǔnbèi yíxià ${py}.`, meaning: `Xin hãy giúp tôi chuẩn bị ${sm} một chút.` },
    ],
    np: [
      { hanzi: `他是一位非常有经验的${h}。`, pinyin: `Tā shì yí wèi fēicháng yǒu jīngyàn de ${py}.`, meaning: `Anh ấy là một ${sm} rất có kinh nghiệm.` },
      { hanzi: `我们都很尊敬这位${h}。`, pinyin: `Wǒmen dōu hěn zūnjìng zhè wèi ${py}.`, meaning: `Chúng tôi đều rất kính trọng vị ${sm} này.` },
    ],
    nl: [
      { hanzi: `明天上午我们一起去${h}吧。`, pinyin: `Míngtiān shàngwǔ wǒmen yìqǐ qù ${py} ba.`, meaning: `Sáng mai chúng ta cùng đi ${sm} nhé.` },
      { hanzi: `从这里到${h}大概需要二十分钟。`, pinyin: `Cóng zhèlǐ dào ${py} dàgài xūyào èrshí fēnzhōng.`, meaning: `Từ đây đến ${sm} mất khoảng hai mươi phút.` },
    ],
    nf: [
      { hanzi: `我特别喜欢吃${h}。`, pinyin: `Wǒ tèbié xǐhuan chī ${py}.`, meaning: `Tôi đặc biệt thích ăn/dùng ${sm}.` },
      { hanzi: `这家餐厅的${h}味道很不错。`, pinyin: `Zhè jiā cāntīng de ${py} wèidao hěn búcuò.`, meaning: `${sm.charAt(0).toUpperCase() + sm.slice(1)} của nhà hàng này hương vị rất ngon.` },
    ],
    nt: [
      { hanzi: `${h}我有很多重要的事情要做。`, pinyin: `${py.charAt(0).toUpperCase() + py.slice(1)} wǒ yǒu hěn duō zhòngyào de shìqing yào zuò.`, meaning: `${sm.charAt(0).toUpperCase() + sm.slice(1)} tôi có rất nhiều việc quan trọng cần làm.` },
      { hanzi: `我们约好${h}再见面。`, pinyin: `Wǒmen yuēhǎo ${py} zài jiànmiàn.`, meaning: `Chúng tôi hẹn ${sm} gặp lại.` },
    ],
    na: [
      { hanzi: `我们应该高度重视${h}。`, pinyin: `Wǒmen yīnggāi gāodù zhòngshì ${py}.`, meaning: `Chúng ta nên hết sức coi trọng ${sm}.` },
      { hanzi: `在学习汉语的过程中，${h}非常重要。`, pinyin: `Zài xuéxí Hànyǔ de guòchéng zhōng, ${py} fēicháng zhòngyào.`, meaning: `Trong quá trình học tiếng Trung, ${sm} vô cùng quan trọng.` },
    ],
    v: [
      { hanzi: `我们需要认真${h}这个问题。`, pinyin: `Wǒmen xūyào rènzhēn ${py} zhège wèntí.`, meaning: `Chúng ta cần nghiêm túc ${sm} vấn đề này.` },
      { hanzi: `老师教我们怎么正确地${h}。`, pinyin: `Lǎoshī jiāo wǒmen zěnme zhèngquè de ${py}.`, meaning: `Thầy giáo dạy chúng tôi cách ${sm} cho đúng.` },
      { hanzi: `大家正在努力${h}。`, pinyin: `Dàjiā zhèngzài nǔlì ${py}.`, meaning: `Mọi người đang nỗ lực ${sm}.` },
    ],
    vi: [
      { hanzi: `他决定从明天开始${h}。`, pinyin: `Tā juédìng cóng míngtiān kāishǐ ${py}.`, meaning: `Anh ấy quyết định bắt đầu ${sm} từ ngày mai.` },
      { hanzi: `请大家不要着急，慢慢${h}。`, pinyin: `Qǐng dàjiā búyào zháojí, mànman ${py}.`, meaning: `Xin mọi người đừng vội, hãy từ từ ${sm}.` },
    ],
    vp: [
      { hanzi: `我非常${h}中国文化。`, pinyin: `Wǒ fēicháng ${py} Zhōngguó wénhuà.`, meaning: `Tôi vô cùng ${sm} văn hóa Trung Quốc.` },
      { hanzi: `大家都很${h}这次机会。`, pinyin: `Dàjiā dōu hěn ${py} zhè cì jīhuì.`, meaning: `Mọi người đều rất ${sm} cơ hội lần này.` },
    ],
    a: [
      { hanzi: `今天的情况看起来非常${h}。`, pinyin: `Jīntiān de qíngkuàng kàn qǐlái fēicháng ${py}.`, meaning: `Tình hình hôm nay trông rất ${sm}.` },
      { hanzi: `我觉得这个办法很${h}。`, pinyin: `Wǒ juéde zhège bànfǎ hěn ${py}.`, meaning: `Tôi thấy cách này rất ${sm}.` },
      { hanzi: `这里的环境特别${h}。`, pinyin: `Zhèlǐ de huánjìng tèbié ${py}.`, meaning: `Môi trường ở đây đặc biệt ${sm}.` },
    ],
    adv: [
      { hanzi: `他${h}完成了今天的全部任务。`, pinyin: `Tā ${py} wánchéng le jīntiān de quánbù rènwu.`, meaning: `Anh ấy ${sm} hoàn thành toàn bộ nhiệm vụ hôm nay.` },
      { hanzi: `学习外语${h}需要每天坚持练习。`, pinyin: `Xuéxí wàiyǔ ${py} xūyào měitiān jiānchí liànxí.`, meaning: `Học ngoại ngữ ${sm} cần kiên trì luyện tập mỗi ngày.` },
    ],
    prep: [
      { hanzi: `我们${h}这件事进行了深入的讨论。`, pinyin: `Wǒmen ${py} zhè jiàn shì jìnxíng le shēnrù de tǎolùn.`, meaning: `Chúng tôi đã thảo luận sâu sắc (${sm}) về việc này.` },
    ],
    conj: [
      { hanzi: `${h}遇到困难，我们也要坚持下去。`, pinyin: `${py.charAt(0).toUpperCase() + py.slice(1)} yùdào kùnnan, wǒmen yě yào jiānchí xiàqù.`, meaning: `${sm.charAt(0).toUpperCase() + sm.slice(1)} gặp khó khăn, chúng ta cũng phải kiên trì.` },
    ],
    mw: [
      { hanzi: `请给我来一${h}，谢谢！`, pinyin: `Qǐng gěi wǒ lái yì ${py}, xièxie!`, meaning: `Xin cho tôi một (${sm}), cảm ơn!` },
    ],
    pron: [
      { hanzi: `${h}都明白这个道理。`, pinyin: `${py.charAt(0).toUpperCase() + py.slice(1)} dōu míngbai zhège dàolǐ.`, meaning: `${sm.charAt(0).toUpperCase() + sm.slice(1)} đều hiểu đạo lý này.` },
    ],
    num: [
      { hanzi: `这里一共有${h}个新单词。`, pinyin: `Zhèlǐ yígòng yǒu ${py} gè xīn dāncí.`, meaning: `Ở đây tổng cộng có ${sm} từ mới.` },
    ],
    part: [
      { hanzi: `这个句子里经常会用到“${h}”。`, pinyin: `Zhège jùzi lǐ jīngcháng huì yòngdào "${py}".`, meaning: `Trong câu này thường dùng trợ từ "${h}" (${sm}).` },
    ],
    int: [
      { hanzi: `${h}！真是太好了！`, pinyin: `${py.charAt(0).toUpperCase() + py.slice(1)}! Zhēn shì tài hǎo le!`, meaning: `${sm.charAt(0).toUpperCase() + sm.slice(1)}! Thật là tuyệt quá!` },
    ],
    idiom: [
      { hanzi: `他的表现真是${h}，令人钦佩。`, pinyin: `Tā de biǎoxiàn zhēn shì ${py}, lìng rén qīnpèi.`, meaning: `Biểu hiện của anh ấy thật sự "${sm}", khiến người ta khâm phục.` },
      { hanzi: `在工作和学习中，我们常用“${h}”来形容这种情况。`, pinyin: `Zài gōngzuò hé xuéxí zhōng, wǒmen cháng yòng "${py}" lái xíngróng zhè zhǒng qíngkuàng.`, meaning: `Trong công việc và học tập, ta thường dùng thành ngữ "${h}" (${sm}) để miêu tả tình huống này.` },
    ],
    expr: [
      { hanzi: `日常交流时，大家常说“${h}”。`, pinyin: `Rìcháng jiāoliú shí, dàjiā cháng shuō "${py}".`, meaning: `Khi giao tiếp hằng ngày, mọi người thường nói "${h}" (${sm}).` },
    ],
  };

  const pool = templates[code] || templates.n;
  return pool[idx % pool.length];
}

function normalizeHsk30Level(sec) {
  if (sec.book === 1) return 1;
  if (sec.book === 2) return 2;
  if (sec.book === 3) return 3;
  if (sec.book === 4) return 4;
  if (sec.book === 5) return sec.lesson <= 10 ? 5 : 6;
  // Book 6: phân bổ chuẩn HSK 6 và bậc Cao cấp HSK 7, 8, 9
  if (sec.lesson <= 3) return 6;
  if (sec.lesson <= 7) return 7;
  if (sec.lesson <= 11) return 8;
  return 9;
}

const allSections = [
  ...book1Sections,
  ...book2Sections,
  ...hsk2ExtraSections,
  ...book3Sections,
  ...hsk3ExtraSections,
  ...book4Sections,
  ...hsk4ExtraSections,
  ...hsk34TopupSections,
  ...book5Sections,
  ...book6Sections,
  ...supplementSections,
].map((sec) => ({
  ...sec,
  hsk: normalizeHsk30Level(sec),
}));

// Sắp xếp chuẩn tuần tự theo cấp HSK 3.0 (HSK 1 → HSK 9), sau đó theo Quyển & Bài
allSections.sort((a, b) => a.hsk - b.hsk || a.book - b.book || a.lesson - b.lesson);

const seen = new Set();
const result = [];
let globalIndex = 0;

for (const sec of allSections) {
  const lines = sec.rows
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  for (const line of lines) {
    const parts = line.split('|').map((p) => p.trim());
    if (parts.length < 5) continue;
    const [hanzi, pinyin, hanViet, posCode, meaning, exH, exP, exM] = parts;
    if (!hanzi || seen.has(hanzi)) continue;
    seen.add(hanzi);
    globalIndex += 1;

    const example =
      exH && exP && exM
        ? { hanzi: exH, pinyin: exP, meaning: exM }
        : buildExample(hanzi, pinyin, posCode, meaning, globalIndex);

    result.push({
      id: `v-b${sec.book}-l${sec.lesson}-${String(globalIndex).padStart(4, '0')}`,
      hanzi,
      pinyin,
      pinyinPlain: stripPinyin(pinyin),
      hanViet,
      pos: POS_LABELS[posCode] || 'Danh từ',
      book: sec.book,
      lesson: sec.lesson,
      hsk: sec.hsk,
      topic: sec.topic,
      meaning,
      example,
    });
  }
}

const outPath = path.resolve('public/data/vocab-hanyu30.json');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(result), 'utf8');

const countsByHsk = result.reduce((acc, w) => {
  acc[`HSK ${w.hsk}`] = (acc[`HSK ${w.hsk}`] || 0) + 1;
  return acc;
}, {});

console.log(`Built ${result.length} unique HSK 3.0 (1->9) vocabulary entries -> ${outPath}`);
console.log('Counts by HSK 3.0 level:', countsByHsk);
if (result.length < 2500) {
  console.warn(`WARNING: Expected >= 2500 words, got ${result.length}`);
}
