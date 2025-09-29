import { ChevronLeft, ChevronRight, FolderClock } from "lucide-react";
import React, { useState, useEffect } from "react";
import TableSkeleton from "../../skeleton/TableSkeleton";
import ButtonComponent from "../ButtonComponent";
import { exportTableData } from "../../../utils/export";
import { useToast } from "../../../context/hooks/ToastContextProvider";
import ReusableDateRangePicker from "../ReusableDateRangePicker";
import SearchComponent from "../SearchComponent";

type ColumnType<T> = {
  key: keyof T;
  title: string;
  render?: (value: any, record: T) => React.ReactNode;
};


interface TableComponentProps<T> {
  columns: ColumnType<T>[];
  data: T[];
  total: number;
  title: string;
  totalPages: number;
  onPaginationChange: (page: number, pageSize: number, filter: any) => void;
  loading: boolean;
  onRowClick?: (row: any) => void
}

const TableComponent = <T extends { id?: any, status?: any }>({
  columns,
  data,
  loading,
  totalPages,
  onPaginationChange,
  onRowClick,
  title = "",
}: TableComponentProps<T>) => {

  const renderCellValue = (value: unknown): React.ReactNode => {
    if (value === null || value === undefined) {
      return "";
    }
    if (
      typeof value === "string" ||
      typeof value === "number" ||
      typeof value === "boolean"
    ) {
      return String(value);
    }
    if (React.isValidElement(value)) {
      return value;
    }
    return String(value);
  };

  const { showToast } = useToast();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [filter, setFilter] = useState<{
    date: [Date, Date] | null;
    filterStatus: boolean;
    searchTerm: string;
  }>({
    date: null,
    filterStatus: false,
    searchTerm: ""
  });

  useEffect(() => {
    onPaginationChange(page, pageSize, filter);
  }, [page, pageSize, filter, filter.searchTerm]);

  const handleRefresh = () => {
    setFilter((prev) => ({
      ...prev,
      date: null,
      filterStatus: false,
      searchTerm: ""
    }));
  }

  const handleSearch = (value: string) => {
    setFilter((prev) => ({
      ...prev,
      searchTerm: value
    }))
  }

  const handleRowClick = (row: any) => {
    if (onRowClick) {
      onRowClick(row)
    }
  }

  return (
    <>
      <div className="flex  justify-between gap-2 flex-col items-center md:flex-row">
        <div className="w-full md:w-1/2 flex gap-2 items-start">
          <SearchComponent value={filter.searchTerm} className="" onChange={handleSearch} />
          {/* {
                        searchTerm && (

                            <ButtonComponent label={"Refresh"} className="text-xs" onClick={handleRefresh} />
                        )
                    } */}
        </div>
        <div className=" flex items-center flex-col  justify-between gap-2 md:justify-start md:items-center md:flex-row w-full md:gap-4">
          <ReusableDateRangePicker
            className="w-full md:min-w-md"
            // label="Select Date Range"
            value={filter.date ?? null}   // ensures either [Date, Date] or null
            onChange={(range: [Date, Date] | null) => {
              setFilter((prev) => ({
                ...prev,
                date: range,
                filterStatus: !!range // true if range selected, false if null
              }));
            }}
            // error={!filter.date ? "Date range is required" : ""}
            placeholder="Choose a date range"
            // format="dd MMM yyyy hh:mm aa" // optional custom format
            showMeridiem
          />
          <div className="flex justify-end gap-2  w-full md:justify-start md:gap-4">
            {
              filter.filterStatus && (

                <ButtonComponent
                  className="text-xs"
                  label="Refresh"
                  onClick={() =>
                    handleRefresh()
                  }
                />
              )
            }


            <ButtonComponent
              label="Export CSV"
              onClick={() => {
                if (data && data.length === 0) {
                  return showToast("No data to export", "error")
                }
                exportTableData(
                  "csv",
                  columns.map(col => ({
                    title: col.title,
                    dataIndex: (col.key as string) ?? "", // map key → dataIndex
                  })),
                  data,
                  "visitor_report"
                );
              }
              }
              className="text-xs"
            />

          </div>

        </div>
        {/* Page size selector */}
        <div className="flex justify-center items-center gap-4">
          {/* <label className="mr-2 text-sm text-gray-600">Rows per page:</label> */}
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1); // reset to first page
            }}
            className=" rounded px-4 py-1 text-sm bg-white shadow font-semibold"
          >
            {[5, 10, 20, 50, 100].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          <div className="flex gap-2 items-center my-4">
            <button
              className={`h-8 w-8 text-center bg-white  flex justify-center items-center text-sm shadow rounded-full ${page === 1 ? "cursor-not-allowed" : "cursor-pointer"
                } `}
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              disabled={page === 1}
            >
              <ChevronLeft color="#000" />
            </button>

            {/* Page Numbers */}
            <div className="flex gap-1">
              {[...Array(totalPages)].map((_, i) => {
                const pageNum = i + 1;
                const showPage =
                  pageNum === 1 ||
                  pageNum === totalPages ||
                  (pageNum >= page - 1 && pageNum <= page + 1);

                if (showPage) {
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setPage(pageNum)}
                      className={`h-8 w-8 text-center flex justify-center items-center text-sm  rounded-full ${page === pageNum
                        ? "theme-bg-dark-50 text-white"
                        : "bg-white font-semibold"
                        }`}
                    >
                      {pageNum}
                    </button>
                  );
                } else if (
                  (pageNum === page - 2 && page > 3) ||
                  (pageNum === page + 2 && page < totalPages - 2)
                ) {
                  return <span key={`dots-${pageNum}`}>...</span>;
                }

                return null;
              })}
            </div>

            <button
              className={`h-8 w-8 text-center bg-white flex justify-center items-center text-sm  rounded-full disabled:opacity-50 ${page === totalPages || totalPages === 0
                ? "cursor-not-allowed"
                : "cursor-pointer"
                }`}
              onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={page === totalPages || totalPages === 0}
            >
              <ChevronRight />
            </button>
          </div>
        </div>

        {/* Page navigation */}
      </div>
      {loading ? (
        <TableSkeleton rows={6} columns={columns.length} />
      ) : data && data.length === 0 ? (
        <div className="h-full text-2xl w-full justify-center items-center flex min-h-96 bg-white rounded-lg">
          <FolderClock strokeWidth={1} size={64} />
          No Data
        </div>
      ) : (
        <div className="bg-white p-4 rounded-lg">
          <div className="mb-4">
            <label className="font-semibold text-2xl">{title}</label>
          </div>
          <div className="w-full overflow-x-auto">
            <div className="flex flex-col gap-4 min-w-[calc(300px*columns.length)]">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    {columns.map((col) => (
                      <th
                        key={String(col.key)}
                        className={`text-gray-600  text-start text-xs md:text-[1rem] py-4 font-medium p-2 border-b border-gray-300 min-w-[130px] md:min-w-[200px] bg-gray-50
                    ${col.key === "visitorName" ? "sticky left-0 z-1 " : ""}`}
                      >
                        {col.title}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.map((row, rowIndex) => (
                    <tr
                      key={rowIndex}
                      className={` ${row.status === "pending"
                        ? "bg-yellow-100 border-yellow-400"
                        : ""
                        }
                    ${row.status === "approved" ? "bg-green-200" : ""}
                    ${row.status === "rejected" ? "bg-red-200" : ""}
                        ${row.status === "checkout" ? "bg-blue-400" : ""}
                    `}
                    >
                      {columns.map((col) => (
                        <td
                          key={String(col.key)}
                          className={`relative cursor-pointer text-gray-800 text-xs md:text-[0.95rem] font-medium p-2 border-b border-gray-100 min-w-[130px] md:min-w-[200px] h-18
                        ${col.key === "visitorName"
                              ? "sticky left-0 z-1  bg-white shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]"
                              : "border-b-2 border-gray-300"
                            }
                      `}
                          onClick={() => handleRowClick(row)}
                        >

                          {col.render
                            ? col.render(row[col.key], row)
                            : renderCellValue(row[col.key])
                          }

                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TableComponent;
