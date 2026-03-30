export interface StretchStep {
  name: string;
  instruction: string;
  duration: number; // seconds
}

export interface StretchRoutine {
  name: string;
  steps: StretchStep[];
}

export const STRETCH_ROUTINES: StretchRoutine[] = [
  {
    name: '목 스트레칭',
    steps: [
      { name: '오른쪽 기울이기', instruction: '머리를 오른쪽으로 천천히 기울여주세요', duration: 10 },
      { name: '왼쪽 기울이기', instruction: '머리를 왼쪽으로 천천히 기울여주세요', duration: 10 },
      { name: '앞으로 숙이기', instruction: '턱을 가슴 쪽으로 천천히 당겨주세요', duration: 10 },
      { name: '뒤로 젖히기', instruction: '머리를 뒤로 천천히 젖혀주세요', duration: 10 },
      { name: '목 돌리기', instruction: '목을 천천히 한 바퀴 돌려주세요', duration: 15 },
    ],
  },
  {
    name: '어깨 스트레칭',
    steps: [
      { name: '어깨 올리기', instruction: '양 어깨를 귀 쪽으로 올렸다 내려주세요', duration: 10 },
      { name: '어깨 돌리기(앞)', instruction: '어깨를 앞으로 천천히 돌려주세요', duration: 15 },
      { name: '어깨 돌리기(뒤)', instruction: '어깨를 뒤로 천천히 돌려주세요', duration: 15 },
      { name: '팔 교차 스트레칭', instruction: '오른팔을 왼쪽으로 뻗어 당겨주세요', duration: 10 },
      { name: '반대쪽', instruction: '왼팔을 오른쪽으로 뻗어 당겨주세요', duration: 10 },
    ],
  },
  {
    name: '손목 스트레칭',
    steps: [
      { name: '손목 꺾기(위)', instruction: '손바닥이 앞을 보게 하고 손가락을 아래로 당겨주세요', duration: 10 },
      { name: '손목 꺾기(아래)', instruction: '손등이 앞을 보게 하고 손가락을 아래로 당겨주세요', duration: 10 },
      { name: '손목 돌리기', instruction: '양 손목을 천천히 돌려주세요', duration: 15 },
      { name: '주먹 쥐었다 펴기', instruction: '주먹을 꽉 쥐었다가 활짝 펴주세요 (5회)', duration: 10 },
      { name: '손가락 스트레칭', instruction: '손가락을 하나씩 뒤로 젖혀 스트레칭해주세요', duration: 15 },
    ],
  },
];
