# BÀI LÀM THỰC HÀNH - IN4203 (Đề số 01)

- **Họ và tên:** Đoàn Thị Ánh Xuân
- **MSSV:** 0024419422
- **Lớp:** ĐHCNTT24E-IT

## Phần 1 – Chức năng bắt buộc

| TT | Chức năng | Kết quả | Tệp / hàm xử lý |
| :---: | :--- | :---: | :--- |
| 1 | Mở ứng dụng | xong | `App.tsx` – tiêu đề (`options.title`) màn hình `Home` |
| 2 | Thẻ homestay | xong | `components/HomestayCard.tsx` – props `item`, `isFavorite`, `flexDirection: 'row'`, `formatVND()` |
| 3 | Danh sách | xong | `screens/HomeScreen.tsx` – gọi `fetchHomestays()` trong `useEffect`, `ActivityIndicator`, `FlatList` |
| 4 | Tìm kiếm | xong | `screens/HomeScreen.tsx` – state `query`, `TextInput`, `data.filter(...)`, `ListEmptyComponent` `"Không tìm thấy"` |
| 5 | Chi tiết | xong | `screens/DetailScreen.tsx` – `route.params.homestay`, `distanceKm(SCHOOL, homestay).toFixed(1)` |
| 6 | Đặt phòng | xong | `screens/BookingScreen.tsx` – `validateAndSubmit()`, `phoneRegex = /^0\d{9}$/`, `Switch` `"Có ăn sáng"` |
| 7 | Xác nhận | xong | `screens/BookingScreen.tsx` – `Modal`, nút `Huỷ` (đóng giữ dữ liệu) / `handleConfirm()` (báo thành công, quay về `Home`) |
| 8 | Cử chỉ | xong | `components/HomestayCard.tsx` & `screens/HomeScreen.tsx` – `onLongPress`, `toggleFavorite()`, hiện trái tim `♥` |

## Phần 2 – Nâng cao: Ý tưởng của em

| TT | Chức năng | Kết quả | Tệp / hàm xử lý |
| :---: | :--- | :---: | :--- |
| 1 | Chọn số người, số ngày ở & tính tổng tiền | xong | `screens/BookingScreen.tsx` – state `guests`, `nights`, nút `−` / `+`, `totalPrice = homestay.price * nights` |
| 2 | Lịch sử đặt phòng | xong | `utils/bookingHistory.ts` – `addBookingRecord()`, `getBookingHistory()`, `clearBookingHistory()`; `screens/HomeScreen.tsx` – `useFocusEffect`, `Modal`, `ScrollView` |

- **Mô tả ngắn:** Cho phép người dùng chọn số người và số ngày ở để tự động tính tổng tiền trước khi xác nhận đặt phòng; sau khi đặt thành công, đơn hàng được lưu vào **Lịch sử đặt phòng** để xem lại (kèm nút **Xoá lịch sử**) ngay trên màn hình chính.
- **Cách dùng thử:**
  1. Chọn một homestay → nhấn **Đặt phòng**.
  2. Điền họ tên, SĐT hợp lệ, chỉnh **Số người** và **Số ngày ở**, bật/tắt ăn sáng → bấm **Xác nhận đặt phòng** → bấm **Đồng ý**.
  3. Quay về màn hình `Home`, nhấn nút **Lịch sử (X)** để xem chi tiết đơn đã đặt (hoặc bấm **Xoá lịch sử**).