import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function MonterreyMuxPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            MUX Configuration - Monterrey
          </h1>
          <Button onClick={() => setLocation("/")} variant="outline">
            <span className="material-icons mr-2">arrow_back</span>
            Regresar al Mapa
          </Button>
        </div>

        {/* Connection Information - Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Linear BK 1 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-3 text-green-700">
              Linear BK
            </h2>
            <div className="flex items-center gap-4">
              <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded">
                IP: 192.168.162.120
              </span>
              <Button
                onClick={() => window.open("http://192.168.162.120", "_blank")}
                className="bg-green-600 hover:bg-green-700"
              >
                <span className="material-icons mr-2 text-sm">link</span>
                Conectar
              </Button>
            </div>
          </div>

          {/* Linear BK 2 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-3 text-green-700">
              Evertz M
            </h2>
            <div className="flex items-center gap-4">
              <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded">
                IP: 192.168.162.116
              </span>
              <Button
                onClick={() => window.open("http://192.168.162.116/desktop.php", "_blank")}
                className="bg-green-600 hover:bg-green-700"
              >
                <span className="material-icons mr-2 text-sm">link</span>
                Conectar
              </Button>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-3 text-green-700">
            Ubicación
          </h2>
          <div className="flex items-center gap-4">
            <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded">
              25.657190342001194, -100.29955567103723
            </span>
            <Button
              onClick={() =>
                window.open(
                  "https://maps.app.goo.gl/mZqVZdY5b1hAQPgZ7",
                  "_blank",
                )
              }
              className="bg-green-600 hover:bg-green-700"
            >
              <span className="material-icons mr-2 text-sm">link</span>
              Conectar
            </Button>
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
                    SR-3
                  </th>
                  <th className="border border-gray-700 p-3 text-center">
                    SR-4
                  </th>
                  <th className="border border-gray-700 p-3 text-center">
                    SR-5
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
                    XHAW-1
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    XHAW-2
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    XHAW-3
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    XHAW-4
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
                    EV-3
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    EV-4
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    EV-2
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
                    EA-3
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    EA-4
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    EA-2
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
                    MILENIO X
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    6.3 TDT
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
                    Program Number
                  </th>
                  <th className="border border-gray-700 p-3 text-center">1</th>
                  <th className="border border-gray-700 p-3 text-center">2</th>
                  <th className="border border-gray-700 p-3 text-center">3</th>
                  <th className="border border-gray-700 p-3 text-center">4</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-700 p-3 bg-gray-200 font-medium">
                    Video Program
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    61
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    51
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    41
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    31
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-700 p-3 bg-gray-200 font-medium">
                    Audio Program 1
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    64
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    54
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    44
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    34
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-700 p-3 bg-gray-200 font-medium">
                    PMT
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    60
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    50
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    40
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    30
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
