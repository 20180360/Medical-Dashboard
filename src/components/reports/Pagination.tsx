import { ChevronLeft, ChevronRight } from "lucide-react"
import { useTranslation } from "react-i18next";
type Props = {
  currentPage: number;
  totalPages: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
};

const Pagination = ({
  currentPage,
  totalPages,
  setCurrentPage,
}: Props) => {
  
  const getPages = () => {
    const pages: (number | "...")[] = [];

    const delta = 2;

    const start = Math.max(1, currentPage - delta);
    const end = Math.min(totalPages, currentPage + delta);

    if (start > 1) pages.push(1);
    if (start > 2) pages.push("...");

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < totalPages - 1) pages.push("...");
    if (end < totalPages) pages.push(totalPages);

    return pages;
  };
const { t } = useTranslation();
  return ( 
   <div className="flex items-center gap-1.5">

  {/* Prev */}
  <button
    onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
    disabled={currentPage === 1}
    className="h-8 px-3 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 text-[12px] font-medium text-gray-500 hover:text-gray-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1"
  >
    <ChevronLeft size={13} />
    {t("pagination.prev")}
  </button>

  {/* Pages */}
  {getPages().map((page, i) =>
    page === "..." ? (
      <span key={i} className="w-8 h-8 flex items-center justify-center text-[12px] text-gray-300">
        ···
      </span>
    ) : (
      <button
        key={i}
        onClick={() => setCurrentPage(page)}
        className={`w-8 h-8 rounded-lg border text-[12px] font-medium transition-colors ${
          currentPage === page
            ? "border-blue-100 bg-blue-50 text-blue-700"
            : "border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-gray-700"
        }`}
      >
        {page}
      </button>
    )
  )}

  {/* Next */}
  <button
    onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
    disabled={currentPage === totalPages}
    className="h-8 px-3 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 text-[12px] font-medium text-gray-500 hover:text-gray-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1"
  >
   {t("pagination.next")}
    <ChevronRight size={13} />
  </button>

</div>
  );
};

export default Pagination;