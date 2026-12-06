export default function LowerBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* 1. Subtle dot-matrix texture starting at Skills (contrasts with Hero's square grid) */}
      <div
        className="absolute top-0 left-0 h-[760px] w-full opacity-25 lg:w-3/5"
        style={{
          backgroundImage:
            "radial-gradient(rgba(103, 232, 249, 0.28) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage:
            "radial-gradient(ellipse 75% 70% at 22% 30%, black 10%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 70% at 22% 30%, black 10%, transparent 80%)",
        }}
      />

      {/* 2. Left-side tilted orbital crescent & inner ring starting at Skills */}
      <div className="absolute top-[40px] left-[-260px] h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.13),rgba(16,185,129,0.06)_50%,transparent_75%)] blur-[85px] sm:left-[-180px]" />

      <div
        className="absolute top-[60px] left-[-38%] h-[580px] w-[860px] rounded-[100%] sm:left-[-24%] lg:left-[-18%] lg:h-[700px] lg:w-[1050px]"
        style={{
          transform: "rotate(-16deg)",
          background:
            "radial-gradient(50% 50% at 50% 50%, rgba(6, 11, 16, 0.35) 78%, rgba(56, 189, 248, 0.14) 93%, rgba(103, 232, 249, 0.5) 98%, rgba(255, 255, 255, 0.65) 99.3%, transparent 100%)",
          boxShadow:
            "0 0 60px rgba(56, 189, 248, 0.2), inset 0 0 40px rgba(16, 185, 129, 0.12)",
        }}
      />

      <div
        className="absolute top-[110px] left-[-34%] h-[490px] w-[760px] rounded-[100%] border border-dashed border-cyan-300/15 sm:left-[-20%] lg:left-[-14%] lg:h-[600px] lg:w-[940px]"
        style={{ transform: "rotate(-16deg)" }}
      />

      {/* 3. Mid-section sweeping emerald-teal ribbon arc (Experience -> Projects) */}
      <div className="absolute top-[36%] right-[-18%] h-[520px] w-[720px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.12),rgba(56,189,248,0.06)_48%,transparent_75%)] blur-[95px]" />

      <div
        className="absolute top-[34%] right-[-42%] h-[680px] w-[980px] rounded-[100%] opacity-75 sm:right-[-28%] lg:right-[-22%] lg:h-[820px] lg:w-[1200px]"
        style={{
          transform: "rotate(18deg)",
          background:
            "radial-gradient(50% 50% at 50% 50%, transparent 80%, rgba(16, 185, 129, 0.14) 94%, rgba(52, 211, 153, 0.45) 98.5%, rgba(103, 232, 249, 0.55) 99.4%, transparent 100%)",
          boxShadow: "0 0 50px rgba(16, 185, 129, 0.18)",
        }}
      />

      {/* 4. Lower orbital curve framing Services -> Contact */}
      <div
        className="absolute bottom-[-420px] left-1/2 h-[660px] w-[1100px] -translate-x-1/2 rounded-[100%] opacity-70 lg:bottom-[-480px] lg:h-[780px] lg:w-[1400px]"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, transparent 78%, rgba(56, 189, 248, 0.10) 93%, rgba(52, 211, 153, 0.35) 98.5%, rgba(255, 255, 255, 0.4) 99.5%, transparent 100%)",
          boxShadow: "0 -10px 60px rgba(52, 211, 153, 0.15)",
        }}
      />
    </div>
  );
}
