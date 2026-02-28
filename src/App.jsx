import { Route, Routes } from "react-router";
import Layout from "./components/layout";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<div>home</div>} />
        <Route path="/login" element={<div>login</div>} />
      </Route>
    </Routes>
  );
}
