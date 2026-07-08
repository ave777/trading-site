import Image from "next/image";
import ButtonCard from "./ButtonCard";

export default function Hero() {
  return (
    <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-20 items-center">

      <div className="flex justify-center">
        <div className="relative">

          <div className="absolute -inset-10 rounded-full bg-yellow-500/20 blur-[120px] animate-pulse"></div>

          <Image
            src="/mee.png"
            alt="Photo"
            width={450}
            height={700}
            priority
            className="relative rounded-[34px] border border-yellow-500/40 shadow-[0_0_120px_rgba(255,200,0,.25)] floating hover:scale-[1.02] transition duration-500"
          />

        </div>
      </div>

      <div>

       <div className="inline-flex items-center gap-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-5 py-2 text-sm text-yellow-300 mb-8 backdrop-blur-xl">
  <span className="h-2 w-2 rounded-full bg-yellow-400 animate-pulse"></span>
  PREMIUM TRADING SIGNALS
</div>

        <h1 className="text-6xl lg:text-7xl font-black leading-none mb-8 bg-gradient-to-r from-yellow-200 via-yellow-500 to-yellow-300 bg-clip-text text-transparent">
          ТРЕЙДИНГ-
          <br />
          КАНАЛ
        </h1>

        <p className="text-gray-300 text-xl leading-9 mb-10">
Получай торговые сигналы,
<br />
аналитику рынка и идеи
<br />
в Telegram каждый день.
</p>

<div className="grid grid-cols-2 gap-4 mb-12">

  <div className="rounded-2xl border border-yellow-500/20 bg-white/[0.03] backdrop-blur-xl p-5">

    <div className="text-3xl font-bold text-yellow-400">
      24/7
    </div>

    <div className="text-gray-400 mt-2">
      Signals
    </div>

  </div>

  <div className="rounded-2xl border border-yellow-500/20 bg-white/[0.03] backdrop-blur-xl p-5">

    <div className="text-3xl font-bold text-yellow-400">
      70%+
    </div>

    <div className="text-gray-400 mt-2">
      Win Rate
    </div>

  </div>

</div>

        <div className="space-y-5">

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
            title="БРОКЕР, КОТОРЫМ Я ПОЛЬЗУЮСЬ"
            href="https://portal.fortuneprime.com/getview?view=register&token=0xS50D"
          />

        </div>

      </div>

    </div>
  );
}