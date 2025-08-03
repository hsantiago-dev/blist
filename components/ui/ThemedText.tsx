import { Text as DefaultText, View as DefaultView } from 'react-native';

import { useThemeColor } from '@/hooks/useThemeColor';

export type ThemedTextProps = DefaultText['props'] & {
  lightColor?: string;
  darkColor?: string;
  type?: 'title' | 'subtitle' | 'body';
};

export function ThemedText(props: ThemedTextProps) {
  const { style, lightColor, darkColor, type = 'body', ...otherProps } = props;
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');

  const textStyle = {
    color,
    ...(type === 'title' && {
      fontSize: 24,
      fontFamily: 'IBMPlexMono-SemiBold',
    }),
    ...(type === 'subtitle' && {
      fontSize: 18,
      fontWeight: '600' as const,
      fontFamily: 'IBMPlexMono-SemiBold',
    }),
    ...(type === 'body' && {
      fontSize: 16,
      fontFamily: 'IBMPlexSans-Regular',
    }),
  };

  return <DefaultText style={[textStyle, style]} {...otherProps} />;
}

export type ThemedViewProps = DefaultView['props'] & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedView(props: ThemedViewProps) {
  const { style, lightColor, darkColor, ...otherProps } = props;
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, 'background');

  return <DefaultView style={[{ backgroundColor }, style]} {...otherProps} />;
}
