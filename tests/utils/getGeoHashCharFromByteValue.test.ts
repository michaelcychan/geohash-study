import { expect, test, describe } from 'bun:test';
import { getGeoHashCharFromByteValue } from '../../src/utils/getGeoHashCharFromByteValue';
import type { GeohashBase32Char } from '../../src/types/geohash';

describe('getGeoHashCharFromByteValue', () => {
  describe('errors', () => {
    test('throws error for byte value less than 0', () => {
      expect(() => getGeoHashCharFromByteValue(-1)).toThrow('Byte value must be between 0 and 31, got -1');
    });
    test('throws error for byte value greater than 31', () => {
      expect(() => getGeoHashCharFromByteValue(32)).toThrow('Byte value must be between 0 and 31, got 32');
    });
  });
  test('returns correct geohash character for valid byte values', () => {
    const testCases: { byteValue: number; expectedChar: string }[] = [
      { byteValue: 0, expectedChar: '0' },
      { byteValue: 1, expectedChar: '1' },
      { byteValue: 2, expectedChar: '2' },
      { byteValue: 3, expectedChar: '3' },
      { byteValue: 4, expectedChar: '4' },
      { byteValue: 5, expectedChar: '5' },
      { byteValue: 6, expectedChar: '6' },
      { byteValue: 7, expectedChar: '7' },
      { byteValue: 8, expectedChar: '8' },
      { byteValue: 9, expectedChar: '9' },
      { byteValue: 10, expectedChar: 'b' },
      { byteValue: 11, expectedChar: 'c' },
      { byteValue: 12, expectedChar: 'd' },
      { byteValue: 13, expectedChar: 'e' }, 
      { byteValue: 14, expectedChar: 'f' },
      { byteValue: 15, expectedChar: 'g' },
      { byteValue: 16, expectedChar: 'h' },
      { byteValue: 17, expectedChar: 'j' },
      { byteValue: 18, expectedChar: 'k' },
      { byteValue: 19, expectedChar: 'm' },
      { byteValue: 20, expectedChar: 'n' },
      { byteValue: 21, expectedChar: 'p' },
      { byteValue: 22, expectedChar: 'q' },
      { byteValue: 23, expectedChar: 'r' },
      { byteValue: 24, expectedChar: 's' },
      { byteValue: 25, expectedChar: 't' },
      { byteValue: 26, expectedChar: 'u' },
      { byteValue: 27, expectedChar: 'v' },
      { byteValue: 28, expectedChar: 'w' },
      { byteValue: 29, expectedChar: 'x' },
      { byteValue: 30, expectedChar: 'y' },
      { byteValue: 31, expectedChar: 'z' },
    ];

    for (const { byteValue, expectedChar } of testCases) {
      const actual = getGeoHashCharFromByteValue(byteValue);
      expect(actual).toBe(expectedChar as GeohashBase32Char);
    }
  });
});