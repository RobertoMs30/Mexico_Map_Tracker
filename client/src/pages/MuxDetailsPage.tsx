import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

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
  streams?: MuxStream[];
  // Campos adicionales para formato Wellav
  serviceType?: string;
  pcrPid?: string;
  pmtPid?: string;
  videoPid?: string;
  audioPid?: string;
}

// Datos de ejemplo para Tampico MUX Adtec
const tampicoChannels: MuxChannel[] = [
  {
    id: 1,
    svcIdIn: "1",
    svcIdOut: "1",
    majorMinor: "6-1",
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
  },
  {
    id: 3,
    svcIdIn: "3",
    svcIdOut: "3",
    majorMinor: "6-3",
    shortName: "XHTAO 3",
    extendedName: "CV DIRECTO",
    streams: [
      { id: 7, streamType: "PMT", mode: "User", pidIn: "0050", pidOut: "0050", dynamicTrack: "Disable" },
      { id: 8, streamType: "Mpg2Vid", mode: "User", pidIn: "0051", pidOut: "0051", compression: "Yes" },
      { id: 9, streamType: "ATSCAud", mode: "User", pidIn: "0054", pidOut: "0054", language: "eng", compression: "Yes" }
    ]
  },
  {
    id: 4,
    svcIdIn: "4",
    svcIdOut: "4",
    majorMinor: "6-4",
    shortName: "XHTAO 4",
    extendedName: "MVSTV",
    streams: [
      { id: 10, streamType: "PMT", mode: "User", pidIn: "0060", pidOut: "0060", dynamicTrack: "Disable" },
      { id: 11, streamType: "Mpg2Vid", mode: "User", pidIn: "0061", pidOut: "0061", compression: "Yes" },
      { id: 12, streamType: "ATSCAud", mode: "User", pidIn: "0064", pidOut: "0064", language: "eng", compression: "Yes" }
    ]
  }
];

// Datos para Ciudad Victoria MUX Adtec
const victoriaChannels: MuxChannel[] = [
  {
    id: 1,
    svcIdIn: "1",
    svcIdOut: "1",
    majorMinor: "6-1",
    shortName: "XHVTU 1",
    extendedName: "CANAL 6",
    streams: [
      { id: 1, streamType: "PMT", mode: "User", pidIn: "0030", pidOut: "0030", dynamicTrack: "Disable" },
      { id: 2, streamType: "Mpg2Vid", mode: "User", pidIn: "0031", pidOut: "0031", compression: "No" },
      { id: 3, streamType: "ATSCAud", mode: "User", pidIn: "0034", pidOut: "0034", language: "spa", compression: "No" }
    ]
  },
  {
    id: 2,
    svcIdIn: "2",
    svcIdOut: "2",
    majorMinor: "6-2",
    shortName: "XHVTU 2",
    extendedName: "MILENIO",
    streams: [
      { id: 4, streamType: "PMT", mode: "User", pidIn: "0040", pidOut: "0040", dynamicTrack: "Disable" },
      { id: 5, streamType: "Mpg2Vid", mode: "User", pidIn: "0041", pidOut: "0041", compression: "Yes" },
      { id: 6, streamType: "ATSCAud", mode: "User", pidIn: "0044", pidOut: "0044", language: "spa", compression: "Yes" }
    ]
  },
  {
    id: 3,
    svcIdIn: "3",
    svcIdOut: "3",
    majorMinor: "6-3",
    shortName: "XHVTU 3",
    extendedName: "CGTN",
    streams: [
      { id: 7, streamType: "PMT", mode: "User", pidIn: "0050", pidOut: "0050", dynamicTrack: "Disable" },
      { id: 8, streamType: "Mpg2Vid", mode: "User", pidIn: "0051", pidOut: "0051", compression: "Yes" },
      { id: 9, streamType: "ATSCAud", mode: "User", pidIn: "0054", pidOut: "0054", language: "spa", compression: "Yes" }
    ]
  },
  {
    id: 4,
    svcIdIn: "4",
    svcIdOut: "4",
    majorMinor: "6-4",
    shortName: "XHVTU 4",
    extendedName: "Popcorn",
    streams: [
      { id: 10, streamType: "PMT", mode: "User", pidIn: "0060", pidOut: "0060", dynamicTrack: "Disable" },
      { id: 11, streamType: "Mpg2Vid", mode: "User", pidIn: "0061", pidOut: "0061", compression: "Yes" },
      { id: 12, streamType: "ATSCAud", mode: "User", pidIn: "0064", pidOut: "0064", language: "spa", compression: "Yes" }
    ]
  }
];

