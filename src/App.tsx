import { useState } from "react";
import {
  Search,
  Wind,
  Droplets,
  MapPin,
  Loader2,
  CloudSun,
} from "lucide-react";
import { getWeather, type WeatherData } from "./services/weatherService";

export function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!city) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const data = await getWeather(city);
      setWeather(data);
    } catch {
      setError("Cidade não encontrada. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl shadow-2xl w-full max-w-md">
        {/* Cabeçalho */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 bg-white/20 rounded-full mb-4 shadow-inner">
            <CloudSun size={40} className="text-yellow-300" />
          </div>
          <h1 className="text-3xl font-bold drop-shadow-md">Weather App</h1>
        </div>

        {/* Busca */}
        <form onSubmit={handleSearch} className="relative mb-6">
          <input
            type="text"
            placeholder="Digite o nome da cidade..."
            className="w-full px-5 py-4 rounded-xl bg-white/20 border border-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all shadow-inner"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-2 top-2 p-2 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-colors disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Search />}
          </button>
        </form>

        {/* Mensagem de Erro */}
        {error && (
          <div className="text-red-200 bg-red-500/20 p-3 rounded-lg text-center mb-4 border border-red-500/30">
            {error}
          </div>
        )}

        {/* Resultado do Clima */}
        {weather && (
          <div className="animate-fade-in">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-2 mb-2 text-white/80">
                <MapPin size={18} />
                <span className="text-lg font-medium tracking-wide">
                  {weather.name}
                </span>
              </div>
              <div className="text-7xl font-bold mb-2 drop-shadow-lg">
                {Math.round(weather.main.temp)}°
              </div>
              <p className="text-xl capitalize text-white/90 font-medium">
                {weather.weather[0].description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 p-4 rounded-2xl flex flex-col items-center justify-center border border-white/5 shadow-sm hover:bg-white/15 transition-colors">
                <Droplets className="mb-2 text-blue-200" />
                <span className="text-sm text-white/60">Umidade</span>
                <span className="text-xl font-bold">
                  {weather.main.humidity}%
                </span>
              </div>
              <div className="bg-white/10 p-4 rounded-2xl flex flex-col items-center justify-center border border-white/5 shadow-sm hover:bg-white/15 transition-colors">
                <Wind className="mb-2 text-gray-200" />
                <span className="text-sm text-white/60">Vento</span>
                <span className="text-xl font-bold">
                  {weather.wind.speed} km/h
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Estado Vazio (Instrução Inicial) */}
        {!weather && !loading && !error && (
          <div className="text-center text-white/50 mt-8 text-sm">
            Digite uma cidade acima para ver a previsão <br /> em tempo real.
          </div>
        )}
      </div>
    </div>
  );
}
