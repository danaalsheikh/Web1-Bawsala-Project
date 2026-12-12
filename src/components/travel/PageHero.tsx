interface PageHeroProps {
  title: string;
  description: string;
  image: string;
}

export default function PageHero({
  title,
  description,
  image,
}: PageHeroProps) {
  return (
    <section
      className="relative flex min-h-[350px] items-center justify-center bg-cover bg-center px-6"
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative text-center text-white">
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