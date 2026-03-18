import { getGeoHashFromCoordinate } from "./src/getGeoHashFromCoordinate";
import type { Coordinate } from "./src/types/coordinate";

const londonCoord: Coordinate = {
  lat: 51.51964588784188,
  lon: -0.08602713085239252
}

const myHomeCoord: Coordinate = {
  lat: 51.295608311082646,
  lon: -0.5550942507912036
}
const geoHashLength = 9;

const geoHash = getGeoHashFromCoordinate(londonCoord, geoHashLength);
console.log('coordinate:', londonCoord);
console.log('GeoHash precision:', geoHashLength);
console.log("GeoHash:", geoHash);

const geoHash2 = getGeoHashFromCoordinate(myHomeCoord, geoHashLength);
console.log('coordinate:', myHomeCoord);
console.log('GeoHash precision:', geoHashLength);
console.log("GeoHash:", geoHash2);