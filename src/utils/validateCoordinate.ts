import type { Coordinate } from "../types/coordinate";

export const validateCoordinate = (coordinate: Coordinate): void => {
  if (coordinate.lat < -90 || coordinate.lat > 90) {
    throw new Error(`Latitude must be between -90 and 90. Received: ${coordinate.lat}`);
  }
  if (coordinate.lon < -180 || coordinate.lon > 180) {
    throw new Error(`Longitude must be between -180 and 180. Received: ${coordinate.lon}`);
  }
}