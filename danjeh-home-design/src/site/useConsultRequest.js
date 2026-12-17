import { useEffect, useState } from "react";
import { normalizeIranianMobile } from "@/api/auth";
import { hasAuthToken, me, requestOtp, verifyOtp } from "@/api/plugins/auth";
import { createConsultFlow } from "@/site/consult-flow";
import { isJoorchinHosted, saveRequest } from "@/site/persistence";

export function useConsultRequest() {
  const [state, setState] = useState({ status: "idle" });
  const [flow] = useState(() => createConsultFlow({
    hosted: isJoorchinHosted(),
    auth: { hasAuthToken, me, requestOtp, verifyOtp },
    normalizePhone: normalizeIranianMobile,
    save: saveRequest,
  }, setState));

  useEffect(() => flow.reset, [flow]);

  return { ...state, ...flow };
}
