/**
 * EP-08 — Local exposome snapshot (no OmniSkin backend yet).
 * Uses Open-Meteo public APIs; coordinates are only sent to Open-Meteo when the user has granted location.
 */

export type ExposomeSnapshot = {
  fetchedAt: string;
  timezone: string | null;
  tempC: number | null;
  humidityPct: number | null;
  weatherCode: number | null;
  uvIndex: number | null;
  isDay: boolean | null;
  usAqi: number | null;
  europeanAqi: number | null;
  pm25: number | null;
  grassPollen: number | null;
  birchPollen: number | null;
  weatherError?: string;
  airError?: string;
};

type OpenMeteoCurrent = {
  time?: string;
  temperature_2m?: number;
  relative_humidity_2m?: number;
  weather_code?: number;
  uv_index?: number;
  is_day?: 0 | 1;
  us_aqi?: number;
  european_aqi?: number;
  pm2_5?: number;
  grass_pollen?: number | null;
  birch_pollen?: number | null;
};

function buildForecastUrl(lat: number, lon: number) {
  const u = new URL('https://api.open-meteo.com/v1/forecast');
  u.searchParams.set('latitude', String(lat));
  u.searchParams.set('longitude', String(lon));
  u.searchParams.set('timezone', 'auto');
  u.searchParams.set(
    'current',
    'temperature_2m,relative_humidity_2m,weather_code,uv_index,is_day',
  );
  return u.toString();
}

function buildAirUrl(lat: number, lon: number) {
  const u = new URL('https://air-quality-api.open-meteo.com/v1/air-quality');
  u.searchParams.set('latitude', String(lat));
  u.searchParams.set('longitude', String(lon));
  u.searchParams.set('timezone', 'auto');
  u.searchParams.set('current', 'us_aqi,european_aqi,pm2_5,grass_pollen,birch_pollen');
  return u.toString();
}

function readCurrent(json: unknown): OpenMeteoCurrent | null {
  if (!json || typeof json !== 'object') return null;
  const c = (json as { current?: OpenMeteoCurrent }).current;
  return c && typeof c === 'object' ? c : null;
}

export async function fetchExposomeSnapshot(lat: number, lon: number): Promise<ExposomeSnapshot> {
  const fetchedAt = new Date().toISOString();
  const base: ExposomeSnapshot = {
    fetchedAt,
    timezone: null,
    tempC: null,
    humidityPct: null,
    weatherCode: null,
    uvIndex: null,
    isDay: null,
    usAqi: null,
    europeanAqi: null,
    pm25: null,
    grassPollen: null,
    birchPollen: null,
  };

  try {
    const res = await fetch(buildForecastUrl(lat, lon));
    if (!res.ok) {
      base.weatherError = `Weather HTTP ${res.status}`;
    } else {
      const json: unknown = await res.json();
      const tz = (json as { timezone?: string }).timezone;
      base.timezone = typeof tz === 'string' ? tz : null;
      const cur = readCurrent(json);
      if (cur) {
        base.tempC = typeof cur.temperature_2m === 'number' ? cur.temperature_2m : null;
        base.humidityPct = typeof cur.relative_humidity_2m === 'number' ? cur.relative_humidity_2m : null;
        base.weatherCode = typeof cur.weather_code === 'number' ? cur.weather_code : null;
        base.uvIndex = typeof cur.uv_index === 'number' ? cur.uv_index : null;
        base.isDay = cur.is_day === 0 || cur.is_day === 1 ? Boolean(cur.is_day) : null;
      }
    }
  } catch (e) {
    base.weatherError = e instanceof Error ? e.message : 'Weather request failed';
  }

  try {
    const res = await fetch(buildAirUrl(lat, lon));
    if (!res.ok) {
      base.airError = `Air quality HTTP ${res.status}`;
    } else {
      const json: unknown = await res.json();
      const cur = readCurrent(json);
      if (cur) {
        base.usAqi = typeof cur.us_aqi === 'number' ? cur.us_aqi : null;
        base.europeanAqi = typeof cur.european_aqi === 'number' ? cur.european_aqi : null;
        base.pm25 = typeof cur.pm2_5 === 'number' ? cur.pm2_5 : null;
        base.grassPollen = typeof cur.grass_pollen === 'number' ? cur.grass_pollen : null;
        base.birchPollen = typeof cur.birch_pollen === 'number' ? cur.birch_pollen : null;
      }
    }
  } catch (e) {
    base.airError = e instanceof Error ? e.message : 'Air quality request failed';
  }

  return base;
}
