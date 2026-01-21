import Hero from "@/components/Hero";

// helper to generate particles on the server
function Particles() {
  return (
    <div
      id="particles"
      className="absolute inset-0 pointer-events-none"
    >
      {Array.from({ length: 30 }).map((_, i) => {
        const size = Math.floor(Math.random() * 6) + 2;
        const colors = ["#cb3c3c", "#8b2a2a", "#ffffff"];
        const color = colors[i % colors.length];

        return (
          <span
            key={i}
            className="particle"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              background: color,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 20}s`,
            }}
          />
        );
      })}
    </div>
  );
}

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        {/* Glow orbs */}
        <div className="glow-orb bg-red-500 top-[10%] left-[10%] w-100 h-100" />
        <div
          className="glow-orb bg-red-900 top-[60%] right-[10%] w-75 h-75"
          style={{ animationDelay: "-4s" }}
        />
        <div
          className="glow-orb bg-red-500 bottom-[20%] left-[30%] w-62.5 h-62.5"
          style={{ animationDelay: "-2s" }}
        />
      </div>

      {/* Particles (SSR) */}
      <Particles />

      {/* Hero */}
      <Hero />
    </main>
  );
}
