export interface BPRecord {
  id: string;
  timestamp: number;
  systolic: number;
  diastolic: number;
  heartRate?: number;
  age?: number;
  weight?: number;
  symptoms?: string[];
  type: 'automatic' | 'manual';
  category: BPCategory;
  severity: number; // 0 to 4
}

export type BPCategory = 'Normal' | 'Elevated' | 'Hypertension Stage 1' | 'Hypertension Stage 2' | 'Hypertension Crisis';

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
