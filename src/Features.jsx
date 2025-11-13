import { Link } from 'react-router-dom';

function Features() {
  return (
    <>
      <div className="relative flex min-h-screen w-full flex-col">
        <header className="sticky top-0 z-50 flex items-center justify-center border-b border-gray-200/50 dark:border-white/10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm">
          <nav className="flex items-center justify-between w-full max-w-5xl px-4 py-3 mx-auto">
            <Link
              className="flex items-center gap-4 text-slate-900 dark:text-white"
              to="/"
            >
              <div className="size-6 text-primary">
                <svg
                  fill="none"
                  viewBox="0 0 48 48"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z"
                    fill="currentColor"
                  ></path>
                </svg>
              </div>
              <h1 className="text-lg font-bold tracking-tight">Specmate</h1>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link
                className="text-sm font-medium text-slate-800 dark:text-gray-300 hover:text-primary dark:hover:text-white transition-colors"
                to="/how-it-works"
              >
                How It Works
              </Link>
              <Link
                className="text-sm font-bold text-primary dark:text-white"
                to="/features"
              >
                Features
              </Link>
              <Link
                className="text-sm font-medium text-slate-800 dark:text-gray-300 hover:text-primary dark:hover:text-white transition-colors"
                to="#"
              >
                About Us
              </Link>
            </div>
            <div className="hidden md:flex items-center gap-4">
              <Link
                className="text-sm font-medium text-slate-800 dark:text-gray-300 hover:text-primary dark:hover:text-white transition-colors"
                to="#"
              >
                Log In
              </Link>
              <Link
                className="flex items-center justify-center h-9 px-4 overflow-hidden text-sm font-bold text-white transition-colors rounded-lg cursor-pointer bg-primary hover:bg-primary/90"
                to="#"
              >
                <span className="truncate">Sign Up</span>
              </Link>
            </div>
          </nav>
        </header>
        <main className="flex flex-col items-center w-full px-4 py-16 sm:py-24">
          <div className="flex flex-col w-full max-w-5xl gap-16 md:gap-24">
            <section className="flex flex-col gap-8">
              <div className="flex flex-col gap-2 text-center">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Why Choose Specmate?
                </h2>
                <p className="text-slate-700 dark:text-gray-300 max-w-2xl mx-auto">
                  From personalized recommendations to guaranteed compatibility,
                  our AI-driven platform simplifies the entire PC building
                  process.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="flex flex-col gap-3 p-5 transition-colors border rounded-xl border-gray-200/80 dark:border-white/10 bg-white/50 dark:bg-white/5 hover:border-primary/50 dark:hover:border-primary/50">
                  <span
                    className="material-symbols-outlined text-primary"
                    style={{ fontSize: '28px' }}
                  >
                    chat
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      Personalized AI Chat
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-gray-400">
                      Our AI understands your needs through natural conversation
                      to suggest the perfect components for you.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-3 p-5 transition-colors border rounded-xl border-gray-200/80 dark:border-white/10 bg-white/50 dark:bg-white/5 hover:border-primary/50 dark:hover:border-primary/50">
                  <span
                    className="material-symbols-outlined text-primary"
                    style={{ fontSize: '28px' }}
                  >
                    verified_user
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      Guaranteed Compatibility
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-gray-400">
                      The AI ensures all selected parts work together seamlessly,
                      eliminating frustrating compatibility issues.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-3 p-5 transition-colors border rounded-xl border-gray-200/80 dark:border-white/10 bg-white/50 dark:bg-white/5 hover:border-primary/50 dark:hover:border-primary/50">
                  <span
                    className="material-symbols-outlined text-primary"
                    style={{ fontSize: '28px' }}
                  >
                    price_check
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      Real-Time Price Comparison
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-gray-400">
                      We automatically scan multiple online retailers to find you
                      the best deals and save you money.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-3 p-5 transition-colors border rounded-xl border-gray-200/80 dark:border-white/10 bg-white/50 dark:bg-white/5 hover:border-primary/50 dark:hover:border-primary/50">
                  <span
                    className="material-symbols-outlined text-primary"
                    style={{ fontSize: '28px' }}
                  >
                    share
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      Share Your Build
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-gray-400">
                      Easily share your final parts list with friends for
                      feedback or on social media to show off your build.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-3 p-5 transition-colors border rounded-xl border-gray-200/80 dark:border-white/10 bg-white/50 dark:bg-white/5 hover:border-primary/50 dark:hover:border-primary/50">
                  <span
                    className="material-symbols-outlined text-primary"
                    style={{ fontSize: '28px' }}
                  >
                    rule
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      Step-by-Step Guidance
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-gray-400">
                      From picking parts to assembly, our AI provides clear
                      instructions, making the build process easy for beginners.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-3 p-5 transition-colors border rounded-xl border-gray-200/80 dark:border-white/10 bg-white/50 dark:bg-white/5 hover:border-primary/50 dark:hover:border-primary/50">
                  <span
                    className="material-symbols-outlined text-primary"
                    style={{ fontSize: '28px' }}
                  >
                    trending_up
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      Performance Benchmarks
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-gray-400">
                      See how your build will perform in your favorite games and
                      applications with estimated benchmark data.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-3 p-5 transition-colors border rounded-xl border-gray-200/80 dark:border-white/10 bg-white/50 dark:bg-white/5 hover:border-primary/50 dark:hover:border-primary/50">
                  <span
                    className="material-symbols-outlined text-primary"
                    style={{ fontSize: '28px' }}
                  >
                    lightbulb
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      AI Upgrade Suggestions
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-gray-400">
                      Already have a PC? Our AI can analyze your current specs
                      and recommend the most impactful upgrades.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-3 p-5 transition-colors border rounded-xl border-gray-200/80 dark:border-white/10 bg-white/50 dark:bg-white/5 hover:border-primary/50 dark:hover:border-primary/50">
                  <span
                    className="material-symbols-outlined text-primary"
                    style={{ fontSize: '28px' }}
                  >
                    shopping_cart
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      One-Click Purchase
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-gray-400">
                      Add all your components to a cart on your preferred
                      retailer's site with a single click.
                    </p>
                  </div>
                </div>
              </div>
            </section>
            <section className="p-10 text-center bg-gray-100 rounded-xl dark:bg-white/5">
              <div className="flex flex-col items-center gap-6">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Ready to Build Your Perfect PC?
                </h2>
                <p className="max-w-xl text-slate-700 dark:text-gray-300">
                  Let our AI guide you through a seamless and intelligent
                  building experience. Get started now and see what's possible.
                </p>
                <Link
                  to="/build"
                  className="flex items-center justify-center h-12 px-5 overflow-hidden text-base font-bold text-white transition-colors rounded-lg cursor-pointer bg-primary hover:bg-primary/90 min-w-[84px] max-w-[480px]"
                >
                  <span className="truncate">Start Your AI Consultation</span>
                </Link>
              </div>
            </section>
          </div>
        </main>
        <footer className="flex justify-center w-full py-8 border-t border-gray-200/50 dark:border-white/10">
          <div className="flex flex-col items-center justify-between w-full max-w-5xl gap-4 px-4 sm:flex-row">
            <p className="text-sm text-slate-600 dark:text-gray-400">
              © 2024 Specmate. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a
                className="text-sm text-slate-600 dark:text-gray-400 hover:text-primary dark:hover:text-white"
                href="#"
              >
                Terms of Service
              </a>
              <a
                className="text-sm text-slate-600 dark:text-gray-400 hover:text-primary dark:hover:text-white"
                href="#"
              >
                Privacy Policy
              </a>
              <a
                className="text-sm text-slate-600 dark:text-gray-400 hover:text-primary dark:hover:text-white"
                href="#"
              >
                Contact
              </a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

export default Features;