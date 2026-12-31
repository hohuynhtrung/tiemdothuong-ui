import { createBrowserRouter } from "react-router";
import AuthLayout from "./components/layout/AuthLayout";
import Layout from "./components/layout/Layout";
import { GuestRoute, PrivateRoute } from "./components/RouteGuards";

const page = (loader) => () => loader().then((m) => ({ Component: m.default }));
const fallback = <p className="py-32 text-center">Đang tải...</p>;

export const router = createBrowserRouter([
  {
    Component: Layout,
    hydrateFallbackElement: fallback,
    children: [
      { index: true, lazy: page(() => import("./pages/Home")) },
      { path: "products", lazy: page(() => import("./pages/Products")) },
      {
        path: "products/:slug",
        lazy: page(() => import("./pages/ProductDetail")),
      },
      {
        Component: PrivateRoute,
        children: [
          { path: "cart", lazy: page(() => import("./pages/Cart")) },
          { path: "checkout", lazy: page(() => import("./pages/Checkout")) },
          { path: "account", lazy: page(() => import("./pages/Account")) },
          { path: "orders", lazy: page(() => import("./pages/Orders")) },
          {
            path: "orders/:code",
            lazy: page(() => import("./pages/OrderDetail")),
          },
          { path: "wishlist", lazy: page(() => import("./pages/Wishlist")) },
          {
            path: "notifications",
            lazy: page(() => import("./pages/Notifications")),
          },
        ],
      },
      { path: "policy/:slug", lazy: page(() => import("./pages/Policy")) },
      { path: "contact", lazy: page(() => import("./pages/Contact")) },
      { path: "*", lazy: page(() => import("./pages/NotFound")) },
    ],
  },
  {
    Component: AuthLayout,
    hydrateFallbackElement: fallback,
    children: [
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
    ],
  },
]);
