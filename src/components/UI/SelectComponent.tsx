import React, { type ReactElement } from "react";
import { Select } from "antd";

type Option = {
    label: string | ReactElement;
    value: string;
};

type Props = {
    value: string | number | any;
    handleChange: (value: string) => void;
    options: Option[];
    placeholder?: string;
    label?: string;
    theme?: "black" | "white"
    error?: string
    disabled?: boolean
};

const SelectComponent: React.FC<Props> = ({
    options,
    disabled,
    placeholder,
    error,
    handleChange,
    label,
    theme = "white",
    value
}) => (
    <>
        <div className="w-full mb-4  flex flex-col gap-1 ">
            {label && <label className="text-sm font-semibold">{label}</label>}
            <Select
                disabled={disabled}
                showSearch
                allowClear={false}
                  placeholder={placeholder}
                value={value}
                optionFilterProp="label"
                onChange={handleChange}
                //   onSearch={handleChange}
                className={`${theme === "black" ? "black-select" : ""} w-full h-full min-h-10`}
                dropdownClassName={`${theme === "black" ? "black-select-dropdown" : ""
                    }`}
                dropdownStyle={{
                    backgroundColor: theme === "black" ? "#18191b" : "#fff",
                    color: theme === "black" ? "#fff" : "#000",
                }}
                options={[
                    { label: placeholder, value: "" }, // empty string option
                    ...options
                  ]}            />

            {error && <p className="text-red-500 text-xs font-semibold">{error}</p>}

        </div>
    </>
);

export default SelectComponent;
