import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLocation } from "wouter";

export default function DurangoMuxPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            MUX Configuration - Durango
          </h1>
          <Button onClick={() => setLocation("/")} variant="outline">
            <span className="material-icons mr-2">arrow_back</span>
            Regresar al Mapa
          </Button>
        </div>

        {/* Connection Information */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-3 text-green-700">MUX Wellav</h2>
          <div className="flex items-center gap-4">
            <span className="font-mono text-lg bg-gray-100 px-3 py-2 rounded">
              IP: 192.168.214.132
            </span>
            <Button
              onClick={() => window.open("http://192.168.214.132", "_blank")}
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
                  24.0207,-104.6834
                </span>
                <Button
                  onClick={() => window.open("https://maps.google.com/?q=24.0207,-104.6834", "_blank")}
                  className="bg-green-600 hover:bg-green-700"
                  size="sm"
                >
                  <span className="material-icons mr-2 text-sm">link</span>
                  Abrir en Google Maps
                </Button>
              </div>
              <p className="text-sm text-gray-600">Multimedios Television - Durango, Durango</p>
            </div>
            <div className="rounded-lg overflow-hidden border">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3644.294516172289!2d-104.6833814517968!3d24.0206773201715!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x869bc98ec4b78a69%3A0x441e997e9e3eb840!2sMultimedios%20Television!5e0!3m2!1ses-419!2smx!4v1755283569436!5m2!1ses-419!2smx"
                width="100%"
                height="250"
                style={{border: 0}}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Durango"
              />
            </div>
          </div>
        </div>

        {/* Service Configuration Forms Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* XHMTDU1 Service Configuration (Service ID 1) */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-green-700 border-b pb-2">
              XHMTDU1 Service Configuration (Decimales)
            </h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="service-id-1">Service ID</Label>
                <Input
                  id="service-id-1"
                  value="1"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="service-name-1">Service Name</Label>
                <Input
                  id="service-name-1"
                  value="XHMTDU1"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="service-provider-1">Service Provider</Label>
                <Input
                  id="service-provider-1"
                  value="Canal 6"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="service-type-1">Service Type</Label>
                <Input
                  id="service-type-1"
                  value="1"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="pcr-pid-1">PCR PID</Label>
                <Input
                  id="pcr-pid-1"
                  value="49"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="pmt-pid-1">PMT PID</Label>
                <Input
                  id="pmt-pid-1"
                  value="48"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="video-mpeg2-1">Video(MPEG2)</Label>
                <Input
                  id="video-mpeg2-1"
                  value="49"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="audio-ac3-1">Audio(AC3)</Label>
                <Input
                  id="audio-ac3-1"
                  value="52"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="channel-major-1">Channel Number(Major)</Label>
                  <Input
                    id="channel-major-1"
                    value="6"
                    readOnly
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="channel-minor-1">Minor</Label>
                  <Input
                    id="channel-minor-1"
                    value="1"
                    readOnly
                    className="bg-gray-50"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* XHMTDU2 Service Configuration (Service ID 2) */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-green-700 border-b pb-2">
              XHMTDU2 Service Configuration (Decimales)
            </h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="service-id-2">Service ID</Label>
                <Input
                  id="service-id-2"
                  value="2"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="service-name-2">Service Name</Label>
                <Input
                  id="service-name-2"
                  value="XHMTDU2"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="service-provider-2">Service Provider</Label>
                <Input
                  id="service-provider-2"
                  value="MILENIO"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="service-type-2">Service Type</Label>
                <Input
                  id="service-type-2"
                  value="1"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="pcr-pid-2">PCR PID</Label>
                <Input
                  id="pcr-pid-2"
                  value="481"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="pmt-pid-2">PMT PID</Label>
                <Input
                  id="pmt-pid-2"
                  value="480"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="video-mpeg2-2">Video(MPEG2)</Label>
                <Input
                  id="video-mpeg2-2"
                  value="481"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="audio-ac3-2">Audio(AC3)</Label>
                <Input
                  id="audio-ac3-2"
                  value="482"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="channel-major-2">Channel Number(Major)</Label>
                  <Input
                    id="channel-major-2"
                    value="6"
                    readOnly
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="channel-minor-2">Minor</Label>
                  <Input
                    id="channel-minor-2"
                    value="2"
                    readOnly
                    className="bg-gray-50"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* XHMTDU3 Service Configuration (Service ID 3) */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-green-700 border-b pb-2">
              XHMTDU3 Service Configuration (Decimales)
            </h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="service-id-3">Service ID</Label>
                <Input
                  id="service-id-3"
                  value="3"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="service-name-3">Service Name</Label>
                <Input
                  id="service-name-3"
                  value="XHMTDU3"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="service-provider-3">Service Provider</Label>
                <Input
                  id="service-provider-3"
                  value="TELERITMO"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="service-type-3">Service Type</Label>
                <Input
                  id="service-type-3"
                  value="1"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="pcr-pid-3">PCR PID</Label>
                <Input
                  id="pcr-pid-3"
                  value="65"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="pmt-pid-3">PMT PID</Label>
                <Input
                  id="pmt-pid-3"
                  value="64"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="video-mpeg2-3">Video(MPEG2)</Label>
                <Input
                  id="video-mpeg2-3"
                  value="65"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="audio-ac3-3">Audio(AC3)</Label>
                <Input
                  id="audio-ac3-3"
                  value="68"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="channel-major-3">Channel Number(Major)</Label>
                  <Input
                    id="channel-major-3"
                    value="6"
                    readOnly
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="channel-minor-3">Minor</Label>
                  <Input
                    id="channel-minor-3"
                    value="3"
                    readOnly
                    className="bg-gray-50"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* XHMTDU4 Service Configuration (Service ID 4) */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-green-700 border-b pb-2">
              XHMTDU4 Service Configuration (Decimales)
            </h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="service-id-4">Service ID</Label>
                <Input
                  id="service-id-4"
                  value="4"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="service-name-4">Service Name</Label>
                <Input
                  id="service-name-4"
                  value="XHMTDU4"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="service-provider-4">Service Provider</Label>
                <Input
                  id="service-provider-4"
                  value="6.4 TDT"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="service-type-4">Service Type</Label>
                <Input
                  id="service-type-4"
                  value="1"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="pcr-pid-4">PCR PID</Label>
                <Input
                  id="pcr-pid-4"
                  value="81"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="pmt-pid-4">PMT PID</Label>
                <Input
                  id="pmt-pid-4"
                  value="80"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="video-mpeg2-4">Video(MPEG2)</Label>
                <Input
                  id="video-mpeg2-4"
                  value="81"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="audio-ac3-4">Audio(AC3)</Label>
                <Input
                  id="audio-ac3-4"
                  value="84"
                  readOnly
                  className="bg-gray-50"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="channel-major-4">Channel Number(Major)</Label>
                  <Input
                    id="channel-major-4"
                    value="6"
                    readOnly
                    className="bg-gray-50"
                  />
                </div>
                <div>
                  <Label htmlFor="channel-minor-4">Minor</Label>
                  <Input
                    id="channel-minor-4"
                    value="4"
                    readOnly
                    className="bg-gray-50"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}