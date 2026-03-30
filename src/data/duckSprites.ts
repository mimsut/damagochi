// 실제 파일명 기준 매핑 (public/ducks/ 안의 한국어 파일명)
const D = (name: string) => encodeURI(`/ducks/${name}.png`);

export function getDuckImage(state: {
  mood: string;
  isSleeping: boolean;
  hunger: number;
  intimacy: number;
  currentActivity?: 'breathing' | 'stretching' | 'minigame' | 'eating' | null;
}): string {
  if (state.isSleeping)                          return D('잘 시간이야');
  if (state.currentActivity === 'eating')        return D('군침이 싹');
  if (state.currentActivity === 'breathing')     return D('에너지 끌어올리기');
  if (state.currentActivity === 'stretching')    return D('에너지 끌어올리기');
  if (state.currentActivity === 'minigame')      return D('응원');
  if (state.hunger < 20)                         return D('배고파');
  if (state.intimacy > 80)                       return D('사랑해');
  if (state.mood === 'angry')                    return D('화나서 돌 던지고 싶을 때');
  if (state.mood === 'sad')                      return D('슬퍼');
  if (state.mood === 'happy')                    return D('완전 좋아');
  return D('인사');
}

// 특정 상황별 추가 이미지들 (필요시 사용)
export const DUCK_EXTRAS = {
  thumbsUp:   D('따봉'),
  excited:    D('축하해'),
  fighting:   D('파이팅'),
  working:    D('업무중'),
  clover:     D('행운'),
  laughing:   D('웃김'),
  shocked:    D('헉!'),
  tired:      D('지침'),
  headache:   D('두통'),
  greeting:   D('인사2'),
  normal2:    D('그냥 그럼'),
  peeking:    D('기웃기웃'),
  petted:     D('쓰다듬어주기'),
};
