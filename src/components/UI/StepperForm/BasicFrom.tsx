import InputComponent from "../Inputcomponent";
import { useVisitorForm } from "../../../context/hooks/visitorContextProvider";
import { visitorMetaConfig } from "../../../constant/visitorMetaData";
import ReusableDatePicker from "../DateComponent";
import dayjs from "dayjs";
import SelectComponent from "../SelectComponent";

const BasicForm = () => {
    const { visitorData, updateVisitorData, updateError, errors  } = useVisitorForm();
    const sectionKey = "basicForm" as const;
    const sectionFields = visitorMetaConfig[sectionKey];
 

    return (
        <>
            <div className="flex flex-col gap-4 lg:flex-row lg:flex-wrap">
                {Object.entries(sectionFields).map(([field, meta]) => {
                    const isOtherField = field.endsWith("Other");
                    const relatedSelectField = isOtherField ? field.replace("Other", "") : null;
                    if (
                        isOtherField &&
                        visitorData[sectionKey][relatedSelectField as keyof typeof visitorData[typeof sectionKey]] !== "other"
                    ) {
                        return null;
                    }

                    return (
                        <div key={field} className="w-full lg:w-[48%]">
                            {
                            meta.type === "date" && field !== "checkOutTime" ? (
                  
                                <ReusableDatePicker
                                label={meta.label}
                                placeholder={meta.placeholder}
                                value={
                                  visitorData[sectionKey][field as keyof typeof visitorData[typeof sectionKey]]
                                    ? dayjs(visitorData[sectionKey][field as keyof typeof visitorData[typeof sectionKey]]).toDate() // 👈 convert to Date
                                    : null
                                }
                                onChange={(value) => {
                                  updateVisitorData(
                                    sectionKey,
                                    field,
                                    value ? value.toISOString() : "", // Rsuite gives Date
                                    meta.type
                                  );
                                  updateError(sectionKey, field, "");
                                }}
                                error={errors?.[sectionKey][field as keyof typeof errors[typeof sectionKey]]}
                              />
                              
                            ) :

                                meta.type === "select" && "options" in meta ? (
                                    <SelectComponent
                                        placeholder={meta.placeholder}
                                        label={meta.label}
                                        value={visitorData[sectionKey][field as keyof typeof visitorData[typeof sectionKey]]}
                                        handleChange={(value) => {
                                            updateVisitorData(sectionKey, field, value, meta.type);
                                            if (value !== "other") {
                                                updateVisitorData(sectionKey, `${field}Other`, "", meta.type); // clear if not other
                                            }
                                            updateError(sectionKey, field, "");
                                        }}
                                        options={meta?.options}
                                        error={errors?.[sectionKey][field as keyof typeof errors[typeof sectionKey]]}
                                    />
                                )

                                    : (

                                        field !== "checkOutTime" && (
                                            <InputComponent
                                                name={field}
                                                label={meta.label}
                                                type={meta.type}
                                                placeholder={meta.placeholder}
                                                value={visitorData[sectionKey][field as keyof typeof visitorData[typeof sectionKey]]}
                                                onChange={(e) => {
                                                    updateVisitorData(sectionKey, field, e.target.value, meta.type);
                                                    updateError(sectionKey, field, "");
                                                }}
                                                error={errors?.[sectionKey][field as keyof typeof errors[typeof sectionKey]]}
                                            />
                                        )
                                    )}
                        </div>
                    );
                })}
            </div>

        </>
    );
};

export default BasicForm;
