import type { VisitorPayload } from "../../components/UI/StepperForm/StepperForm";
import axiosInstance from "../axiosInstance";

export const postVisitor= async ( payload :VisitorPayload) => {
    const res = await axiosInstance.post(`visitor`, payload);
    return res.data;
  };
  