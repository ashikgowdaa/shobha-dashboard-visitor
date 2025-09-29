import {
  BadgeCheck,
  ChartNetwork,
  ChartNoAxesCombined,
  ClipboardClock,
  ClipboardType,
  ShieldUser,
} from "lucide-react";

export const sideNavConfig = [
  { key: "overview", link: "", label: "Overview", icon: ChartNetwork },
  { key: "visitor-form", link: "/visitor-form", label: "Visitor Form", icon: ClipboardType },
  { key: "visitor-report", link: "/visitor-report", label: "Visitor Report", icon: ChartNoAxesCombined },
  { key: "pending-request", link: "/pending-request", label: "Pending Request", icon: ClipboardClock },
  { key: "request-status", link: "/request-status", label: "Request Status", icon: BadgeCheck },
  { key: "user-creation", link: "/user-creation", label: "User Creation", icon: ShieldUser  },
  { key: "security-creation", link: "/security-creation", label: "Update Details", icon: BadgeCheck  },

];