import Image from "next/image";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { Button } from "@/components/Button";

// ponytail: CSS fan of existing screenshots; swap for one merged /images/hero.png if you make one
const phones = [
  { src: "/images/projects/fitness-app-1.png", alt: "SDT fitness app home screen", className: "-rotate-[8deg] translate-x-10 translate-y-6" },
  { src: "/images/projects/focustrace-1.png", alt: "FocusTrace usage bubbles dashboard", className: "z-10 scale-110" },
  { src: "/images/projects/focustrace-3.png", alt: "FocusTrace app restrictions screen", className: "rotate-[8deg] -translate-x-10 translate-y-6" }
];

export function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
      <div>
        <p className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-rose">
          <MapPin aria-hidden size={16} /> Edinburgh · open to UK roles
        </p>
        <h1 className="font-display text-5xl font-semibold leading-tight text-charcoal sm:text-6xl lg:text-7xl">
          Stepan Demianenko
        </h1>
        <p className="mt-6 max-w-2xl text-2xl font-semibold leading-snug text-charcoal sm:text-3xl">
          Graduate Software Engineer building Android apps and backend APIs.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/projects">
            View Projects <ArrowRight aria-hidden size={18} />
          </Button>
          <Button href="/cv/software-engineer-cv.pdf" variant="ghost" download>
            <Download aria-hidden size={18} /> Download CV
          </Button>
        </div>
      </div>
      <div className="flex justify-center py-6" aria-label="App screenshots">
        {phones.map((phone) => (
          <div
            key={phone.src}
            className={`relative aspect-[9/19.5] w-1/3 max-w-[120px] sm:max-w-[180px] overflow-hidden rounded-[1.6rem] border-4 border-charcoal bg-charcoal shadow-card ${phone.className}`}
          >
            <Image src={phone.src} alt={phone.alt} fill sizes="180px" className="object-cover object-top" priority />
          </div>
        ))}
      </div>
    </section>
  );
}
