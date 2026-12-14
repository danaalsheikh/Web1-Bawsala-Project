import { getData } from "./api";
import type { Country } from "../types/country";

export function getCountry(id: string) {
  return getData<Country>(`countries/${id}`);
}