import { Eye, Download } from "lucide-react";
import type { Table } from "../../types/user";
import { useTranslation } from "react-i18next";


const ReportsTable = ({
  users,
  onView,
  onDownload,
}: Table) => {
  const { t } = useTranslation();
  return (
  <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">

  {/* TABLE */}
  <div className="hidden md:block overflow-x-auto">
    <table className="w-full min-w-[700px]">

      <thead className="bg-gray-50">
        <tr>
          {[
            t("table.headers.id"),
            t("table.headers.patient"),
            t("table.headers.age"),
            t("table.headers.gender"),
            t("table.headers.email"),
            t("table.headers.phone"),
            t("table.headers.actions"),
          ].map((h) => (
            <th
              key={h}
              className="px-4 py-3 text-left text-[11px] font-medium uppercase tracking-widest text-gray-400 border-b border-gray-100"
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {users.map((user) => (
          <tr key={user.id} className="border-b border-gray-50 hover:bg-gray-50/60 transition-colors">

            <td className="px-4 py-3 text-xs font-medium text-gray-400">
              #{user.id}
            </td>

            <td className="px-4 py-3">
              <p className="font-medium text-sm text-gray-800">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-[11px] text-gray-400 mt-0.5">{t("table.patientProfile")}</p>
            </td>

            <td className="px-4 py-3 text-sm text-gray-700">{user.age}</td>

            <td className="px-4 py-3">
              <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                user.gender === "male"
                  ? "bg-blue-50 text-blue-700"
                  : "bg-pink-50 text-pink-700"
              }`}>
                {t(`table.${user.gender}`)}
              </span>
            </td>

            <td className="px-4 py-3 text-xs text-gray-500">{user.email}</td>

            <td className="px-4 py-3 text-xs text-gray-500 tabular-nums">{user.phone}</td>

            <td className="px-4 py-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onView(user)}
                  className="w-8 h-8 rounded-lg border border-gray-100 bg-blue-50 hover:bg-blue-100 text-blue-600 flex items-center justify-center transition-colors"
                >
                  <Eye size={15} />
                </button>
                <button
                  onClick={() => onDownload(user)}
                  className="w-8 h-8 rounded-lg border border-gray-100 bg-gray-50 hover:bg-gray-100 text-gray-500 flex items-center justify-center transition-colors"
                >
                  <Download size={15} />
                </button>
              </div>
            </td>

          </tr>
        ))}
      </tbody>

    </table>
  </div>

  {/* CARDS — */}
  <div className="md:hidden divide-y divide-gray-50">
    {users.map((user) => (
      <div key={user.id} className="p-4 hover:bg-gray-50/60 transition-colors">

        {/* Top row */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-medium text-gray-300">#{user.id}</span>
              <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium ${
                user.gender === "male"
                  ? "bg-blue-50 text-blue-700"
                  : "bg-pink-50 text-pink-700"
              }`}>
                {t(`table.${user.gender}`)}
              </span>
            </div>
            <p className="font-medium text-sm text-gray-800 mt-1">
              {user.firstName} {user.lastName}
            </p>
            <p className="text-[11px] text-gray-400 mt-0.5">{t("table.patientProfile")}</p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <button
              onClick={() => onView(user)}
              className="w-8 h-8 rounded-lg border border-gray-100 bg-blue-50 hover:bg-blue-100 text-blue-600 flex items-center justify-center transition-colors"
            >
              <Eye size={14} />
            </button>
            <button
              onClick={() => onDownload(user)}
              className="w-8 h-8 rounded-lg border border-gray-100 bg-gray-50 hover:bg-gray-100 text-gray-500 flex items-center justify-center transition-colors"
            >
              <Download size={14} />
            </button>
          </div>
        </div>

        {/* Details */}
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-gray-50 rounded-lg px-3 py-2">
            <p className="text-[9px] font-medium text-gray-400 uppercase tracking-widest mb-0.5">
              {t("table.headers.age")}
            </p>
            <p className="text-xs font-medium text-gray-700">{user.age}</p>
          </div>
          <div className="bg-gray-50 rounded-lg px-3 py-2">
            <p className="text-[9px] font-medium text-gray-400 uppercase tracking-widest mb-0.5">
              {t("table.headers.phone")}
            </p>
            <p className="text-xs font-medium text-gray-700 tabular-nums">{user.phone}</p>
          </div>
          <div className="bg-gray-50 rounded-lg px-3 py-2 col-span-2">
            <p className="text-[9px] font-medium text-gray-400 uppercase tracking-widest mb-0.5">
              {t("table.headers.email")}
            </p>
            <p className="text-xs font-medium text-gray-700 break-all">{user.email}</p>
          </div>
        </div>

      </div>
    ))}
  </div>

</div>
  );
};

export default ReportsTable;