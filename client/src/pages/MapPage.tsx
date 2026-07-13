import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import MapContainer from "@/components/MapContainer";
import { DeviceType, DeviceStatus, CityWithDeviceStatus } from "@shared/schema";

export default function MapPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [filters, setFilters] = useState({
    cities: {} as Record<number, boolean>,
    // Eliminamos los filtros de deviceTypes y deviceStatus
  });

  // Fetch cities from API
  const { data: cities, isLoading: isLoadingCities, isError: isCitiesError } = useQuery<CityWithDeviceStatus[]>({
    queryKey: ['/api/cities'],
  });

  // Toggle sidebar
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Update filters
  const updateCityFilter = (cityId: number, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      cities: {
        ...prev.cities,
        [cityId]: checked
      }
    }));
  };

  // Estas funciones fueron eliminadas ya que no se usan más
  const updateDeviceTypeFilter = (type: DeviceType, checked: boolean) => {
    // No hacemos nada, mantenemos la función para compatibilidad
    console.log("updateDeviceTypeFilter ya no se utiliza");
  };

  const updateStatusFilter = (status: DeviceStatus, checked: boolean) => {
    // No hacemos nada, mantenemos la función para compatibilidad
    console.log("updateStatusFilter ya no se utiliza");
  };

  // Reset all filters (solo ciudades)
  const resetFilters = () => {
    setFilters({
      cities: Object.fromEntries((Array.isArray(cities) ? cities : []).map(city => [city.id, true])),
    });
  };

  // Apply all filters
  const applyFilters = () => {
    // This function is mainly for the UI, since we apply filters reactively
    console.log("Filters applied:", filters);
  };

  // Initialize city filters when data is loaded
  if (cities && Object.keys(filters.cities).length === 0) {
    setFilters(prev => ({
      ...prev,
      cities: Object.fromEntries((Array.isArray(cities) ? cities : []).map(city => [city.id, true]))
    }));
  }

  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col h-screen">
      <Navbar toggleSidebar={toggleSidebar} />
      
      <div className="flex h-[calc(100vh-64px)] gap-1">
        <Sidebar 
          isOpen={isSidebarOpen} 
          cities={Array.isArray(cities) ? cities : []} 
          filters={filters}
          updateCityFilter={updateCityFilter}
          updateDeviceTypeFilter={updateDeviceTypeFilter}
          updateStatusFilter={updateStatusFilter}
          resetFilters={resetFilters}
          applyFilters={applyFilters}
          isLoading={isLoadingCities}
          toggleSidebar={toggleSidebar}
        />
        
        <div className="flex-1 p-2">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200/60 h-full overflow-hidden">
            <MapContainer 
              cities={Array.isArray(cities) ? cities : []} 
              filters={filters}
              isLoading={isLoadingCities}
              isError={isCitiesError}
            />
          </div>
        </div>

      </div>
    </div>
  );
}
