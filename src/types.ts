export interface Invention {
  id: string;
  title: string;
  desc: string;
  year: string;
}

export interface TimelineEvent {
  year: string;
  event: string;
}

export interface Scientist {
  id: string;
  name: string;
  titleName: string; // Full title / honorific
  birthDeath: string;
  birthPlace: string;
  yearsRange: { start: number; end: number }; // For visual calculations or chronological sorting
  era: string; // "Qadimgi Dunyo", "O'rta Asrlar (Sharq Uyg'onish)", "Ilmiy Inqilob", "Yangi Davr", "Zamonaviy Davr"
  category: "tabiiy-fanlar" | "aniq-fanlar" | "ijtimoiy-gumanitar" | "sharq-uygonish";
  categoryLabel: string;
  shortDesc: string;
  avatarIcon: string; // e.g. "book-open", "dna", "atom", "orbit", "shapes", "activity"
  iconColor: string; // HEX or CSS variable color
  quote: string;
  biography: string[];
  inventions: Invention[];
  timeline: TimelineEvent[];
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}
