/** @format */

export interface Order {
  orderId: string;
  customerId: string;
  product: string;
  category: string;
  price: number;
  purchaseDate: string;
  deliveryDate: string;
  paymentStatus: "Paid" | "Failed" | "Pending";
  condition: "Original" | "Damaged" | "Digital";
  opened: boolean;
  clearance: boolean;
  damageReason: string | null;
  refundStatus: string;
}
