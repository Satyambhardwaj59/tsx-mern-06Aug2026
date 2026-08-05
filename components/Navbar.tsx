
// "use client";

// import { useState } from "react";
// import { Search, Filter, X, ChevronDown } from "lucide-react";

// interface NavbarProps {
//   search: (query: string) => void;
//   getPage: number;
//   onFilter: (filterType: string, value: string) => void;
//   filters: {
//     search: string;
//     homeworld: string;
//     film: string;
//     species: string;
//   };
//   currentType: string;
//   onTypeChange: (type: string) => void;
// }

// interface TypeOption {
//   value: string;
//   label: string;
// }

// const Navbar = ({ 
//   search, 
//   getPage, 
//   onFilter, 
//   filters, 
//   currentType, 
//   onTypeChange 
// }: NavbarProps) => {
//   const [query, setQuery] = useState<string>("");
//   const [showFilters, setShowFilters] = useState<boolean>(false);
//   const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
//   const [showLogin, setShowLogin] = useState<boolean>(false);
//   const [username, setUsername] = useState<string>("");
//   const [password, setPassword] = useState<string>("");
//   const [showTypeDropdown, setShowTypeDropdown] = useState<boolean>(false);

//   const types: TypeOption[] = [
//     { value: "people", label: "👤 People" },
//     { value: "planets", label: "🪐 Planets" },
//     { value: "starships", label: "🚀 Starships" },
//     { value: "vehicles", label: "🚗 Vehicles" },
//     { value: "species", label: "🧬 Species" },
//     { value: "films", label: "🎬 Films" },
//   ];

//   const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value;
//     setQuery(value);
//     search(value);
//   };

//   const handleLogin = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (username && password) {
//       setIsLoggedIn(true);
//       setShowLogin(false);
//       localStorage.setItem('token', 'mock-jwt-token');
//     }
//   };

//   const handleLogout = () => {
//     setIsLoggedIn(false);
//     localStorage.removeItem('token');
//   };

//   const handleTypeSelect = (type: string) => {
//     onTypeChange(type);
//     setShowTypeDropdown(false);
//   };

//   return (
//     <div className="fixed top-0 z-50 w-full bg-[#1a0b2e]/90 backdrop-blur-md border-b border-[#F30050]/30">
//       <div className="container mx-auto px-4 py-3">
//         <div className="flex flex-wrap items-center gap-3">
//           {/* Logo */}
//           <div className="flex items-center gap-2">
//             <div className="text-2xl font-bold bg-gradient-to-r from-[#F30050] to-[#ff6b9d] bg-clip-text text-transparent">
//               SW
//             </div>
//             <span className="hidden sm:inline text-white/60 text-sm">Explorer</span>
//           </div>

//           {/* Type Dropdown */}
//           <div className="relative">
//             <button
//               onClick={() => setShowTypeDropdown(!showTypeDropdown)}
//               className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors border border-white/20"
//             >
//               <span>
//                 {types.find((t: TypeOption) => t.value === currentType)?.label || "Select Type"}
//               </span>
//               <ChevronDown className={`w-4 h-4 transition-transform ${showTypeDropdown ? 'rotate-180' : ''}`} />
//             </button>

//             {showTypeDropdown && (
//               <div className="absolute top-full left-0 mt-2 w-48 bg-[#1a0b2e] rounded-lg border border-white/10 shadow-xl overflow-hidden z-50">
//                 {types.map((type: TypeOption) => (
//                   <button
//                     key={type.value}
//                     onClick={() => handleTypeSelect(type.value)}
//                     className={`w-full text-left px-4 py-3 text-sm transition-colors hover:bg-white/10 ${
//                       currentType === type.value ? 'bg-[#F30050]/20 text-[#F30050]' : 'text-white/80'
//                     }`}
//                   >
//                     {type.label}
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Search Bar */}
//           <div className="flex-1 min-w-[200px] relative">
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 w-4 h-4" />
//               <input
//                 type="text"
//                 placeholder={`Search ${currentType}...`}
//                 className="w-full bg-white/10 text-white placeholder-white/40 rounded-full py-2.5 pl-10 pr-12 border border-white/20 focus:border-[#F30050] focus:outline-none transition-all duration-300"
//                 value={query}
//                 onChange={handleSearch}
//               />
//               {query && (
//                 <button
//                   onClick={() => {
//                     setQuery("");
//                     search("");
//                   }}
//                   className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
//                 >
//                   <X className="w-4 h-4" />
//                 </button>
//               )}
//             </div>
//           </div>

