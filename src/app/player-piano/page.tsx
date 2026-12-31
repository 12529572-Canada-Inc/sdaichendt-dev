import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";

const title = "Player Piano: “The Review” (first cut) — Shawn Daichendt";
const description =
  "Watch the work-in-progress first cut of “The Review”, a six-minute animated short set in a city run by an AI that doesn't make mistakes.";
const poster = {
  url: "/player-piano/poster.jpg",
  width: 1280,
  height: 720,
  alt: "Paul Proteus on the bridge, his face lit amber on one side and slate on the other",
};

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://sdaichendt.dev/player-piano",
    siteName: "sdaichendt.dev",
    type: "website",
    images: [poster],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [poster],
  },
};

const stills = [
  {
    src: "/player-piano/bicycle.jpg",
    alt: "A grey-haired man crouched beside a bicycle in warm light, working on its chain",
    caption: "The bicycle memory",
  },
  {
    src: "/player-piano/desk.jpg",
    alt: "Paul writing in a paper notebook at night beside a small amber lamp",
    caption: "Paul's desk, night",
  },
  {
    src: "/player-piano/message.jpg",
    alt: "A glass pane showing an unread message from E. Finnerty, four months old",
    caption: "The unread message",
  },
];

const shorts = [
  { title: "The Review", status: "First cut, above" },
  { title: "The Bridge", status: "Script written, artwork next" },
  { title: "Bud's Best Invention", status: "Script written" },
  { title: "The Ambassador's First Question", status: "Planned" },
  { title: "Signal", status: "Planned" },
];

export default function PlayerPianoPage() {
  return (
    <div className="min-h-screen bg-[#0f0f13] text-white flex flex-col">
      <header className="max-w-6xl mx-auto w-full px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="font-bold text-lg tracking-tight text-white hover:text-cyan-400 transition-colors"
        >
          sd<span className="text-cyan-400">.</span>dev
        </Link>
        <Link
          href="/#projects"
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={16} />
          All projects
        </Link>
      </header>

      <main className="flex-1 px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Player Piano: “The Review”</h1>
          <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mb-8">
            New Ilium, 2029. ORACLE runs the economy, and it doesn&apos;t make mistakes. Paul Proteus
            helped build it. Today is his annual review, his score is 97.1, and he wants to know what
            happened to the other 2.9 points.
          </p>

          <video
            className="w-full aspect-video rounded-2xl border border-white/10 bg-black"
            controls
            playsInline
            preload="none"
            poster={poster.url}
            width={1280}
            height={720}
            aria-label="“The Review”, first cut, 5 minutes 59 seconds"
          >
            <source src="/player-piano/s01-the-review-first-cut.mp4" type="video/mp4" />
            <track
              src="/player-piano/s01-the-review.en.vtt"
              kind="captions"
              srcLang="en"
              label="English"
            />
            <a href="/player-piano/s01-the-review-first-cut.mp4">Download “The Review” (MP4)</a>
          </video>

          <p className="mt-5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-5 py-4 text-sm leading-relaxed text-amber-100">
            <strong className="font-semibold">This is a work in progress.</strong> Six of the 19 shots
            are animated so far, and the rest are still images. The music and the voices of Shepherd,
            the apartment and the lobby are temporary.
          </p>

          <section className="mt-16">
            <h2 className="text-2xl font-bold mb-6">Stills</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {stills.map((still) => (
                <figure key={still.src}>
                  <Image
                    src={still.src}
                    alt={still.alt}
                    width={1200}
                    height={673}
                    sizes="(min-width: 896px) 285px, (min-width: 640px) 33vw, 100vw"
                    className="w-full aspect-video object-cover rounded-xl border border-white/10"
                  />
                  <figcaption className="mt-2 text-sm text-gray-400">{still.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="mt-16">
            <h2 className="text-2xl font-bold mb-6">The five shorts</h2>
            <ol className="divide-y divide-white/10 border-y border-white/10">
              {shorts.map((short, i) => (
                <li key={short.title} className="flex items-baseline gap-4 py-3">
                  <span className="text-gray-500 tabular-nums">{i + 1}</span>
                  <span className="flex flex-1 flex-col sm:flex-row sm:justify-between sm:gap-4">
                    <span className="font-medium">{short.title}</span>
                    <span className="text-sm text-gray-400">{short.status}</span>
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-16 max-w-2xl text-sm leading-relaxed text-gray-400">
            <h2 className="text-2xl font-bold text-white mb-4">Credits</h2>
            <p>
              A project by Shawn Daichendt, made with AI tools: Midjourney for the images, Runway and
              Seedance for the animation, and ElevenLabs for the voices of Paul and ORACLE.
            </p>
            <p className="mt-3">
              Based on the novel <cite>Player Piano</cite> by Kurt Vonnegut (1952). This is an
              independent, unofficial adaptation. It is not affiliated with or endorsed by the
              Vonnegut estate.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
