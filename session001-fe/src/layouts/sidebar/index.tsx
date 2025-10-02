import { Link, useLocation } from "react-router-dom";
import {
  GitFork,
  Rocket,
  BarChart2,
  CheckSquare,
  FileText,
  Settings,
  LogOut,
  Home,
  QrCode,
  Package,
} from "lucide-react";
import * as routes from "../../constants/routes";

export const SideBar = () => {
  const location = useLocation();
  const pathname = location.pathname;

  const navItems = [
    { icon: Home, label: "Dashboard", href: routes.DASHBOARD },
    { icon: QrCode, label: "Tool Registration", href: routes.TOOL_REGISTRATION },
    { icon: Package, label: "Tool Management", href: "#" },
    { icon: BarChart2, label: "Analytics", href: "#" },
    { icon: Settings, label: "Settings", href: "#" },
  ];

  const isActive = (href: string) => {
    if (href === "#") return false;
    if (href === routes.DASHBOARD) {
      return pathname === "/";
    }
    if (href === routes.TOOL_REGISTRATION) {
      return pathname === routes.TOOL_REGISTRATION;
    }
    return pathname.startsWith(href);
  };

  return (
    <aside className="w-64 bg-card text-foreground p-6 flex flex-col justify-between border-r border-border md:flex">
      <div className="flex flex-col gap-10">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-foreground rounded-full" />
          <h1 className="text-xl font-bold text-foreground">Citrus65</h1>
        </div>
        <nav>
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? "bg-active text-active-foreground font-semibold"
                      : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-500 hover:bg-indigo-50 hover:text-indigo-700">
        <LogOut className="h-5 w-5" />
        Logout
      </button>
    </aside>
  );
};
