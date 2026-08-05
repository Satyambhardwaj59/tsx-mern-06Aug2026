// "use client";

// import { useEffect, useState } from "react";
// import type { SwPerson, SwPlanet } from "../types/starwars";

// interface ModalProps {
//   data: SwPerson;
//   close: () => void;
//   img: string;
//   setImg: (img: string) => void;
// }

// const Modal = ({ data, close, img, setImg }: ModalProps) => {
//   const [home, setHome] = useState<SwPlanet>();

//   useEffect(() => {
//     GetHome(data);
//     setImg(img);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   });

//   async function GetHome(data: SwPerson) {
//     const resp = await fetch(data.homeworld);
//     const home = await resp.json();
//     setHome(home);
//   }

//   function GetDate(ip: string) {
//     const date = new Date(ip);
//     const dateString = [date.getDate(), date.getMonth() + 1, date.getFullYear()].join("/");
//     return dateString;
//   }

//   return (
//     <div className="fixed inset-0 z-10 flex items-center justify-center bg-[#380554a8] text-[#380554]">
//       <div className="relative flex w-fit rounded-[10px] bg-[#ffcaca] p-2.5">
//         <div className="mr-2.5 w-1/2">
//           {/* eslint-disable-next-line @next/next/no-img-element */}
//           <img src={img} alt="" className="h-full w-full" />
//         </div>
//         <div className="w-1/2">
//           {/* modal close button */}
//           <button
//             className="absolute -top-2.5 -right-2.5 h-[30px] w-[30px] cursor-pointer rounded-full border-none bg-black text-white"
//             onClick={close}
//           >
//             X
//           </button>
//           <div className="text-center">
//             <h2 className="mt-0">{data.name}</h2>
//           </div>
//           {/* modal details */}
//           <div className="mb-2.5 flex justify-between">
//             <p className="mr-5">Height</p>
//             <p>{(Number(data.height) * 0.01).toFixed(2)}m</p>
//           </div>
//           <div className="mb-2.5 flex justify-between">
//             <p className="mr-5">Mass</p>
//             <p>{parseFloat(data.mass).toFixed(2)}kg</p>
//           </div>
//           <div className="mb-2.5 flex justify-between">
//             <p className="mr-5">Birth year</p>
//             <p>{data.birth_year}</p>
//           </div>
//           <div className="mb-2.5 flex justify-between">
//             <p className="mr-5">Created At</p>
//             <p>{GetDate(data.created)}</p>
//           </div>
//           <div className="mb-2.5 flex justify-between">
//             <p className="mr-5">Films appeared in</p>
//             <p>{data.films.length}</p>
//           </div>
//           {/* modal homeworld details */}
//           <div className="text-center">
//             <h4>Home World</h4>
//           </div>
//           {home ? (
//             <>
//               <div className="mb-2.5 flex justify-between">
//                 <p className="mr-5">Name</p>
//                 <p>{home?.name}</p>
//               </div>
//               <div className="mb-2.5 flex justify-between">
//                 <p className="mr-5">Climate</p>
//                 <p>{home?.climate}</p>
//               </div>
//               <div className="mb-2.5 flex justify-between">
//                 <p className="mr-5">Population</p>
//                 <p>{home?.population}</p>
//               </div>
//             </>
//           ) : (
//             <>Loaading...</>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Modal;





// "use client";

// import { useEffect, useState } from "react";
// import type { SwPerson, SwPlanet } from "../types/starwars";
// import { X, Calendar, Ruler, Weight, Film, Globe, Thermometer, Users, Mountain } from "lucide-react";

// interface ModalProps {
//   data: SwPerson;
//   close: () => void;
//   img: string;
//   setImg: (img: string) => void;
// }

// const Modal = ({ data, close, img, setImg }: ModalProps) => {
//   const [home, setHome] = useState<SwPlanet | null>(null);
//   const [loadingHome, setLoadingHome] = useState(true);

//   useEffect(() => {
//     const fetchHomeworld = async () => {
//       setLoadingHome(true);
//       try {
//         const resp = await fetch(data.homeworld);
//         const homeData = await resp.json();
//         setHome(homeData);
//       } catch (error) {
//         console.error("Error fetching homeworld:", error);
//       } finally {
//         setLoadingHome(false);
//       }
//     };
    
//     fetchHomeworld();
//   }, [data.homeworld]);

//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     const day = String(date.getDate()).padStart(2, '0');
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const year = date.getFullYear();
//     return `${day}-${month}-${year}`;
//   };

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
//       <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-[#1a0b2e] to-[#2d1b4e] rounded-2xl border border-white/10 shadow-2xl">
//         {/* Close Button */}
//         <button
//           onClick={close}
//           className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white/60 hover:text-white z-10"
//         >
//           <X className="w-5 h-5" />
//         </button>

