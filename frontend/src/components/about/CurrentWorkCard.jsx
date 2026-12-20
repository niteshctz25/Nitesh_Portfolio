const CurrentWorkCard = () => {
  return (
    <div className="bg-[#4d55ea]/[0.06] border border-[#4d55ea]/20 rounded-2xl p-6">
      <h4 className="text-sm font-semibold text-[#1b1c20] mb-2 flex items-center gap-2.5">
        <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
        Currently Working On
      </h4>
      <p className="text-[#5f636b] text-sm leading-relaxed">
        Building AI-powered test automation using LLMs and AI agents to increase QA productivity and coverage for driver and connector testing.
      </p>
    </div>
  );
};

export default CurrentWorkCard;
