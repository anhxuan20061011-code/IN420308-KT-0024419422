export interface BookingRecord {
  id: string;
  homestayName: string;
  price: number;
  guests: number;
  nights: number;
  totalPrice: number;
  fullName: string;
  phone: string;
  hasBreakfast: boolean;
  createdAt: string;
}

let history: BookingRecord[] = [];

export function getBookingHistory(): BookingRecord[] {
  return [...history];
}

export function addBookingRecord(
  record: Omit<BookingRecord, 'id' | 'createdAt'>
): void {
  const now = new Date();
  const timeStr = `${now.toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
  })} - ${now.toLocaleDateString('vi-VN')}`;

  history.unshift({
    ...record,
    id: `${Date.now()}`,
    createdAt: timeStr,
  });
}

export function clearBookingHistory(): void {
  history = [];
}