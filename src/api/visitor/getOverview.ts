import axiosInstance from "../axiosInstance";
import dayjs from "dayjs";

// type VisitorPayload = {
//     visitorType: string;
//     visitorAddressOrCompany: string;
//     purposeOfVisit: string;
//     whomToMeet: string;
//     status: string;
//     department: string;
//     subDepartment: string;
//   };

export const getOverview = async (dateRange: [Date, Date] | null): Promise<any> => {
  const from = dateRange ? dayjs(dateRange[0]).format("YYYY-MM-DD") : "";
  const to = dateRange ? dayjs(dateRange[1]).format("YYYY-MM-DD") : "";
  
    const res = await axiosInstance.post(
      `visitor-overview?from=${from}&to=${to}`
    );
  
    return res.data;
  };
  
