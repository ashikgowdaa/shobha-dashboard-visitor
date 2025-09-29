import React, { useEffect, useState } from "react";
import Accordion from "../../components/UI/Accordion";
import ButtonComponent from "../../components/UI/ButtonComponent";
import { ChevronLeft, ChevronRight, FolderClock } from "lucide-react";
import type { VisitorPayload } from "../../components/UI/StepperForm/StepperForm";
import {
    visitorMetaConfig,
    type VisitorFormData,
} from "../../constant/visitorMetaData";
import InputComponent from "../../components/UI/Inputcomponent";
import { useVisitorForm } from "../../context/hooks/visitorContextProvider";
import SelectComponent from "../../components/UI/SelectComponent";
import { updateVisitor } from "../../api/visitor/updateVisitor";
import { useToast } from "../../context/hooks/ToastContextProvider";
import AccordionSkeleton from "../../components/skeleton/Accordionskeleton";
import ReusableDatePicker from "../../components/UI/DateComponent";
import dayjs from 'dayjs';
import { getCheckout } from "../../api/visitor/getCheckout";
import { updateVisitorStatus } from "../../api/visitor/updateCheckout";
import SearchComponent from "../../components/UI/SearchComponent";
import { getSearch } from "../../api/visitor/getSearch";
import ReusableDateRangePicker from "../../components/UI/ReusableDateRangePicker";



