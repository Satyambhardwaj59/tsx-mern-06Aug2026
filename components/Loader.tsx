// const Loader = () => {
//   return (
//     <div className="flex h-full w-full items-center justify-center bg-[rgba(255,198,245,0.877)]">
//       <div className="h-[100px] w-[100px] animate-[spin_2s_linear_infinite] rounded-full border-t-[13px] border-t-[#390554] border-r-[13px] border-r-[#3805544b] border-b-[13px] border-b-[#3805544b] border-l-[13px] border-l-[#3805544b]" />
//     </div>
//   );
// };

// export default Loader;



const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full">
      <div className="relative">
        <div className="w-20 h-20 border-4 border-[#F30050]/20 border-t-[#F30050] rounded-full animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-purple-500/20 border-b-purple-500 rounded-full animate-spin animation-delay-150" />
        </div>
      </div>
      <p className="mt-4 text-white/60 text-sm animate-pulse">Loading characters...</p>
    </div>
  );
};

export default Loader;