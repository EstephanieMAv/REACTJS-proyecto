import { Link } from "react-router-dom";
import { Nav } from "../Nav/Nav";
import "./Header.css";
const logo = "https://i.ibb.co/b5KfvrKF/kwik-e-mart.png";

export const Header = () => {
  return (
    <header>
      <div className="logo-container">
        <Link to={"/"}>
          <img src={logo} alt="logo-re" />
          <span>Mini-súper</span>
        </Link>
      </div>
      <Nav />
    </header>
  );
};
