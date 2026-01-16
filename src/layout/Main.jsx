import Products from "../pages/Products";
import Home from "../pages/Home";
import Contact from "../pages/Contact";
import Cart from "../pages/Cart";
import { Route, Routes } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Login from "../pages/Login";

const Main = () => {
  const { user } = useAuth();
  return (
    <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/contact" element={<Contact />} />
        {user ? (
          <>
            <Route path="/cart" element={<Cart />} />
          </>
        ) : (
          <>
            <Route path="/login" element={<Login />} />
          </>
        )}
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </main>
  );
};

export default Main;
