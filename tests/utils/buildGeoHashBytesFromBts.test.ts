import { expect, test, describe } from "bun:test";
import { buildGeoHashBytesFromBts } from "../../src/utils/buildGeoHashBytesFromBts";
import type { Bit, GeoHashByte } from "../../src/types/bytes";

describe('buildGeoHashBytesFromBts', () => {
  test('should build geohash bytes from bits correctly', () => {
    const bits: Bit[] = ['1', '0', '1', '1', '0', '1', '1', '0', '0', '1'];
    const expected: GeoHashByte[] = [
      ['1', '0', '1', '1', '0'],
      ['1', '1', '0', '0', '1']
    ];
    const result = buildGeoHashBytesFromBts(bits);
    expect(result).toEqual(expected);
  });

  test('should return empty array if less than 5 bits', () => {
    const bits: Bit[] = ['1', '0', '1', '1'];
    const result = buildGeoHashBytesFromBts(bits);
    expect(result).toEqual([]);
  });

  test('should ignore incomplete bits at the end', () => {
    const bits: Bit[] = ['1', '0', '1', '1', '0', '1', '1', '0', '0', '1', '1', '0', '1']; // 13 bits, should only use first 10
    const expected: GeoHashByte[] = [
      ['1', '0', '1', '1', '0'],
      ['1', '1', '0', '0', '1']
    ];
    const result = buildGeoHashBytesFromBts(bits);
    expect(result).toEqual(expected);
  });

  test('should handle exactly 5 bits', () => {
    const bits: Bit[] = ['1', '0', '1', '1', '0'];
    const expected: GeoHashByte[] = [
      ['1', '0', '1', '1', '0']
    ];
    const result = buildGeoHashBytesFromBts(bits);
    expect(result).toEqual(expected);
  });

  test('should throw error for undefined bits', () => {
    const bits = ['1', '0', '1', '1', undefined] as any[];
    expect(() => buildGeoHashBytesFromBts(bits)).toThrow('Unexpected undefined bit at index 0 to 4');
  });
});