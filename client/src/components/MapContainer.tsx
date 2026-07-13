import { useState, useEffect, useRef } from 'react';
import { MapContainer as LeafletMapContainer, TileLayer, useMap, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CityWithDeviceStatus, DeviceType, DeviceStatus, DeviceWithCity } from '@shared/schema';
import { useQuery } from '@tanstack/react-query';
import InfoCard from './InfoCard';
import MapControls from './MapControls';

// Mapa de IPs por ciudad
const CITY_IPS: Record<number, string> = {
  1: "192.168.10.40", // Monterrey
  3: "172.16.56.15",  // Guadalajara
  4: "172.16.56.13",  // Puebla
  5: "192.168.10.45", // León
  6: "172.16.56.10",  // Torreón
  7: "172.16.56.61", // Ciudad Juarez
  8: "172.16.56.5",   // Tampico
  9: "172.16.56.9",   // Nuevo Laredo
  11: "172.16.56.6",  // Ciudad Victoria
  12: "172.16.56.7",  // Reynosa
  13: "172.16.56.11", // Durango
  // Buscamos el ID de Matamoros y si no existe, lo asignaremos a un ID nuevo
  14: "172.16.56.8",  // Matamoros
};

// Import Leaflet CSS
import 'leaflet/dist/leaflet.css';

// Define the filters prop type simplificado (solo ciudades)
interface FiltersType {
  cities: Record<number, boolean>;
  // Eliminamos deviceTypes y deviceStatus
}

interface MapContainerProps {
  cities: CityWithDeviceStatus[];
  filters: FiltersType;
  isLoading: boolean;
  isError: boolean;
}

// Define custom marker icon
const createMarkerIcon = (isActive: boolean, cityId?: number) => {
  // Verificar si la ciudad tiene una IP asignada
  const hasIP = cityId !== undefined && CITY_IPS[cityId] !== undefined;
  
  // Tamaño del marcador base (más grande para ciudades con IP)
  const size = hasIP ? 18 : 14;
  const scale = isActive ? 1.5 : 1;
  
  // Color según ciudad y estado
  // Verde para todas las ciudades con IP, naranja para activas, azul para las demás
  const bgColor = hasIP ? '#22c55e' : (isActive ? '#FF9800' : '#1A73E8');
  
  // HTML para todos los marcadores (sin etiqueta)
  const html = `<div style="width: ${size}px; height: ${size}px; background-color: ${bgColor}; border: 2px solid white; border-radius: 50%; transform: scale(${scale}); transition: transform 0.2s ease;"></div>`;
  
  return L.divIcon({
    className: `city-marker ${isActive ? 'active' : ''} ${hasIP ? 'ip-marker' : ''}`,
    iconSize: [size, size],
    iconAnchor: [size/2, size/2],
    html: html
  });
};

