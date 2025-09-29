import React from "react";

type TableSkeletonProps = {
  rows?: number;
  columns?: number;
};

const TableSkeleton: React.FC<TableSkeletonProps> = ({
  rows = 5,
  columns = 5,
}) => {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden animate-pulse">
      <div className="p-4 border-b">
        <div className="h-6 w-1/4 bg-gray-300 rounded"></div>
      </div>
      <table className="w-full">
        <thead>
          <tr>
            {Array.from({ length: columns }).map((_, colIndex) => (
              <th key={colIndex} className="p-4">
                <div className="h-4 w-20 bg-gray-300 rounded"></div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <tr key={rowIndex} className="border-t">
              {Array.from({ length: columns }).map((_, colIndex) => (
                <td key={colIndex} className="p-4">
                  <div className="h-4 w-full bg-gray-200 rounded"></div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="p-4 border-t flex justify-end">
        <div className="h-4 w-32 bg-gray-300 rounded"></div>
      </div>
    </div>
  );
};

export default TableSkeleton;
