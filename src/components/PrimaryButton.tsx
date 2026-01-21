import { Pressable, StyleSheet, Text } from 'react-native';

import { useTheme } from '../theme/ThemeProvider';

export function PrimaryButton({
  label,
  onPress,
  tone = 'primary',
  disabled,
  testID,
}: {
  label: string;
  onPress: () => void;
  tone?: 'primary' | 'like' | 'dislike';
  disabled?: boolean;
  testID?: string;
}) {
  const { colors } = useTheme();
  const bg =
    tone === 'like' ? colors.like : tone === 'dislike' ? colors.dislike : colors.chipBg;

  return (
    <Pressable
      testID={testID}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: bg, opacity: disabled ? 0.5 : pressed ? 0.9 : 1 },
      ]}
    >
      <Text style={[styles.label, { color: colors.chipText }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
  },
});

