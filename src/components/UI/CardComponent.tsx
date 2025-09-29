import type { ReactElement } from "react";


type cardProps = {
    key: string;
    Icon: ReactElement,
    label: string,
    count: number
}
const CardComponent = ({ key, Icon, count, label }: cardProps) => {
    return (
        <div key={key} className="bg-white rounded-lg shadow p-4 flex justify-between items-center">
            <div className="flex flex-col gap-2">
                <div className="text-gray-500 text-xs lg:text-lg font-semibold text-shadow-gray-400">{label}</div>
                <div className="text-gray-900 text-2xl lg:text-3xl font-bold">{count}</div>
            </div>
            <div className="h-8 w-8 md:h-12 md:w-12 md:p-0 rounded-full flex justify-center items-center shadow text-xs theme-bg-gold p-2">{Icon}</div>
        </div>
    )
}

export default CardComponent