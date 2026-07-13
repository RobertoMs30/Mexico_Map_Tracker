import { useEffect, useRef, useState } from "react";
import { DeviceType, DeviceStatus, CityWithDeviceStatus } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

interface SidebarProps {
  isOpen: boolean;
  cities: CityWithDeviceStatus[];
  filters: {
    cities: Record<number, boolean>;
  };
  updateCityFilter: (cityId: number, checked: boolean) => void;
  updateDeviceTypeFilter: (type: DeviceType, checked: boolean) => void; // mantenemos para compatibilidad
  updateStatusFilter: (status: DeviceStatus, checked: boolean) => void; // mantenemos para compatibilidad
  resetFilters: () => void;
  applyFilters: () => void;
  isLoading: boolean;
  toggleSidebar?: () => void;
}

// Interfaz TDT
interface TDTItem {
  id: number;
  name: string;
  location: string;
  type: string;
  hasDetails?: boolean;
}

// Datos de TDT Noreste (antes Noroeste)
const tdtNoreste: TDTItem[] = [
  { id: 1, name: "Tampico", location: "Tampico", type: "MUX Adtec", hasDetails: true },
  { id: 2, name: "Ciudad Victoria", location: "Cd. Victoria", type: "MUX Adtec", hasDetails: true },
  { id: 3, name: "Reynosa", location: "Reynosa", type: "MUX Wellav", hasDetails: true },
  { id: 4, name: "Matamoros", location: "Matamoros", type: "MUX Video", hasDetails: true },
  { id: 5, name: "Nuevo Laredo", location: "Nuevo Laredo", type: "MUX Adtec", hasDetails: true },
  { id: 6, name: "Linares", location: "Linares", type: "MUX Adtec", hasDetails: true }
];

// Datos de TDT Centro
const tdtCentro: TDTItem[] = [
  { id: 1, name: "León", location: "León", type: "MUX Adtec", hasDetails: true },
  { id: 2, name: "Guadalajara", location: "Guadalajara", type: "Enc/MUX Linear BK", hasDetails: true },
  { id: 3, name: "Puebla", location: "Puebla", type: "EncMux M", hasDetails: true },
  { id: 4, name: "CDMX", location: "CDMX", type: "EncMux Evertez BK", hasDetails: true }
];

// Datos de TDT Noroeste (antes Noreste)
const tdtNoroeste: TDTItem[] = [
  { id: 1, name: "Torreón", location: "Torreón", type: "MUX Linear", hasDetails: true },
  { id: 2, name: "Durango", location: "Durango", type: "MUX Wellav", hasDetails: true },
  { id: 3, name: "Ciudad Juárez", location: "Cd. Juarez", type: "MUX Linear", hasDetails: true },
  { id: 4, name: "Monterrey", location: "Monterrey", type: "MUX Adtec", hasDetails: true },
  { id: 5, name: "Saltillo", location: "Saltillo", type: "MUX Linear", hasDetails: true }
];

// Datos de Popcorn Decoders - puedes agregar las 11 IPs aquí
const popcornDecodersIPs = [
  { name: "Tampico", ip: "192.168.80.208" },
  { name: "León", ip: "172.16.88.152" },
  { name: "Nuevo Laredo", ip: "172.16.94.52" },
  { name: "Saltillo", ip: "192.168.203.70" },
  { name: "Reynosa", ip: "172.16.91.126" },
  { name: "Guadalajara", ip: "192.168.214.79" },
  { name: "Chiquihuite", ip: "192.168.214.6" },
  { name: "Torreon", ip: "192.168.202.168" },
  { name: "Cd Victoria", ip: "172.16.84.207" },
  { name: "Puebla", ip: "192.168.215.64" }
  
];

// Datos de Decoder Monitoreo - puedes agregar las IPs aquí
const decoderMonitoreoIPs = [
  { name: "Tampico", ip: "172.16.56.5" },
  { name: "Cd Victoria", ip: "172.16.56.6" },
  { name: "Matamoros", ip: "172.16.56.8" },
  { name: "Nuevo Laredo", ip: "172.16.56.9" },
  { name: "Torreon", ip: "172.16.56.10" },
  { name: "Durango", ip: "172.16.56.11" },
  { name: "León", ip: "172.16.56.12" },
  { name: "Puebla", ip: "172.16.56.13" },
  { name: "Guadalajara", ip: "172.16.56.15" },
  { name: "Cd Juarez", ip: "172.16.56.61" }
];

