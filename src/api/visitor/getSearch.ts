import axiosInstance from "../axiosInstance";
import dayjs from "dayjs";

type GetSearchProps = {
  search: string;
  page?: number;
  pageSize?: number;
  filter?: any;
  dateRange?: [Date, Date] | null; // allow null
};

export const getSearch = async ({
  search,
  page = 1,
  pageSize = 10,
  filter,
  dateRange
}: GetSearchProps): Promise<any> => {
    const from = dateRange ? dayjs(dateRange[0]).format("YYYY-MM-DD") : "";
    const to = dateRange ? dayjs(dateRange[1]).format("YYYY-MM-DD") : "";
  const res = await axiosInstance.get(`search`, {
    params: {
      search,
      page,
      pageSize,
      from,
      to,
      ...filter
    }
  });
  return res.data;
};
