import { z } from 'zod';

/** Whole amount typed into a form. The message is a key under "errors" in the locale files. */
export const amountSchema = ({ min, max }: { min: number; max: number }) =>
  z
    .string()
    .trim()
    .refine((v) => /^\d+$/.test(v) && Number(v) >= min && Number(v) <= max, 'amount');

/** +8801700001990 -> "+880 ******1990" */
export const maskPhone = (phone: string) => `${phone.slice(0, 4)} ******${phone.slice(-4)}`;