export default function Sidebar({
  isOpen,
  cities,
  filters,
  updateCityFilter,
  updateDeviceTypeFilter,
  updateStatusFilter,
  resetFilters,
  applyFilters,
  isLoading,
  toggleSidebar
}: SidebarProps) {
  const sidebarRef = useRef<HTMLDivElement>(null);

  // Handle clicks outside on mobile
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        sidebarRef.current && 
        !sidebarRef.current.contains(event.target as Node) && 
        window.innerWidth < 1024 && 
        isOpen
      ) {
        // We're clicking outside the sidebar on mobile while it's open
        // This would close the sidebar, but we should let the parent component handle it
        // This is handled in MapPage.tsx with the overlay click
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Show all cities or just a preview
  const [showAllCities, setShowAllCities] = useState(false);
  const displayedCities = showAllCities ? cities : cities.slice(0, 3);
  
  // Estados para mostrar/ocultar secciones TDT - todas cerradas por defecto
  const [showTDTNoroeste, setShowTDTNoroeste] = useState(false);
  const [showTDTCentro, setShowTDTCentro] = useState(false);
  const [showTDTNoreste, setShowTDTNoreste] = useState(false);
  const [showPopcornDecoders, setShowPopcornDecoders] = useState(false);
  const [showDecoderMonitoreo, setShowDecoderMonitoreo] = useState(false);
  
  // Función para abrir detalles de MUX en nueva pestaña
  const handleMuxClick = (item: TDTItem) => {
    if (item.hasDetails) {
      // Caso especial para León que tiene formato de tabla especial
      if (item.location === "León") {
        const leonUrl = `/leon-mux`;
        window.open(leonUrl, '_blank');
      } 
      // Caso especial para Ciudad Juárez que tiene formato de tabla especial
      else if (item.location === "Cd. Juarez") {
        const juarezUrl = `/juarez-mux`;
        window.open(juarezUrl, '_blank');
      }
      // Caso especial para Torreón que tiene formato de tabla especial
      else if (item.location === "Torreón") {
        const torreonUrl = `/torreon-mux`;
        window.open(torreonUrl, '_blank');
      }
      // Caso especial para Guadalajara que tiene formato de tabla especial
      else if (item.location === "Guadalajara") {
        const guadalajaraUrl = `/guadalajara-mux`;
        window.open(guadalajaraUrl, '_blank');
      }
      // Caso especial para Tampico que tiene formato de tabla especial
      else if (item.location === "Tampico") {
        const tampicoUrl = `/tampico-mux`;
        window.open(tampicoUrl, '_blank');
      }
      // Caso especial para Ciudad Victoria que tiene formato de tabla especial
      else if (item.location === "Cd. Victoria") {
        const victoriaUrl = `/victoria-mux`;
        window.open(victoriaUrl, '_blank');
      }
      // Caso especial para Nuevo Laredo que tiene formato de tabla especial
      else if (item.location === "Nuevo Laredo") {
        const nuevoLaredoUrl = `/nuevo-laredo-mux`;
        window.open(nuevoLaredoUrl, '_blank');
      }
      // Caso especial para Saltillo que tiene formato de tabla especial
      else if (item.location === "Saltillo") {
        const saltilloUrl = `/saltillo-mux`;
        window.open(saltilloUrl, '_blank');
      }
      // Caso especial para Monterrey que tiene formato de tabla especial
      else if (item.location === "Monterrey") {
        const monterreyUrl = `/monterrey-mux`;
        window.open(monterreyUrl, '_blank');
      }
      // Caso especial para Durango que tiene formato de tabla especial
      else if (item.location === "Durango") {
        const durangoUrl = `/durango-mux`;
        window.open(durangoUrl, '_blank');
      }
      // Caso especial para Puebla que tiene formato de tabla especial
      else if (item.location === "Puebla") {
        const pueblaUrl = `/puebla-mux`;
        window.open(pueblaUrl, '_blank');
      }
      // Caso especial para Reynosa que tiene formato de tabla especial
      else if (item.location === "Reynosa") {
        const reynosaUrl = `/reynosa-mux`;
        window.open(reynosaUrl, '_blank');
      }
      // Caso especial para Matamoros que tiene formato de tabla especial
      else if (item.location === "Matamoros") {
        const matamorosUrl = `/matamoros-mux`;
        window.open(matamorosUrl, '_blank');
      }
      // Caso especial para Ciudad de México que tiene formato de tabla especial
      else if (item.location === "CDMX") {
        const cdmxUrl = `/ciudad-mexico-mux`;
        window.open(cdmxUrl, '_blank');
      }
      // Caso especial para Linares que tiene formato de tabla especial
      else if (item.location === "Linares") {
        const linaresUrl = `/linares-mux`;
        window.open(linaresUrl, '_blank');
      }
      else {
        // Para otros casos, usar la página normal de detalles
        const detailsUrl = `/mux-details?location=${encodeURIComponent(item.location)}&type=${encodeURIComponent(item.type)}`;
        window.open(detailsUrl, '_blank');
      }
    }
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-10 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}
      
      {/* Sidebar */}
      <aside 
        ref={sidebarRef}
        className={`bg-white/95 backdrop-blur-sm w-64 shadow-xl border-r border-slate-200/50 transition-all duration-300 transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 fixed lg:relative z-20 h-full overflow-y-auto`}
      >
        <div className="p-6">
          {/* Sección TDT Noroeste */}
          <div>
            <div className="sidebar-section-header rounded-xl p-4 mb-4">
              <h2 
                className="text-lg font-semibold text-slate-700 flex items-center justify-between cursor-pointer hover:text-green-700 transition-colors duration-200" 
                onClick={() => setShowTDTNoroeste(!showTDTNoroeste)}
              >
                <div className="flex items-center">
                  <span className="material-icons text-green-600 mr-3">router</span>
                  TDT Noroeste
                </div>
                <span className="material-icons text-slate-500 hover:text-green-600 transition-colors duration-200">
                  {showTDTNoroeste ? 'expand_less' : 'expand_more'}
                </span>
              </h2>
            </div>
            
            {showTDTNoroeste && (
              <div className="space-y-3 pl-2">
                {tdtNoroeste.map((item) => (
                  <div 
                    key={item.id} 
                    className={`flex items-center py-2 hover:bg-gray-50 rounded-md px-2 cursor-pointer transition-colors ${item.hasDetails ? 'hover:bg-green-50' : ''}`}
                    onClick={() => handleMuxClick(item)}
                  >
                    <span className={`material-icons ${item.hasDetails ? 'text-green-600' : 'text-green-500'} mr-2 text-lg`}>
                      router
                    </span>
                    <div>
                      <div className="text-sm font-medium text-gray-700 flex items-center">
                        {item.location}
                        {item.hasDetails && (
                          <span className="material-icons text-xs ml-1 text-blue-500">info</span>
                        )}
                      </div>
                      <div className="text-xs text-gray-500">{item.type}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {/* Sección TDT Centro */}
            <div className="sidebar-section-header rounded-xl p-4 mt-6 mb-4">
              <h2 
                className="text-lg font-semibold text-slate-700 flex items-center justify-between cursor-pointer hover:text-orange-700 transition-colors duration-200" 
                onClick={() => setShowTDTCentro(!showTDTCentro)}
              >
              <div className="flex items-center">
                <span className="material-icons text-orange-600 mr-2">router</span>
                TDT Centro
              </div>
                <span className="material-icons text-slate-500 hover:text-orange-600 transition-colors duration-200">
                  {showTDTCentro ? 'expand_less' : 'expand_more'}
                </span>
              </h2>
            </div>
            
            {showTDTCentro && (
              <div className="space-y-3 pl-2">
                {tdtCentro.map((item) => (
                  <div 
                    key={item.id} 
                    className={`flex items-center py-2 hover:bg-gray-50 rounded-md px-2 cursor-pointer transition-colors ${item.hasDetails ? 'hover:bg-orange-50' : ''}`}
                    onClick={() => handleMuxClick(item)}
                  >
                    <span className={`material-icons ${item.hasDetails ? 'text-orange-600' : 'text-orange-500'} mr-2 text-lg`}>
                      router
                    </span>
                    <div>
                      <div className="text-sm font-medium text-gray-700 flex items-center">
                        {item.location}
                        {item.hasDetails && (
                          <span className="material-icons text-xs ml-1 text-blue-500">info</span>
                        )}
                      </div>
                      <div className="text-xs text-gray-500">{item.type}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {/* Sección TDT Noreste */}
            <div className="sidebar-section-header rounded-xl p-4 mt-6 mb-4">
              <h2 
                className="text-lg font-semibold text-slate-700 flex items-center justify-between cursor-pointer hover:text-blue-700 transition-colors duration-200" 
                onClick={() => setShowTDTNoreste(!showTDTNoreste)}
              >
              <div className="flex items-center">
                <span className="material-icons text-blue-600 mr-2">router</span>
                TDT Noreste
              </div>
                <span className="material-icons text-slate-500 hover:text-blue-600 transition-colors duration-200">
                  {showTDTNoreste ? 'expand_less' : 'expand_more'}
                </span>
              </h2>
            </div>
            
            {showTDTNoreste && (
              <div className="space-y-3 pl-2">
                {tdtNoreste.map((item) => (
                  <div 
                    key={item.id} 
                    className={`flex items-center py-2 hover:bg-gray-50 rounded-md px-2 cursor-pointer transition-colors ${item.hasDetails ? 'hover:bg-blue-50' : ''}`}
                    onClick={() => handleMuxClick(item)}
                  >
                    <span className={`material-icons ${item.hasDetails ? 'text-blue-600' : 'text-blue-500'} mr-2 text-lg`}>
                      router
                    </span>
                    <div>
                      <div className="text-sm font-medium text-gray-700 flex items-center">
                        {item.location}
                        {item.hasDetails && (
                          <span className="material-icons text-xs ml-1 text-blue-500">info</span>
                        )}
                      </div>
                      <div className="text-xs text-gray-500">{item.type}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {/* Sección Popcorn Decoders */}
            <div className="sidebar-section-header rounded-xl p-4 mt-6 mb-4">
              <h2 
                className="text-lg font-semibold text-slate-700 flex items-center justify-between cursor-pointer hover:text-orange-700 transition-colors duration-200" 
                onClick={() => setShowPopcornDecoders(!showPopcornDecoders)}
              >
              <div className="flex items-center">
                <span className="material-icons text-orange-600 mr-2">memory</span>
                Popcorn Decoders
              </div>
                <span className="material-icons text-slate-500 hover:text-orange-600 transition-colors duration-200">
                  {showPopcornDecoders ? 'expand_less' : 'expand_more'}
                </span>
              </h2>
            </div>
            
            {showPopcornDecoders && (
              <div className="space-y-2 pl-2">
                <div className="grid grid-cols-1 gap-2">
                  {popcornDecodersIPs.map((item, index) => (
                    <div 
                      key={index} 
                      className="sidebar-ip-card flex items-center justify-between py-2 px-3 rounded-md cursor-pointer transition-colors border"
                      onClick={() => window.open(`http://${item.ip}`, '_blank')}
                    >
                      <div className="flex items-center">
                        <span className="material-icons text-orange-600 mr-2 text-sm">
                          memory
                        </span>
                        <div>
                          <div className="text-sm font-medium text-gray-700">{item.name}</div>
                          <div className="text-xs text-gray-500 font-mono">{item.ip}</div>
                        </div>
                      </div>
                      <span className="material-icons text-gray-400 text-sm">open_in_new</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Sección Decoder Monitoreo */}
            <div className="sidebar-section-header rounded-xl p-4 mt-6 mb-4">
              <h2 
                className="text-lg font-semibold text-slate-700 flex items-center justify-between cursor-pointer hover:text-purple-700 transition-colors duration-200" 
                onClick={() => setShowDecoderMonitoreo(!showDecoderMonitoreo)}
              >
                <div className="flex items-center">
                  <span className="material-icons text-purple-600 mr-2">monitor</span>
                  Decoder Monitoreo
                </div>
                <span className="material-icons text-slate-500 hover:text-purple-600 transition-colors duration-200">
                  {showDecoderMonitoreo ? 'expand_less' : 'expand_more'}
                </span>
              </h2>
            </div>
            
            {showDecoderMonitoreo && (
              <div className="space-y-2 pl-2">
                <div className="grid grid-cols-1 gap-2">
                  {decoderMonitoreoIPs.map((item, index) => (
                    <div 
                      key={index} 
                      className="sidebar-ip-card flex items-center justify-between py-2 px-3 rounded-md cursor-pointer transition-colors border"
                      onClick={() => window.open(`http://${item.ip}`, '_blank')}
                    >
                      <div className="flex items-center">
                        <span className="material-icons text-purple-600 mr-2 text-sm">
                          monitor
                        </span>
                        <div>
                          <div className="text-sm font-medium text-gray-700">{item.name}</div>
                          <div className="text-xs text-gray-500 font-mono">{item.ip}</div>
                        </div>
                      </div>
                      <span className="material-icons text-gray-400 text-sm">open_in_new</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </aside>
      
      {/* Ya no usamos el modal de MUX, ahora abrimos en pestaña nueva */}
    </>
  );
}
