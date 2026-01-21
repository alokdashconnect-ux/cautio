import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from '../components/PrimaryButton';
import { useTheme } from '../theme/ThemeProvider';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

export function WelcomeScreen({ navigation }: Props) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.text }]}>PokeSwipe</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          Gotta catch your love (for the app).
        </Text>

        <View style={{ height: 16 }} />

        <Text style={[styles.body, { color: colors.text }]}>
          - Pokémon appear one at a time{'\n'}- Choose “Like” or “Dislike”{'\n'}- Build your dream
          team
        </Text>

        <View style={{ height: 18 }} />

        <PrimaryButton label="Let's Go!" onPress={() => navigation.replace('Swipe')} />

        <View style={{ height: 12 }} />

        <PrimaryButton label="Settings" onPress={() => navigation.navigate('Settings')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 440,
    borderWidth: 1,
    borderRadius: 24,
    padding: 18,
  },
  title: {
    fontSize: 44,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 0.6,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '700',
    marginTop: 6,
  },
  body: {
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 22,
  },
});

