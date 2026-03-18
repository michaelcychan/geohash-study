import type { Coordinate } from "./types/coordinate";
import { buildGeoHashBytesFromBts } from "./utils/buildGeoHashBytesFromBts";
import { getSingleByteFromCoordinate } from "./utils/convertCoordinateToByte";
import { getGeoHashFromGeoHashBytes } from "./utils/getGeoHashFromGeoHashBytes";
import { validateCoordinate } from "./utils/validateCoordinate";

export const getGeoHashFromCoordinate = (coordinate: Coordinate, precision: number): string => {
  validateCoordinate(coordinate);
  const allBits = getSingleByteFromCoordinate(coordinate, precision);
  const geoHashBytes = buildGeoHashBytesFromBts(allBits);
  return getGeoHashFromGeoHashBytes(geoHashBytes);
}