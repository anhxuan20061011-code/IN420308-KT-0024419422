import React, { useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { formatVND } from '../components/HomestayCard';
import { addBookingRecord } from '../utils/bookingHistory';
import { colors, radius, space } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Booking'>;

export default function BookingScreen({ route, navigation }: Props) {
  const { homestay } = route.params;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState(1);
  const [nights, setNights] = useState(1);
  const [hasBreakfast, setHasBreakfast] = useState(false);

  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const totalPrice = homestay.price * nights;

  const validateAndSubmit = () => {
    let valid = true;

    if (!fullName.trim()) {
      setNameError('Họ tên không được để trống.');
      valid = false;
    } else {
      setNameError('');
    }

    const phoneRegex = /^0\d{9}$/;
    if (!phoneRegex.test(phone.trim())) {
      setPhoneError('Số điện thoại phải gồm 10 chữ số và bắt đầu bằng 0.');
      valid = false;
    } else {
      setPhoneError('');
    }

    if (valid) {
      setModalVisible(true);
    }
  };

  const handleConfirm = () => {
    addBookingRecord({
      homestayName: homestay.name,
      price: homestay.price,
      guests,
      nights,
      totalPrice,
      fullName: fullName.trim(),
      phone: phone.trim(),
      hasBreakfast,
    });

    setModalVisible(false);
    Alert.alert('Thành công', 'Đặt phòng thành công!', [
      {
        text: 'OK',
        onPress: () => navigation.popToTop(),
      },
    ]);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.summaryBox}>
        <Text style={styles.homestayName}>{homestay.name}</Text>
        <Text style={styles.homestayPrice}>{formatVND(homestay.price)} / đêm</Text>
      </View>

      <Text style={styles.label}>Họ và tên</Text>
      <TextInput
        style={[styles.input, nameError ? styles.inputError : null]}
        placeholder="Nhập họ tên khách"
        value={fullName}
        onChangeText={(text) => {
          setFullName(text);
          if (nameError) setNameError('');
        }}
      />
      {nameError ? <Text style={styles.errorText}>{nameError}</Text> : null}

      <Text style={styles.label}>Số điện thoại</Text>
      <TextInput
        style={[styles.input, phoneError ? styles.inputError : null]}
        placeholder="Ví dụ: 0912345678"
        keyboardType="phone-pad"
        maxLength={10}
        value={phone}
        onChangeText={(text) => {
          setPhone(text);
          if (phoneError) setPhoneError('');
        }}
      />
      {phoneError ? <Text style={styles.errorText}>{phoneError}</Text> : null}

      {/* Chọn số người */}
      <View style={styles.counterRow}>
        <Text style={styles.switchLabel}>Số người</Text>
        <View style={styles.counterControls}>
          <Pressable
            style={[styles.counterBtn, guests <= 1 && styles.counterBtnDisabled]}
            onPress={() => setGuests((g) => Math.max(1, g - 1))}
          >
            <Text style={styles.counterBtnText}>−</Text>
          </Pressable>
          <Text style={styles.counterValue}>{guests}</Text>
          <Pressable
            style={styles.counterBtn}
            onPress={() => setGuests((g) => Math.min(20, g + 1))}
          >
            <Text style={styles.counterBtnText}>+</Text>
          </Pressable>
        </View>
      </View>

      {/* Chọn số ngày ở */}
      <View style={styles.counterRow}>
        <Text style={styles.switchLabel}>Số ngày ở</Text>
        <View style={styles.counterControls}>
          <Pressable
            style={[styles.counterBtn, nights <= 1 && styles.counterBtnDisabled]}
            onPress={() => setNights((n) => Math.max(1, n - 1))}
          >
            <Text style={styles.counterBtnText}>−</Text>
          </Pressable>
          <Text style={styles.counterValue}>{nights}</Text>
          <Pressable
            style={styles.counterBtn}
            onPress={() => setNights((n) => Math.min(30, n + 1))}
          >
            <Text style={styles.counterBtnText}>+</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.switchRow}>
        <Text style={styles.switchLabel}>Có ăn sáng</Text>
        <Switch value={hasBreakfast} onValueChange={setHasBreakfast} />
      </View>

      {/* Tạm tính */}
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Tổng tiền ({nights} đêm)</Text>
        <Text style={styles.totalValue}>{formatVND(totalPrice)}</Text>
      </View>

      <Pressable style={styles.button} onPress={validateAndSubmit}>
        <Text style={styles.buttonText}>Xác nhận đặt phòng</Text>
      </Pressable>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Tóm tắt thông tin đặt phòng</Text>
            <Text style={styles.modalLine}>
              <Text style={styles.bold}>Homestay: </Text>
              {homestay.name}
            </Text>
            <Text style={styles.modalLine}>
              <Text style={styles.bold}>Họ tên: </Text>
              {fullName.trim()}
            </Text>
            <Text style={styles.modalLine}>
              <Text style={styles.bold}>Số điện thoại: </Text>
              {phone.trim()}
            </Text>
            <Text style={styles.modalLine}>
              <Text style={styles.bold}>Số người: </Text>
              {guests} người
            </Text>
            <Text style={styles.modalLine}>
              <Text style={styles.bold}>Số ngày ở: </Text>
              {nights} đêm
            </Text>
            <Text style={styles.modalLine}>
              <Text style={styles.bold}>Có ăn sáng: </Text>
              {hasBreakfast ? 'Có' : 'Không'}
            </Text>
            <Text style={[styles.modalLine, { marginTop: 6 }]}>
              <Text style={styles.bold}>Tổng tiền: </Text>
              <Text style={{ color: colors.accent, fontWeight: '800' }}>
                {formatVND(totalPrice)}
              </Text>
            </Text>

            <View style={styles.modalActions}>
              <Pressable
                style={[styles.modalBtn, styles.cancelBtn]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelText}>Huỷ</Text>
              </Pressable>
              <Pressable
                style={[styles.modalBtn, styles.confirmBtn]}
                onPress={handleConfirm}
              >
                <Text style={styles.confirmText}>Đồng ý</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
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
    paddingBottom: space.lg,
  },
  summaryBox: {
    backgroundColor: colors.card,
    padding: space.md,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: '#F3E5E5',
    marginBottom: space.md,
  },
  homestayName: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.ink,
  },
  homestayPrice: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.accent,
    marginTop: 2,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.ink,
    marginBottom: 6,
    marginTop: space.sm,
  },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: '#EBD9D9',
    borderRadius: radius.card,
    paddingHorizontal: space.md,
    paddingVertical: 11,
    fontSize: 15,
    color: colors.ink,
  },
  inputError: {
    borderColor: colors.accent,
  },
  errorText: {
    color: colors.accent,
    fontSize: 13,
    marginTop: 4,
  },
  counterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.card,
    paddingHorizontal: space.md,
    paddingVertical: 10,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: '#F3E5E5',
    marginTop: 12,
  },
  counterControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  counterBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#FDE8E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterBtnDisabled: {
    opacity: 0.4,
  },
  counterBtnText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.accent,
  },
  counterValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.ink,
    minWidth: 22,
    textAlign: 'center',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.card,
    paddingHorizontal: space.md,
    paddingVertical: 10,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: '#F3E5E5',
    marginTop: 12,
    marginBottom: 16,
  },
  switchLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.ink,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF0F0',
    padding: space.md,
    borderRadius: radius.card,
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.ink,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.accent,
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(45, 36, 36, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: space.lg,
  },
  modalContent: {
    width: '100%',
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: space.lg,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.ink,
    marginBottom: space.md,
  },
  modalLine: {
    fontSize: 15,
    color: colors.ink,
    marginBottom: 6,
  },
  bold: {
    fontWeight: '700',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: space.sm,
    marginTop: space.lg,
  },
  modalBtn: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: radius.pill,
  },
  cancelBtn: {
    backgroundColor: '#F3E5E5',
  },
  cancelText: {
    color: colors.ink,
    fontWeight: '600',
  },
  confirmBtn: {
    backgroundColor: colors.brand,
  },
  confirmText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});