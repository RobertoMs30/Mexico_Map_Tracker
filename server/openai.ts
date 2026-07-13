import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Datos EXACTOS de PIDs extraídos directamente de las páginas de cada ciudad
const exactPIDData = {
  torreon: {
    services: {
      serviceStatus: ["Active", "Active", "Active", "Active"],
      shortName: ["XHOAH-1", "XHOAH-2", "XHOAH-4", "XHOAH-3"],
      majorChannel: ["6", "6", "6", "12"],
      minorChannel: ["1", "2", "3", "4"],
      serviceType: ["DTV", "DTV", "DTV", "DTV"],
      virtualChannel: ["6.1", "6.2", "6.3", "12.4"],
      longChannelName: ["CANAL 6", "MILENIO", "POPCORN", "TELERITMO"]
    },
    pids: {
      programNumber: ["1", "2", "3", "4"],
      videoProgram: ["31", "41", "51", "61"],
      audioProgram1: ["34", "44", "54", "64"],
      audioProgram2: ["-", "-", "-", "-"],
      audioProgram3: ["-", "-", "-", "-"],
      pmt: ["30", "40", "50", "60"]
    }
  },
  leon: {
    services: {
      serviceStatus: ["Active", "Active", "Active", "Active"],
      shortName: ["XHLGG1", "XHLGG2", "XHLGG3", "XHLGG4"],
      majorChannel: ["6", "6", "6", "6"],
      minorChannel: ["1", "2", "3", "4"],
      serviceType: ["DTV", "DTV", "DTV", "DTV"],
      virtualChannel: ["6.1", "6.2", "6.3", "6.4"]
    },
    pids: {
      programNumber: ["3", "4", "5", "6"],
      videoProgram: ["31", "41", "1E1", "75"],
      audioProgram1: ["34", "44", "1E2", "78"],
      audioProgram2: ["-", "-", "-", "-"],
      audioProgram3: ["-", "-", "-", "-"],
      pmt: ["30", "40", "1E0", "80"]
    }
  },
  juarez: {
    services: {
      serviceStatus: ["Active", "Active", "Active", "Active"],
      shortName: ["XHJUB-1", "XHJUB-2", "XHJUB-3", "XHJUB-4"],
      majorChannel: ["7", "7", "7", "7"],
      minorChannel: ["1", "2", "3", "4"],
      serviceType: ["DTV", "DTV", "DTV", "DTV"],
      virtualChannel: ["7.1", "7.2", "7.3", "7.4"]
    },
    pids: {
      programNumber: ["1", "2", "3", "4"],
      videoProgram: ["31", "1E1", "41", "75"],
      audioProgram1: ["34", "1E2", "44", "78"],
      audioProgram2: ["-", "-", "-", "-"],
      audioProgram3: ["-", "-", "-", "-"],
      pmt: ["30", "1E0", "40", "80"]
    }
  },
  matamoros: {
    services: {
      serviceStatus: ["Active", "Active", "Active", "Active"],
      shortName: ["SR-1", "SR-2", "SR-3", "SR-4"],
      majorChannel: ["6", "6", "6", "6"],
      minorChannel: ["1", "2", "3", "4"],
      serviceType: ["DTV", "DTV", "DTV", "DTV"],
      virtualChannel: ["6.1", "6.2", "6.3", "6.4"]
    },
    pids: {
      programNumber: ["1", "2", "3", "4"],
      videoProgram: ["49", "65", "81", "97"],
      audioProgram1: ["52", "68", "84", "100"],
      audioProgram2: ["-", "-", "-", "-"],
      audioProgram3: ["-", "-", "-", "-"],
      pmt: ["48", "64", "80", "96"],
      pcr: ["49", "65", "81", "97"]
    }
  },
  reynosa: {
    services: {
      serviceStatus: ["Active", "Active", "Active", "Active"],
      shortName: ["SR-1", "SR-2", "SR-3", "SR-4"],
      majorChannel: ["6", "6", "6", "6"],
      minorChannel: ["1", "2", "3", "4"],
      serviceType: ["DTV", "DTV", "DTV", "DTV"],
      virtualChannel: ["6.1", "6.2", "6.3", "6.4"]
    },
    pids: {
      programNumber: ["1", "2", "3", "4"],
      videoProgram: ["49", "65", "81", "97"],
      audioProgram1: ["52", "68", "84", "100"],
      audioProgram2: ["-", "-", "-", "-"],
      audioProgram3: ["-", "-", "-", "-"],
      pmt: ["48", "64", "80", "96"],
      pcr: ["49", "65", "81", "97"]
    }
  },
  ciudadvictoria: {
    services: {
      serviceStatus: ["Active", "Active", "Active", "Active"],
      shortName: ["XHVTU 1", "XHVTU 2", "XHVTU 3", "XHVTU 4"],
      majorChannel: ["6", "6", "6", "6"],
      minorChannel: ["1", "2", "3", "4"],
      serviceType: ["DTV", "DTV", "DTV", "DTV"],
      virtualChannel: ["6.1", "6.2", "6.3", "6.4"],
      longChannelName: ["CANAL 6", "MILENIO", "CGTN", "Popcorn"]
    },
    pids: {
      programNumber: ["1", "2", "3", "4"],
      videoProgram: ["0031", "0041", "0051", "0061"],
      audioProgram1: ["0034", "0044", "0054", "0064"],
      audioProgram2: ["-", "-", "-", "-"],
      audioProgram3: ["-", "-", "-", "-"],
      pmt: ["0030", "0040", "0050", "0060"]
    }
  },
  nuevolaredo: {
    services: {
      serviceStatus: ["Active", "Active", "Active", "Active"],
      shortName: ["XHNAT-1", "XHNAT-2", "XHNAT-3", "XHNAT-4"],
      majorChannel: ["6", "6", "6", "6"],
      minorChannel: ["1", "2", "3", "4"],
      serviceType: ["DTV", "DTV", "DTV", "DTV"],
      virtualChannel: ["6.1", "6.2", "6.3", "6.4"],
      longChannelName: ["Canal 6", "Milenio", "6.3 TDT", "Popcorn Central"]
    },
    pids: {
      programNumber: ["1", "2", "3", "4"],
      videoProgram: ["0031", "0041", "0051", "0061"],
      audioProgram1: ["0034", "0044", "0054", "0064"],
      audioProgram2: ["-", "-", "-", "-"],
      audioProgram3: ["-", "-", "-", "-"],
      pmt: ["0030", "0040", "0050", "0060"]
    }
  },
  saltillo: {
    services: {
      serviceStatus: ["Active", "Active", "Active", "Active"],
      shortName: ["XHAW-1", "XHAW-2", "XHAW-3", "XHAW-4"],
      majorChannel: ["6", "6", "6", "6"],
      minorChannel: ["1", "2", "3", "4"],
      serviceType: ["DTV", "DTV", "DTV", "DTV"],
      virtualChannel: ["6.1", "6.2", "6.3", "6.4"]
    },
    pids: {
      programNumber: ["1", "2", "3", "4"],
      videoProgram: ["80", "100", "80", "120"],
      audioProgram1: ["83", "103", "83", "123"],
      audioProgram2: ["-", "-", "-", "-"],
      audioProgram3: ["-", "-", "-", "-"],
      pmt: ["81", "101", "81", "121"],
      pcr: ["80", "100", "80", "120"]
    }
  }
};

