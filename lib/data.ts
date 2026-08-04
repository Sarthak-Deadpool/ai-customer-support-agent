/** @format */

import customers from "@/data/customers.json";
import orders from "@/data/orders.json";

import { Customer } from "@/types/customer";
import { Order } from "@/types/order";

export const customerData = customers as Customer[];
export const orderData = orders as Order[];
