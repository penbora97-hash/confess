import React, { useEffect, useRef, useState } from "react";
import '../index.css'
const Style1 = () => {
  const canvasRef = useRef(null);
  const [answer, setAnswer] = useState("");
  const [noPos, setNoPos] = useState({ top: "60%", left: "55%" });

  const moveNo = () => {
    
    setNoPos({
      top: `${Math.random() * 80}%`,
      left: `${Math.random() * 80}%`,
    });
  };

  useEffect(() => {
    if (answer !== "yes") return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let fireworks = [];

    class Firework {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height;
        this.targetY = Math.random() * canvas.height * 0.5;
        this.color = `hsl(${Math.random() * 360},100%,60%)`;
        this.speed = Math.random() * 3 + 3;
        this.exploded = false;
        this.particles = [];
      }

      explode() {
        for (let i = 0; i < 60; i++) {
          this.particles.push({
            x: this.x,
            y: this.y,
            angle: Math.random() * Math.PI * 2,
            speed: Math.random() * 5 + 1,
            life: 100,
          });
        }
      }

      update() {
        if (!this.exploded) {
          this.y -= this.speed;
          if (this.y <= this.targetY) {
            this.exploded = true;
            this.explode();
          }
        }
      }

      draw() {
        if (!this.exploded) {
          ctx.beginPath();
          ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = this.color;
          ctx.fill();
        }

        this.particles.forEach(p => {
          p.x += Math.cos(p.angle) * p.speed;
          p.y += Math.sin(p.angle) * p.speed;
          p.life--;

          ctx.beginPath();
          ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = this.color;
          ctx.fill();
        });

        this.particles = this.particles.filter(p => p.life > 0);
      }
    }

    const animate = () => {
      ctx.fillStyle = "rgba(0,0,0,0.2)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (Math.random() < 0.05) fireworks.push(new Firework());

      fireworks.forEach((fw, i) => {
        fw.update();
        fw.draw();
        if (fw.exploded && fw.particles.length === 0) {
          fireworks.splice(i, 1);
        }
      });

      requestAnimationFrame(animate);
    };

    animate();
  }, [answer]);

  return (
    <div style={{ height: "100vh", position: "relative", textAlign: "center", color: "white" }}>
         
      {answer === "yes" && (
        
        <canvas
          ref={canvasRef}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            zIndex: -1,
          }}
        />
      )}

     
     <h1>Do you love me ❤️?</h1>
      <button onClick={() => setAnswer("yes")}>YES</button>

      <button
        onMouseEnter={moveNo}
        style={{
          position: "absolute",
          top: noPos.top,
          left: noPos.left,
        }}
      >
        NO
      </button>

      {answer === "yes" && <h2>🎉 I Love You Too 🎉</h2>}
    </div>
  );
  
};

export default Style1;
