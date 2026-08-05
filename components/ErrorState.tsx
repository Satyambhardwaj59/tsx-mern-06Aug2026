interface ErrorStateProps {
  error: string;
  onRetry: () => void;
}

const ErrorState = ({ error, onRetry }: ErrorStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#1a0b2e] to-[#2d1b4e]">
      <div className="text-center p-8 max-w-md">
        <div className="text-6xl mb-4">🚀</div>
        <h2 className="text-2xl font-bold text-white mb-2">Something went wrong</h2>
        <p className="text-white/60 mb-6">{error}</p>
        <button
          onClick={onRetry}
          className="px-6 py-3 bg-[#F30050] text-white rounded-full font-medium hover:bg-[#d00045] transition-colors shadow-lg shadow-[#F30050]/30"
        >
          Try Again
        </button>
      </div>
    </div>
  );
};

export default ErrorState;