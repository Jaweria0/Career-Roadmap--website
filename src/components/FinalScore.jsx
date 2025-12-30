import React, { useEffect } from "react";
import "../styles/FinalScore.css";

export default function FinalScore({ score, total }) {
  useEffect(() => {
    if (score < 5) return; // No confetti if score is less than 5

    // Create canvas for confetti
    const canvas = document.createElement("canvas");
    canvas.id = "confetti-canvas";
    canvas.style.position = "fixed";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");

    const confetti = [];
    for (let i = 0; i < 100; i++) {
      confetti.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 6 + 4,
        d: Math.random() * 10 + 5,
        color: `hsl(${Math.random() * 360}, 100%, 50%)`,
        tilt: Math.random() * 10 - 10
      });
    }

    let animationFrame;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confetti.forEach(c => {
        ctx.beginPath();
        ctx.fillStyle = c.color;
        ctx.moveTo(c.x + c.tilt, c.y);
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fill();
        c.y += 2;
        if (c.y > window.innerHeight) c.y = -10;
      });
      animationFrame = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrame);
      canvas.remove();
    };
  }, [score]); // Re-run effect if score changes

  return (
    <div className="final-score-container">
      <div className="final-score-card">
        <h1>🎉 Quiz Completed!</h1>
        <p className="score-text">
          Your Score: <strong>{score} / {total}</strong>
        </p>
        <button onClick={() => window.location.reload()}>Try Again</button>
      </div>
    </div>
  );
}
