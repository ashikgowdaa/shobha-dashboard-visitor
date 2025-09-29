import { sideNavConfig } from "../constant/sideNavconfig";

export const getSideNavByRole = (role: string) => {
    switch (role) {
        case "security":
            return sideNavConfig.filter(item =>
                ["overview", "visitor-form", "visitor-report","security-creation" ].includes(item.key)
            );

        case "receptionist":
            return sideNavConfig.filter(item =>
                ["overview", "visitor-report", "pending-request", "request-status" , "user-creation"].includes(item.key)
            );

        case "management":
            return sideNavConfig.filter(item =>
                ["overview", "visitor-report","user-creation" ].includes(item.key)
            );
        default:
            return sideNavConfig; // show all
    }
};
