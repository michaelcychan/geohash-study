import { geoHashMap, type GeohashBase32Char } from "../types/geohash";

export const getGeoHashCharFromByteValue = (byteValue: number): GeohashBase32Char => {
  if (byteValue < 0 || byteValue > 31) {
    throw new Error(`Byte value must be between 0 and 31, got ${byteValue}`);
  }
  const answer = geoHashMap[byteValue];
  if (!answer) {
    throw new Error(`No geohash character found for byte value ${byteValue}`);
  }
  return answer;
}