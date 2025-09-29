
const ChartSkeleton = () => {
  return (
    <div className="w-full max-w-xl p-4 border rounded-lg shadow animate-pulse bg-white">
      {/* Title placeholder */}
      <div className="h-6 w-1/3 bg-gray-300 rounded mb-4"></div>

      {/* Chart area placeholder */}
      <div className="h-64 w-full bg-gray-200 rounded"></div>

      {/* Legend placeholder */}
      <div className="flex gap-4 mt-4">
        <div className="h-4 w-16 bg-gray-300 rounded"></div>
        <div className="h-4 w-16 bg-gray-300 rounded"></div>
        <div className="h-4 w-16 bg-gray-300 rounded"></div>
      </div>
    </div>
  );
};

export default ChartSkeleton;
