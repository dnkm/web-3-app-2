import { Route, Routes } from "react-router";
import Layout from "./components/layout";
import LoginPage from "./pages/login";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<div>home</div>} />
        <Route path="/login" element={<LoginPage />} />
      </Route>
    </Routes>
  );
}
