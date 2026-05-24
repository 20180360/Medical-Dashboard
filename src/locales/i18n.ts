import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import enNavbar from "./en/navbar.json";
import arNavbar from "./ar/navbar.json";
import arFilter from "./ar/filter.json"
import enFilter from "./en/filter.json"
import enStats from "./en/stats.json";
import arStats from "./ar/stats.json";
import enTable from "./en/table.json";
import arTable from "./ar/table.json";
import enPagination from "./en/pagination.json";
import arPagination from "./ar/pagination.json";
import enModal from "./en/modal.json";
import arModal from "./ar/modal.json";
import enChangePassword from "./en/changePassword.json";
import arChangePassword from "./ar/changePassword.json";
import arLogin from "./ar/login.json";
import enLogin from "./en/login.json";
import arForgotPassword from "./ar/forgotPassword.json";
import enForgotPassword from "./en/forgotPassword.json";


const resources = {
  en: {
    translation: {
       navbar: enNavbar,
       filters: enFilter,
       stats: enStats,
       table: enTable,
       pagination: enPagination,
        modal: enModal,
        changePassword: enChangePassword,
          login: enLogin,
           forgotPassword: enForgotPassword,
    },
  },
  ar: {
    translation: {
        navbar: arNavbar,
        filters: arFilter,
         stats: arStats,
         table: arTable,
         pagination: arPagination,
          modal: arModal,
          changePassword: arChangePassword,
            login: arLogin,
             forgotPassword: arForgotPassword,
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

i18n.on("languageChanged", (lng) => {
  document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
});

export default i18n;