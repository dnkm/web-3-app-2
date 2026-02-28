import { useAuthActions } from "@convex-dev/auth/react";
import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { Link, NavLink, Outlet, useNavigate } from "react-router";
import { api } from "../../convex/_generated/api";

export default function Layout() {
  const { signOut } = useAuthActions();
  const navigate = useNavigate();
  const user = useQuery(api.users.getUser);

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
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-primary">
                🧑‍🦱 {user?.email.split("@")[0]}
              </span>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => navigate("/create-post")}
              >
                Post
              </button>
              <button
                className="btn btn-neutral btn-sm"
                onClick={() => signOut()}
              >
                Logout
              </button>
            </div>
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
