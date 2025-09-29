import axiosInstance from "../axiosInstance";
type registerProps = {
    name: string;
    employeeId: string;
    email: string;
    phoneNumber: string;
    role: string;

}
export const createUser = async ({ email, name, employeeId, phoneNumber, role }: registerProps) => {
    const res = await axiosInstance.post(`user`, { email, name, employeeId, phoneNumber, role });
    return res.data;
};
