"use client";

import { useEffect, useState } from "react";
import confetti from "canvas-confetti";

export default function Page() {
  const prompts = [
    "Dearest Baobei, will you be my Valentine?",
    "Are you sure? 😢",
    "Really really sure?",
    "Think again 🥺",
    "Last chance...",
  ];

  const [promptIndex, setPromptIndex] = useState(0);
  const [noClicks, setNoClicks] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [yesSize, setYesSize] = useState(1);
  const [success, setSuccess] = useState(false);

  const startGif =
    "https://64.media.tumblr.com/8d2c88bbf3fd2346708fea089c78526b/tumblr_inline_o5aai1s4B81rb184i_500.gif";

  const beggingGif =
    "https://media.tenor.com/vE_i60ZY2XkAAAAM/spongebob-squarepants-begging.gif";

  const successGif =
    "https://media.tenor.com/j2bWpmXW2IkAAAAM/bond-spectre.gif";

  const fireConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
    });

    // extra burst
    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 100,
        origin: { y: 0.5 },
      });
    }, 300);
  };

  const handleYes = () => {
    fireConfetti();
    setSuccess(true);
  };

  const moveNoButton = () => {
    const randomX = Math.random() * 200 - 100;
    const randomY = Math.random() * 200 - 100;
    setNoPos({ x: randomX, y: randomY });
  };

  const handleNoClick = () => {
    setNoClicks((c) => c + 1);
    setPromptIndex((i) => Math.min(i + 1, prompts.length - 1));
    setYesSize((s) => s + 0.25);
  };

  if (success) {
    return (
      <main className="h-screen flex flex-col items-center justify-center gap-6 bg-pink-100 relative overflow-hidden">
        <Hearts />
        <img src={successGif} className="w-64 rounded-xl z-10" />
        <h1 className="text-4xl font-bold text-rose-900 z-10">
          You said YES 🎉
        </h1>
      </main>
    );
  }

  return (
    <main className="h-screen flex flex-col items-center justify-center gap-8 text-center bg-pink-100 relative overflow-hidden">
      <Hearts />

      <img
        src={noClicks === 0 ? startGif : beggingGif}
        className="w-64 rounded-xl z-10"
      />

      <h1 className="text-3xl text-rose-900 font-bold z-10">
        {prompts[promptIndex]}
      </h1>

      <div className="flex gap-8 relative z-10">
        <button
          onClick={handleYes}
          style={{ transform: `scale(${yesSize})` }}
          className="px-6 py-3 bg-green-500 text-white rounded-xl text-xl transition"
        >
          Yes
        </button>

        <button
          onMouseEnter={moveNoButton}
          onClick={handleNoClick}
          style={{
            transform: `translate(${noPos.x}px, ${noPos.y}px)`,
          }}
          className="px-6 py-3 bg-red-500 text-white rounded-xl text-xl transition-all duration-300"
        >
          No
        </button>
      </div>
    </main>
  );
}

function Hearts() {
  const [hearts, setHearts] = useState<
    { left: number; duration: number; size: number }[]
  >([]);

  useEffect(() => {
    const generated = [...Array(20)].map(() => ({
      left: Math.random() * 100,
      duration: 5 + Math.random() * 5,
      size: 20 + Math.random() * 30,
    }));
    setHearts(generated);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {hearts.map((h, i) => (
        <span
          key={i}
          className="heart"
          style={{
            left: h.left + "%",
            animationDuration: h.duration + "s",
            fontSize: h.size + "px",
          }}
        >
          💗
        </span>
      ))}

      <style jsx>{`
        .heart {
          position: absolute;
          bottom: -50px;
          animation: floatUp linear infinite;
          opacity: 0.7;
        }

        @keyframes floatUp {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-110vh);
          }
        }
      `}</style>
    </div>
  );
}