// Datos para Nuevo Laredo MUX Adtec
const nuevoLaredoChannels: MuxChannel[] = [
  {
    id: 1,
    svcIdIn: "1",
    svcIdOut: "1",
    majorMinor: "6-1",
    shortName: "XHNAT-1",
    extendedName: "Canal 6",
    streams: [
      { id: 1, streamType: "PMT", mode: "User", pidIn: "0030", pidOut: "0030", dynamicTrack: "Disable" },
      { id: 2, streamType: "Mpg2Vid", mode: "User", pidIn: "0031", pidOut: "0031", compression: "Yes" },
      { id: 3, streamType: "ATSCAud", mode: "User", pidIn: "0034", pidOut: "0034", language: "spa", compression: "Yes" }
    ]
  },
  {
    id: 2,
    svcIdIn: "2",
    svcIdOut: "2",
    majorMinor: "6-2",
    shortName: "XHNAT-2",
    extendedName: "Milenio",
    streams: [
      { id: 4, streamType: "PMT", mode: "User", pidIn: "0040", pidOut: "0040", dynamicTrack: "Disable" },
      { id: 5, streamType: "Mpg2Vid", mode: "User", pidIn: "0041", pidOut: "0041", compression: "Yes" },
      { id: 6, streamType: "ATSCAud", mode: "User", pidIn: "0044", pidOut: "0044", language: "spa", compression: "Yes" }
    ]
  },
  {
    id: 3,
    svcIdIn: "3",
    svcIdOut: "3",
    majorMinor: "6-3",
    shortName: "XHNAT-3",
    extendedName: "6.3 TDT",
    streams: [
      { id: 7, streamType: "PMT", mode: "User", pidIn: "0050", pidOut: "0050", dynamicTrack: "Disable" },
      { id: 8, streamType: "Mpg2Vid", mode: "User", pidIn: "0051", pidOut: "0051", compression: "Yes" },
      { id: 9, streamType: "ATSCAud", mode: "User", pidIn: "0054", pidOut: "0054", language: "spa", compression: "Yes" }
    ]
  },
  {
    id: 4,
    svcIdIn: "4",
    svcIdOut: "4",
    majorMinor: "6-4",
    shortName: "XHNAT-4",
    extendedName: "Popcorn Central",
    streams: [
      { id: 10, streamType: "PMT", mode: "User", pidIn: "0060", pidOut: "0060", dynamicTrack: "Disable" },
      { id: 11, streamType: "Mpg2Vid", mode: "User", pidIn: "0061", pidOut: "0061", compression: "Yes" },
      { id: 12, streamType: "ATSCAud", mode: "User", pidIn: "0064", pidOut: "0064", language: "spa", compression: "Yes" }
    ]
  }
];

