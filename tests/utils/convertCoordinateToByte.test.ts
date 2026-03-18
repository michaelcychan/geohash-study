import { describe, test, expect } from "bun:test";
import type { Bit } from "../../src/types/bytes";
import type { Coordinate } from "../../src/types/coordinate";
import { getSingleByteFromCoordinate, convertPartialCoordinateToByte } from "../../src/utils/convertCoordinateToByte";

describe('convertPartialCoordinateToByte', () => {
  test('should convert a coordinate to a byte correctly', () => {
    const coordinate = 45; // Midpoint between 0 and 90
    const limit = { upper: 90, lower: -90 };
    const bitCount = 8;
    const expected: Bit[] = ['1', '1', '0', '0', '0', '0', '0', '0'];
    const result = convertPartialCoordinateToByte(coordinate, limit, bitCount);
    expect(result).toEqual(expected);
  });
  test('should convert a coordinate to a byte correctly for mid values', () => {
    const coordinate = 0; // Midpoint between -90 and 90
    const limit = { upper: 90, lower: -90 };
    const bitCount = 8;
    const expected: Bit[] = ['1', '0', '0', '0', '0', '0', '0', '0'];
    const result = convertPartialCoordinateToByte(coordinate, limit, bitCount);
    expect(result).toEqual(expected);
  });
  test('should convert a coordinate to a byte correctly for most negative values', () => {
    const coordinate = -90; // maximum negative value
    const limit = { upper: 90, lower: -90 };
    const bitCount = 8;
    const expected: Bit[] = ['0', '0', '0', '0', '0', '0', '0', '0'];
    const result = convertPartialCoordinateToByte(coordinate, limit, bitCount);
    expect(result).toEqual(expected);
  });
  test('should convert a coordinate to a byte correctly for most positive values', () => {
    const coordinate = 90; // maximum positive value
    const limit = { upper: 90, lower: -90 };
    const bitCount = 8;
    const expected: Bit[] = ['1', '1', '1', '1', '1', '1', '1', '1'];
    const result = convertPartialCoordinateToByte(coordinate, limit, bitCount);
    expect(result).toEqual(expected);
  });
});



describe('getSingleByteFromCoordinate', () => {
  test('should convert a coordinate to interleaved bits correctly', () => {
    const coordinate: Coordinate = { lat: 45, lon: 90 }; // Midpoint for both lat and lon
    const geoHashLength = 9;
    const result = getSingleByteFromCoordinate(coordinate, geoHashLength);
    expect(result).toBeInstanceOf(Array);
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(bit => bit === '0' || bit === '1')).toBe(true);
  });
  
  test('should throw error for invalid geohash length', () => {
    const coordinate: Coordinate = { lat: 45, lon: 90 };
    expect(() => getSingleByteFromCoordinate(coordinate, 0)).toThrow('GeoHash length must be between 1 and 12');
    expect(() => getSingleByteFromCoordinate(coordinate, 13)).toThrow('GeoHash length must be between 1 and 12');
  });
});