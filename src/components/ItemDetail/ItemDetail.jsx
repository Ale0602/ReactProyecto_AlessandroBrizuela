import { useCarritoContext } from "../../context/CarritoContext/useCarritoContext";
import { Item } from "../Item/Item";

export const ItemDetail = ({ detail }) => {
  const { agregarAlCarrito } = useCarritoContext();

  return (
    <Item {...detail}>
      <button onClick={() => agregarAlCarrito(detail)}>Enviar al carrito</button>
    </Item>
  );
};