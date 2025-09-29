import React from "react";

type AccordionSkeletonProps = {
  items?: number;
};

const AccordionSkeleton: React.FC<AccordionSkeletonProps> = ({ items = 3 }) => {
  return (
    <div className="w-full animate-pulse space-y-4">
      {Array.from({ length: items }).map((_, idx) => (
        <div
          key={idx}
          className="border border-gray-200 rounded-lg overflow-hidden bg-white"
        >
          {/* Accordion Header */}
          <div className="flex items-center justify-between p-4 bg-gray-100">
            <div className="h-5 w-1/3 bg-gray-300 rounded"></div>
            <div className="h-4 w-4 bg-gray-300 rounded-full"></div>
          </div>

          {/* Accordion Body */}
          <div className="p-4 space-y-2">
            <div className="h-4 w-full bg-gray-200 rounded"></div>
            <div className="h-4 w-5/6 bg-gray-200 rounded"></div>
            <div className="h-4 w-2/3 bg-gray-200 rounded"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AccordionSkeleton;
