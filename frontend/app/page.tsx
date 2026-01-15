"use client";

import { useState } from "react";
import { onForward, onBackward, onLeft, onRight, onStop } from "../lib/client";

type ButtonId = "up" | "down" | "left" | "right" | "stop" | null;

export default function Home() {
  const [pressed, setPressed] = useState<ButtonId>(null);

  const button = (
    id: ButtonId,
    label: string,
    onDown: () => void
  ) => (
    <button
      onMouseDown={() => {
        setPressed(id);
        onDown();
      }}
      onMouseUp={() => {
        setPressed(null);
        onStop();
      }}
      onTouchStart={() => {
        setPressed(id);
        onDown();
      }}
      onTouchEnd={() => {
        setPressed(null);
        onStop();
      }}
      className={`
        w-20 h-20 rounded-xl text-2xl font-semibold
        bg-slate-800 text-white
        transition active:bg-red-600
      `}
    >
      {label}
    </button>
  );

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-300">
      <div className="flex flex-col items-center gap-3">
        {button("up", "↑", onForward)}

        <div className="flex gap-3">
          {button("left", "←", onLeft)}
          {button("stop", "■", onStop)}
          {button("right", "→", onRight)}
        </div>

        {button("down", "↓", onBackward)}
      </div>
    </main>
  );
}
