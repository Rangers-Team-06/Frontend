import * as routes from "../constants/routes";

const routeItems = [
  {
    path: routes.DASHBOARD,
    component: "Dashboard",
    policy: "dashboard.index",
  },
  {
    path: routes.TOOL_REGISTRATION,
    component: "ToolRegistration",
    policy: "tools.create",
  },
];

export default routeItems;
