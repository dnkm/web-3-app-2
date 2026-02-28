import { useAuthActions } from "@convex-dev/auth/react";
import { Authenticated, Unauthenticated } from "convex/react";
import { Link, NavLink, Outlet } from "react-router";

export default function Layout() {
  const { signOut } = useAuthActions();
  return (
    <div>
      <nav className="bg-base-300 p-4 flex justify-between">
        {/* menus */}
        <div className="flex gap-4">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "text-primary" : "")}
          >
            Home
          </NavLink>
          <NavLink
            to="/login"
            className={({ isActive }) => (isActive ? "text-primary" : "")}
          >
            Login
          </NavLink>
        </div>

        {/* user info */}
        <div>
          <Authenticated>
            <button className="btn btn-sm" onClick={() => signOut()}>
              Logout
            </button>
          </Authenticated>
          <Unauthenticated>
            <Link to="/login">
              <button className="btn btn-sm">Login</button>
            </Link>
          </Unauthenticated>
        </div>
      </nav>
      <Outlet />
    </div>
  );
}
