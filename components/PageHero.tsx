import FadeIn from "@/components/FadeIn";

type PageHeroProps = {
  tagline: string;
  title: string;
  subtitle: string;
  backgroundImage: string;
};

export default function PageHero({
  tagline,
  title,
  subtitle,
  backgroundImage,
}: PageHeroProps) {
  return (
    <section className="relative pt-48 pb-24 text-white overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('${backgroundImage}')`,
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <FadeIn>
        <div className="relative z-10 container mx-auto px-6">
          <div>
            <p className="text-[#C8A45D] tracking-[0.3em] text-xs uppercase mb-6">
              {tagline}
            </p>

            <h1 className="text-5xl md:text-7xl font-serif mb-8 max-w-3xl leading-tight">
              {title}
            </h1>

            <div className="h-[1px] w-24 bg-[#C8A45D]" />

            <p className="text-gray-400 max-w-2xl mt-8 leading-relaxed text-lg">
              {subtitle}
            </p>
             <p className="text-gray-400 max-w-2xl mt-8 leading-relaxed text-lg">
              Architecture site is live on <a href="https://vidhiarchitects.in" className="text-[#C8A45D] hover:underline">vidhiarchitects.in</a> <br/>
              For Api please check <a href="https://api.vidhiarchitects.in/wp-admin" className="text-[#C8A45D] hover:underline">api.vidhiarchitects.in/wp-admin</a>
            </p>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}