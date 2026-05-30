// =======================
// Elements
// =======================
const canvas = document.querySelector("#drawing-canvas");
const ctx = canvas.getContext("2d");
const brushSize = document.querySelector("#brush-size");

const clearBtn = document.querySelector(".clear-btn");
const saveBtn = document.querySelector(".save-btn");

const brushBtn = document.querySelector(".brush-btn");
const eraserBtn = document.querySelector(".eraser-btn");

const brushColor = document.querySelector("#color-input");
const colorOptionsBtn = document.querySelectorAll(".color-option");

const rectangleBtn = document.querySelector(".rectangle-btn");
const circleBtn = document.querySelector(".circle-btn");
const triangleBtn = document.querySelector(".triangle-btn");
const lineBtn = document.querySelector(".line-btn");

// =======================
// Variables for Drawing
// =======================
let isDrawing = false;
let startX = 0;
let startY = 0;
let currenWidth = 5;
let currenColor = "#000000";
let currentTool = "brush"; // brush, eraser, rectangle, circle, triangle, line

// =======================
// Initialize Canvas
// =======================
window.addEventListener("load", () => {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
});

// =======================
// Mouse Events for Drawing
// =======================
canvas.addEventListener("mousedown", (e) => {
  isDrawing = true;
  startX = e.offsetX;
  startY = e.offsetY;

  if (currentTool === "brush" || currentTool === "eraser") {
    ctx.beginPath();
    ctx.lineWidth = currenWidth;
  }
});

canvas.addEventListener("mouseup", (e) => {
  isDrawing = false;
  if (!isDrawing) return;

  // Draw shapes on mouse up
  const endX = e.offsetX;
  const endY = e.offsetY;

  ctx.fillStyle = currenColor;
  ctx.strokeStyle = currenColor;
  ctx.lineWidth = currenWidth;

  switch (currentTool) {
    case "rectangle":
      ctx.fillRect(
        Math.min(startX, endX),
        Math.min(startY, endY),
        Math.abs(endX - startX),
        Math.abs(endY - startY)
      );
      break;

    case "circle":
      const radius = Math.sqrt(
        Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2)
      );
      ctx.beginPath();
      ctx.arc(startX, startY, radius, 0, Math.PI * 2);
      ctx.fill();
      break;

    case "triangle":
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(endX, endY);
      ctx.lineTo(2 * startX - endX, endY);
      ctx.closePath();
      ctx.fill();
      break;

    case "line":
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(endX, endY);
      ctx.stroke();
      break;
  }
});

canvas.addEventListener("mousemove", (e) => {
  if (!isDrawing) return;

  if (currentTool === "brush" || currentTool === "eraser") {
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.strokeStyle = currenColor;
    ctx.stroke();
  }
});

// =======================
// Brush Size Change
// =======================
brushSize.addEventListener("input", (e) => {
  currenWidth = e.target.value;
});

// =======================
// Color Picker Input
// =======================
brushColor.addEventListener("change", (e) => {
  currenColor = e.target.value;
});

// =======================
// Predefined Color Buttons
// =======================
colorOptionsBtn.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    colorOptionsBtn.forEach((btn) => btn.classList.remove("active"));
    currenColor = e.target.dataset.color;
    e.target.classList.add("active");
  });
});

// =======================
// Brush Tool Button
// =======================
brushBtn.addEventListener("click", (e) => {
  currentTool = "brush";
  eraserBtn.classList.remove("active");
  e.currentTarget.classList.add("active");
  currenColor = brushColor.value;
});

// =======================
// Eraser Tool Button
// =======================
eraserBtn.addEventListener("click", (e) => {
  currentTool = "eraser";
  currenColor = "white";
  brushBtn.classList.remove("active");
  e.currentTarget.classList.add("active");
});

// =======================
// Shape Buttons
// =======================
rectangleBtn.addEventListener("click", () => {
  currentTool = "rectangle";
  activateToolButton(rectangleBtn);
});

circleBtn.addEventListener("click", () => {
  currentTool = "circle";
  activateToolButton(circleBtn);
});

triangleBtn.addEventListener("click", () => {
  currentTool = "triangle";
  activateToolButton(triangleBtn);
});

lineBtn.addEventListener("click", () => {
  currentTool = "line";
  activateToolButton(lineBtn);
});

// Function to activate tool buttons
function activateToolButton(btn) {
  const allTools = [
    brushBtn,
    eraserBtn,
    rectangleBtn,
    circleBtn,
    triangleBtn,
    lineBtn,
  ];
  allTools.forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
}

// =======================
// Clear Canvas
// =======================
clearBtn.addEventListener("click", () => {
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
});

// =======================
// Save Canvas as Image
// =======================
saveBtn.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = `${Date.now()}.jpg`;
  link.href = canvas.toDataURL("image/jpeg");
  link.click();
});
