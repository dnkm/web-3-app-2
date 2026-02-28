import { Route, Routes } from "react-router";
import Layout from "./components/layout";
import LoginPage from "./pages/login";
import PostForm from "./pages/post-form";
import HomePage from "./pages/home";
import PostViewPage from "./pages/post-view";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/create-post" element={<PostForm />} />
        <Route path="/posts/:postId" element={<PostViewPage />} />
      </Route>
    </Routes>
  );
}
