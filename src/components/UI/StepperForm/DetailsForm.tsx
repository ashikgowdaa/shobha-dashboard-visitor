// import InputComponent from '../Inputcomponent'
// import { useVisitorForm } from '../../../context/hooks/visitorContextProvider';
// import { visitorMetaConfig } from '../../../constant/visitorMetaData';
// import SelectComponent from '../SelectComponent';
// import ReusableDatePicker from '../DateComponent';
// import React from 'react';
// import dayjs from 'dayjs';


// const DetailsForm = () => {

//     const { visitorData, errors, updateVisitorData, updateError } = useVisitorForm();
//     const sectionKey = "detailsForm" as const;
//     const sectionFields = visitorMetaConfig[sectionKey];

//     return (
//         <>
//             <div className="flex flex-col gap-4">

//                 {Object.entries(sectionFields).map(([field, meta]) => {
//                     const isOtherField = field.endsWith("Other");
//                     const relatedSelectField = isOtherField ? field.replace("Other", "") : null;
//                     if (isOtherField && visitorData[sectionKey][relatedSelectField as keyof typeof visitorData[typeof sectionKey]] !== "other") {
//                         return null;
//                     }

//                     return (
//                         <React.Fragment key={field}>
//                             {meta.type === "select" && "options" in meta ? (
//                                 <SelectComponent
//                                     placeholder={meta.placeholder}
//                                     label={meta.label}
//                                     value={visitorData[sectionKey][field as keyof typeof visitorData[typeof sectionKey]]}
//                                     handleChange={(value) => {
//                                         updateVisitorData(sectionKey, field, value, meta.type);
//                                         if (value !== "other") {
//                                             updateVisitorData(sectionKey, `${field}Other`, "", meta.type); // clear if not other
//                                         }
//                                         updateError(sectionKey, field, "");
//                                     }}
//                                     options={meta?.options}
//                                     error={errors?.[sectionKey][field as keyof typeof errors[typeof sectionKey]]}
//                                 />
//                             )
//                              : meta.type === "date" ? (
//                                 <ReusableDatePicker
//                                     showTime={true}
//                                     label={meta.label}
//                                     placeholder={meta.placeholder}
//                                     value={
//                                         visitorData[sectionKey][field as keyof typeof visitorData[typeof sectionKey]]
//                                             ? dayjs(visitorData[sectionKey][field as keyof typeof visitorData[typeof sectionKey]])
//                                             : null
//                                     }
//                                     onChange={(value) => {
//                                         updateVisitorData(sectionKey, field, value ? value.toISOString() : "", meta.type);
//                                         updateError(sectionKey, field, "");
//                                     }}
//                                     error={errors?.[sectionKey][field as keyof typeof errors[typeof sectionKey]]}
//                                 />
//                             ) : (
//                                 <InputComponent
//                                     name={field}
//                                     label={meta.label}
//                                     type={meta.type}
//                                     placeholder={meta.placeholder}
//                                     value={visitorData[sectionKey][field as keyof typeof visitorData[typeof sectionKey]]}
//                                     onChange={(e) => {
//                                         updateVisitorData(sectionKey, field, e.target.value, meta.type);
//                                         updateError(sectionKey, field, "");
//                                     }}
//                                     error={errors?.[sectionKey][field as keyof typeof errors[typeof sectionKey]]}
//                                 />
//                             )}
//                         </React.Fragment>
//                     );
//                 })}


//             </div>
//         </>
//     )
// }

// export default DetailsForm