const LoadingSpinner = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc]">
      <div className="text-center">
        <div className="w-10 h-10 border-2 border-[#e2e8f0] border-t-[#2563eb] rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm text-[#475569]">Loading portfolio...</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;
