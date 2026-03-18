import { bitSchema, type GeoHashByte } from "../types/bytes";
import { getGeoHashCharFromByteValue } from "./getGeoHashCharFromByteValue";

export const getGeoHashFromGeoHashBytes = (geoHashBytes: GeoHashByte[]): string => {
  return geoHashBytes.map(geoHashByte => {
    geoHashByte.forEach(bit => {
      if (bit !== '0' && bit !== '1') {
        bitSchema.parse(bit);
      }
    })
    const joined = geoHashByte.join('');
    const number = parseInt(joined, 2);
    if (isNaN(number) || number < 0 || number > 31) {
      throw new Error(`Invalid GeoHash byte: ${joined}`);
    }

    const geohashChar = getGeoHashCharFromByteValue(number);
    return geohashChar;
  }).join('');
}