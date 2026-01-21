import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { LikedScreen } from '../screens/LikedScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { SwipeScreen } from '../screens/SwipeScreen';
import { WelcomeScreen } from '../screens/WelcomeScreen';
import { useTheme } from '../theme/ThemeProvider';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  const { colors } = useTheme();

  return (
    <Stack.Navigator
      initialRouteName="Welcome"
      screenOptions={{
        headerStyle: { backgroundColor: colors.card },
        headerTintColor: colors.text,
        headerTitleStyle: { fontWeight: '700' },
        contentStyle: { backgroundColor: colors.bg },
      }}
    >
      <Stack.Screen
        name="Welcome"
        component={WelcomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Swipe"
        component={SwipeScreen}
        options={{ title: 'PokeSwipe' }}
      />
      <Stack.Screen
        name="Liked"
        component={LikedScreen}
        options={{ title: 'Your Dream Team' }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: 'Settings' }}
      />
    </Stack.Navigator>
  );
}

