import { useQuery } from '@tanstack/react-query';
import * as Location from 'expo-location';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { fetchExposomeSnapshot, type ExposomeSnapshot } from '@/api/exposome';
import { queryKeys } from '@/core/query/queryKeys';
import { colors, radii, spacing } from '@/core/theme/tokens';
import { Button } from '@/components/ui/Button';
import { Text } from '@/components/ui/Text';

function roundCoord(n: number) {
  return Math.round(n * 100) / 100;
}

function weatherCodeLabel(code: number | null): string {
  if (code == null) return '—';
  const map: Record<number, string> = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Fog',
    48: 'Fog',
    51: 'Light drizzle',
    53: 'Drizzle',
    55: 'Dense drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    71: 'Slight snow',
    73: 'Snow',
    75: 'Heavy snow',
    80: 'Rain showers',
    81: 'Moderate showers',
    82: 'Violent showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with hail',
    99: 'Thunderstorm with hail',
  };
  return map[code] ?? `Weather (code ${code})`;
}

function uvBand(uv: number | null): string {
  if (uv == null) return '—';
  if (uv < 3) return 'Low';
  if (uv < 6) return 'Moderate';
  if (uv < 8) return 'High';
  if (uv < 11) return 'Very high';
  return 'Extreme';
}

function aqiBandUs(aqi: number | null): string {
  if (aqi == null) return '—';
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Moderate';
  if (aqi <= 150) return 'Unhealthy (sensitive)';
  if (aqi <= 200) return 'Unhealthy';
  if (aqi <= 300) return 'Very unhealthy';
  return 'Hazardous';
}

function formatPollen(n: number | null) {
  if (n == null) return null;
  if (Number.isNaN(n)) return null;
  return `${Math.round(n)} grains/m³`;
}

function Metric({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <View style={styles.metric} accessibilityLabel={`${label}: ${value}`}>
      <Text variant="caption" color={colors.textSecondary}>
        {label}
      </Text>
      <Text variant="h2" style={styles.metricValue}>
        {value}
      </Text>
      {sub ? (
        <Text variant="caption" color={colors.textSecondary}>
          {sub}
        </Text>
      ) : null}
    </View>
  );
}

type Coords = { lat: number; lng: number };

