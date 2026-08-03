/** @format */

import { orderData } from "@/lib/data";

export function getOrder(orderId: string) {
  return orderData.find(
    (order) => order.orderId.toUpperCase() === orderId.toUpperCase(),
  );
}
