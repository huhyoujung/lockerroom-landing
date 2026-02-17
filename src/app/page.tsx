import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="flex items-center justify-between px-20 py-5 bg-white">
        <div className="flex items-center gap-2">
          <Image src="/images/logo.png" alt="Locker Room" width={28} height={28} className="rounded-md" />
          <span className="text-xl font-bold text-[#191F28]">Locker Room</span>
        </div>
        <nav className="flex items-center gap-8">
          <a href="#features" className="text-[15px] font-medium text-[#4E5968] hover:text-[#191F28] transition-colors">
            기능
          </a>
          <a href="#install" className="text-[15px] font-medium text-[#4E5968] hover:text-[#191F28] transition-colors">
            설치 방법
          </a>
          <a
            href="https://squaretocircle.vercel.app/"
            className="text-sm font-semibold text-white bg-[#191F28] rounded-full px-6 py-2.5 hover:bg-[#333D4B] transition-colors"
          >
            시작하기
          </a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center h-[780px] bg-[#0A0A0A] overflow-hidden">
        <div className="grain absolute inset-0">
          <Image
            src="/images/랜딩.jpg"
            alt="Football action"
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>
        <div className="relative z-10 flex flex-col items-center gap-8">
          <span className="text-[13px] font-medium text-white/70 bg-white/8 border border-white/10 rounded-full px-5 py-2">
            아마추어 스포츠 팀 플랫폼
          </span>
          <h1 className="text-[72px] font-extrabold text-white text-center leading-[1.15] tracking-[-3px]">
            성장은
            <br />
            프로의 전유물이
            <br />
            아니다.
          </h1>
          <p className="text-lg text-white/50 text-center leading-relaxed max-w-[600px]">
            출석 관리부터 훈련 일지, MVP 투표까지.
            <br />
            아마추어 팀도 성장할 수 있는 구조를 만듭니다.
          </p>
          <div className="flex gap-3 mt-2">
            <a
              href="https://squaretocircle.vercel.app/"
              className="text-base font-semibold text-[#0A0A0A] bg-white rounded-full px-9 py-4 hover:bg-gray-100 transition-colors"
            >
              무료로 시작하기
            </a>
            <a
              href="#features"
              className="text-base font-medium text-white/70 border border-white/20 rounded-full px-9 py-4 hover:border-white/40 transition-colors"
            >
              기능 둘러보기
            </a>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="flex flex-col items-center px-20 py-[120px] bg-white gap-16">
        <div className="flex flex-col items-center gap-5 max-w-[700px]">
          <span className="text-sm font-semibold text-[#1D7C50] tracking-wide">
            Problem
          </span>
          <h2 className="text-[40px] font-bold text-[#191F28] text-center leading-[1.35] tracking-[-1px]">
            아마추어 축구팀은
            <br />
            성장하기 어려운 구조에 놓여 있습니다
          </h2>
        </div>
        <div className="grid grid-cols-3 gap-6 w-full max-w-[1280px]">
          {[
            {
              num: "01",
              title: "소수에게 집중되는\n운영 부담",
              desc: "출석 확인, 팀 편성, 장비 준비 같은 반복 업무가 한두 명에게 쏠립니다.",
            },
            {
              num: "02",
              title: "축적되지 않는\n팀의 경험",
              desc: "매주 훈련하지만 기록이 남지 않습니다. 팀의 기억은 카톡방에 묻혀 사라집니다.",
            },
            {
              num: "03",
              title: "체감되지 않는\n성장",
              desc: "노력이 기록되지 않으니 성장을 실감하지 못합니다. 동기가 떨어지고 제자리에 머뭅니다.",
            },
          ].map((card) => (
            <div
              key={card.num}
              className="flex flex-col gap-4 p-9 bg-[#F7F8FA] rounded-[20px]"
            >
              <span className="text-[32px] font-extrabold text-[#1D7C50]/20">
                {card.num}
              </span>
              <h3 className="text-xl font-bold text-[#191F28] leading-[1.4] whitespace-pre-line">
                {card.title}
              </h3>
              <p className="text-[15px] text-[#8B95A1] leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Solution Section */}
      <section className="flex flex-col items-center px-20 py-[120px] bg-[#F7F8FA] gap-16">
        <div className="flex flex-col items-center gap-5 max-w-[700px]">
          <span className="text-sm font-semibold text-[#1D7C50] tracking-wide">
            Solution
          </span>
          <h2 className="text-[40px] font-bold text-[#191F28] text-center tracking-[-1px]">
            Locker Room이 바꾸는 구조
          </h2>
          <p className="text-lg text-[#8B95A1] text-center">
            반복 업무는 시스템이 대신하고, 팀의 모든 활동은 기록으로 남습니다.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-5 w-full max-w-[1280px]">
          {[
            { icon: "settings", title: "운영의 시스템화", desc: "출석, 팀 배정, 장비, 조끼 세탁까지 규칙 기반으로 자동 관리" },
            { icon: "database", title: "활동의 축적", desc: "출석, 훈련, 경기 참여를 기록으로 남겨 변화를 추적" },
            { icon: "trophy", title: "기여의 가시화", desc: "MVP 투표, 출석 기록으로 개인의 참여가 보이고 인정받는 경험" },
            { icon: "trending-up", title: "성장의 구조화", desc: "축적된 기록으로 변화를 확인하고 피드백이 반복되는 구조" },
          ].map((sol) => (
            <div
              key={sol.title}
              className="flex flex-col gap-4 p-8 bg-white rounded-2xl"
            >
              <div className="w-11 h-11 flex items-center justify-center bg-[#1D7C50]/[0.06] rounded-xl">
                <SolutionIcon name={sol.icon} />
              </div>
              <h3 className="text-lg font-bold text-[#191F28]">{sol.title}</h3>
              <p className="text-[15px] text-[#8B95A1] leading-relaxed">
                {sol.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="flex flex-col items-center px-20 py-[120px] bg-white gap-[100px]"
      >
        <div className="flex flex-col items-center gap-5">
          <span className="text-sm font-semibold text-[#1D7C50] tracking-wide">
            Features
          </span>
          <h2 className="text-[40px] font-bold text-[#191F28] text-center tracking-[-1px]">
            팀에 필요한 모든 것, 한 곳에서
          </h2>
        </div>

        {/* Feature 1 */}
        <div className="flex items-center gap-20 w-full max-w-[1280px]">
          <div className="flex flex-col gap-6 flex-1">
            <span className="text-[13px] font-semibold text-[#1D7C50] bg-[#1D7C50]/[0.06] rounded-full px-4 py-1.5 w-fit">
              운영 자동화
            </span>
            <h3 className="text-[32px] font-bold text-[#191F28] leading-[1.4] tracking-[-0.5px]">
              출석부터 팀 편성까지,
              <br />
              운영이 자동으로 돌아갑니다
            </h3>
            <p className="text-base text-[#8B95A1] leading-relaxed">
              RSVP로 참석 여부를 파악하고, 체크인으로 출석을 확인합니다. 세션별 팀
              배정, 장비 담당, 조끼 세탁 순서까지 시스템이 대신합니다.
            </p>
          </div>
          <div className="relative grain w-[520px] h-[380px] rounded-[20px] overflow-hidden shrink-0">
            <Image
              src="/images/작전판.jpg"
              alt="작전판을 들고 있는 선수"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Feature 2 */}
        <div className="flex items-center gap-20 w-full max-w-[1280px]">
          <div className="relative grain w-[520px] h-[380px] rounded-[20px] overflow-hidden shrink-0">
            <Image
              src="/images/운영진업무과중.jpg"
              alt="훈련장에서 공을 나르는 운영진"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-6 flex-1">
            <span className="text-[13px] font-semibold text-[#4E5968] bg-[#191F28]/[0.04] rounded-full px-4 py-1.5 w-fit">
              기록과 인정
            </span>
            <h3 className="text-[32px] font-bold text-[#191F28] leading-[1.4] tracking-[-0.5px]">
              훈련 일지로 기록하고,
              <br />
              MVP 투표로 인정받습니다
            </h3>
            <p className="text-base text-[#8B95A1] leading-relaxed">
              매 훈련 후 일지를 남기고, 팀원을 멘션하고, 사진으로 순간을
              기록합니다. MVP 투표로 오늘의 주인공을 뽑고, 전광판에서 함께
              축하합니다.
            </p>
          </div>
        </div>

        {/* Feature 3 */}
        <div className="flex items-center gap-20 w-full max-w-[1280px]">
          <div className="flex flex-col gap-6 flex-1">
            <span className="text-[13px] font-semibold text-[#4E5968] bg-[#191F28]/[0.04] rounded-full px-4 py-1.5 w-fit">
              팀 커뮤니티
            </span>
            <h3 className="text-[32px] font-bold text-[#191F28] leading-[1.4] tracking-[-0.5px]">
              필드 밖에서도
              <br />
              팀은 연결됩니다
            </h3>
            <p className="text-base text-[#8B95A1] leading-relaxed">
              락커 쪽지로 팀원을 칭찬하고, 닦달로 일지를 독려합니다. 피드에서 팀의
              하루를 함께 돌아보며, 경기장 밖에서도 이야기가 이어집니다.
            </p>
          </div>
          <div className="relative grain w-[520px] h-[380px] rounded-[20px] overflow-hidden shrink-0">
            <Image
              src="/images/sns.jpg"
              alt="폰을 보며 웃는 사람"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* How to Install */}
      <section
        id="install"
        className="flex flex-col items-center px-20 py-[120px] bg-[#F7F8FA] gap-16"
      >
        <div className="flex flex-col items-center gap-4">
          <span className="text-sm font-semibold text-[#1D7C50] tracking-wide">
            Get Started
          </span>
          <h2 className="text-[40px] font-bold text-[#191F28] text-center tracking-[-1px]">
            앱스토어 필요 없이, 30초면 끝
          </h2>
          <p className="text-[17px] text-[#8B95A1] text-center">
            웹 브라우저에서 바로 설치하는 PWA 앱입니다.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-6 w-full max-w-[1280px]">
          {[
            {
              num: "1",
              numBg: "bg-[#191F28]",
              title: "사이트 접속",
              desc: "모바일 브라우저에서\nLocker Room 주소로 접속",
            },
            {
              num: "2",
              numBg: "bg-[#191F28]",
              title: "홈 화면에 추가",
              desc: "공유 → 홈 화면에 추가\n탭 한 번이면 설치 완료",
            },
            {
              num: "3",
              numBg: "bg-[#1D7C50]",
              title: "팀 만들고 시작",
              desc: "팀을 생성하고 초대 코드를\n팀원에게 공유하세요",
            },
          ].map((step) => (
            <div
              key={step.num}
              className="flex flex-col items-center gap-5 py-11 px-8 bg-white rounded-[20px]"
            >
              <div
                className={`w-11 h-11 flex items-center justify-center ${step.numBg} text-white font-bold rounded-full`}
              >
                {step.num}
              </div>
              <h3 className="text-xl font-bold text-[#191F28] text-center">
                {step.title}
              </h3>
              <p className="text-[15px] text-[#8B95A1] text-center leading-relaxed whitespace-pre-line">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Sport Note */}
      <div className="flex items-center justify-center gap-1.5 px-20 py-6 bg-[#F7F8FA] border-t border-[#F2F4F6]">
        <span className="text-sm text-[#8B95A1]">
          현재 축구팀을 중심으로 운영 중입니다. 다른 종목이라면
        </span>
        <a href="mailto:contact@lockerroom.kr" className="text-sm font-semibold text-[#1D7C50] hover:underline">
          문의하기
        </a>
        <span className="text-sm text-[#8B95A1]">로 알려주세요.</span>
      </div>

      {/* Final CTA */}
      <section
        id="cta"
        className="flex flex-col items-center justify-center h-[480px] bg-[#0A0A0A] gap-8"
      >
        <h2 className="text-[48px] font-bold text-white text-center leading-[1.3] tracking-[-1.5px]">
          우리 팀의 성장,
          <br />
          지금 시작하세요
        </h2>
        <p className="text-lg text-white/40">
          가입비도, 설치도 없습니다. 팀을 등록하고 바로 시작하세요.
        </p>
        <a
          href="https://squaretocircle.vercel.app/"
          className="text-base font-semibold text-[#0A0A0A] bg-white rounded-full px-11 py-[18px] hover:bg-gray-100 transition-colors"
        >
          무료로 시작하기
        </a>
        <p className="text-[13px] text-white/20">
          설치 없이 웹에서 바로 · 팀 전용 비공개 공간 · 언제든 무료
        </p>
      </section>

      {/* Footer */}
      <footer className="flex flex-col items-center gap-4 px-20 py-8 bg-[#0A0A0A] border-t border-white/[0.06]">
        <p className="text-[13px] text-white/30 italic">
          축구팀 운영하다 지친 사람이 만들었습니다.
        </p>
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-2">
            <span className="text-[15px] font-semibold text-white">Locker Room</span>
            <span className="text-[15px] text-[#4B5563]">·</span>
            <span className="text-[13px] text-[#8B95A1]">
              성장은 프로의 전유물이 아니다.
            </span>
          </div>
          <span className="text-[13px] text-[#4E5968]">© 2026 Locker Room</span>
        </div>
      </footer>
    </main>
  );
}

function SolutionIcon({ name }: { name: string }) {
  const icons: Record<string, React.ReactNode> = {
    settings: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1D7C50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
    database: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1D7C50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
    trophy: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1D7C50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M4 22h16" />
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
      </svg>
    ),
    "trending-up": (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1D7C50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  };
  return <>{icons[name]}</>;
}
