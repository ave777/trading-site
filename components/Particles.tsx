"use client";

export default function Particles() {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10">
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-yellow-400 animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: "4px",
            height: "4px",
            opacity: 0.5,
            boxShadow: "0 0 10px gold",
          }}
        />
      ))}
    </div>
  );
}