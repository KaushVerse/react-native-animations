import React from 'react';
import { Text, StyleProp, TextStyle } from 'react-native';

type IconName =
  | 'person'
  | 'favorite-border'
  | 'search'
  | 'filter-list'
  | 'error-outline'
  | 'image-not-supported'
  | 'refresh';

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  style?: StyleProp<TextStyle>;
}

const iconMap: Record<IconName, string> = {
  person: '👤',
  'favorite-border': '🤍',
  search: '🔍',
  'filter-list': '⚙️',
  'error-outline': '⚠️',
  'image-not-supported': '🖼️',
  refresh: '🔄',
};

const Icon: React.FC<IconProps> = ({
  name,
  size = 24,
  color = '#000',
  style,
}) => {
  return (
    <Text style={[{ fontSize: size, color }, style]}>{iconMap[name]}</Text>
  );
};

export default Icon;
