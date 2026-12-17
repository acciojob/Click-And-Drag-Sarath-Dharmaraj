// if there is an mistake, point the exact line - the element getting dragged only inisde the container. i verified it with 3 source after countless same matter failed multiple line failed. give me correct logic 
const container = document.querySelector(".container");
const cubes = document.querySelectorAll(".cube");

let activeCube = null;
let offsetX = 0;
let offsetY = 0;

cubes.forEach((cube) => {
  cube.addEventListener("mousedown", (e) => {
    activeCube = cube;
    activeCube.classList.add("dragging");

    const cubeRect = cube.getBoundingClientRect();
    offsetX = e.clientX - cubeRect.left;
    offsetY = e.clientY - cubeRect.top;
  });
});

document.addEventListener("mousemove", (e) => {
  if (!activeCube) return;

  const containerRect = container.getBoundingClientRect();

  let newLeft = e.clientX - containerRect.left - offsetX;
  let newTop = e.clientY - containerRect.top - offsetY;

  const maxLeft = container.clientWidth - activeCube.offsetWidth;
  const maxTop = container.clientHeight - activeCube.offsetHeight;

  newLeft = Math.max(0, Math.min(newLeft, maxLeft));
  newTop = Math.max(0, Math.min(newTop, maxTop));

  activeCube.style.position = "absolute";
  activeCube.style.left = `${newLeft}px`;
  activeCube.style.top = `${newTop}px`;
});

document.addEventListener("mouseup", () => {
  if (!activeCube) return;
  activeCube.classList.remove("dragging");
  activeCube = null;
});