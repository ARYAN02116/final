import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";

const eventDetails = [
  {
    icon: "📅",
    label: "Date",
    value: "25/05/2026",
  },
  {
    icon: "⏰",
    label: "Time",
    value: "1:00 PM",
  },
  {
    icon: "📍",
    label: "Venue",
    value: "Auditorium, Block B, NIET, Plot 19",
  },
];

const invitationMoments = [
  "Memories That Stay",
  "Friendships Forever",
  "Moments To Remember",
  "New Journeys Ahead",
];

const portalCards = [
  {
    icon: "🎓",
    title: "Senior",
    text: "One last memory… one last celebration.",
    tint: "from-[#f3d9a5]/50 via-white/50 to-transparent",
    border: "hover:border-[#e9c982]",
  },
  {
    icon: "🎉",
    title: "Junior",
    text: "Energy, joy, and future memories.",
    tint: "from-[#dccbff]/55 via-[#e6f4ff]/55 to-transparent",
    border: "hover:border-[#c8b3ff]",
  },
  {
    icon: "🌸",
    title: "Faculty",
    text: "Guiding lights of our journey.",
    tint: "from-[#ffe8f0]/55 via-[#fff0e5]/55 to-transparent",
    border: "hover:border-[#ffbfd1]",
  },
];

const guidelines = [
  {
    icon: "🪪",
    title: "Carry ID Card",
    text: "Please bring your college ID for smooth entry and coordination.",
  },
  {
    icon: "👔",
    title: "Dress Neatly",
    text: "Step in with elegant, graceful, and celebration-ready attire.",
  },
  {
    icon: "🤝",
    title: "Celebrate Respectfully",
    text: "Make the day joyful, inclusive, and memorable for everyone present.",
  },
];

const floatingSymbols = [
  { icon: "🎓", className: "left-[6%] top-24 lg:top-32", delay: "0s" },
  { icon: "✨", className: "right-[10%] top-28 lg:top-40", delay: "1.2s" },
  { icon: "🎊", className: "left-[18%] bottom-28", delay: "2.1s" },
  { icon: "💫", className: "right-[18%] bottom-24", delay: "3.2s" },
  { icon: "🌙", className: "left-[44%] top-20", delay: "1.8s" },
];

const footerMessage = "Made with emotions, memories, and endless smiles…";

