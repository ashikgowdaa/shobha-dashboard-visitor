import axiosInstance from "../axiosInstance";
import dayjs from "dayjs";

type GetCheckoutProps = {
  page?: number;
  pageSize?: number;
  dateRange?: [Date, Date] | null; // allow null
};

export const getCheckout = async ({ page, pageSize, dateRange }: GetCheckoutProps = {}) => {
  const params = new URLSearchParams();

  if (page !== undefined) params.append("page", page.toString());
  if (pageSize !== undefined) params.append("pageSize", pageSize.toString());
  const from = dateRange ? dayjs(dateRange[0]).format("YYYY-MM-DD") : "";
  const to = dateRange ? dayjs(dateRange[1]).format("YYYY-MM-DD") : "";
  
  if (dateRange && dateRange[0] && dateRange[1]) {
    params.append("from", from);
    params.append("to", to);
  }
  

  const url = params.toString() ? `checkout?${params.toString()}` : `checkout`;

  const res = await axiosInstance.get(url);
  return res.data;
};
