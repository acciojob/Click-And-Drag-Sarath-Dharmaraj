// if there is an mistake, point the exact line - the element getting dragged only inisde the container. i verified it with 3 source after countless same matter failed multiple line failed
const container = document.querySelector(".container");
const cubes = document.querySelectorAll(".cube");

let activeCube = null;
let startX = 0;
let startY = 0;
let startLeft = 0;
let startTop = 0;

cubes.forEach((cube) => {
  cube.addEventListener("mousedown", (e) => {
    activeCube = cube;
    activeCube.classList.add("dragging");

    startX = e.clientX;
    startY = e.clientY;
    startLeft = parseFloat(cube.style.left) || 0;
    startTop = parseFloat(cube.style.top) || 0;
  });
});

document.addEventListener("mousemove", (e) => {
  if (!activeCube) return;

  let nextLeft = startLeft + (e.clientX - startX);
  let nextTop = startTop + (e.clientY - startY);

  activeCube.style.left = `${nextLeft}px`;
  activeCube.style.top = `${nextTop}px`;

  const containerRect = container.getBoundingClientRect();
  const cubeRect = activeCube.getBoundingClientRect();

  const leftBound = containerRect.left + container.clientLeft;
  const rightBound = leftBound + container.clientWidth;
  const topBound = containerRect.top + container.clientTop;
  const bottomBound = topBound + container.clientHeight;

  if (cubeRect.left < leftBound) {
    nextLeft += leftBound - cubeRect.left;
  } else if (cubeRect.right > rightBound) {
    nextLeft -= cubeRect.right - rightBound;
  }

  if (cubeRect.top < topBound) {
    nextTop += topBound - cubeRect.top;
  } else if (cubeRect.bottom > bottomBound) {
    nextTop -= cubeRect.bottom - bottomBound;
  }

  activeCube.style.left = `${nextLeft}px`;
  activeCube.style.top = `${nextTop}px`;
});

document.addEventListener("mouseup", () => {
  if (!activeCube) return;
  activeCube.classList.remove("dragging");
  activeCube = null;
});