const SecurityPendingRequest = () => {
    const { showToast } = useToast();
    const { resetVisitorData } = useVisitorForm();
    const today = new Date();

    const [data, setData] = useState<any>({
        data: [],
        total: 0,
        totalPages: 0,
    });
    const [loading, setLoading] = useState(false);

    const [pagination, setPagination] = useState({
        page: 1,
        pageSize: 5,

    });

    const [searchTerm, setSearchTerm] = useState("");

    const [resetAccordion, setResetAccordion] = useState(0);

    const [filter, setFilter] = useState<{
        date: [Date, Date] | null;
        filterActive: boolean;
    }>({
        date: null,
        filterActive: false
    });
    const {
        visitorData,
        updateVisitorData,
        updateEntireVisitorData,
        updateError,
        errors,
    } = useVisitorForm();
    const sectionKey1 = "basicForm" as const;
    const sectionKey2 = "visitorForm" as const;
    // const sectionKey3 = "detailsForm" as const;
    useEffect(() => {
        const handlePaginationChange = async () => {
            const page = pagination.page;
            const pageSize = pagination.pageSize;
            const dateRange = filter?.date ?? [today , today]
            setResetAccordion((prev) => prev + 1); // This will trigger accordion close
            const response = await getCheckout({ page, pageSize ,dateRange});
            setData({
                data: response?.data,
                total: response.total,
                totalPages: response?.totalPages,
            });
        };
        handlePaginationChange();
    }, [pagination.page, pagination.pageSize , filter.date]);

    const fetchData = async () => {
        try {
            setLoading(true);
            const dateRange = filter?.date ?? [today , today]
            const response = await getCheckout({dateRange});
            if (response) {
                setData({
                    data: response?.data,
                    total: response.total,
                    totalPages: response?.totalPages,
                });
                setLoading(false);
            }
        } catch (error) {
            console.log(error);
        }
        finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        resetVisitorData()
        fetchData();
    }, []);


    // const handleCheckout = () =>{

    // }

    const handleUpdate = async (item: VisitorPayload) => {
        const id = item._id || "";
        const payload = {
            status: item.status,
            department: visitorData.basicForm.department,
            subDepartment: visitorData.basicForm.subDepartment,
            visitorName: visitorData.basicForm.visitorName,
            phoneNumber: visitorData.basicForm.phoneNumber,
            email: visitorData.basicForm.email,
            numberOfAccompanyingVisitors: visitorData.basicForm.numberOfAccompanyingVisitors,
            visitorType: visitorData.visitorForm.visitorType,
            visitorAddressOrCompany: visitorData.visitorForm.visitorAddressOrCompany,
            purposeOfVisit: visitorData.visitorForm.purposeOfVisit,
            whomToMeet: visitorData.visitorForm.whomToMeet,
            badgeNumber: visitorData.basicForm.badgeNumber,
            checkInTime: visitorData.basicForm.checkInTime,
            checkOutTime: visitorData.basicForm.checkOutTime,
            purposeOfVisitOther: visitorData.visitorForm.purposeOfVisitOther,
            departmentOther: visitorData.basicForm.departmentOther,
            visitorTypeOther: visitorData.basicForm.departmentOther
        };
        const response = await updateVisitor({ id, payload });
        if (response) {
            showToast(`Visitor Updated successful!`, "success");
        }
        setResetAccordion((prev) => prev + 1);
        fetchData();
    };

    const handleDataUpdate = (item: VisitorPayload) => {
        const updateVisitorData: VisitorFormData = {
            basicForm: {
                visitorName: item?.visitorName,
                phoneNumber: item.phoneNumber,
                email: item?.email || "",
                numberOfAccompanyingVisitors: item.numberOfAccompanyingVisitors,
                badgeNumber: item?.badgeNumber,
                checkInTime: item.checkInTime,
                checkOutTime: item.checkOutTime ? item.checkOutTime : dayjs().toISOString(),
                department: item.department,
                departmentOther: item.departmentOther || "",
                subDepartment: item.subDepartment,
                purposeOfVisit: "",
                visitorAddressOrCompany: "",
                purposeOfVisitOther: "",
                whomToMeet: "",
            },
            visitorForm: {
                visitorType: item.visitorType,
                visitorTypeOther: item.visitorTypeOther || "",
                visitorAddressOrCompany: item.visitorAddressOrCompany,
                purposeOfVisit: item.purposeOfVisit,
                purposeOfVisitOther: item.purposeOfVisitOther || "",
                whomToMeet: item.whomToMeet,
            },
            candidateForm: {
                visitorName: item?.visitorName,
                phoneNumber: item.phoneNumber,
                // email: item?.email || "",
                badgeNumber: item?.badgeNumber || "",
                checkInTime: item.checkInTime,
                checkOutTime: item.checkOutTime ? item.checkOutTime : dayjs().toISOString(),
                visitorAddressOrCompany: item.visitorAddressOrCompany,
                purposeOfVisit: item.purposeOfVisit,
                purposeOfVisitOther: item.purposeOfVisitOther || "",
            },

            status: {
                status: item?.status || "pending",
            },
        };
        console.log(updateVisitorData)
        updateEntireVisitorData(updateVisitorData);
    };

    const handleCheckout = async (item: VisitorPayload, status: string) => {
        const id = item._id || "";
        const payload = {
            status: status,
            checkOutTime: visitorData.basicForm.checkOutTime,
        };
        const response = await updateVisitorStatus({ id, payload });
        if (response) {
            showToast(`Visitor Updated successful!`, "success");
        }
        setResetAccordion((prev) => prev + 1);
        fetchData();
    }

    if (loading) {
        return <AccordionSkeleton />;
    }





    const handleSearch = async (value: string) => {
        setSearchTerm(value)
        setFilter((prev)=>({
            ...prev,
            filterActive:true
           }))
           const page = pagination.page;
           const pageSize = pagination.pageSize;
           const dateRange = filter?.date ?? [today , today]
        const response = await getSearch({ search: value , page, pageSize ,dateRange });
        if (response) {
            setData({
                data: response?.data,
                total: response.total,
                totalPages: response?.totalPages,
            });
            setLoading(false);
        }
    };

    const handleRefresh = () => {
        setSearchTerm("")
        setFilter((prev)=>({
            ...prev,
            date:null,
            filterActive:false
           }))

    }


    return (
        <>
            <div className="flex flex-col md:flex-row items-center justify-end  gap-2 mt-4">
                <div className="w-full md:w-1/2 flex gap-2">
                    <SearchComponent value={searchTerm} className="" onChange={handleSearch} />
                    {/* {
                        searchTerm && (

                            <ButtonComponent label={"Refresh"} className="text-xs" onClick={handleRefresh} />
                        )
                    } */}
                </div>
                <div className="w-full md:w-1/2  gap-2 ">
                    <ReusableDateRangePicker
                        // label="Select Date Range"
                        value={filter?.date}
                        onChange={(range) => {
                            console.log(range)
                            setFilter((prev) => ({
                                ...prev,
                                date: range,
                                filterActive: true
                            }));
                        }}
                        // error={!filter.date ? "Date range is required" : ""}
                        placeholder="Choose a date range"
                        // format="dd MMM yyyy hh:mm aa" // optional custom format
                        showMeridiem
                    />
                </div>
                <div className="flex justify-end md:justify-start w-full">

                    {
                        filter?.filterActive && (

                            <ButtonComponent label={"Refresh"} className="text-xs" onClick={handleRefresh} />
                        )
                    }
                </div>

                <div className="flex  items-center justify-end w-full gap-4">

                    <div>
                        <select
                            value={pagination.pageSize}
                            onChange={(e) => {
                                setPagination((prev) => ({
                                    ...prev,
                                    pageSize: Number(e.target.value),
                                    page: 1,
                                }));
                            }}
                            className=" rounded px-4 py-1 text-sm bg-white"
                        >
                            {[5, 10, 20, 50, 100].map((size) => (
                                <option key={size} value={size}>
                                    {size}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex gap-2 items-center my-4">

                        <button
                            className={`h-8 w-8 text-center bg-white  flex justify-center items-center text-sm shadow rounded-full ${pagination.page === 1 ? "cursor-not-allowed" : "cursor-pointer"} `}
                            onClick={() =>
                                setPagination((prev) => ({
                                    ...prev,
                                    page: Math.max(prev.page - 1, 1),
                                }))
                            }
                            disabled={pagination.page === 1}
                        >
                            <ChevronLeft />
                        </button>

                        <div className="flex gap-1">
                            {[...Array(data?.totalPages)].map((_, i) => {
                                const pageNum = i + 1;
                                const showPage =
                                    pageNum === 1 ||
                                    pageNum === data?.totalPages ||
                                    (pageNum >= pagination.page - 1 &&
                                        pageNum <= pagination.page + 1);

                                if (showPage) {
                                    return (
                                        <button
                                            key={pageNum}
                                            onClick={() =>
                                                setPagination((prev) => ({
                                                    ...prev,
                                                    page: pageNum,
                                                }))
                                            }
                                            className={`h-8 w-8 text-center font-semibold flex justify-center items-center text-sm  rounded-full ${pagination.page === pageNum
                                                ? "bg-blue-500 text-white"
                                                : "bg-white"
                                                }`}
                                        >
                                            {pageNum}
                                        </button>
                                    );
                                } else if (
                                    (pageNum === pagination.page - 2 && pagination.page > 3) ||
                                    (pageNum === pagination.page + 2 &&
                                        pagination.page < data?.totalPages - 2)
                                ) {
                                    return <span key={`dots-${pageNum}`}>...</span>;
                                }

                                return null;
                            })}
                        </div>

                        <button
                            className={`h-8 w-8 text-center bg-white  flex justify-center items-center text-sm shadow rounded-full ${pagination.page === data?.totalPages || data?.totalPages === 0 ? "cursor-not-allowed" : "cursor-pointer"} `}
                            onClick={() =>
                                setPagination((prev) => ({
                                    ...prev,
                                    page: Math.min(prev.page + 1, data?.totalPages),
                                }))
                            }
                            disabled={
                                pagination.page === data?.totalPages || data?.totalPages === 0
                            }
                        >
                            <ChevronRight />
                        </button>
                    </div>
                </div>
            </div>
            {

                data?.data?.length === 0 ? <div className="h-full text-2xl w-full justify-center items-center flex min-h-96 bg-white rounded-lg">
                    <FolderClock strokeWidth={1} size={64} />
                    No Data
                </div> :

                    data?.data?.map((item: VisitorPayload) => {
                        return (
                            <Accordion
                                title={item.visitorName}
                                updateData={() => handleDataUpdate(item)}
                                resetAccordion={resetAccordion}
                                status={item?.status === "approved" || item?.status === "pending"  ? "visitorInside" : item?.status }
                            >
                                <div className="flex justify-end gap-4 py-4 ">
                                    <ButtonComponent
                                        label="Update Request"
                                        onClick={() => handleUpdate(item)}
                                        className="theme-bg-dark-100  text-white text-sm px-4 py-1 rounded"
                                    />
                                    <ButtonComponent
                                        label="Checkout"
                                        disabled={visitorData.basicForm.checkOutTime ? false : true}
                                        onClick={() => handleCheckout(item, "checkout")}
                                        className="bg-red-600 hover:bg-red-500 text-white text-sm px-4 py-1 rounded"
                                    />
                                </div>
                                <div className="p-1 space-y-2 text-sm text-gray-700">
                                    <div className="flex flex-col w-full gap-2">
                                        <div className="w-full flex flex-wrap gap-2 ">
                                            {Object.entries(visitorMetaConfig["basicForm"]).map(([field, meta]) => {
                                                const value = visitorData[sectionKey1][field as keyof typeof visitorData[typeof sectionKey1]];
                                                const error = errors?.[sectionKey1][field as keyof typeof errors[typeof sectionKey1]];

                                                const isOtherField = field.endsWith("Other");
                                                const relatedSelectField = isOtherField ? field.replace("Other", "") : null;

                                                // Skip rendering "Other" fields unless related select has "other" selected
                                                if (isOtherField && visitorData[sectionKey1][relatedSelectField as keyof typeof visitorData[typeof sectionKey1]] !== "other") {
                                                    return null;
                                                }

                                                return (
                                                    <React.Fragment key={field}>
                                                        {meta.type === "date" ? (
                                                            <div className="w-full lg:w-[24%]">
                                                                <ReusableDatePicker
                                                                    className=""
                                                                    // disabled={true}
                                                                    label={meta.label}
                                                                    placeholder={meta.placeholder}
                                                                    value={value ? dayjs(value).toDate() : null}
                                                                    onChange={(val) => {
                                                                        updateVisitorData(sectionKey1, field, val ? val.toISOString() : "");
                                                                        updateError(sectionKey1, field, "");
                                                                    }}
                                                                    error={error}
                                                                />
                                                            </div>
                                                        ) : (
                                                            field !== "purposeOfVisit" && field !== "visitorAddressOrCompany" && field !== "whomToMeet" && 
                                                            <div className="w-full lg:w-[24%]">

                                                                <InputComponent
                                                                    name={field}
                                                                    label={meta.label}
                                                                    type={meta.type}
                                                                    placeholder={meta.placeholder}
                                                                    value={value}
                                                                    onChange={(e) => {
                                                                        updateVisitorData(sectionKey1, field, e.target.value);
                                                                        updateError(sectionKey1, field, "");
                                                                    }}
                                                                    error={error}
                                                                />
                                                            </div>
                                                        )}
                                                    </React.Fragment>
                                                );
                                            })}
                                        </div>
                                     
                                        <div className="w-full flex flex-wrap gap-2 ">
                                            {Object.entries(visitorMetaConfig["visitorForm"]).map(([field, meta]) => {
                                                const isOtherField = field.endsWith("Other");
                                                const relatedSelectField = isOtherField ? field.replace("Other", "") : null;

                                                // If it's an "Other" field, only render if related select value is "other"
                                                if (isOtherField && visitorData[sectionKey2][relatedSelectField as keyof typeof visitorData[typeof sectionKey2]] !== "other") {
                                                    return null;
                                                }

                                                return (
                                                    <React.Fragment key={field}>
                                                        {meta.type === "select" && "options" in meta ? (
                                                            <div className="w-full lg:w-[24%]">
                                                                <SelectComponent
                                                                    placeholder={meta.placeholder}
                                                                    label={meta.label}
                                                                    value={visitorData[sectionKey2][field as keyof typeof visitorData[typeof sectionKey2]]}
                                                                    handleChange={(value) => {
                                                                        updateVisitorData(sectionKey2, field, value);

                                                                        // Clear related "Other" field if not 'other'
                                                                        if (value !== "other") {
                                                                            updateVisitorData(sectionKey2, `${field}Other`, "");
                                                                        }
                                                                    }}
                                                                    options={meta?.options}
                                                                    error={errors?.[sectionKey2][field as keyof typeof errors[typeof sectionKey2]]}
                                                                />
                                                            </div>
                                                        ) : (
                                                            <div className="w-full lg:w-[24%]">

                                                                <InputComponent
                                                                    name={field}
                                                                    label={meta.label}
                                                                    type={meta.type}
                                                                    placeholder={meta.placeholder}
                                                                    value={visitorData[sectionKey2][field as keyof typeof visitorData[typeof sectionKey2]]}
                                                                    onChange={(e) => {
                                                                        updateVisitorData(sectionKey2, field, e.target.value);
                                                                        updateError(sectionKey2, field, "");
                                                                    }}
                                                                    error={errors?.[sectionKey2][field as keyof typeof errors[typeof sectionKey2]]}
                                                                />
                                                            </div>
                                                        )}
                                                    </React.Fragment>
                                                );
                                            })}

                                        </div>
                                        {/* <div className="w-full flex flex-wrap gap-2 ">
                                    {Object.entries(visitorMetaConfig["detailsForm"]).map(([field, meta]) => {
                                        const value = visitorData[sectionKey3][field as keyof typeof visitorData[typeof sectionKey3]];
                                        const error = errors?.[sectionKey3][field as keyof typeof errors[typeof sectionKey3]];

                                        const isOtherField = field.endsWith("Other");
                                        const relatedSelectField = isOtherField ? field.replace("Other", "") : null;

                                        // Skip rendering "Other" fields unless related select has "other" selected
                                        if (isOtherField && visitorData[sectionKey3][relatedSelectField as keyof typeof visitorData[typeof sectionKey3]] !== "other") {
                                            return null;
                                        }

                                        return (
                                            <React.Fragment key={field}>
                                                {meta.type === "select" && "options" in meta ? (
                                                      <div className="w-full lg:w-[24%]">

                                                          <SelectComponent
                                                              placeholder={meta.placeholder}
                                                              label={meta.label}
                                                              value={value}
                                                              handleChange={(val) => {
                                                                  updateVisitorData(sectionKey3, field, val);
      
                                                                  // Clear "Other" value if not 'other'
                                                                  if (val !== "other") {
                                                                      updateVisitorData(sectionKey3, `${field}Other`, "");
                                                                  }
                                                              }}
                                                              options={meta?.options}
                                                              error={error}
                                                          />
                                                      </div>
                                                ) : meta.type === "date" ? (
                                                    <div className="w-full lg:w-[24%]">

                                                        <ReusableDatePicker
                                                            showTime={true}
                                                            disabled={true}
                                                            label={meta.label}
                                                            placeholder={meta.placeholder}
                                                            value={value ? dayjs(value) : null}
                                                            onChange={(val) => {
                                                                updateVisitorData(sectionKey3, field, val ? val.toISOString() : "");
                                                                updateError(sectionKey3, field, "");
                                                            }}
                                                            error={error}
                                                        />
                                                    </div>
                                                ) : (
                                                    <div className="w-full lg:w-[24%]">

                                                        <InputComponent
                                                            disabled={field === "checkOutTime" || field === "checkInTime"}
                                                            name={field}
                                                            label={meta.label}
                                                            type={meta.type}
                                                            placeholder={meta.placeholder}
                                                            value={value}
                                                            onChange={(e) => {
                                                                updateVisitorData(sectionKey3, field, e.target.value);
                                                                updateError(sectionKey3, field, "");
                                                            }}
                                                            error={error}
                                                        />
                                                    </div>
                                                )}
                                            </React.Fragment>
                                        );
                                    })}

                                </div> */}

                                    </div>
                                </div>
                            </Accordion>
                        );
                    })


            }
        </>
    );
};

export default SecurityPendingRequest;
