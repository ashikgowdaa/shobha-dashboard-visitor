import dayjs from "dayjs";

interface DetailsProps {
  row: Record<string, any>; // or a proper interface if you know the shape
}

const DetailsPage = ({ row }: DetailsProps) => {
  // keys to hide (like MongoDB metadata)
  const hiddenKeys = ["__v", "_id"];

  return (
<div className="w-full flex flex-col gap-4 overflow-y-auto h-[75vh] mt-4  ">
  {Object.entries(row)
    .filter(([key]) => !hiddenKeys.includes(key))
    .map(([key, value]) => {
      if (
        key.toLowerCase().includes("time") ||
        key.toLowerCase().includes("date") ||
        key.toLowerCase().includes("created") ||
        key.toLowerCase().includes("updated")
      ) {
        value = value ? dayjs(value).format("YYYY-MM-DD HH:mm:ss") : "—";
      }

      if (value === "" || value === null) value = "—";

      return (
        <div
          key={key}
          className="relative flex gap-2 p-3 border border-gray-200 rounded"
        >
          <span className="absolute top-[-5px]  left-2 font-normal capitalize text-xs bg-white px-1">
            {key}:
          </span>
          <span className="text-xs">{value.toString()}</span>
        </div>
      );
    })}
</div>

  );
};

export default DetailsPage;
