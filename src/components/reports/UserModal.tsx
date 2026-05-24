import { X } from "lucide-react";
import type { Modal, User } from "../../types/user";
import { useTranslation } from "react-i18next";



const UserModal = ({
  user,
  onClose,
}: Modal) => {

  const { t } = useTranslation();

  return (
<div
  className="fixed inset-0 flex items-center justify-center z-50 p-6"
  style={{
    background: "rgba(15, 23, 42, 0.15)",
    backdropFilter: "blur(6px)",
  }}
>

  <div className="bg-white w-full max-w-md rounded-2xl border border-gray-100 shadow-2xl overflow-hidden">

    {/* HEADER */}
    <div className="px-7 pt-6 pb-5 border-b border-gray-100 flex items-start justify-between gap-4">

      <div className="flex items-center gap-4">

        <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-700 text-sm font-medium flex-shrink-0">
          {user.firstName[0]}
          {user.lastName[0]}
        </div>

        <div>
          <h2 className="text-base font-medium text-gray-800">
            {user.firstName} {user.lastName}
          </h2>

          <p className="text-xs text-gray-400 mt-0.5">
            {t("modal.patient")} ID #{user.id} ·{" "}
            {t("modal.medicalReport")}
          </p>
        </div>

      </div>

      <button
        onClick={onClose}
        className="w-8 h-8 rounded-lg border border-gray-100 bg-gray-50 hover:bg-gray-100 text-gray-400 hover:text-gray-600 flex items-center justify-center transition-colors flex-shrink-0"
      >
        <X size={15} />
      </button>

    </div>

    {/* BODY */}
    <div className="px-7 py-6 grid grid-cols-2 gap-3">

      <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
        <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest mb-1.5">
          {t("modal.age")}
        </p>

        <p className="text-sm font-medium text-gray-800">
          {user.age} {t("modal.years")}
        </p>
      </div>

      <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
        <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest mb-1.5">
          {t("modal.gender")}
        </p>

        <span
          className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
            user.gender === "male"
              ? "bg-blue-50 text-blue-700"
              : "bg-pink-50 text-pink-700"
          }`}
        >
          {user.gender}
        </span>
      </div>

      <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 col-span-2">
        <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest mb-1.5">
          {t("modal.email")}
        </p>

        <p className="text-sm font-medium text-gray-800 break-all">
          {user.email}
        </p>
      </div>

      <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 col-span-2">
        <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest mb-1.5">
          {t("modal.phone")}
        </p>

        <p className="text-sm font-medium text-gray-800 tabular-nums">
          {user.phone}
        </p>
      </div>

    </div>

    {/* FOOTER */}
    <div className="px-7 pb-6 flex items-center justify-end gap-2">

      <button
        onClick={onClose}
        className="px-5 py-2 rounded-lg border border-gray-100 bg-gray-50 hover:bg-gray-100 text-sm font-medium text-gray-500 transition-colors"
      >
        {t("modal.close")}
      </button>

    </div>

  </div>

</div>
  );
};

export default UserModal;