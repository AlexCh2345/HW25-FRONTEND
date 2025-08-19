const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');
const colorPicker = document.getElementById('colorPicker');
const alphaRange = document.getElementById('alphaRange');
const alphaValue = document.getElementById('alphaValue');
const clearBtn = document.getElementById('clearBtn');

// Можна замінити на будь-яке зображення
const img = new window.Image();
img.src = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80';
img.onload = function() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
};

alphaRange.addEventListener('input', () => {
  alphaValue.textContent = alphaRange.value;
});

let drawing = false;
let startX = 0;
let startY = 0;
let currentRect = null;

canvas.addEventListener('mousedown', (e) => {
  const rect = canvas.getBoundingClientRect();
  startX = e.clientX - rect.left;
  startY = e.clientY - rect.top;
  drawing = true;
  currentRect = null;
});

canvas.addEventListener('mousemove', (e) => {
  if (!drawing) return;
  const rect = canvas.getBoundingClientRect();
  const endX = e.clientX - rect.left;
  const endY = e.clientY - rect.top;
  if (endX > startX) { // тільки зліва направо
    currentRect = {
      x: startX,
      y: startY,
      w: endX - startX,
      h: endY - startY
    };
    redraw();
    drawRect(currentRect);
  }
});

canvas.addEventListener('mouseup', (e) => {
  if (!drawing) return;
  drawing = false;
  if (currentRect) {
    drawRect(currentRect);
    currentRect = null;
  }
});

function drawRect(rect) {
  ctx.save();
  ctx.globalAlpha = parseFloat(alphaRange.value);
  ctx.fillStyle = colorPicker.value;
  ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
  ctx.restore();
}

function redraw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
}

clearBtn.addEventListener('click', () => {
  redraw();
});
