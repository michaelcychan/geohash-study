import { expect, test, describe } from "bun:test";
import { getGeoHashFromGeoHashBytes } from "../../src/utils/getGeoHashFromGeoHashBytes";
import type { GeoHashByte } from "../../src/types/bytes";

describe('getGeoHashFromGeoHashBytes', () => {
  test('should convert geohash bytes to geohash string correctly', () => {
    const geoHashBytes: GeoHashByte[] = [
      ['0', '0', '0', '0', '0'], // 0 -> '0'
      ['0', '0', '0', '0', '1'], // 1 -> '1'
      ['0', '0', '0', '1', '0'], // 2 -> '2'
      ['0', '1', '0', '1', '0'], // 10 -> 'b'
      ['1', '0', '0', '1', '1'], // 19 -> 'm'
      ['1', '1', '1', '1', '1'], // 31 -> 'z'
    ];
    const expected = '012bmz';
    const result = getGeoHashFromGeoHashBytes(geoHashBytes);
    expect(result).toEqual(expected);
  });

  test('should handle empty array', () => {
    const geoHashBytes: GeoHashByte[] = [];
    const expected = '';
    const result = getGeoHashFromGeoHashBytes(geoHashBytes);
    expect(result).toEqual(expected);
  });

  test('should handle single geohash byte', () => {
    const geoHashBytes: GeoHashByte[] = [
      ['0', '1', '0', '1', '1'] // 11 -> 'c'
    ];
    const expected = 'c';
    const result = getGeoHashFromGeoHashBytes(geoHashBytes);
    expect(result).toEqual(expected);
  });

  test('should handle parsing with invalid binary digit (stops at first invalid)', () => {
    // Note: parseInt with binary radix stops at first invalid character
    // '01021' becomes '010' which is 2 in decimal, resulting in '2'
    const geoHashBytes: GeoHashByte[] = [
      ['0', '1', '0', '2', '1'] as any // '2' is not a valid binary digit
    ];
    expect(() => getGeoHashFromGeoHashBytes(geoHashBytes)).toThrow();
  });

  test('should work with all valid geohash characters', () => {
    // Test all 32 valid geohash characters (0-31 in binary)
    const geoHashBytes: GeoHashByte[] = [];
    const expectedChars = '0123456789bcdefghjkmnpqrstuvwxyz';
    
    for (let i = 0; i < 32; i++) {
      const binaryString = i.toString(2).padStart(5, '0');
      const geoHashByte: GeoHashByte = [
        binaryString[0] as '0' | '1',
        binaryString[1] as '0' | '1',
        binaryString[2] as '0' | '1',
        binaryString[3] as '0' | '1',
        binaryString[4] as '0' | '1'
      ];
      geoHashBytes.push(geoHashByte);
    }
    
    const result = getGeoHashFromGeoHashBytes(geoHashBytes);
    expect(result).toEqual(expectedChars);
  });
});