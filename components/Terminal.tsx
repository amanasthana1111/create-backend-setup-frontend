// components/install.tsx
"use client";

const commands = [
  {
    label: "Install npm package",
    command: "npx create-backend-setup@latest",
  },
  {
    label: "Do you want to use Express?",
    command: "yes/no",
  },
  {
    label: "Start Server",
    command: "npm run server",
  },
];

export default function Terminal() {
  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text);
  };

  return (
    <section id="install" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div
          className="terminal rounded-2xl overflow-hidden border"
          style={{ borderColor: "rgba(203, 60, 60, 0.3)" }}
        >
          {/* Terminal Header */}
          <div className="flex items-center gap-2 px-4 py-3 bg-black/40 border-b border-white/5">
            <div className="terminal-dot bg-red-500" />
            <div className="terminal-dot bg-yellow-500" />
            <div className="terminal-dot bg-green-500" />
            <span className="ml-4 text-gray-500 text-sm font-mono">
              Quick Start
            </span>
          </div>

          {/* Terminal Body */}
          <div className="p-8">
            <h3 className="text-2xl font-bold mb-6">
              Get started in seconds
            </h3>

            <div className="space-y-6">
              {commands.map((item, index) => (
                <div key={index}>
                  <p className="text-gray-400 mb-2 text-sm">
                    {item.label}
                  </p>

                  <div className="flex items-center justify-between bg-black/40 rounded-lg px-4 py-3">
                    <code className="font-mono text-green-400 text-sm">
                      {item.command}
                    </code>

                    <button
                      onClick={() => copyToClipboard(item.command)}
                      className="text-gray-500 hover:text-white transition-colors"
                      aria-label="Copy command"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
