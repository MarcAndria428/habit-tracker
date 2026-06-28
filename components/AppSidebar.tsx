import React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "./ui/sidebar";
import {
  Calendar,
  CalendarCheck,
  ChartNoAxesCombined,
  Goal,
  Home,
  Timer,
} from "lucide-react";
import Link from "next/link";

interface Item {
  label: string;
  icon: React.ReactNode;
  href: string;
}

const items: Item[] = [
  {
    label: "Home",
    icon: <Home />,
    href: "/",
  },
  {
    label: "Todos",
    icon: <CalendarCheck />,
    href: "/todos",
  },
  {
    label: "Analytics",
    icon: <ChartNoAxesCombined />,
    href: "/analytics",
  },

  {
    label: "Focus Timer",
    icon: <Timer />,
    href: "/focus-timer",
  },
  {
    label: "Goals",
    icon: <Goal />,
    href: "/goals",
  },
  {
    label: "Calendar",
    icon: <Calendar />,
    href: "/calendar",
  },
];

const AppSidebar = () => {
  return (
    <Sidebar>
      <SidebarHeader />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-lg font-semibold mb-8">
            Application
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item, index) => (
                <SidebarMenuItem key={index}>
                  <SidebarMenuButton asChild>
                    <Link href={item.href} className="flex gap-3 mb-2 text-lg">
                      {item.icon}
                      <span className="text-base font-semibold">
                        {item.label}
                      </span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};

export default AppSidebar;
