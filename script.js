const container = document.querySelector(".container");
const cubes = document.querySelectorAll(".cube");

let activeCube = null;
let startX = 0;
let startY = 0;
let startLeft = 0;
let startTop = 0;
let minDx = 0;
let maxDx = 0;
let minDy = 0;
let maxDy = 0;

cubes.forEach((cube) => {
  cube.addEventListener("mousedown", (e) => {
    activeCube = cube;
    activeCube.classList.add("dragging");

    startX = e.clientX;
    startY = e.clientY;
    startLeft = parseFloat(cube.style.left) || 0;
    startTop = parseFloat(cube.style.top) || 0;

    const containerRect = container.getBoundingClientRect();
    const cubeRect = cube.getBoundingClientRect();

    const innerLeft = containerRect.left + container.clientLeft;
    const innerTop = containerRect.top + container.clientTop;
    const innerRight = innerLeft + container.clientWidth;
    const innerBottom = innerTop + container.clientHeight;

    minDx = innerLeft - cubeRect.left;
    maxDx = innerRight - cubeRect.right;
    minDy = innerTop - cubeRect.top;
    maxDy = innerBottom - cubeRect.bottom;
  });
});

document.addEventListener("mousemove", (e) => {
  if (!activeCube) return;

  const dx = Math.max(minDx, Math.min(e.clientX - startX, maxDx));
  const dy = Math.max(minDy, Math.min(e.clientY - startY, maxDy));

  activeCube.style.left = `${startLeft + dx}px`;
  activeCube.style.top = `${startTop + dy}px`;
});

document.addEventListener("mouseup", () => {
  if (!activeCube) return;
  activeCube.classList.remove("dragging");
  activeCube = null;
});