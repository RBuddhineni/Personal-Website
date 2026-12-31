import { useEffect, useRef } from "react";

const BALL_RADIUS = 12;
const CRUISE_SPEED = 0.7; // speed the balls settle back to after a hit
const MAX_SPEED = 16;
const FACE_RADIUS = 21; // half the width of the part of the paddle that hits
const FACE_STRETCH = 6; // how far the face reaches past that, up and down the paddle
const PADDLE_AXIS = { x: 0.5, y: 0.866 }; // direction from the tip to the handle
// The pointer is the tip of the paddle, so its face sits a little down and right.
const FACE_OFFSET = { x: 13, y: 23 };

// Pickleballs bouncing around behind the page, plus a paddle cursor that hits them.
export default function InteractiveBackground() {
  const canvasRef = useRef(null);
  const paddleRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const paddle = paddleRef.current;
    const paddleImage = paddle.firstChild;
    const ctx = canvas.getContext("2d");
    const root = document.documentElement;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const face = { x: 0, y: 0, lastX: 0, lastY: 0, active: false };
    let balls = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastTime = 0;
    let swing = 0;

    const ballImage = new Image();

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      if (!ballImage.complete) {
        return;
      }
      // Fade balls that are behind the text so it stays easy to read.
      const content = document.querySelector(".content")?.getBoundingClientRect();
      for (const ball of balls) {
        let opacity = 1;
        if (
          content &&
          ball.x > content.left - BALL_RADIUS &&
          ball.x < content.right + BALL_RADIUS &&
          ball.y > content.top
        ) {
          opacity = 0.6;
        }
        ball.opacity += (opacity - ball.opacity) * 0.08;
        ctx.save();
        ctx.globalAlpha = ball.opacity;
        ctx.translate(ball.x, ball.y);
        ctx.rotate(ball.angle);
        ctx.drawImage(ballImage, -BALL_RADIUS, -BALL_RADIUS, BALL_RADIUS * 2, BALL_RADIUS * 2);
        ctx.restore();
      }
    };

    const addBalls = () => {
      const count = Math.round(Math.min(24, Math.max(8, (width * height) / 60000)));
      balls = Array.from({ length: count }, () => {
        const direction = Math.random() * Math.PI * 2;
        return {
          x: BALL_RADIUS + Math.random() * (width - BALL_RADIUS * 2),
          y: BALL_RADIUS + Math.random() * (height - BALL_RADIUS * 2),
          vx: Math.cos(direction) * CRUISE_SPEED,
          vy: Math.sin(direction) * CRUISE_SPEED,
          angle: Math.random() * Math.PI * 2,
          opacity: 1,
        };
      });
    };

    const resize = () => {
      const oldWidth = width;
      const oldHeight = height;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.imageSmoothingQuality = "high";
      if (balls.length === 0) {
        addBalls();
      } else {
        for (const ball of balls) {
          ball.x *= width / oldWidth;
          ball.y *= height / oldHeight;
        }
      }
      draw();
    };

    const limitSpeed = (ball) => {
      const speed = Math.hypot(ball.vx, ball.vy);
      if (speed > MAX_SPEED) {
        ball.vx *= MAX_SPEED / speed;
        ball.vy *= MAX_SPEED / speed;
      }
    };

    const hitWithPaddle = (ball, time) => {
      // Check the whole path since the last frame so fast swipes don't skip over balls.
      const pathX = face.x - face.lastX;
      const pathY = face.y - face.lastY;
      const pathLength = pathX * pathX + pathY * pathY;
      let along = 1;
      if (pathLength > 0) {
        along = ((ball.x - face.lastX) * pathX + (ball.y - face.lastY) * pathY) / pathLength;
        along = Math.min(1, Math.max(0, along));
      }
      let hitX = face.lastX + pathX * along;
      let hitY = face.lastY + pathY * along;
      // The face is longer than it is wide, so use the closest point along its length.
      let slide = (ball.x - hitX) * PADDLE_AXIS.x + (ball.y - hitY) * PADDLE_AXIS.y;
      slide = Math.min(FACE_STRETCH, Math.max(-FACE_STRETCH, slide));
      hitX += PADDLE_AXIS.x * slide;
      hitY += PADDLE_AXIS.y * slide;
      const dx = ball.x - hitX;
      const dy = ball.y - hitY;
      const distance = Math.hypot(dx, dy);
      if (distance >= FACE_RADIUS + BALL_RADIUS) {
        return;
      }

      let normalX = 0;
      let normalY = -1;
      if (distance > 0) {
        normalX = dx / distance;
        normalY = dy / distance;
      }
      const paddleX = pathX / time;
      const paddleY = pathY / time;
      const closing = (ball.vx - paddleX) * normalX + (ball.vy - paddleY) * normalY;
      if (closing < 0) {
        ball.vx += normalX * (3 - closing * 1.4);
        ball.vy += normalY * (3 - closing * 1.4);
        limitSpeed(ball);
        swing = 1;
      }
      // Move the ball just outside the paddle so it never gets stuck.
      ball.x = hitX + normalX * (FACE_RADIUS + BALL_RADIUS);
      ball.y = hitY + normalY * (FACE_RADIUS + BALL_RADIUS);
    };

    const bounceOffWalls = (ball) => {
      if (ball.x < BALL_RADIUS) {
        ball.x = BALL_RADIUS;
        ball.vx = Math.abs(ball.vx);
      } else if (ball.x > width - BALL_RADIUS) {
        ball.x = width - BALL_RADIUS;
        ball.vx = -Math.abs(ball.vx);
      }
      if (ball.y < BALL_RADIUS) {
        ball.y = BALL_RADIUS;
        ball.vy = Math.abs(ball.vy);
      } else if (ball.y > height - BALL_RADIUS) {
        ball.y = height - BALL_RADIUS;
        ball.vy = -Math.abs(ball.vy);
      }
    };

    const bounceOffEachOther = (first, second) => {
      const dx = second.x - first.x;
      const dy = second.y - first.y;
      const distance = Math.hypot(dx, dy);
      if (distance === 0 || distance >= BALL_RADIUS * 2) {
        return;
      }
      const normalX = dx / distance;
      const normalY = dy / distance;
      const overlap = (BALL_RADIUS * 2 - distance) / 2;
      first.x -= normalX * overlap;
      first.y -= normalY * overlap;
      second.x += normalX * overlap;
      second.y += normalY * overlap;

      const closing = (first.vx - second.vx) * normalX + (first.vy - second.vy) * normalY;
      if (closing > 0) {
        first.vx -= closing * normalX;
        first.vy -= closing * normalY;
        second.vx += closing * normalX;
        second.vy += closing * normalY;
      }
    };

    const step = (now) => {
      // 1 = one frame at 60fps, so the speed is the same on every screen.
      const time = Math.min(3, Math.max(0.25, (now - lastTime) / 16.67));
      lastTime = now;

      for (const ball of balls) {
        const speed = Math.hypot(ball.vx, ball.vy) || 0.01;
        const newSpeed = speed + (CRUISE_SPEED - speed) * 0.012 * time;
        ball.vx *= newSpeed / speed;
        ball.vy *= newSpeed / speed;
        ball.x += ball.vx * time;
        ball.y += ball.vy * time;
        ball.angle += ball.vx * 0.03 * time;
        if (face.active) {
          hitWithPaddle(ball, time);
        }
      }
      for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
          bounceOffEachOther(balls[i], balls[j]);
        }
      }
      for (const ball of balls) {
        bounceOffWalls(ball);
      }
      face.lastX = face.x;
      face.lastY = face.y;

      draw();

      swing *= Math.pow(0.86, time);
      paddleImage.style.transform = `rotate(${swing * -28}deg)`;
      frame = requestAnimationFrame(step);
    };

    const moveFace = (x, y) => {
      face.x = x;
      face.y = y;
      if (!face.active) {
        face.lastX = x;
        face.lastY = y;
        face.active = true;
      }
    };

    const onMouseMove = (e) => {
      if (!hasMouse) {
        return;
      }
      moveFace(e.clientX + FACE_OFFSET.x, e.clientY + FACE_OFFSET.y);
      paddle.style.transform = `translate(${e.clientX}px, ${e.clientY}px) rotate(-30deg)`;
      root.classList.add("paddle-cursor");
    };

    const onTouchMove = (e) => {
      moveFace(e.touches[0].clientX, e.touches[0].clientY);
    };

    const onLeave = () => {
      face.active = false;
      root.classList.remove("paddle-cursor");
    };

    const onMouseDown = () => {
      swing = 1;
    };

    ballImage.onload = draw;
    ballImage.src = "/images/pickleball.png";
    resize();
    if (!reduceMotion) {
      lastTime = performance.now();
      frame = requestAnimationFrame(step);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onLeave);
    window.addEventListener("touchcancel", onLeave);
    root.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      root.classList.remove("paddle-cursor");
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onLeave);
      window.removeEventListener("touchcancel", onLeave);
      root.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="bg-canvas" aria-hidden="true" />
      <div ref={paddleRef} className="paddle" aria-hidden="true">
        <img src="/images/paddle.svg" alt="" width="42" height="85" />
      </div>
    </>
  );
}
