/** @format */

import fs from "fs";
import path from "path";

export function getRefundPolicy() {
  const filePath = path.join(process.cwd(), "data", "refund-policy.md");

  return fs.readFileSync(filePath, "utf8");
}
