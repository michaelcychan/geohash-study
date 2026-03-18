import type { Bit } from "../types/bytes";
import { bitSchema } from "../types/bytes";

export const byteInterweave = (byte1: Bit[], byte2: Bit[]): Bit[] => {
  if (byte1.length !== byte2.length) {
    throw new Error("Bytes must be of the same length to interweave");
  }
  const newByte: Bit[] = [];
  for (let i = 0; i < byte1.length; i++) {
    const parsedByte1 = bitSchema.parse(byte1[i]);
    const parsedByte2 = bitSchema.parse(byte2[i]);
    newByte.push(parsedByte1);
    newByte.push(parsedByte2);
  }
  return newByte;
}