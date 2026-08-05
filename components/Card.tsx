// "use client";

// import { useState } from "react";
// import Modal from "./Modal";
// import type { SwPerson } from "@/types/starwars";

// interface CardProps {
//   data: SwPerson;
// }

// // getting a random integer from 0 to argument given i.e max
// function getRandomInt(max: number) {
//   return Math.floor(Math.random() * max);
// }

// const Card = ({ data }: CardProps) => {
//   // modal open or close
//   const [modal, setModal] = useState(false);

//   // fetching and setting a random img
//   const [image, setImage] = useState(`https://picsum.photos/id/${getRandomInt(50)}/200`);

//   // wrapping the setter of modal variable
//   function close() {
//     setModal(false);
//   }

//   // turning modal on/off
//   return modal ? (
//     <Modal close={close} data={data} img={image} setImg={setImage} />
//   ) : (
//     <div className="cursor-pointer justify-self-center transition-transform duration-200 ease-in hover:scale-[0.8]">
//       <div
//         className="rounded-[10px] p-[3px]"
//         style={{ background: data?.eye_color ? data.eye_color : "blue" }}
//       >
//         <div
//           className="relative rounded-[10px] bg-[#390554] p-[15px] text-[aliceblue]"
//           onClick={() => setModal(!modal)}
//         >
//           <p className="mb-5 text-center text-base font-semibold">
//             {data ? data.name : <>Loading..</>}
//           </p>
//           <div className="flex justify-center">
//             {image && data ? (
//               // eslint-disable-next-line @next/next/no-img-element
//               <img src={image} alt="" />
//             ) : (
//               <>Loading..</>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Card;




// "use client";

// import { useState, useEffect } from "react";
// import Modal from "./Modal";
// import type { SwPerson } from "@/types/starwars";
// import { getColorForSpecies } from "@/utils/colorUtils";

// interface CardProps {
//   data: SwPerson;
// }

// function getRandomInt(max: number) {
//   return Math.floor(Math.random() * max);
// }

// const Card = ({ data }: CardProps) => {
//   const [modal, setModal] = useState(false);
//   const [image, setImage] = useState("");
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     const imgId = getRandomInt(100);
//     setImage(`https://picsum.photos/id/${imgId}/400/400`);
//   }, []);

//   const species = data.species?.length > 0 ? "Human" : "Unknown";
//   const colorScheme = getColorForSpecies(species);

//   return (
//     <>
//       <div 
//         className="group cursor-pointer transform transition-all duration-300 hover:scale-105 hover:z-10"
//         onClick={() => setModal(true)}
//       >
//         <div 
//           className="rounded-2xl overflow-hidden shadow-xl relative"
//           style={{ 
//             background: `linear-gradient(135deg, ${colorScheme.primary}, ${colorScheme.secondary})`,
//             boxShadow: `0 8px 32px ${colorScheme.primary}40`
//           }}
//         >
//           <div className="relative p-4 bg-black/30 backdrop-blur-sm hover:bg-black/20 transition-all duration-300">
//             <div className="relative w-full aspect-square mb-3 overflow-hidden rounded-xl">
//               {isLoading && (
//                 <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
//               )}
//               <img
//                 src={image}
//                 alt={data.name}
//                 className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
//                 onLoad={() => setIsLoading(false)}
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//             </div>
            
//             <div className="text-center">
//               <h3 className="text-white font-semibold text-lg group-hover:text-[#F30050] transition-colors duration-300">
//                 {data.name}
//               </h3>
//               <div className="flex items-center justify-center gap-2 mt-2">
//                 <span 
//                   className="px-3 py-1 rounded-full text-xs font-medium text-white/80 backdrop-blur-sm"
//                   style={{ background: `${colorScheme.primary}60` }}
//                 >
//                   {species}
//                 </span>
//                 <span className="text-white/40 text-xs">
//                   {data.films?.length || 0} films
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {modal && (
//         <Modal 
//           close={() => setModal(false)} 
//           data={data} 
//           img={image} 
//           setImg={setImage} 
//         />
//       )}
//     </>
//   );
// };

// export default Card;




"use client";

import { useState, useEffect } from "react";
import Modal from "./Modal";
import type { SwPerson, SwPlanet, SwStarship, SwVehicle, SwSpecies, SwFilm } from "@/types/starwars";
import { getColorForSpecies } from "@/utils/colorUtils";

interface CardProps {
  data: any;
  type?: string;
}

function getRandomInt(max: number) {
  return Math.floor(Math.random() * max);
}

const Card = ({ data, type = "people" }: CardProps) => {
  const [modal, setModal] = useState(false);
  const [image, setImage] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const imgId = getRandomInt(100);
    setImage(`https://picsum.photos/id/${imgId}/400/400`);
  }, []);

  const getDisplayName = () => {
    return data.name || data.title || "Unknown";
  };

  const getSubtitle = () => {
    if (type === "people") {
      return data.species?.length > 0 ? "Human" : "Unknown";
    }
    if (type === "planets") {
      return data.climate || "Unknown climate";
    }
    if (type === "starships") {
      return data.model || "Unknown model";
    }
    if (type === "vehicles") {
      return data.model || "Unknown model";
    }
    if (type === "species") {
      return data.classification || "Unknown classification";
    }
    if (type === "films") {
      return data.director || "Unknown director";
    }
    return "";
  };

  const getColor = () => {
    if (type === "people") {
      const species = getSubtitle();
      return getColorForSpecies(species);
    }
    // Different colors for different types
    const colors: Record<string, { primary: string; secondary: string }> = {
      planets: { primary: '#059669', secondary: '#34d399' },
      starships: { primary: '#2563eb', secondary: '#60a5fa' },
      vehicles: { primary: '#d97706', secondary: '#fbbf24' },
      species: { primary: '#7c3aed', secondary: '#a78bfa' },
      films: { primary: '#dc2626', secondary: '#f87171' },
    };
    return colors[type] || { primary: '#7c3aed', secondary: '#a78bfa' };
  };

  const colorScheme = getColor();

  return (
    <>
      <div 
        className="group cursor-pointer transform transition-all duration-300 hover:scale-105 hover:z-10"
        onClick={() => setModal(true)}
      >
        <div 
          className="rounded-2xl overflow-hidden shadow-xl relative"
          style={{ 
            background: `linear-gradient(135deg, ${colorScheme.primary}, ${colorScheme.secondary})`,
            boxShadow: `0 8px 32px ${colorScheme.primary}40`
          }}
        >
          <div className="relative p-4 bg-black/30 backdrop-blur-sm hover:bg-black/20 transition-all duration-300">
            <div className="relative w-full aspect-square mb-3 overflow-hidden rounded-xl">
              {isLoading && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
              )}
              <img
                src={image}
                alt={getDisplayName()}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                onLoad={() => setIsLoading(false)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            
            <div className="text-center">
              <h3 className="text-white font-semibold text-lg group-hover:text-[#F30050] transition-colors duration-300">
                {getDisplayName()}
              </h3>
              <div className="flex items-center justify-center gap-2 mt-2">
                <span 
                  className="px-3 py-1 rounded-full text-xs font-medium text-white/80 backdrop-blur-sm"
                  style={{ background: `${colorScheme.primary}60` }}
                >
                  {getSubtitle() || type}
                </span>
                <span className="text-white/40 text-xs">
                  {data.films?.length || 0} films
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {modal && (
        <Modal 
          close={() => setModal(false)} 
          data={data} 
          img={image} 
          setImg={setImage}
          type={type}
        />
      )}
    </>
  );
};

export default Card;