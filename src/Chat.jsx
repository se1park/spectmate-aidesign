function Chat() {
  return (
    <>
      <div className="flex flex-col h-screen">
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-surface-dark px-6 py-3 shrink-0">
          <div className="flex items-center gap-4 text-white">
            <div className="text-primary">
              <span className="material-symbols-outlined text-2xl">
                auto_awesome
              </span>
            </div>
            <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">
              Specmate
            </h2>
          </div>
          <div className="flex items-center gap-8">
            <nav className="flex items-center gap-9">
              <a
                className="text-white text-sm font-medium leading-normal"
                href="#"
              >
                My Builds
              </a>
              <a
                className="text-white text-sm font-medium leading-normal"
                href="#"
              >
                Guides
              </a>
              <a
                className="text-secondary hover:text-white text-sm font-medium leading-normal"
                href="#"
              >
                About
              </a>
            </nav>
            <div className="flex gap-2 items-center">
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em]">
                <span className="truncate">Log In</span>
              </button>
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
                data-alt="User profile avatar"
                style={{
                  backgroundImage:
                    'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDcXCxMQRR6Dd-JIfm9s-BuTLdqgU4oYrbTQZ_0q-34TXsNl4R0C7nr81sN3cJKF1NIOcLqVzLb5Mtu7AhhRYCGVDrFqlycK50KuNAyZIS76o2ljYM69dpeQfjOffTPgn9sSJ7HBtQ2sCPNB1Zy-ih2ctAXjyawk9f1PqcQ879mVAoxIa4moKTS80BBHh0jA3SXSRjc8-Ojgyp8C5HUoJuLAyg1u55uB4hQ-yOFF5F2REmwAGBbVaXzoUjC0bxiyxYevzkvB7st7A5Q")',
                }}
              ></div>
            </div>
          </div>
        </header>
        <main className="flex-grow flex overflow-hidden">
          {/* Main Chat Area */}
          <div className="flex flex-col flex-grow w-2/3">
            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {/* Chat History */}
              <div className="flex items-end gap-3">
                <div
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-10 h-10 shrink-0"
                  data-alt="Specmate AI avatar with a subtle tech pattern"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBJiD5aGOMqykHgopCJCLVIOtQZIIAmFx-1grph5_wyfgMh0DecUlQtXaSdUsAiIuZJ0pm5ZY4wSiZKhpZU0O3Nm7zIxyZwdhBnbWPVlFYHy7ZPEYooQPWx3QL4bUUmVc9os1HM7IeH3suFavOe2tegws8PbNSyeSUX_T3X45VrL2wn07r8JQtJNd-3RrM3c9xq9Td17gg5ufSgzDSH9Ao4k-T1px1mh37ZtTY4L2Sl_dkpfo6pSm0Yy1_quZqFShlEqd_z-N8PanwI")',
                  }}
                ></div>
                <div className="flex flex-1 flex-col gap-1 items-start">
                  <p className="text-secondary text-[13px] font-normal leading-normal max-w-[360px]">
                    Specmate AI
                  </p>
                  <p className="text-base font-normal leading-normal flex max-w-[480px] rounded-lg px-4 py-3 bg-surface-dark text-white">
                    안녕하세요! Specmate입니다. 어떤 용도의 컴퓨터를 원하시나요?
                    예) 고사양 게임용, 영상 편집용
                  </p>
                </div>
              </div>
              <div className="flex justify-end items-end gap-3">
                <div className="flex flex-1 flex-col gap-1 items-end">
                  <p className="text-base font-normal leading-normal flex max-w-[360px] rounded-lg px-4 py-3 bg-primary text-white">
                    고사양 게임용으로 맞춰주세요.
                  </p>
                </div>
                <div
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-10 h-10 shrink-0"
                  data-alt="User profile avatar"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBjJ8YmkHZi3_dfEXDFW5SxOYp2ZFKzO_uILYXEG9L6DzEWtcfFfZ46ojDvlS1116U8dnzEiDRXue-VUwhy_m6XHslY_bVW2PlHZywgxs4cNpt7YvIr6OzDexN1-t5S8wRq7lBQPWXtVhNfNL-9tIyUHkxY35TApXIkuVT64Mp_mAKf51RNm2idArSyGaBe8lov8Hg1-1XYggXpnBzzG3_JOgSZbBloA06NVgEJw0e1LY_3vQk8TmFbg43D40uGOneN9on_2xNA2Gne")',
                  }}
                ></div>
              </div>
              <div className="flex items-end gap-3">
                <div
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-10 h-10 shrink-0"
                  data-alt="Specmate AI avatar with a subtle tech pattern"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAdHoWYC4I5Q22X8YYYoG8pDMiv4353XoHEqJqtaRC19cSEPfcCbbWS6_7Hya676ohlRnEVhzWsvXHySz-DsLo2tSSJWinrhYLvMwbeaHB-iZY_-aYUB8Leib6HkpGUxCskDPJCr0zkIPXOtfJgaPj83hqInyFJ1vO_Grq4-3SHrbUzDf1e3yxQneVcCt5x92Refr1P7iwCDQ5WhiJjabgqiVKitZCi6-NfI8PdF_kgOSRVvulmp3GNif13ItRnGOGqONxW7K8TUVgo")',
                  }}
                ></div>
                <div className="flex flex-1 flex-col gap-1 items-start">
                  <p className="text-secondary text-[13px] font-normal leading-normal max-w-[360px]">
                    Specmate AI
                  </p>
                  <p className="text-base font-normal leading-normal flex max-w-[480px] rounded-lg px-4 py-3 bg-surface-dark text-white">
                    알겠습니다. 고사양 게이밍 PC에 적합한 CPU를 추천해 드릴게요.
                    이 제품은 어떤가요?
                  </p>
                </div>
              </div>
              <div className="flex items-end gap-3 pl-14">
                <div className="flex w-full max-w-lg items-stretch justify-between gap-4 rounded-lg bg-surface-dark p-4 shadow-[0_0_4px_rgba(0,0,0,0.1)]">
                  <div className="flex flex-[2_2_0px] flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <p className="text-white text-base font-bold leading-tight">
                        AMD Ryzen 7 7800X3D
                      </p>
                      <p className="text-secondary text-sm font-normal leading-normal">
                        현존 최고의 게이밍 CPU입니다.
                      </p>
                      <p className="text-white text-lg font-bold leading-tight pt-2">
                        ₩550,000
                      </p>
                    </div>
                    <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-8 px-4 flex-row-reverse bg-primary/20 text-primary pr-2 gap-1 text-sm font-medium leading-normal w-fit hover:bg-primary/40">
                      <span className="material-symbols-outlined text-base">
                        add_circle
                      </span>
                      <span className="truncate">Add to build</span>
                    </button>
                  </div>
                  <div
                    className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg flex-1"
                    data-alt="Image of an AMD Ryzen 7 7800X3D CPU"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDoSt4u7R5XfoDSznH-2vVmP86n_O-te8PEu7LuPEtxg_birzNnCFPX4QeQ9ujctuux5Ea4nr751x1sdFjMsFfKuH4niz6vj9Oe4_qSpQZwPTeA7EXPwg1GP3tVcWGJyBPEg6McJHVGS0Nv4EvR35CB0uWyXfIJrEAOspajiovbIO6m4P-9q5mg4zrHA9927UQn7KaPnF9RuS7WbTS9vnyTHRUtDDtGhqt17SshKlQUkjUtuSra0qS8OfdH0pC6uVRNlq4K8xDPfC0P")',
                    }}
                  ></div>
                </div>
              </div>
            </div>
            {/* Composer Area */}
            <div className="p-6 pt-0">
              <div className="flex gap-3 p-3 flex-wrap pr-4 mb-2">
                <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-surface-dark px-4 hover:bg-primary/30">
                  <p className="text-white text-sm font-medium leading-normal">
                    가성비 게이밍 PC로 맞춰줘
                  </p>
                </button>
                <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-surface-dark px-4 hover:bg-primary/30">
                  <p className="text-white text-sm font-medium leading-normal">
                    이 부품을 다른 걸로 바꿔줘
                  </p>
                </button>
                <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-surface-dark px-4 hover:bg-primary/30">
                  <p className="text-white text-sm font-medium leading-normal">
                    호환성 체크해줘
                  </p>
                </button>
              </div>
              <div className="flex items-center gap-3 @container">
                <div
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 shrink-0"
                  data-alt="User profile avatar"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC_gOqQkn829rzUxHw4bLzWjnCO4-2hpet4QN2t5XjsnpZNboIgD5OW3tyPCzTQA1S4DDbECReBouCT74BFaQ7AsDjLJjI0thJOwaXJldGlCXq1A-_XQedWmtweo3SPZTlzc6e0iBCxsQGDBNSb5kUfGT2EdUEFp8aOHiTmflDYDbFgMLvpH4OA8Iv5I1zLFjYErJyv99UhrG92JevS3v_1icdUPGTzRB5EEBe0M4QaacUlLDCE6Co3-0tw1-_m32GFSdrp8lkDR2PU")',
                  }}
                ></div>
                <label className="flex flex-col min-w-40 h-12 flex-1">
                  <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
                    <input
                      className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-2 focus:ring-primary border-none bg-surface-dark h-full placeholder:text-secondary px-4 rounded-r-none border-r-0 pr-2 text-base font-normal leading-normal"
                      placeholder="Ask me to find parts or adjust your build..."
                      value=""
                    />
                    <div className="flex border-none bg-surface-dark items-center justify-center pr-4 rounded-r-lg border-l-0">
                      <div className="flex items-center gap-4 justify-end">
                        <div className="flex items-center gap-1">
                          <button className="flex items-center justify-center p-1.5 rounded-full hover:bg-primary/20">
                            <span className="material-symbols-outlined text-secondary text-xl">
                              attach_file
                            </span>
                          </button>
                        </div>
                        <button className="min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-primary text-white text-sm font-medium leading-normal">
                          <span className="truncate">Send</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </label>
              </div>
            </div>
          </div>
          {/* Estimate Summary Sidebar */}
          <aside className="w-1/3 max-w-md bg-surface-dark border-l border-background-dark flex flex-col">
            <div className="p-6 border-b border-background-dark">
              <h3 className="text-xl font-bold mb-1">나의 PC 견적</h3>
              <div className="flex items-center gap-2 text-accent">
                <span className="material-symbols-outlined text-lg">
                  verified
                </span>
                <p className="text-sm">호환성 문제 없음</p>
              </div>
            </div>
            <div className="flex-grow p-6 overflow-y-auto space-y-4">
              {/* Component List */}
              <div className="space-y-3">
                <h4 className="text-secondary font-semibold text-sm">CPU</h4>
                <div className="flex items-center justify-between bg-background-dark p-3 rounded-lg">
                  <div>
                    <p className="font-medium">AMD Ryzen 7 7800X3D</p>
                    <p className="text-secondary text-sm">₩550,000</p>
                  </div>
                  <button className="p-1.5 rounded-full hover:bg-primary/20 text-secondary hover:text-white">
                    <span className="material-symbols-outlined text-lg">
                      close
                    </span>
                  </button>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="text-secondary font-semibold text-sm">GPU</h4>
                <div className="flex items-center justify-between bg-background-dark p-3 rounded-lg">
                  <div>
                    <p className="font-medium">NVIDIA GeForce RTX 4080</p>
                    <p className="text-secondary text-sm">₩1,600,000</p>
                  </div>
                  <button className="p-1.5 rounded-full hover:bg-primary/20 text-secondary hover:text-white">
                    <span className="material-symbols-outlined text-lg">
                      close
                    </span>
                  </button>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="text-secondary font-semibold text-sm">RAM</h4>
                <div className="flex items-center justify-between bg-background-dark p-3 rounded-lg">
                  <div>
                    <p className="font-medium">
                      G.Skill Trident Z5 RGB (32GB)
                    </p>
                    <p className="text-secondary text-sm">₩180,000</p>
                  </div>
                  <button className="p-1.5 rounded-full hover:bg-primary/20 text-secondary hover:text-white">
                    <span className="material-symbols-outlined text-lg">
                      close
                    </span>
                  </button>
                </div>
              </div>
              <div className="text-center py-10">
                <p className="text-secondary">AI와 대화하여 부품을</p>
                <p className="text-secondary">추가해보세요.</p>
              </div>
            </div>
            <div className="p-6 border-t border-background-dark mt-auto">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-medium">Total Price</span>
                <span className="text-2xl font-bold text-primary">
                  ₩2,330,000
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <button className="w-full flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-4 bg-primary text-white text-base font-bold leading-normal">
                  <span className="truncate">견적 저장하기</span>
                </button>
                <div className="flex gap-2">
                  <button className="w-full flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-background-dark text-secondary text-sm font-medium leading-normal hover:text-white">
                    <span className="truncate">공유하기</span>
                  </button>
                  <button className="w-full flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-background-dark text-secondary text-sm font-medium leading-normal hover:text-white">
                    <span className="truncate">전체 초기화</span>
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </main>
      </div>
    </>
  );
}

export default Chat;