import { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { CityWithDeviceStatus, DeviceWithCity } from '@shared/schema';
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import ConnectDialog from './ConnectDialog';
import LeonDialog from './LeonDialog';

interface InfoCardProps {
  city: CityWithDeviceStatus;
  devices: DeviceWithCity[];
  position: { x: number; y: number };
  onClose: () => void;
  isLoading: boolean;
  filters: {
    cities: Record<number, boolean>;
  };
}

// Helper function to format time difference
function formatTimeDiff(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  
  if (diffMin < 60) {
    return `${diffMin}m`;
  } else if (diffMin < 1440) {
    return `${Math.floor(diffMin / 60)}h`;
  } else {
    return `${Math.floor(diffMin / 1440)}d`;
  }
}

// Helper function to get icon for device type
function getDeviceIcon(type: string, status: string): string {
  if (status === 'offline') {
    return 'power_off';
  }
  
  switch (type) {
    case 'router':
      return 'wifi';
    case 'sensor':
      return 'thermostat';
    case 'camera':
      return 'videocam';
    default:
      return 'devices';
  }
}

// Helper function to get status color class
function getStatusColorClass(status: string): string {
  switch (status) {
    case 'online':
      return 'text-success';
    case 'warning':
      return 'text-warning';
    case 'offline':
      return 'text-error';
    default:
      return 'text-neutral-400';
  }
}

export default function InfoCard({ city, devices, position, onClose, isLoading, filters }: InfoCardProps) {
  // Navigation hook
  const [, setLocation] = useLocation();
  // Show all devices or just preview
  const [showAll, setShowAll] = useState(false);
  // Dialog for connection
  const [isConnectDialogOpen, setIsConnectDialogOpen] = useState(false);
  // Estado para el tooltip de León
  const [showLeonTooltip, setShowLeonTooltip] = useState(false);
  // Estado para mostrar mensaje de copiado
  const [copied, setCopied] = useState(false);

  
  // Función para copiar la IP al portapapeles
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(err => {
        console.error('Error al copiar: ', err);
      });
  };
  
  // Check if this is Tampico city (id 8), León (id 5), Ciudad Juárez (id 7), Torreón (id 6), or Guadalajara (id 3)
  const isTampico = city.id === 8;
  const isLeon = city.id === 5;
  const isJuarez = city.id === 7;
  const isTorreon = city.id === 6;
  const isGuadalajara = city.id === 3;
  
  // Definir la información de conexión para cada ciudad
  const getCityConnectionInfo = useMemo(() => {
    const info = {
      ipAddress: "",
      stateName: city.state
    };
    
    // Definir la IP para cada ciudad
    switch(city.id) {
      case 1: // Monterrey
        info.ipAddress = "172.16.50.10";
        break;
      case 2: // Saltillo
        info.ipAddress = "172.16.52.5";
        break;
      case 3: // Guadalajara
        info.ipAddress = "192.168.40.20";
        break;
      case 4: // Ciudad Victoria
        info.ipAddress = "172.16.56.6";
        break;
      case 5: // León
        info.ipAddress = "192.168.10.45";
        break;
      case 6: // Torreón
        info.ipAddress = "192.168.20.10";
        break;
      case 7: // Ciudad Juárez
        info.ipAddress = "192.168.30.15";
        break;
      case 8: // Tampico
        info.ipAddress = "172.16.56.5";
        break;
      case 9: // Nuevo Laredo
        info.ipAddress = "172.16.56.9";
        break;
      default:
        info.ipAddress = "0.0.0.0";
    }
    
    return info;
  }, [city.id, city.state]);
  
  // Aplicamos solo filtros de ciudades, ya que los de tipo y estado fueron eliminados
  const filteredDevices = devices; // Mostrar todos los dispositivos
  
  // Calculate device counts by status
  const onlineCount = filteredDevices.filter(d => d.status === 'online').length;
  const warningCount = filteredDevices.filter(d => d.status === 'warning').length;
  const offlineCount = filteredDevices.filter(d => d.status === 'offline').length;
  

  
  // Limit displayed devices to 3 unless showAll is true
  const displayedDevices = showAll ? filteredDevices : filteredDevices.slice(0, 3);

  // Card style based on position
  const cardStyle = {
    left: `${position.x}px`,
    top: `${position.y}px`
  };

  return (
    <div 
      className="info-card absolute bg-white rounded-lg shadow-lg overflow-hidden z-50"
      style={cardStyle}
    >
      <div className="bg-primary text-white px-4 py-3 flex justify-between items-center">
        <h3 className="font-medium text-lg">{city.name}</h3>
        <button 
          onClick={onClose}
          className="text-white hover:bg-blue-600 rounded-full p-1"
          aria-label="Close"
        >
          <span className="material-icons">close</span>
        </button>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-center mb-3">
          <p className="text-sm text-neutral-500">Dispositivos totales:</p>
          <p className="font-medium">{filteredDevices.length}</p>
        </div>
        
        <div className="flex justify-between mb-4">
          <div className="text-center">
            <div className="flex items-center justify-center">
              <span className="w-3 h-3 rounded-full bg-success"></span>
              <span className="ml-1 font-medium">{onlineCount}</span>
            </div>
            <p className="text-xs text-neutral-400">Activos</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center">
              <span className="w-3 h-3 rounded-full bg-warning"></span>
              <span className="ml-1 font-medium">{warningCount}</span>
            </div>
            <p className="text-xs text-neutral-400">Advertencia</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center">
              <span className="w-3 h-3 rounded-full bg-error"></span>
              <span className="ml-1 font-medium">{offlineCount}</span>
            </div>
            <p className="text-xs text-neutral-400">Inactivos</p>
          </div>
        </div>
        
        <h4 className="font-medium text-neutral-500 mb-2">Dispositivos recientes</h4>
        
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
          </div>
        ) : filteredDevices.length === 0 ? (
          <div className="text-center py-4 text-neutral-400">
            <span className="material-icons text-3xl mb-2">devices_off</span>
            <p>No hay dispositivos que coincidan con los filtros seleccionados.</p>
          </div>
        ) : (
          <>
            {displayedDevices.map((device) => {
              // Parse metadata JSON
              let metadata: { [key: string]: string } = {};
              try {
                metadata = JSON.parse(device.metadata);
              } catch (e) {
                console.error("Error parsing device metadata:", e);
              }
              
              // Format last updated time
              const lastUpdated = formatTimeDiff(device.lastUpdated);
              
              // Get metadata display info
              let metadataDisplay = "";
              if (device.type === 'router' && metadata.traffic) {
                metadataDisplay = `Tráfico: ${metadata.traffic}`;
              } else if (device.type === 'sensor' && metadata.value) {
                metadataDisplay = `Valor: ${metadata.value}`;
              } else if (device.type === 'camera' && metadata.state) {
                metadataDisplay = `Estado: ${metadata.state}`;
              }
              
              return (
                <div key={device.id} className="bg-neutral-100 rounded-md p-3 mb-2">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium text-neutral-500">{device.name}</p>
                      <p className="text-xs text-neutral-400">ID: {device.deviceId}</p>
                    </div>
                    <span className={`material-icons ${getStatusColorClass(device.status)}`}>
                      {getDeviceIcon(device.type, device.status)}
                    </span>
                  </div>
                  <div className="flex justify-between mt-1 text-xs text-neutral-400">
                    <span>Última actualización: {lastUpdated}</span>
                    <span>{metadataDisplay}</span>
                  </div>
                </div>
              );
            })}
            
            {filteredDevices.length > 3 && (
              <button 
                className="w-full mt-3 py-2 rounded-md border border-primary text-primary font-medium hover:bg-blue-50 transition-colors"
                onClick={() => setShowAll(!showAll)}
              >
                {showAll ? "Mostrar menos" : "Ver todos los dispositivos"}
              </button>
            )}
            
            {/* Botón de conexión para cualquier ciudad (excepto León, Juárez, Torreón y Guadalajara) */}
            {!isLeon && !isJuarez && !isTorreon && !isGuadalajara && (
              <Button 
                className="w-full mt-3 bg-amber-500 hover:bg-amber-600 text-white"
                onClick={() => setIsConnectDialogOpen(true)}
              >
                <span className="material-icons mr-2 text-sm">link</span>
                {isTampico 
                  ? `Ir a ${getCityConnectionInfo.ipAddress}` 
                  : `Ir a IP de ${city.name}`}
              </Button>
            )}
            
            {/* Add León connection button */}
            {isLeon && (
              <div className="mt-3">
                <Button 
                  className="w-full bg-green-500 hover:bg-green-600 text-white"
                  onClick={() => setShowLeonTooltip(true)}
                >
                  <span className="material-icons mr-2 text-sm">link</span>
                  Ir a IP de León
                </Button>
              </div>
            )}
            
            {/* Add Ciudad Juárez MUX button */}
            {isJuarez && (
              <div className="mt-3">
                <Button 
                  className="w-full bg-green-500 hover:bg-green-600 text-white"
                  onClick={() => window.open('/juarez-mux', '_blank')}
                >
                  <span className="material-icons mr-2 text-sm">router</span>
                  Ver MUX de Ciudad Juárez
                </Button>
              </div>
            )}
            
            {/* Add Torreón MUX button */}
            {isTorreon && (
              <div className="mt-3">
                <Button 
                  className="w-full bg-green-500 hover:bg-green-600 text-white"
                  onClick={() => window.open('/torreon-mux', '_blank')}
                >
                  <span className="material-icons mr-2 text-sm">router</span>
                  Ver MUX de Torreón
                </Button>
              </div>
            )}

            {/* Add Guadalajara MUX button */}
            {isGuadalajara && (
              <div className="mt-3">
                <Button 
                  className="w-full bg-green-500 hover:bg-green-600 text-white"
                  onClick={() => setLocation('/guadalajara-mux')}
                >
                  <span className="material-icons mr-2 text-sm">router</span>
                  Ver MUX de Guadalajara
                </Button>
              </div>
            )}
          </>
        )}
      </div>
      
      {/* General Connection Dialog para cualquier ciudad que no sea León */}
      {!isLeon && (
        <ConnectDialog 
          isOpen={isConnectDialogOpen}
          onClose={() => setIsConnectDialogOpen(false)}
          cityId={city.id}
          cityName={city.name}
          ipAddress={getCityConnectionInfo.ipAddress}
          stateName={getCityConnectionInfo.stateName}
        />
      )}
      
      {/* León Info Dialog - caso especial para León */}
      {isLeon && (
        <LeonDialog
          isOpen={showLeonTooltip}
          onClose={() => setShowLeonTooltip(false)}
        />
      )}
    </div>
  );
}