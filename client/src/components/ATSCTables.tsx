import React from "react";

interface ATSCTableProps {
  cityName: string;
  services?: {
    serviceStatus: string[];
    shortName: string[];
    majorChannel: string[];
    minorChannel: string[];
    hidden?: string[];
    serviceType?: string[];
    virtualChannel?: string[];
  };
  pids?: {
    programNumber: string[];
    videoProgram: string[];
    audioProgram1: string[];
    audioProgram2: string[];
    audioProgram3: string[];
    pmt: string[];
  };
  showServices?: boolean;
  showPids?: boolean;
}

export const ATSCTables: React.FC<ATSCTableProps> = ({ 
  cityName, 
  services, 
  pids,
  showServices = true,
  showPids = true
}) => {
  // Determinar el número de servicios/canales para renderizar
  const serviceCount = services?.serviceStatus.length || 4;
  
  return (
    <div>
      {showServices && services && (
        <div className="mb-6">
          <div className="bg-black text-white font-bold text-sm p-2">ATSC SERVICES</div>
          <table className="w-full border-collapse border border-gray-700">
            <thead>
              <tr className="bg-gray-800 text-white text-xs">
                <th className="border border-gray-700 p-1 text-center">ATSC SERVICE</th>
                {Array.from({ length: serviceCount }).map((_, i) => (
                  <th key={i} className="border border-gray-700 p-1 text-center">SR-{i+1}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="text-xs">
                <td className="border border-gray-700 p-1 bg-gray-200 text-left">Service Status</td>
                {services.serviceStatus.map((status, i) => (
                  <td key={i} className="border border-gray-700 p-1 bg-white text-center">{status}</td>
                ))}
              </tr>
              <tr className="text-xs">
                <td className="border border-gray-700 p-1 bg-gray-200 text-left">Short Channel Name</td>
                {services.shortName.map((name, i) => (
                  <td key={i} className="border border-gray-700 p-1 bg-white text-center">{name}</td>
                ))}
              </tr>
              <tr className="text-xs">
                <td className="border border-gray-700 p-1 bg-gray-200 text-left">Major Channel Number</td>
                {services.majorChannel.map((num, i) => (
                  <td key={i} className="border border-gray-700 p-1 bg-white text-center">{num}</td>
                ))}
              </tr>
              <tr className="text-xs">
                <td className="border border-gray-700 p-1 bg-gray-200 text-left">Minor Channel Number</td>
                {services.minorChannel.map((num, i) => (
                  <td key={i} className="border border-gray-700 p-1 bg-white text-center">{num}</td>
                ))}
              </tr>
              {services.hidden && (
                <tr className="text-xs">
                  <td className="border border-gray-700 p-1 bg-gray-200 text-left">Hidden</td>
                  {services.hidden.map((hidden, i) => (
                    <td key={i} className="border border-gray-700 p-1 bg-white text-center">{hidden}</td>
                  ))}
                </tr>
              )}
              {services.serviceType && (
                <tr className="text-xs">
                  <td className="border border-gray-700 p-1 bg-gray-200 text-left">Service Type</td>
                  {services.serviceType.map((type, i) => (
                    <td key={i} className="border border-gray-700 p-1 bg-white text-center">{type}</td>
                  ))}
                </tr>
              )}
              {services.virtualChannel && (
                <tr className="text-xs">
                  <td className="border border-gray-700 p-1 bg-gray-200 text-left">Virtual Channel</td>
                  {services.virtualChannel.map((vc, i) => (
                    <td key={i} className="border border-gray-700 p-1 bg-white text-center">{vc}</td>
                  ))}
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {showPids && pids && (
        <div className="mb-6">
          <div className="bg-black text-white font-bold text-sm p-2">ATSC PIDS</div>
          <table className="w-full border-collapse border border-gray-700">
            <thead>
              <tr className="bg-gray-800 text-white text-xs">
                <th className="border border-gray-700 p-1 text-center">PID Type</th>
                {Array.from({ length: serviceCount }).map((_, i) => (
                  <th key={i} className="border border-gray-700 p-1 text-center">Service {i+1}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pids.programNumber && (
                <tr className="text-xs">
                  <td className="border border-gray-700 p-1 bg-gray-200 text-left">Program Number</td>
                  {pids.programNumber.map((num, i) => (
                    <td key={i} className="border border-gray-700 p-1 bg-white text-center">{num}</td>
                  ))}
                </tr>
              )}
              <tr className="text-xs">
                <td className="border border-gray-700 p-1 bg-gray-200 text-left">Video Program</td>
                {pids.videoProgram.map((pid, i) => (
                  <td key={i} className="border border-gray-700 p-1 bg-white text-center">{pid}</td>
                ))}
              </tr>
              <tr className="text-xs">
                <td className="border border-gray-700 p-1 bg-gray-200 text-left">Audio Program 1</td>
                {pids.audioProgram1.map((pid, i) => (
                  <td key={i} className="border border-gray-700 p-1 bg-white text-center">{pid}</td>
                ))}
              </tr>
              <tr className="text-xs">
                <td className="border border-gray-700 p-1 bg-gray-200 text-left">Audio Program 2</td>
                {pids.audioProgram2.map((pid, i) => (
                  <td key={i} className="border border-gray-700 p-1 bg-white text-center">{pid}</td>
                ))}
              </tr>
              <tr className="text-xs">
                <td className="border border-gray-700 p-1 bg-gray-200 text-left">Audio Program 3</td>
                {pids.audioProgram3.map((pid, i) => (
                  <td key={i} className="border border-gray-700 p-1 bg-white text-center">{pid}</td>
                ))}
              </tr>
              <tr className="text-xs">
                <td className="border border-gray-700 p-1 bg-gray-200 text-left">PMT</td>
                {pids.pmt.map((pid, i) => (
                  <td key={i} className="border border-gray-700 p-1 bg-white text-center">{pid}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// Datos preconfigurados para ciudades específicas
export const getLeonTableData = () => {
  return {
    services: {
      serviceStatus: ["Active", "Active", "Active", "Active"],
      shortName: ["XHLGG1", "XHLGG2", "XHLGG3", "XHLGG4"],
      majorChannel: ["6", "6", "6", "6"],
      minorChannel: ["1", "2", "3", "4"]
    },
    pids: {
      programNumber: ["3", "4", "5", "6"],
      videoProgram: ["31", "41", "1E1", "75"],
      audioProgram1: ["34", "44", "1E2", "78"],
      audioProgram2: ["-", "-", "-", "-"],
      audioProgram3: ["-", "-", "-", "-"],
      pmt: ["30", "40", "1E0", "80"]
    }
  };
};

export const getJuarezTableData = () => {
  return {
    services: {
      serviceStatus: ["Active", "Active", "Active", "Active"],
      shortName: ["XHJUB1", "XHJUB2", "XHJUB3", "XHJUB4"],
      majorChannel: ["5", "5", "5", "5"],
      minorChannel: ["1", "2", "3", "4"]
    },
    pids: {
      programNumber: ["1", "2", "3", "4"],
      videoProgram: ["101", "201", "301", "401"],
      audioProgram1: ["102", "202", "302", "402"],
      audioProgram2: ["-", "-", "-", "-"],
      audioProgram3: ["-", "-", "-", "-"],
      pmt: ["100", "200", "300", "400"]
    }
  };
};

export const getTorreonTableData = () => {
  return {
    services: {
      serviceStatus: ["Active", "Active", "Active", "Active"],
      shortName: ["XHTOB1", "XHTOB2", "XHTOB3", "XHTOB4"],
      majorChannel: ["4", "4", "4", "4"],
      minorChannel: ["1", "2", "3", "4"]
    },
    pids: {
      programNumber: ["1", "2", "3", "4"],
      videoProgram: ["111", "211", "311", "411"],
      audioProgram1: ["112", "212", "312", "412"],
      audioProgram2: ["-", "-", "-", "-"],
      audioProgram3: ["-", "-", "-", "-"],
      pmt: ["110", "210", "310", "410"]
    }
  };
};

// Puedes agregar más datos preconfigurados para otras ciudades según sea necesario
export const getNuevoLaredoTableData = () => {
  return {
    services: {
      serviceStatus: ["Active", "Active", "Active", "Active"],
      shortName: ["XHNLT1", "XHNLT2", "XHNLT3", "XHNLT4"],
      majorChannel: ["10", "10", "10", "10"],
      minorChannel: ["1", "2", "3", "4"]
    },
    pids: {
      programNumber: ["1", "2", "3", "4"],
      videoProgram: ["501", "601", "701", "801"],
      audioProgram1: ["502", "602", "702", "802"],
      audioProgram2: ["-", "-", "-", "-"],
      audioProgram3: ["-", "-", "-", "-"],
      pmt: ["500", "600", "700", "800"]
    }
  };
};

export const getTampicoTableData = () => {
  return {
    services: {
      serviceStatus: ["Active", "Active", "Active", "Active"],
      shortName: ["XHTPT1", "XHTPT2", "XHTPT3", "XHTPT4"],
      majorChannel: ["8", "8", "8", "8"],
      minorChannel: ["1", "2", "3", "4"]
    },
    pids: {
      programNumber: ["1", "2", "3", "4"],
      videoProgram: ["521", "621", "721", "821"],
      audioProgram1: ["522", "622", "722", "822"],
      audioProgram2: ["-", "-", "-", "-"],
      audioProgram3: ["-", "-", "-", "-"],
      pmt: ["520", "620", "720", "820"]
    }
  };
};

export const getCiudadVictoriaTableData = () => {
  return {
    services: {
      serviceStatus: ["Active", "Active", "Active", "Active"],
      shortName: ["XHCVT1", "XHCVT2", "XHCVT3", "XHCVT4"],
      majorChannel: ["9", "9", "9", "9"],
      minorChannel: ["1", "2", "3", "4"]
    },
    pids: {
      programNumber: ["1", "2", "3", "4"],
      videoProgram: ["551", "651", "751", "851"],
      audioProgram1: ["552", "652", "752", "852"],
      audioProgram2: ["-", "-", "-", "-"],
      audioProgram3: ["-", "-", "-", "-"],
      pmt: ["550", "650", "750", "850"]
    }
  };
};

export const getMatamorosTableData = () => {
  return {
    services: {
      serviceStatus: ["Active", "Active", "Active", "Active"],
      shortName: ["XHMTT1", "XHMTT2", "XHMTT3", "XHMTT4"],
      majorChannel: ["12", "12", "12", "12"],
      minorChannel: ["1", "2", "3", "4"]
    },
    pids: {
      programNumber: ["1", "2", "3", "4"],
      videoProgram: ["0x31", "0x41", "0x51", "0x61"],
      audioProgram1: ["0x32", "0x42", "0x52", "0x62"],
      audioProgram2: ["-", "-", "-", "-"],
      audioProgram3: ["-", "-", "-", "-"],
      pmt: ["0x30", "0x40", "0x50", "0x60"]
    }
  };
};

export const getMonterreyTableData = () => {
  return {
    services: {
      serviceStatus: ["Active", "Active", "Active", "Active"],
      shortName: ["XHMTT1", "XHMTT2", "XHMTT3", "XHMTT4"],
      majorChannel: ["7", "7", "7", "7"],
      minorChannel: ["1", "2", "3", "4"]
    },
    pids: {
      programNumber: ["1", "2", "3", "4"],
      videoProgram: ["131", "231", "331", "431"],
      audioProgram1: ["132", "232", "332", "432"],
      audioProgram2: ["-", "-", "-", "-"],
      audioProgram3: ["-", "-", "-", "-"],
      pmt: ["130", "230", "330", "430"]
    }
  };
};

export const getSaltilloTableData = () => {
  return {
    services: {
      serviceStatus: ["Active", "Active", "Active", "Active"],
      shortName: ["XHSLT1", "XHSLT2", "XHSLT3", "XHSLT4"],
      majorChannel: ["11", "11", "11", "11"],
      minorChannel: ["1", "2", "3", "4"]
    },
    pids: {
      programNumber: ["1", "2", "3", "4"],
      videoProgram: ["141", "241", "341", "441"],
      audioProgram1: ["142", "242", "342", "442"],
      audioProgram2: ["-", "-", "-", "-"],
      audioProgram3: ["-", "-", "-", "-"],
      pmt: ["140", "240", "340", "440"]
    }
  };
};