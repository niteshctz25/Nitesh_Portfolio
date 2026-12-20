const KeyFocusCard = () => {
  const tags = [
    'QA Engineering',
    'Driver & Connector Testing',
    'AI Automation',
    'OAuth / JWT',
    'Test Frameworks',
    'CI/CD Integration'
  ];

  return (
    <div className="bg-white border border-[#e2e8f0] rounded-2xl p-4 sm:p-5">
      <h4 className="font-mono-tech text-[11px] font-medium uppercase tracking-widest text-[#475569] mb-3">
        Key Focus Areas
      </h4>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 rounded-lg bg-[#f8fafc] border border-[#e2e8f0] text-[#0f172a] text-xs font-medium hover:border-[#2563eb]/40 hover:text-[#2563eb] transition-colors"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default KeyFocusCard;
