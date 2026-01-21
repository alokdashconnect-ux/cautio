import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Alert, StyleSheet, Switch, Text, View } from 'react-native';

import { PrimaryButton } from '../components/PrimaryButton';
import { useAppStore } from '../store/AppStore';
import { useTheme } from '../theme/ThemeProvider';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

export function SettingsScreen({ navigation }: Props) {
  const { colors, isDark, setDark } = useTheme();
  const { clearLikes, resetSeen } = useAppStore();

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.text }]}>Appearance</Text>

        <View style={styles.row}>
          <Text style={[styles.label, { color: colors.text }]}>Dark Mode</Text>
          <Switch value={isDark} onValueChange={setDark} />
        </View>

        <View style={styles.divider} />

        <Text style={[styles.title, { color: colors.text }]}>Data</Text>

        <View style={{ height: 10 }} />

        <PrimaryButton
          label="Clear Liked Pokémon"
          tone="dislike"
          onPress={() =>
            Alert.alert('Clear liked Pokémon?', 'This will remove your dream team.', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Clear', style: 'destructive', onPress: clearLikes },
            ])
          }
        />

        <View style={{ height: 12 }} />

        <PrimaryButton
          label="Reset Seen History"
          onPress={() =>
            Alert.alert('Reset history?', 'This allows Pokémon you already saw to show up again.', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Reset', onPress: resetSeen },
            ])
          }
        />

        <View style={{ height: 12 }} />

        <PrimaryButton label="Back" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 520,
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '900',
  },
  row: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 14,
    fontWeight: '800',
  },
  divider: {
    height: 1,
    marginVertical: 16,
    opacity: 0.4,
  },
});

