# 다마꽥치 UI/CSS 참고 문서

다른 다마고치 프로젝트에 이 디자인 시스템을 그대로 옮겨 붙이기 위한 완전한 참고 문서입니다.

---

## 목차

1. [디자인 토큰 (컬러 팔레트)](#1-디자인-토큰)
2. [폰트 설정](#2-폰트-설정)
3. [글로벌 CSS](#3-글로벌-css)
4. [HTML 엔트리포인트](#4-html-엔트리포인트)
5. [Widget (메인 컨테이너)](#5-widget-모듈-css)
6. [DuckCharacter (픽셀아트 캐릭터)](#6-duckcharacter-모듈-css)
7. [StatusBars (스탯바)](#7-statusbars-모듈-css)
8. [ActionButtons (액션 버튼)](#8-actionbuttons-모듈-css)
9. [MessageBubble (말풍선)](#9-messagebubble-모듈-css)
10. [Breathing (심호흡 오버레이)](#10-breathing-모듈-css)
11. [Stretching (스트레칭 오버레이)](#11-stretching-모듈-css)
12. [MiniGame (미니게임 오버레이)](#12-minigame-모듈-css)
13. [Donation (후원 오버레이)](#13-donation-모듈-css)
14. [픽셀아트 오리 스프라이트](#14-픽셀아트-오리-스프라이트)
15. [Widget JSX 구조 (드래그 · 최소화)](#15-widget-jsx-구조)

---

## 1. 디자인 토큰

```
배경(최외곽)    #1a1a2e   → body, 최소화 버튼 hover bg
배경(위젯)      #16162a   → widget 배경
배경(패널)      #1e1e32   → 오버레이 패널 배경
배경(섹션)      #2a2a3e   → 버튼, 말풍선, 입력 영역
배경(호버)      #3a3a4e   → 버튼 hover

테두리          #4a4a5e   → 기본 border
테두리(밝음)    #6a6a7e   → 위젯 상단 하이라이트 그림자

텍스트(기본)    #e0e0e0
텍스트(흐림)    #aaa
텍스트(더흐림)  #888
텍스트(최소)    #666

강조-골드       #fbbf24   → 타이틀, EAT 스탯, 게임
강조-퍼플       #c084fc   → 레벨, EXP바, 심호흡
강조-그린       #4ade80   → HP 스탯, 스트레칭
강조-블루       #60a5fa   → FUN 스탯
강조-핑크       #ff6b8a   → 친밀도, 후원

캐릭터-노랑     #FFD700   → 오리 몸체
캐릭터-주황1    #FF8C00   → 오리 부리
캐릭터-주황2    #FF6600   → 오리 발
캐릭터-눈       #111      → 깨어있는 눈
캐릭터-눈(수면) #666      → 감은 눈
```

---

## 2. 폰트 설정

픽셀아트 한글/영문 폰트 **DungGeunMo** 사용.

### index.html `<head>` 내부에 추가

```html
<style>
  @font-face {
    font-family: 'DungGeunMo';
    src: url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_six@1.2/DungGeunMo.woff') format('woff');
    font-weight: normal;
    font-style: normal;
  }
</style>
```

### CSS 적용

```css
body {
  font-family: 'DungGeunMo', monospace;
}

button {
  font-family: 'DungGeunMo', monospace;
}
```

---

## 3. 글로벌 CSS

`src/index.css`

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'DungGeunMo', monospace;
  background: #1a1a2e;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

#root {
  width: 100%;
  height: 100vh;
  position: relative;
}

button {
  font-family: 'DungGeunMo', monospace;
  cursor: pointer;
  image-rendering: pixelated;
}
```

---

## 4. HTML 엔트리포인트

`index.html`

```html
<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>DamaQuack - 다마꽥치</title>
    <style>
      @font-face {
        font-family: 'DungGeunMo';
        src: url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_six@1.2/DungGeunMo.woff') format('woff');
        font-weight: normal;
        font-style: normal;
      }
    </style>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

---

## 5. Widget 모듈 CSS

`src/components/Widget/Widget.module.css`

```css
.widget {
  width: 280px;
  min-height: 480px;
  background: #16162a;
  border: 3px solid #4a4a5e;
  display: flex;
  flex-direction: column;
  position: fixed;
  z-index: 9999;
  overflow: hidden;
  box-shadow:
    6px 6px 0 #0a0a1a,
    -1px -1px 0 #6a6a7e;
  user-select: none;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 10px;
  background: #2a2a4e;
  border-bottom: 2px solid #4a4a5e;
  cursor: grab;
}

.header:active {
  cursor: grabbing;
}

.dragging {
  cursor: grabbing;
}

.title {
  font-size: 13px;
  color: #fbbf24;
  letter-spacing: 1px;
  pointer-events: none;
}

.titleIcon {
  font-size: 10px;
}

.headerButtons {
  display: flex;
  gap: 4px;
}

.headerBtn {
  width: 20px;
  height: 20px;
  background: #1a1a2e;
  border: 2px solid #4a4a5e;
  color: #888;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  line-height: 1;
}

.headerBtn:hover {
  background: #3a3a4e;
  color: #e0e0e0;
}

.divider {
  height: 2px;
  background: #4a4a5e;
  margin: 0;
}

.footer {
  padding: 8px 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.levelInfo {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.levelText {
  font-size: 12px;
  color: #c084fc;
}

.starsText {
  font-size: 11px;
  color: #fbbf24;
  letter-spacing: 1px;
}

.expBarContainer {
  width: 100%;
  height: 6px;
  background: #2a2a3e;
  border: 1px solid #3a3a4e;
}

.expBar {
  height: 100%;
  background: #c084fc;
  transition: width 0.3s steps(5);
}

.intimacyText {
  font-size: 10px;
  color: #ff6b8a;
  text-align: right;
}

/* 최소화 버튼 */
.minimizedBtn {
  position: fixed;
  z-index: 9999;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  background: #16162a;
  border: 3px solid #4a4a5e;
  color: #fbbf24;
  font-size: 13px;
  box-shadow: 4px 4px 0 #0a0a1a;
  cursor: pointer;
}

.minimizedBtn:hover {
  background: #2a2a4e;
}

.miniIcon {
  font-size: 16px;
}

.miniLabel {
  letter-spacing: 1px;
}
```

---

## 6. DuckCharacter 모듈 CSS

`src/components/DuckCharacter/DuckCharacter.module.css`

```css
.container {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 160px;
  width: 100%;
}

.duck {
  image-rendering: pixelated;
  position: relative;
  z-index: 2;
}

.shadow {
  position: absolute;
  bottom: 10px;
  width: 60px;
  height: 8px;
  border-radius: 50%;
  z-index: 1;
}

.sleepBubble {
  position: absolute;
  top: 10px;
  right: 30px;
  z-index: 3;
}

.zzz, .zzz2, .zzz3 {
  position: absolute;
  color: #aaa;
  font-size: 16px;
  animation: float 2s ease-in-out infinite;
}

.zzz {
  font-size: 20px;
  right: 0;
  top: 0;
  animation-delay: 0s;
}

.zzz2 {
  font-size: 16px;
  right: -10px;
  top: -15px;
  animation-delay: 0.5s;
}

.zzz3 {
  font-size: 12px;
  right: -15px;
  top: -25px;
  animation-delay: 1s;
}

@keyframes float {
  0%, 100% { opacity: 0; transform: translateY(0); }
  50% { opacity: 1; transform: translateY(-10px); }
}

.sparkles {
  position: absolute;
  top: 15px;
  right: 25px;
  z-index: 3;
}

.sparkle, .sparkle2 {
  position: absolute;
  color: #FFD700;
  font-size: 14px;
  animation: twinkle 1s ease-in-out infinite;
}

.sparkle {
  top: 0;
  right: 0;
}

.sparkle2 {
  top: -12px;
  right: 12px;
  animation-delay: 0.5s;
  font-size: 10px;
}

@keyframes twinkle {
  0%, 100% { opacity: 0.3; transform: scale(0.8); }
  50% { opacity: 1; transform: scale(1.2); }
}
```

---

## 7. StatusBars 모듈 CSS

`src/components/StatusBars/StatusBars.module.css`

```css
.container {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 12px;
}

.barRow {
  display: flex;
  align-items: center;
  gap: 6px;
}

.icon {
  font-size: 12px;
  width: 14px;
  text-align: center;
}

.label {
  font-size: 11px;
  color: #aaa;
  width: 28px;
  text-align: right;
}

.barContainer {
  display: flex;
  gap: 2px;
  flex: 1;
}

.block {
  width: 100%;
  height: 12px;
  border: 1px solid;
  transition: background 0.3s steps(1);
}

.value {
  font-size: 11px;
  color: #888;
  width: 32px;
  text-align: right;
}
```

### StatusBars 색상 사용법

```tsx
// HP  → 색상 #4ade80 (그린)
// FUN → 색상 #60a5fa (블루)
// EAT → 색상 #fbbf24 (골드)

// block 채워진 칸:  background: color,  borderColor: color
// block 빈 칸:      background: 'transparent',  borderColor: '#3a3a4e'
```

---

## 8. ActionButtons 모듈 CSS

`src/components/ActionButtons/ActionButtons.module.css`

```css
.container {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 12px;
}

.row {
  display: flex;
  gap: 6px;
}

.button {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 6px 4px;
  background: #2a2a3e;
  border: 2px solid #4a4a5e;
  color: #e0e0e0;
  font-size: 11px;
  position: relative;
  top: 0;
  transition: none;
}

.button:hover {
  background: #3a3a4e;
  border-color: #6a6a7e;
}

.button:active,
.pressed {
  top: 2px;
  background: #1a1a2e;
  border-color: #3a3a4e;
}

.disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.disabled:hover {
  background: #2a2a3e;
  border-color: #4a4a5e;
}

.icon {
  font-size: 16px;
  line-height: 1;
}

.label {
  font-size: 10px;
  letter-spacing: 1px;
}
```

---

## 9. MessageBubble 모듈 CSS

`src/components/MessageBubble/MessageBubble.module.css`

```css
.bubble {
  position: relative;
  background: #2a2a3e;
  border: 2px solid #4a4a5e;
  padding: 8px 12px;
  margin: 0 12px;
  min-height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.3s steps(3);
}

.visible {
  opacity: 1;
}

.hidden {
  opacity: 0;
}

.text {
  font-size: 13px;
  color: #e0e0e0;
  text-align: center;
  line-height: 1.4;
}

/* 말풍선 꼬리 (아래쪽 삼각형) */
.tail {
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  border-top: 8px solid #4a4a5e;
}

.tail::after {
  content: '';
  position: absolute;
  top: -10px;
  left: -4px;
  width: 0;
  height: 0;
  border-left: 4px solid transparent;
  border-right: 4px solid transparent;
  border-top: 6px solid #2a2a3e;
}
```

---

## 10. Breathing 모듈 CSS

`src/components/Breathing/Breathing.module.css`

헤더 색상: **`#c084fc`** (퍼플)

```css
.overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.panel {
  background: #1e1e32;
  border: 2px solid #4a4a5e;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  border-bottom: 2px solid #4a4a5e;
  font-size: 13px;
  color: #c084fc;
}

.closeBtn {
  background: #2a2a3e;
  border: 2px solid #4a4a5e;
  color: #e0e0e0;
  width: 24px;
  height: 24px;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.closeBtn:hover {
  background: #ff6b6b;
}

.courseSelect {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.desc {
  color: #e0e0e0;
  font-size: 16px;
}

.subdesc {
  color: #888;
  font-size: 12px;
}

.courseButtons {
  display: flex;
  gap: 8px;
}

.courseBtn {
  padding: 10px 20px;
  background: #2a2a3e;
  border: 2px solid #4a4a5e;
  color: #e0e0e0;
  font-size: 14px;
}

.courseBtn:hover {
  background: #3a3a4e;
  border-color: #c084fc;
  color: #c084fc;
}

.breathing {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.circle {
  width: 80px;
  height: 80px;
  border: 3px solid #4a4a5e;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.duckIcon {
  font-size: 32px;
}

.info {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.phaseText {
  font-size: 14px;
}

.timer {
  font-size: 36px;
  color: #e0e0e0;
}

.cycleInfo {
  font-size: 12px;
  color: #888;
}

.doneBtn {
  padding: 10px 24px;
  background: #2a2a3e;
  border: 2px solid #c084fc;
  color: #c084fc;
  font-size: 14px;
  margin-top: 8px;
}

.doneBtn:hover {
  background: #c084fc;
  color: #1e1e32;
}
```

---

## 11. Stretching 모듈 CSS

`src/components/Stretching/Stretching.module.css`

헤더 색상: **`#4ade80`** (그린)

```css
.overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.panel {
  background: #1e1e32;
  border: 2px solid #4a4a5e;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  border-bottom: 2px solid #4a4a5e;
  font-size: 13px;
  color: #4ade80;
}

.closeBtn {
  background: #2a2a3e;
  border: 2px solid #4a4a5e;
  color: #e0e0e0;
  width: 24px;
  height: 24px;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.closeBtn:hover {
  background: #ff6b6b;
}

.selectArea {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.title {
  color: #e0e0e0;
  font-size: 14px;
}

.routineList {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 80%;
}

.routineBtn {
  padding: 12px;
  background: #2a2a3e;
  border: 2px solid #4a4a5e;
  color: #e0e0e0;
  font-size: 14px;
  text-align: center;
}

.routineBtn:hover {
  background: #3a3a4e;
  border-color: #4ade80;
  color: #4ade80;
}

.activeArea {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 16px;
}

.routineName {
  font-size: 14px;
  color: #4ade80;
}

.stepProgress {
  font-size: 12px;
  color: #888;
}

.stepCard {
  background: #2a2a3e;
  border: 2px solid #4a4a5e;
  padding: 16px;
  width: 100%;
  text-align: center;
}

.stepName {
  font-size: 16px;
  color: #fbbf24;
  margin-bottom: 8px;
}

.instruction {
  font-size: 12px;
  color: #ccc;
  line-height: 1.5;
}

.timerDisplay {
  font-size: 48px;
  color: #e0e0e0;
}

.progressBar {
  display: flex;
  gap: 4px;
  width: 100%;
}

.progressBlock {
  flex: 1;
  height: 8px;
  border: 1px solid #3a3a4e;
  transition: background 0.3s steps(1);
}

.doneArea {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.doneIcon {
  font-size: 48px;
  color: #4ade80;
}

.doneText {
  font-size: 18px;
  color: #4ade80;
}

.doneSubtext {
  font-size: 13px;
  color: #888;
}

.doneBtn {
  padding: 10px 24px;
  background: #2a2a3e;
  border: 2px solid #4ade80;
  color: #4ade80;
  font-size: 14px;
  margin-top: 8px;
}

.doneBtn:hover {
  background: #4ade80;
  color: #1e1e32;
}
```

---

## 12. MiniGame 모듈 CSS

`src/components/MiniGame/MiniGame.module.css`

헤더 색상: **`#fbbf24`** (골드)

```css
.overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.panel {
  background: #1e1e32;
  border: 2px solid #4a4a5e;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  border-bottom: 2px solid #4a4a5e;
  font-size: 13px;
  color: #fbbf24;
}

.closeBtn {
  background: #2a2a3e;
  border: 2px solid #4a4a5e;
  color: #e0e0e0;
  width: 24px;
  height: 24px;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.closeBtn:hover {
  background: #ff6b6b;
}

.readyArea {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.readyIcon {
  font-size: 48px;
  color: #fbbf24;
  animation: bounce 0.6s ease-in-out infinite alternate;
}

@keyframes bounce {
  from { transform: translateY(0); }
  to { transform: translateY(-8px); }
}

.readyTitle {
  font-size: 20px;
  color: #e0e0e0;
}

.readyDesc {
  font-size: 12px;
  color: #888;
}

.startBtn {
  padding: 12px 32px;
  background: #2a2a3e;
  border: 2px solid #fbbf24;
  color: #fbbf24;
  font-size: 16px;
  margin-top: 8px;
}

.startBtn:hover {
  background: #fbbf24;
  color: #1e1e32;
}

.gameArea {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.gameHud {
  display: flex;
  justify-content: space-between;
  padding: 8px 12px;
  font-size: 14px;
  color: #fbbf24;
  border-bottom: 1px solid #3a3a4e;
}

.field {
  flex: 1;
  position: relative;
  overflow: hidden;
}

.bread {
  position: absolute;
  width: 32px;
  height: 32px;
  background: none;
  border: none;
  font-size: 24px;
  color: #fbbf24;
  cursor: pointer;
  animation: pop 0.2s steps(2);
  transition: transform 0.1s steps(1);
}

.bread:hover {
  transform: scale(1.3);
}

.bread:active {
  transform: scale(0.8);
}

@keyframes pop {
  from { transform: scale(0); }
  to { transform: scale(1); }
}

.doneArea {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.doneIcon {
  font-size: 36px;
  color: #fbbf24;
}

.doneTitle {
  font-size: 20px;
  color: #e0e0e0;
}

.scoreDisplay {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.scoreLabel {
  font-size: 12px;
  color: #888;
}

.scoreValue {
  font-size: 48px;
  color: #fbbf24;
}

.scoreComment {
  font-size: 13px;
  color: #ccc;
}

.doneBtn {
  padding: 10px 24px;
  background: #2a2a3e;
  border: 2px solid #fbbf24;
  color: #fbbf24;
  font-size: 14px;
  margin-top: 8px;
}

.doneBtn:hover {
  background: #fbbf24;
  color: #1e1e32;
}
```

---

## 13. Donation 모듈 CSS

`src/components/Donation/Donation.module.css`

헤더 색상: **`#ff6b8a`** (핑크)

```css
.overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.panel {
  background: #1e1e32;
  border: 2px solid #4a4a5e;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  border-bottom: 2px solid #4a4a5e;
  font-size: 13px;
  color: #ff6b8a;
}

.closeBtn {
  background: #2a2a3e;
  border: 2px solid #4a4a5e;
  color: #e0e0e0;
  width: 24px;
  height: 24px;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.closeBtn:hover {
  background: #ff6b6b;
}

.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 14px;
  gap: 10px;
}

.desc {
  font-size: 15px;
  color: #e0e0e0;
  text-align: center;
}

.subdesc {
  font-size: 11px;
  color: #888;
  text-align: center;
  margin-bottom: 4px;
}

.section {
  width: 100%;
}

.sectionLabel {
  font-size: 11px;
  color: #888;
  margin-bottom: 6px;
}

.amountButtons {
  display: flex;
  gap: 6px;
}

.amountBtn {
  flex: 1;
  padding: 8px 4px;
  background: #2a2a3e;
  border: 2px solid #4a4a5e;
  color: #e0e0e0;
  font-size: 12px;
}

.amountBtn:hover {
  background: #3a3a4e;
  border-color: #fbbf24;
}

.amountSelected {
  background: #3a3a4e;
  border-color: #fbbf24;
  color: #fbbf24;
}

.paymentButtons {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.payBtn {
  width: 100%;
  padding: 10px;
  background: #2a2a3e;
  border: 2px solid #4a4a5e;
  color: #e0e0e0;
  font-size: 13px;
  text-align: center;
}

.payBtn:hover {
  background: #3a3a4e;
  border-color: #ff6b8a;
  color: #ff6b8a;
}

.completeBtn {
  width: 100%;
  padding: 10px;
  background: #2a2a3e;
  border: 2px solid #ff6b8a;
  color: #ff6b8a;
  font-size: 14px;
  margin-top: 4px;
}

.completeBtn:hover {
  background: #ff6b8a;
  color: #1e1e32;
}

.note {
  font-size: 10px;
  color: #666;
  text-align: center;
}

/* 감사 화면 */
.thankyou {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.heartIcon {
  font-size: 48px;
  color: #ff6b8a;
  animation: pulse 1s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}

.thankTitle {
  font-size: 18px;
  color: #ff6b8a;
}

.thankDesc {
  font-size: 12px;
  color: #ccc;
  text-align: center;
  line-height: 1.5;
}

.reward {
  font-size: 14px;
  color: #fbbf24;
  background: #2a2a3e;
  border: 2px solid #fbbf24;
  padding: 4px 12px;
}

.doneBtn {
  padding: 10px 24px;
  background: #2a2a3e;
  border: 2px solid #ff6b8a;
  color: #ff6b8a;
  font-size: 14px;
  margin-top: 4px;
}

.doneBtn:hover {
  background: #ff6b8a;
  color: #1e1e32;
}
```

---

## 14. 픽셀아트 오리 스프라이트

### 렌더링 원리

**4px × 4px div** 하나에 `box-shadow`로 픽셀을 찍는 방식.
`box-shadow: Xpx Ypx 0 COLOR` 형태로 각 픽셀 좌표를 나열한다.

```tsx
<div
  style={{
    width: '4px',
    height: '4px',
    boxShadow: currentShadow,           // 픽셀 좌표 문자열
    transform: `scale(${scale}) translateY(${bounceY}px)`,
    transition: 'transform 0.3s steps(1)',
    imageRendering: 'pixelated',
  }}
/>
```

### scale 계산 (진화 단계별)

```ts
const scale = [2, 3, 4, 5, 5][evolutionStage] || 3;
// evolutionStage: 0=알(2x), 1=아기오리(3x), 2=꼬마오리(4x), 3~4=성인/슈퍼(5x)
```

### 아기 오리 스프라이트 좌표

**idle frame 1 (기본 서있는 자세)**

```ts
`
  6px 0 #FFD700, 10px 0 #FFD700,
  2px 4px #FFD700, 6px 4px #FFD700, 10px 4px #FFD700, 14px 4px #FFD700,
  2px 8px #FFD700, 6px 8px #111, 10px 8px #FFD700, 14px 8px #FFD700,
  0px 12px #FFD700, 2px 12px #FFD700, 6px 12px #FFD700, 10px 12px #FFD700, 14px 12px #FFD700, 18px 12px #FFD700,
  0px 16px #FFD700, 2px 16px #FFD700, 6px 16px #FFD700, 10px 16px #FFD700, 14px 16px #FFD700, 18px 16px #FFD700,
  2px 20px #FFD700, 6px 20px #FFD700, 10px 20px #FFD700, 14px 20px #FFD700,
  2px 24px #FF8C00, 6px 24px #FF8C00, 10px 24px #FF8C00, 14px 24px #FF8C00,
  2px 28px #FFD700, 6px 28px #FFD700, 14px 28px #FFD700, 18px 28px #FFD700,
  0px 32px #FF6600, 6px 32px #FF6600, 14px 32px #FF6600, 20px 32px #FF6600
`
```

**idle frame 2 (살짝 올라간 자세 — 발이 모임)**

```ts
`
  6px 0 #FFD700, 10px 0 #FFD700,
  2px 4px #FFD700, 6px 4px #FFD700, 10px 4px #FFD700, 14px 4px #FFD700,
  2px 8px #FFD700, 6px 8px #111, 10px 8px #FFD700, 14px 8px #FFD700,
  0px 12px #FFD700, 2px 12px #FFD700, 6px 12px #FFD700, 10px 12px #FFD700, 14px 12px #FFD700, 18px 12px #FFD700,
  0px 16px #FFD700, 2px 16px #FFD700, 6px 16px #FFD700, 10px 16px #FFD700, 14px 16px #FFD700, 18px 16px #FFD700,
  2px 20px #FFD700, 6px 20px #FFD700, 10px 20px #FFD700, 14px 20px #FFD700,
  2px 24px #FF8C00, 6px 24px #FF8C00, 10px 24px #FF8C00, 14px 24px #FF8C00,
  6px 28px #FFD700, 10px 28px #FFD700,
  4px 32px #FF6600, 12px 32px #FF6600
`
```

**sleep (눈 감은 수면 자세)**

```ts
`
  6px 4px #FFD700, 10px 4px #FFD700,
  2px 8px #FFD700, 6px 8px #FFD700, 10px 8px #FFD700, 14px 8px #FFD700,
  2px 12px #FFD700, 6px 12px #666, 10px 12px #FFD700, 14px 12px #FFD700,
  0px 16px #FFD700, 2px 16px #FFD700, 6px 16px #FFD700, 10px 16px #FFD700, 14px 16px #FFD700, 18px 16px #FFD700,
  0px 20px #FFD700, 2px 20px #FFD700, 6px 20px #FFD700, 10px 20px #FFD700, 14px 20px #FFD700, 18px 20px #FFD700,
  2px 24px #FFD700, 6px 24px #FFD700, 10px 24px #FFD700, 14px 24px #FFD700,
  2px 28px #FF8C00, 6px 28px #FF8C00, 10px 28px #FF8C00, 14px 28px #FF8C00,
  4px 32px #FF6600, 12px 32px #FF6600
`
```

### 색상 코드

| 부위 | 색상 |
|------|------|
| 몸체 | `#FFD700` (골드) |
| 눈 (깨어있음) | `#111` (거의 검정) |
| 눈 (수면) | `#666` (회색) |
| 부리 | `#FF8C00` (주황) |
| 발 | `#FF6600` (진한 주황) |

---

## 15. Widget JSX 구조

`src/components/Widget/Widget.tsx` — 드래그 & 최소화 핵심 로직

```tsx
import { useState, useEffect, useCallback, useRef } from 'react';

type Screen = 'main' | 'breathing' | 'stretching' | 'minigame' | 'donation';

export default function Widget() {
  const [screen, setScreen] = useState<Screen>('main');
  const [minimized, setMinimized] = useState(false);

  // right/bottom 기준 좌표
  const [position, setPosition] = useState({ x: 20, y: 20 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ mouseX: 0, mouseY: 0, posX: 0, posY: 0 });
  const widgetRef = useRef<HTMLDivElement>(null);

  // 드래그 시작 (마우스)
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setIsDragging(true);
    dragStart.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      posX: position.x,
      posY: position.y,
    };
    e.preventDefault();
  }, [position]);

  // 드래그 시작 (터치)
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if ((e.target as HTMLElement).closest('button')) return;
    const touch = e.touches[0];
    setIsDragging(true);
    dragStart.current = {
      mouseX: touch.clientX,
      mouseY: touch.clientY,
      posX: position.x,
      posY: position.y,
    };
  }, [position]);

  // 드래그 이동 + 종료
  useEffect(() => {
    if (!isDragging) return;

    const handleMove = (clientX: number, clientY: number) => {
      const deltaX = dragStart.current.mouseX - clientX;
      const deltaY = dragStart.current.mouseY - clientY;
      const widget = widgetRef.current;
      const maxX = window.innerWidth - (widget?.offsetWidth || 280) - 4;
      const maxY = window.innerHeight - (widget?.offsetHeight || 480) - 4;
      setPosition({
        x: Math.max(0, Math.min(maxX, dragStart.current.posX + deltaX)),
        y: Math.max(0, Math.min(maxY, dragStart.current.posY + deltaY)),
      });
    };

    const onMouseMove = (e: MouseEvent) => handleMove(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientX, e.touches[0].clientY);
    const onEnd = () => setIsDragging(false);

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onEnd);
    document.addEventListener('touchmove', onTouchMove);
    document.addEventListener('touchend', onEnd);
    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onEnd);
      document.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('touchend', onEnd);
    };
  }, [isDragging]);

  // 최소화 상태
  if (minimized) {
    return (
      <button
        style={{ position: 'fixed', right: position.x, bottom: position.y, zIndex: 9999 }}
        onClick={() => setMinimized(false)}
      >
        🐤 다마꽥치
      </button>
    );
  }

  return (
    <div
      ref={widgetRef}
      style={{ position: 'fixed', right: position.x, bottom: position.y, zIndex: 9999 }}
    >
      {/* 헤더 — 드래그 핸들 */}
      <div onMouseDown={handleMouseDown} onTouchStart={handleTouchStart}>
        <span>◆ DamaQuack</span>
        <button onClick={() => setMinimized(true)}>-</button>
      </div>

      {/* 메인 화면 */}
      {screen === 'main' && (
        <>
          {/* MessageBubble, DuckCharacter, StatusBars, ActionButtons, Footer */}
        </>
      )}

      {/* 서브 화면 — overlay 방식으로 위젯 위에 렌더 */}
      {screen === 'breathing'  && <Breathing  onClose={() => setScreen('main')} />}
      {screen === 'stretching' && <Stretching onClose={() => setScreen('main')} />}
      {screen === 'minigame'   && <MiniGame   onClose={() => setScreen('main')} />}
      {screen === 'donation'   && <Donation   onClose={() => setScreen('main')} />}
    </div>
  );
}
```

### 오버레이 화면 패턴

모든 서브 화면(Breathing, Stretching, MiniGame, Donation)은 동일한 구조:

```tsx
// position: absolute; inset: 0 → 위젯을 완전히 덮는 오버레이
<div className={styles.overlay}>
  <div className={styles.panel}>
    <div className={styles.header}>
      <span>화면 이름</span>
      <button className={styles.closeBtn} onClick={onClose}>×</button>
    </div>
    {/* 화면 내용 */}
  </div>
</div>
```

---

*이 문서는 `/Users/user/Downloads/damagochi` 기준으로 자동 생성되었습니다.*
