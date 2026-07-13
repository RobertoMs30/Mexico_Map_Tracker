import { Button } from "@/components/ui/button";
import { useLocation } from 'wouter';

export default function VictoriaMuxPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-6">
            <h1 className="text-3xl font-bold text-gray-900">MUX Configuration - Ciudad Victoria</h1>
            
            {/* MUX Adtec Section */}
            <div className="bg-white rounded-lg shadow-md p-4">
              <h2 className="text-lg font-semibold mb-3 text-green-700">MUX Adtec</h2>
              <div className="flex items-center gap-3">
                <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded text-center">
                  172.16.84.74
                </span>
                <Button
                  onClick={() => window.open("http://172.16.84.74/", "_blank")}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <span className="material-icons mr-2 text-sm">link</span>
                  Conectar
                </Button>
              </div>
            </div>
          </div>
          
          <Button 
            onClick={() => setLocation('/')}
            variant="outline"
          >
            <span className="material-icons mr-2">arrow_back</span>
            Regresar al Mapa
          </Button>
        </div>

        {/* Ubicación Information */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-green-700">Ubicación</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded">
                  23.7199,-99.1488
                </span>
                <Button
                  onClick={() => window.open("https://maps.google.com/?q=23.7199,-99.1488", "_blank")}
                  className="bg-green-600 hover:bg-green-700"
                  size="sm"
                >
                  <span className="material-icons mr-2 text-sm">link</span>
                  Abrir en Google Maps
                </Button>
              </div>
              <p className="text-sm text-gray-600">Multimedios Televisión - Ciudad Victoria, Tamaulipas</p>
            </div>
            <div className="rounded-lg overflow-hidden border">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.769514385085!2d-99.1487656889803!3d23.719923489856612!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x867952f873b746eb%3A0x96a94509093459b3!2sMultimedios%20Televisi%C3%B3n!5e0!3m2!1ses-419!2smx!4v1755284453518!5m2!1ses-419!2smx"
                width="100%"
                height="250"
                style={{border: 0}}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Ciudad Victoria"
              />
            </div>
          </div>
        </div>
        
        {/* Connection Information - Four Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* First Connection */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-3">Cd. Victoria Encoder 1</h2>
            <div className="flex flex-col gap-3">
              <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded text-center">
                172.16.84.73
              </span>
              <Button
                onClick={() => window.open("http://172.16.84.73/", "_blank")}
                className="bg-green-600 hover:bg-green-700 w-full"
              >
                <span className="material-icons mr-2 text-sm">link</span>
                Conectar
              </Button>
            </div>
          </div>

          {/* Second Connection */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-3">Cd. Victoria Encoder 2</h2>
            <div className="flex flex-col gap-3">
              <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded text-center">
                172.16.84.71
              </span>
              <Button
                onClick={() => window.open("http://172.16.84.71/", "_blank")}
                className="bg-green-600 hover:bg-green-700 w-full"
              >
                <span className="material-icons mr-2 text-sm">link</span>
                Conectar
              </Button>
            </div>
          </div>

          {/* Third Connection */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-3">Cd. Victoria Encoder 3</h2>
            <div className="flex flex-col gap-3">
              <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded text-center">
                172.16.84.72
              </span>
              <Button
                onClick={() => window.open("http://172.16.84.72", "_blank")}
                className="bg-green-600 hover:bg-green-700 w-full"
              >
                <span className="material-icons mr-2 text-sm">link</span>
                Conectar
              </Button>
            </div>
          </div>

          {/* Fourth Connection */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-3">Cd. Victoria Encoder 4</h2>
            <div className="flex flex-col gap-3">
              <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded text-center">
                172.16.84.75
              </span>
              <Button
                onClick={() => window.open("http://172.16.84.75/", "_blank")}
                className="bg-green-600 hover:bg-green-700 w-full"
              >
                <span className="material-icons mr-2 text-sm">link</span>
                Conectar
              </Button>
            </div>
          </div>
        </div>

        {/* Service Configuration Table */}
        <div className="bg-white rounded-lg shadow-md p-6">
          {/* Data for Victoria Channels */}
          {[
            {
              id: 1,
              svcIdIn: "1",
              svcIdOut: "1", 
              majorMinor: "6-1",
              shortName: "XHVTU 1",
              extendedName: "CANAL 6",
              streams: [
                { id: 1, streamType: "PMT", pidOut: "0030", dynamicTrack: "Disable" },
                { id: 2, streamType: "Mpg2Vid", pidOut: "0031", compression: "No" },
                { id: 3, streamType: "ATSCAud", pidOut: "0034", language: "spa", compression: "No" }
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
                { id: 4, streamType: "PMT", pidOut: "0040", dynamicTrack: "Disable" },
                { id: 5, streamType: "Mpg2Vid", pidOut: "0041", compression: "Yes" },
                { id: 6, streamType: "ATSCAud", pidOut: "0044", language: "spa", compression: "Yes" }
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
                { id: 7, streamType: "PMT", pidOut: "0050", dynamicTrack: "Disable" },
                { id: 8, streamType: "Mpg2Vid", pidOut: "0051", compression: "Yes" },
                { id: 9, streamType: "ATSCAud", pidOut: "0054", language: "spa", compression: "Yes" }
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
                { id: 10, streamType: "PMT", pidOut: "0060", dynamicTrack: "Disable" },
                { id: 11, streamType: "Mpg2Vid", pidOut: "0061", compression: "Yes" },
                { id: 12, streamType: "ATSCAud", pidOut: "0064", language: "spa", compression: "Yes" }
              ]
            }
          ].map((channel) => (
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
              
              {/* Pestañas de navegación */}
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
                      <th className="border border-gray-600 p-2 text-left">Mode</th>
                      <th className="border border-gray-600 p-2 text-left">PID In (Decimales)</th>
                      <th className="border border-gray-600 p-2 text-left">PID Out (Decimales)</th>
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
                            <option>User</option>
                          </select>
                        </td>
                        <td className="border border-gray-300 p-2 bg-gray-100">
                          <input type="text" value={stream.pidOut} readOnly 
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
                        <td className="border border-gray-300 p-2 bg-gray-100">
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
      </div>
    </div>
  );
}