/** EP-08 — live environment strip (Open-Meteo; replace with OmniSkin backend when ready). */
export function EnvironmentLiveCard() {
  const [perm, setPerm] = useState<Location.PermissionStatus | null>(null);
  const [coords, setCoords] = useState<Coords | null>(null);
  const [locBusy, setLocBusy] = useState(false);

  const refreshPermission = useCallback(() => {
    void Location.getForegroundPermissionsAsync().then((r) => setPerm(r.status));
  }, []);

  useEffect(() => {
    refreshPermission();
  }, [refreshPermission]);

  const loadCoords = useCallback(async () => {
    setLocBusy(true);
    try {
      const { status } = await Location.getForegroundPermissionsAsync();
      setPerm(status);
      if (status !== Location.PermissionStatus.GRANTED) {
        setCoords(null);
        return;
      }
      try {
        const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      } catch {
        setCoords(null);
      }
    } finally {
      setLocBusy(false);
    }
  }, []);

  useEffect(() => {
    void loadCoords();
  }, [loadCoords]);

  const latKey = coords ? roundCoord(coords.lat) : null;
  const lngKey = coords ? roundCoord(coords.lng) : null;

  const { data, isPending, isError, error, refetch, isFetching } = useQuery({
    queryKey: latKey != null && lngKey != null ? queryKeys.exposome.snapshot(latKey, lngKey) : ['exposome', 'idle'],
    queryFn: () => fetchExposomeSnapshot(latKey!, lngKey!),
    enabled: latKey != null && lngKey != null,
    staleTime: 10 * 60 * 1000,
  });

  const requestAndLoad = async () => {
    setLocBusy(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setPerm(status);
      if (status !== Location.PermissionStatus.GRANTED) {
        setCoords(null);
        return;
      }
      try {
        const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      } catch {
        setCoords(null);
      }
    } finally {
      setLocBusy(false);
    }
  };

  const renderSnapshot = (snap: ExposomeSnapshot) => {
    const grass = formatPollen(snap.grassPollen);
    const birch = formatPollen(snap.birchPollen);
    const pollenLine =
      grass || birch
        ? [grass ? `Grass ${grass}` : null, birch ? `Birch ${birch}` : null].filter(Boolean).join(' · ')
        : 'No pollen data for this hour (common off-season or sparse stations).';

    return (
      <>
        <View style={styles.grid}>
          <Metric
            label="UV index"
            value={snap.uvIndex != null ? snap.uvIndex.toFixed(1) : '—'}
            sub={uvBand(snap.uvIndex)}
          />
          <Metric
            label="US AQI"
            value={snap.usAqi != null ? String(Math.round(snap.usAqi)) : '—'}
            sub={aqiBandUs(snap.usAqi)}
          />
          <Metric
            label="Temp"
            value={snap.tempC != null ? `${snap.tempC.toFixed(0)}°C` : '—'}
            sub={weatherCodeLabel(snap.weatherCode)}
          />
          <Metric
            label="Humidity"
            value={snap.humidityPct != null ? `${Math.round(snap.humidityPct)}%` : '—'}
            sub={snap.timezone ?? undefined}
          />
        </View>

        <Text variant="caption" color={colors.textSecondary} style={styles.pollen}>
          {pollenLine}
        </Text>

        {(snap.weatherError || snap.airError) && (
          <Text variant="caption" color={colors.danger} style={styles.warn}>
            {[snap.weatherError, snap.airError].filter(Boolean).join(' · ')}
          </Text>
        )}

        <Text variant="caption" color={colors.textSecondary} style={styles.source}>
          Open-Meteo (weather, UV, air quality). Replace with OmniSkin EP-08 services when available.
        </Text>
      </>
    );
  };

  return (
    <View style={styles.card}>
      <Text variant="h2">Environment</Text>
      <Text variant="caption" color={colors.textSecondary} style={styles.lead}>
        Place-aware UV, air quality, and conditions for today&apos;s skin context.
      </Text>

      {perm === null ? <ActivityIndicator style={styles.spinner} color={colors.accent} /> : null}

      {perm === Location.PermissionStatus.DENIED && (
        <>
          <Text variant="body" color={colors.textSecondary} style={styles.block}>
            Location is off. Enable it in system Settings to load readings for your area.
          </Text>
          <Button label="Try again" variant="secondary" onPress={() => void loadCoords()} loading={locBusy} />
        </>
      )}

      {perm !== null &&
        perm !== Location.PermissionStatus.DENIED &&
        perm !== Location.PermissionStatus.GRANTED && (
          <>
            <Text variant="body" color={colors.textSecondary} style={styles.block}>
              Allow approximate location to pull UV, AQI, and pollen for your area.
            </Text>
            <Button label="Allow location" onPress={() => void requestAndLoad()} loading={locBusy} />
          </>
        )}

      {perm === Location.PermissionStatus.GRANTED && coords == null && locBusy ? (
        <ActivityIndicator style={styles.spinner} color={colors.accent} />
      ) : null}

      {perm === Location.PermissionStatus.GRANTED && coords == null && !locBusy ? (
        <View style={styles.block}>
          <Text variant="body" color={colors.textSecondary}>
            Could not read GPS right now. Try again or check system location services.
          </Text>
          <Button label="Retry location" variant="secondary" onPress={() => void loadCoords()} />
        </View>
      ) : null}

      {perm === Location.PermissionStatus.GRANTED && coords ? (
        <>
          {isPending || isFetching ? (
            <ActivityIndicator style={styles.spinner} color={colors.accent} />
          ) : isError ? (
            <View style={styles.block}>
              <Text variant="body" color={colors.danger}>
                {error instanceof Error ? error.message : 'Could not load environment data.'}
              </Text>
              <Button label="Retry" variant="secondary" onPress={() => void refetch()} />
            </View>
          ) : data ? (
            renderSnapshot(data)
          ) : null}

          <Button
            label="Refresh readings"
            variant="ghost"
            onPress={() => {
              void loadCoords();
              void refetch();
            }}
            style={styles.refresh}
          />
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: spacing.xl,
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.base,
    borderWidth: 1,
    borderColor: colors.border,
  },
  lead: { marginTop: spacing.sm },
  block: { marginTop: spacing.base },
  grid: {
    marginTop: spacing.base,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  metric: {
    width: '47%',
    minWidth: 140,
    backgroundColor: colors.backgroundAlt,
    borderRadius: radii.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  metricValue: { marginTop: spacing.xs },
  pollen: { marginTop: spacing.base },
  warn: { marginTop: spacing.sm },
  source: { marginTop: spacing.md },
  spinner: { marginTop: spacing.base },
  refresh: { marginTop: spacing.sm },
});
