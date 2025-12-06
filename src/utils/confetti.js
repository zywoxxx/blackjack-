// src/utils/confetti.js
export function burstConfetti() {
  // simple canvas-confetti implementation (tiny)
  const count = 90;
  const colors = ['#ffdd57','#ff6b6b','#7afcff','#8dff7a','#ffd57a','#f07fff'];
  const duration = 1800;
  const end = Date.now() + duration;

  // create canvas
  let canvas = document.getElementById("tiny-confetti-canvas");
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.id = "tiny-confetti-canvas";
    canvas.style.position = "fixed";
    canvas.style.pointerEvents = "none";
    canvas.style.left = 0;
    canvas.style.top = 0;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.zIndex = 9998;
    document.body.appendChild(canvas);
  }

  const ctx = canvas.getContext("2d");
  function resize() {
    canvas.width = window.innerWidth * devicePixelRatio;
    canvas.height = window.innerHeight * devicePixelRatio;
    ctx.scale(devicePixelRatio, devicePixelRatio);
  }
  resize();
  window.addEventListener("resize", resize);

  const particles = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * -window.innerHeight * 0.2,
      w: 6 + Math.random() * 14,
      h: 6 + Math.random() * 10,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      speedX: (Math.random() - 0.5) * 8,
      speedY: 2 + Math.random() * 6,
      gravity: 0.25 + Math.random() * 0.35,
      drag: 0.995,
      opacity: 1,
      wobble: Math.random() * 6,
      wobbleSpeed: 0.1 + Math.random() * 0.35
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const now = Date.now();
    particles.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;
      p.speedY += p.gravity;
      p.speedX *= p.drag;
      p.rotation += p.wobbleSpeed * 8;
      p.wobble += p.wobbleSpeed;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      // rounded rectangle
      const rw = p.w * 0.9;
      const rh = p.h;
      ctx.fillRect(-rw/2 + Math.sin(p.wobble) * 2, -rh/2, rw, rh);
      ctx.restore();
      // fade
      if (now > end) {
        p.opacity -= 0.02;
      }
    });

    if (particles.some(p => p.opacity > 0)) {
      requestAnimationFrame(draw);
    } else {
      // cleanup
      try { document.body.removeChild(canvas); } catch(e){}
    }
  }

  draw();
}