// Datos para Matamoros MUX Video
const matamorosChannels: MuxChannel[] = [
  {
    id: 1,
    svcIdIn: "0x1",
    svcIdOut: "0x1",
    majorMinor: "6-1",
    shortName: "XHVTV-1",
    extendedName: "MULTIMEDIOS",
    streams: [
      { id: 1, streamType: "PMT", mode: "User", pidIn: "0x30", pidOut: "0x30", dynamicTrack: "Disable" },
      { id: 2, streamType: "Mpg2Vid", mode: "User", pidIn: "0x31", pidOut: "0x31", compression: "Yes" },
      { id: 3, streamType: "ATSCAud", mode: "User", pidIn: "0x34", pidOut: "0x34", language: "spa", compression: "Yes" },
      { id: 4, streamType: "PCR", mode: "User", pidIn: "0x31", pidOut: "0x31" }
    ]
  },
  {
    id: 2,
    svcIdIn: "0x2",
    svcIdOut: "0x2",
    majorMinor: "6-2",
    shortName: "XHVTV-2",
    extendedName: "MILENIO",
    streams: [
      { id: 5, streamType: "PMT", mode: "User", pidIn: "0x40", pidOut: "0x40", dynamicTrack: "Disable" },
      { id: 6, streamType: "Mpg2Vid", mode: "User", pidIn: "0x41", pidOut: "0x41", compression: "Yes" },
      { id: 7, streamType: "ATSCAud", mode: "User", pidIn: "0x44", pidOut: "0x44", language: "spa", compression: "Yes" },
      { id: 8, streamType: "PCR", mode: "User", pidIn: "0x41", pidOut: "0x41" }
    ]
  }
];

// Datos para Durango MUX Wellav
const durangoChannels: MuxChannel[] = [
  {
    id: 1,
    svcIdIn: "1",
    svcIdOut: "1",
    majorMinor: "6-1",
    shortName: "XHMTDU1",
    extendedName: "Canal 6",
    serviceType: "2",
    pcrPid: "49",
    pmtPid: "48",
    videoPid: "49",
    audioPid: "52"
  }
];

// Mapa de datos para cada ubicación
const muxDataMap: Record<string, MuxChannel[]> = {
  "Tampico": tampicoChannels,
  "Cd. Victoria": victoriaChannels,
  "Nuevo Laredo": nuevoLaredoChannels,
  "Matamoros": matamorosChannels,
  "Durango": durangoChannels
};

