import { Button } from "@/components/ui/button";
import { Search, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] w-full overflow-hidden bg-slate-900">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-sky-950" />
      {/* Decorative circles */}
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl" />

      <div className="relative mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
        {/* Eyebrow */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1.5 text-sm font-medium text-sky-300">
          <Sparkles className="h-3.5 w-3.5" />
          AI-Powered Travel Planning
        </div>

        {/* Headline */}
        <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-7xl">
          Your Dream{" "}
          <span className="text-sky-400">Cruise</span>
          <br />
          Starts Here
        </h1>

        <p className="mb-10 max-w-xl text-base text-slate-400 sm:text-lg">
          Let our AI find the perfect voyage for you — from Mediterranean sunsets
          to Caribbean adventures. Thousands of itineraries, one perfect match.
        </p>

        {/* Search bar */}
        <div className="mb-8 w-full max-w-lg">
          <div className="flex overflow-hidden rounded-xl bg-white shadow-lg shadow-black/20">
            <div className="flex flex-1 items-center gap-2 px-4">
              <Search className="h-4 w-4 shrink-0 text-slate-400" />
              <input
                type="text"
                placeholder="Where do you want to sail?"
                className="flex-1 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
            </div>
            <Button className="m-1.5 bg-sky-500 text-white hover:bg-sky-600">
              Explore
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 text-center">
          {[
            { value: "150+", label: "Destinations" },
            { value: "500+", label: "Cruise Routes" },
            { value: "50k+", label: "Happy Travelers" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
