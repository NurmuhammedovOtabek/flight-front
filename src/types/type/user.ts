import type { FlightType } from "./flight";

export interface UserType {
  id: number;
  name: string;
  age: number;
  country: string;
  flight?: FlightType | null;
}