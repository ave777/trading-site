"use client";

import Background from "../components/Background";
import Hero from "../components/Hero";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">

      <Background />


      <div className="flex min-h-screen items-center justify-center px-6 py-12">
        <Hero />
      </div>

    </main>
  );
}