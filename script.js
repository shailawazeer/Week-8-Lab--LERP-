const lerp = (x, y, a) => x * (1 - a) + y * a;

const angleDisplay = document.querySelector(".angle");
const satDisplay = document.querySelector(".sat-value");
const output = document.querySelector(".output");
const cursor = document.querySelector(".cursor-tracker");
const root = document.documentElement;

let targetX = 0;
let currentX = 0;
let targetY = 0;
let currentY = 0;

// Track mouse position
document.addEventListener("mousemove", (event) => {
  targetX = event.clientX;
  targetY = event.clientY;
});

function animate() {
  currentX = lerp(currentX, targetX, 0.1);
  currentY = lerp(currentY, targetY, 0.1);

  // Map mouse X to hue angle (0 to window width → 0 to 360)
  const ratioX = currentX / window.innerWidth;
  const angle = lerp(0, 360, ratioX);

  // Map mouse Y to saturation (0 to window height → 30% to 100%)
  const ratioY = currentY / window.innerHeight;
  const saturation = lerp(30, 100, ratioY);

  root.style.setProperty("--angle", `${angle}deg`);
  root.style.setProperty("--saturation", `${saturation}%`);

  // Update cursor tracker position
  cursor.style.left = `${currentX}px`;
  cursor.style.top = `${currentY}px`;

  // Update display values
  angleDisplay.textContent = Math.floor(angle);
  satDisplay.textContent = Math.floor(saturation);
  output.textContent = Math.floor(currentX);

  requestAnimationFrame(animate);
}

animate();
