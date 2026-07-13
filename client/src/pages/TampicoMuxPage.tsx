import { Button } from "@/components/ui/button";
import { useLocation } from 'wouter';

export default function TampicoMuxPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-6">
            <h1 className="text-3xl font-bold text-gray-900">MUX Configuration - Tampico</h1>
            
            {/* MUX Adtec Section */}
            <div className="bg-white rounded-lg shadow-md p-4">
              <h2 className="text-lg font-semibold mb-3 text-green-700">MUX Adtec</h2>
              <div className="flex items-center gap-3">
                <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded text-center">
                  192.168.214.203
                </span>
                <Button
                  onClick={() => window.open("http://192.168.214.203", "_blank")}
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
                  22.2423,-97.8762
                </span>
                <Button
                  onClick={() => window.open("https://maps.google.com/?q=22.2423,-97.8762", "_blank")}
                  className="bg-green-600 hover:bg-green-700"
                  size="sm"
                >
                  <span className="material-icons mr-2 text-sm">link</span>
                  Abrir en Google Maps
                </Button>
              </div>
              <p className="text-sm text-gray-600">Firmas Globales Tampico - Tampico, Tamaulipas</p>
            </div>
            <div className="rounded-lg overflow-hidden border">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3692.940405683131!2d-97.87615265315739!3d22.24233979290302!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d7f9df07558463%3A0x461400281d4689de!2sFirmas%20Globales%20Tampico!5e0!3m2!1ses-419!2smx!4v1755285007509!5m2!1ses-419!2smx"
                width="100%"
                height="250"
                style={{border: 0}}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Tampico"
              />
            </div>
          </div>
        </div>
        
        {/* Connection Information - Four Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* First Connection */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-3">Tampico Encoder 6.1</h2>
            <div className="flex flex-col gap-3">
              <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded text-center">
                192.168.214.199
              </span>
              <Button
                onClick={() => window.open("http://192.168.214.199", "_blank")}
                className="bg-green-600 hover:bg-green-700 w-full"
              >
                <span className="material-icons mr-2 text-sm">link</span>
                Conectar
              </Button>
            </div>
          </div>

          {/* Second Connection */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-3">Tampico Encoder 6.2</h2>
            <div className="flex flex-col gap-3">
              <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded text-center">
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

          {/* Third Connection */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-3">Tampico Encoder 6.3</h2>
            <div className="flex flex-col gap-3">
              <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded text-center">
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

          {/* Fourth Connection */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-3">Tampico Encoder 6.4</h2>
            <div className="flex flex-col gap-3">
              <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded text-center">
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

        {/* Service Configuration Table */}
        <div className="bg-white rounded-lg shadow-md mb-6 overflow-hidden">
          <div className="bg-black text-white font-bold text-lg p-4">Service Configuration - Tampico</div>
          
          {/* Service 1 */}
          <div className="border border-gray-300">
            {/* Service Header */}
            <div className="grid grid-cols-6 bg-gray-100 border-b border-gray-300 text-sm font-semibold">
              <div className="p-2 border-r border-gray-300 text-center">Input</div>
              <div className="p-2 border-r border-gray-300 text-center">Svc. ID In</div>
              <div className="p-2 border-r border-gray-300 text-center">Svc. ID Out</div>
              <div className="p-2 border-r border-gray-300 text-center">Major-Minor</div>
              <div className="p-2 border-r border-gray-300 text-center">Short Name</div>
              <div className="p-2 text-center">Extended Name</div>
            </div>
            
            {/* Service 1 Data Row */}
            <div className="grid grid-cols-6 border-b border-gray-300 text-sm">
              <div className="p-2 border-r border-gray-300 text-center bg-blue-100 font-bold">1</div>
              <div className="p-2 border-r border-gray-300 text-center">1</div>
              <div className="p-2 border-r border-gray-300 text-center">1</div>
              <div className="p-2 border-r border-gray-300 text-center">6-1</div>
              <div className="p-2 border-r border-gray-300 text-center bg-yellow-100 font-medium">XHTAO 1</div>
              <div className="p-2 text-center bg-yellow-100 font-medium">CANAL 6</div>
            </div>
            
            {/* Tabs Row */}
            <div className="grid grid-cols-6 bg-green-700 text-white text-sm font-medium">
              <div className="p-2 text-center border-r border-green-600">General</div>
              <div className="p-2 text-center border-r border-green-600">PIDs</div>
              <div className="p-2 text-center border-r border-green-600"></div>
              <div className="p-2 text-center border-r border-green-600"></div>
              <div className="p-2 text-center border-r border-green-600"></div>
              <div className="p-2 text-center"></div>
            </div>
            
            {/* Configuration Table Headers */}
            <div className="grid grid-cols-6 bg-gray-800 text-white text-sm font-semibold">
              <div className="p-2 border-r border-gray-600">Stream Type</div>
              <div className="p-2 border-r border-gray-600 text-center">Mode</div>
              <div className="p-2 border-r border-gray-600 text-center">PID In (Decimales)</div>
              <div className="p-2 border-r border-gray-600 text-center">PID Out (Decimales)</div>
              <div className="p-2 border-r border-gray-600 text-center">Other</div>
              <div className="p-2 text-center">Comp. CA</div>
            </div>
            
            {/* Configuration Rows */}
            <div className="grid grid-cols-6 border-b border-gray-300 text-sm">
              <div className="p-2 border-r border-gray-300 bg-gray-100 font-medium">PMT</div>
              <div className="p-2 border-r border-gray-300">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>User</option>
                </select>
              </div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0030</div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0030</div>
              <div className="p-2 border-r border-gray-300">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>Dyn. Track Disable</option>
                </select>
              </div>
              <div className="p-2"></div>
            </div>
            
            <div className="grid grid-cols-6 border-b border-gray-300 text-sm">
              <div className="p-2 border-r border-gray-300 bg-gray-100 font-medium">Mpg2Vid</div>
              <div className="p-2 border-r border-gray-300">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>User</option>
                </select>
              </div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0031</div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0031</div>
              <div className="p-2 border-r border-gray-300"></div>
              <div className="p-2">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>Yes</option>
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-6 text-sm">
              <div className="p-2 border-r border-gray-300 bg-gray-100 font-medium">ATSCAud</div>
              <div className="p-2 border-r border-gray-300">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>User</option>
                </select>
              </div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0034</div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0034</div>
              <div className="p-2 border-r border-gray-300">
                <span className="text-xs">Lang:</span>
                <input type="text" value="eng" readOnly className="w-16 text-xs border border-gray-300 rounded ml-1 bg-white" />
              </div>
              <div className="p-2">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>Yes</option>
                </select>
              </div>
            </div>
          </div>
          
          {/* Service 2 */}
          <div className="border border-gray-300 mt-4">
            {/* Service 2 Data Row */}
            <div className="grid grid-cols-6 border-b border-gray-300 text-sm">
              <div className="p-2 border-r border-gray-300 text-center bg-blue-100 font-bold">2</div>
              <div className="p-2 border-r border-gray-300 text-center">2</div>
              <div className="p-2 border-r border-gray-300 text-center">2</div>
              <div className="p-2 border-r border-gray-300 text-center">6-2</div>
              <div className="p-2 border-r border-gray-300 text-center bg-yellow-100 font-medium">XHTAO 2</div>
              <div className="p-2 text-center bg-yellow-100 font-medium">MILTV</div>
            </div>
            
            {/* Tabs Row */}
            <div className="grid grid-cols-6 bg-green-700 text-white text-sm font-medium">
              <div className="p-2 text-center border-r border-green-600">General</div>
              <div className="p-2 text-center border-r border-green-600">PIDs</div>
              <div className="p-2 text-center border-r border-green-600"></div>
              <div className="p-2 text-center border-r border-green-600"></div>
              <div className="p-2 text-center border-r border-green-600"></div>
              <div className="p-2 text-center"></div>
            </div>
            
            {/* Configuration Table Headers */}
            <div className="grid grid-cols-6 bg-gray-800 text-white text-sm font-semibold">
              <div className="p-2 border-r border-gray-600">Stream Type</div>
              <div className="p-2 border-r border-gray-600 text-center">Mode</div>
              <div className="p-2 border-r border-gray-600 text-center">PID In (Decimales)</div>
              <div className="p-2 border-r border-gray-600 text-center">PID Out (Decimales)</div>
              <div className="p-2 border-r border-gray-600 text-center">Other</div>
              <div className="p-2 text-center">Comp. CA</div>
            </div>
            
            {/* Configuration Rows */}
            <div className="grid grid-cols-6 border-b border-gray-300 text-sm">
              <div className="p-2 border-r border-gray-300 bg-gray-100 font-medium">PMT</div>
              <div className="p-2 border-r border-gray-300">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>User</option>
                </select>
              </div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0040</div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0040</div>
              <div className="p-2 border-r border-gray-300">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>Dyn. Track Disable</option>
                </select>
              </div>
              <div className="p-2"></div>
            </div>
            
            <div className="grid grid-cols-6 border-b border-gray-300 text-sm">
              <div className="p-2 border-r border-gray-300 bg-gray-100 font-medium">Mpg2Vid</div>
              <div className="p-2 border-r border-gray-300">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>User</option>
                </select>
              </div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0041</div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0041</div>
              <div className="p-2 border-r border-gray-300"></div>
              <div className="p-2">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>Yes</option>
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-6 text-sm">
              <div className="p-2 border-r border-gray-300 bg-gray-100 font-medium">ATSCAud</div>
              <div className="p-2 border-r border-gray-300">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>User</option>
                </select>
              </div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0044</div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0044</div>
              <div className="p-2 border-r border-gray-300">
                <span className="text-xs">Lang:</span>
                <input type="text" value="eng" readOnly className="w-16 text-xs border border-gray-300 rounded ml-1 bg-white" />
              </div>
              <div className="p-2">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>Yes</option>
                </select>
              </div>
            </div>
          </div>
          
          {/* Service 3 */}
          <div className="border border-gray-300 mt-4">
            {/* Service 3 Data Row */}
            <div className="grid grid-cols-6 border-b border-gray-300 text-sm">
              <div className="p-2 border-r border-gray-300 text-center bg-blue-100 font-bold">3</div>
              <div className="p-2 border-r border-gray-300 text-center">3</div>
              <div className="p-2 border-r border-gray-300 text-center">3</div>
              <div className="p-2 border-r border-gray-300 text-center">6-3</div>
              <div className="p-2 border-r border-gray-300 text-center bg-yellow-100 font-medium">XHTAO 3</div>
              <div className="p-2 text-center bg-yellow-100 font-medium">TDT6 3</div>
            </div>
            
            {/* Tabs Row */}
            <div className="grid grid-cols-6 bg-green-700 text-white text-sm font-medium">
              <div className="p-2 text-center border-r border-green-600">General</div>
              <div className="p-2 text-center border-r border-green-600">PIDs</div>
              <div className="p-2 text-center border-r border-green-600"></div>
              <div className="p-2 text-center border-r border-green-600"></div>
              <div className="p-2 text-center border-r border-green-600"></div>
              <div className="p-2 text-center"></div>
            </div>
            
            {/* Configuration Table Headers */}
            <div className="grid grid-cols-6 bg-gray-800 text-white text-sm font-semibold">
              <div className="p-2 border-r border-gray-600">Stream Type</div>
              <div className="p-2 border-r border-gray-600 text-center">Mode</div>
              <div className="p-2 border-r border-gray-600 text-center">PID In (Decimales)</div>
              <div className="p-2 border-r border-gray-600 text-center">PID Out (Decimales)</div>
              <div className="p-2 border-r border-gray-600 text-center">Other</div>
              <div className="p-2 text-center">Comp. CA</div>
            </div>
            
            {/* Configuration Rows */}
            <div className="grid grid-cols-6 border-b border-gray-300 text-sm">
              <div className="p-2 border-r border-gray-300 bg-gray-100 font-medium">PMT</div>
              <div className="p-2 border-r border-gray-300">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>User</option>
                </select>
              </div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0050</div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0050</div>
              <div className="p-2 border-r border-gray-300">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>Dyn. Track Disable</option>
                </select>
              </div>
              <div className="p-2"></div>
            </div>
            
            <div className="grid grid-cols-6 border-b border-gray-300 text-sm">
              <div className="p-2 border-r border-gray-300 bg-gray-100 font-medium">Mpg2Vid</div>
              <div className="p-2 border-r border-gray-300">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>User</option>
                </select>
              </div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0051</div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0051</div>
              <div className="p-2 border-r border-gray-300"></div>
              <div className="p-2">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>Yes</option>
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-6 text-sm">
              <div className="p-2 border-r border-gray-300 bg-gray-100 font-medium">ATSCAud</div>
              <div className="p-2 border-r border-gray-300">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>User</option>
                </select>
              </div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0054</div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0054</div>
              <div className="p-2 border-r border-gray-300">
                <span className="text-xs">Lang:</span>
                <input type="text" value="eng" readOnly className="w-16 text-xs border border-gray-300 rounded ml-1 bg-white" />
              </div>
              <div className="p-2">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>Yes</option>
                </select>
              </div>
            </div>
          </div>
          
          {/* Service 4 */}
          <div className="border border-gray-300 mt-4">
            {/* Service 4 Data Row */}
            <div className="grid grid-cols-6 border-b border-gray-300 text-sm">
              <div className="p-2 border-r border-gray-300 text-center bg-blue-100 font-bold">4</div>
              <div className="p-2 border-r border-gray-300 text-center">4</div>
              <div className="p-2 border-r border-gray-300 text-center">4</div>
              <div className="p-2 border-r border-gray-300 text-center">6-4</div>
              <div className="p-2 border-r border-gray-300 text-center bg-yellow-100 font-medium">XHTAO 4</div>
              <div className="p-2 text-center bg-yellow-100 font-medium">CANAL 6</div>
            </div>
            
            {/* Tabs Row */}
            <div className="grid grid-cols-6 bg-green-700 text-white text-sm font-medium">
              <div className="p-2 text-center border-r border-green-600">General</div>
              <div className="p-2 text-center border-r border-green-600">PIDs</div>
              <div className="p-2 text-center border-r border-green-600"></div>
              <div className="p-2 text-center border-r border-green-600"></div>
              <div className="p-2 text-center border-r border-green-600"></div>
              <div className="p-2 text-center"></div>
            </div>
            
            {/* Configuration Table Headers */}
            <div className="grid grid-cols-6 bg-gray-800 text-white text-sm font-semibold">
              <div className="p-2 border-r border-gray-600">Stream Type</div>
              <div className="p-2 border-r border-gray-600 text-center">Mode</div>
              <div className="p-2 border-r border-gray-600 text-center">PID In (Decimales)</div>
              <div className="p-2 border-r border-gray-600 text-center">PID Out (Decimales)</div>
              <div className="p-2 border-r border-gray-600 text-center">Other</div>
              <div className="p-2 text-center">Comp. CA</div>
            </div>
            
            {/* Configuration Rows */}
            <div className="grid grid-cols-6 border-b border-gray-300 text-sm">
              <div className="p-2 border-r border-gray-300 bg-gray-100 font-medium">PMT</div>
              <div className="p-2 border-r border-gray-300">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>User</option>
                </select>
              </div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0060</div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0060</div>
              <div className="p-2 border-r border-gray-300">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>Dyn. Track Disable</option>
                </select>
              </div>
              <div className="p-2"></div>
            </div>
            
            <div className="grid grid-cols-6 border-b border-gray-300 text-sm">
              <div className="p-2 border-r border-gray-300 bg-gray-100 font-medium">Mpg2Vid</div>
              <div className="p-2 border-r border-gray-300">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>User</option>
                </select>
              </div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0061</div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0061</div>
              <div className="p-2 border-r border-gray-300"></div>
              <div className="p-2">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>Yes</option>
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-6 text-sm">
              <div className="p-2 border-r border-gray-300 bg-gray-100 font-medium">ATSCAud</div>
              <div className="p-2 border-r border-gray-300">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>User</option>
                </select>
              </div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0064</div>
              <div className="p-2 border-r border-gray-300 text-center font-mono">0064</div>
              <div className="p-2 border-r border-gray-300">
                <span className="text-xs">Lang:</span>
                <input type="text" value="eng" readOnly className="w-16 text-xs border border-gray-300 rounded ml-1 bg-white" />
              </div>
              <div className="p-2">
                <select className="w-full text-xs border border-gray-300 rounded bg-white">
                  <option>Yes</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}