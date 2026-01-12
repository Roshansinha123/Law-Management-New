import React from "react";

const DataRender = ({ item, column, index }) => {
  if (column?.render) {
    return column?.render(item, index);
  }
  return item?.[column?.key] || "";
};

const DataTable = ({
  columns = [],
  data = [],
  totalRecords = 0,
  onPageChange,
  limit = 10,
  title = false,
  idName = "",
  moveBack = 0,
  onSearch,
  NoDataPlaceholder = "",
}) => {
  const hasData = Array.isArray(data) && data.length > 0;

  return (
    <div>
      <div className="max-w-full overflow-x-auto rounded-lg bg-white">
        <table className="w-full table-auto">
          <thead className="bg-[#2B4B65] text-white">
            <tr className="text-left">
              {columns
                ?.filter((column) => column)
                ?.map((column, index) => (
                  <th
                    key={index}
                    className="py-4 px-4 text-xs font-plusjakarta font-medium border-b border-r border-gray-200 text-center"
                  >
                    {column?.title}
                  </th>
                ))}
            </tr>
          </thead>

          <tbody>
            {!hasData && (
              <tr>
                <td
                  colSpan={columns?.length}
                  className="py-4 px-4 text-black text-sm text-center h-56"
                >
                  {NoDataPlaceholder || "No data found."}
                </td>
              </tr>
            )}
            {hasData &&
              data.map((item, index) => (
                <tr key={index} className="hover:bg-gray-100">
                  {columns
                    ?.filter((column) => column)
                    ?.map((column, columnIndex) => (
                      <td
                        key={columnIndex}
                        className="py-4 px-4 border-b border-r border-gray-200 truncate text-sm font-medium text-center text-black"
                      >

                        <DataRender item={item} column={column} index={index} />
                      </td>
                    ))}
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
