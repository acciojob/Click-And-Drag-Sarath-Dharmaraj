const container = document.querySelector(".container");
const cubes = document.querySelectorAll(".cube");

let activeCube = null;
let startX = 0;
let startY = 0;
let currentLeft = 0;
let currentTop = 0;
let baseLeft = 0;
let baseTop = 0;

cubes.forEach((cube) => {
  cube.addEventListener("mousedown", (e) => {
    activeCube = cube;
    activeCube.classList.add("dragging");

    startX = e.clientX;
    startY = e.clientY;
    currentLeft = parseFloat(cube.style.left) || 0;
    currentTop = parseFloat(cube.style.top) || 0;
    baseLeft = cube.offsetLeft - currentLeft;
    baseTop = cube.offsetTop - currentTop;
  });
});

document.addEventListener("mousemove", (e) => {
  if (!activeCube) return;

  const dx = e.clientX - startX;
  const dy = e.clientY - startY;

  const maxLeft = container.clientWidth - activeCube.offsetWidth;
  const maxTop = container.clientHeight - activeCube.offsetHeight;

  const targetLeft = Math.max(0, Math.min(baseLeft + currentLeft + dx, maxLeft));
  const targetTop = Math.max(0, Math.min(baseTop + currentTop + dy, maxTop));

  activeCube.style.left = `${targetLeft - baseLeft}px`;
  activeCube.style.top = `${targetTop - baseTop}px`;
});

document.addEventListener("mouseup", () => {
  if (!activeCube) return;
  activeCube.classList.remove("dragging");
  activeCube = null;
});