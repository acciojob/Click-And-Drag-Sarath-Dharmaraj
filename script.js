const container = document.querySelector(".container");
const cubes = document.querySelectorAll(".cube");

let isPositioned = false;
let activeCube = null;
let startX = 0;
let startY = 0;
let initialLeft = 0;
let initialTop = 0;

function lockGridPositions() {
  if (isPositioned) return;

  const positions = Array.from(cubes).map((cube) => ({
    left: cube.offsetLeft,
    top: cube.offsetTop,
  }));

  cubes.forEach((cube, i) => {
    cube.style.position = "absolute";
    cube.style.left = `${positions[i].left}px`;
    cube.style.top = `${positions[i].top}px`;
  });

  isPositioned = true;
}

cubes.forEach((cube) => {
  cube.addEventListener("mousedown", (e) => {
    lockGridPositions();

    activeCube = cube;
    activeCube.classList.add("dragging");

    startX = e.clientX;
    startY = e.clientY;
    initialLeft = cube.offsetLeft;
    initialTop = cube.offsetTop;
  });
});

document.addEventListener("mousemove", (e) => {
  if (!activeCube) return;

  const dx = e.clientX - startX;
  const dy = e.clientY - startY;

  const maxLeft = container.clientWidth - activeCube.offsetWidth;
  const maxTop = container.clientHeight - activeCube.offsetHeight;

  const nextLeft = Math.max(0, Math.min(initialLeft + dx, maxLeft));
  const nextTop = Math.max(0, Math.min(initialTop + dy, maxTop));

  activeCube.style.left = `${nextLeft}px`;
  activeCube.style.top = `${nextTop}px`;
});

document.addEventListener("mouseup", () => {
  if (!activeCube) return;
  activeCube.classList.remove("dragging");
  activeCube = null;
});