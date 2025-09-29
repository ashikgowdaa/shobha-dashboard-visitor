import { ChevronDown, ChevronUp } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

type AccordionProps = {
    title: string;
    children: React.ReactNode;
    updateData: () => void
    resetAccordion?: number;
    status?: string
};

const Accordion: React.FC<AccordionProps> = ({ title, children, updateData, resetAccordion, status }) => {
    const [isOpen, setIsOpen] = useState(false);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setIsOpen(false);
    }, [resetAccordion]);

    const handleOpen = () => {
        setIsOpen(!isOpen)
        updateData()
    }


    return (
        <div className="rounded-md bg-white mt-4 mb-2 p-2 transition-all duration-300 ease-in-out relative">
            <span className={`absolute top-[-5px] text-[0.6rem] px-2 rounded font-semibold text-white      ${status === 'approved' || status === "visitorInside" ? 'bg-green-600' : ''}
              ${status === 'pending' ? 'bg-yellow-600' : ''}
              ${status === 'checkout' ? 'bg-blue-400' : ''}
              ${status === 'rejected' ? 'bg-red-600' : ''}`} >{status?.toLocaleUpperCase()}</span>
            <button
                onClick={() => handleOpen()}
                className={`w-full flex cursor-pointer justify-between items-center p-2 text-left ${isOpen ? "border-b-2 border-gray-300" : ""}`}
            >
                <span className="font-medium">{title}</span>
                <span className="cursor-pointer bg-gray-800 text-white rounded-full p-2">
                    {isOpen ? <ChevronUp /> : <ChevronDown />}
                </span>
            </button>

            <div
                ref={contentRef}
                className="overflow-hidden transition-all duration-300 ease-in-out"
                style={{
                    maxHeight: isOpen ? contentRef.current?.scrollHeight : 0,
                    opacity: isOpen ? 1 : 0,
                    transform: isOpen ? "translateY(0)" : "translateY(-12px)",
                }}
            >
                <div className="px-2 pb-4 pt-2 mb-16">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default Accordion;
