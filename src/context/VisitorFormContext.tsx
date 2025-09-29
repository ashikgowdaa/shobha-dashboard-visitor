// context/VisitorFormContext.tsx
import { useState, type ReactNode  , useEffect} from "react";
import type { ErrorState, VisitorFormData } from "../constant/visitorMetaData";
import { VisitorFormContext } from "./hooks/visitorContextProvider";
import dayjs from "dayjs";

const initialVisitorData: VisitorFormData = {
  basicForm: {
    visitorName: "",
    phoneNumber: "",
    email: "",
    numberOfAccompanyingVisitors: "",
    badgeNumber: "",
    checkInTime: "",
    checkOutTime: "",
    department: "",
    subDepartment: "",
    departmentOther: "",
    purposeOfVisit: "",
    visitorAddressOrCompany: "",
    purposeOfVisitOther: "",
    whomToMeet:  "",
  },
  visitorForm: {
    visitorType: "",
    visitorAddressOrCompany: "",
    whomToMeet: "",
    purposeOfVisit: "",
    visitorTypeOther: "",
    purposeOfVisitOther: ""

  },
  candidateForm: {
    visitorName: "",
    visitorAddressOrCompany: "",
    purposeOfVisit: "",
    purposeOfVisitOther: "",
    phoneNumber: "",
    badgeNumber: "",
    checkInTime: "",  
    checkOutTime: "",
  },
  // detailsForm: {


  // },
  status: {
    status: "pending"
  }
};

const initialError: ErrorState = {
  basicForm: {
    visitorName: "",
    phoneNumber: "",
    email: "",
    numberOfAccompanyingVisitors: "",
    badgeNumber: "",
    checkInTime: "",
    checkOutTime: "",
  },
  visitorForm: {
    visitorType: "",
    visitorAddressOrCompany: "",
    purposeOfVisit: "",
    whomToMeet: "",
  },
  candidateForm: {
    visitorName: "",
    purposeOfVisit: "",
    purposeOfVisitOther: "",
    phoneNumber: "",
    checkInTime: "",  
    checkOutTime: "",
  },
  detailsForm: {
    department: "",
    subDepartment: "",
  },
}

export interface VisitorFormContextType {
  visitorData: VisitorFormData;
  errors: typeof initialError;
  updateVisitorData: (
    section: keyof VisitorFormData,
    field: string,
    value: string | number,
    type?: string
  ) => void;
  updateError: (
    section: keyof typeof initialError,
    fieldOrFields: unknown,
    errorMessage?: string
  ) => void;
  resetVisitorData: () => void;
  updateEntireVisitorData: (visitorData: VisitorFormData) => void;
  updateCheckInTime:(value:string) => void
}


export const VisitorFormProvider = ({ children }: { children: ReactNode }) => {
  const [visitorData, setVisitorData] = useState(initialVisitorData);
  const [errors, setErrors] = useState<ErrorState>(initialError);

  const updateVisitorData = (
    section: keyof VisitorFormData,
    field: string,
    value: string | number,
    type?: string
  ) => {
    console.log(type)
    setVisitorData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };
  useEffect(() => {
    const interval = setInterval(() => {
      updateCheckInTime(dayjs().format("YYYY-MM-DDTHH:mm"));
    }, 1000); // update every second

    return () => clearInterval(interval); // cleanup on unmount
  }, []);


  const updateError = (
    section: keyof typeof initialError,
    fieldOrFields: any,
    errorMessage?: string
  ) => {
    setErrors((prev) => {
      if (typeof fieldOrFields === 'string') {
        return {
          ...prev,
          [section]: {
            ...prev[section],
            [fieldOrFields]: errorMessage,
          }
        };
      } else {
        return {
          ...prev,
          [section]: {
            ...prev[section],
            ...fieldOrFields,
          }
        };
      }
    });
  };

  const updateEntireVisitorData = (visitorData: VisitorFormData) => {
    setVisitorData(visitorData);
  };

  const resetVisitorData = () => {
    setVisitorData(initialVisitorData);
    setErrors(initialError)
  };

  const updateCheckInTime = (value: string) => {
    setVisitorData((prev) => ({
      ...prev,
      basicForm: {
        ...prev.basicForm,
        checkInTime: value,
      },
      candidateForm: {
        ...prev.candidateForm,
        checkInTime: value,
      },
    }));
  };
  

  return (
    <VisitorFormContext.Provider
      value={{ visitorData, updateError, errors, updateVisitorData, resetVisitorData, updateEntireVisitorData , updateCheckInTime}}
    >
      {children}
    </VisitorFormContext.Provider>
  );
};


