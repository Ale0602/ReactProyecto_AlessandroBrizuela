import { Nav } from "../Nav/Nav";
import MarkusLogo from '../../assets/logo.jpg'

export const Header = () => {
  return (
    <header>
      <img src={MarkusLogo}/>
      <Nav />
    </header>
  );
};