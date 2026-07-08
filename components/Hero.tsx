"use client";

import Image from "next/image";
import FadeIn from "./FadeIn";
import ButtonCard from "./ButtonCard";

export default function Hero() {
  return (
    <section className="relative max-w-7xl mx-auto px-6 py-10 lg:py-24">

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* Фото */}
        <FadeIn direction="left">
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
                  w-[260px]
                  sm:w-[330px]
                  lg:w-[450px]
                  h-auto
                  rounded-[30px]
                  border
                  border-yellow-500/30
                "
              />
            </div>
          </div>
        </FadeIn>

        {/* Правая часть */}
        <FadeIn direction="right">
          <div className="text-center lg:text-left">

            <div className="inline-flex border border-yellow-500 rounded-full px-4 py-2 text-yellow-400 text-xs sm:text-sm mb-6">
              PREMIUM TRADING SIGNALS
            </div>

            <h1 className="
              font-black
              leading-none
              mb-6
              text-4xl
              sm:text-5xl
              lg:text-7xl
            ">
              ТРЕЙДИНГ-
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
              Получай торговые сигналы,
              <br />
              аналитику рынка и идеи
              <br />
              каждый день.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-10">

              <div className="rounded-2xl border border-yellow-500/20 bg-white/5 p-5">
                <div className="text-2xl font-bold text-yellow-400">
                  24/7
                </div>
                <div className="text-sm text-gray-400">
                  Signals
                </div>
              </div>

              <div className="rounded-2xl border border-yellow-500/20 bg-white/5 p-5">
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
                title="МОЙ TELEGRAM-КАНАЛ"
                icon="📲"
                href="https://t.me/sefxver"
              />

              <ButtonCard
                title="БЕСПЛАТНЫЙ ПРЕМИУМ-КАНАЛ"
                icon="⭐"
                href="https://t.me/tradamr_chbot"
              />

              <ButtonCard
                title="БРОКЕР"
                icon="💹"
                href="https://portal.fortuneprime.com/getview?view=register&token=0xS50D"
              />

            </div>

          </div>
        </FadeIn>

      </div>

    </section>
  );
}