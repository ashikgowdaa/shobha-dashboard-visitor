import React, {
    useState,
    useCallback,
    type ReactNode,
} from "react";
import { ModalContext } from "./hooks/ModalContextProvider";
import { X } from "lucide-react";

export type ModalPosition = "center" | "top" | "full";

export type ModalContextType = {
    isOpen: boolean;
    openModal: (content: ReactNode, position?: ModalPosition , ) => void;
    closeModal: () => void;
};

type ModalProviderProps = {
    children: ReactNode;
};

export const ModalProvider: React.FC<ModalProviderProps> = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [modalContent, setModalContent] = useState<ReactNode>(null);
    const [modalPosition, setModalPosition] = useState<ModalPosition>("center");

    const openModal = useCallback(
        (content: ReactNode, position: ModalPosition = "center" ) => {
            setModalContent(content);
            setModalPosition(position);
            setIsOpen(true);

        },
        []
    );

    const closeModal = useCallback(() => {
        setIsOpen(false);
        setModalContent(null);
    }, []);

    // Dynamic position styles
    const positionClasses = {
        center: "flex items-center justify-center",
        top: "flex justify-center items-start pt-10",
        full: "flex items-center justify-center", // can add full sizing below
    };

    const modalSizeClasses =
        modalPosition === "full"
            ? "w-[90vw] h-[100vh]"
            : "max-w-3xl w-full";

    return (
        <ModalContext.Provider value={{ isOpen, openModal, closeModal }}>
            {children}

            {isOpen && (
                <div
                    className={`fixed inset-0 z-50 px-4 ${positionClasses[modalPosition]}`}
                >
                    <div
                        className="absolute inset-0 bg-[#0000007e] opacity-"
                    ></div>

                    <div
                        className={`bg-white rounded-lg shadow-lg z-10 p-2 py-4 relative ${modalSizeClasses}`}
                    >
                        <div className=" top-2 right-2 shadow cursor-pointer absolute h-8 w-8 flex theme-bg-dark-50 rounded-full justify-center items-center"    onClick={closeModal}>
                            <X color="#fff"/>
                        </div>
                        <div className="py-4">

                        {modalContent}
                        </div>
                    </div>
                </div>
            )}
        </ModalContext.Provider>
    );
};
