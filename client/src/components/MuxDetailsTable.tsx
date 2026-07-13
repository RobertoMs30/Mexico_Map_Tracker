import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogOverlay
} from "@/components/ui/dialog";

interface MuxStream {
  id: number;
  streamType: string;
  mode: string;
  pidIn: string;
  pidOut: string;
  dynamicTrack?: string;
  language?: string;
  compression?: string;
}

interface MuxChannel {
  id: number;
  svcIdIn: string;
  svcIdOut: string;
  majorMinor: string;
  shortName: string;
  extendedName: string;
  streams: MuxStream[];
}

interface MuxDetailsTableProps {
  isOpen: boolean;
  onClose: () => void;
  muxLocation: string;
  muxType: string;
  channels?: MuxChannel[];
}

// Datos de ejemplo para Tampico MUX Adtec
const tampicoChannels: MuxChannel[] = [
  {
    id: 1,
    svcIdIn: "1",
    svcIdOut: "1",
    majorMinor: "5-1",
    shortName: "XHTAO 1",
    extendedName: "MMTV",
    streams: [
      { id: 1, streamType: "PMT", mode: "User", pidIn: "0030", pidOut: "0030", dynamicTrack: "Disable" },
      { id: 2, streamType: "Mpg2Vid", mode: "User", pidIn: "0031", pidOut: "0031", compression: "Yes" },
      { id: 3, streamType: "ATSCAud", mode: "User", pidIn: "0034", pidOut: "0034", language: "eng", compression: "Yes" }
    ]
  },
  {
    id: 2,
    svcIdIn: "2",
    svcIdOut: "2",
    majorMinor: "6-2",
    shortName: "XHTAO 2",
    extendedName: "MILTV",
    streams: [
      { id: 4, streamType: "PMT", mode: "User", pidIn: "0040", pidOut: "0040", dynamicTrack: "Disable" },
      { id: 5, streamType: "Mpg2Vid", mode: "User", pidIn: "0041", pidOut: "0041", compression: "Yes" },
      { id: 6, streamType: "ATSCAud", mode: "User", pidIn: "0044", pidOut: "0044", language: "eng", compression: "Yes" }
    ]
  }
];

// Mapa de datos para cada ubicación
const muxDataMap: Record<string, MuxChannel[]> = {
  "Tampico": tampicoChannels,
  // Aquí se pueden agregar datos para otras ubicaciones cuando estén disponibles
};

export default function MuxDetailsTable({ 
  isOpen, 
  onClose,
  muxLocation,
  muxType
}: MuxDetailsTableProps) {
  // Obtener los canales según la ubicación
  const channels = muxDataMap[muxLocation] || [];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogOverlay className="z-[9999]" />
      <DialogContent className="max-w-4xl z-[10000] relative top-1/2 -translate-y-1/2">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <span className="material-icons text-green-600 mr-2">router</span>
            {muxLocation} {muxType} - Detalles de configuración
          </DialogTitle>
        </DialogHeader>
        
        <div className="overflow-auto max-h-[70vh]">
          {channels.map((channel) => (
            <div key={channel.id} className="mb-6 border rounded shadow-sm">
              {/* Encabezado de canal */}
              <div className="grid grid-cols-6 bg-gray-100 border-b p-2 font-medium text-sm">
                <div className="col-span-1">
                  <div className="font-semibold text-gray-700">Input</div>
                  <div className="grid grid-cols-2 gap-1">
                    <div>Svc. ID In</div>
                    <div>Svc. ID Out</div>
                  </div>
                </div>
                <div className="col-span-1">Major-Minor</div>
                <div className="col-span-2">Short Name</div>
                <div className="col-span-2">Extended Name</div>
              </div>
              
              {/* Datos de canal */}
              <div className="grid grid-cols-6 border-b p-2 bg-white">
                <div className="col-span-1">
                  <div className="grid grid-cols-2 gap-1">
                    <div className="bg-gray-100 border px-2 py-1">{channel.svcIdIn}</div>
                    <div className="bg-gray-100 border px-2 py-1">{channel.svcIdOut}</div>
                  </div>
                </div>
                <div className="col-span-1 px-2 py-1">{channel.majorMinor}</div>
                <div className="col-span-2 px-2 py-1 bg-yellow-50">{channel.shortName}</div>
                <div className="col-span-2 px-2 py-1 bg-yellow-50">{channel.extendedName}</div>
              </div>
              
              {/* Pestañas de navegación */}
              <div className="bg-gray-200 flex border-b">
                <div className="px-4 py-2 bg-gray-300 font-medium text-sm">General</div>
                <div className="px-4 py-2 bg-green-700 text-white font-medium text-sm">PIDs</div>
                <div className="px-4 py-2 bg-green-600 text-white font-medium text-sm">CA1</div>
                <div className="px-4 py-2 bg-green-600 text-white font-medium text-sm">CA2</div>
                <div className="px-4 py-2 bg-green-600 text-white font-medium text-sm">CA3</div>
                <div className="px-4 py-2 bg-green-600 text-white font-medium text-sm">CA4</div>
                <div className="px-4 py-2 bg-green-600 text-white font-medium text-sm">CA5</div>
              </div>
              
              {/* Tabla de PIDs */}
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-black text-white text-sm">
                      <th className="border border-gray-600 p-2 text-left">Stream Type</th>
                      <th className="border border-gray-600 p-2 text-left">Mode</th>
                      <th className="border border-gray-600 p-2 text-left">PID In</th>
                      <th className="border border-gray-600 p-2 text-left">PID Out</th>
                      <th className="border border-gray-600 p-2 text-left">Other</th>
                      <th className="border border-gray-600 p-2 text-left">Comp. CA</th>
                    </tr>
                  </thead>
                  <tbody>
                    {channel.streams.map((stream) => (
                      <tr key={stream.id} className="text-sm">
                        <td className="border border-gray-300 p-2 bg-gray-100">{stream.streamType}</td>
                        <td className="border border-gray-300 p-2 bg-gray-100">
                          <select className="w-full bg-white border border-gray-300 rounded px-1">
                            <option>{stream.mode}</option>
                          </select>
                        </td>
                        <td className="border border-gray-300 p-2 bg-gray-100">
                          <input type="text" value={stream.pidIn} readOnly 
                            className="w-full bg-white border border-gray-300 rounded px-1" />
                        </td>
                        <td className="border border-gray-300 p-2 bg-gray-100">
                          <input type="text" value={stream.pidOut} readOnly 
                            className="w-full bg-white border border-gray-300 rounded px-1" />
                        </td>
                        <td className="border border-gray-300 p-2 bg-gray-100">
                          {stream.dynamicTrack && (
                            <>
                              <div>Dyn. Track</div>
                              <select className="w-full bg-white border border-gray-300 rounded px-1">
                                <option>{stream.dynamicTrack}</option>
                              </select>
                            </>
                          )}
                          {stream.language && (
                            <>
                              <div>Lang:</div>
                              <input type="text" value={stream.language} readOnly 
                                className="w-full bg-white border border-gray-300 rounded px-1" />
                            </>
                          )}
                        </td>
                        <td className="border border-gray-300 p-2 bg-olive-100">
                          {stream.compression && (
                            <select className="w-full bg-white border border-gray-300 rounded px-1">
                              <option>{stream.compression}</option>
                            </select>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}