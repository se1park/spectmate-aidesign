import { Link } from "react-router-dom";

function App() {
  return (
    <>
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
        <div className="flex h-full grow flex-col">
          <div className="flex flex-1 justify-center px-4 sm:px-6 lg:px-8">
            <div className="flex w-full max-w-5xl flex-col">
              {/* TopNavBar */}
              <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 dark:border-b-[#232f48] px-2 sm:px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="text-primary text-2xl">
                    <svg
                      className="lucide lucide-sparkles"
                      fill="none"
                      height="1em"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      width="1em"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path>
                      <path d="M5 3v4"></path>
                      <path d="M19 17v4"></path>
                      <path d="M3 5h4"></path>
                      <path d="M17 19h4"></path>
                    </svg>
                  </div>
                  <h2 className="text-gray-900 dark:text-white text-xl font-bold">
                    Specmate
                  </h2>
                </div>
                <div className="hidden md:flex flex-1 items-center justify-end gap-8">
                  <nav className="flex items-center gap-8">
                    <Link
                      className="text-gray-600 dark:text-gray-300 text-sm font-medium hover:text-primary dark:hover:text-white"
                      to="/how-it-works"
                    >
                      How it Works
                    </Link>
                    {/* ▼▼▼ 'Features' 링크 수정 ▼▼▼ */}
                    <Link
                      className="text-gray-600 dark:text-gray-300 text-sm font-medium hover:text-primary dark:hover:text-white"
                      to="/features"
                    >
                      Features
                    </Link>
                    {/* ▲▲▲ 'Features' 링크 수정 ▲▲▲ */}
                    <Link
                      className="text-gray-600 dark:text-gray-300 text-sm font-medium hover:text-primary dark:hover:text-white"
                      to="#"
                    >
                      About Us
                    </Link>
                  </nav>
                  <Link
                    to="/build"
                    className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-colors"
                  >
                    <span className="truncate">Start Building</span>
                  </Link>
                </div>
                <button className="md:hidden flex items-center justify-center rounded-lg p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">
                  <span className="material-symbols-outlined text-2xl">menu</span>
                </button>
              </header>
              {/* HeroSection */}
              <main className="w-full">
                <div className="@container py-16 sm:py-20">
                  <div className="flex flex-col-reverse gap-10 px-4 @[960px]:flex-row @[960px]:items-center">
                    <div className="flex flex-col gap-6 text-center @[960px]:text-left @[960px]:flex-1">
                      <div className="flex flex-col gap-4">
                        <h1 className="text-4xl font-bold leading-tight tracking-tighter text-gray-900 dark:text-white sm:text-5xl lg:text-6xl">
                          Build Your Dream PC with AI
                        </h1>
                        <p className="text-base text-gray-600 dark:text-gray-300 sm:text-lg">
                          Just tell our AI what you need. We'll handle the
                          complex parts and create the perfect build for you in
                          minutes.
                        </p>
                      </div>
                      <Link
                        to="/build"
                        className="flex w-full sm:w-auto @[960px]:w-fit cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-white text-base font-bold tracking-wide hover:bg-primary/90 transition-colors"
                      >
                        <span className="truncate">
                          Start Your AI Consultation
                        </span>
                      </Link>
                    </div>
                    <div className="w-full flex-1">
                      <div className="aspect-video w-full rounded-xl bg-gray-200 dark:bg-white/10 p-2">
                        <div
                          className="h-full w-full rounded-lg bg-cover bg-center"
                          data-alt="Abstract gradient of blue and purple light streams representing AI data flow"
                          style={{
                            backgroundImage:
                              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB-hSp2bALFOrCFyQKcvmxHf-qc9UgwB460CIvPzY7rkVJysjMDHXiZH4xCFMPHS9pjwHbfEBjtJGr0P98Eot3HPE3SgKMtQ0kl7ZtWWVmeJFauGJml-1o3T66KG9lVTrsVeaRvyNuIzJqLvkYKIvuE8x6PEHM7LvI0Rg27kX8N-Lq9soJ6DGB2mkmoBWxj6oW38y7sw4dXc-L2XkIV-ghL6HG2U0-_BDd1X1lfFusgd1qwgr8Cu7oXMjuVGbmLnQFjJ6LJ1KI7Mkq-')",
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* How It Works Section */}
                <div className="px-4 py-16 sm:py-20">
                  <h2 className="text-center text-3xl font-bold leading-tight tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                    How It Works
                  </h2>
                  <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                    <div className="flex flex-1 flex-col gap-3 rounded-xl border border-gray-200 dark:border-[#324467] bg-white dark:bg-[#192233] p-6 text-center items-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <span className="material-symbols-outlined text-2xl">
                          chat
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                          Describe Your Needs
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-[#92a4c9]">
                          Explain your budget and what you'll use the PC for.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col gap-3 rounded-xl border border-gray-200 dark:border-[#324467] bg-white dark:bg-[#192233] p-6 text-center items-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <span className="material-symbols-outlined text-2xl">
                          auto_awesome
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                          Get AI Recommendations
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-[#92a4c9]">
                          Receive a personalized parts list instantly.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col gap-3 rounded-xl border border-gray-200 dark:border-[#324467] bg-white dark:bg-[#192233] p-6 text-center items-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <span className="material-symbols-outlined text-2xl">
                          shopping_cart
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                          Review & Purchase
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-[#92a4c9]">
                          Fine-tune your build and get links to buy.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* FeatureSection */}
                <div className="flex flex-col gap-10 px-4 py-16 sm:py-20 @container">
                  <div className="flex flex-col gap-4 max-w-3xl">
                    <h2 className="text-3xl font-bold leading-tight tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                      Why Build with Specmate?
                    </h2>
                    <p className="text-base text-gray-600 dark:text-gray-300">
                      Our AI-driven platform simplifies the entire process,
                      ensuring you get the best performance for your budget
                      without the headache of endless research.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="flex flex-1 flex-col gap-4 rounded-xl border border-gray-200 dark:border-[#324467] bg-white dark:bg-[#192233] p-6">
                      <span className="material-symbols-outlined text-3xl text-primary">
                        smart_toy
                      </span>
                      <div className="flex flex-col gap-1">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                          AI-Powered Personalization
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-[#92a4c9]">
                          Get recommendations tailored specifically to your
                          gaming, creative, or professional needs.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col gap-4 rounded-xl border border-gray-200 dark:border-[#324467] bg-white dark:bg-[#192233] p-6">
                      <span className="material-symbols-outlined text-3xl text-primary">
                        sell
                      </span>
                      <div className="flex flex-col gap-1">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                          Up-to-Date Market Pricing
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-[#92a4c9]">
                          Our AI constantly scans the market to find the best
                          prices for every component.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col gap-4 rounded-xl border border-gray-200 dark:border-[#324467] bg-white dark:bg-[#192233] p-6">
                      <span className="material-symbols-outlined text-3xl text-primary">
                        groups
                      </span>
                      <div className="flex flex-col gap-1">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                          For Everyone
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-[#92a4c9]">
                          Whether you're a gamer, creator, or professional, we
                          build the perfect PC for you.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col gap-4 rounded-xl border border-gray-200 dark:border-[#324467] bg-white dark:bg-[#192233] p-6">
                      <span className="material-symbols-outlined text-3xl text-primary">
                        rocket_launch
                      </span>
                      <div className="flex flex-col gap-1">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                          Simple & Fast
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-[#92a4c9]">
                          Go from idea to a complete, buyable parts list in
                          just a few minutes.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </main>
              {/* Footer */}
              <footer className="mt-20 border-t border-gray-200 dark:border-b-[#232f48]">
                <div className="flex flex-col items-center justify-between gap-6 px-4 py-8 sm:flex-row">
                  <div className="flex items-center gap-3">
                    <div className="text-primary text-xl">
                      <svg
                        className="lucide lucide-sparkles"
                        fill="none"
                        height="1em"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        width="1em"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path>
                        <path d="M5 3v4"></path>
                        <path d="M19 17v4"></path>
                        <path d="M3 5h4"></path>
                        <path d="M17 19h4"></path>
                      </svg>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      © 2024 Specmate. All rights reserved.
                    </p>
                  </div>
                  <div className="flex items-center gap-6">
                    <a
                      className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-white"
                      href="#"
                    >
                      Privacy Policy
                    </a>
                    <a
                      className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-white"
                      href="#"
                    >
                      Terms of Service
                    </a>
                  </div>
                </div>
              </footer>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;