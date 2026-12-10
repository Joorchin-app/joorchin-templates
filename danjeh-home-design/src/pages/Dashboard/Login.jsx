import { Navigate } from "react-router-dom";
import { SITE_ADMIN_LOGIN_PATH } from "@/api/plugins/auth";

/**
 * Staff sign-in is owned by the auth plugin (`/admin/login`), per
 * `examples/dashboard/`: never a hand-written login form, OTP flow or token
 * storage. This route forwards old `/dashboard/login` links there.
 */
export default function DashboardLogin() {
  return <Navigate to={SITE_ADMIN_LOGIN_PATH} replace />;
}