//           {/* Actions */}
//           <div className="flex items-center gap-2">
//             <button
//               onClick={() => setShowFilters(!showFilters)}
//               className={`p-2 rounded-full transition-colors ${
//                 showFilters ? 'bg-[#F30050]/20 text-[#F30050]' : 'hover:bg-white/10 text-white/60 hover:text-white'
//               }`}
//             >
//               <Filter className="w-5 h-5" />
//             </button>

//             {isLoggedIn ? (
//               <button
//                 onClick={handleLogout}
//                 className="px-4 py-2 rounded-full bg-[#F30050] text-white text-sm font-medium hover:bg-[#d00045] transition-colors"
//               >
//                 Logout
//               </button>
//             ) : (
//               <button
//                 onClick={() => setShowLogin(true)}
//                 className="px-4 py-2 rounded-full bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-colors"
//               >
//                 Login
//               </button>
//             )}
//           </div>
//         </div>

//         {/* Filters */}
//         {showFilters && (
//           <div className="mt-3 p-4 bg-white/5 rounded-lg border border-white/10">
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
//               {currentType === "people" && (
//                 <>
//                   <select
//                     onChange={(e) => onFilter('homeworld', e.target.value)}
//                     className="bg-white/10 text-white rounded-lg px-3 py-2 border border-white/20 focus:border-[#F30050] focus:outline-none"
//                   >
//                     <option value="">All Homeworlds</option>
//                     <option value="Tatooine">Tatooine</option>
//                     <option value="Naboo">Naboo</option>
//                     <option value="Coruscant">Coruscant</option>
//                   </select>

//                   <select
//                     onChange={(e) => onFilter('species', e.target.value)}
//                     className="bg-white/10 text-white rounded-lg px-3 py-2 border border-white/20 focus:border-[#F30050] focus:outline-none"
//                   >
//                     <option value="">All Species</option>
//                     <option value="Human">Human</option>
//                     <option value="Droid">Droid</option>
//                     <option value="Wookie">Wookie</option>
//                   </select>
//                 </>
//               )}

//               <select
//                 onChange={(e) => onFilter('film', e.target.value)}
//                 className="bg-white/10 text-white rounded-lg px-3 py-2 border border-white/20 focus:border-[#F30050] focus:outline-none"
//               >
//                 <option value="">All Films</option>
//                 <option value="1">Episode I</option>
//                 <option value="2">Episode II</option>
//                 <option value="3">Episode III</option>
//                 <option value="4">Episode IV</option>
//                 <option value="5">Episode V</option>
//                 <option value="6">Episode VI</option>
//               </select>

//               <button
//                 onClick={() => {
//                   onFilter('homeworld', '');
//                   onFilter('species', '');
//                   onFilter('film', '');
//                 }}
//                 className="text-white/60 hover:text-white text-sm underline"
//               >
//                 Clear Filters
//               </button>
//             </div>
//           </div>
//         )}

