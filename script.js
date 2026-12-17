const container = document.querySelector(".container");
const cubes = document.querySelectorAll(".cube");

let activeCube = null;
let startX = 0;
let startY = 0;
let startLeft = 0;
let startTop = 0;
let baseLeft = 0;
let baseTop = 0;

function clampToContainer(cube, desiredLeft, desiredTop) {
  const maxLeft = container.clientWidth - cube.offsetWidth;
  const maxTop = container.clientHeight - cube.offsetHeight;

  const clampedOffsetLeft = Math.max(0, Math.min(baseLeft + desiredLeft, maxLeft));
  const clampedOffsetTop = Math.max(0, Math.min(baseTop + desiredTop, maxTop));

  cube.style.left = `${clampedOffsetLeft - baseLeft}px`;
  cube.style.top = `${clampedOffsetTop - baseTop}px`;
}

cubes.forEach((cube) => {
  cube.addEventListener("mousedown", (e) => {
    activeCube = cube;
    activeCube.classList.add("dragging");

    startX = e.clientX;
    startY = e.clientY;
    startLeft = parseFloat(cube.style.left) || 0;
    startTop = parseFloat(cube.style.top) || 0;

    // Cube's natural grid position inside .container
    baseLeft = cube.offsetLeft - startLeft;
    baseTop = cube.offsetTop - startTop;
  });
});

document.addEventListener("mousemove", (e) => {
  if (!activeCube) return;

  const dx = e.clientX - startX;
  const dy = e.clientY - startY;

  clampToContainer(activeCube, startLeft + dx, startTop + dy);
});

document.addEventListener("mouseup", () => {
  if (!activeCube) return;

  const currentLeft = parseFloat(activeCube.style.left) || 0;
  const currentTop = parseFloat(activeCube.style.top) || 0;
  clampToContainer(activeCube, currentLeft, currentTop);

  activeCube.classList.remove("dragging");
  activeCube = null;
});