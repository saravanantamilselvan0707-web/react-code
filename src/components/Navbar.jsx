import { Link, useLocation } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { useCart } from "../context/CartContext";

function Navbar() {
  const location = useLocation();
  const { cart } = useCart();

  const active = (path) =>
    location.pathname === path
      ? "text-yellow-300 font-bold"
      : "text-white hover:text-yellow-300";

  return (
    <nav className="bg-blue-700 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-bold text-white"
        >
          HelperHub
        </Link>

        {/* Menu */}
        <div className="flex items-center gap-6 text-lg">

          <Link className={active("/")} to="/">
            Home
          </Link>

          <Link className={active("/need-help")} to="/need-help">
            Need Help
          </Link>

          <Link className={active("/become-helper")} to="/become-helper">
            Become Helper
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative text-white hover:text-yellow-300"
          >
            <FaShoppingCart size={24} />

            {cart.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                {cart.length}
              </span>
            )}
          </Link>

          <Link className={active("/login")} to="/login">
            Login
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;