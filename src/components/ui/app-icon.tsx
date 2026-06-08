import { Ionicons } from '@expo/vector-icons';
import { SymbolView } from 'expo-symbols';
import { Platform, type StyleProp, type ViewStyle } from 'react-native';

/** SF Symbol names used across the app, mapped to matching Ionicons on Android. */
const SF_TO_IONICON: Record<string, keyof typeof Ionicons.glyphMap> = {
  'house': 'home-outline',
  'house.fill': 'home',
  'magnifyingglass': 'search-outline',
  'creditcard': 'card-outline',
  'creditcard.fill': 'card',
  'person': 'person-outline',
  'person.fill': 'person',
  'heart': 'heart-outline',
  'chevron.right': 'chevron-forward',
  'chevron.left': 'chevron-back',
  'xmark': 'close',
  'mappin.circle.fill': 'location',
  'gearshape.fill': 'settings',
  'building.2.fill': 'business',
  'checkmark.seal.fill': 'checkmark-circle',
  'doc.on.doc': 'copy-outline',
  'mappin.and.ellipse': 'location-outline',
  'map.fill': 'map',
  'ticket.fill': 'ticket',
  'phone.fill': 'call',
  'person.2.fill': 'people',
  'questionmark.circle': 'help-circle-outline',
  'questionmark.circle.fill': 'help-circle',
  'lock.fill': 'lock-closed',
  'bell.fill': 'notifications',
  'doc.text.fill': 'document-text',
  'arrow.right.square': 'log-out-outline',
  'gift.fill': 'gift',
  'calendar': 'calendar-outline',
  'megaphone.fill': 'megaphone',
  'star.fill': 'star',
  'plus.circle.fill': 'add-circle',
  'clock.arrow.circlepath': 'time-outline',
  'qrcode': 'qr-code-outline',
  'bolt.fill': 'flash',
};

export type AppIconName = keyof typeof SF_TO_IONICON;

type AppIconProps = {
  name: AppIconName | string;
  size?: number;
  tintColor?: string;
  style?: StyleProp<ViewStyle>;
};

export function AppIcon({ name, size = 20, tintColor = '#000', style }: AppIconProps) {
  if (Platform.OS === 'android') {
    const ionName = SF_TO_IONICON[name] ?? 'ellipse-outline';
    return <Ionicons name={ionName} size={size} color={tintColor} style={style} />;
  }

  return (
    <SymbolView
      name={name as AppIconName}
      size={size}
      tintColor={tintColor}
      style={style}
    />
  );
}