// Map position adjustment component
function MapAdjuster() {
  const map = useMap();
  
  useEffect(() => {
    map.setView([23.6345, -102.5528], 5); // Center on Mexico
    
    // Adjust map on resize
    const handleResize = () => {
      map.invalidateSize();
    };
    
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [map]);
  
  return null;
}

// Component to handle map click events
function MapClickHandler({ onMapClick }: { onMapClick: (e: L.LeafletMouseEvent) => void }) {
  useMapEvents({
    click: onMapClick
  });
  return null;
}

export default function MapContainer({ cities, filters, isLoading, isError }: MapContainerProps) {
  // Definimos los valores por defecto para compatibilidad con los tipos
  const filtersCompat = {
    ...filters,
    deviceTypes: {
      router: true,
      sensor: true,
      camera: true
    },
    deviceStatus: {
      online: true,
      warning: true,
      offline: true
    }
  };
  const [selectedCity, setSelectedCity] = useState<CityWithDeviceStatus | null>(null);
  const [infoCardPosition, setInfoCardPosition] = useState({ x: 0, y: 0 });
  const mapRef = useRef<L.Map | null>(null);
  
  // When city is selected, fetch its devices
  const { data: cityDevices, isLoading: isLoadingDevices } = useQuery<DeviceWithCity[]>({
    queryKey: selectedCity ? ['/api/cities', selectedCity.id, 'devices'] : ['empty'],
    enabled: !!selectedCity
  });
  
  // Función para generar HTML de la página de información IP
  const generateIPInfoHTML = (cityName: string, ip: string, state: string) => {
    const cityColor = '#22c55e'; // Color verde para todas las ciudades
    
    return `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Información de Conexión - ${cityName}</title>
        <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background-color: #f5f5f5;
          }
          .container {
            max-width: 500px;
            margin: 40px auto;
            background: white;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          }
          h1 {
            color: ${cityColor};
            margin-top: 0;
          }
          .header-icon {
            text-align: center;
            margin-bottom: 20px;
          }
          .header-icon span {
            font-size: 50px;
            color: ${cityColor};
          }
          .city-state {
            color: #6b7280;
            font-size: 16px;
            margin-top: -15px;
            margin-bottom: 20px;
          }
          .ip-box {
            background-color: #f0fff4;
            border: 1px solid #bbf7d0;
            padding: 15px;
            border-radius: 6px;
            font-family: monospace;
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin: 20px 0;
            font-size: 18px;
            position: relative;
            overflow: hidden;
          }
          .ip-box::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 4px;
            height: 100%;
            background-color: ${cityColor};
          }
          .ip-box .copy-btn {
            background: ${cityColor};
            color: white;
            border: none;
            padding: 8px 16px;
            border-radius: 4px;
            cursor: pointer;
            display: flex;
            align-items: center;
            font-size: 14px;
            transition: background-color 0.2s;
          }
          .ip-box .copy-btn:hover {
            background: #16a34a;
          }
          .copy-btn .material-icons {
            font-size: 16px;
            margin-right: 4px;
          }
          .success-message {
            text-align: center;
            color: #10b981;
            height: 20px;
            margin-top: 10px;
            font-weight: bold;
          }
          .close-btn {
            background: #4b5563;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 4px;
            cursor: pointer;
            margin-top: 20px;
            float: right;
            font-weight: 500;
            transition: background-color 0.2s;
          }
          .close-btn:hover {
            background: #374151;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header-icon">
            <span class="material-icons">router</span>
          </div>
          <h1>Decoder ${cityName}</h1>
          <div class="city-state">${state}</div>
          <p>La siguiente dirección IP corresponde al Decoder ${cityName}:</p>
          
          <div class="ip-box">
            <span>${ip}</span>
            <button class="copy-btn" onclick="copyToClipboard()">
              <span class="material-icons">content_copy</span>
              Copiar
            </button>
          </div>
          
          <div id="success-message" class="success-message"></div>
          
          <button class="close-btn" onclick="window.close()">Cerrar</button>
        </div>
        
        <script>
          function copyToClipboard() {
            const text = "${ip}";
            navigator.clipboard.writeText(text)
              .then(() => {
                const message = document.getElementById('success-message');
                message.textContent = "¡IP copiada al portapapeles!";
                
                const btn = document.querySelector('.copy-btn .material-icons');
                btn.textContent = "check_circle";
                
                setTimeout(() => {
                  message.textContent = "";
                  btn.textContent = "content_copy";
                }, 2000);
              })
              .catch(err => {
                console.error('Error al copiar: ', err);
              });
          }
        </script>
      </body>
      </html>
    `;
  };

  const handleCityClick = (city: CityWithDeviceStatus, e: L.LeafletMouseEvent) => {
    // Verificar si la ciudad tiene una IP asignada
    const cityIP = CITY_IPS[city.id];
    
    if (cityIP) {
      // Abrir nueva pestaña con la información de la IP
      const newWindow = window.open('', '_blank');
      
      if (newWindow) {
        const htmlContent = generateIPInfoHTML(city.name, cityIP, city.state);
        newWindow.document.write(htmlContent);
        newWindow.document.close();
      }
      return;
    }
    
    // Para las ciudades sin IP, mostrar la tarjeta de información normal
    setSelectedCity(city);
    
    // Calculate position for info card
    // We want it to appear near the marker, but not on top of it
    const point = e.containerPoint;
    
    // Position it to the right if possible, otherwise to the left
    const mapWidth = mapRef.current?.getContainer().clientWidth || 0;
    const cardWidth = 280;
    
    let xPos = point.x + 20;
    if (xPos + cardWidth > mapWidth) {
      xPos = point.x - cardWidth - 20;
    }
    
    setInfoCardPosition({
      x: xPos,
      y: point.y - 20
    });
  };
  
  const handleCloseInfoCard = () => {
    setSelectedCity(null);
  };
  
  const handleMapClick = (e: L.LeafletMouseEvent) => {
    // Check if the click was on a marker
    const target = e.originalEvent.target as HTMLElement;
    if (!target.closest('.city-marker')) {
      // Close info card if click was not on a marker
      setSelectedCity(null);
    }
  };
  
  // Filter cities based on filters
  const filteredCities = cities.filter(city => filters.cities[city.id]);
  
  if (isError) {
    return (
      <div className="flex-1 flex items-center justify-center p-4">
        <Alert variant="destructive" className="max-w-md">
          <AlertDescription>
            Error al cargar los datos del mapa. Por favor, intente de nuevo más tarde.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <main className="flex-1 relative">
      <div className="relative h-[calc(100vh-64px)] z-0">
        {isLoading ? (
          <div className="h-full w-full flex items-center justify-center bg-neutral-200">
            <div className="text-center">
              <span className="material-icons text-primary animate-spin text-4xl mb-2">sync</span>
              <p className="text-neutral-500">Cargando mapa...</p>
            </div>
          </div>
        ) : (
          <LeafletMapContainer
            center={[23.6345, -102.5528]} // Center of Mexico
            zoom={5}
            className="h-full w-full"
            ref={mapRef}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            
            {filteredCities.map((city) => (
              <Marker
                key={city.id}
                position={[parseFloat(city.latitude), parseFloat(city.longitude)]}
                icon={createMarkerIcon(selectedCity?.id === city.id, city.id)}
                eventHandlers={{
                  click: (e) => handleCityClick(city, e)
                }}
              />
            ))}
            
            <MapAdjuster />
            <MapClickHandler onMapClick={handleMapClick} />
          </LeafletMapContainer>
        )}
        
        {/* Info Card */}
        {selectedCity && (
          <InfoCard
            city={selectedCity}
            devices={Array.isArray(cityDevices) ? cityDevices : []}
            position={infoCardPosition}
            onClose={handleCloseInfoCard}
            isLoading={isLoadingDevices}
            filters={filters}
          />
        )}
        
        {/* Map Controls */}
        <MapControls mapRef={mapRef} />
      </div>
    </main>
  );
}