//         <div className="grid md:grid-cols-2 gap-6 p-6">
//           {/* Left Column - Image */}
//           <div className="relative">
//             <div className="rounded-xl overflow-hidden bg-gradient-to-br from-[#F30050]/20 to-purple-500/20">
//               <img
//                 src={img}
//                 alt={data.name}
//                 className="w-full h-auto object-cover"
//               />
//             </div>
            
//             {/* Quick Stats */}
//             <div className="mt-4 grid grid-cols-2 gap-2">
//               <div className="bg-white/5 rounded-lg p-3 text-center">
//                 <div className="text-white/40 text-xs">Height</div>
//                 <div className="text-white font-semibold">
//                   {(Number(data.height) * 0.01).toFixed(2)}m
//                 </div>
//               </div>
//               <div className="bg-white/5 rounded-lg p-3 text-center">
//                 <div className="text-white/40 text-xs">Mass</div>
//                 <div className="text-white font-semibold">
//                   {parseFloat(data.mass).toFixed(1)}kg
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Right Column - Details */}
//           <div className="space-y-4">
//             <div>
//               <h2 className="text-3xl font-bold text-white mb-1">{data.name}</h2>
//               <div className="flex items-center gap-2 text-white/60 text-sm">
//                 <span>Born: {data.birth_year}</span>
//                 <span className="w-1 h-1 rounded-full bg-white/20" />
//                 <span>Added: {formatDate(data.created)}</span>
//               </div>
//             </div>

//             <div className="grid grid-cols-2 gap-3">
//               <div className="bg-white/5 rounded-lg p-3">
//                 <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
//                   <Film className="w-3 h-3" />
//                   <span>Films</span>
//                 </div>
//                 <div className="text-white font-semibold">{data.films?.length || 0}</div>
//               </div>
//               <div className="bg-white/5 rounded-lg p-3">
//                 <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
//                   <Users className="w-3 h-3" />
//                   <span>Species</span>
//                 </div>
//                 <div className="text-white font-semibold">
//                   {data.species?.length > 0 ? "Human" : "Unknown"}
//                 </div>
//               </div>
//             </div>

//             {/* Homeworld Section */}
//             <div className="bg-white/5 rounded-lg p-4 border border-white/5">
//               <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
//                 <Globe className="w-4 h-4 text-[#F30050]" />
//                 Homeworld
//               </h3>
              
//               {loadingHome ? (
//                 <div className="flex items-center justify-center py-4">
//                   <div className="w-6 h-6 border-2 border-[#F30050] border-t-transparent rounded-full animate-spin" />
//                 </div>
//               ) : home ? (
//                 <div className="space-y-2">
//                   <div className="flex justify-between items-center">
//                     <span className="text-white/40 text-sm">Name</span>
//                     <span className="text-white font-medium">{home.name}</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-white/40 text-sm">Climate</span>
//                     <span className="text-white font-medium capitalize">{home.climate}</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-white/40 text-sm">Terrain</span>
//                     <span className="text-white font-medium capitalize">{home.terrain}</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-white/40 text-sm">Population</span>
//                     <span className="text-white font-medium">
//                       {Number(home.population).toLocaleString()}
//                     </span>
//                   </div>
//                 </div>
//               ) : (
//                 <div className="text-white/40 text-sm">No homeworld data available</div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Modal;




"use client";

import { useEffect, useState } from "react";
import type { SwPerson, SwPlanet } from "../types/starwars";
import { X, Calendar, Ruler, Weight, Film, Globe, Thermometer, Users, Mountain, Shield, Rocket, Car, Eye, Hash } from "lucide-react";

interface ModalProps {
  data: any;
  close: () => void;
  img: string;
  setImg: (img: string) => void;
  type?: string;
}

