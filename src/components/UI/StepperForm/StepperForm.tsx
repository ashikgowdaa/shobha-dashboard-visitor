import { useEffect, useState } from "react";
import BasicFrom from "./BasicFrom";
import VisitorForm from "./VisitorForm";
import { useVisitorForm } from "../../../context/hooks/visitorContextProvider";
import { postVisitor } from "../../../api/visitor/postvisitor";
import { basicFormSchema, candidateFormFormSchema, } from "../../../constant/zod/visitorValidationSchema";
import type { VisitorFormData } from "../../../constant/visitorMetaData";
import { useToast } from "../../../context/hooks/ToastContextProvider";
import CategoryForm from "./CategoryForm";

export interface VisitorPayload {
  _id?: string;
  visitorName: string;
  phoneNumber: string;
  email?: string;
  numberOfAccompanyingVisitors: string;
  visitorType: string;
  visitorAddressOrCompany: string;
  purposeOfVisit: string
  purposeOfVisitOther?: string;
  departmentOther?: string;
  visitorTypeOther?: string;
  whomToMeet: string;
  department: string;
  subDepartment: string;
  badgeNumber: string
  checkInTime: string;   // ISO format
  checkOutTime: string;  // ISO format
  status: string
}


const StepperForm = () => {
  const { visitorData, updateError, resetVisitorData } = useVisitorForm();
  const { showToast } = useToast();
  const [activeCategory, setActiveCategory] = useState<string>("");

  const [step, setStep] = useState(1);
  const steps = [
    {
      label: "Step 1",
      Icon: 1
    },
    {
      label: "Step 2",
      Icon: 2
    },
    // {
    //   label: "Step 3",
    //   Icon: 3
    // }


  ];
  const handleNext = async () => {
    let validationResult;

    if (activeCategory === "visitor" ) {
      validationResult = basicFormSchema.safeParse(visitorData.basicForm);
    }
     if (activeCategory === "candidate") {
      validationResult = candidateFormFormSchema.safeParse(visitorData.candidateForm);
    }
 

    if (!validationResult?.success) {
      const fieldErrors = validationResult?.error.flatten().fieldErrors;
      console.log(fieldErrors)
      const section: keyof VisitorFormData =
      activeCategory === "visitor"  ? 'basicForm' : activeCategory === "candidate" ? 'candidateForm' : 
          'visitorForm';
      updateError(section, fieldErrors);
      return;
    }

    // const sectionToClear: keyof VisitorFormData =
    //   step === 1 ? 'basicForm' :
    //   step === 2 ? 'visitorForm' :
    //   'detailsForm';

    // updateError(sectionToClear, {}); 

    if (step === steps.length) {
      const payload: VisitorPayload = {
        visitorName: activeCategory === "candidate" ? visitorData.candidateForm.visitorName : visitorData.basicForm.visitorName,  
        phoneNumber: activeCategory === "candidate" ?  visitorData.candidateForm.phoneNumber : visitorData.basicForm.phoneNumber,
        email: visitorData.basicForm.email,
        numberOfAccompanyingVisitors: visitorData.basicForm.numberOfAccompanyingVisitors,
        badgeNumber:activeCategory === "candidate" ?  visitorData.candidateForm.badgeNumber : visitorData.basicForm.badgeNumber,
        checkInTime:activeCategory === "candidate" ?  new Date(visitorData.candidateForm.checkInTime).toISOString() : new Date(visitorData.basicForm.checkInTime).toISOString(),
        checkOutTime:activeCategory === "candidate" ?  (visitorData?.candidateForm?.checkOutTime ? new Date(visitorData?.candidateForm?.checkOutTime)?.toISOString() : "") : (visitorData?.basicForm?.checkOutTime ? new Date(visitorData?.basicForm?.checkOutTime)?.toISOString() : ""),
        
        visitorType: visitorData.visitorForm.visitorType,
        visitorAddressOrCompany: activeCategory === "candidate" ? visitorData.candidateForm.visitorAddressOrCompany : visitorData.basicForm.visitorAddressOrCompany,
        purposeOfVisit:  activeCategory === "candidate" ?  visitorData.candidateForm.purposeOfVisit : visitorData.basicForm.purposeOfVisit,
        whomToMeet: visitorData.basicForm.whomToMeet,
        purposeOfVisitOther: visitorData.basicForm.purposeOfVisitOther,
        departmentOther: visitorData.basicForm.departmentOther,
        visitorTypeOther: visitorData.visitorForm.visitorTypeOther,
        department: visitorData.basicForm.department,
        subDepartment: visitorData.basicForm.subDepartment,
        status: visitorData.status.status,
      };

      const response = await postVisitor(payload);
      if (response) {
        showToast('Visitor  Submitted Successfully', 'success');
        resetVisitorData()
        setStep(1)
      }


    } else {
      setStep((prev) => prev + 1);
    }
   

  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <CategoryForm setStep={setStep} setActiveCategory={setActiveCategory}  />;
      case 2:
        return activeCategory === "visitor" ? <BasicFrom /> : activeCategory === "candidate" ? <VisitorForm /> : null;
      // case 3:
      //   return <VisitorForm />;
      default:
        return null;
    }
  };

 




  const handleBack = () => {
    if (step > 1) setStep((prev) => prev - 1);
    resetVisitorData()
  };

  useEffect(() => {
    resetVisitorData()
  }, [])

  return (
    <div className="flex justify-center w-full">
      <div className="w-full max-w-5xl bg-white shadow-lg rounded-lg p-6">
        <div className="flex justify-center mb-6  flex-wrap md:flex-nowrap">
          {steps.map((item, index) => (
            <div key={index} className="flex items-center">
              <div
                className={` flex flex-col justify-center items-center text-center py-2 rounded-3xl border-b-4 border-white ${step === index + 1 ? "font-bold" : "text-white"
                  }`}
              >
                <span className={`shadow  h-8 w-8 p-1 text-center flex justify-center items-center rounded-full text-lg ${step === index + 1 ? "font-bold bg-green-500 text-white" : " theme-bg-dark-50"
                  }`}>
                  {item.Icon}
                </span>
                {/* <span className="text-xs md:text-xs font-semibold">{item.label}</span> */}
              </div>

              {/* Line Between Steps (only render if not the last step) */}
              {index < steps.length - 1 && (
                <div className="w-12 md:block md:w-24 h-[0.5px] bg-gray-400 " />
              )}

              {index < steps.length - 1 && (
                <div className="hidden md:hidden h-6 w-1 bg-gray-400 mx-auto" />
              )}

            </div>
          ))}
        </div>
       
        <div className="mb-4">{renderStep()}</div>
        {
          step !== 1 && (
            <div className="flex justify-between mt-6">
              <button
                onClick={handleBack}
                disabled={step === 1}
                className="px-6 py-2 rounded  theme-bg-dark-100 text-white hover:theme-bg-dark-50 disabled:opacity-50"
              >
                Back
              </button>

              <button
                onClick={handleNext}
                className="px-6 py-2 rounded theme-bg-dark-100 text-white hover:theme-bg-dark-50"
              >
                {step === steps.length ? "Finish" : "Next"}
              </button>

            </div>
          )
        }

      </div>
    </div>
  );
};

export default StepperForm;
