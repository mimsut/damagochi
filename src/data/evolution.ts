export interface EvolutionInfo {
  stage: number;
  name: string;
  minLevel: number;
  size: number; // pixel size
  description: string;
}

export const EVOLUTIONS: EvolutionInfo[] = [
  { stage: 0, name: '알', minLevel: 0, size: 16, description: '무슨 알일까 꽥...?' },
  { stage: 1, name: '아기오리', minLevel: 1, size: 16, description: '삐약삐약! 태어났꽥꽥!' },
  { stage: 2, name: '꼬마오리', minLevel: 5, size: 24, description: '조금 자랐꽥꽥~!' },
  { stage: 3, name: '성인오리', minLevel: 15, size: 32, description: '다 컸꽥! 듬직해꽥!' },
  { stage: 4, name: '슈퍼오리', minLevel: 30, size: 32, description: '전설의 오리꽥꽥~! ✨' },
];

export function getEvolutionInfo(stage: number): EvolutionInfo {
  return EVOLUTIONS[stage] || EVOLUTIONS[0];
}
