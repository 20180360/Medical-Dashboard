import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./locales/i18n";
import App from "./App";
import "./index.css";
import i18n from "./locales/i18n";
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
 

const queryClient = new QueryClient();

document.documentElement.dir =
  i18n.language === "ar" ? "rtl" : "ltr";
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
);
