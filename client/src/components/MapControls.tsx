import { RefObject } from 'react';
import L from 'leaflet';

interface MapControlsProps {
  mapRef: RefObject<L.Map | null>;
}

export default function MapControls({ mapRef }: MapControlsProps) {
  // Controles de zoom eliminados por solicitud del usuario
  return null;
}
