import { Button } from "@/components/ui/button";
import { useLocation } from 'wouter';

export default function PueblaMuxPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-6">
            <h1 className="text-3xl font-bold text-gray-900">MUX Configuration - Puebla</h1>
            
            {/* MUX EncMux M Section */}
            <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-md p-4 border border-slate-200/50">
              <h2 className="text-lg font-semibold mb-3 text-green-700">EncMux M</h2>
              <div className="flex items-center gap-3">
                <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded text-center">
                  192.168.215.7
                </span>
                <Button
                  onClick={() => window.open("http://192.168.215.7/login.php", "_blank")}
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
                  19.0303,-98.2051
                </span>
                <Button
                  onClick={() => window.open("https://maps.google.com/?q=19.0303,-98.2051", "_blank")}
                  className="bg-green-600 hover:bg-green-700"
                  size="sm"
                >
                  <span className="material-icons mr-2 text-sm">link</span>
                  Abrir en Google Maps
                </Button>
              </div>
              <p className="text-sm text-gray-600">Canal 6 Puebla - Puebla, Puebla</p>
            </div>
            <div className="rounded-lg overflow-hidden border">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.7597440401682!2d-98.20512265368538!3d19.03030570757885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cfc1749372e5c5%3A0x4eafb15c8d6adf57!2sCanal%206%20Puebla!5e0!3m2!1ses-419!2smx!4v1755284177537!5m2!1ses-419!2smx"
                width="100%"
                height="250"
                style={{border: 0}}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Puebla"
              />
            </div>
          </div>
        </div>

        {/* ATSC SERVICES Table */}
        <div className="bg-white rounded-lg shadow-md mb-6 overflow-hidden">
          <div className="bg-black text-white font-bold text-lg p-4">
            ATSC SERVICES
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-800 text-white">
                  <th className="border border-gray-700 p-3 text-left">
                    ATSC SERVICE NUMBER:
                  </th>
                  <th className="border border-gray-700 p-3 text-center">
                    SR-1
                  </th>
                  <th className="border border-gray-700 p-3 text-center">
                    SR-2
                  </th>
                  <th className="border border-gray-700 p-3 text-center">
                    SR-3
                  </th>
                  <th className="border border-gray-700 p-3 text-center">
                    SR-4
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-700 p-3 bg-gray-200 font-medium">
                    Service Status
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    Active
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    Active
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    Active
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    Active
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-700 p-3 bg-gray-200 font-medium">
                    Short Channel Name
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    XHPUE1
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    XHPUE2
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    XHPUE3
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    XHPUE4
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-700 p-3 bg-gray-200 font-medium">
                    Major Channel Number
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    6
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    6
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    6
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    6
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-700 p-3 bg-gray-200 font-medium">
                    Minor Channel Number
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    1
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    2
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    3
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    4
                  </td>
                </tr>

                <tr>
                  <td className="border border-gray-700 p-3 bg-gray-200 font-medium">
                    Long Channel Name
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    CANAL 6
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    MILENIO
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    CGTN
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    POPCORN
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* ATSC PIDS Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="bg-black text-white font-bold text-lg p-4">
            ATSC PIDS (Decimales)
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-800 text-white">
                  <th className="border border-gray-700 p-3 text-left">
                    ATSC SERVICE NUMBER:
                  </th>
                  <th className="border border-gray-700 p-3 text-center">
                    SR-1
                  </th>
                  <th className="border border-gray-700 p-3 text-center">
                    SR-2
                  </th>
                  <th className="border border-gray-700 p-3 text-center">
                    SR-3
                  </th>
                  <th className="border border-gray-700 p-3 text-center">
                    SR-4
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-700 p-3 bg-gray-200 font-medium">
                    Video PID
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    49
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    461
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    65
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    117
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-700 p-3 bg-gray-200 font-medium">
                    Audio Program 1
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    52
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    482
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    68
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    120
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-700 p-3 bg-gray-200 font-medium">
                    PCR PID
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    49
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    461
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    65
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    117
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-700 p-3 bg-gray-200 font-medium">
                    PMT PID
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    48
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    460
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    64
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    128
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}