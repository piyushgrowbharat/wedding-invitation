
"use client";

import { useEffect, useRef } from "react";

export default function PetalsAnimation() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId;
    let petals = []; // store all petals

    //petals all colors
    const COLORS = [
      "#D4806A",
      "#E8C07A",
      "#C9963E",
      "#B85940",
      "#EEDDD3",
      "#F5E4C0",
    ];

    const COUNT = window.innerWidth < 600 ? 22 : 40; 

    //automatically adjects screen height and width
    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    class Petal {
      constructor() {
        this.reset(true);
      }

      reset(initial = false) {
        this.x = Math.random() * canvas.width; //horizontal position.
        this.y = initial                       //vertical position.
          ? Math.random() * canvas.height
          : -20;
        this.r = Math.random() * 5 + 3;         // size of patels
        this.vx = Math.random() * 0.8 - 0.4;    //Horizontal Speed
        this.vy = Math.random() * 1.2 + 0.5;    //Vertical Speed
        
        this.rotation = Math.random() * Math.PI * 2;  //starting rotation 180 digree
        this.drot = Math.random() * 0.02 - 0.01;      //patels rotation
        this.color =
          COLORS[Math.floor(Math.random() * COLORS.length)]; //choose color
        this.alpha = Math.random() * 0.5 + 0.3;
      }
//petals movement
      update() {
        this.x += this.vx + Math.sin(this.y * 0.01) * 0.4;  
        this.y += this.vy;
        this.rotation += this.drot;

        if (this.y > canvas.height + 20) {
          this.reset();
        }
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, this.r, this.r * 0.55, 0, 0, Math.PI * 2); // craete shape of petals
        ctx.fill();
        ctx.restore();
      }
    }
//start Animation before impotant setup
    function init() {
      resize();
      petals = Array.from({ length: COUNT }, () => new Petal());
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      petals.forEach((petal) => {
        petal.update();
        petal.draw();
      });

      animationId = requestAnimationFrame(animate); //JavaScript browser API
    }

    function handleVisibility() {
      if (document.hidden) {
        cancelAnimationFrame(animationId);
      } else {
        animate();
      }
    }

    init();
    animate();

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return <canvas id="petals-canvas" ref={canvasRef} />;
}
