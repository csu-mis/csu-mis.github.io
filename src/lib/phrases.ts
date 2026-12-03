/**
 * 中文標題沒有詞間空白，瀏覽器在任意兩字之間都可能換行，
 * 搭配 text-wrap: balance 時常把「系學會」這類詞切成兩半。
 * 這裡在建置期用 Intl.Segmenter 把標題切成詞組，呼叫端再把每組包成
 * 不可內部換行的 span，換行就只會落在詞與詞之間。
 */
const segmenter = new Intl.Segmenter('zh-Hant', { granularity: 'word' });

export function toPhrases(text: string): string[] {
  const phrases: string[] = [];
  for (const { segment, isWordLike } of segmenter.segment(text)) {
    // 空白與標點黏到前一組，避免行首出現標點或孤立空白
    if (!isWordLike && phrases.length > 0) {
      phrases[phrases.length - 1] += segment;
    } else {
      phrases.push(segment);
    }
  }
  return joinSingles(joinNumbers(phrases));
}

/** 斷詞切出的單字（中、的、才…）黏到前一組，避免「報名 / 中的活動」這種斷法 */
function joinSingles(phrases: string[]): string[] {
  const out: string[] = [];
  for (const phrase of phrases) {
    const prev = out.at(-1);
    // 只計算文字本身，「中…」「用：」這類帶標點的單字也算
    const letters = phrase.replace(/[^\p{L}\p{N}]/gu, '');
    if (prev !== undefined && letters.length === 1 && !/\s$/.test(prev)) {
      out[out.length - 1] = prev + phrase;
    } else {
      out.push(phrase);
    }
  }
  return out;
}

/** 數字與前後的單字（第、屆、月…）合為一組，例：「第 25 屆」不拆開 */
function joinNumbers(phrases: string[]): string[] {
  const out: string[] = [];
  for (let i = 0; i < phrases.length; i++) {
    let current = phrases[i];
    if (/^\d+$/.test(current.trim())) {
      const prev = out.at(-1);
      if (prev !== undefined && prev.trim().length === 1) current = out.pop() + current;
      const next = phrases[i + 1];
      if (next !== undefined && next.trim().length === 1) {
        current += next;
        i++;
      }
    }
    out.push(current);
  }
  return out;
}
