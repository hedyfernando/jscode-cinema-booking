export interface OnlinebookRequest {
  studioId: number;
  seatIds: number[];
}

export interface OfflinebookRequest {
  studioId: number;
  seatIds: number[];
  customerName: string;
  customerEmail: string;
}

export interface validateRequest {
  bookingCode: string;
}

export interface Onlinebook {
  id: number;
  booking_code: string;
  user_id: number;
  user_name: string;
  user_email: string;
  studio_id: number;
  seat_ids: number[];
  qr_code: string;
  booking_type: "online" | "offline";
  status: "active" | "cancelled";
  created_at: string;
}

export interface OnlinebookResponse {
  booking: Onlinebook;
  qrCode: string;
}

export interface MyBookingsResponse {
  id: number;
  booking_code: string;
  user_id: number;
  user_name: string;
  user_email: string;
  studio_id: number;
  seat_ids: number[];
  qr_code: string; // base64 QR code
  booking_type: "online" | "offline";
  status: "active" | "cancelled";
  created_at: string;
}
