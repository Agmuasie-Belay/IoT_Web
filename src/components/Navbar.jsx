import navigation from "./navigation";
import MegaMenu from "./MegaMenu";
import "./navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">

      <div className="container">

        {navigation.map((item) => (
          <MegaMenu
            key={item.title}
            item={item}
          />
        ))}

      </div>

    </nav>
  );
}