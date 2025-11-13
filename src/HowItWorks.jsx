import { Link } from "react-router-dom";

function HowItWorks() {
  return (
    <>
      <div className="relative flex min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <header className="sticky top-0 z-50 w-full bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between whitespace-nowrap border-b border-gray-200 dark:border-white/10 h-16">
                <Link
                  to="/"
                  className="flex items-center gap-4 text-gray-800 dark:text-white"
                >
                  <div className="text-primary">
                    <svg
                      className="size-6"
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
                  <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">
                    Specmate
                  </h2>
                </Link>
                <div className="hidden md:flex flex-1 justify-center gap-9">
                  <Link
                    className="text-primary dark:text-white text-sm font-medium leading-normal transition-colors"
                    to="/how-it-works"
                  >
                    How It Works
                  </Link>
                  <Link
                    className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-white text-sm font-medium leading-normal transition-colors"
                    to="/features" // <--- 여기를 수정합니다.
                  >
                    Features
                  </Link>
                  <Link
                    className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-white text-sm font-medium leading-normal transition-colors"
                    to="#"
                  >
                    About Us
                  </Link>
                </div>
                <div className="flex items-center gap-4">
                  <Link
                    className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-white text-sm font-medium leading-normal transition-colors"
                    to="#"
                  >
                    로그인
                  </Link>
                  <Link
                    className="inline-flex items-center justify-center rounded-lg h-9 px-4 bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-colors"
                    to="#"
                  >
                    회원가입
                  </Link>
                </div>
              </div>
            </div>
          </header>
          <main className="flex-1">
            <section className="py-16 sm:py-24">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className="flex flex-col gap-6 text-center lg:text-left">
                    <h1 className="text-gray-900 dark:text-white text-4xl font-black leading-tight tracking-tighter sm:text-5xl lg:text-6xl">
                      AI와 함께, 당신만을 위한 완벽한 PC를 만드세요.
                    </h1>
                    <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                      복잡한 부품 고민은 이제 그만. Specmate AI가 당신의 용도와
                      예산에 맞춰 최적의 견적을 찾아드립니다.
                    </p>
                    <div className="mt-4 flex justify-center lg:justify-start">
                      <Link
                        to="/build"
                        className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors"
                      >
                        <span className="truncate">지금 바로 시작하기</span>
                      </Link>
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <div
                      className="w-full max-w-md bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
                      data-alt="Futuristic glowing computer components on a dark background."
                      style={{
                        backgroundImage:
                          'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDL10PD_e_a9dvNQkcL57tTurealbRhr5bQ3ryOvBcYGdHumjkRw6LSETbFYRPIakHwAwc3k54n544L8nXMDB4wgRCXnXMJYJnqAx1kZg-lYzSd1GnxxGhADjsWMvI_IYK7ugGcsiQe8yaDjfgJgUt0Sf6OapRmeNN2nklEd6I-DEVo1bhMfXrB9LD5VnAKH4klZWT4VIx_FhQPObk3ms6mHYzNu-Qt7PZVj-ZtHRcoDr7tI7hIR3Y3peQ3XzvfLoxrNIO_8--sAtwI")',
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </section>
            <section className="py-16 sm:py-24 bg-gray-100/50 dark:bg-white/5">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                  <h2 className="text-gray-900 dark:text-white text-3xl sm:text-4xl font-bold leading-tight tracking-tight">
                    Specmate AI, 이렇게 동작합니다
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  <div className="flex flex-col gap-4 rounded-xl border border-gray-200 dark:border-white/10 bg-background-light dark:bg-background-dark p-6 text-center items-center">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/20 text-primary">
                      <span className="material-symbols-outlined text-3xl">
                        chat
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-gray-900 dark:text-white text-lg font-bold leading-tight">
                        Step 1: 어떤 PC를 원하시나요?
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm font-normal leading-normal">
                        AI와 채팅하며 게임, 디자인 등 사용 목적과 예산을
                        알려주세요.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4 rounded-xl border border-gray-200 dark:border-white/10 bg-background-light dark:bg-background-dark p-6 text-center items-center">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/20 text-primary">
                      <span className="material-symbols-outlined text-3xl">
                        analytics
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-gray-900 dark:text-white text-lg font-bold leading-tight">
                        Step 2: AI의 실시간 부품 분석
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm font-normal leading-normal">
                        수천 개의 부품 중 호환성과 최적의 가격을 실시간으로 비교
                        분석합니다.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4 rounded-xl border border-gray-200 dark:border-white/10 bg-background-light dark:bg-background-dark p-6 text-center items-center">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/20 text-primary">
                      <span className="material-symbols-outlined text-3xl">
                        assignment
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-gray-900 dark:text-white text-lg font-bold leading-tight">
                        Step 3: 최적의 맞춤 견적 제안
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm font-normal leading-normal">
                        이해하기 쉬운 완전한 형태의 맞춤형 PC 빌드 리스트를
                        제공받습니다.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4 rounded-xl border border-gray-200 dark:border-white/10 bg-background-light dark:bg-background-dark p-6 text-center items-center">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/20 text-primary">
                      <span className="material-symbols-outlined text-3xl">
                        tune
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-gray-900 dark:text-white text-lg font-bold leading-tight">
                        Step 4: 자유로운 수정 및 구매
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm font-normal leading-normal">
                        제안된 부품을 자유롭게 수정하고 최종 빌드를 확정할 수
                        있습니다.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="py-16 sm:py-24">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center gap-6 text-center">
                  <h2 className="text-gray-900 dark:text-white text-3xl sm:text-4xl font-bold leading-tight tracking-tight max-w-2xl">
                    당신의 드림 PC, 더 이상 망설이지 마세요.
                  </h2>
                  <div className="mt-4">
                    <Link
                      to="/build"
                      className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors"
                    >
                      <span className="truncate">내게 맞는 PC 견적 받기</span>
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          </main>
          <footer className="bg-gray-100/50 dark:bg-white/5">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                <Link
                  to="/"
                  className="flex items-center gap-4 text-gray-800 dark:text-white"
                >
                  <div className="text-primary">
                    <svg
                      className="size-6"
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
                  <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">
                    Specmate
                  </h2>
                </Link>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  © 2024 Specmate Inc. All rights reserved.
                </p>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}

export default HowItWorks;