export async function queryATSCData(question: string): Promise<string> {
  try {
    const systemPrompt = `Eres un asistente técnico especializado en sistemas ATSC (Advanced Television Systems Committee) para el monitoreo de dispositivos MUX en México.

IMPORTANTE: SOLO debes usar los datos EXACTOS proporcionados a continuación. NO generes PIDs artificiales.

Datos EXACTOS de PIDs por ciudad:
${JSON.stringify(exactPIDData, null, 2)}

Cuando respondes sobre PIDs:
- USA SOLO los valores exactos de la base de datos proporcionada
- Si no tienes datos exactos para una ciudad, di claramente que no tienes esa información
- NO inventes ni generes PIDs nuevos
- Siempre especifica la ciudad cuando muestres PIDs
- Los PIDs pueden estar en formato decimal (31, 41) o hexadecimal (1E1, 0031)

Responde en español, sé preciso y técnico pero comprensible.`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: question }
      ],
      temperature: 0.1, // Baja temperatura para respuestas más precisas
      max_tokens: 1000
    });

    return response.choices[0]?.message?.content || "No pude procesar tu consulta.";
  } catch (error) {
    console.error("Error en OpenAI query:", error);
    return "Lo siento, hubo un error al procesar tu consulta. Los datos exactos están disponibles en las páginas individuales de cada ciudad.";
  }
}