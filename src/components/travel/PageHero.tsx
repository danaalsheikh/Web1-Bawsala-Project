interface PageHeroProps {
  title: string;
  description: string;
}

export default function PageHero({
  title,
  description,
}: PageHeroProps) {
  return (
    <section className="flex min-h-[300px] items-center justify-center bg-gradient-to-l from-[#0F4C81] to-[#2A9BB5] px-6">
      <div className="text-center text-white">
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">
          {title}
        </h1>

        <p className="mx-auto max-w-2xl text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}