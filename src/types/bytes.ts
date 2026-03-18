import { z } from 'zod';

export const bitSchema = z.union([z.literal('0'), z.literal('1')]);
export type Bit = z.infer<typeof bitSchema>;

// 5 bits (32 characters)
export const geoHashByteSchema = z.tuple([bitSchema, bitSchema, bitSchema, bitSchema, bitSchema]);
export type GeoHashByte = z.infer<typeof geoHashByteSchema>;