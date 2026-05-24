import { FileText, KeyRound, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import i18n from "../../locales/i18n";
import { useTranslation } from "react-i18next";

const Navbar = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
<header className="sticky top-0 z-50 h-16 bg-white/90 backdrop-blur-sm border-b border-gray-100">
  <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">

    {/* Left */}
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
        <FileText size={15} className="text-blue-600" />
      </div>
      <div>
      <h1 className="text-base font-semibold text-gray-900 leading-tight">
  {t("navbar.title")}
</h1>

<p className="text-[11px] text-gray-400 leading-tight">
  {t("navbar.dashboard")}
</p>
      </div>
    </div>

    {/* Right */}
    <div className="flex items-center gap-2">

      <button
        onClick={() => i18n.changeLanguage(i18n.language === "en" ? "ar" : "en")}
        className="h-8 w-8 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 text-[12px] font-medium text-gray-600 transition-colors"
      >
        {i18n.language === "en" ? "AR" : "EN"}
      </button>

      <button
        onClick={() => navigate("/change-password")}
        className="h-8 px-3 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 text-[12px] font-medium text-gray-600 transition-colors flex items-center gap-1.5"
      >
        <KeyRound size={13} />
{t("navbar.changePassword")}      
</button>

      <button
        onClick={logout}
        className="h-8 px-3 rounded-lg border border-red-100 bg-red-50 hover:bg-red-100 text-[12px] font-medium text-red-600 transition-colors flex items-center gap-1.5"
      >
        <LogOut size={13} />
        {t("navbar.logout")}
      </button>

    </div>
  </div>
</header>
  );
};

export default Navbar;