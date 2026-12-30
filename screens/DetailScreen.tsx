import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { distanceKm, SCHOOL } from '../utils/distance';
import { formatVND } from '../components/HomestayCard';
import { colors, radius, space } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route, navigation }: Props) {
  const { homestay } = route.params;
const dist = distanceKm(SCHOOL, homestay).toFixed(1);
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.card}>
        <Text style={styles.title}>{homestay.name}</Text>
        <Text style={styles.area}>{homestay.area}</Text>

        <View style={styles.row}>
          <Text style={styles.price}>{formatVND(homestay.price)} / đêm</Text>
          <Text style={styles.distance}>Cách trường: {dist} km</Text>
        </View>

        <Text style={styles.sectionTitle}>Mô tả</Text>
        <Text style={styles.desc}>{homestay.desc}</Text>
      </View>

      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate('Booking', { homestay })}
      >
        <Text style={styles.buttonText}>Đặt phòng</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    padding: space.md,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: space.lg,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: space.lg,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.ink,
    marginBottom: 4,
  },
  area: {
    fontSize: 14,
    color: colors.mute,
    marginBottom: space.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: space.sm,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: space.md,
  },
  price: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.brand,
  },
  distance: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.ink,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.ink,
    marginBottom: 6,
  },
  desc: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.ink,
  },
  button: {
    backgroundColor: colors.brand,
    paddingVertical: 14,
    borderRadius: radius.card,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});