

import { expect, test, describe } from "bun:test";

import { getGeoHashFromCoordinate } from "../src/getGeoHashFromCoordinate";
import type { Coordinate } from "../src/types/coordinate";

describe('getGeoHashFromCoordinate', () => {
  test('should return correct geohash for given coordinate and precision', () => {
    const coordinate: Coordinate = { lat: 37.7749, lon: -122.4194 };
    const precision = 9;
    const expectedGeoHash = '9q8yyk8yt'; // Precomputed geohash for the given coordinate and precision
    const result = getGeoHashFromCoordinate(coordinate, precision);
    console.log('Expected GeoHash:', expectedGeoHash);
    console.log('Actual GeoHash:', result);
    expect(result).toBe(expectedGeoHash);
  });

  test('should return correct geohash for different coordinate and precision', () => {
    const coordinate: Coordinate = { lat: 40.7128, lon: -74.0060 };
    const precision = 7;
    const expectedGeoHash = 'dr5regw'; // Precomputed geohash for the given coordinate and precision
    const result = getGeoHashFromCoordinate(coordinate, precision);
    expect(result).toBe(expectedGeoHash);
  });

  test('should throw error for invalid precision', () => {
    const coordinate: Coordinate = { lat: 37.7749, lon: -122.4194 };
    expect(() => getGeoHashFromCoordinate(coordinate, 0)).toThrow('GeoHash length must be between 1 and 12');
    expect(() => getGeoHashFromCoordinate(coordinate, 13)).toThrow('GeoHash length must be between 1 and 12');
  });
  test('should throw error for invalid coordinate values', () => {
    const invalidCoordinate1: Coordinate = { lat: 100, lon: -122.4194 }; // Invalid latitude
    const invalidCoordinate2: Coordinate = { lat: 37.7749, lon: -190 }; // Invalid longitude
    expect(() => getGeoHashFromCoordinate(invalidCoordinate1, 9)).toThrow('Latitude must be between -90 and 90');
    expect(() => getGeoHashFromCoordinate(invalidCoordinate2, 9)).toThrow('Longitude must be between -180 and 180');
  });
});