const Modal = ({ data, close, img, setImg, type = "people" }: ModalProps) => {
  const [home, setHome] = useState<SwPlanet | null>(null);
  const [loadingHome, setLoadingHome] = useState(false);

  useEffect(() => {
    // Only fetch homeworld for people type
    if (type === "people" && data.homeworld) {
      const fetchHomeworld = async () => {
        setLoadingHome(true);
        try {
          const resp = await fetch(data.homeworld);
          const homeData = await resp.json();
          setHome(homeData);
        } catch (error) {
          console.error("Error fetching homeworld:", error);
        } finally {
          setLoadingHome(false);
        }
      };
      
      fetchHomeworld();
    }
  }, [data.homeworld, type]);

  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const getDisplayName = () => {
    return data.name || data.title || "Unknown";
  };

  const renderDetails = () => {
    switch(type) {
      case "people":
        return (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                  <Ruler className="w-3 h-3" />
                  <span>Height</span>
                </div>
                <div className="text-white font-semibold">
                  {(Number(data.height) * 0.01).toFixed(2)}m
                </div>
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                  <Weight className="w-3 h-3" />
                  <span>Mass</span>
                </div>
                <div className="text-white font-semibold">
                  {parseFloat(data.mass).toFixed(1)}kg
                </div>
              </div>
            </div>

            <div className="bg-white/5 rounded-lg p-4 border border-white/5">
              <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#F30050]" />
                Homeworld
              </h3>
              
              {loadingHome ? (
                <div className="flex items-center justify-center py-4">
                  <div className="w-6 h-6 border-2 border-[#F30050] border-t-transparent rounded-full animate-spin" />
                </div>
              ) : home ? (
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-white/40 text-sm">Name</span>
                    <span className="text-white font-medium">{home.name}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/40 text-sm">Climate</span>
                    <span className="text-white font-medium capitalize">{home.climate}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/40 text-sm">Terrain</span>
                    <span className="text-white font-medium capitalize">{home.terrain}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/40 text-sm">Population</span>
                    <span className="text-white font-medium">
                      {Number(home.population).toLocaleString()}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="text-white/40 text-sm">No homeworld data available</div>
              )}
            </div>
          </>
        );

      case "planets":
        return (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                  <Globe className="w-3 h-3" />
                  <span>Climate</span>
                </div>
                <div className="text-white font-semibold capitalize">{data.climate}</div>
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                  <Mountain className="w-3 h-3" />
                  <span>Terrain</span>
                </div>
                <div className="text-white font-semibold capitalize">{data.terrain}</div>
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                  <Users className="w-3 h-3" />
                  <span>Population</span>
                </div>
                <div className="text-white font-semibold">{Number(data.population).toLocaleString()}</div>
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                  <Hash className="w-3 h-3" />
                  <span>Diameter</span>
                </div>
                <div className="text-white font-semibold">{Number(data.diameter).toLocaleString()} km</div>
              </div>
            </div>
          </>
        );

      case "starships":
      case "vehicles":
        return (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                  <Rocket className="w-3 h-3" />
                  <span>Model</span>
                </div>
                <div className="text-white font-semibold">{data.model}</div>
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                  <Car className="w-3 h-3" />
                  <span>Manufacturer</span>
                </div>
                <div className="text-white font-semibold">{data.manufacturer}</div>
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                  <Users className="w-3 h-3" />
                  <span>Crew</span>
                </div>
                <div className="text-white font-semibold">{data.crew}</div>
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                  <Hash className="w-3 h-3" />
                  <span>Passengers</span>
                </div>
                <div className="text-white font-semibold">{data.passengers}</div>
              </div>
            </div>
          </>
        );

      case "species":
        return (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                  <Eye className="w-3 h-3" />
                  <span>Classification</span>
                </div>
                <div className="text-white font-semibold capitalize">{data.classification}</div>
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                  <Users className="w-3 h-3" />
                  <span>Designation</span>
                </div>
                <div className="text-white font-semibold capitalize">{data.designation}</div>
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                  <Hash className="w-3 h-3" />
                  <span>Average Height</span>
                </div>
                <div className="text-white font-semibold">{data.average_height} cm</div>
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                  <Shield className="w-3 h-3" />
                  <span>Language</span>
                </div>
                <div className="text-white font-semibold">{data.language}</div>
              </div>
            </div>
          </>
        );

      case "films":
        return (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                  <Calendar className="w-3 h-3" />
                  <span>Director</span>
                </div>
                <div className="text-white font-semibold">{data.director}</div>
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                  <Shield className="w-3 h-3" />
                  <span>Producer</span>
                </div>
                <div className="text-white font-semibold">{data.producer}</div>
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                  <Calendar className="w-3 h-3" />
                  <span>Release Date</span>
                </div>
                <div className="text-white font-semibold">{data.release_date}</div>
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                  <Hash className="w-3 h-3" />
                  <span>Episode</span>
                </div>
                <div className="text-white font-semibold">Episode {data.episode_id}</div>
              </div>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-[#1a0b2e] to-[#2d1b4e] rounded-2xl border border-white/10 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={close}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white/60 hover:text-white z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid md:grid-cols-2 gap-6 p-6">
          {/* Left Column - Image */}
          <div className="relative">
            <div className="rounded-xl overflow-hidden bg-gradient-to-br from-[#F30050]/20 to-purple-500/20">
              <img
                src={img}
                alt={getDisplayName()}
                className="w-full h-auto object-cover"
              />
            </div>
            
            {/* Type Badge */}
            <div className="mt-4">
              <span className="inline-block px-4 py-2 rounded-full bg-white/10 text-white/60 text-xs font-medium">
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </span>
            </div>
          </div>

          {/* Right Column - Details */}
          <div className="space-y-4">
            <div>
              <h2 className="text-3xl font-bold text-white mb-1">{getDisplayName()}</h2>
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <span>Added: {formatDate(data.created)}</span>
                <span className="w-1 h-1 rounded-full bg-white/20" />
                <span>Updated: {formatDate(data.edited)}</span>
              </div>
            </div>

            {renderDetails()}

            {/* Films Section */}
            {data.films && data.films.length > 0 && (
              <div className="bg-white/5 rounded-lg p-4 border border-white/5">
                <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <Film className="w-4 h-4 text-[#F30050]" />
                  Appears in {data.films.length} film{data.films.length > 1 ? 's' : ''}
                </h3>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;