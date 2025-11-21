import { useEffect, useState } from "react";

export default function Clock() {
  const [time, setTime] = useState("");

  const updateClock = () => {
    const now = new Date();
    const formatted = now
      .toLocaleTimeString("en-GB", { hour12: false })
      .slice(0, 8);
    setTime(formatted);
  };

  useEffect(() => {
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-6xl font-mono tracking-widest text-cyan-400 bg-white/10 backdrop-blur-xl p-10 rounded-xl shadow-2xl border border-white/20">
      {time}
    </div>
  );
}