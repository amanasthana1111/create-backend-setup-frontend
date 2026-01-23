"use client";
import { Space_Grotesk } from "next/font/google";
import Link from "next/link";
import { useState } from "react";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const Hero = () => {
  const [copy, setCopy] = useState(false);

  function copyToClipboard(text: string) {
    navigator.clipboard.writeText(text);
    setCopy(true);
  }

  return (
    <section className="py-12 md:py-12 px-6  mx-auto gap-20">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT */}
        <div className="left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 mb-8">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <span className={`text-sm text-red-400 ${spaceGrotesk.className}`}>
              v1.0.12 Now Available
            </span>
          </div>

          <h1
            id="main-title"
            className={`text-5xl md:text-7xl font-bold leading-tight mb-6 ${spaceGrotesk.className}`}
          >
            Build{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">
              Faster
            </span>{" "}
            Backends
          </h1>
          <p>
            Stop wasting hours on backend setup—generate a modern,
            production-ready Node.js backend with one simple command, featuring
            Express, TypeScript, Prisma, environment configuration, validation,
            and a scalable structure designed.
          </p>
          <div
            className={`flex flex-wrap gap-4 mt-4 ${spaceGrotesk.className}`}
          >
            <div
              className="btn-primary px-8 py-4 rounded-xl font-semibold text-base flex items-center gap-3 cursor-pointer bg-red-600 hover:bg-red-500"
              onClick={() => copyToClipboard("npx create-backend-setup@latest")}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <rect
                  x="9"
                  y="9"
                  width="13"
                  height="13"
                  rx="2"
                  ry="2"
                  strokeWidth={2}
                />
                <path
                  d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {copy ? "Command Copyed" : "Try Backend Setup"}
            </div>

            <Link
              className="btn-secondary px-8 py-4 rounded-xl font-semibold text-base text-gray-300 border border-red-500 hover:bg-red-600"
              href={"/Docs"}
            >
              Read the Docs
            </Link>
          </div>
          <div className="md:mt-18 mt-7 border-t">
              <div className="flex items-center justify-between">
                
              </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="right">
          <div
            className="terminal rounded-2xl overflow-hidden"
            style={{ borderColor: "rgba(203, 60, 60, 0.3)" }}
          >
            {/* Header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-black/40 border-b border-white/5">
              <div className="terminal-dot bg-red-500" />
              <div className="terminal-dot bg-yellow-500" />
              <div className="terminal-dot bg-green-500" />
              <span className="ml-4 text-gray-500 text-sm font-mono">
                terminal
              </span>
            </div>

            {/* Body */}
            <div className="p-6 font-mono text-sm">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-green-400">➜</span>
                <span className="text-blue-400">~</span>
                <span className="text-white">
                  npx create-backend-setup@latest
                </span>
              </div>

              <div className="text-gray-500 mb-2">
                <span className="text-yellow-400">npm</span>{" "}
                <span className="text-white">WARN</span> deprecated
                package@1.0.0
              </div>

              <div className="mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-green-400">✓</span>
                  <span className="text-gray-300">
                    Packages installed successfully
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <span className="text-green-400">➜</span>
                <span className="text-blue-400">~</span>
                <span className="text-white">npm run server</span>
              </div>

              <div className="text-gray-400 mb-2">
                Starting development server...
              </div>

              <div className="flex items-center gap-2">
                <span className="text-green-400">✓</span>
                <span className="text-gray-300">Server running at</span>
                <span className="text-red-400">http://localhost:3000</span>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <span className="text-green-400">➜</span>
                <span className="text-blue-400">~</span>
                <span className="text-white typing inline-block">_</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
