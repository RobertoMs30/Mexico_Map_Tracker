import { Button } from "@/components/ui/button";
import { useLocation } from 'wouter';

export default function LeonMuxPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-6">
            <h1 className="text-3xl font-bold text-gray-900">MUX Configuration - León</h1>
            
            {/* MUX Adtec Section */}
            <div className="bg-white rounded-lg shadow-md p-4">
              <h2 className="text-lg font-semibold mb-3 text-green-700">Linear</h2>
              <div className="flex items-center gap-3">
                <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded text-center">
                  192.168.89.30
                </span>
                <Button
                  onClick={() => window.open("http://192.168.89.30/cgi-bin/login.cgi", "_blank")}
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
                  21.0967,-101.6326
                </span>
                <Button
                  onClick={() => window.open("https://maps.google.com/?q=21.0967,-101.6326", "_blank")}
                  className="bg-green-600 hover:bg-green-700"
                  size="sm"
                >
                  <span className="material-icons mr-2 text-sm">link</span>
                  Abrir en Google Maps
                </Button>
              </div>
              <p className="text-sm text-gray-600">Multimedios Televisión - León, Guanajuato</p>
            </div>
            <div className="rounded-lg overflow-hidden border">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3709.518653069545!2d-101.63264819922104!3d21.096726678066794!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x842bbe6ccbf7d6dd%3A0x780af1bcdc96ac8d!2sMultimedios%20Televisi%C3%B3n!5e0!3m2!1ses-419!2smx!4v1755283976747!5m2!1ses-419!2smx"
                width="100%"
                height="250"
                style={{border: 0}}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación León"
              />
            </div>
          </div>
        </div>
        
        {/* León Encoders - Four Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* León Encoder 1 */}
          <div className="bg-white rounded-lg shadow-md p-4">
            <h3 className="text-lg font-semibold mb-3">León Encoder 1</h3>
            <div className="flex flex-col gap-3">
              <span className="font-mono text-base bg-gray-100 px-3 py-2 rounded text-center">
                192.168.214.199
              </span>
              <Button
                onClick={() => window.open("http://192.168.214.199/", "_blank")}
                className="bg-green-600 hover:bg-green-700 w-full"
              >
                <span className="material-icons mr-2 text-sm">link</span>
                Conectar
              </Button>
            </div>
          </div>

          {/* León Encoder 2 */}
          <div className="bg-white rounded-lg shadow-md p-4">
            <h3 className="text-lg font-semibold mb-3">León Encoder 2</h3>
            <div className="flex flex-col gap-3">
              <span className="font-mono text-base bg-gray-100 px-3 py-2 rounded text-center">
                192.168.214.200
              </span>
              <Button
                onClick={() => window.open("http://192.168.214.200/", "_blank")}
                className="bg-green-600 hover:bg-green-700 w-full"
              >
                <span className="material-icons mr-2 text-sm">link</span>
                Conectar
              </Button>
            </div>
          </div>

          {/* León Encoder 3 */}
          <div className="bg-white rounded-lg shadow-md p-4">
            <h3 className="text-lg font-semibold mb-3">León Encoder 3</h3>
            <div className="flex flex-col gap-3">
              <span className="font-mono text-base bg-gray-100 px-3 py-2 rounded text-center">
                192.168.214.201
              </span>
              <Button
                onClick={() => window.open("http://192.168.214.201/", "_blank")}
                className="bg-green-600 hover:bg-green-700 w-full"
              >
                <span className="material-icons mr-2 text-sm">link</span>
                Conectar
              </Button>
            </div>
          </div>

          {/* León Encoder 4 */}
          <div className="bg-white rounded-lg shadow-md p-4">
            <h3 className="text-lg font-semibold mb-3">León Encoder 4</h3>
            <div className="flex flex-col gap-3">
              <span className="font-mono text-base bg-gray-100 px-3 py-2 rounded text-center">
                192.168.214.202
              </span>
              <Button
                onClick={() => window.open("http://192.168.214.202/", "_blank")}
                className="bg-green-600 hover:bg-green-700 w-full"
              >
                <span className="material-icons mr-2 text-sm">link</span>
                Conectar
              </Button>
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
                    XHLGG1
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    XHLGG2
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    XHLGG3
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    XHLGG4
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
                    Encoded Video Program
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    EV-1
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    EV-2
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    EV-3
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    EV-4
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-700 p-3 bg-gray-200 font-medium">
                    Encoded Audio Program 1
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    EA-1
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    EA-2
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    EA-3
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    EA-4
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
            ATSC PIDS 
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-800 text-white">
                  <th className="border border-gray-700 p-3 text-left">
                    Program Number
                  </th>
                  <th className="border border-gray-700 p-3 text-center">
                    3 (Decimales)
                  </th>
                  <th className="border border-gray-700 p-3 text-center">
                    4 (Decimales)
                  </th>
                  <th className="border border-gray-700 p-3 text-center">
                    5 (Hexadecimales)
                  </th>
                  <th className="border border-gray-700 p-3 text-center">
                    6 (Decimales)
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-700 p-3 bg-gray-200 font-medium">
                    Video Program
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    31
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    41
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    1E1
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    75
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-700 p-3 bg-gray-200 font-medium">
                    Audio Program 1
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    34
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    44
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    1E2
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    78
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-700 p-3 bg-gray-200 font-medium">
                    PMT
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    30
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    40
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    1E0
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    80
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
