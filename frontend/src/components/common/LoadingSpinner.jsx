const LoadingSpinner = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f4f5f7]">
      <div className="text-center">
        <div className="w-10 h-10 border-2 border-[#1b1c20]/15 border-t-[#4d55ea] rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm text-[#5f636b]">Loading portfolio...</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;
