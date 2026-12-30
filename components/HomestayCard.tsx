import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Homestay } from '../types';
import { colors } from '../theme';

type Props = {
  item: Homestay;
  isFavorite: boolean;
  onPress: () => void;
  onLongPress: () => void;
};

export function formatVND(price: number): string {
  return `${price.toLocaleString('vi-VN')}đ`;
}

export default function HomestayCard({
  item,
  isFavorite,
  onPress,
  onLongPress,
}: Props) {
  const initial = item.name.trim().charAt(0).toUpperCase() || 'H';

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      delayLongPress={280}
      style={({ pressed }) => [
        styles.card,
        isFavorite && styles.cardFav,
        pressed && styles.pressed,
      ]}
    >
      {/* Badge trái tim góc trên phải */}
      {isFavorite ? (
        <View style={styles.favBadge}>
          <Text style={styles.favBadgeText}>♥</Text>
        </View>
      ) : null}

      {/* Ô chữ cái đầu 2 lớp */}
      <View style={[styles.avatarOuter, isFavorite && styles.avatarOuterFav]}>
        <View style={[styles.avatarInner, isFavorite && styles.avatarInnerFav]}>
          <Text style={[styles.avatarText, isFavorite && styles.avatarTextFav]}>
            {initial}
          </Text>
        </View>
      </View>

      {/* Thông tin chính */}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {item.name}
        </Text>

        <View style={styles.tagRow}>
          <View style={styles.areaTag}>
            <Text style={styles.areaTagText}>{item.area}</Text>
          </View>
        </View>

        <Text style={styles.miniHint}>
          {isFavorite ? 'Đã lưu • Nhấn giữ để bỏ' : 'Nhấn giữ để yêu thích'}
        </Text>
      </View>

      {/* Vạch ngăn mảnh + Cột giá */}
      <View style={styles.divider} />

      <View style={styles.right}>
        <Text style={styles.priceLabel}>Giá từ</Text>
        <Text style={styles.price}>{formatVND(item.price)}</Text>
        <Text style={styles.perNight}>/ đêm</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 22,
    marginBottom: 14,
    shadowColor: '#C95F5F',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
    borderWidth: 1.5,
    borderColor: '#F7EAEA',
    position: 'relative',
  },
  cardFav: {
    borderColor: colors.brand,
    backgroundColor: '#FFF5F5',
  },
  pressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.92,
  },
  favBadge: {
    position: 'absolute',
    top: -6,
    right: 12,
    backgroundColor: colors.brand,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#C95F5F',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  favBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  avatarOuter: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: '#FDF0F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarOuterFav: {
    backgroundColor: '#F9D6D6',
  },
  avatarInner: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#FBE3E3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInnerFav: {
    backgroundColor: colors.brand,
  },
  avatarText: {
    color: colors.accent,
    fontSize: 20,
    fontWeight: '800',
  },
  avatarTextFav: {
    color: '#FFFFFF',
  },
  info: {
    flex: 1,
    paddingRight: 8,
  },
  name: {
    fontSize: 16.5,
    fontWeight: '800',
    color: colors.ink,
    marginBottom: 5,
    letterSpacing: -0.2,
  },
  tagRow: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  areaTag: {
    backgroundColor: '#FDF2F2',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  areaTagText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: colors.accent,
  },
  miniHint: {
    fontSize: 11,
    color: '#B59E9E',
    fontWeight: '500',
  },
  divider: {
    width: 1,
    height: 44,
    backgroundColor: '#F3E5E5',
    marginHorizontal: 10,
  },
  right: {
    alignItems: 'flex-end',
    minWidth: 74,
  },
  priceLabel: {
    fontSize: 10.5,
    color: '#B59E9E',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  price: {
    fontSize: 15.5,
    fontWeight: '800',
    color: colors.accent,
    marginTop: 1,
  },
  perNight: {
    fontSize: 11,
    color: colors.mute,
    marginTop: 1,
  },
});