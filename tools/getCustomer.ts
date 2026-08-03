/** @format */

import { customerData } from "@/lib/data";

export function getCustomer(customerId: string) {
  return (
    customerData.find((customer) => customer.customerId === customerId) || null
  );
}
