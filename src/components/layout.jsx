import { NavLink, Outlet } from "react-router";

export default function Layout() {
  return (
    <div>
      <nav className="bg-base-300 p-4 space-x-2">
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
      </nav>
      <Outlet />
    </div>
  );
}
