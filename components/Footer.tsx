// "use client";

// import { useEffect, useState } from "react";

// interface FooterProps {
//   setPage: (page: number) => void;
//   getPage: number;
// }

// // The original project defined a `.pagination_item` class in footer.css but never
// // actually applied it to these buttons, so they rendered as plain default browser
// // buttons. Kept as-is (just `cursor-pointer`) to match the original UI exactly.
// const pageBtnClasses = "cursor-pointer";

// const Footer = ({ setPage, getPage }: FooterProps) => {
//   const [count, setCount] = useState(1);
//   const [options, setOptions] = useState<number[]>([2, 3]);

//   useEffect(() => {
//     if (getPage <= 3) {
//       setOptions([2, 3]);
//       setCount(getPage);
//     }
//   }, [getPage]);

//   // creating pagination buttons

//   /*
//   fix pagination(amazon ref)
//   load data into redis and read from it
//   make the global search
//   card loading insted of global loading
//   */

//   function next() {
//     if (count < 9) {
//       setCount((count) => count + 1);
//       setPage(count + 1);
//     } else {
//       setCount((count) => count);
//       setPage(count);
//     }

//     if (count <= options.length) {
//       // no-op, mirrors original
//     } else {
//       setOptions([...options, count + 1]);
//       if (count >= 4) {
//         setOptions((element) => element.filter((_, index) => index !== 0));
//       }
//     }
//   }

//   function prev() {
//     if (count > 1) {
//       setPage(count - 1);
//       setCount((count) => count - 1);
//     } else {
//       setPage(count);
//       setCount(count);
//     }
//     if (count > options.length && count > 3) {
//       if (count > 4) {
//         setOptions([count - 3, ...options]);
//       }
//       setOptions((previousArr) => previousArr.slice(0, -1));
//     }
//   }

//   return (
//     <div className="mt-5 h-full w-full bg-[#F30050]">
//       <div className="flex h-full items-center justify-center gap-1">
//         <button className={pageBtnClasses} onClick={() => prev()}>
//           Prev
//         </button>
//         <button className={pageBtnClasses} onClick={() => setPage(1)}>
//           1
//         </button>
//         {count >= 5 ? (
//           <button className={pageBtnClasses} disabled>
//             ...
//           </button>
//         ) : null}
//         {options.map((num) => (
//           <button key={num} className={pageBtnClasses} onClick={() => setPage(num)}>
//             {num}
//           </button>
//         ))}
//         {count >= 8 ? null : (
//           <button className={pageBtnClasses} disabled>
//             ...
//           </button>
//         )}
//         {count >= 8 ? (
//           <button className={pageBtnClasses} onClick={() => setPage(9)}>
//             9
//           </button>
//         ) : (
//           <button className={pageBtnClasses} onClick={() => setPage(9)} disabled>
//             9
//           </button>
//         )}
//         <button className={pageBtnClasses} onClick={() => next()}>
//           Next
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Footer;



"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface FooterProps {
  setPage: (page: number) => void;
  getPage: number;
  totalPages: number;
}

const Footer = ({ setPage, getPage, totalPages }: FooterProps) => {
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, getPage - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);
    
    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }
    
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    
    return pages;
  };

  return (
    <div className="fixed bottom-0 w-full bg-[#1a0b2e]/90 backdrop-blur-md border-t border-[#F30050]/30">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => setPage(Math.max(1, getPage - 1))}
            disabled={getPage === 1}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {getPage > 3 && (
            <>
              <button
                onClick={() => setPage(1)}
                className="px-4 py-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
              >
                1
              </button>
              {getPage > 4 && <span className="text-white/40">...</span>}
            </>
          )}

          {getPageNumbers().map((page) => (
            <button
              key={page}
              onClick={() => setPage(page)}
              className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                page === getPage
                  ? "bg-[#F30050] text-white shadow-lg shadow-[#F30050]/30"
                  : "text-white/60 hover:text-white hover:bg-white/10"
              }`}
            >
              {page}
            </button>
          ))}

          {getPage < totalPages - 2 && (
            <>
              {getPage < totalPages - 3 && <span className="text-white/40">...</span>}
              <button
                onClick={() => setPage(totalPages)}
                className="px-4 py-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
              >
                {totalPages}
              </button>
            </>
          )}

          <button
            onClick={() => setPage(Math.min(totalPages, getPage + 1))}
            disabled={getPage === totalPages}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed text-white transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Footer;