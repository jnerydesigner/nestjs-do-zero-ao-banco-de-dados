import Home from "@/pages/home";
import Login from "@/pages/login";
import { Route, Routes } from "react-router";

export const RouteApp = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/home" element={<Home />} />
    </Routes>
  );
};
