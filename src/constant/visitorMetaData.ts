import type { ReactElement } from "react";

export interface BasicForm {
    visitorName: string;
    phoneNumber: string;
    email: string;
    department: string;
    departmentOther: string;
    subDepartment: string;
    numberOfAccompanyingVisitors: string;
    badgeNumber: string;
    checkInTime: string;
    checkOutTime: string;
    purposeOfVisit: string;
    visitorAddressOrCompany: string;
    purposeOfVisitOther: string;
    whomToMeet: string;
}
export interface candidateForm {
    visitorName: string;
    phoneNumber: string;
    checkInTime: string;
    checkOutTime: string;
    purposeOfVisit: string;
    badgeNumber: string;

    visitorAddressOrCompany: string;
    purposeOfVisitOther: string;
}

export interface VisitorForm {
    visitorType: string;
    visitorTypeOther: string;
    whomToMeet: string;
    purposeOfVisit: string;
    visitorAddressOrCompany: string;
    purposeOfVisitOther: string;
}

export interface DetailsForm {
    department: string;
    departmentOther: string;
    subDepartment: string;
}

export interface VisitorFormData {
    basicForm: BasicForm;
    visitorForm: VisitorForm;
    candidateForm: candidateForm;
    status: {
        status: "pending" | "approved" | "rejected" | string;
    }
}

export interface VisitorFieldMeta {
    label: string;
    type?: string;
    placeholder?: string;
    options?: {
        label: string | ReactElement;
        value: string;
    }[];

}

export const departmentOptions  = [
    { label: "Human Resources", value: "humanResources" },
    { label: "Sales", value: "sales" },
    { label: "CRM", value: "crm" },
    { label: "Finance & (CFO)", value: "financeCfo" },
    { label: "Procurement", value: "procurement" },
    { label: "Administration", value: "administration" },
    { label: "M&E (Fire & Safety ,SPTL,HVAC,ENV)", value: "meFireSafetySptlHvacEnv" },
    { label: "Business Development", value: "businessDevelopment" },
    { label: "Contract (Infosys) SPTL/HVAC", value: "contractInfosysSptlHvac" },
    { label: "IT (Process Information Technology)", value: "itProcessInformationTechnology" },
    { label: "Planning (SCRM & PMR)", value: "planningScrmPmr" },
    { label: "FMD", value: "fmd" },
    { label: "Architecture & Design Studio", value: "architectureDesignStudio" },
    { label: "Marketing", value: "marketing" },
    { label: "Technicial Resources", value: "technicialResources" },
    { label: "Quantity Audit & Internal Audit", value: "quantityAuditInternalAudit" },
    { label: "Legal & Land Purchase", value: "legalLandPurchase" },
    { label: "Signage Team/Interiors", value: "signageTeamInteriors" },
    { label: "MD's Office", value: "mdOffice" },
    { label: "Structural & Design Studio", value: "structuralDesignStudio" },
    { label: "Chairman's Office", value: "chairmanOffice" },
    { label: "Secretarial", value: "secretarial" },
    { label: "Metercube", value: "metercube" },
    { label: "Costing", value: "costing" },
    { label: "Estimation", value: "estimation" },
    { label: "Contracts Quality,SPTL", value: "contractsQualitySptl" },
    { label: "Contracts Cost Audit & Tendering", value: "contractsCostAuditTendering" },
    { label: "QST", value: "qst" },
    { label: "Corporate Communication", value: "corporateCommunication" },
    { label: "Corporate Legal", value: "corporateLegal" }
  ]

  export const purposeOfVisitOptions  = [
    { label: "Interview", value: "interview" },
    { label: "Internship", value: "internship" },
    { label: "Joining", value: "joining" },
    { label: "Training", value: "training" },
    { label: "Maintenance (work, service)", value: "maintenance" },
    { label: "Official Meeting", value: "officialMeeting" },
    { label: "Business Meeting", value: "businessMeeting" },
    { label: "Client Meeting", value: "clientMeeting" },
    { label: "Documentation", value: "documentation" },
    { label: "Material Related", value: "materialRelated" },
    { label: "Other", value: "other" },
]

