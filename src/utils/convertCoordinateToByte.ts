import type { Bit, GeoHashByte, TwoByteTuple } from "../types/bytes";
import type { Coordinate } from "../types/coordinate";
import { buildGeoHashBytesFromBts } from "./buildGeoHashBytesFromBts";
import { byteInterweave } from "./byteInterweave";


// Returning an array of bits (bitCount should be 5 for geohash precision 12)
export const convertPartialCoordinateToByte = (coordinate: number, limit: {upper: number; lower: number}, bitCount: number): Bit[] => {
  const byte:Bit[] = [];
  let tempUpper = limit.upper;
  let tempLower = limit.lower;
  for (let i = 0; i < bitCount; i++){
    const mid = (tempUpper + tempLower) / 2;
    if (coordinate < mid) {
      byte.push('0');
      tempUpper = mid;
    } else {
      byte.push('1');
      tempLower = mid;
    }
  }
  return byte;
}

export const getSingleByteFromCoordinate = (coordinate: Coordinate, geoHashLength: number): Bit[] => {
  if (geoHashLength < 1 || geoHashLength > 12) {
    throw new Error("GeoHash length must be between 1 and 12");
  }
  const bitCount = Math.ceil(geoHashLength * 5 / 2); // Each character in geohash represents 5 bits, and we have 2 coordinates (lat and lon)
  const latByte = convertPartialCoordinateToByte(coordinate.lat, {upper: 90, lower: -90}, bitCount);
  const lonByte = convertPartialCoordinateToByte(coordinate.lon, {upper: 180, lower: -180}, bitCount);
  return byteInterweave(lonByte, latByte)
}