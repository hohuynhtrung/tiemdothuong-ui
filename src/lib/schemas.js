import { z } from "zod";

export const email = z.string().trim().email("Email không hợp lệ");
export const password = z
  .string()
  .min(8, "Tối thiểu 8 ký tự")
  .max(72, "Tối đa 72 ký tự")
  .regex(/[A-Za-z]/, "Cần có chữ cái")
  .regex(/\d/, "Cần có chữ số");
