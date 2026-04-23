import { BPCategory, BPRecord } from "../types";

export function analyzeBP(systolic: number, diastolic: number): { category: BPCategory; severity: number } {
  if (systolic >= 180 || diastolic >= 120) {
    return { category: 'Hypertension Crisis', severity: 4 };
  }
  if (systolic >= 140 || diastolic >= 90) {
    return { category: 'Hypertension Stage 2', severity: 3 };
  }
  if ((systolic >= 130 && systolic <= 139) || (diastolic >= 80 && diastolic <= 89)) {
    return { category: 'Hypertension Stage 1', severity: 2 };
  }
  if (systolic >= 120 && systolic <= 129 && diastolic < 80) {
    return { category: 'Elevated', severity: 1 };
  }
  return { category: 'Normal', severity: 0 };
}

export function getCategoryColor(category: BPCategory): string {
  switch (category) {
    case 'Normal': return 'text-[#22c55e]';
    case 'Elevated': return 'text-[#f59e0b]';
    case 'Hypertension Stage 1': return 'text-[#ef4444]';
    case 'Hypertension Stage 2': return 'text-[#ef4444]';
    case 'Hypertension Crisis': return 'text-[#ef4444] font-black animate-pulse';
    default: return 'text-[#94a3b8]';
  }
}

export function getCategoryBg(category: BPCategory): string {
  switch (category) {
    case 'Normal': return 'bg-[#22c55e]/10 border-[#22c55e]/20';
    case 'Elevated': return 'bg-[#f59e0b]/10 border-[#f59e0b]/20';
    case 'Hypertension Stage 1': return 'bg-[#ef4444]/10 border-[#ef4444]/20';
    case 'Hypertension Stage 2': return 'bg-[#ef4444]/15 border-[#ef4444]/30';
    case 'Hypertension Crisis': return 'bg-[#ef4444]/20 border-[#ef4444]/40';
    default: return 'bg-[#94a3b8]/10 border-[#94a3b8]/20';
  }
}
