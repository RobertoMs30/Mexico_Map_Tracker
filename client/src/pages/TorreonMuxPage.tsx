import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export default function TorreonMuxPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center">
            <span className="material-icons text-green-600 mr-2 text-2xl">router</span>
            <h1 className="text-2xl font-bold text-gray-800">
              Torreón MUX Linear - Detalles de configuración
            </h1>
          </div>
          <Button 
            onClick={() => window.history.back()}
            variant="outline"
          >
            <span className="material-icons mr-2">arrow_back</span>
            Regresar al Mapa
          </Button>
        </div>
        
        {/* Connection Information */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-3 text-green-700">MUX Linear</h2>
          <div className="flex items-center gap-4">
            <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded">
              IP: 192.168.202.74
            </span>
            <Button
              onClick={() => window.open("http://192.168.202.74", "_blank")}
              className="bg-green-600 hover:bg-green-700"
            >
              <span className="material-icons mr-2 text-sm">link</span>
              Conectar
            </Button>
          </div>
        </div>

        {/* Ubicación Information */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-green-700">Ubicación</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded">
                  25.5418,-103.4591
                </span>
                <Button
                  onClick={() => window.open("https://maps.google.com/?q=25.5418,-103.4591", "_blank")}
                  className="bg-green-600 hover:bg-green-700"
                  size="sm"
                >
                  <span className="material-icons mr-2 text-sm">link</span>
                  Abrir en Google Maps
                </Button>
              </div>
              <p className="text-sm text-gray-600">Multimedios Laguna - Torreón, Coahuila</p>
            </div>
            <div className="rounded-lg overflow-hidden border">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3599.8970697345953!2d-103.45907088893205!3d25.541805317562535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x868fd9638f77f71d%3A0x3f507e23fe75239c!2sMultimedios%20Laguna!5e0!3m2!1ses-419!2smx!4v1755283310917!5m2!1ses-419!2smx"
                width="100%"
                height="250"
                style={{border: 0}}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Torreón"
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
                    XHOAH-1
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    XHOAH-2
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    XHOAH-4
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    XHOAH-3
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
                    12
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
                    4
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    1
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
                    POPCORN
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    TELERITMO
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* ATSC PIDS Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="bg-black text-white font-bold text-lg p-4">
            ATSC PIDS (Hexadecimal values)
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-800 text-white">
                  <th className="border border-gray-700 p-3 text-left">
                    Program Number
                  </th>
                  <th className="border border-gray-700 p-3 text-center">
                    1
                  </th>
                  <th className="border border-gray-700 p-3 text-center">
                    2
                  </th>
                  <th className="border border-gray-700 p-3 text-center">
                    3
                  </th>
                  <th className="border border-gray-700 p-3 text-center">
                    4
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
                    51
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    61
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
                    54
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    64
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
                    50
                  </td>
                  <td className="border border-gray-700 p-3 text-center bg-white">
                    60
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