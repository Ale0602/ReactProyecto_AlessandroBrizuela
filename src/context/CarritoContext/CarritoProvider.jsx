import { useState } from 'react';
import { CarritoContext } from './CarritoContext';

export const CarritoProvider = ({ children }) => {
  const [carrito, setCarrito] = useState([]);

  const agregarAlCarrito = (item) => {
    setCarrito([...carrito, item]);
    alert(`${item.name} agregado`);
  };

  const vaciarCarrito = () => {
    setCarrito([]);
  };

  const getTotalItems = () => {
    if (carrito.length) {
      return carrito.length;
    }
  };
  
  const values = { carrito, agregarAlCarrito, vaciarCarrito, getTotalItems };

  return <CarritoContext.Provider value={values}>{children}</CarritoContext.Provider>;
}