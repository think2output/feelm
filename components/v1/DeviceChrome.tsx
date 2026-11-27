// 시안용 기기 영역: iPhone 상태 바(위)와 iOS Safari 주소 막대(아래).
// 실제 폰에서는 기기와 브라우저가 직접 그리는 자리라 서비스 화면이 아니다. 넓은 화면에서 폰 틀(390×844)로 볼 때만 보여서,
// 실제로 쓸 수 있는 높이(844 − 47 − 84 = 713px)가 얼마나 되는지 시안에서 바로 느낄 수 있게 한다.
// 값은 Figma Components의 "iOS/Status bar"(390×47)·"iOS/Safari bar"(390×84)와 같다. 화면 읽기 프로그램에는 읽히지 않는다.

export function StatusBar({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`h-[47px] shrink-0 items-center justify-between pl-[42px] pr-[22px] pt-[3px] text-[17px] font-semibold text-white ${className}`}>
      <span>9:41</span>
      <span className="flex items-center gap-1.5">
        <svg width="18" height="12" viewBox="0 0 18 12" fill="white">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <span className="text-[15px]">5G</span>
        <svg width="27" height="13" viewBox="0 0 27 13">
          <rect x="0.5" y="0.5" width="23" height="12" rx="3.8" stroke="white" strokeOpacity="0.4" fill="none" />
          <rect x="2" y="2" width="20" height="9" rx="2.5" fill="white" />
          <path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2z" fill="white" fillOpacity="0.4" />
        </svg>
      </span>
    </div>
  );
}

const glass = "bg-[rgb(56_56_58/0.85)] ring-1 ring-white/10";

export function SafariBar({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`h-[84px] shrink-0 items-start gap-2 px-4 pt-2 ${className}`}>
      <span className={`grid size-12 shrink-0 place-items-center rounded-full ${glass}`}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </span>
      <span className={`flex h-12 min-w-0 flex-1 items-center gap-2.5 rounded-full px-4 text-white ${glass}`}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
          <path d="M4 7h16M4 12h16M4 17h10" />
        </svg>
        <span className="min-w-0 flex-1 truncate text-center text-sm">feelm-movie.vercel.app</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
          <path d="M21 3v5h-5" />
        </svg>
      </span>
      <span className={`grid size-12 shrink-0 place-items-center rounded-full ${glass}`}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="8" y="8" width="13" height="13" rx="2.5" />
          <path d="M4 16V5.5A1.5 1.5 0 0 1 5.5 4H16" />
        </svg>
      </span>
    </div>
  );
}
