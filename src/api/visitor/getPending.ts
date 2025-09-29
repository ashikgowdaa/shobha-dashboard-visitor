import axiosInstance from "../axiosInstance";

type GetVisitorProps = {
    
  page?: number;
  pageSize?: number;
};

export const getPendingVisitor = async ({ page, pageSize }: GetVisitorProps = {}) => {
  const params = new URLSearchParams();

  if (page !== undefined) params.append('page', page.toString());
  if (pageSize !== undefined) params.append('pageSize', pageSize.toString());

  const url = params.toString() ? `pending-visitor?${params.toString()}` : `pending-visitor`;

  const res = await axiosInstance.get(url);
  return res.data;
};
