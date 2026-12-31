import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps, ReactNode } from 'react';
import {
  ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View,
  type StyleProp, type TextInputProps, type TextProps, type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { color, font } from '@/theme';

export type IconName = ComponentProps<typeof Ionicons>['name'];
export const Icon = ({ name, size = 22, tint = color.ink }: { name: IconName; size?: number; tint?: string }) => (
  <Ionicons name={name} size={size} color={tint} />
);

const variants = StyleSheet.create({
  title: { fontFamily: font.display, fontSize: 30, lineHeight: 36 },
  heading: { fontFamily: font.display, fontSize: 21, lineHeight: 28 },
  body: { fontFamily: font.body, fontSize: 16, lineHeight: 24 },
  strong: { fontFamily: font.bold, fontSize: 16, lineHeight: 24 },
  small: { fontFamily: font.body, fontSize: 14, lineHeight: 21, color: color.mute },
});

export function T({ v = 'body', tint, style, ...rest }: TextProps & { v?: keyof typeof variants; tint?: string }) {
  return <Text {...rest} style={[{ color: color.ink }, variants[v], tint ? { color: tint } : null, style]} />;
}

export function Button({ label, onPress, kind = 'main', busy, icon, style }: {
  label: string; onPress: () => void; kind?: 'main' | 'accent' | 'quiet'; busy?: boolean; icon?: IconName; style?: StyleProp<ViewStyle>;
}) {
  const ink = kind === 'main' ? color.white : kind === 'accent' ? color.leafDeep : color.leaf;
  return (
    <Pressable
      accessibilityRole="button" accessibilityLabel={label} disabled={busy} onPress={onPress}
      style={({ pressed }) => [
        s.button,
        { backgroundColor: kind === 'main' ? color.leaf : kind === 'accent' ? color.turmeric : color.tint },
        pressed && { opacity: 0.8 }, style,
      ]}>
      {busy ? <ActivityIndicator color={ink} /> : (
        <>
          {icon ? <Icon name={icon} size={20} tint={ink} /> : null}
          <T v="strong" tint={ink}>{label}</T>
        </>
      )}
    </Pressable>
  );
}

export function Field({ label, error, style, ...rest }: TextInputProps & { label: string; error?: string }) {
  return (
    <View style={[{ gap: 4 }, style as StyleProp<ViewStyle>]}>
      <T v="small" tint={color.ink}>{label}</T>
      <TextInput
        accessibilityLabel={label} placeholderTextColor="#7C8A80" {...rest}
        style={[s.input, rest.multiline && { height: 84, textAlignVertical: 'top', paddingTop: 12 }, !!error && { borderColor: color.red }]}
      />
      {error ? <T v="small" tint={color.red} accessibilityLiveRegion="polite">{error}</T> : null}
    </View>
  );
}

export function Notice({ text, bad }: { text: string; bad?: boolean }) {
  return (
    <View accessibilityRole={bad ? 'alert' : undefined} style={[s.notice, { backgroundColor: bad ? color.redTint : color.tint }]}>
      <Icon name={bad ? 'alert-circle' : 'information-circle'} size={20} tint={bad ? color.red : color.leaf} />
      <T v="small" tint={bad ? color.red : color.ink} style={{ flex: 1 }}>{text}</T>
    </View>
  );
}

export function Row({ left, right, strong }: { left: string; right: string; strong?: boolean }) {
  return (
    <View style={s.row}>
      <T v={strong ? 'strong' : 'body'} style={{ flex: 1 }}>{left}</T>
      <T v={strong ? 'strong' : 'body'}>{right}</T>
    </View>
  );
}

/** A scrolling screen with an optional button bar fixed to the bottom. */
export function Screen({ children, footer, top }: { children: ReactNode; footer?: ReactNode; top?: boolean }) {
  const inset = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: color.white }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={top ? 0 : inset.top + 44}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ padding: 20, gap: 18, paddingTop: top ? inset.top + 20 : 20, paddingBottom: 32 + (footer ? 0 : inset.bottom) }}>
        {children}
      </ScrollView>
      {footer ? <View style={[s.footer, { paddingBottom: Math.max(16, inset.bottom) }]}>{footer}</View> : null}
    </KeyboardAvoidingView>
  );
}

export function Empty({ title, text, action }: { title: string; text: string; action?: ReactNode }) {
  return (
    <View style={{ alignItems: 'center', gap: 10, paddingVertical: 32 }}>
      <T v="heading">{title}</T>
      <T tint={color.mute} style={{ textAlign: 'center' }}>{text}</T>
      {action}
    </View>
  );
}

const s = StyleSheet.create({
  button: { minHeight: 52, borderRadius: 14, paddingHorizontal: 20, flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center' },
  input: {
    height: 52, borderWidth: 1.5, borderColor: color.line, borderRadius: 12, paddingHorizontal: 14,
    fontFamily: font.body, fontSize: 16, color: color.ink, backgroundColor: color.white,
  },
  notice: { flexDirection: 'row', gap: 8, padding: 12, borderRadius: 12 },
  row: { flexDirection: 'row', gap: 12, justifyContent: 'space-between' },
  footer: { padding: 16, borderTopWidth: 1, borderColor: color.line, backgroundColor: color.white },
});