//         {/* Login Modal */}
//         {/* {showLogin && (
//           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
//             <div className="bg-[#1a0b2e] p-8 rounded-2xl border border-white/20 max-w-md w-full">
//               <h2 className="text-2xl font-bold text-white mb-6">Login</h2>
//               <form onSubmit={handleLogin} className="space-y-4">
//                 <input
//                   type="text"
//                   placeholder="Username"
//                   value={username}
//                   onChange={(e) => setUsername(e.target.value)}
//                   className="w-full bg-white/10 text-white rounded-lg px-4 py-3 border border-white/20 focus:border-[#F30050] focus:outline-none"
//                 />
//                 <input
//                   type="password"
//                   placeholder="Password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="w-full bg-white/10 text-white rounded-lg px-4 py-3 border border-white/20 focus:border-[#F30050] focus:outline-none"
//                 />
//                 <button
//                   type="submit"
//                   className="w-full bg-[#F30050] text-white py-3 rounded-lg font-medium hover:bg-[#d00045] transition-colors"
//                 >
//                   Login
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => setShowLogin(false)}
//                   className="w-full text-white/60 hover:text-white text-sm"
//                 >
//                   Cancel
//                 </button>
//               </form>
//             </div>
//           </div>
//         )} */}


//         {showLogin && (
//   <div className="fixed inset-0 z-[9999] grid place-items-center bg-black/70 backdrop-blur-sm p-4">
//     <div className="w-full max-w-md rounded-2xl border border-white/20 bg-[#1a0b2e] p-8">
//       <h2 className="mb-6 text-2xl font-bold text-white">Login</h2>

//       <form onSubmit={handleLogin} className="space-y-4">
//         <input
//           type="text"
//           placeholder="Username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//           className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white focus:border-[#F30050] focus:outline-none"
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white focus:border-[#F30050] focus:outline-none"
//         />

//         <button
//           type="submit"
//           className="w-full rounded-lg bg-[#F30050] py-3 font-medium text-white transition-colors hover:bg-[#d00045]"
//         >
//           Login
//         </button>

//         <button
//           type="button"
//           onClick={() => setShowLogin(false)}
//           className="w-full text-sm text-white/60 hover:text-white"
//         >
//           Cancel
//         </button>
//       </form>
//     </div>
//   </div>
// )}
//       </div>
//     </div>
//   );
// };

// export default Navbar;




"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Filter, X, ChevronDown, User, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface NavbarProps {
  search: (query: string) => void;
  getPage: number;
  onFilter: (filterType: string, value: string) => void;
  filters: {
    search: string;
    homeworld: string;
    film: string;
    species: string;
  };
  currentType: string;
  onTypeChange: (type: string) => void;
}

interface TypeOption {
  value: string;
  label: string;
}

