
import { Link, NavLink } from "react-router";
import { useCart } from "../context/CartContext";

const Header = () => {
  const { totalQuantity } = useCart();

  const navClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg font-medium transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-gray-600 hover:bg-gray-100"
    }`;

  return (
    <header className="top-0 z-50 sticky bg-white shadow-sm">
      <div className="flex justify-between items-center mx-auto px-6 py-4 max-w-6xl">
        <Link to="/" className="font-bold text-blue-600 text-2xl">
          MyShop
        </Link>

        <nav className="flex gap-3">
          <NavLink to="/" end className={navClass}>
            Trang chủ
          </NavLink>

          <NavLink to="/products" className={navClass}>
            Sản phẩm
          </NavLink>

          <NavLink to="/cart" className={navClass}>
            Giỏ hàng ({totalQuantity})
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;
