export interface UserForm {
    name: string;
    employeeId: string;
    email: string;
    phoneNumber: string;
    role: string;
}
export const  initialUserData =  {
    name: "",
    employeeId:"",
    email: "",
    phoneNumber: "",
    role: "",
}
export interface ErrorForm {
    name: string;
    employeeId: string;
    email: string;
    phoneNumber: string;
    role: string;
}
export const  initialErrorData:ErrorForm =  {
    name: "",
    employeeId:"",
    email: "",
    phoneNumber: "",
    role: "",
}



export const UserDataMetaConfig  = {
    name: {
        label: "Name",
        type: "text",
        placeholder: "Enter full name",
    },
    employeeId: {
        label: "Employee ID",
        type: "text",
        placeholder: "Enter employee ID",
    },
    email: {
        label: "Email",
        type: "email",
        placeholder: "Enter email address",
    },
    phoneNumber: {
        label: "Phone Number",
        type: "tel",
        placeholder: "Enter 10-digit phone number",
    },
    role: {
        label: "Role",
        type: "select",
        placeholder: "Select role",
        options: [
            { label: "Security", value: "security" },
            { label: "Receptionist", value: "reception" },
        ],
    },
};


