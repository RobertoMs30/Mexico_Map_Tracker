import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export default function JuarezMuxPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex flex-col gap-6">
            <h1 className="text-3xl font-bold text-gray-900">MUX Configuration - Ciudad Juárez</h1>
            
            {/* MUX Connections Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* MUX Linear - 1 */}
              <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-md p-4 border border-slate-200/50">
                <h2 className="text-lg font-semibold mb-3 text-green-700">MUX Linear</h2>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded text-center">
                    192.168.205.52
                  </span>
                  <Button
                    onClick={() => window.open("http://192.168.205.52/cgi-bin/login.cgi", "_blank")}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <span className="material-icons mr-2 text-sm">link</span>
                    Conectar
                  </Button>
                </div>
              </div>

              {/* MUX Linear - 2 */}
              <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-md p-4 border border-slate-200/50">
                <h2 className="text-lg font-semibold mb-3 text-green-700">MUX DVEO BK</h2>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded text-center">
                    192.168.205.15
                  </span>
                  <Button
                    onClick={() => window.open("http://192.168.205.15/", "_blank")}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <span className="material-icons mr-2 text-sm">link</span>
                    Conectar
                  </Button>
                </div>
              </div>

              {/* MUX Linear - 3 */}
              <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-md p-4 border border-slate-200/50">
                <h2 className="text-lg font-semibold mb-3 text-green-700">MUX Linear El Paso</h2>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded text-center">
                    192.168.205.16
                  </span>
                  <Button
                    onClick={() => window.open("http://192.168.205.16/", "_blank")}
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
            onClick={() => window.location.href = '/'}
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
                  31.7142,-106.4247
                </span>
                <Button
                  onClick={() => window.open("https://maps.google.com/?q=31.7142,-106.4247", "_blank")}
                  className="bg-green-600 hover:bg-green-700"
                  size="sm"
                >
                  <span className="material-icons mr-2 text-sm">link</span>
                  Abrir en Google Maps
                </Button>
              </div>
              <p className="text-sm text-gray-600">Multimedios Canal 6 - Ciudad Juárez, Chihuahua</p>
            </div>
            <div className="rounded-lg overflow-hidden border">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d4528.915408230269!2d-106.4246568313596!3d31.714158058876002!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86e75d004f36cbcb%3A0x7c4d9bb3682da08b!2sMultimedios%20Canal%206!5e0!3m2!1ses-419!2smx!4v1755283845150!5m2!1ses-419!2smx"
                width="100%"
                height="250"
                style={{border: 0}}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Ciudad Juárez"
              />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          {/* Tabla ATSC Services para Juárez */}
          <div className="mb-8">
            <div className="bg-black text-white font-bold text-sm p-2">ATSC SERVICES</div>
            <table className="w-full border-collapse border border-gray-700">
              <thead>
                <tr className="bg-gray-800 text-white text-xs">
                  <th className="border border-gray-700 p-1 text-center">ATSC SERVICE</th>
                  <th className="border border-gray-700 p-1 text-center">SR-1</th>
                  <th className="border border-gray-700 p-1 text-center">SR-2</th>
                  <th className="border border-gray-700 p-1 text-center">SR-3</th>
                  <th className="border border-gray-700 p-1 text-center">SR-4</th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-xs">
                  <td className="border border-gray-700 p-1 bg-gray-200 text-left">Service Status</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">Active</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">Active</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">Active</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">Active</td>
                </tr>
                <tr className="text-xs">
                  <td className="border border-gray-700 p-1 bg-gray-200 text-left">Short Channel Name</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">XHMTCH1</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">XHMTCH2</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">XHMTCH3</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">XHMTCH4</td>
                </tr>
                <tr className="text-xs">
                  <td className="border border-gray-700 p-1 bg-gray-200 text-left">Major Channel Number</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">6</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">6</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">6</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">6</td>
                </tr>
                <tr className="text-xs">
                  <td className="border border-gray-700 p-1 bg-gray-200 text-left">Minor Channel Number</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">1</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">2</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">3</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">4</td>
                </tr>
                <tr className="text-xs">
                  <td className="border border-gray-700 p-1 bg-gray-200 text-left">Encoded Video Program</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">EV-1</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">EV-2</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">EV-3</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">EV-4</td>
                </tr>
                <tr className="text-xs">
                  <td className="border border-gray-700 p-1 bg-gray-200 text-left">Encoded Audio Program 1</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">EA-1</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">EA-2</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">EA-3</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">EA-4</td>
                </tr>
                <tr className="text-xs">
                  <td className="border border-gray-700 p-1 bg-gray-200 text-left">Encoded Audio Program 2</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">-</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">-</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">-</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">-</td>
                </tr>
                <tr className="text-xs">
                  <td className="border border-gray-700 p-1 bg-gray-200 text-left">Encoded Audio Program 3</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">-</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">-</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">-</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">-</td>
                </tr>
                <tr className="text-xs">
                  <td className="border border-gray-700 p-1 bg-gray-200 text-left">Long Channel Name</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">CANAL 6</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">MILENIO</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">CV SHOPPI</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">CANAL 28</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          {/* Tabla ATSC PIDs */}
          <div className="mb-8">
            <div className="bg-black text-white font-bold text-sm p-2">ATSC PIDS</div>
            <table className="w-full border-collapse border border-gray-700">
              <thead>
                <tr className="bg-gray-800 text-white text-xs">
                  <th className="border border-gray-700 p-1 text-center">PID Type</th>
                  <th className="border border-gray-700 p-1 text-center">Service 1 (Decimales)</th>
                  <th className="border border-gray-700 p-1 text-center">Service 2 (Hexadecimales)</th>
                  <th className="border border-gray-700 p-1 text-center">Service 3 (Decimales)</th>
                  <th className="border border-gray-700 p-1 text-center">Service 4 (Decimales)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-xs">
                  <td className="border border-gray-700 p-1 bg-gray-200 text-left">Program Number</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">1</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">2</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">3</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">4</td>
                </tr>
                <tr className="text-xs">
                  <td className="border border-gray-700 p-1 bg-gray-200 text-left">Video Program</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">31</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">1E1</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">41</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">75</td>
                </tr>
                <tr className="text-xs">
                  <td className="border border-gray-700 p-1 bg-gray-200 text-left">Audio Program 1</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">34</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">1E2</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">44</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">78</td>
                </tr>
                <tr className="text-xs">
                  <td className="border border-gray-700 p-1 bg-gray-200 text-left">Audio Program 2</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">-</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">-</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">-</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">-</td>
                </tr>
                <tr className="text-xs">
                  <td className="border border-gray-700 p-1 bg-gray-200 text-left">Audio Program 3</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">-</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">-</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">-</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">-</td>
                </tr>
                <tr className="text-xs">
                  <td className="border border-gray-700 p-1 bg-gray-200 text-left">PMT</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">30</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">1E0</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">40</td>
                  <td className="border border-gray-700 p-1 bg-white text-center">80</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}