const Navbar = ({
  search,
  getPage,
  onFilter,
  filters,
  currentType,
  onTypeChange
}: NavbarProps) => {
  const [query, setQuery] = useState<string>("");
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [showTypeDropdown, setShowTypeDropdown] = useState<boolean>(false);

  const { isLoggedIn, user, logout } = useAuth();
  const router = useRouter();

  const types: TypeOption[] = [
    { value: "people", label: "👤 People" },
    { value: "planets", label: "🪐 Planets" },
    { value: "starships", label: "🚀 Starships" },
    { value: "vehicles", label: "🚗 Vehicles" },
    { value: "species", label: "🧬 Species" },
    { value: "films", label: "🎬 Films" },
  ];

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    search(value);
  };

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const handleTypeSelect = (type: string) => {
    onTypeChange(type);
    setShowTypeDropdown(false);
  };

  return (
    <div className="fixed top-0 z-50 w-full bg-[#1a0b2e]/90 backdrop-blur-md border-b border-[#F30050]/30">
      <div className="container mx-auto px-4 py-3">
        <div className="flex flex-wrap items-center gap-3">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold bg-gradient-to-r from-[#F30050] to-[#ff6b9d] bg-clip-text text-transparent">
              SW
            </div>
            <span className="hidden sm:inline text-white/60 text-sm">Explorer</span>
          </div>

          {/* Type Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowTypeDropdown(!showTypeDropdown)}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors border border-white/20"
            >
              <span>
                {types.find((t: TypeOption) => t.value === currentType)?.label || "Select Type"}
              </span>
              <ChevronDown className={`w-4 h-4 transition-transform ${showTypeDropdown ? 'rotate-180' : ''}`} />
            </button>

            {showTypeDropdown && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-[#1a0b2e] rounded-lg border border-white/10 shadow-xl overflow-hidden z-50">
                {types.map((type: TypeOption) => (
                  <button
                    key={type.value}
                    onClick={() => handleTypeSelect(type.value)}
                    className={`w-full text-left px-4 py-3 text-sm transition-colors hover:bg-white/10 ${currentType === type.value ? 'bg-[#F30050]/20 text-[#F30050]' : 'text-white/80'
                      }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Search Bar */}
          <div className="flex-1 min-w-[200px] relative">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 w-4 h-4" />
              <input
                type="text"
                placeholder={`Search ${currentType}...`}
                className="w-full bg-white/10 text-white placeholder-white/40 rounded-full py-2.5 pl-10 pr-12 border border-white/20 focus:border-[#F30050] focus:outline-none transition-all duration-300"
                value={query}
                onChange={handleSearch}
              />
              {query && (
                <button
                  onClick={() => {
                    setQuery("");
                    search("");
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`p-2 rounded-full transition-colors ${showFilters ? 'bg-[#F30050]/20 text-[#F30050]' : 'hover:bg-white/10 text-white/60 hover:text-white'
                }`}
            >
              <Filter className="w-5 h-5" />
            </button>

            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-sm">
                  <User className="w-4 h-4" />
                  {/* <span className="hidden sm:inline">{user}</span> */}
                  <span className="flex size-7 items-center justify-center rounded-full bg-[#F30050] font-semibold uppercase text-white">
                    {user?.charAt(0)}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-full bg-[#F30050] text-white text-sm font-medium hover:bg-[#d00045] transition-colors shadow-lg shadow-[#F30050]/30"
                >
                  <span className="flex items-center gap-2">
                    <LogOut className="w-4 h-4" />
                    <span className="hidden sm:inline">Logout</span>
                  </span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => router.push("/login")}
                className="px-4 py-2 rounded-full bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-colors"
              >
                Login
              </button>
            )}
          </div>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="mt-3 p-4 bg-white/5 rounded-lg border border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
              {currentType === "people" && (
                <>
                  <select
                    value={filters.homeworld}
                    onChange={(e) => onFilter('homeworld', e.target.value)}
                    className="bg-white/10 text-white rounded-lg px-3 py-2 border border-white/20 focus:border-[#F30050] focus:outline-none"
                  >
                    <option className="text-black" value="">All Homeworlds</option>
                    <option className="text-black" value="Tatooine">Tatooine</option>
                    <option className="text-black" value="Naboo">Naboo</option>
                    <option className="text-black" value="Coruscant">Coruscant</option>
                  </select>

                  <select
                   value={filters.species}
                    onChange={(e) => onFilter('species', e.target.value)}
                    className="bg-white/10 text-white rounded-lg px-3 py-2 border border-white/20 focus:border-[#F30050] focus:outline-none"
                  >
                    <option className="text-black" value="">All Species</option>
                    <option className="text-black" value="Human">Human</option>
                    <option className="text-black" value="Droid">Droid</option>
                    <option className="text-black" value="Wookie">Wookie</option>
                  </select>
                </>
              )}

              <select
                onChange={(e) => onFilter('film', e.target.value)}
                value={filters.film}
                className="bg-white/10 text-white rounded-lg px-3 py-2 border border-white/20 focus:border-[#F30050] focus:outline-none"
              >
                <option className="text-black" value="">All Films</option>
                <option className="text-black" value="1">Episode I</option>
                <option className="text-black" value="2">Episode II</option>
                <option className="text-black" value="3">Episode III</option>
                <option className="text-black" value="4">Episode IV</option>
                <option className="text-black" value="5">Episode V</option>
                <option className="text-black" value="6">Episode VI</option>
              </select>

              <button
                onClick={() => {
                  onFilter('homeworld', '');
                  onFilter('species', '');
                  onFilter('film', '');
                }}
                className="text-white/60 hover:text-white text-sm underline"
              >
                Clear Filters
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;