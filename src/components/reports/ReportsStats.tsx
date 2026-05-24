import { Filter, Layers, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { Stats } from "../../types/user";


const ReportsStats = ({
  totalUsers,
  filteredUsers,
  currentPage,
}: Stats) => {
  const { t } = useTranslation();
  return (
<div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">

  {/* TOTAL USERS */}
  <div className="bg-white border border-gray-100 rounded-xl p-5 flex items-center justify-between">
    <div>
      <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">
        {t("stats.totalUsers")}
      </p>
      <h3 className="text-3xl font-medium text-blue-700 mb-1">
        {totalUsers}
      </h3>
      <p className="text-xs text-gray-400">{t("stats.registeredUsers")}</p>
    </div>
    <div className="w-11 h-11 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
      <Users size={20} />
    </div>
  </div>

  {/* FILTERED USERS */}
  <div className="bg-white border border-gray-100 rounded-xl p-5 flex items-center justify-between">
    <div>
      <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">
       {t("stats.filteredUsers")}
      </p>
      <h3 className="text-3xl font-medium text-emerald-700 mb-1">
        {filteredUsers}
      </h3>
      <p className="text-xs text-gray-400">{t("stats.matchingFilters")}</p>
    </div>
    <div className="w-11 h-11 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
      <Filter size={20} />
    </div>
  </div>

  {/* CURRENT PAGE */}
  <div className="bg-white border border-gray-100 rounded-xl p-5 flex items-center justify-between">
    <div>
      <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">
        {t("stats.currentPage")}
      </p>
      <h3 className="text-3xl font-medium text-amber-700 mb-1">
        {currentPage}
      </h3>
      <p className="text-xs text-gray-400">{t("stats.activePage")}</p>
    </div>
    <div className="w-11 h-11 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600">
      <Layers size={20} />
    </div>
  </div>

</div>
  );
};

export default ReportsStats;