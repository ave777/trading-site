type Props = {
  title: string;
  icon: string;
  href: string;
};

export default function ButtonCard({ title, icon, href }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="
        group
        relative
        block
        overflow-hidden
        rounded-3xl
        border
        border-yellow-500/30
        bg-white/[0.03]
        backdrop-blur-xl
        px-8
        py-6
        transition-all
        duration-300
        hover:-translate-y-1
        hover:scale-[1.02]
        hover:border-yellow-400
        hover:shadow-[0_0_40px_rgba(255,200,0,.25)]
      "
    >
      <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 via-transparent to-yellow-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative flex items-center gap-5">
        <div
          className="
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-full
            border
            border-yellow-500/50
            bg-yellow-500/10
            text-2xl
            transition-transform
            duration-300
            group-hover:rotate-12
            group-hover:scale-110
          "
        >
          {icon}
        </div>

        <div className="flex-1">
          <div className="text-lg font-semibold tracking-wide">
            {title}
          </div>
        </div>

        <div className="text-yellow-400 text-2xl transition-transform duration-300 group-hover:translate-x-2">
          →
        </div>
      </div>
    </a>
  );
}