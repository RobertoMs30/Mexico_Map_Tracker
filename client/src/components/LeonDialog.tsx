import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface LeonDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LeonDialog({ isOpen, onClose }: LeonDialogProps) {
  const [copied, setCopied] = useState(false);
  const ipAddress = "192.168.10.45";
  
  // Función para copiar la IP al portapapeles
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(err => {
        console.error('Error al copiar: ', err);
      });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>Información de Conexión para León</DialogTitle>
          <DialogDescription>
            La siguiente dirección IP corresponde al enrutador principal de León.
          </DialogDescription>
        </DialogHeader>
        
        <div className="p-4 border rounded-md bg-slate-50 my-4">
          <div className="font-mono text-base flex items-center justify-between p-2">
            <span className="text-slate-900">IP: {ipAddress}</span>
            <div className="flex gap-2">
              <button
                className="material-icons text-primary hover:text-blue-700 transition-colors"
                onClick={() => copyToClipboard(ipAddress)}
                title="Copiar IP"
              >
                {copied ? "check_circle" : "content_copy"}
              </button>
              <button
                className="material-icons text-green-600 hover:text-green-700 transition-colors"
                onClick={() => window.open(`http://${ipAddress}`, '_blank')}
                title="Abrir en navegador"
              >
                open_in_new
              </button>
            </div>
          </div>
          
          <div className="text-xs mt-1 text-center text-green-600 font-medium h-4">
            {copied ? "¡Copiado al portapapeles!" : ""}
          </div>
          
          <div className="mt-3">
            <Button 
              className="w-full bg-green-600 hover:bg-green-700 text-white"
              onClick={() => window.open(`http://${ipAddress}`, '_blank')}
            >
              <span className="material-icons mr-2 text-sm">link</span>
              Ir a {ipAddress}
            </Button>
          </div>
          
          <p className="text-sm mt-2">Ciudad: León, Guanajuato</p>
        </div>
        
        {/* Tablas de ATSC PIDs para León */}
        <div className="mt-6">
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
                <td className="border border-gray-700 p-1 bg-white text-center">XHLGG1</td>
                <td className="border border-gray-700 p-1 bg-white text-center">XHLGG2</td>
                <td className="border border-gray-700 p-1 bg-white text-center">XHLGG3</td>
                <td className="border border-gray-700 p-1 bg-white text-center">XHLGG4</td>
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
            </tbody>
          </table>
        </div>
        
        <div className="mt-6">
          <div className="bg-black text-white font-bold text-sm p-2">ATSC PIDS</div>
          <table className="w-full border-collapse border border-gray-700">
            <thead>
              <tr className="bg-gray-800 text-white text-xs">
                <th className="border border-gray-700 p-1 text-center">PID Type</th>
                <th className="border border-gray-700 p-1 text-center">Service 1</th>
                <th className="border border-gray-700 p-1 text-center">Service 2</th>
                <th className="border border-gray-700 p-1 text-center">Service 3</th>
                <th className="border border-gray-700 p-1 text-center">Service 4</th>
              </tr>
            </thead>
            <tbody>
              <tr className="text-xs">
                <td className="border border-gray-700 p-1 bg-gray-200 text-left">Program Number</td>
                <td className="border border-gray-700 p-1 bg-white text-center">3</td>
                <td className="border border-gray-700 p-1 bg-white text-center">4</td>
                <td className="border border-gray-700 p-1 bg-white text-center">5</td>
                <td className="border border-gray-700 p-1 bg-white text-center">6</td>
              </tr>
              <tr className="text-xs">
                <td className="border border-gray-700 p-1 bg-gray-200 text-left">Video Program</td>
                <td className="border border-gray-700 p-1 bg-white text-center">31</td>
                <td className="border border-gray-700 p-1 bg-white text-center">41</td>
                <td className="border border-gray-700 p-1 bg-white text-center">1E1</td>
                <td className="border border-gray-700 p-1 bg-white text-center">75</td>
              </tr>
              <tr className="text-xs">
                <td className="border border-gray-700 p-1 bg-gray-200 text-left">Audio Program 1</td>
                <td className="border border-gray-700 p-1 bg-white text-center">34</td>
                <td className="border border-gray-700 p-1 bg-white text-center">44</td>
                <td className="border border-gray-700 p-1 bg-white text-center">1E2</td>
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
                <td className="border border-gray-700 p-1 bg-white text-center">40</td>
                <td className="border border-gray-700 p-1 bg-white text-center">1E0</td>
                <td className="border border-gray-700 p-1 bg-white text-center">80</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <DialogFooter className="flex justify-between items-center sm:justify-between mt-6">
          <Button 
            variant="outline" 
            onClick={onClose}
            className="mt-4 sm:mt-0"
          >
            Cerrar
          </Button>
          
          <Button 
            onClick={() => copyToClipboard(ipAddress)}
            className="mt-4 sm:mt-0"
          >
            {copied ? "¡Copiado!" : "Copiar IP"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}