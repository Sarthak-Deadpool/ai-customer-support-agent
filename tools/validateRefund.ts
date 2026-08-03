/** @format */

import { Order } from "@/types/order";
import { ValidationCheck, ValidationResult } from "@/types/validation";
import { check } from "zod";

export function validateRefund(order: Order): ValidationResult {
  const checks: ValidationCheck[] = [];

  // validate payment

  const paymentPassed = order.paymentStatus === "Paid";

  checks.push({
    rule: "Payment Status",
    passed: paymentPassed,
    message: paymentPassed ? "Payment completed." : "Payment not completed.",
  });

  // Digital Product validation

  const digitalPassed =
    order.category !== "Digital Product" && order.category !== "Gift Card";

  checks.push({
    rule: "Product Category",
    passed: digitalPassed,
    message: digitalPassed
      ? "Refundable category."
      : "Digital products and gift cards cannot be refunded",
  });

  // Clearence validation

  const clearancePassed = !order.clearance;

  checks.push({
    rule: "Clearance Item",
    passed: clearancePassed,
    message: clearancePassed
      ? "Not a clearance item."
      : "Clearance items are non-refundable.",
  });

  // Electronics validation

  const electronicsPassed = !(
    order.category === "Electronics" &&
    order.opened &&
    order.damageReason !== "Shipping Damage"
  );

  checks.push({
    rule: "Electronics Policy",
    passed: electronicsPassed,
    message: electronicsPassed
      ? "Electronics policy satisfied."
      : "Opened electronics cannot be refunded.",
  });

  // Damage Validation

  const damagePassed = order.damageReason !== "Customer Damage";

  checks.push({
    rule: "Damage Check",
    passed: damagePassed,
    message: damagePassed
      ? "No customer-caused damage."
      : "item damaged by customer.",
  });

  // Refund Window

  const delivery = new Date(order.deliveryDate);

  const today = new Date();

  const days = Math.floor(
    (today.getTime() - delivery.getTime()) / (1000 * 60 * 60 * 24),
  );

  const withinWindow = days <= 30;

  checks.push({
    rule: "Refund Window",
    passed: withinWindow,
    message: withinWindow
      ? `Within ${days} days.`
      : `${days} days exceeded refund window.`,
  });

  const approved = checks.every((c) => c.passed);

  return {
    approved,
    finalReason: approved
      ? "Refund Approved."
      : (checks.find((c) => !c.passed)?.message ?? "Refund Denied."),
    checks,
  };
}
