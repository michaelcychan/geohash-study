import { expect, test, describe } from "bun:test";
import { byteInterweave } from "../../src/utils/byteInterweave";
import type { Bit } from "../../src/types/bytes";

describe('byteInterweave', () => {
  test('interweaves two bytes correctly', () => {
    const byte1: Bit[] = ['1', '1', '1', '1', '1', '1', '1', '1'];
    const byte2: Bit[] = ['0', '0', '0', '0', '0', '0', '0', '0'];
    const expected: Bit[] = ['1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0', '1', '0'];
    expect(byteInterweave(byte1, byte2)).toEqual(expected);
  });
  
  test('throws error for different length arrays', () => {
    const byte1: Bit[] = ['1', '0', '1'];
    const byte2: Bit[] = ['0', '1'];
    expect(() => byteInterweave(byte1, byte2)).toThrow('Bytes must be of the same length to interweave');
  });
});