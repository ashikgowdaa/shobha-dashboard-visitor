import axiosInstance from "../axiosInstance";

type UpdateStatusPayload = {
  status: string;
  checkOutTime:string
};

export const updateVisitorStatus = async ({
  id,
  payload,
}: {
  id: string;
  payload: UpdateStatusPayload;
}): Promise<any> => {
  const res = await axiosInstance.post(`/checkout/${id}`, payload);
  return res.data;
};
