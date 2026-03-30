export function getDuckImage(state: {
  mood: string;
  isSleeping: boolean;
  hunger: number;
  intimacy: number;
  currentActivity?: 'breathing' | 'stretching' | 'minigame' | 'eating' | null;
}): string {
  if (state.isSleeping) return '/ducks/duck_sleeping_music.png';
  if (state.currentActivity === 'eating') return '/ducks/duck_eating.png';
  if (state.currentActivity === 'breathing') return '/ducks/duck_breathing.png';
  if (state.currentActivity === 'stretching') return '/ducks/duck_stretching.png';
  if (state.currentActivity === 'minigame') return '/ducks/duck_playing.png';
  if (state.hunger < 20) return '/ducks/duck_angry.png';
  if (state.intimacy > 80) return '/ducks/duck_hearts.png';
  if (state.mood === 'happy') return '/ducks/duck_happy.png';
  if (state.mood === 'sad') return '/ducks/duck_sad.png';
  if (state.mood === 'angry') return '/ducks/duck_angry.png';
  return '/ducks/duck_normal.png';
}