export default function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [invitationOpen, setInvitationOpen] = useState(false);
  const [typedText, setTypedText] = useState("");

  const sparkles = useMemo(
    () =>
      Array.from({ length: 28 }, (_, index) => ({
        id: index,
        left: `${(index * 13 + 7) % 100}%`,
        top: `${(index * 19 + 11) % 100}%`,
        size: index % 3 === 0 ? 8 : index % 2 === 0 ? 5 : 3,
        opacity: 0.22 + (index % 5) * 0.08,
        delay: `${(index % 7) * 0.55}s`,
        duration: `${5 + (index % 6)}s`,
      })),
    [],
  );

  const confetti = useMemo(
    () =>
      Array.from({ length: 24 }, (_, index) => ({
        id: index,
        left: `${(index * 9 + 3) % 100}%`,
        delay: `${(index % 8) * 0.45}s`,
        duration: `${8 + (index % 6)}s`,
        width: index % 3 === 0 ? 8 : 6,
        height: index % 2 === 0 ? 18 : 24,
        rotation: `${index * 19}deg`,
        color: ["#f3d9a5", "#dccbff", "#ffe8f0", "#e6f4ff"][index % 4],
      })),
    [],
  );

  const burstPieces = useMemo(
    () =>
      Array.from({ length: 16 }, (_, index) => ({
        id: index,
        left: `${40 + (index % 4) * 6}%`,
        top: `${38 + Math.floor(index / 4) * 8}%`,
        delay: `${index * 0.03}s`,
        color: ["#f3d9a5", "#ffe8f0", "#dccbff", "#e6f4ff"][index % 4],
        x: `${(index % 4) * 36 - 54}px`,
        y: `${Math.floor(index / 4) * 34 - 60}px`,
      })),
    [],
  );

  useEffect(() => {
    let current = 0;
    const interval = window.setInterval(() => {
      current += 1;
      setTypedText(footerMessage.slice(0, current));

      if (current >= footerMessage.length) {
        window.clearInterval(interval);
      }
    }, 55);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!invitationOpen) {
      return;
    }

    const timeout = window.setTimeout(() => {
      document.getElementById("full-invitation")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 650);

    return () => window.clearTimeout(timeout);
  }, [invitationOpen]);

  const shellStyle = {
    ["--mx" as string]: `${mousePosition.x}px`,
    ["--my" as string]: `${mousePosition.y}px`,
  } as CSSProperties;

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openInvitation = () => {
    setInvitationOpen(true);
  };

  return (
    <div
      className="premium-shell relative overflow-x-hidden"
      onMouseMove={(event) => setMousePosition({ x: event.clientX, y: event.clientY })}
      style={shellStyle}
    >
      <div className="mouse-glow" />

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="floating-orb absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#dccbff]/45 blur-[120px]" />
        <div className="floating-orb absolute right-[-5rem] top-24 h-96 w-96 rounded-full bg-[#ffe8f0]/45 blur-[140px] [animation-delay:1.2s]" />
        <div className="floating-orb absolute bottom-0 left-1/4 h-[28rem] w-[28rem] rounded-full bg-[#e6f4ff]/45 blur-[150px] [animation-delay:2.4s]" />
        <div className="fog-layer absolute inset-x-0 top-16 h-72" />
        <div className="light-ray absolute left-[8%] top-[-12%] h-[34rem] w-32 rotate-[14deg]" />
        <div className="light-ray absolute right-[12%] top-[-10%] h-[32rem] w-28 -rotate-[18deg] [animation-delay:2s]" />

        {sparkles.map((sparkle) => (
          <span
            key={sparkle.id}
            className="sparkle absolute rounded-full"
            style={{
              left: sparkle.left,
              top: sparkle.top,
              width: sparkle.size,
              height: sparkle.size,
              opacity: sparkle.opacity,
              animationDelay: sparkle.delay,
              animationDuration: sparkle.duration,
            }}
          />
        ))}

        {confetti.map((piece) => (
          <span
            key={piece.id}
            className="confetti-piece absolute top-[-10%]"
            style={{
              left: piece.left,
              width: piece.width,
              height: piece.height,
              backgroundColor: piece.color,
              animationDelay: piece.delay,
              animationDuration: piece.duration,
              transform: `rotate(${piece.rotation})`,
            }}
          />
        ))}
      </div>

      {floatingSymbols.map((symbol) => (
        <div
          key={symbol.icon + symbol.className}
          className={`pointer-events-none absolute z-10 hidden text-2xl text-[#6f5c86]/70 drop-shadow-[0_0_18px_rgba(220,203,255,0.6)] md:block ${symbol.className} floating-symbol`}
          style={{ animationDelay: symbol.delay }}
        >
          {symbol.icon}
        </div>
      ))}

      <section className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 py-20 sm:px-8 lg:px-10">
        <div className="grid w-full gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#d8c8f2] bg-white/65 px-4 py-2 text-[0.68rem] font-medium uppercase tracking-[0.38em] text-[#6c5c80] backdrop-blur-xl">
              <span className="h-2 w-2 rounded-full bg-[#e9c982] shadow-[0_0_18px_rgba(243,217,165,0.95)]" />
              School of Computer Applications Presents
            </div>

            <p className="mb-4 text-sm font-light uppercase tracking-[0.55em] text-[#7f6f95] sm:text-base">
              Invites You To
            </p>

            <h1 className="premium-title max-w-4xl text-4xl leading-[1.05] sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
              Farewell Bash 2026
            </h1>

            <p className="hero-subtext mt-6 max-w-2xl text-lg text-[#5c4f71]/85 sm:text-xl">
              Not just a farewell… it&apos;s a memory we will live forever.
            </p>

            <p className="invitation-copy mt-6 max-w-2xl text-base leading-8 text-[#6f6382] sm:text-lg">
              A night of gratitude, laughter, glowing lights, and unforgettable goodbyes —
              crafted like an opening scene from a cinematic dream.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => scrollToSection("memory-door")}
                className="cta-button"
              >
                🔥 Open The Memory Door
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("event-details")}
                className="secondary-button"
              >
                View Event Details
              </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-3 text-sm text-[#655879]">
              <span className="rounded-full border border-white/60 bg-white/60 px-4 py-2 backdrop-blur-xl">
                ✨ Cinematic Invite
              </span>
              <span className="rounded-full border border-white/60 bg-white/60 px-4 py-2 backdrop-blur-xl">
                🎓 Premium Farewell Experience
              </span>
              <span className="rounded-full border border-white/60 bg-white/60 px-4 py-2 backdrop-blur-xl">
                💌 Interactive Memory Reveal
              </span>
            </div>
          </div>

          <div className="relative z-10">
            <div className="glass-panel details-card relative overflow-hidden rounded-[2rem] p-6 sm:p-8">
              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/70 px-4 py-2 text-[0.68rem] uppercase tracking-[0.38em] text-[#6c5c80]">
                <span>🎬</span>
                Cinematic Entrance Card
              </div>

              <h2 className="section-heading text-2xl text-[#302545] sm:text-3xl">
                An evening wrapped in sparkle, soft light, and beautiful beginnings.
              </h2>

              <p className="invitation-copy mt-4 max-w-lg text-base leading-8 text-[#6f6382]">
                From floating caps to glowing glass panels, every interaction is designed to
                feel like a luxurious invitation to your final chapter on campus.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {eventDetails.map((detail) => (
                  <div
                    key={detail.label}
                    className="rounded-[1.6rem] border border-white/70 bg-white/70 p-4 shadow-[0_20px_60px_rgba(166,148,194,0.18)] backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:bg-white/85"
                  >
                    <div className="text-2xl">{detail.icon}</div>
                    <p className="mt-3 text-xs uppercase tracking-[0.32em] text-[#8e7ea3]">
                      {detail.label}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#3c3150]">{detail.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-[1.6rem] border border-[#f3d9a5]/55 bg-gradient-to-br from-[#fdf5e4] via-white/70 to-transparent p-5">
                <p className="text-xs uppercase tracking-[0.4em] text-[#bc9650]">Moodboard</p>
                <p className="invitation-copy mt-3 text-base leading-7 text-[#6f6382]">
                  Like a Netflix opening, an Apple event keynote, and a luxury celebration card
                  folded into one unforgettable digital invitation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="event-details" className="relative mx-auto max-w-6xl px-6 py-10 sm:px-8 lg:px-10">
        <div className="glass-panel float-card rounded-[2rem] p-6 sm:p-8 lg:p-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-kicker">Event Details</p>
            <h2 className="section-heading mt-4 text-3xl text-[#302545] sm:text-4xl">
              The celebration begins with one luminous invitation.
            </h2>
            <p className="invitation-copy mx-auto mt-4 max-w-2xl text-base leading-8 text-[#6f6382] sm:text-lg">
              Save the date, arrive with grace, and let the evening unfold with golden glow,
              heartfelt goodbyes, and the promise of new beginnings.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {eventDetails.map((detail) => (
              <div
                key={detail.label + "-main"}
                className="group rounded-[1.75rem] border border-white/65 bg-white/70 p-5 text-center backdrop-blur-2xl transition duration-500 hover:-translate-y-2 hover:scale-[1.01] hover:border-[#dbc8ff] hover:bg-white/88"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/70 bg-white/85 text-3xl shadow-[0_0_35px_rgba(220,203,255,0.16)] transition duration-500 group-hover:shadow-[0_0_45px_rgba(243,217,165,0.32)]">
                  {detail.icon}
                </div>
                <p className="mt-4 text-xs uppercase tracking-[0.4em] text-[#8e7ea3]">
                  {detail.label}
                </p>
                <p className="mt-3 text-lg leading-7 text-[#3c3150]">{detail.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="memory-door" className="relative mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-10">
        <div className={`reveal-rays ${invitationOpen ? "active" : ""}`} aria-hidden="true">
          <span className="reveal-ray left-[20%]" />
          <span className="reveal-ray left-[48%]" />
          <span className="reveal-ray left-[72%]" />
        </div>

        <div className="mx-auto max-w-3xl text-center">
          <p className="section-kicker">Ultra Premium Invitation Experience</p>
          <h2 className="section-heading mt-4 text-3xl text-[#302545] sm:text-5xl">
            A special invitation awaits… floating between memory and magic.
          </h2>
          <p className="invitation-copy mx-auto mt-4 max-w-2xl text-base leading-8 text-[#6f6382] sm:text-lg">
            Touch the envelope. Let it open in a burst of sparkles, blurred depth, and warm
            golden light — just like a cinematic reveal scene.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
          <div className="glass-panel relative overflow-hidden rounded-[2rem] p-6 sm:p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(243,217,165,0.24),_transparent_55%)]" />
            <div className="relative z-10 text-center">
              <p className="text-xs uppercase tracking-[0.4em] text-[#8e7ea3]">
                ✉️ A Special Invitation Awaits…
              </p>

              <div className="envelope-scene mt-8">
                <button
                  type="button"
                  className={`premium-envelope ${invitationOpen ? "open" : ""}`}
                  onClick={openInvitation}
                >
                  <span className="sr-only">Open Invitation</span>
                  <span className="envelope-back" />
                  <span className="envelope-letter">
                    <span className="text-[0.65rem] uppercase tracking-[0.45em] text-[#6f5c86]">
                      Farewell Bash 2026
                    </span>
                    <span className="mt-4 block text-lg text-[#2f203d] sm:text-xl">
                      Every ending is a beautiful beginning.
                    </span>
                  </span>
                  <span className="envelope-front" />
                  <span className="envelope-flap" />
                </button>
              </div>

              <button type="button" onClick={openInvitation} className="cta-button mt-8">
                🔥 Open Invitation
              </button>

              <p className="invitation-copy mt-4 text-sm leading-7 text-[#7a6c8f] sm:text-base">
                Smooth envelope opening • Golden sparkle burst • Confetti slow motion • Soft
                cinematic reveal
              </p>
            </div>

            {invitationOpen && (
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {burstPieces.map((piece) => (
                  <span
                    key={piece.id}
                    className="burst-piece absolute rounded-full"
                    style={{
                      left: piece.left,
                      top: piece.top,
                      backgroundColor: piece.color,
                      animationDelay: piece.delay,
                      ["--burst-x" as string]: piece.x,
                      ["--burst-y" as string]: piece.y,
                    } as CSSProperties}
                  />
                ))}
              </div>
            )}
          </div>

          <div
            id="full-invitation"
            className={`premium-invite-card glass-panel rounded-[2rem] p-7 sm:p-9 ${
              invitationOpen ? "revealed" : ""
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="section-kicker">Welcome To Farewell Bash 2026</p>
                <h3 className="section-heading mt-3 text-3xl text-[#302545] sm:text-4xl">
                  Every ending is a beautiful beginning.
                </h3>
              </div>

              <button
                type="button"
                className="secondary-button"
                onClick={() => scrollToSection("portals")}
              >
                🔥 Join Celebration
              </button>
            </div>

            <div className="invitation-copy mt-6 space-y-5 text-base leading-8 text-[#5d526f] sm:text-lg">
              <p>Dear Students &amp; Faculty,</p>
              <p>
                Let&apos;s celebrate memories, friendships, laughter, and success together in a
                farewell evening designed to honor every smile, every bond, and every new path
                ahead.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {invitationMoments.map((item) => (
                <div
                  key={item}
                  className="rounded-[1.35rem] border border-white/65 bg-white/70 px-4 py-4 text-base text-[#3c3150] backdrop-blur-xl"
                >
                  ✨ {item}
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {eventDetails.map((detail) => (
                <div
                  key={detail.label + "-invite"}
                  className="rounded-[1.35rem] border border-white/65 bg-white/72 p-4 backdrop-blur-xl"
                >
                  <p className="text-xs uppercase tracking-[0.38em] text-[#8e7ea3]">{detail.label}</p>
                  <p className="mt-3 text-base leading-7 text-[#3c3150]">
                    {detail.icon} {detail.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-[1.6rem] border border-[#f3d9a5]/50 bg-gradient-to-br from-[#fff6e8] via-white/70 to-transparent p-5">
              <p className="text-sm uppercase tracking-[0.32em] text-[#bc9650]">Invited By</p>
              <p className="section-heading mt-3 text-2xl text-[#302545]">School of Computer Applications</p>
            </div>
          </div>
        </div>
      </section>

      <section id="portals" className="relative mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="section-kicker">Invitation Portals</p>
          <h2 className="section-heading mt-4 text-3xl text-[#302545] sm:text-5xl">
            Three hearts of the same celebration.
          </h2>
          <p className="invitation-copy mx-auto mt-4 max-w-2xl text-base leading-8 text-[#6f6382] sm:text-lg">
            For seniors, juniors, and faculty — each portal glows with its own tone, while
            belonging to one shared memory.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {portalCards.map((portal) => (
            <article
              key={portal.title}
              className={`portal-card glass-panel group relative overflow-hidden rounded-[2rem] border border-white/65 p-7 transition duration-500 ${portal.border}`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${portal.tint} opacity-80 transition duration-500 group-hover:opacity-100`}
              />
              <div className="portal-shine" />

              <div className="relative z-10">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/70 bg-white/75 text-3xl backdrop-blur-xl">
                  {portal.icon}
                </div>
                <p className="text-xs uppercase tracking-[0.4em] text-[#8e7ea3]">Portal</p>
                <h3 className="section-heading mt-3 text-3xl text-[#302545]">{portal.title}</h3>
                <p className="invitation-copy mt-4 text-base leading-8 text-[#6f6382]">
                  {portal.text}
                </p>
                <div className="mt-8 flex items-center gap-2 text-sm uppercase tracking-[0.28em] text-[#7e7093]">
                  <span className="h-px flex-1 bg-[#d8c8f2]" />
                  Glow Beyond Goodbye
                  <span className="h-px flex-1 bg-[#d8c8f2]" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-5xl px-6 py-12 sm:px-8 lg:px-10">
        <div className="glass-panel rounded-[2rem] p-7 sm:p-9">
          <div className="text-center">
            <p className="section-kicker">Important Guidelines</p>
            <h2 className="section-heading mt-4 text-3xl text-[#302545] sm:text-4xl">
              Enter the evening with elegance and warmth.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {guidelines.map((item) => (
              <div
                key={item.title}
                className="rounded-[1.7rem] border border-white/65 bg-white/70 p-6 text-center backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:bg-white/88"
              >
                <div className="text-4xl">{item.icon}</div>
                <h3 className="section-heading mt-4 text-2xl text-[#302545]">{item.title}</h3>
                <p className="invitation-copy mt-3 text-base leading-7 text-[#6f6382]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="relative mx-auto max-w-6xl px-6 pb-16 pt-12 text-center sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-white/65 bg-white/65 px-6 py-10 shadow-[0_25px_90px_rgba(166,148,194,0.22)] backdrop-blur-2xl">
          <p className="quote-line text-xl text-[#3c3150] sm:text-2xl">
            “Some journeys end… but memories stay forever.”
          </p>
          <p className="mt-6 text-sm uppercase tracking-[0.42em] text-[#8a7c9f]">
            School of Computer Applications
          </p>
          <p className="mt-4 text-base text-[#5f536f]">Website Created by Aryan Raj ❤️</p>
          <p className="footer-typing mt-6 text-sm text-[#bc9650] sm:text-base" aria-live="polite">
            {typedText}
            <span className="typing-caret">|</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
