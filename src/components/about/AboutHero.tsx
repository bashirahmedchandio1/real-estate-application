"use client";

export default function AboutHero() {
  return (
    <section className="relative h-[700px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1600298881974-6be191ceeda1?w=1920&h=1080&fit=crop&q=80')`
        }}
      >
        <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/50 to-black/70" />
      </div>
      
      <div className="relative h-full flex items-center justify-center text-center px-4">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Excellence in Every Detail
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            Wonre is the pinnacle of luxury real estate in the UAE and beyond.
          </p>
        </div>
      </div>
    </section>
  );
}