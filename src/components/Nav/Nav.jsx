import { Link } from "react-router-dom";
import { useCarritoContext } from "../../context/CarritoContext/useCarritoContext"

export const Nav = () => {
  const {getTotalItems} = useCarritoContext()

  return (
    <nav>
      <ul>
        <li>
          <Link to={"/"}>Inicio</Link>
        </li>
        <li>
          <Link to={"/category/camisas"}>Camisas</Link>
        </li>
        <li>
          <Link to={"/category/buzos"}>Buzos</Link>
        </li>
        <li>
          <Link to={"/category/pantalones"}>Pantalones</Link>
        </li>
        <li>
          <Link to={"/carrito"}>Carrito</Link>
          {getTotalItems() > 0 && (
            <span className="in-cart">{getTotalItems()}</span>
          )}
        </li>
      </ul>
    </nav>
  );
};