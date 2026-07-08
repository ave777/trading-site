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
        flex
        items-center
        gap-4
        w-full
        rounded-2xl
        border
        border-yellow-500/20
        bg-white/5
        backdrop-blur-md
        px-5
        py-4
        transition-all
        duration-300
        hover:border-yellow-400
        hover:bg-yellow-500/10
        hover:scale-[1.02]
      "
    >
      <div
        className="
          flex
          items-center
          justify-center
          w-12
          h-12
          rounded-full
          bg-yellow-500/10
          border
          border-yellow-500/30
          text-xl
          flex-shrink-0
        "
      >
        {icon}
      </div>

      <span
        className="
          text-white
          font-semibold
          text-sm
          sm:text-base
          lg:text-lg
          leading-6
        "
      >
        {title}
      </span>
    </a>
  );
}