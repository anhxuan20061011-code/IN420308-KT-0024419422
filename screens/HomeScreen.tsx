import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Homestay, RootStackParamList } from '../types';
import { fetchHomestays } from '../services/api'; // Giữ đúng đường dẫn của bạn nếu khác
import {
  BookingRecord,
  clearBookingHistory,
  getBookingHistory,
} from '../utils/bookingHistory';
import HomestayCard, { formatVND } from '../components/HomestayCard';
import { colors } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const [data, setData] = useState<Homestay[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  // Phần 2: Lịch sử đặt phòng
  const [history, setHistory] = useState<BookingRecord[]>([]);
  const [historyVisible, setHistoryVisible] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetchHomestays()
      .then((res: Homestay[]) => {
        if (mounted) setData(res);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  // Tự động cập nhật lịch sử mỗi khi quay lại màn hình Home
  useFocusEffect(
    useCallback(() => {
      setHistory(getBookingHistory());
    }, [])
  );

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredData = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = data.filter((item) => item.name.toLowerCase().includes(q));

    if (onlyFavorites) {
      list = list.filter((item) => favorites.includes(item.id));
    }

    return list;
  }, [data, query, favorites, onlyFavorites]);

  const handleClearHistory = () => {
    clearBookingHistory();
    setHistory([]);
  };

  // Thống kê tổng tiền đã đặt
  const totalSpent = useMemo(
    () => history.reduce((sum, item) => sum + item.totalPrice, 0),
    [history]
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.brand} />
        <Text style={styles.loadingText}>Đang tải danh sách homestay...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          filteredData.length === 0 ? styles.emptyContainer : styles.list
        }
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.hero}>
              <Text style={styles.heroEyebrow}>HOMESTAY QUANH TRƯỜNG</Text>
              <Text style={styles.heroTitle}>Tìm chỗ ở xinh{'\n'}ngay gần bạn</Text>

              <View style={styles.heroStats}>
                <View style={styles.statPill}>
                  <Text style={styles.statText}>{data.length} homestay</Text>
                </View>
                <View style={styles.statPill}>
                  <Text style={styles.statText}>♥ {favorites.length} đã lưu</Text>
                </View>
                <View style={styles.statPill}>
                  <Text style={styles.statText}>Đơn đã đặt: {history.length}</Text>
                </View>
              </View>
            </View>

            <View style={styles.searchWrap}>
              <Text style={styles.searchIcon}>⌕</Text>
              <TextInput
                style={styles.searchInput}
                placeholder="Tìm theo tên homestay..."
                placeholderTextColor="#B59E9E"
                value={query}
                onChangeText={setQuery}
                clearButtonMode="while-editing"
              />
            </View>

            <View style={styles.toolbarRow}>
              <View style={styles.toolbar}>
                <Pressable
                  style={styles.chip}
                  onPress={() => setHistoryVisible(true)}
                >
                  <Text style={styles.chipText}>
                    Lịch sử ({history.length})
                  </Text>
                </Pressable>

                <Pressable
                  style={[styles.chip, onlyFavorites && styles.chipActive]}
                  onPress={() => setOnlyFavorites((prev) => !prev)}
                >
                  <Text
                    style={[
                      styles.chipText,
                      onlyFavorites && styles.chipTextActive,
                    ]}
                  >
                    {onlyFavorites ? '♥ Yêu thích' : '♡ Yêu thích'}
                  </Text>
                </Pressable>
              </View>

              <Text style={styles.countText}>{filteredData.length} kết quả</Text>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <HomestayCard
            item={item}
            isFavorite={favorites.includes(item.id)}
            onPress={() => navigation.navigate('Detail', { homestay: item })}
            onLongPress={() => toggleFavorite(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>Không tìm thấy</Text>
            <Text style={styles.emptySub}>Thử đổi từ khoá hoặc bỏ bộ lọc</Text>
          </View>
        }
      />

      {/* Modal Lịch sử đặt phòng */}
      <Modal
        visible={historyVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setHistoryVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Lịch sử đặt phòng</Text>
              <Pressable onPress={() => setHistoryVisible(false)}>
                <Text style={styles.closeText}>Đóng</Text>
              </Pressable>
            </View>

            {history.length === 0 ? (
              <View style={styles.historyEmpty}>
                <Text style={styles.emptyText}>Chưa có đơn đặt phòng nào</Text>
                <Text style={styles.emptySub}>
                  Hãy chọn một homestay và hoàn tất đặt phòng nhé.
                </Text>
              </View>
            ) : (
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.totalSpentBox}>
                  <Text style={styles.totalSpentLabel}>
                    Tổng tiền đã đặt ({history.length} đơn)
                  </Text>
                  <Text style={styles.totalSpentValue}>
                    {formatVND(totalSpent)}
                  </Text>
                </View>

                {history.map((item) => (
                  <View key={item.id} style={styles.historyCard}>
                    <View style={styles.historyTop}>
                      <Text style={styles.historyName}>{item.homestayName}</Text>
                      <Text style={styles.historyPrice}>
                        {formatVND(item.totalPrice)}
                      </Text>
                    </View>
                    <Text style={styles.historyLine}>
                      Khách: {item.fullName} • {item.phone}
                    </Text>
                    <Text style={styles.historyLine}>
                      {item.guests} người • {item.nights} đêm • Ăn sáng:{' '}
                      {item.hasBreakfast ? 'Có' : 'Không'}
                    </Text>
                    <Text style={styles.historyLine}>{item.createdAt}</Text>
                  </View>
                ))}

                <Pressable
                  style={styles.clearBtn}
                  onPress={handleClearHistory}
                >
                  <Text style={styles.clearBtnText}>Xoá lịch sử</Text>
                </Pressable>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bg,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: colors.mute,
  },
  list: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 28,
  },
  header: {
    marginBottom: 14,
  },
  hero: {
    backgroundColor: colors.brand,
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 34,
    shadowColor: '#C95F5F',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 16,
    elevation: 5,
  },
  heroEyebrow: {
    fontSize: 11,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.85)',
    letterSpacing: 1,
    marginBottom: 6,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 30,
    marginBottom: 14,
  },
  heroStats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  statPill: {
    backgroundColor: 'rgba(255,255,255,0.22)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  statText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 13,
    marginTop: -22,
    marginHorizontal: 8,
    marginBottom: 14,
    shadowColor: '#C95F5F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#F7EAEA',
  },
  searchIcon: {
    fontSize: 20,
    color: colors.brand,
    marginRight: 8,
    lineHeight: 22,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: colors.ink,
    padding: 0,
  },
  toolbarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  toolbar: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#F2DFDF',
  },
  chipActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  chipText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.ink,
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  countText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.mute,
  },
  emptyContainer: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.ink,
  },
  emptySub: {
    fontSize: 13,
    color: colors.mute,
    marginTop: 4,
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(45, 36, 36, 0.45)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: colors.bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: '75%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: colors.ink,
  },
  closeText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.accent,
  },
  historyEmpty: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  totalSpentBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF0F0',
    padding: 12,
    borderRadius: 14,
    marginBottom: 12,
  },
  totalSpentLabel: {
    fontSize: 13.5,
    fontWeight: '600',
    color: colors.ink,
  },
  totalSpentValue: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.accent,
  },
  historyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#F3E5E5',
  },
  historyTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  historyName: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.ink,
    flex: 1,
    marginRight: 8,
  },
  historyPrice: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.accent,
  },
  historyLine: {
    fontSize: 13,
    color: colors.mute,
    marginTop: 2,
  },
  clearBtn: {
    marginTop: 8,
    marginBottom: 16,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: '#FDE8E8',
    alignItems: 'center',
  },
  clearBtnText: {
    color: colors.accent,
    fontWeight: '700',
    fontSize: 14,
  },
});