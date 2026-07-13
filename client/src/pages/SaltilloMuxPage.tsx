import { Button } from "@/components/ui/button";
import { useLocation } from 'wouter';

export default function SaltilloMuxPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-6">
            <h1 className="text-3xl font-bold text-gray-900">MUX Configuration - Saltillo</h1>
            
            {/* MUX Linear Section */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold mb-3 text-green-700">MUX Linear</h2>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xl bg-gray-100 px-4 py-3 rounded text-center border">
                  192.168.203.68
                </span>
                <Button
                  onClick={() => window.open("http://192.168.203.68", "_blank")}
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
                  25.5014,-100.9657
                </span>
                <Button
                  onClick={() => window.open("https://www.google.com/maps/place/Multimedios+de+Saltillo/@25.5010392,-100.965852,17.06z/data=!4m6!3m5!1s0x868872ca55555555:0x4e238476ef7c8c2e!8m2!3d25.5015559!4d-100.9630738!16s%2Fg%2F11cscb_bpd?entry=ttu&g_ep=EgoyMDI1MDgxMy4wIKXMDSoASAFQAw%3D%3D")}
                  className="bg-green-600 hover:bg-green-700"
                  size="sm"
                >
                  <span className="material-icons mr-2 text-sm">link</span>
                  Abrir en Google Maps
                </Button>
              </div>
              <p className="text-sm text-gray-600">Multimedios de Saltillo - Saltillo, Coahuila</p>
            </div>
            <div className="rounded-lg overflow-hidden border">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3601.1045132821687!2d-100.96565408893315!3d25.501560719211604!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x868872ca55555555%3A0x4e238476ef7c8c2e!2sMultimedios%20de%20Saltillo!5e0!3m2!1ses-419!2smx!4v1755282994215!5m2!1ses-419!2smx"
                width="100%"
                height="250"
                style={{border: 0}}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Saltillo"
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

        {/* Service Configuration Forms - Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Service 1 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-green-700">Service 1 - XHAW-1 (Decimales)</h3>
            
            <table className="w-full">
              <tbody>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700 w-1/2">Service ID</td>
                  <td className="border p-3">
                    <input type="text" value="1" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Service Name</td>
                  <td className="border p-3">
                    <input type="text" value="XHAW-1" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Service Provider</td>
                  <td className="border p-3">
                    <input type="text" value="Canal 6" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Service Type</td>
                  <td className="border p-3">
                    <input type="text" value="2" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">PCR PID</td>
                  <td className="border p-3">
                    <input type="text" value="49" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">PMT PID</td>
                  <td className="border p-3">
                    <input type="text" value="48" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Video(MPEG2)</td>
                  <td className="border p-3">
                    <input type="text" value="49" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Audio(AC3)</td>
                  <td className="border p-3">
                    <input type="text" value="52" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Channel Number(Major-Minor)</td>
                  <td className="border p-3">
                    <div className="flex gap-2">
                      <input type="text" value="6" readOnly className="w-1/2 bg-white border border-gray-300 rounded px-3 py-1" />
                      <input type="text" value="1" readOnly className="w-1/2 bg-white border border-gray-300 rounded px-3 py-1" />
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Service 2 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-green-700">Service 2 - XHAW-2 (Decimales)</h3>
            
            <table className="w-full">
              <tbody>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700 w-1/2">Service ID</td>
                  <td className="border p-3">
                    <input type="text" value="2" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Service Name</td>
                  <td className="border p-3">
                    <input type="text" value="XHAW-2" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Service Provider</td>
                  <td className="border p-3">
                    <input type="text" value="Milenio" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Service Type</td>
                  <td className="border p-3">
                    <input type="text" value="2" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">PCR PID</td>
                  <td className="border p-3">
                    <input type="text" value="64" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">PMT PID</td>
                  <td className="border p-3">
                    <input type="text" value="65" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Video(MPEG2)</td>
                  <td className="border p-3">
                    <input type="text" value="64" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Audio(AC3)</td>
                  <td className="border p-3">
                    <input type="text" value="68" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Channel Number(Major-Minor)</td>
                  <td className="border p-3">
                    <div className="flex gap-2">
                      <input type="text" value="6" readOnly className="w-1/2 bg-white border border-gray-300 rounded px-3 py-1" />
                      <input type="text" value="2" readOnly className="w-1/2 bg-white border border-gray-300 rounded px-3 py-1" />
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Service 3 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-green-700">Service 3 - XHAW-3 (Decimales)</h3>
            
            <table className="w-full">
              <tbody>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700 w-1/2">Service ID</td>
                  <td className="border p-3">
                    <input type="text" value="3" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Service Name</td>
                  <td className="border p-3">
                    <input type="text" value="XHAW-3" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Service Provider</td>
                  <td className="border p-3">
                    <input type="text" value="Seis Delay" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Service Type</td>
                  <td className="border p-3">
                    <input type="text" value="2" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">PCR PID</td>
                  <td className="border p-3">
                    <input type="text" value="80" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">PMT PID</td>
                  <td className="border p-3">
                    <input type="text" value="81" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Video(MPEG2)</td>
                  <td className="border p-3">
                    <input type="text" value="80" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Audio(AC3)</td>
                  <td className="border p-3">
                    <input type="text" value="84" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Channel Number(Major-Minor)</td>
                  <td className="border p-3">
                    <div className="flex gap-2">
                      <input type="text" value="6" readOnly className="w-1/2 bg-white border border-gray-300 rounded px-3 py-1" />
                      <input type="text" value="3" readOnly className="w-1/2 bg-white border border-gray-300 rounded px-3 py-1" />
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Service 4 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-green-700">Service 4 - XHAW-4 (Decimales)</h3>
            
            <table className="w-full">
              <tbody>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700 w-1/2">Service ID</td>
                  <td className="border p-3">
                    <input type="text" value="4" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Service Name</td>
                  <td className="border p-3">
                    <input type="text" value="XHAW-4" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Service Provider</td>
                  <td className="border p-3">
                    <input type="text" value="POPCORN" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Service Type</td>
                  <td className="border p-3">
                    <input type="text" value="2" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">PCR PID</td>
                  <td className="border p-3">
                    <input type="text" value="96" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">PMT PID</td>
                  <td className="border p-3">
                    <input type="text" value="97" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Video(MPEG2)</td>
                  <td className="border p-3">
                    <input type="text" value="96" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Audio(AC3)</td>
                  <td className="border p-3">
                    <input type="text" value="100" readOnly className="w-full bg-white border border-gray-300 rounded px-3 py-1" />
                  </td>
                </tr>
                <tr>
                  <td className="bg-gray-100 border p-3 font-medium text-gray-700">Channel Number(Major-Minor)</td>
                  <td className="border p-3">
                    <div className="flex gap-2">
                      <input type="text" value="6" readOnly className="w-1/2 bg-white border border-gray-300 rounded px-3 py-1" />
                      <input type="text" value="4" readOnly className="w-1/2 bg-white border border-gray-300 rounded px-3 py-1" />
                    </div>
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