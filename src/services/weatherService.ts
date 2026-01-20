import axios from "axios";

const API_KEY = "SUA_CHAVE_AQUI";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export interface WeatherData {
  name: string;
  main: {
    temp: number;
    humidity: number;
  };
  weather: {
    description: string;
    main: string;
  }[];
  wind: {
    speed: number;
  };
}

export const getWeather = async (city: string): Promise<WeatherData> => {
  // MODO DEMONSTRAÇÃO (Sem API Key)
  if (API_KEY === "SUA_CHAVE_AQUI") {
    // Simula um delay de rede para mostrar o loading
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Retorna dados fictícios baseados na cidade digitada
    return {
      name: city.charAt(0).toUpperCase() + city.slice(1),
      main: {
        temp: 24 + Math.random() * 5, // Temperatura aleatória entre 24 e 29
        humidity: 60,
      },
      weather: [
        {
          description: "céu limpo",
          main: "Clear",
        },
      ],
      wind: {
        speed: 5.2,
      },
    };
  }

  // MODO REAL (Com API Key)
  const response = await axios.get(`${BASE_URL}/weather`, {
    params: {
      q: city,
      units: "metric",
      appid: API_KEY,
      lang: "pt_br",
    },
  });

  return response.data;
};
