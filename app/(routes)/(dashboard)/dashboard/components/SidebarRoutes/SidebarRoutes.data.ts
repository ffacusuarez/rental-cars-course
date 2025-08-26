import { Calendar, Car, Heart, PaperclipIcon } from "lucide-react";

export const dataGeneralSidebar = [
    {
        icon: Car,
        label: "Cars",
        href: "/dashboard"
    },
    {
        icon: Calendar,
        label: "Cars Reserves",
        href: "/reserves"
    },
    {
        icon: Heart,
        label: "Loved Cars",
        href: "/loved-cars"
    }
]

export const dataAdminSidebar = [
    {
        icon: PaperclipIcon,
        label: "Manage Your Cars",
        href: "/manage-cars"
    },
    {
        icon: Calendar,
        label: "All reserves",
        href: "/reserves"
    }
]