export const visitorMetaConfig = {
    basicForm: {
        visitorName: {
            label: "Visitor Name",
            type: "text",
            placeholder: "Enter visitor's full name",
        },
        phoneNumber: {
            label: "Phone Number",
            type: "tel",
            placeholder: "Enter phone number",
        },
        // email: {
        //     label: "Email",
        //     type: "email",
        //     placeholder: "Enter email address (optional)",
        // },
        department: {
            label: "Department ",
            type: "select",
            placeholder: "Enter department",
            options:departmentOptions
              
        },
        departmentOther: {
            label: "Department (other)",
            type: "text",
            placeholder: "Enter department",
        },

        subDepartment: {
            label: "Sub Department",
            type: "text",
            placeholder: "Enter sub-department",
        },
        numberOfAccompanyingVisitors: {
            label: "Accompanying Visitors",
            type: "number",
            placeholder: "Enter number of visitors",
        },
        whomToMeet: {
            label: "Whom To Meet",
            type: "text",
            placeholder: "Enter name of the person to meet",
        },
        badgeNumber: {
            label: "Badge Number",
            type: "tel",
            placeholder: "Enter Badge number",
        },
        visitorAddressOrCompany: {
            label: "Company / Address",
            type: "text",
            placeholder: "Enter company name or address",
        },
        purposeOfVisit: {
            label: "Purpose of Visit",
            type: "select",
            placeholder: "Select reason for visit",
            options: purposeOfVisitOptions
        },
        purposeOfVisitOther: {
            label: "Purpose of Visit (other)",
            type: "text",
            placeholder: "Enter reason for visit",
        },
        checkInTime: {
            label: "Check-in Time",
            type: "date",
            placeholder: "Select check-in time",
        },
        checkOutTime: {
            label: "Check-out Time",
            type: "date",
            placeholder: "Select check-out time",
        },
    },
    visitorForm: {
        visitorType: {
            label: "Visitor Type",
            type: "select",
            placeholder: "Enter visitor type (e.g., Guest, Guest)",
            options: [
                { label: "Candidate", value: "candidate" },
                { label: "Customer", value: "customer" },
                { label: "Vendor", value: "vendor" },
                { label: "Site Employee/staff", value: "siteEmployee" },
                { label: "Official Guest", value: "officialGuest" },
                { label: "Other", value: "other" },
            ]
        },
        visitorTypeOther: {
            label: "Visitor Type (other)",
            type: "text",
            placeholder: "Enter visitor type ",
        },
        visitorAddressOrCompany: {
            label: "Company / Address",
            type: "text",
            placeholder: "Enter company name or address",
        },
        purposeOfVisit: {
            label: "Purpose of Visit",
            type: "select",
            placeholder: "Enter reason for visit",
            options: [
                { label: "Interview", value: "interview" },
                { label: "Internship", value: "internship" },
                { label: "Joining", value: "joining" },
                { label: "Training", value: "training" },
                { label: "Maintenance (work, service)", value: "maintenance" },
                { label: "Official Meeting", value: "officialMeeting" },
                { label: "Business Meeting", value: "businessMeeting" },
                { label: "Client Meeting", value: "clientMeeting" },
                { label: "Documentation", value: "documentation" },
                { label: "Material Related", value: "materialRelated" },
                { label: "Other", value: "other" },
            ]
        },
        purposeOfVisitOther: {
            label: "Purpose of Visit (other)",
            type: "text",
            placeholder: "Enter reason for visit",
        },
        whomToMeet: {
            label: "Whom To Meet",
            type: "text",
            placeholder: "Enter name of the person to meet",
        },
    },
    // detailsForm: {
    //     department: {
    //         label: "Department ",
    //         type: "select",
    //         placeholder: "Enter department",
    //         options: [
    //             { label: "Engineering", value: "engineering" },
    //             { label: "Business", value: "business" },
    //             { label: "Marketing", value: "marketing" },
    //             { label: "Other", value: "other" },
    //         ]
    //     },
    //     departmentOther: {
    //         label: "Department (other)",
    //         type: "text",
    //         placeholder: "Enter department",
    //     },

    //     subDepartment: {
    //         label: "Sub Department",
    //         type: "text",
    //         placeholder: "Enter sub-department",
    //     },
    // },
    candidateForm: {    
        visitorName: {
            label: "Visitor Name",
            type: "text",
            placeholder: "Enter visitor's full name",
        },
        phoneNumber: {
            label: "Phone Number",
            type: "tel",
            placeholder: "Enter phone number",
        },
            badgeNumber: {
            label: "Badge Number",
            type: "tel",
            placeholder: "Enter Badge number",
        },
        visitorAddressOrCompany: {
            label: "Company / Address",
            type: "text",
            placeholder: "Enter company name or address",
        },
        purposeOfVisit: {
            label: "Purpose of Visit",
            type: "select",
            placeholder: "Select reason for visit",
            options: [
                { label: "Interview", value: "interview" },
                { label: "Internship", value: "internship" },
                { label: "Joining", value: "joining" },
                { label: "Training", value: "training" },
                // { label: "Maintenance (work, service)", value: "maintenance" },
                // { label: "Official Meeting", value: "officialMeeting" },
                // { label: "Business Meeting", value: "businessMeeting" },
                // { label: "Client Meeting", value: "clientMeeting" },
                // { label: "Documentation", value: "documentation" },
                // { label: "Material Related", value: "materialRelated" },
                { label: "Other", value: "other" },
            ]
        },
        purposeOfVisitOther: {
            label: "Purpose of Visit (other)",
            type: "text",
            placeholder: "Enter reason for visit",
        },
        checkInTime: {
            label: "Check-in Time",
            type: "date",
            placeholder: "Select check-in time",
        },
        checkOutTime: {
            label: "Check-out Time",
            type: "date",
            placeholder: "Select check-out time",
        },
    }
};


type BasicFormErrors = {
    visitorName: string;
    phoneNumber: string;
    email: string;
    numberOfAccompanyingVisitors: string;
    badgeNumber: string,
    checkInTime: string,
    checkOutTime: string,
};

type VisitorFormErrors = {
    visitorType: string;
    visitorAddressOrCompany: string;
    purposeOfVisit: string;
    whomToMeet: string;
};

type DetailsFormErrors = {
    department: string;
    subDepartment: string;

};

type candidateFormErrors = {
    visitorName: string;
    phoneNumber: string;
    purposeOfVisit: string;
    purposeOfVisitOther: string;
    checkInTime: string,
    checkOutTime: string,
};


export type ErrorState = {
    basicForm: BasicFormErrors;
    visitorForm: VisitorFormErrors;
    candidateForm:candidateFormErrors;
    detailsForm: DetailsFormErrors;
};

