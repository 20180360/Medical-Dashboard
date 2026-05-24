
import { ChevronDown, Phone, RotateCcw, Search, User, Users } from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";
import type { Props } from "../../types/user";

const ReportsFilters = ({
  patientName,
  setPatientName,
  gender,
  setGender,
  mobile,
  setMobile,
  ageFrom,
  setAgeFrom,
  ageTo,
  setAgeTo,
  onReset,
  setCurrentPage,
}: Props) => {

  const handleChange = (
    setter: React.Dispatch<
      React.SetStateAction<string>
    >,
    value: string
  ) => {
    setter(value);

    setCurrentPage(1);
  };
const { t } = useTranslation();
  return (
    
<div className="bg-gray-50 border border-gray-200 p-7 shadow-sm">

  {/* HEADER */}
  <div className="py-5">
<p className="text-l text-black-400 mt-0.5">
  {t("filters.header")}
</p>
</div>

  <div className="h-px bg-gray-100 mb-5 " />

  {/* FIELDS */}
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 ">

    {/* Patient Name */}
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] font-medium text-black uppercase tracking-widest">
<label className="text-[10px] font-medium text-black uppercase tracking-widest">
  {t("filters.patientName")}
</label>
      </label>
      <div className="relative">
        <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none" />
        <input
          type="text"
placeholder={t("filters.placeholders.patientName")}
          value={patientName}
          onChange={(e) => handleChange(setPatientName, e.target.value)}
          className="w-full h-[38px] pl-8 pr-3 rounded-lg border border-gray-200 bg-gray-50 text-[13px] text-gray-700 placeholder-gray-300 outline-none focus:border-blue-300 focus:bg-white focus:ring-[3px] focus:ring-blue-50 transition-all"
        />
      </div>
    </div>

    {/* Gender */}
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] font-medium text-black uppercase tracking-widest">
        <label>{t("filters.gender")}</label>

      </label>
      <div className="relative">
        <Users size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none" />
        <select
          value={gender}
          onChange={(e) => handleChange(setGender, e.target.value)}
          className="w-full h-[38px] pl-8 pr-8 rounded-lg border border-gray-200 bg-gray-50 text-[13px] text-gray-700 outline-none focus:border-blue-300 focus:bg-white focus:ring-[3px] focus:ring-blue-50 transition-all appearance-none cursor-pointer"
        >
          <option value="">  {t("filters.allGenders")}</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none" />
      </div>
    </div>

    {/* Mobile */}
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] font-medium text-black uppercase tracking-widest">
        <label>{t("filters.mobile")}</label>

      </label>
      <div className="relative">
        <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none" />
        <input
          type="text"
placeholder={t("filters.placeholders.mobile")}
          value={mobile}
          onChange={(e) => handleChange(setMobile, e.target.value)}
          className="w-full h-[38px] pl-8 pr-3 rounded-lg border border-gray-200 bg-gray-50 text-[13px] text-gray-700 placeholder-gray-300 outline-none focus:border-blue-300 focus:bg-white focus:ring-[3px] focus:ring-blue-50 transition-all"
        />
      </div>
    </div>

    {/* Age From */}
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] font-medium text-black uppercase tracking-widest">
<label>{t("filters.ageFrom")}</label>
      </label>
      <input
        type="number"
        placeholder={t("filters.minAge")}
        value={ageFrom}
        onChange={(e) => handleChange(setAgeFrom, e.target.value)}
        className="h-[38px] px-3 rounded-lg border border-gray-200 bg-gray-50 text-[13px] text-gray-700 placeholder-gray-300 outline-none focus:border-blue-300 focus:bg-white focus:ring-[3px] focus:ring-blue-50 transition-all"
      />
    </div>

    {/* Age To */}
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] font-medium text-black uppercase tracking-widest">
<label>{t("filters.ageTo")}</label>      
</label>
      <input
        type="number"
placeholder={t("filters.maxAge")}
        value={ageTo}
        onChange={(e) => handleChange(setAgeTo, e.target.value)}
        className="h-[38px] px-3 rounded-lg border border-gray-200 bg-gray-50 text-[13px] text-gray-700 placeholder-gray-300 outline-none focus:border-blue-300 focus:bg-white focus:ring-[3px] focus:ring-blue-50 transition-all"
      />
    </div>

  </div>

  {/* FOOTER */}
  <div className="flex items-center gap-2 mt-5">

    <button
      onClick={onReset}
      className="h-9 px-4 rounded-lg border border-gray-200 bg-blue-200 hover:bg-gray-100 text-[13px] font-medium text-gray-500 transition-colors flex items-center gap-1.5"
    >
      <RotateCcw size={13} />
      {t("filters.reset")}
    </button>
  </div>

</div>
  );
};

export default ReportsFilters;