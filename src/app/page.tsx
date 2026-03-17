import Nav from "@/components/Nav";
import HeroSection from "@/components/HeroSection";
import CruiseCard, { CruiseCardProps } from "@/components/CruiseCard";
import AIAssistant from "@/components/AIAssistant";
import Footer from "@/components/Footer";

const FEATURED_CRUISES: CruiseCardProps[] = [
  {
    destination: "Greek Isles & Santorini Discovery",
    region: "Mediterranean, Europe",
    duration: "10 nights",
    price: 1899,
    rating: 4.9,
    reviewCount: 312,
    badge: "Featured",
    imageSrc: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800",
    imageAlt: "Santorini, Greece",
  },
  {
    destination: "Caribbean Highlights: Jamaica & Cozumel",
    region: "Western Caribbean",
    duration: "7 nights",
    price: 1199,
    rating: 4.7,
    reviewCount: 528,
    badge: "Best Value",
    imageSrc: "https://images.unsplash.com/photo-1548574505-5e239809ee19?w=800",
    imageAlt: "Caribbean beach",
  },
  {
    destination: "Alaska Wilderness Expedition",
    region: "Pacific Northwest, USA",
    duration: "14 nights",
    price: 3299,
    rating: 4.8,
    reviewCount: 195,
    badge: "New",
    imageSrc: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
    imageAlt: "Alaska glacier wilderness",
  },
  {
    destination: "Norwegian Fjords & Northern Lights",
    region: "Scandinavia, Europe",
    duration: "12 nights",
    price: 2799,
    rating: 4.9,
    reviewCount: 147,
    imageSrc: "https://images.unsplash.com/photo-1601439678777-b2b3c56fa627?w=800",
    imageAlt: "Norwegian fjord",
  },
  {
    destination: "Bali & Southeast Asia Discovery",
    region: "Asia Pacific",
    duration: "15 nights",
    price: 2499,
    rating: 4.6,
    reviewCount: 284,
    imageSrc: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
    imageAlt: "Bali, Indonesia",
  },
  {
    destination: "Transatlantic: Lisbon to New York",
    region: "Atlantic Crossing",
    duration: "18 nights",
    price: 4199,
    rating: 4.8,
    reviewCount: 93,
    badge: "Luxury",
    imageSrc: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800",
    imageAlt: "Lisbon, Portugal",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Nav />
      <main>
        <HeroSection />

        {/* Featured Cruises */}
        <section id="cruises" className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10 flex items-end justify-between">
              <div>
                <p className="mb-1 text-sm font-medium uppercase tracking-wider text-sky-500">
                  Handpicked for You
                </p>
                <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
                  Featured Cruises
                </h2>
              </div>
              <a
                href="#"
                className="hidden text-sm font-medium text-sky-500 hover:text-sky-600 sm:block"
              >
                View all →
              </a>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURED_CRUISES.map((cruise) => (
                <CruiseCard key={cruise.destination} {...cruise} />
              ))}
            </div>

            <div className="mt-8 text-center sm:hidden">
              <a href="#" className="text-sm font-medium text-sky-500">
                View all cruises →
              </a>
            </div>
          </div>
        </section>

        <AIAssistant />
      </main>
      <Footer />
    </div>
  );
}
