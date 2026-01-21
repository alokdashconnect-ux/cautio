import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';

import { PokemonCard } from '../components/PokemonCard';
import { PrimaryButton } from '../components/PrimaryButton';
import { useAppStore } from '../store/AppStore';
import { useTheme } from '../theme/ThemeProvider';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Liked'>;

export function LikedScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const { state, removeLike, clearLikes } = useAppStore();

  const data = state.likedOrder.map((id) => state.liked[id]).filter(Boolean);

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <View style={styles.headerRow}>
        <PrimaryButton label="Back" onPress={() => navigation.goBack()} />
        <View style={{ width: 12 }} />
        <PrimaryButton
          label="Clear All"
          tone="dislike"
          onPress={() =>
            Alert.alert('Clear liked Pokémon?', 'This will remove your entire dream team.', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Clear', style: 'destructive', onPress: clearLikes },
            ])
          }
          disabled={data.length === 0}
        />
      </View>

      <Text style={[styles.title, { color: colors.text }]}>Pokémon you have liked</Text>
      <Text style={[styles.sub, { color: colors.textMuted }]}>
        Tap a card to remove it from your dream team.
      </Text>

      {data.length === 0 ? (
        <View style={[styles.empty, { borderColor: colors.border, backgroundColor: colors.card }]}>
          <Text style={[styles.emptyTitle, { color: colors.text }]}>No likes yet</Text>
          <Text style={[styles.emptyMsg, { color: colors.textMuted }]}>
            Go back and start swiping to build your dream team.
          </Text>
          <View style={{ height: 12 }} />
          <PrimaryButton label="Start Swiping" onPress={() => navigation.navigate('Swipe')} />
        </View>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          numColumns={2}
          columnWrapperStyle={{ gap: 12 }}
          renderItem={({ item }) => (
            <View style={{ flex: 1 }}>
              <PokemonCard
                compact
                pokemon={item}
                onPress={() =>
                  Alert.alert('Remove from liked?', item.name, [
                    { text: 'Cancel', style: 'cancel' },
                    { text: 'Remove', style: 'destructive', onPress: () => removeLike(item.id) },
                  ])
                }
              />
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  title: {
    marginTop: 12,
    fontSize: 22,
    fontWeight: '900',
  },
  sub: {
    marginTop: 6,
    fontSize: 13,
    fontWeight: '700',
  },
  list: {
    paddingTop: 14,
    gap: 12,
    paddingBottom: 24,
  },
  empty: {
    marginTop: 18,
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '900',
  },
  emptyMsg: {
    marginTop: 6,
    fontWeight: '600',
  },
});

