import { Button } from "@/components/ui/button";
import { useLocation } from 'wouter';

export default function LinaresMuxPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-gray-900">MUX Configuration - Linares</h1>
            <Button 
              onClick={() => setLocation('/')}
              variant="outline"
              data-testid="button-back"
            >
              <span className="material-icons mr-2">arrow_back</span>
              Regresar al Mapa
            </Button>
          </div>

          {/* Connection Information - Grid Layout */}
          <div className="mb-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Adtec Encoder 6.4 */}
              <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-md p-4 border border-slate-200/50">
                <h2 className="text-lg font-semibold mb-3 text-green-700">Adtec Encoder 6.4</h2>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded text-center">
                    192.168.82.238
                  </span>
                  <Button
                    onClick={() => window.open("http://192.168.82.238", "_blank")}
                    className="bg-green-600 hover:bg-green-700"
                    data-testid="button-connect-encoder"
                  >
                    <span className="material-icons mr-2 text-sm">link</span>
                    Conectar
                  </Button>
                </div>
              </div>

              {/* Adtec Mux */}
              <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-md p-4 border border-slate-200/50">
                <h2 className="text-lg font-semibold mb-3 text-green-700">Adtec Mux</h2>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded text-center">
                    192.168.82.239
                  </span>
                  <Button
                    onClick={() => window.open("http://192.168.82.239", "_blank")}
                    className="bg-green-600 hover:bg-green-700"
                    data-testid="button-connect-mux"
                  >
                    <span className="material-icons mr-2 text-sm">link</span>
                    Conectar
                  </Button>
                </div>
              </div>

              {/* Linear Encoder */}
              <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-md p-4 border border-slate-200/50">
                <h2 className="text-lg font-semibold mb-3 text-green-700">Linear Encoder</h2>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded text-center">
                    192.168.82.240
                  </span>
                  <Button
                    onClick={() => window.open("http://192.168.82.240", "_blank")}
                    className="bg-green-600 hover:bg-green-700"
                    data-testid="button-connect-linear"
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
            data-testid="button-back-bottom"
          >
            <span className="material-icons mr-2">arrow_back</span>
            Regresar al Mapa
          </Button>
        </div>
      </div>
    </div>
  );
}
