import { createBrowserRouter } from "react-router";
import Layout from "./components/layout/Layout";
import { GuestRoute } from "./components/RouteGuards";

// mỗi trang là một chunk riêng (code splitting)
const page = (loader) => () => loader().then((m) => ({ Component: m.default }));

export const router = createBrowserRouter([
  {
    Component: Layout,
    hydrateFallbackElement: <p className="py-32 text-center">Đang tải...</p>,
    children: [
      { index: true, lazy: page(() => import("./pages/Home")) },
      { path: "products", lazy: page(() => import("./pages/Products")) },
      {
        path: "products/:slug",
        lazy: page(() => import("./pages/ProductDetail")),
      },
      { path: "verify-email", lazy: page(() => import("./pages/VerifyEmail")) },
      {
        path: "reset-password",
        lazy: page(() => import("./pages/ResetPassword")),
      },
      {
        Component: GuestRoute,
        children: [
          { path: "login", lazy: page(() => import("./pages/Login")) },
          { path: "register", lazy: page(() => import("./pages/Register")) },
          {
            path: "forgot-password",
            lazy: page(() => import("./pages/ForgotPassword")),
          },
        ],
      },
      { path: "*", lazy: page(() => import("./pages/NotFound")) },
    ],
  },
]);
