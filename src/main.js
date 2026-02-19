const ANIMATION_DURATION_MS = 2500;

const animations = [
  runConfetti,
  runPartyPopper,
  runGlowingBurst,
];

let currentAnimationAbort = null;

function $(sel, root = document) {
  return root.querySelector(sel);
}

function init() {
  const input = $('#name-input');
  const btn = $('#greet-btn');
  const output = $('#greeting-output');

  btn.addEventListener('click', () => {
    const name = (input.value || '').trim();
    const displayName = name || 'Guest';
    output.textContent = `Hello ${displayName}`;

    if (currentAnimationAbort) {
      currentAnimationAbort.abort();
    }
    const controller = new AbortController();
    currentAnimationAbort = controller;

    const idx = Math.floor(Math.random() * animations.length);
    animations[idx](controller.signal);
  });
}

function clearAnimationContainer() {
  const container = $('#animation-container');
  if (container) container.innerHTML = '';
}

function runConfetti(signal) {
  clearAnimationContainer();
  const container = $('#animation-container');
  if (!container || signal.aborted) return;

  const colors = ['#7c3aed', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#ef4444'];
  const count = 80;

  for (let i = 0; i < count && !signal.aborted; i++) {
    const el = document.createElement('div');
    el.className = 'particle';
    el.style.cssText = `
      left: ${Math.random() * 100}%;
      top: -10px;
      width: ${8 + Math.random() * 8}px;
      height: ${6 + Math.random() * 6}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      border-radius: 2px;
      animation: confetti-fall ${1.5 + Math.random()}s linear forwards;
      animation-delay: ${Math.random() * 0.3}s;
      transform: rotate(${Math.random() * 360}deg);
    `;
    container.appendChild(el);
  }

  setTimeout(() => {
    if (!signal.aborted) clearAnimationContainer();
  }, ANIMATION_DURATION_MS);
}

function runPartyPopper(signal) {
  clearAnimationContainer();
  const container = $('#animation-container');
  if (!container || signal.aborted) return;

  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  const colors = ['#fbbf24', '#f59e0b', '#f97316', '#ef4444', '#ec4899', '#8b5cf6'];
  const streamCount = 12;
  const particlesPerStream = 15;

  for (let s = 0; s < streamCount && !signal.aborted; s++) {
    const angle = (s / streamCount) * Math.PI * 2 + Math.random() * 0.2;
    const vx = Math.cos(angle) * (3 + Math.random() * 4);
    const vy = Math.sin(angle) * (3 + Math.random() * 4);

    for (let p = 0; p < particlesPerStream; p++) {
      const el = document.createElement('div');
      const color = colors[Math.floor(Math.random() * colors.length)];
      const size = 6 + Math.random() * 8;
      const delay = p * 30 + Math.random() * 50;

      el.className = 'particle';
      el.style.cssText = `
        left: ${centerX}px;
        top: ${centerY}px;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: 50%;
        --vx: ${vx};
        --vy: ${vy};
        animation: party-pop 1.8s ease-out forwards;
        animation-delay: ${delay}ms;
      `;
      container.appendChild(el);
    }
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes party-pop {
      0% {
        transform: translate(0, 0) scale(1);
        opacity: 1;
      }
      100% {
        transform: translate(calc(var(--vx) * 80px), calc(var(--vy) * 80px)) scale(0.2);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
  setTimeout(() => {
    style.remove();
    if (!signal.aborted) clearAnimationContainer();
  }, ANIMATION_DURATION_MS);
}

function runGlowingBurst(signal) {
  clearAnimationContainer();
  const container = $('#animation-container');
  if (!container || signal.aborted) return;

  const burst = document.createElement('div');
  burst.className = 'particle glowing-burst';

  const style = document.createElement('style');
  style.textContent = `
    .glowing-burst {
      position: absolute;
      left: 50%;
      top: 50%;
      width: 20px;
      height: 20px;
      margin-left: -10px;
      margin-top: -10px;
      border-radius: 50%;
      background: radial-gradient(
        circle,
        rgba(124, 58, 237, 0.9) 0%,
        rgba(236, 72, 153, 0.5) 30%,
        rgba(124, 58, 237, 0.2) 60%,
        transparent 100%
      );
      animation: glow-burst 2s ease-out forwards;
      pointer-events: none;
    }
    @keyframes glow-burst {
      0% {
        transform: scale(0);
        opacity: 1;
      }
      50% {
        opacity: 0.8;
      }
      100% {
        transform: scale(25);
        opacity: 0;
      }
    }
  `;

  document.head.appendChild(style);
  container.appendChild(burst);

  setTimeout(() => {
    style.remove();
    if (!signal.aborted) clearAnimationContainer();
  }, ANIMATION_DURATION_MS);
}

const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes confetti-fall {
    0% {
      transform: translateY(0) rotate(0deg);
      opacity: 1;
    }
    100% {
      transform: translateY(100vh) rotate(720deg);
      opacity: 0;
    }
  }
`;
document.head.appendChild(styleSheet);

init();
