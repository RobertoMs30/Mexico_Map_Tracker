import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { DeviceStatusEnum, DeviceTypeEnum } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // API routes prefix
  const apiPrefix = "/api";
  
  // Get all cities with device count info
  app.get(`${apiPrefix}/cities`, async (_req: Request, res: Response) => {
    try {
      const cities = await storage.getAllCities();
      return res.json(cities);
    } catch (error) {
      console.error("Error fetching cities:", error);
      return res.status(500).json({ message: "Failed to fetch cities" });
    }
  });
  
  // Get a specific city
  app.get(`${apiPrefix}/cities/:id`, async (req: Request, res: Response) => {
    try {
      const cityId = parseInt(req.params.id);
      if (isNaN(cityId)) {
        return res.status(400).json({ message: "Invalid city ID" });
      }
      
      const city = await storage.getCityById(cityId);
      if (!city) {
        return res.status(404).json({ message: "City not found" });
      }
      
      return res.json(city);
    } catch (error) {
      console.error("Error fetching city:", error);
      return res.status(500).json({ message: "Failed to fetch city" });
    }
  });
  
  // Get all devices
  app.get(`${apiPrefix}/devices`, async (_req: Request, res: Response) => {
    try {
      const devices = await storage.getAllDevices();
      return res.json(devices);
    } catch (error) {
      console.error("Error fetching devices:", error);
      return res.status(500).json({ message: "Failed to fetch devices" });
    }
  });
  
  // Get devices for a specific city
  app.get(`${apiPrefix}/cities/:id/devices`, async (req: Request, res: Response) => {
    try {
      const cityId = parseInt(req.params.id);
      if (isNaN(cityId)) {
        return res.status(400).json({ message: "Invalid city ID" });
      }
      
      const city = await storage.getCityById(cityId);
      if (!city) {
        return res.status(404).json({ message: "City not found" });
      }
      
      const devices = await storage.getDevicesByCity(cityId);
      return res.json(devices);
    } catch (error) {
      console.error("Error fetching city devices:", error);
      return res.status(500).json({ message: "Failed to fetch city devices" });
    }
  });
  
  // Get a specific device
  app.get(`${apiPrefix}/devices/:id`, async (req: Request, res: Response) => {
    try {
      const deviceId = parseInt(req.params.id);
      if (isNaN(deviceId)) {
        return res.status(400).json({ message: "Invalid device ID" });
      }
      
      const device = await storage.getDeviceById(deviceId);
      if (!device) {
        return res.status(404).json({ message: "Device not found" });
      }
      
      return res.json(device);
    } catch (error) {
      console.error("Error fetching device:", error);
      return res.status(500).json({ message: "Failed to fetch device" });
    }
  });
  
  // Update device status
  app.patch(`${apiPrefix}/devices/:id/status`, async (req: Request, res: Response) => {
    try {
      const deviceId = parseInt(req.params.id);
      if (isNaN(deviceId)) {
        return res.status(400).json({ message: "Invalid device ID" });
      }
      
      const { status } = req.body;
      
      // Validate status
      if (!status || !DeviceStatusEnum.safeParse(status).success) {
        return res.status(400).json({ 
          message: "Invalid status. Must be one of: online, warning, offline" 
        });
      }
      
      const updatedDevice = await storage.updateDeviceStatus(deviceId, status);
      if (!updatedDevice) {
        return res.status(404).json({ message: "Device not found" });
      }
      
      return res.json(updatedDevice);
    } catch (error) {
      console.error("Error updating device status:", error);
      return res.status(500).json({ message: "Failed to update device status" });
    }
  });
  
  // Connect to a device IP (specifically for Tampico - 172.16.56.5)
  app.post(`${apiPrefix}/connect/tampico`, async (_req: Request, res: Response) => {
    try {
      // Simulate connecting to the IP 172.16.56.5
      console.log("Connecting to Tampico device at IP: 172.16.56.5");
      
      // For demonstration purposes, we're just returning a success response
      // In a real-world scenario, this would involve actual network communications
      
      return res.json({ 
        success: true, 
        message: "Successfully connected to Tampico device at 172.16.56.5",
        ipAddress: "172.16.56.5",
        cityId: 8, // Tampico's ID
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("Error connecting to Tampico device:", error);
      return res.status(500).json({ message: "Failed to connect to device" });
    }
  });

  // Ruta para consultas sobre datos ATSC exactos
  app.post(`${apiPrefix}/ai/query`, async (req: Request, res: Response) => {
    try {
      const { question } = req.body;
      
      if (!question || typeof question !== 'string') {
        return res.status(400).json({ error: "Pregunta requerida" });
      }

      // PIDs exactos hardcodeados para garantizar precisión
      const exactPIDData = {
        torreon: {
          programNumber: ["1", "2", "3", "4"],
          videoProgram: ["31", "41", "51", "61"],
          audioProgram1: ["34", "44", "54", "64"],
          pmt: ["30", "40", "50", "60"],
          channels: ["CANAL 6", "MILENIO", "POPCORN", "TELERITMO"]
        },
        leon: {
          programNumber: ["3", "4", "5", "6"],
          videoProgram: ["31", "41", "1E1", "75"],
          audioProgram1: ["34", "44", "1E2", "78"],
          pmt: ["30", "40", "1E0", "80"],
          channels: ["XHLGG1", "XHLGG2", "XHLGG3", "XHLGG4"]
        },
        juarez: {
          programNumber: ["1", "2", "3", "4"],
          videoProgram: ["31", "1E1", "41", "75"],
          audioProgram1: ["34", "1E2", "44", "78"],
          pmt: ["30", "1E0", "40", "80"],
          channels: ["XHJUB-1", "XHJUB-2", "XHJUB-3", "XHJUB-4"]
        },
        matamoros: {
          programNumber: ["1", "2", "3", "4"],
          videoProgram: ["49", "65", "81", "97"],
          audioProgram1: ["52", "68", "84", "100"],
          pmt: ["48", "64", "80", "96"],
          channels: ["SR-1", "SR-2", "SR-3", "SR-4"]
        },
        reynosa: {
          programNumber: ["1", "2", "3", "4"],
          videoProgram: ["49", "65", "81", "97"],
          audioProgram1: ["52", "68", "84", "100"],
          pmt: ["48", "64", "80", "96"],
          channels: ["SR-1", "SR-2", "SR-3", "SR-4"]
        },
        ciudadvictoria: {
          programNumber: ["1", "2", "3", "4"],
          videoProgram: ["0031", "0041", "0051", "0061"],
          audioProgram1: ["0034", "0044", "0054", "0064"],
          pmt: ["0030", "0040", "0050", "0060"],
          channels: ["CANAL 6", "MILENIO", "CGTN", "Popcorn"]
        },
        nuevolaredo: {
          programNumber: ["1", "2", "3", "4"],
          videoProgram: ["0031", "0041", "0051", "0061"],
          audioProgram1: ["0034", "0044", "0054", "0064"],
          pmt: ["0030", "0040", "0050", "0060"],
          channels: ["Canal 6", "Milenio", "6.3 TDT", "Popcorn Central"]
        },
        saltillo: {
          programNumber: ["1", "2", "3", "4"],
          videoProgram: ["80", "100", "80", "120"],
          audioProgram1: ["83", "103", "83", "123"],
          pmt: ["81", "101", "81", "121"],
          channels: ["XHAW-1", "XHAW-2", "XHAW-3", "XHAW-4"]
        },
        durango: {
          programNumber: ["1", "2", "3", "4"],
          videoProgram: ["225", "481", "65", "97"],
          audioProgram1: ["226", "482", "66", "98"],
          pmt: ["224", "480", "64", "96"],
          channels: ["XHMTDU1", "XHMTDU2", "XHMTDU3", "XHMTDU4"]
        },
        tampico: {
          programNumber: ["1", "2", "3", "4"],
          videoProgram: ["0031", "0041", "0051", "0061"],
          audioProgram1: ["0034", "0044", "0054", "0064"],
          pmt: ["0030", "0040", "0050", "0060"],
          channels: ["XHTAO 1", "XHTAO 2", "XHTAO 3", "XHTAO 4"]
        },
        guadalajara: {
          programNumber: ["1", "2", "3", "4"],
          videoProgram: ["31", "1E1", "41", "75"],
          audioProgram1: ["34", "1E2", "44", "78"],
          pmt: ["30", "1E0", "40", "80"],
          channels: ["XHGDL-DT", "XHGDL-DT2", "XHGDL-DT3", "XHGDL-DT4"]
        },
        puebla: {
          programNumber: ["1", "2", "3", "4"],
          videoProgram: ["49", "461", "65", "117"],
          audioProgram1: ["52", "482", "68", "120"],
          pmt: ["48", "460", "64", "128"],
          channels: ["SR-1", "SR-2", "SR-3", "SR-4"]
        },
        monterrey: {
          programNumber: ["1", "2", "3", "4"],
          videoProgram: ["61", "51", "41", "31"],
          audioProgram1: ["64", "54", "44", "34"],
          pmt: ["60", "50", "40", "30"],
          channels: ["CANAL 6", "MILENIO X", "6.3 TDT", "POPCORN"]
        },
        ciudadmexico: {
          programNumber: ["1", "2", "3", "4"],
          videoProgram: ["31", "1E1", "41", "75"],
          audioProgram1: ["34", "1E2", "44", "78"],
          pmt: ["30", "1E0", "40", "80"],
          channels: ["XHTDMX1", "XHTDMX2", "XHTDMX3", "XHTDMX4"]
        }
      };

      // Función avanzada de búsqueda que responde con PIDs exactos
      function searchPIDs(query: string): string {
        const q = query.toLowerCase();
        let response = "";

        // Mapeo de nombres de ciudades y alias
        const cityAliases: { [key: string]: string } = {
          'torreon': 'torreon',
          'torreón': 'torreon',
          'leon': 'leon',
          'león': 'leon',
          'juarez': 'juarez',
          'juárez': 'juarez',
          'ciudad juarez': 'juarez',
          'cd juarez': 'juarez',
          'matamoros': 'matamoros',
          'reynosa': 'reynosa',
          'ciudad victoria': 'ciudadvictoria',
          'victoria': 'ciudadvictoria',
          'nuevo laredo': 'nuevolaredo',
          'laredo': 'nuevolaredo',
          'saltillo': 'saltillo',
          'durango': 'durango',
          'tampico': 'tampico',
          'guadalajara': 'guadalajara',
          'gdl': 'guadalajara',
          'puebla': 'puebla',
          'monterrey': 'monterrey',
          'mty': 'monterrey',
          'ciudad de mexico': 'ciudadmexico',
          'cdmx': 'ciudadmexico',
          'mexico': 'ciudadmexico'
        };

        // Detectar ciudad usando aliases
        let targetCity = "";
        for (const [alias, city] of Object.entries(cityAliases)) {
          if (q.includes(alias)) {
            targetCity = city;
            break;
          }
        }

        if (!targetCity) {
          // Si no especifica ciudad, mostrar todas
          if (q.includes("video") || q.includes("pid")) {
            response = "PIDs de Video por ciudad:\n\n";
            for (const [city, data] of Object.entries(exactPIDData)) {
              response += `${city.toUpperCase()}:\n`;
              response += `Video PIDs: ${data.videoProgram.join(", ")}\n\n`;
            }
          } else {
            response = "Especifica una ciudad. Ciudades disponibles:\n";
            response += "torreon, leon, juarez, matamoros, reynosa, ciudadvictoria, nuevolaredo, saltillo, durango, tampico, guadalajara, puebla, monterrey, ciudadmexico";
          }
        } else {
          const cityData = exactPIDData[targetCity as keyof typeof exactPIDData];
          
          if (q.includes("video")) {
            response = `PIDs de Video de ${targetCity.toUpperCase()}:\n`;
            cityData.videoProgram.forEach((pid, i) => {
              response += `Servicio ${i + 1} (${cityData.channels[i]}): ${pid}\n`;
            });
          } else if (q.includes("audio")) {
            response = `PIDs de Audio de ${targetCity.toUpperCase()}:\n`;
            cityData.audioProgram1.forEach((pid, i) => {
              response += `Servicio ${i + 1} (${cityData.channels[i]}): ${pid}\n`;
            });
          } else if (q.includes("pmt")) {
            response = `PIDs PMT de ${targetCity.toUpperCase()}:\n`;
            cityData.pmt.forEach((pid, i) => {
              response += `Servicio ${i + 1} (${cityData.channels[i]}): ${pid}\n`;
            });
          } else {
            response = `Todos los PIDs de ${targetCity.toUpperCase()}:\n\n`;
            response += `Video PIDs: ${cityData.videoProgram.join(", ")}\n`;
            response += `Audio PIDs: ${cityData.audioProgram1.join(", ")}\n`;
            response += `PMT PIDs: ${cityData.pmt.join(", ")}\n`;
            response += `Canales: ${cityData.channels.join(", ")}`;
          }
        }

        return response;
      }

      const response = searchPIDs(question);
      
      res.json({ 
        question,
        response,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("Error en consulta PIDs:", error);
      res.status(500).json({ error: "Error al procesar consulta" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
