import { coordinateSchema, type Coordinate } from "./types/coordinate";
import { buildGeoHashBytesFromBts } from "./utils/buildGeoHashBytesFromBts";
import { getSingleByteFromCoordinate } from "./utils/convertCoordinateToByte";
import { getGeoHashFromGeoHashBytes } from "./utils/getGeoHashFromGeoHashBytes";

export const getGeoHashFromCoordinate = (coordinate: Coordinate, precision: number): string => {
  coordinateSchema.parse(coordinate);
  const allBits = getSingleByteFromCoordinate(coordinate, precision);
  const geoHashBytes = buildGeoHashBytesFromBts(allBits);
  return getGeoHashFromGeoHashBytes(geoHashBytes);
}