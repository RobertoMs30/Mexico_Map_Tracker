import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface ConnectDialogProps {
  isOpen: boolean;
  onClose: () => void;
  cityId?: number;
  cityName?: string;
  ipAddress?: string;
  stateName?: string;
}

export default function ConnectDialog({ 
  isOpen, 
  onClose, 
  cityId = 8, 
  cityName = "Tampico", 
  ipAddress = "172.16.56.5",
  stateName = "Tamaulipas"
}: ConnectDialogProps) {
  const [isConnecting, setIsConnecting] = useState(false);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const connectMutation = useMutation({
    mutationFn: async () => {
      return apiRequest<{ ipAddress: string, message: string, success: boolean }>('/api/connect/tampico', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });
    },
    onSuccess: (data) => {
      toast({
        title: "Conexión exitosa",
        description: `Se ha conectado a ${data.ipAddress} en ${cityName}.`,
        variant: "default",
      });
      onClose();
    },
    onError: (error) => {
      console.error("Error connecting:", error);
      toast({
        title: "Error de conexión",
        description: `No se pudo conectar al dispositivo en ${cityName}. Intente de nuevo más tarde.`,
        variant: "destructive",
      });
    },
    onSettled: () => {
      setIsConnecting(false);
    }
  });

  const handleConnect = () => {
    setIsConnecting(true);
    connectMutation.mutate();
  };
  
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
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>Información de Conexión para {cityName}</DialogTitle>
          <DialogDescription>
            La siguiente dirección IP corresponde al enrutador principal de {cityName}.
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
          
          <p className="text-sm mt-2">Ciudad: {cityName}, {stateName}</p>
        </div>
        
        {/* Tablas de ATSC PIDs para la ciudad */}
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
                <td className="border border-gray-700 p-1 bg-white text-center">XHNLT1</td>
                <td className="border border-gray-700 p-1 bg-white text-center">XHNLT2</td>
                <td className="border border-gray-700 p-1 bg-white text-center">XHNLT3</td>
                <td className="border border-gray-700 p-1 bg-white text-center">XHNLT4</td>
              </tr>
              <tr className="text-xs">
                <td className="border border-gray-700 p-1 bg-gray-200 text-left">Major Channel Number</td>
                <td className="border border-gray-700 p-1 bg-white text-center">10</td>
                <td className="border border-gray-700 p-1 bg-white text-center">10</td>
                <td className="border border-gray-700 p-1 bg-white text-center">10</td>
                <td className="border border-gray-700 p-1 bg-white text-center">10</td>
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
                <td className="border border-gray-700 p-1 bg-white text-center">1</td>
                <td className="border border-gray-700 p-1 bg-white text-center">2</td>
                <td className="border border-gray-700 p-1 bg-white text-center">3</td>
                <td className="border border-gray-700 p-1 bg-white text-center">4</td>
              </tr>
              <tr className="text-xs">
                <td className="border border-gray-700 p-1 bg-gray-200 text-left">Video Program</td>
                <td className="border border-gray-700 p-1 bg-white text-center">501</td>
                <td className="border border-gray-700 p-1 bg-white text-center">601</td>
                <td className="border border-gray-700 p-1 bg-white text-center">701</td>
                <td className="border border-gray-700 p-1 bg-white text-center">801</td>
              </tr>
              <tr className="text-xs">
                <td className="border border-gray-700 p-1 bg-gray-200 text-left">Audio Program 1</td>
                <td className="border border-gray-700 p-1 bg-white text-center">502</td>
                <td className="border border-gray-700 p-1 bg-white text-center">602</td>
                <td className="border border-gray-700 p-1 bg-white text-center">702</td>
                <td className="border border-gray-700 p-1 bg-white text-center">802</td>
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
                <td className="border border-gray-700 p-1 bg-white text-center">500</td>
                <td className="border border-gray-700 p-1 bg-white text-center">600</td>
                <td className="border border-gray-700 p-1 bg-white text-center">700</td>
                <td className="border border-gray-700 p-1 bg-white text-center">800</td>
              </tr>
            </tbody>
          </table>
        </div>

        <DialogFooter className="sm:justify-between mt-6">
          <Button variant="outline" onClick={onClose} disabled={isConnecting}>
            Cerrar
          </Button>
          <Button 
            onClick={cityName === "Tampico" ? handleConnect : () => copyToClipboard(ipAddress)} 
            disabled={isConnecting}
            className="bg-primary text-white"
          >
            {isConnecting ? (
              <>
                <span className="material-icons animate-spin mr-2 text-sm">refresh</span>
                Conectando...
              </>
            ) : cityName === "Tampico" ? "Conectar" : "Copiar IP"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}