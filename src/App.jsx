import { useEffect, useRef, useState } from "react";

export default function App() {
  // TEST CEPAT
  // const target = Date.now() + 12000;
  // PRODUKSI:
  const target = new Date("January 1, 2026 00:00:00").getTime();

  const newYearText = `A new year.
A new chapter.
Infinite possibilities await. ✨`;

  const [time, setTime] = useState({});
  const [done, setDone] = useState(false);

  const [typedText, setTypedText] = useState("");
  const [textIndex, setTextIndex] = useState(0);

  const canvasRef = useRef(null);

  /* ================= COUNTDOWN ================= */
  useEffect(() => {
    const i = setInterval(() => {
      const diff = target - Date.now();

      if (diff <= 0) {
        setDone(true);
        clearInterval(i);
      } else {
        setTime({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(i);
  }, []);

  /* ================= TYPEWRITER ================= */
  useEffect(() => {
    if (!done) return;

    if (textIndex < newYearText.length) {
      const t = setTimeout(() => {
        setTypedText((prev) => prev + newYearText[textIndex]);
        setTextIndex(textIndex + 1);
      }, 45);

      return () => clearTimeout(t);
    }
  }, [done, textIndex]);

  /* ================= FIREWORKS ================= */
  useEffect(() => {
    if (!done) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const fireworks = [];
    const particles = [];
    const colors = ["#22d3ee", "#ec4899", "#a855f7", "#facc15"];

    class Firework {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height;
        this.targetY = Math.random() * canvas.height * 0.4 + 100;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.speed = Math.random() * 4 + 6;
      }
      update() {
        this.y -= this.speed;
        if (this.y <= this.targetY) {
          for (let i = 0; i < 80; i++) {
            particles.push(new Particle(this.x, this.y, this.color));
          }
          return false;
        }
        return true;
      }
      draw() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, 2, 12);
      }
    }

    class Particle {
      constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.radius = Math.random() * 2 + 1;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 6 + 2;
        this.life = 120;
      }
      update() {
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
        this.life--;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    function animate() {
      ctx.fillStyle = "rgba(0,0,0,0.25)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (Math.random() < 0.06) fireworks.push(new Firework());

      fireworks.forEach((f, i) => {
        if (!f.update()) fireworks.splice(i, 1);
        f.draw();
      });

      particles.forEach((p, i) => {
        p.update();
        p.draw();
        if (p.life <= 0) particles.splice(i, 1);
      });

      requestAnimationFrame(animate);
    }

    animate();
  }, [done]);

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-black text-white overflow-hidden">

      <style>{`
        @keyframes glow {
          from { text-shadow: 0 0 10px #22d3ee, 0 0 20px #a855f7; }
          to { text-shadow: 0 0 30px #ec4899, 0 0 60px #22d3ee; }
        }
        @keyframes float {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes blink {
          0%,50% { opacity: 1; }
          51%,100% { opacity: 0; }
        }
      `}</style>

      {done && <canvas ref={canvasRef} className="absolute inset-0 z-0" />}

      <div className="absolute inset-0
        bg-[radial-gradient(circle_at_top,_#a855f755,_transparent_60%),radial-gradient(circle_at_bottom,_#22d3ee55,_transparent_60%)]" />

      <div className="absolute inset-0 pointer-events-none
        bg-[repeating-linear-gradient(to_bottom,_rgba(255,255,255,0.04)_0px,_rgba(255,255,255,0.04)_1px,_transparent_2px,_transparent_4px)]" />

      <div
        className="relative z-10 max-w-3xl w-full mx-6 p-12 rounded-[32px]
        backdrop-blur-2xl bg-white/10 border border-white/20
        shadow-[0_0_80px_#a855f7aa]
        text-center"
        style={{ animation: "float 6s ease-in-out infinite" }}
      >
        {done ? (
          <>
            <h1
              className="text-4xl md:text-5xl font-extrabold mb-6"
              style={{ animation: "glow 2s ease-in-out infinite alternate" }}
            >
              🎆 HAPPY NEW YEAR 🎆
            </h1>

            <h2 className="text-7xl md:text-8xl font-black
              bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400
              bg-clip-text my-6" style={{ animation: "glow 2s ease-in-out infinite alternate" }}>
              2026
            </h2>

            <p className="text-lg md:text-xl font-mono text-center leading-relaxed whitespace-pre-line">
              {typedText}
              <span style={{ animation: "blink 1s infinite" }}>▌</span>
            </p>
          </>
        ) : (
          <>
            <h1
              className="text-3xl font-bold tracking-widest mb-4"
              style={{ animation: "glow 2s ease-in-out infinite alternate" }}
            >
              WELCOME TO
            </h1>

            <h2 className="text-6xl font-black
              bg-gradient-to-r from-cyan-400 to-pink-500
              bg-clip-text text-transparent my-6">
              2026
            </h2>

            <div className="flex flex-wrap justify-center gap-6">
              {Object.entries(time).map(([k, v]) => (
                <div
                  key={k}
                  className="w-24 h-24 rounded-2xl bg-black/50
                  backdrop-blur-xl border border-white/10
                  shadow-[0_0_30px_#22d3eeaa]
                  flex flex-col items-center justify-center"
                >
                  <span className="text-3xl font-bold">{v}</span>
                  <span className="text-xs uppercase opacity-60">{k}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
