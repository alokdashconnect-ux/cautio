import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useMemo } from 'react';

import { AppNavigator } from './src/navigation/AppNavigator';
import { AppStoreProvider } from './src/store/AppStore';
import { ThemeProvider, useTheme } from './src/theme/ThemeProvider';

function AppShell() {
  const { navTheme, statusBarStyle } = useTheme();

  // Avoid recreating theme object on every render.
  const navThemeMemo = useMemo(() => navTheme, [navTheme]);

  return (
    <NavigationContainer theme={navThemeMemo}>
      <AppNavigator />
      <StatusBar style={statusBarStyle} />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppStoreProvider>
        <AppShell />
      </AppStoreProvider>
    </ThemeProvider>
  );
}
