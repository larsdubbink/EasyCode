import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home"
import Login from "./pages/Login";
import Register from "./pages/Register";
import Main from "./pages/Main";
import Account from "./pages/Account"
import Languages from "./pages/Languages";
import Shop from "./pages/Shop";
import Friends from "./pages/Friends";
import Admin from "./pages/Admin";
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/welcome" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Main />} />
        <Route path="/account" element={<Account />} />
        <Route path="/languages" element={<Languages />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/friends" element={<Friends />} />
        <Route path="/ec-admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  )
}