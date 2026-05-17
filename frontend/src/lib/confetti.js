import confetti from "canvas-confetti";

const PASTEL_COLORS = [
  "#F7D4D4",
  "#D4E4F7",
  "#E2F0CB",
  "#FDF3E3",
  "#F5C5DD",
  "#C8E2F0",
];

// Side-cannon style burst on click / load
export const burstConfetti = () => {
  const end = Date.now() + 800;
  const interval = window.setInterval(() => {
    if (Date.now() > end) {
      clearInterval(interval);
      return;
    }
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 70,
      origin: { x: 0, y: 0.7 },
      colors: PASTEL_COLORS,
      scalar: 0.9,
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 70,
      origin: { x: 1, y: 0.7 },
      colors: PASTEL_COLORS,
      scalar: 0.9,
    });
  }, 50);
};

// Center burst on calendar CTA click
export const celebrateCenter = () => {
  confetti({
    particleCount: 140,
    spread: 90,
    origin: { y: 0.6 },
    colors: PASTEL_COLORS,
    shapes: ["circle", "square"],
    scalar: 1.1,
  });
};
