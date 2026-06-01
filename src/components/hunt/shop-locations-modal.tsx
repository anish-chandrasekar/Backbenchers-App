import { SymbolView } from 'expo-symbols';
import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { BrandPalette } from '@/constants/brand';
import type { HuntShop, ShopLocation } from '@/constants/hunt-shops';
import { useBrand } from '@/hooks/use-brand';
import { useThemedStyles } from '@/hooks/use-themed-styles';
import { distanceMeters, formatDistance, type Coordinates } from '@/utils/geo';
import { openShopLocationInMaps } from '@/utils/shop-actions';

type ShopLocationsModalProps = {
  shop: HuntShop;
  visible: boolean;
  onClose: () => void;
  userCenter?: Coordinates;
  onSelectLocation?: (location: ShopLocation) => void;
};

export function ShopLocationsModal({
  shop,
  visible,
  onClose,
  userCenter,
  onSelectLocation,
}: ShopLocationsModalProps) {
  const insets = useSafeAreaInsets();
  const brand = useBrand();
  const styles = useThemedStyles(createStyles);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <View
          style={[styles.sheet, { paddingBottom: insets.bottom + 16 }]}
          onStartShouldSetResponder={() => true}>
          <View style={styles.handle} />
          <View style={styles.header}>
            <View style={styles.headerText}>
              <Text style={styles.title}>{shop.name}</Text>
              <Text style={styles.subtitle}>
                {shop.locations.length}{' '}
                {shop.locations.length === 1 ? 'location' : 'locations'}
              </Text>
            </View>
            <Pressable onPress={onClose} hitSlop={12} style={styles.closeBtn}>
              <SymbolView name="xmark" size={16} tintColor={brand.gray600} />
            </Pressable>
          </View>

          <ScrollView
            style={styles.list}
            showsVerticalScrollIndicator={false}
            bounces={false}>
            {shop.locations.map((location) => {
              const distance = userCenter
                ? formatDistance(distanceMeters(userCenter, location.coordinate))
                : null;

              return (
                <Pressable
                  key={location.id}
                  style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
                  onPress={() => {
                    onSelectLocation?.(location);
                    openShopLocationInMaps(shop, location);
                  }}>
                  <View style={styles.pin}>
                    <SymbolView name="mappin.circle.fill" size={28} tintColor={brand.purple} />
                  </View>
                  <View style={styles.rowBody}>
                    <Text style={styles.rowLabel}>{location.label}</Text>
                    <Text style={styles.rowAddress}>{location.address}</Text>
                    {distance ? <Text style={styles.rowDistance}>{distance} away</Text> : null}
                  </View>
                  <SymbolView name="chevron.right" size={14} tintColor={brand.gray400} />
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </Pressable>
    </Modal>
  );
}

function createStyles(brand: BrandPalette) {
  return {
    backdrop: {
      flex: 1,
      backgroundColor: 'rgba(17, 24, 39, 0.45)',
      justifyContent: 'flex-end',
    },
    sheet: {
      backgroundColor: brand.white,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      paddingTop: 10,
      maxHeight: '70%',
    },
    handle: {
      width: 40,
      height: 4,
      borderRadius: 2,
      backgroundColor: brand.gray200,
      alignSelf: 'center',
      marginBottom: 12,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      paddingHorizontal: 20,
      paddingBottom: 12,
      gap: 12,
    },
    headerText: {
      flex: 1,
      gap: 2,
    },
    title: {
      fontSize: 20,
      fontWeight: '800',
      color: brand.gray900,
    },
    subtitle: {
      fontSize: 14,
      fontWeight: '500',
      color: brand.gray400,
    },
    closeBtn: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: brand.gray100,
      alignItems: 'center',
      justifyContent: 'center',
    },
    list: {
      paddingHorizontal: 16,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      paddingVertical: 14,
      paddingHorizontal: 8,
      borderBottomWidth: 1,
      borderBottomColor: brand.gray100,
    },
    rowPressed: {
      backgroundColor: brand.purpleSoft,
      borderRadius: 12,
    },
    pin: {
      width: 40,
      alignItems: 'center',
    },
    rowBody: {
      flex: 1,
      gap: 2,
    },
    rowLabel: {
      fontSize: 16,
      fontWeight: '700',
      color: brand.gray900,
    },
    rowAddress: {
      fontSize: 14,
      fontWeight: '500',
      color: brand.gray600,
      lineHeight: 20,
    },
    rowDistance: {
      fontSize: 12,
      fontWeight: '600',
      color: brand.purple,
      marginTop: 2,
    },
  };
}
