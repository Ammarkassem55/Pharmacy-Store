import logo from "../../assets/images/logo.avif";
// eslint-disable-next-line no-unused-vars
import { Link, NavLink, replace } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faOpencart } from "@fortawesome/free-brands-svg-icons";
import { useContext } from "react";
import { UserContext } from "../../Context/User.context";
import { useNavigate } from "react-router-dom";
export default function Navbar() {
  const { user, logout } = useContext(UserContext);
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <nav className="bg-blue-900 text-white p-4">
      <div className="flex justify-between items-center max-w-6xl mx-auto">
        <Link to="/">
          <img
            src={logo}
            alt="Pharmacy Store Logo"
            className="h-10 object-contain"
          />
        </Link>
        <h1 className="text-xl font-bold ">Pharmacy-Store</h1>
        <div className="flex gap-6">
          {!user ? (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  isActive ? "text-gray-300 " : "hover:text-gray-300"
                }
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                className={({ isActive }) =>
                  isActive ? "text-gray-300 " : " hover:text-gray-300 "
                }
              >
                Register
              </NavLink>
            </>
          ) : (
            <>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "text-gray-300" : "hover:text-gray-300"
                }
                to="/"
              >
                Home
              </NavLink>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "text-gray-300" : "hover:text-gray-300"
                }
                to="/products"
              >
                Products
              </NavLink>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "text-gray-300" : "hover:text-gray-300"
                }
                to="/cart"
              >
                <FontAwesomeIcon icon={faOpencart} />
              </NavLink>
              <button
                onClick={handleLogout}
                className="hover:text-gray-300 transition cursor-pointer"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
