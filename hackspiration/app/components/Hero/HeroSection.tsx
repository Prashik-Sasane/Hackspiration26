"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

export default function HackSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {/* ================= BACKGROUND IMAGE (VISIBLE) ================= */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/background/cyber-city2.jpg')",
        }}
        animate={{
          scale: [1, 1.04, 1],
          x: [0, -12, 0],
          y: [0, 8, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* ================= ENERGY GLOW ================= */}
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(circle at center, rgba(0,255,255,0.25) 0%, transparent 60%)",
          filter: "blur(70px)",
          mixBlendMode: "screen",
        }}
      />

      {/* ================= DARK BLUR OVERLAY ================= */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[1.5px]" />

      {/* ================= VIGNETTE ================= */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ boxShadow: "inset 0 0 240px rgba(0,0,0,0.9)" }}
      />

      {/* ================= PARTICLES ================= */}
      <Particles />

      {/* ================= HUD ================= */}
      <div className="absolute inset-0 pointer-events-none text-yellow-400/40">
        <div className="absolute left-6 top-1/2 -translate-y-1/2 text-sm tracking-widest font-bold">
          02
          <br />
          03
          <br />
          04
        </div>
        <div className="absolute right-6 top-1/2 -translate-y-1/2 rotate-90 tracking-[0.35em] font-bold">
          HACKSPIRATION
        </div>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="relative z-10 flex h-full items-center px-20 max-w-7xl">
        <div className="space-y-4 max-w-3xl">
          {/* TITLE */}
          <div className="relative inline-block">
            {/* BLUE OFFSET TEXT */}
            <span
                className="absolute text-6xl top-[6px] left-[8px] select-none t"
                style={{
                fontFamily: "var(--font-orbitron)",
                color: "003566",
                opacity: 0.9,
                }}
            >
                HACKSPIRATION
            </span>

            {/* MAIN WHITE TEXT */}
            <span
                className="relative font-bold text-6xl"
                style={{
                fontFamily: "var(--font-orbitron)",
                color: "#ffc300",
                }}
            >
                HACKSPIRATION
            </span>
            </div>

          {/* SUBTITLE */}
          <p
            className="text-gray-300 text-xl tracking-wide"
            style={{
              fontFamily: "var(--font-rajdhani)",
            }}
          >
            Code the Future. Break the System.
          </p>

          {/* BUTTONS */}
          <div className="flex gap-6 pt-6">
            <div className="relative inline-block">
              <div
                className="
                clip-parallelogram
                px-10 py-4
                bg-yellow-400
                text-black
                font-extrabold
                uppercase
                tracking-widest
                transition
                hover:shadow-[0_0_30px_rgba(255,214,0,0.7)]
                "
                style={{
                  fontFamily: "var(--font-orbitron)",
                }}
              >
                Register Now
              </div>
            </div>

            <div className="relative inline-block">
              <div
                className="
                clip-parallelogram
                px-10 py-4
                border border-cyan-400
                text-cyan-400
                uppercase
                text-extrabold
                tracking-widest
                transition
                hover:bg-cyan-400/10 hover:shadow-[0_0_25px_rgba(0,255,255,0.6)]
                "
                style={{
                  fontFamily: "var(--font-orbitron)",
                }}
              >
                Join Discord
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= PARALLELOGRAM BUTTON ================= */
function ParallelogramButton({
  children,
  variant,
}: {
  children: React.ReactNode;
  variant: "primary" | "secondary";
}) {
  return (
    <div className="relative inline-block">
      <div
        className={`
          clip-parallelogram
          px-10 py-4
          font-orbitron
          uppercase
          tracking-widest
          transition
          ${
            variant === "primary"
              ? "bg-yellow-400 text-black hover:shadow-[0_0_30px_rgba(255,214,0,0.7)]"
              : "border border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 hover:shadow-[0_0_25px_rgba(0,255,255,0.6)]"
          }
        `}
      >
        {children}
      </div>
    </div>
  );
}

/* ================= PARTICLES ================= */
function Particles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.2 + 0.3,
      s: Math.random() * 0.4 + 0.2,
    }));

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(0,255,255,0.35)";

      particles.forEach((p) => {
        p.y -= p.s;
        if (p.y < 0) p.y = canvas.height;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    }

    animate();
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 opacity-30" />;
}
