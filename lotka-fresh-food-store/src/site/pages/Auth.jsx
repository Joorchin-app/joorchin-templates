import { Navigate } from "react-router-dom";
import { AUTH_LOGIN_PATH } from "@/api/plugins/auth";

/** Keep the legacy /auth entry pointed at the plugin-owned customer login. */
export default function AuthPage() {
  return <Navigate to={AUTH_LOGIN_PATH} replace />;
}
