import axiosInstance from "../axiosInstance";
type loginProps = {
    email: string
}
export const loginUser = async ({ email }: loginProps) => {
    const res = await axiosInstance.post(`user-login`, { email });
    return res.data;
};
