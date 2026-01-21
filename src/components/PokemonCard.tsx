import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SvgUri } from 'react-native-svg';
import { useState, useEffect } from 'react';

import { useTheme } from '../theme/ThemeProvider';
import type { PokemonSummary } from '../types/pokemon';
import { Chip } from './Chip';

export function PokemonCard({
  pokemon,
  onPress,
  compact,
}: {
  pokemon: PokemonSummary;
  onPress?: () => void;
  compact?: boolean;
}) {
  const { colors } = useTheme();
  const [svgError, setSvgError] = useState(false);

  useEffect(() => {
    setSvgError(false);
  }, [pokemon.id]);

  useEffect(() => {
    if (!pokemon.dreamWorldSvgUrl) return;

    const originalError = console.error;
    const errorFilter = (message: any, ...args: any[]) => {
      // Suppress 404 errors for Dream World SVGs
      const messageStr = typeof message === 'string' ? message : message?.message || String(message);
      const argsStr = args.map((a) => (typeof a === 'string' ? a : String(a))).join(' ');
      const fullMessage = `${messageStr} ${argsStr}`.toLowerCase();

      if (
        fullMessage.includes('dream-world') ||
        fullMessage.includes('fetching') ||
        fullMessage.includes('404') ||
        fullMessage.includes('failed with status')
      ) {
        return; 
      }
      originalError(message, ...args);
    };

    console.error = errorFilter as typeof console.error;

    return () => {
      console.error = originalError;
    };
  }, [pokemon.dreamWorldSvgUrl]);

  const Body = (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          padding: compact ? 12 : 16,
        },
      ]}
    >
      <View style={[styles.hero, { backgroundColor: colors.card2, borderColor: colors.border }]}>
        {pokemon.dreamWorldSvgUrl && !svgError ? (
          <SvgUri
            width="100%"
            height="100%"
            uri={pokemon.dreamWorldSvgUrl}
            fallback={
              <Image
                source={{ uri: pokemon.officialArtworkPngUrl }}
                style={styles.fallbackImg}
                resizeMode="contain"
                onError={() => setSvgError(true)}
              />
            }
          />
        ) : (
          <Image
            source={{ uri: pokemon.officialArtworkPngUrl }}
            style={styles.fallbackImg}
            resizeMode="contain"
          />
        )}
      </View>

      <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
        {pokemon.name}
      </Text>

      {!compact && (
        <>
          <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>Types</Text>
          <View style={styles.rowWrap}>
            {pokemon.types.map((t, idx) => (
              <Chip key={`type-${idx}-${t}`} text={t} />
            ))}
          </View>

          <Text style={[styles.sectionLabel, { color: colors.textMuted, marginTop: 10 }]}>
            Abilities
          </Text>
          <View style={styles.rowWrap}>
            {pokemon.abilities.map((a, idx) => (
              <Chip key={`ability-${idx}-${a}`} text={a} />
            ))}
          </View>
        </>
      )}
    </View>
  );

  if (!onPress) return Body;

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{ opacity: pressed ? 0.92 : 1 }]}>
      {Body}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 22,
    gap: 10,
  },
  hero: {
    borderWidth: 1,
    borderRadius: 18,
    height: 240,
    overflow: 'hidden',
  },
  fallbackImg: {
    width: '100%',
    height: '100%',
  },
  name: {
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 0.3,
    textAlign: 'center',
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  rowWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});

