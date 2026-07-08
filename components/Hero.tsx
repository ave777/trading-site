"use client";

import Image from "next/image";
import FadeIn from "./FadeIn";
import ButtonCard from "./ButtonCard";

export default function Hero() {
  return (
    <section className="relative max-w-7xl mx-auto px-5 py-10 lg:py-24">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">

        {/* Фото */}
        <FadeIn>
          <div className="flex justify-center">
            <div className="relative">

              <div className="absolute -inset-8 bg-yellow-500/15 blur-[120px] rounded-full" />

              <Image
                src="/mee.png"
                alt="AMR"
                width={450}
                height={700}
                priority
                className="
                  relative
                  w-[220px]
                  sm:w-[300px]
                  md:w-[360px]
                  lg:w-[450px]
                  h-auto
                  rounded-[30px]
                  border
                  border-yellow-500/30
                  shadow-[0_0_60px_rgba(255,200,0,.15)]
                "
              />

            </div>
          </div>
        </FadeIn>

        {/* Контент */}
        <FadeIn>
          <div className="text-center lg:text-left">

            <div className="inline-flex border border-yellow-500 rounded-full px-4 py-2 text-yellow-400 text-xs sm:text-sm mb-6">
              PREMIUM TRADING SIGNALS
            </div>

            <h1 className="
              text-3xl
              sm:text-5xl
              lg:text-7xl
              font-black
              leading-none
              mb-6
            ">
              ТРЕЙДИНГ
              <br />
              КАНАЛ
            </h1>

            <p className="
              text-gray-300
              text-base
              sm:text-lg
              lg:text-xl
              leading-8
              mb-10
            ">
              Бесплатные сигналы.
              <br />
              Аналитика рынка.
              <br />
              Более <span className="text-yellow-400 font-bold">70%+</span> успешных сделок.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-10">

              <div className="rounded-2xl border border-yellow-500/20 bg-white/5 p-5 backdrop-blur-md">
                <div className="text-2xl font-bold text-yellow-400">
                  24/7
                </div>
                <div className="text-sm text-gray-400">
                  Signals
                </div>
              </div>

              <div className="rounded-2xl border border-yellow-500/20 bg-white/5 p-5 backdrop-blur-md">
                <div className="text-2xl font-bold text-yellow-400">
                  70%+
                </div>
                <div className="text-sm text-gray-400">
                  Win Rate
                </div>
              </div>

            </div>

            <div className="space-y-4">

              <ButtonCard
                icon="📲"
                title="МОЙ TELEGRAM-КАНАЛ"
                href="https://t.me/sefxver"
              />

              <ButtonCard
                icon="⭐"
                title="БЕСПЛАТНЫЙ ПРЕМИУМ-КАНАЛ"
                href="https://t.me/tradamr_chbot"
              />

              <ButtonCard
                icon="💹"
                title="БРОКЕР"
                href="https://portal.fortuneprime.com/getview?view=register&token=0xS50D"
              />

            </div>

          </div>
        </FadeIn>

      </div>

    </section>
  );
}