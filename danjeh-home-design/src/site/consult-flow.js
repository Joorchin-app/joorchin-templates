// Keep the draft in memory while the visitor verifies the submitted number.
// A closed modal invalidates outstanding work before it can start a write.
export function createConsultFlow({ hosted, auth, normalizePhone, save }, publish) {
  let draft;
  let generation = 0;
  let busy = false;
  let lastSent;

  function reset() {
    generation++;
    busy = false;
    draft = null;
    publish({ status: "idle" });
  }

  function showCode(error = null) {
    publish({ status: "verify", phone: draft.phone, retryAt: lastSent?.retryAt, error });
  }

  async function run(action) {
    if (busy) return;
    busy = true;
    const current = generation;
    const active = () => current === generation;
    publish({ status: "submitting", phone: draft?.phone, retryAt: lastSent?.retryAt });
    try {
      await action(active);
    } finally {
      if (active()) busy = false;
    }
  }

  async function persist(data, active) {
    draft = null;
    try {
      const result = await save(data);
      if (active()) publish({ status: "done", result });
    } catch {
      // Return to the filled form. A retry can reuse the verified session.
      if (active()) publish({ status: "error", error: "contact.error" });
    }
  }

  async function send(data, active) {
    if (lastSent?.phone === data.phone && lastSent.retryAt > Date.now()) {
      draft = data;
      showCode();
      return;
    }
    try {
      const response = await auth.requestOtp(data.phone);
      if (!active()) return;
      const delay = Number(response?.retryAfterSec) || 30;
      lastSent = { phone: data.phone, retryAt: Date.now() + delay * 1000 };
      draft = data;
      showCode();
    } catch (error) {
      if (!active()) return;
      const key = error.status === 429 ? "verification.limit" : "verification.sendError";
      if (draft) showCode(key);
      else publish({ status: "error", error: key });
    }
  }

  function submit(values) {
    return run(async (active) => {
      if (!hosted) return persist(values, active);
      const phone = normalizePhone(values.phone);
      if (!phone || !values.name.trim() || !values.consent) {
        publish({ status: "error", error: !phone ? "verification.phoneError" : "verification.required" });
        return;
      }

      const data = { ...values, phone };
      try {
        if (auth.hasAuthToken()) {
          const profile = await auth.me();
          if (!active()) return;
          if (normalizePhone((profile.user || profile).phoneNumber) === phone) {
            return persist(data, active);
          }
        }
      } catch (error) {
        if (!active()) return;
        // The SDK already tried to refresh an expired session.
        if (error.status !== 401) {
          publish({ status: "error", error: "verification.sessionError" });
          return;
        }
      }
      return send(data, active);
    });
  }

  function verify(code) {
    if (!draft) return;
    return run(async (active) => {
      try {
        const session = await auth.verifyOtp(draft.phone, code);
        if (!active()) return;
        if (!session?.token) return showCode("verification.sessionError");
      } catch (error) {
        if (!active()) return;
        if (error.status === 429) return showCode("verification.limit");
        return showCode(error.status >= 400 && error.status < 500
          ? "verification.codeError" : "verification.sessionError");
      }
      lastSent = null;
      return persist(draft, active);
    });
  }

  function resend() {
    if (draft) return run((active) => send(draft, active));
  }

  return { submit, verify, resend, reset };
}
