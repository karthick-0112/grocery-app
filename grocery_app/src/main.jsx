import React from "react";
import ReactDom from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";

let root = ReactDom.createRoot(document.getElementById("root"));
root.render(
    <BrowserRouter>
    <AuthProvider>
    <CartProvider>
        <App/>
    </CartProvider>
    </AuthProvider>
    </BrowserRouter>
)