export type MeaningType = 'gercek' | 'mecaz' | 'terim';

export interface Team {
  id: string;
  name: string;
  color: string; // Tailwind color class or hex
  bgGradient: string;
  textColor: string;
  borderColor: string;
  score: number;
  avatar: string; // Emoji or icon name
}

export interface QuestionFeedback {
  isCorrect: boolean;
  selectedOption: string;
  correctOption: string;
  explanation: string;
  teamId: string;
  pointsAwarded: number;
}

// Page 1: Hızlı Teşhis
export interface QuickQuestion {
  id: number;
  sentence: string;
  highlightedWord: string;
  correctMeaning: MeaningType;
  explanation: string;
  points: number;
  tip?: string;
}

// Page 2: Anlam Dedektifi (Aynı kelime, farklı anlamlar)
export interface DetectiveWordGroup {
  id: number;
  word: string;
  sentences: {
    text: string;
    meaning: MeaningType;
    explanation: string;
  }[];
}

// Page 3: Terim Avcısı (Ders / Alan Eşleme)
export interface TermItem {
  id: number;
  term: string;
  field: 'Matematik' | 'Fen Bilimleri' | 'Türkçe' | 'Müzik' | 'Tiyatro' | 'Spor' | 'Coğrafya';
  sentence: string;
  explanation: string;
}

// Page 4: Çarkıfelek & Zamanlı Mücadele
export interface WheelChallengeItem {
  id: number;
  word: string;
  sentence: string;
  options: { label: string; value: MeaningType }[];
  correctMeaning: MeaningType;
  explanation: string;
  bonusPoints: number;
}

// Page 5: Hangisi Farklı? (Odd one out)
export interface OddOneOutQuestion {
  id: number;
  title: string;
  options: {
    id: string;
    text: string;
    word: string;
    meaning: MeaningType;
  }[];
  correctOptionId: string;
  explanation: string;
  points: number;
}

// Page 6: Kelime Sepeti (Sınıflandırma)
export interface SortableWordItem {
  id: number;
  text: string;
  sentence: string;
  correctCategory: MeaningType;
  explanation: string;
}

// Page 7: Cümle Tamamlama
export interface SentenceFillQuestion {
  id: number;
  prefix: string;
  suffix: string;
  targetMeaning: MeaningType;
  meaningLabel: string;
  choices: {
    word: string;
    isCorrect: boolean;
    resultingMeaning: MeaningType;
    feedback: string;
  }[];
  explanation: string;
  points: number;
}

// Page 8: Doğru mu Yanlış mı?
export interface TrueFalseCard {
  id: number;
  statement: string;
  exampleSentence: string;
  claimedType: MeaningType;
  claimedTypeLabel: string;
  actualType: MeaningType;
  isClaimCorrect: boolean;
  explanation: string;
  points: number;
}

// Page 9: 2X Şampiyonluk Düellosu
export interface DuelQuestion {
  id: number;
  questionText: string;
  contextText?: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
  }[];
  correctMeaning: MeaningType;
  explanation: string;
  points: number;
  is2XBonus: boolean;
}

// Page 10: Büyük Final Gizemli Kartlar
export interface FinalMysteryCard {
  id: number;
  title: string;
  clue: string;
  sentence: string;
  word: string;
  meaning: MeaningType;
  points: number;
  explanation: string;
}
