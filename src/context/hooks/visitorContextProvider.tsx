import { createContext, useContext } from "react";
import type { VisitorFormContextType } from "../VisitorFormContext";
export const VisitorFormContext = createContext<VisitorFormContextType | undefined>(undefined);

export const useVisitorForm = (): VisitorFormContextType => {
    const context = useContext(VisitorFormContext);
    if (!context) {
      throw new Error("useVisitorForm must be used within a VisitorFormProvider");
    }
    return context;
  };