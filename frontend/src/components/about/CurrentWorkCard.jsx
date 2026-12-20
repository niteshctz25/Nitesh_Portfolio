const CurrentWorkCard = () => {
  return (
    <div className="bg-[#2563eb]/[0.05] border border-[#2563eb]/20 rounded-2xl p-4 sm:p-5">
      <h4 className="text-sm font-bold text-[#0f172a] mb-1.5 flex items-center gap-2">
        <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
        Currently Working On
      </h4>
      <p className="text-[#475569] text-[13px] leading-relaxed">
        Building AI-powered test automation using LLMs and AI agents to increase QA productivity and coverage for driver and connector testing.
      </p>
    </div>
  );
};

export default CurrentWorkCard;