export default function MuxDetailsPage() {
  const [location, setLocation] = useState<string>("");
  const [type, setType] = useState<string>("");
  const [channels, setChannels] = useState<MuxChannel[]>([]);
  
  useEffect(() => {
    // Obtenemos los parámetros de la URL
    const params = new URLSearchParams(window.location.search);
    const locationParam = params.get('location');
    const typeParam = params.get('type');
    
    if (locationParam) setLocation(locationParam);
    if (typeParam) setType(typeParam);
    
    // Cargamos los datos según la ubicación
    if (locationParam && muxDataMap[locationParam]) {
      setChannels(muxDataMap[locationParam]);
    }
  }, []);
  
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center">
            <span className="material-icons text-green-600 mr-2 text-2xl">router</span>
            <h1 className="text-2xl font-bold text-gray-800">
              {location} {type} - Detalles de configuración
            </h1>
          </div>
          <Button 
            className="bg-gray-200 hover:bg-gray-300 text-gray-800"
            onClick={() => window.close()}
          >
            Cerrar
          </Button>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          {channels.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-gray-500">No se encontraron datos para esta ubicación.</p>
            </div>
          ) : (
            channels.map((channel) => (
              <div key={channel.id} className="mb-10 border rounded shadow-sm">
                {/* Encabezado de canal */}
                <div className="grid grid-cols-6 bg-gray-100 border-b p-3 font-medium text-sm">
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
                <div className="grid grid-cols-6 border-b p-3 bg-white">
                  <div className="col-span-1">
                    <div className="grid grid-cols-2 gap-1">
                      <div className="bg-gray-100 border px-2 py-1">{channel.svcIdIn}</div>
                      <div className="bg-gray-100 border px-2 py-1">{channel.svcIdOut}</div>
                    </div>
                  </div>
                  <div className="col-span-1 px-2 py-1">{channel.majorMinor}</div>
                  <div className="col-span-2 px-2 py-1 bg-yellow-50 border">{channel.shortName}</div>
                  <div className="col-span-2 px-2 py-1 bg-yellow-50 border">{channel.extendedName}</div>
                </div>
                
                {/* Pestañas de navegación y tabla - renderizado condicional dependiendo del tipo */}
                {channel.streams ? (
                  <>
                    {/* Formato Adtec/Linear */}
                    <div className="bg-gray-200 flex border-b">
                      <div className="px-4 py-2 bg-gray-300 font-medium text-sm">General</div>
                      <div className="px-4 py-2 bg-green-700 text-white font-medium text-sm">PIDs</div>
                    </div>
                    
                    {/* Tabla de PIDs */}
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse mux-table-zebra">
                        <thead>
                          <tr className="bg-black text-white text-sm">
                            <th className="border border-gray-600 p-2 text-left">Stream Type</th>
                            <th className="border border-gray-600 p-2 text-left">PID Out</th>
                            <th className="border border-gray-600 p-2 text-left">Other</th>
                          </tr>
                        </thead>
                        <tbody>
                          {channel.streams.map((stream) => (
                            <tr key={stream.id} className="text-sm">
                              <td className="border border-gray-300 p-2 bg-gray-100">{stream.streamType}</td>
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
                                {stream.streamType === "PCR" && (
                                  <>
                                    <div>PCR Reference:</div>
                                    <div className="text-gray-700">Video PID</div>
                                  </>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Formato Wellav */}
                    <div className="px-4 py-4 border-b">
                      <table className="w-full border-collapse">
                        <tbody>
                          <tr className="border-b">
                            <td className="p-2 bg-gray-100 border font-medium">Service ID</td>
                            <td className="p-2 border">
                              <input type="text" value={channel.svcIdIn} readOnly 
                                className="w-full bg-white border border-gray-300 rounded px-2 py-1" />
                            </td>
                          </tr>
                          <tr className="border-b">
                            <td className="p-2 bg-gray-100 border font-medium">Service Name</td>
                            <td className="p-2 border">
                              <input type="text" value={channel.shortName} readOnly 
                                className="w-full bg-white border border-gray-300 rounded px-2 py-1" />
                            </td>
                          </tr>
                          <tr className="border-b">
                            <td className="p-2 bg-gray-100 border font-medium">Service Provider</td>
                            <td className="p-2 border">
                              <input type="text" value={channel.extendedName} readOnly 
                                className="w-full bg-white border border-gray-300 rounded px-2 py-1" />
                            </td>
                          </tr>
                          <tr className="border-b">
                            <td className="p-2 bg-gray-100 border font-medium">Service Type</td>
                            <td className="p-2 border">
                              <input type="text" value={channel.serviceType} readOnly 
                                className="w-full bg-white border border-gray-300 rounded px-2 py-1" />
                            </td>
                          </tr>
                          <tr className="border-b">
                            <td className="p-2 bg-gray-100 border font-medium">PCR PID</td>
                            <td className="p-2 border">
                              <input type="text" value={channel.pcrPid} readOnly 
                                className="w-full bg-white border border-gray-300 rounded px-2 py-1" />
                            </td>
                          </tr>
                          <tr className="border-b">
                            <td className="p-2 bg-gray-100 border font-medium">PMT PID</td>
                            <td className="p-2 border">
                              <input type="text" value={channel.pmtPid} readOnly 
                                className="w-full bg-white border border-gray-300 rounded px-2 py-1" />
                            </td>
                          </tr>
                          <tr className="border-b">
                            <td className="p-2 bg-gray-100 border font-medium">Video(MPEG2)</td>
                            <td className="p-2 border">
                              <input type="text" value={channel.videoPid} readOnly 
                                className="w-full bg-white border border-gray-300 rounded px-2 py-1" />
                            </td>
                          </tr>
                          <tr className="border-b">
                            <td className="p-2 bg-gray-100 border font-medium">Audio(AC3)</td>
                            <td className="p-2 border">
                              <input type="text" value={channel.audioPid} readOnly 
                                className="w-full bg-white border border-gray-300 rounded px-2 py-1" />
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}