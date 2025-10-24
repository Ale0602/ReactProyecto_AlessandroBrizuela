import { useContext } from "react";
import { CarritoContext } from "./CarritoContext";

export const useCarritoContext = () => {
  return useContext(CarritoContext)
};    