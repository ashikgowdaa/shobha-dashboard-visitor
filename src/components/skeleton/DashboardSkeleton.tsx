
const DashboardSkeleton = () => {
    return (
        <div>
            {/* Cards skeleton */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[...Array(4)].map((_, idx) => (
                    <div
                        key={idx}
                        className="bg-white p-4 rounded-lg shadow animate-pulse flex flex-col gap-4"
                    >
                        <div className="h-8 w-8 bg-gray-300 rounded-full"></div>
                        <div className="h-4 w-3/4 bg-gray-300 rounded"></div>
                        <div className="h-6 w-1/2 bg-gray-200 rounded"></div>
                    </div>
                ))}
            </div>

            {/* Charts skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                {[...Array(2)].map((_, idx) => (
                    <div
                        key={idx}
                        className="bg-white w-full p-4 rounded-lg shadow animate-pulse flex flex-col gap-4 min-h-96"
                    >
                        <div className="h-6 w-1/3 bg-gray-300 rounded "></div>
                        <div className="h-64 w-full bg-gray-200 rounded"></div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DashboardSkeleton;
