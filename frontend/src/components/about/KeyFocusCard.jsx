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
    <div className="bg-white border border-[#1b1c20]/12 rounded-2xl p-6">
      <h4 className="text-xs font-medium uppercase tracking-widest text-[#5f636b] mb-4">
        Key Focus Areas
      </h4>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-3.5 py-1.5 rounded-full bg-[#f3f4f5] border border-[#1b1c20]/10 text-[#1b1c20] text-xs font-medium hover:border-[#4d55ea]/40 hover:text-[#4d55ea] transition-colors"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default KeyFocusCard;
