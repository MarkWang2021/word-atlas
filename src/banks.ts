/**
 * Word banks offered on the home page. Adding a bank (e.g. CET-6) is one
 * more entry here plus its index file under public/atlas/; media (img/thumb/
 * audio) and entry chunks are shared across banks.
 */
export interface WordBank {
  id: string;
  name: string;
  /** Atlas dataset id (index file "id"), used to map a loaded atlas to its bank. */
  datasetId: string;
  /** Short exam name, e.g. 雅思 / 四级 / 六级. */
  exam: string;
  /** Label for the second (exam-context) example sentence. */
  contextLabel: string;
  tagline: string;
  /** About-page phrase for where the word list comes from. */
  sourceNote: string;
  count: number;
  /** Index file under atlas/, rows may carry a 9th field: original order. */
  index: string;
  note: string;
}

export const WORD_BANKS: WordBank[] = [
  {
    id: "ielts",
    name: "雅思词库",
    datasetId: "word-atlas-open",
    exam: "雅思",
    contextLabel: "雅思语境",
    tagline: "一词一画，点亮雅思",
    sourceNote: "雅思阅读 8000 词",
    count: 7298,
    index: "index.json",
    note: "7,298 词 · 一词一画 · 英美发音",
  },
  {
    id: "cet4",
    name: "四级词库",
    datasetId: "word-atlas-cet4",
    exam: "四级",
    contextLabel: "四级语境",
    tagline: "一词一画，点亮四级",
    sourceNote: "四级词汇",
    count: 3849,
    index: "index-cet4.json",
    note: "3,849 词 · 一词一画 · 英美发音",
  },
  {
    id: "cet6",
    name: "六级词库",
    datasetId: "word-atlas-cet6",
    exam: "六级",
    contextLabel: "六级语境",
    tagline: "一词一画，点亮六级",
    sourceNote: "六级词汇",
    count: 5407,
    index: "index-cet6.json",
    note: "5,407 词 · 一词一画 · 英美发音",
  },
];

const BANK_KEY = "word-atlas:bank";

export function savedBank(): WordBank | null {
  try {
    const id = localStorage.getItem(BANK_KEY);
    return WORD_BANKS.find((b) => b.id === id) ?? null;
  } catch {
    return null;
  }
}

export function saveBank(bank: WordBank) {
  try {
    localStorage.setItem(BANK_KEY, bank.id);
  } catch {
    /* private mode etc. */
  }
}

/** Bank that a loaded atlas belongs to (falls back to the first bank). */
export function bankForDataset(datasetId: string): WordBank {
  return WORD_BANKS.find((b) => b.datasetId === datasetId) ?? WORD_BANKS[0];
}
