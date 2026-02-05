import { Link } from "react-router-dom";
import Logout from "./Logout";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { FiMenu, FiX } from "react-icons/fi";

function Navbar() {
  const { token } = useContext(AuthContext);
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen(!open);

  return (
    <nav className="bg-[#ffffff] border-b border-[#494947]">
      <div
        className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center"
        style={{ fontFamily: "Montserrat, sans-serif" }}
      >
        {/* Brand */}
        <Link to="/" className="text-[#00731D] text-2xl font-bold">
          Passport Portal
        </Link>

        {/* Mobile toggle */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-[#00731D] text-2xl"
          aria-label="Toggle navigation"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>

        {/* Nav items */}
        <div
          className={`md:flex md:items-center md:space-x-6 ${
            open ? "block" : "hidden"
          } md:block`}
        >
          {/* Always visible before login */}
          <Link to="/" className="block md:inline text-[#494947] hover:text-[#00731D] font-medium py-2 md:py-0">
            Home
          </Link>
          <Link to="/about" className="block md:inline text-[#494947] hover:text-[#00731D] font-medium py-2 md:py-0">
            About
          </Link>
          <Link to="/contact" className="block md:inline text-[#494947] hover:text-[#00731D] font-medium py-2 md:py-0">
            Contact
          </Link>

          {/* Visible only after login */}
          {token && (
            <>
              <Link to="/dashboard" className="block md:inline text-[#494947] hover:text-[#00731D] font-medium py-2 md:py-0">
                Dashboard
              </Link>
              <Link to="/change-password" className="block md:inline text-[#494947] hover:text-[#00731D] font-medium py-2 md:py-0">
                Change Password
              </Link>
              <div className="mt-2 md:mt-0">
                <Logout />
              </div>
            </>
          )}

          {/* Login button when logged out */}
          {!token && (
            <Link
              to="/login"
              className="block md:inline bg-[#00731D] text-[#ffffff] px-4 py-2 rounded font-semibold hover:bg-[#35ff69] transition-colors duration-150 mt-2 md:mt-0"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
