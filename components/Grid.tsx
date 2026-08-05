import Card from "./Card";
import type { SwPerson, SwPlanet, SwStarship, SwVehicle, SwSpecies, SwFilm } from "@/types/starwars";

type StarWarsData = SwPerson | SwPlanet | SwStarship | SwVehicle | SwSpecies | SwFilm;

interface GridProps {
  data: StarWarsData[];
  type?: string;
}

const Grid = ({ data, type = "people" }: GridProps) => {
  // Check if data exists and is an array
  if (!data || !Array.isArray(data)) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-white/40">No data available</div>
      </div>
    );
  }

  // Show "no results" when data array is empty
  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-white/60">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <p className="text-lg font-medium text-white/80">No {type} found</p>
          <p className="text-sm text-white/40 mt-2">Try adjusting your search or filters</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {data.map((element: StarWarsData, index: number) => (
          <Card key={(element as any).url || (element as any).id || index} data={element} type={type} />
        ))}
      </div>
    </div>
  );
};

export default Grid;