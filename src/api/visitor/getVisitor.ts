import axiosInstance from "../axiosInstance";
import dayjs from "dayjs";
type GetVisitorProps = {

  page?: number;
  pageSize?: number;
  filter?: any
};

export const getVisitor = async ({ page, pageSize, filter }: GetVisitorProps = {}) => {
  const params = new URLSearchParams();


  const fromDate = filter?.date ? dayjs(filter?.date[0]).format("YYYY-MM-DD") : "";
  const toDate = filter?.date ? dayjs(filter?.date[1]).format("YYYY-MM-DD") : "";
  const search = filter?.searchTerm

  if (page !== undefined) params.append("page", page.toString());
  if (pageSize !== undefined) params.append("pageSize", pageSize.toString());

  if (fromDate) params.append("fromDate", fromDate);
  if (toDate) params.append("toDate", toDate);
  if (search) params.append("search", search);


  const url = params.toString() ? `visitor?${params.toString()}` : `visitor`;
  const res = await axiosInstance.get(url);
  return res.data;
};
