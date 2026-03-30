interface MessageSet {
  morning: string[];
  lunch: string[];
  afternoon: string[];
  evening: string[];
  hungry: string[];
  sad: string[];
  happy: string[];
  sleeping: string[];
  highIntimacy: string[];
}

const messages: MessageSet = {
  morning: [
    '좋은 아침이야 꽥! 오늘도 화이팅꽥!',
    '일어났어? 오늘 하루도 힘내자꽥~',
    '아침이야꽥! 스트레칭 한번 하고 시작하자꽥!',
    '굿모닝꽥~ 오늘도 멋진 하루가 될 거야꽥!',
    '꽥꽥! 아침밥은 먹었어꽥?',
  ],
  lunch: [
    '점심시간이야꽥! 맛있는거 먹자꽥~',
    '밥 먹을 시간이야꽥! 잘 챙겨먹자꽥!',
    '오전 수고했어꽥! 점심 맛있게 먹자꽥~',
    '배고파꽥... 같이 밥먹자꽥!',
    '점심 먹고 잠깐 산책은 어때꽥?',
  ],
  afternoon: [
    '오후도 힘내자꽥! 조금만 더 하면 돼꽥!',
    '졸려꽥? 심호흡 한번 하자꽥~',
    '오후 슬럼프야꽥? 스트레칭 추천이야꽥!',
    '꽥꽥~ 물 한잔 마시자꽥!',
    '잘하고 있어꽥! 조금만 더 파이팅꽥!',
  ],
  evening: [
    '퇴근시간이야꽥! 오늘도 수고했꽥!',
    '오늘 하루 정말 대단했어꽥!',
    '쉴 시간이야꽥~ 푹 쉬자꽥!',
    '저녁 맛있는거 먹자꽥꽥~',
    '오늘도 고생했어꽥! 내일도 같이 하자꽥~',
  ],
  hungry: [
    '배고파꽥... 밥 줘꽥...',
    '꼬르륵... 밥 주면 안 돼꽥...?',
    '배에서 소리나꽥... 😢',
    '밥... 밥이 필요해꽥...',
  ],
  sad: [
    '놀아주면 안 돼꽥...? 심심해꽥...',
    '외로워꽥... 같이 놀자꽥...',
    '슬퍼꽥... 관심 좀 줘꽥...',
  ],
  happy: [
    '꽥꽥! 기분 좋아꽥~!',
    '행복해 꽥꽥~! 🎵',
    '오늘 최고야꽥꽥~!',
    '꽥꽥꽥~! 신나꽥!',
  ],
  sleeping: [
    'Zzz... 꽥... Zzz...',
    '쿨쿨... 꽥꽥... 쿨쿨...',
    'Zzz... 맛있는 빵... 꽥...',
  ],
  highIntimacy: [
    '너랑 있으면 행복해꽥! 💛',
    '최고의 친구야꽥~! 🌟',
    '항상 고마워꽥! 사랑해꽥~! 💕',
    '같이 있어줘서 행복해꽥!',
  ],
};

export function getMessage(state: {
  mood: string;
  hunger: number;
  isSleeping: boolean;
  intimacy: number;
}): string {
  if (state.isSleeping) {
    return pick(messages.sleeping);
  }

  if (state.hunger < 20) {
    return pick(messages.hungry);
  }

  if (state.intimacy > 80 && Math.random() < 0.3) {
    return pick(messages.highIntimacy);
  }

  if (state.mood === 'sad' || state.mood === 'angry') {
    return pick(messages.sad);
  }

  if (state.mood === 'happy' && Math.random() < 0.4) {
    return pick(messages.happy);
  }

  const hour = new Date().getHours();
  if (hour >= 6 && hour < 11) return pick(messages.morning);
  if (hour >= 11 && hour < 14) return pick(messages.lunch);
  if (hour >= 14 && hour < 18) return pick(messages.afternoon);
  return pick(messages.evening);
}

function pick(arr: string[]): string {
  return arr[Math.floor(Math.random() * arr.length)];
}
