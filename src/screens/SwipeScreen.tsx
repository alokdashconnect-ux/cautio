import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';

import { fetchPokemon, randomPokemonId } from '../api/pokeapi';
import { PokemonCard } from '../components/PokemonCard';
import { PrimaryButton } from '../components/PrimaryButton';
import { useAppStore } from '../store/AppStore';
import { useTheme } from '../theme/ThemeProvider';
import type { PokemonSummary } from '../types/pokemon';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Swipe'>;

export function SwipeScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const { state, like, markSeen } = useAppStore();

  const [pokemon, setPokemon] = useState<PokemonSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [decisionLocked, setDecisionLocked] = useState(false);

  const excludeIds = useMemo(() => state.seenIds, [state.seenIds]);

  async function loadNext() {
    setLoading(true);
    setError(null);
    setDecisionLocked(false);
    try {
      const id = randomPokemonId(excludeIds);
      const p = await fetchPokemon(id);
      setPokemon(p);
    } catch (e: any) {
      setError(e?.message ?? 'Failed to load Pokémon');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNext();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleDislike() {
    if (!pokemon || decisionLocked) return;
    setDecisionLocked(true);
    try {
      markSeen(pokemon.id);
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => undefined);
      await loadNext();
    } catch (err) {
      console.error('Error in handleDislike:', err);
      setError(err instanceof Error ? err.message : 'Failed to load next Pokémon');
      setDecisionLocked(false); 
    }
  }

  async function handleLike() {
    if (!pokemon || decisionLocked) return;
    setDecisionLocked(true);
    try {
      like(pokemon);
      markSeen(pokemon.id);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => undefined);
      await loadNext();
    } catch (err) {
      console.error('Error in handleLike:', err);
      setError(err instanceof Error ? err.message : 'Failed to load next Pokémon');
      setDecisionLocked(false);
    }
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <View style={styles.topRow}>
        <PrimaryButton label="Liked" onPress={() => navigation.navigate('Liked')} />
        <View style={{ width: 12 }} />
        <PrimaryButton label="Settings" onPress={() => navigation.navigate('Settings')} />
      </View>

      <View style={styles.center}>
        {loading && (
          <View style={styles.loading}>
            <ActivityIndicator />
            <Text style={[styles.loadingText, { color: colors.textMuted }]}>Finding Pokémon…</Text>
          </View>
        )}

        {!loading && error && (
          <View style={[styles.errorBox, { borderColor: colors.border, backgroundColor: colors.card }]}>
            <Text style={[styles.errorTitle, { color: colors.text }]}>Oops</Text>
            <Text style={[styles.errorMsg, { color: colors.textMuted }]}>{error}</Text>
            <View style={{ height: 12 }} />
            <PrimaryButton label="Retry" onPress={loadNext} />
          </View>
        )}

        {!loading && !error && pokemon && (
          <>
            <View style={{ width: '100%', maxWidth: 520 }}>
              <PokemonCard pokemon={pokemon} />
            </View>

            <View style={styles.actions}>
              <View style={{ flex: 1 }}>
                <PrimaryButton
                  label="Dislike"
                  tone="dislike"
                  disabled={decisionLocked}
                  onPress={() =>
                    decisionLocked
                      ? undefined
                      : handleDislike().catch(() => Alert.alert('Error', 'Try again.'))
                  }
                />
              </View>
              <View style={{ width: 12 }} />
              <View style={{ flex: 1 }}>
                <PrimaryButton
                  label="Like"
                  tone="like"
                  disabled={decisionLocked}
                  onPress={() =>
                    decisionLocked ? undefined : handleLike().catch(() => Alert.alert('Error', 'Try again.'))
                  }
                />
              </View>
            </View>

            <Text style={[styles.hint, { color: colors.textMuted }]}>
              You must choose Like or Dislike to see the next Pokémon.
            </Text>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  loading: {
    alignItems: 'center',
    gap: 10,
  },
  loadingText: {
    fontWeight: '700',
  },
  actions: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: 520,
  },
  hint: {
    fontSize: 12,
    fontWeight: '700',
  },
  errorBox: {
    width: '100%',
    maxWidth: 520,
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '900',
  },
  errorMsg: {
    marginTop: 6,
    fontWeight: '600',
  },
});

