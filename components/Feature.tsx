import React from 'react'

const Feature = () => {
  return (
    <section id="features" className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            {/* Heading */}
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Everything you need</h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Powerful features to help you manage your projects efficiently
              </p>
            </div>
    
            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div
                className="feature-card rounded-2xl p-8 border"
                style={{
                  backgroundColor: "rgba(20, 20, 35, 0.6)",
                  borderColor: "rgba(203, 60, 60, 0.2)",
                }}
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-500/20 to-red-600/20 flex items-center justify-center mb-6">
                  <svg
                    className="w-7 h-7 text-red-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 id="feature-1-title" className="text-xl font-semibold mb-3">
                  Lightning Fast
                </h3>
                <p className="text-gray-400">
                  Optimized installation with intelligent caching and parallel
                  downloads for maximum speed.
                </p>
              </div>
    
              {/* Feature 2 */}
              <div
                className="feature-card rounded-2xl p-8 border"
                style={{
                  backgroundColor: "rgba(20, 20, 35, 0.6)",
                  borderColor: "rgba(203, 60, 60, 0.2)",
                }}
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-500/20 to-red-600/20 flex items-center justify-center mb-6">
                  <svg
                    className="w-7 h-7 text-red-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h3 id="feature-2-title" className="text-xl font-semibold mb-3">
                  Secure by Default
                </h3>
                <p className="text-gray-400">
                  Built-in security auditing and automatic vulnerability scanning
                  for your dependencies.
                </p>
              </div>
    
              {/* Feature 3 */}
              <div
                className="feature-card rounded-2xl p-8 border"
                style={{
                  backgroundColor: "rgba(20, 20, 35, 0.6)",
                  borderColor: "rgba(203, 60, 60, 0.2)",
                }}
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-500/20 to-red-600/20 flex items-center justify-center mb-6">
                  <svg
                    className="w-7 h-7 text-red-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                </div>
                <h3 id="feature-3-title" className="text-xl font-semibold mb-3">
                  Workspaces
                </h3>
                <p className="text-gray-400">
                  Manage multiple packages in a single repository with powerful
                  monorepo support.
                </p>
              </div>
            </div>
          </div>
        </section>
  )
}

export default Feature