import axiosInstance from "../axiosInstance";

type VisitorPayload = {
    visitorType: string;
    visitorAddressOrCompany: string;
    purposeOfVisit: string;
    whomToMeet: string;
    status: string;
    department: string;
    subDepartment: string;
  };
  
export const updateVisitor = async ({
    id,
    payload,
  }: {
    id: string;
    payload: VisitorPayload;
  }): Promise<any> => {
    const res = await axiosInstance.post(`visitor/${id}`, payload);
    return res.data;
  };
