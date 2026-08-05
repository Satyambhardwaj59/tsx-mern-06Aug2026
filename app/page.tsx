
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Grid from "@/components/Grid";
import type { SwPerson, SwPlanet, SwStarship, SwVehicle, SwSpecies, SwFilm } from "@/types/starwars";
import Loader from "@/components/Loader";
import ErrorState from "@/components/ErrorState";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import axios from 'axios';

type StarWarsData = SwPerson | SwPlanet | SwStarship | SwVehicle | SwSpecies | SwFilm;

function HomeContent() {
  const [pageNo, setPageNo] = useState<number>(1);
  const [allData, setAllData] = useState<StarWarsData[]>([]);
  const [error, setError] = useState<string>("");
  const [searchData, setSearchData] = useState<StarWarsData[]>([]);
  const [loader, setLoader] = useState<boolean>(true);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [isDataLoaded, setIsDataLoaded] = useState<boolean>(false);
  const [currentType, setCurrentType] = useState<string>("people");
  const [filters, setFilters] = useState({
    search: "",
    homeworld: "",
    film: "",
    species: ""
  });

  const { isLoggedIn } = useAuth();
  const router = useRouter();

  const API_BASE_URL = "https://swapi.info/api";

  async function GetData(type: string = currentType) {
    setLoader(true);
    setError("");
    setIsDataLoaded(false);
    try {
      const response = await axios.get(`${API_BASE_URL}/${type}`);
      
      if (response.status !== 200) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      let dataArray: StarWarsData[] = [];
      if (Array.isArray(response.data)) {
        dataArray = response.data;
      } else if (response.data.results && Array.isArray(response.data.results)) {
        dataArray = response.data.results;
      } else {
        dataArray = [];
      }

      const totalCount = dataArray.length;
      const totalPagesCount = Math.ceil(totalCount / 10) || 1;
      setTotalPages(totalPagesCount);
      
      setAllData(dataArray);
      
      const initialData = dataArray.slice(0, 10);
      setSearchData(initialData);
      setIsDataLoaded(true);
      setLoader(false);
    } catch (err) {
      console.error("Error fetching data:", err);
      setError(err instanceof Error ? err.message : "Something went wrong");
      setLoader(false);
      setIsDataLoaded(true);
    }
  }

  useEffect(() => {
    GetData();
  }, []);

  useEffect(() => {
    if (isDataLoaded && Array.isArray(allData) && allData.length > 0) {
      applyFilters();
    }
  }, [pageNo, filters, allData, isDataLoaded]);

  const applyFilters = () => {
    if (!Array.isArray(allData) || allData.length === 0) {
      setSearchData([]);
      return;
    }

    let filtered = [...allData];

    if (filters.search && filters.search.trim()) {
      const searchTerm = filters.search.toLowerCase().trim();
      filtered = filtered.filter((item: StarWarsData) => {
        if ('name' in item && item.name) {
          return item.name.toLowerCase().includes(searchTerm);
        }
        if ('title' in item && item.title) {
          return item.title.toLowerCase().includes(searchTerm);
        }
        return JSON.stringify(item).toLowerCase().includes(searchTerm);
      });
    }

    if (currentType === "people") {
      if (filters.homeworld) {
        filtered = filtered.filter((person: StarWarsData) => {
          if ('homeworld' in person && person.homeworld) {
            return person.homeworld.includes(filters.homeworld);
          }
          return false;
        });
      }

      if (filters.species) {
        filtered = filtered.filter((person: StarWarsData) => {
          if ('species' in person && person.species && Array.isArray(person.species)) {
            return person.species.some((species: string) => species && species.includes(filters.species));
          }
          return false;
        });
      }
    }

    if (filters.film) {
      filtered = filtered.filter((item: StarWarsData) => {
        if ('films' in item && item.films && Array.isArray(item.films)) {
          return item.films.some((film: string) => film && film.includes(filters.film));
        }
        return false;
      });
    }

    const start = (pageNo - 1) * 10;
    const end = Math.min(start + 10, filtered.length);
    setSearchData(filtered.slice(start, end));
  };

  const SetCurrentPage = (page: number) => {
    setPageNo(page);
  };

  const handleSearch = (query: string) => {
    setFilters(prev => ({ ...prev, search: query }));
    setPageNo(1);
  };

  const handleFilter = (filterType: string, value: string) => {
    setFilters(prev => ({ ...prev, [filterType]: value }));
    setPageNo(1);
  };

  const handleTypeChange = (type: string) => {
    setCurrentType(type);
    setPageNo(1);
    setFilters({
      search: "",
      homeworld: "",
      film: "",
      species: ""
    });
    GetData(type);
  };

  if (error) {
    return <ErrorState error={error} onRetry={() => GetData(currentType)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a0b2e] via-[#2d1b4e] to-[#0d0d2b]">
      <div className="flex w-screen">
        <div className="w-screen">
          <Navbar 
            search={handleSearch} 
            getPage={pageNo} 
            onFilter={handleFilter}
            filters={filters}
            currentType={currentType}
            onTypeChange={handleTypeChange}
          />
          <div className="mt-28 h-[calc(100vh-180px)]">
            {loader ? <Loader /> : <Grid data={searchData} type={currentType} />}
          </div>
        </div>
      </div>
      <div className="h-14">
        <Footer 
          setPage={SetCurrentPage} 
          getPage={pageNo} 
          totalPages={totalPages}
        />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <ProtectedRoute>
      <HomeContent />
    </ProtectedRoute>
  );
}