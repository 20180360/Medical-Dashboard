import type { Filter } from "../../types/user";


const inputClass =
  "h-12 px-4 rounded-2xl border border-gray-300 bg-gray-50 outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500";

const SearchFilters = ({
  search,
  setSearch,
  gender,
  setGender,
  mobile,
  setMobile,
  ageFrom,
  setAgeFrom,
  ageTo,
  setAgeTo,
  resetFilters,
}: Filter) => {
  return (
    <div className="bg-white border rounded-3xl p-6 shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <input
          type="text" 
          placeholder="Patient Name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={inputClass}
        />

        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          className={inputClass}
        >
          <option value="">Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        <input
          type="text"
          placeholder="Mobile"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          className={inputClass}
        />

        <input
          type="number"
          placeholder="Age From"
          value={ageFrom}
          onChange={(e) => setAgeFrom(e.target.value)}
          className={inputClass}
        />

        <input
          type="number"
          placeholder="Age To"
          value={ageTo}
          onChange={(e) => setAgeTo(e.target.value)}
          className={inputClass}
        />
      </div>

      <button
        onClick={resetFilters}
        className="mt-6 bg-gray-200 hover:bg-gray-300 px-6 py-3 rounded-2xl transition"
      >
        Reset
      </button>
    </div>
  );
};
export default SearchFilters;