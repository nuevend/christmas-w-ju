// Draws a blooming bouquet of blue lilies out of text characters.

const BACKGROUND = "#070b18";

// [x, y, petal length, hue] for each flower
const FLOWERS = [
  [300, 130, 85, 218], [205, 215, 82, 230], [398, 205, 82, 205],
  [120, 325, 70, 222], [478, 330, 70, 235], [290, 290, 95, 200],
  [195, 385, 90, 212], [402, 385, 92, 226], [300, 455, 88, 195],
];

let bouquetFrame;

// Builds every character with its position, colour and the second it appears.
function buildBouquet(random) {
  const marks = [];
  const add = (x, y, time, color, char = "@#%&*+=:"[Math.floor(random() * 8)]) =>
    marks.push({ x, y, time, color, char });

  addStems(add, random);
  addLeaves(add, random);
  FLOWERS.forEach((flower, i) => addLily(add, random, flower, 2 + i * 0.38));

  return marks.sort((a, b) => a.time - b.time);
}

function addStems(add, random) {
  FLOWERS.forEach(([headX, headY], i) => {
    const baseX = 300 + (random() - 0.5) * 70;
    for (let u = 0; u < 1; u += 0.008) {
      const bendX = 300 + (headX - 300) * 0.2;
      const x = (1 - u) ** 2 * baseX + 2 * u * (1 - u) * bendX + u * u * headX;
      const y = (1 - u) ** 2 * 730 + 2 * u * (1 - u) * 520 + u * u * headY;
      add(x + random() * 4, y, u * 1.8, `hsl(${150 + i * 4} 40% ${30 + random() * 20}%)`, "|");
    }
  });
}

function addLeaves(add, random) {
  for (let i = 0; i < 16; i++) {
    const angle = -Math.PI / 2 + (i / 15 - 0.5) * 2.7;
    const length = 110 + random() * 110;
    for (let u = 0; u < 1; u += 0.02) {
      for (let v = -1; v <= 1; v += 0.5) {
        const width = Math.sin(Math.PI * u) * 11 * v;
        const x = 300 + Math.cos(angle) * u * length - Math.sin(angle) * width;
        const y = 690 + Math.sin(angle) * u * length + u * u * 55 + Math.cos(angle) * width;
        add(x, y, 0.8 + u, `hsl(155 38% ${24 + u * 22 + random() * 10}%)`);
      }
    }
  }
}

function addLily(add, random, [centerX, centerY, radius, hue], start) {
  const turn = random();
  const point = (angle, along, across = 0) => [
    centerX + Math.cos(angle) * along - Math.sin(angle) * across,
    centerY + Math.sin(angle) * along + Math.cos(angle) * across,
  ];

  // Six petals, alternating long and short
  for (let k = 0; k < 6; k++) {
    const angle = turn + (k * Math.PI) / 3;
    const length = radius * (k % 2 ? 0.86 : 1);
    for (let u = 0.04; u < 1; u += 0.055) {
      const half = Math.sin(Math.PI * u ** 0.8) * length * 0.27;
      for (let v = -half; v <= half; v += 5) {
        const midrib = Math.abs(v) < 3;
        const light = midrib ? 82 - u * 30 : 30 + u * 38 + (k % 2) * 8 + random() * 8;
        add(...point(angle, u * length, v), start + u, `hsl(${hue} ${midrib ? 90 : 72}% ${light}%)`);
      }
    }
  }

  // Stamens
  for (let k = 0; k < 6; k++) {
    const angle = turn + 0.5 + k * 1.05;
    for (let u = 0; u < 1; u += 0.2) {
      const tip = u > 0.7;
      add(...point(angle, u * radius * 0.45), start + 1 + u * 0.3, tip ? "#fff" : "#bfe0ff", tip ? "o" : ".");
    }
  }
}

function growBouquet(canvas) {
  cancelAnimationFrame(bouquetFrame);

  // A fixed seed gives the same bouquet every time
  let seed = 5;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const marks = buildBouquet(random);
  const context = canvas.getContext("2d");
  context.fillStyle = BACKGROUND;
  context.fillRect(0, 0, canvas.width, canvas.height);

  // Background stars
  for (let i = 0; i < 140; i++) {
    context.fillStyle = `hsl(215 80% ${50 + random() * 45}%)`;
    context.fillRect(random() * canvas.width, random() * canvas.height, 2, 2);
  }

  context.font = "bold 9px monospace";
  const skipAnimation = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let next = 0;
  let startTime;

  function step(now) {
    startTime ??= now;
    const elapsed = skipAnimation ? Infinity : (now - startTime) / 1000;

    for (; next < marks.length && marks[next].time <= elapsed; next++) {
      const { x, y, color, char } = marks[next];
      context.fillStyle = BACKGROUND; // hide whatever is behind this character
      context.fillRect(x - 1, y - 6, 5, 7);
      context.fillStyle = color;
      context.fillText(char, x - 2, y);
    }
    if (next < marks.length) bouquetFrame = requestAnimationFrame(step);
  }
  bouquetFrame = requestAnimationFrame(step);
}
