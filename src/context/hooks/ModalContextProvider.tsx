import { createContext, useContext } from "react";
import type { ModalContextType } from "../ModalContext";

export const ModalContext = createContext<ModalContextType | undefined>(undefined);


export const useModal = (): ModalContextType => {
    const context = useContext(ModalContext);
    if (!context) {
        throw new Error("useModal must be used within a ModalProvider");
    }
    return context;
};