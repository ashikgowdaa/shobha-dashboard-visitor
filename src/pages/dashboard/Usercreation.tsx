import React, { useState } from "react";
import InputComponent from "../../components/UI/Inputcomponent";
import SelectComponent from "../../components/UI/SelectComponent";
import { initialErrorData, initialUserData, UserDataMetaConfig, type ErrorForm, type UserForm } from "../../constant/usermetaData";
import ButtonComponent from "../../components/UI/ButtonComponent";
import { userValidation } from "../../constant/zod/user.validation.schema";
import { createUser } from "../../api/auth/createUser";
import { useToast } from "../../context/hooks/ToastContextProvider";

const Usercreation = () => {
    const { showToast } = useToast();
    const [userData, setUserData] = useState<UserForm>(initialUserData);
    const [error, setError] = useState<ErrorForm>(initialErrorData);

    const handleSubmit = async () => {
        try {
            const validtionStatus = userValidation.safeParse(userData);
            if (!validtionStatus.success) {
                const fieldErrors = validtionStatus.error.flatten().fieldErrors;
                const formattedErrors = Object.fromEntries(
                    Object.entries(fieldErrors).map(([key, value]) => [key, value?.[0] || ""])
                ) as Record<keyof UserForm, string>;
                console.log(fieldErrors)
                setError(formattedErrors);
                return;
            }
            const response = await createUser(userData);
            if (response) {
                showToast('User Created Successfully', 'success');
                setUserData(initialUserData)
            }
        } catch (error) {
            console.log(error)
        }
    };

    return (
        <>
            <div className="text-2xl my-4  font-semibold" >User Creation</div>
            <div className="flex  flex-wrap bg-white gap-2 p-4 rounded-lg">
                {Object.entries(UserDataMetaConfig).map(([field, meta]) => {

                    return (
                        <React.Fragment key={field}>
                            {meta.type === "select" && "options" in meta ? (
                                <div className="w-full lg:w-[23%]  ">
                                    <SelectComponent
                                        placeholder={meta.placeholder}
                                        label={meta.label}
                                        value={userData[field as keyof UserForm]}
                                        handleChange={(value) => {
                                            setUserData((prev) => ({
                                                ...prev,
                                                [field as keyof UserForm]: value,
                                            }));
                                            setError((prev) => ({
                                                ...prev,
                                                [field]: ""
                                            }));
                                        }}
                                        options={meta?.options}
                                        error={error[field as keyof ErrorForm]}
                                    />
                                </div>
                            ) : (
                                <div className="w-full lg:w-[23%]">
                                    <InputComponent
                                        name={field}
                                        label={meta.label}
                                        type={meta.type}
                                        placeholder={meta.placeholder}
                                        value={userData[field as keyof UserForm]}
                                        onChange={(e) => {

                                            setUserData((prev) => ({
                                                ...prev,
                                                [field as keyof UserForm]: e.target.value,
                                            }))
                                            setError((prev) => ({
                                                ...prev,
                                                [field]: ""
                                            }))
                                        }}
                                        error={error[field as keyof ErrorForm]}
                                    />
                                </div>
                            )}
                        </React.Fragment>
                    );
                })}

            </div>
            <ButtonComponent label="Submit" onClick={handleSubmit} className="mt-4 mb-4 text-sm" />
        </>
    )
}

export default Usercreation