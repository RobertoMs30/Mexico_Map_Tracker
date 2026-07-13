import { Button } from "@/components/ui/button";
import { useLocation } from 'wouter';

export default function CiudadMexicoMuxPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex flex-col gap-6">
            <h1 className="text-3xl font-bold text-gray-900">MUX Configuration - Ciudad de México</h1>
            
            {/* MUX Connections Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Linear Melchor */}
              <div className="bg-white rounded-lg shadow-md p-4">
                <h2 className="text-lg font-semibold mb-3 text-green-700">Linear Melchor</h2>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded text-center">
                    192.168.244.75
                  </span>
                  <Button
                    onClick={() => window.open("http://192.168.244.75", "_blank")}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <span className="material-icons mr-2 text-sm">link</span>
                    Conectar
                  </Button>
                </div>
              </div>

              {/* Evertz */}
              <div className="bg-white rounded-lg shadow-md p-4">
                <h2 className="text-lg font-semibold mb-3 text-green-700">Evertz</h2>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded text-center">
                    192.168.214.16
                  </span>
                  <Button
                    onClick={() => window.open("http://192.168.214.16/desktop.php", "_blank")}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <span className="material-icons mr-2 text-sm">link</span>
                    Conectar
                  </Button>
                </div>
              </div>

              {/* Evertz BK */}
              <div className="bg-white rounded-lg shadow-md p-4">
                <h2 className="text-lg font-semibold mb-3 text-green-700">Evertz BK</h2>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded text-center">
                    192.168.214.15
                  </span>
                  <Button
                    onClick={() => window.open("http://192.168.214.15/desktop.php", "_blank")}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <span className="material-icons mr-2 text-sm">link</span>
                    Conectar
                  </Button>
                </div>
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
                  19.4319,-99.1498
                </span>
                <Button
                  onClick={() => window.open("https://www.google.com/maps/place/Canal+6+CDMX/@19.43194509707341,-99.14980569292506,17z/data=!3m1!4b1!4m6!3m5!1s0x85d1ff47f31bf41b:0x34af3156c405cc85!8m2!3d19.4319451!4d-99.1498057!16s%2Fg%2F11y3z8qy0p?entry=ttu")}
                  className="bg-green-600 hover:bg-green-700"
                  size="sm"
                >
                  <span className="material-icons mr-2 text-sm">link</span>
                  Abrir en Google Maps
                </Button>
              </div>
              <p className="text-sm text-gray-600">Canal 6 CDMX - Ciudad de México, CDMX</p>
            </div>
            <div className="rounded-lg overflow-hidden border">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1881.2737798105834!2d-99.14980569292506!3d19.43194509707341!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1ff47f31bf41b%3A0x34af3156c405cc85!2sCanal%206%20CDMX!5e0!3m2!1ses-419!2smx!4v1755718355436!5m2!1ses-419!2smx"
                width="100%"
                height="250"
                style={{border: 0}}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Ciudad de México"
              />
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
                    XHTDMX1
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    XHTDMX2
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    XHTDMX3
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    XHTDMX4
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
                    MULTIMEDIOS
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
                    1 (Decimales)
                  </th>
                  <th className="border border-gray-700 p-3 text-center">
                    2 (Hexadecimales)
                  </th>
                  <th className="border border-gray-700 p-3 text-center">
                    3 (Decimales)
                  </th>
                  <th className="border border-gray-700 p-3 text-center">
                    4 (Decimales)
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
                    1E1
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    41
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
                    1E2
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    44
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
                    1E0
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    40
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