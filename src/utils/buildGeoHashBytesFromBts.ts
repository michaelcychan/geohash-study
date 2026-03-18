import type { Bit, GeoHashByte } from "../types/bytes";


export const buildGeoHashBytesFromBts = (bits: Bit[]): GeoHashByte[] => {
  if (bits.length < 5) {
    return [];
  }
  const allGeoHashBytes: GeoHashByte[] = [];
  const numberOfBitsUsed = Math.floor(bits.length / 5) * 5; // Only use bits that can form complete GeoHashBytes
  for (let i = 0; i < numberOfBitsUsed; i += 5) {
    const firstBit = bits[i];
    const secondBit = bits[i + 1];
    const thirdBit = bits[i + 2];
    const fourthBit = bits[i + 3];
    const fifthBit = bits[i + 4];
    if (firstBit === undefined || secondBit === undefined || thirdBit === undefined || fourthBit === undefined || fifthBit === undefined) {
      throw new Error(`Unexpected undefined bit at index ${i} to ${i + 4}`);
    }
    const geoHashByte: GeoHashByte = [firstBit, secondBit, thirdBit, fourthBit, fifthBit];
    allGeoHashBytes.push(geoHashByte);
  }
  return allGeoHashBytes;
}