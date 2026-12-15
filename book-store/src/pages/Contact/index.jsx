import { useState } from "react";
import { Button } from "@/components/ui/button";
import Chrome, { useLanguage } from "@/site/Chrome";
import { text, words } from "@/site/shared";

export default function ContactPage() {
  const [lang, setLang] = useLanguage();
  const t = words[lang];
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
    submitted: false,
    submitting: false,
    error: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormState((prev) => ({ ...prev, submitting: true, error: "" }));

    // Simulate submission (in real app, use Joorchin forms plugin)
    await new Promise((r) => setTimeout(r, 800));

    setFormState({
      name: "",
      email: "",
      message: "",
      submitted: true,
      submitting: false,
      error: "",
    });
  };

  return (
    <Chrome lang={lang} setLang={setLang}>
      <main id="main">
        {/* Header */}
        <section
          style={{
            padding: "80px 24px 40px",
            background: "var(--paper-alt)",
            borderBottom: "1px solid var(--line)",
          }}
        >
          <div className="section-container">
            <span
              style={{
                display: "inline-block",
                padding: "6px 14px",
                background: "color-mix(in srgb, var(--accent) 10%, transparent)",
                color: "var(--accent)",
                borderRadius: "var(--radius-pill)",
                fontSize: "0.75rem",
                fontWeight: "600",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                marginBottom: "16px",
              }}
            >
              {t.contact}
            </span>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.5rem, 6vw, 4rem)",
                fontWeight: "600",
                lineHeight: "1.1",
                letterSpacing: "-0.03em",
                color: "var(--ink)",
                marginBottom: "16px",
              }}
            >
              {t.getInTouch}
            </h1>
            <p
              style={{
                fontSize: "1.125rem",
                color: "var(--ink-muted)",
                maxWidth: "500px",
                lineHeight: "1.7",
              }}
            >
              {lang === "fa"
                ? "نظرات، پیشنهادات یا اگر سوالی دارید — ما اینجا هستیم"
                : "Questions, suggestions, or just want to say hello — we are here"}
            </p>
          </div>
        </section>

        {/* Contact Grid */}
        <section
          style={{
            padding: "40px 24px",
          }}
        >
          <div className="section-container">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "48px",
                alignItems: "start",
              }}
            >
              {/* Contact Info */}
              <div
                style={{
                  background: "var(--paper)",
                  border: "1px solid var(--line)",
                  borderRadius: "var(--radius-xl)",
                  padding: "32px",
                }}
              >
                <h2
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.5rem",
                    fontWeight: "600",
                    color: "var(--ink)",
                    marginBottom: "20px",
                  }}
                >
                  {t.contactInfo}
                </h2>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "20px",
                  }}
                >
                  {[
                    {
                      icon: (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                      ),
                      label: lang === "fa" ? "آدرس" : "Address",
                      value: lang === "fa"
                        ? "تهران، میدان انقلاب، کوچهferr売買 ۱۲"
                        : "12 Revolution Square, Tehran",
                    },
                    {
                      icon: (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                      ),
                      label: lang === "fa" ? "تلفن" : "Phone",
                      value: lang === "fa" ? "+۹۸ ۲۱ ۱۲۳۴ ۵۶۷۸" : "+98 21 1234 5678",
                    },
                    {
                      icon: (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                          <polyline points="22,6 12,13 2,6" />
                        </svg>
                      ),
                      label: lang === "fa" ? "ایلکترونیک" : "Email",
                      value: "hello@marginbooks.example",
                    },
                    {
                      icon: (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10" />
                          <polyline points="12 6 12 12 16 14" />
                        </svg>
                      ),
                      label: lang === "fa" ? "ساعات کاری" : "Hours",
                      value: lang === "fa"
                        ? "شنبه تا چهارشنبه: ۹ تا ۱۸" : "Sat-Wed: 9am - 6pm"
                    },
                  ].map((item, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        gap: "16px",
                        alignItems: "flex-start",
                      }}
                    >
                      <div
                        style={{
                          width: "44px",
                          height: "44px",
                          background: "color-mix(in srgb, var(--accent) 10%, transparent)",
                          borderRadius: "var(--radius-lg)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "var(--accent)",
                          flexShrink: 0,
                        }}
                      >
                        {item.icon}
                      </div>
                      <div>
                        <p
                          style={{
                            fontSize: "0.75rem",
                            color: "var(--ink-muted)",
                            textTransform: "uppercase",
                            letterSpacing: "0.08em",
                            fontWeight: "600",
                            marginBottom: "4px",
                          }}
                        >
                          {item.label}
                        </p>
                        <p
                          style={{
                            fontSize: "1rem",
                            color: "var(--ink)",
                            fontWeight: "500",
                          }}
                        >
                          {item.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Map placeholder */}
                <div
                  style={{
                    marginTop: "24px",
                    height: "200px",
                    background: "var(--paper-alt)",
                    borderRadius: "var(--radius-lg)",
                    border: "1px solid var(--line)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div style={{ textAlign: "center", color: "var(--ink-muted)" }}>
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      style={{ margin: "0 auto 8px", display: "block" }}
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <p style={{ fontSize: "0.85rem" }}>
                      {lang === "fa" ? "نقطه 묶어 열기" : "Open in maps"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div
                style={{
                  background: "var(--paper-alt)",
                  border: "1px solid var(--line)",
                  borderRadius: "var(--radius-xl)",
                  padding: "32px",
                }}
              >
                <h2
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.5rem",
                    fontWeight: "600",
                    color: "var(--ink)",
                    marginBottom: "24px",
                  }}
                >
                  {t.sendMessage}
                </h2>

                {formState.submitted ? (
                  <div
                    style={{
                      textAlign: "center",
                      padding: "40px 20px",
                    }}
                  >
                    <div
                      style={{
                        width: "64px",
                        height: "64px",
                        background: "color-mix(in srgb, var(--accent) 15%, transparent)",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto 20px",
                        color: "var(--accent)",
                      }}
                    >
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                    </div>
                    <h3
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontSize: "1.25rem",
                        fontWeight: "600",
                        color: "var(--ink)",
                        marginBottom: "8px",
                      }}
                    >
                      {t.messageSent}
                    </h3>
                    <p
                      style={{
                        color: "var(--ink-muted)",
                        fontSize: "0.95rem",
                        lineHeight: "1.6",
                      }}
                    >
                      {lang === "fa"
                        ? "پیام شما با موفقیت ارسال شد. ما قريبًا با شما تماس خواهیم گرفت."
                        : "Your message has been sent successfully. We'll get back to you soon."}
                    </p>
                    <Button
                      variant="outline"
                      onClick={() =>
                        setFormState({
                          name: "",
                          email: "",
                          message: "",
                          submitted: false,
                          submitting: false,
                          error: "",
                        })
                      }
                      style={{ marginTop: "20px" }}
                    >
                      {t.sendAnother}
                    </Button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "16px",
                    }}
                  >
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "12px",
                      }}
                    >
                      <div>
                        <label
                          style={{
                            display: "block",
                            fontSize: "0.85rem",
                            fontWeight: "600",
                            color: "var(--ink)",
                            marginBottom: "6px",
                          }}
                        >
                          {t.name}
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) =>
                            setFormState((prev) => ({
                              ...prev,
                              name: e.target.value,
                            }))
                          }
                          style={{
                            width: "100%",
                            padding: "12px 14px",
                            background: "var(--paper)",
                            border: "1px solid var(--line)",
                            borderRadius: "var(--radius-md)",
                            fontSize: "0.95rem",
                            color: "var(--ink)",
                            outline: "none",
                            boxSizing: "border-box",
                          }}
                          onFocus={(e) => {
                            e.target.style.borderColor = "var(--accent)";
                            e.target.style.boxShadow = "0 0 0 3px color-mix(in srgb, var(--accent) 20%, transparent)";
                          }}
                          onBlur={(e) => {
                            e.target.style.borderColor = "var(--line)";
                            e.target.style.boxShadow = "none";
                          }}
                        />
                      </div>
                      <div>
                        <label
                          style={{
                            display: "block",
                            fontSize: "0.85rem",
                            fontWeight: "600",
                            color: "var(--ink)",
                            marginBottom: "6px",
                          }}
                        >
                          {t.email}
                        </label>
                        <input
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) =>
                            setFormState((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }))
                          }
                          style={{
                            width: "100%",
                            padding: "12px 14px",
                            background: "var(--paper)",
                            border: "1px solid var(--line)",
                            borderRadius: "var(--radius-md)",
                            fontSize: "0.95rem",
                            color: "var(--ink)",
                            outline: "none",
                            boxSizing: "border-box",
                          }}
                          onFocus={(e) => {
                            e.target.style.borderColor = "var(--accent)";
                            e.target.style.boxShadow = "0 0 0 3px color-mix(in srgb, var(--accent) 20%, transparent)";
                          }}
                          onBlur={(e) => {
                            e.target.style.borderColor = "var(--line)";
                            e.target.style.boxShadow = "none";
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        style={{
                          display: "block",
                          fontSize: "0.85rem",
                          fontWeight: "600",
                          color: "var(--ink)",
                          marginBottom: "6px",
                        }}
                      >
                        {t.message}
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={formState.message}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            message: e.target.value,
                          }))
                        }
                        style={{
                          width: "100%",
                          padding: "12px 14px",
                          background: "var(--paper)",
                          border: "1px solid var(--line)",
                          borderRadius: "var(--radius-md)",
                          fontSize: "0.95rem",
                          color: "var(--ink)",
                          fontFamily: "inherit",
                          resize: "vertical",
                          minHeight: "120px",
                          outline: "none",
                          boxSizing: "border-box",
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = "var(--accent)";
                          e.target.style.boxShadow = "0 0 0 3px color-mix(in srgb, var(--accent) 20%, transparent)";
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = "var(--line)";
                          e.target.style.boxShadow = "none";
                        }}
                      />
                    </div>

                    {formState.error && (
                      <p
                        style={{
                          fontSize: "0.85rem",
                          color: "var(--state-error-ink, #b91c1c)",
                          background: "color-mix(in srgb, var(--state-error, #b91c1c) 10%, transparent)",
                          padding: "10px 14px",
                          borderRadius: "var(--radius-md)",
                        }}
                      >
                        {formState.error}
                      </p>
                    )}

                    <Button
                      type="submit"
                      size="lg"
                      disabled={formState.submitting}
                      style={{
                        padding: "14px 28px",
                        fontSize: "1rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                      }}
                    >
                      {formState.submitting ? (
                        <>
                          <div
                            style={{
                              width: "18px",
                              height: "18px",
                              border: "2px solid transparent",
                              borderTopColor: "currentColor",
                              borderRadius: "50%",
                              animation: "spin 0.8s linear infinite",
                            }}
                          />
                          {t.sending}
                        </>
                      ) : (
                        t.sendMessage
                      )}
                    </Button>

                    <p
                      style={{
                        fontSize: "0.8rem",
                        color: "var(--ink-light)",
                        textAlign: "center",
                      }}
                    >
                      {lang === "fa"
                        ? "پیام شما به صورت محموس به ما ارسال می‌شود"
                        : "Your message is sent securely to us"}
                    </p>
                  </form>
                )}
              </div>
            </div>

            {/* FAQ Preview */}
            <div
              style={{
                marginTop: "48px",
                padding: "32px",
                background: "var(--paper)",
                border: "1px solid var(--line)",
                borderRadius: "var(--radius-xl)",
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.25rem",
                  fontWeight: "600",
                  color: "var(--ink)",
                  marginBottom: "20px",
                }}
              >
                {lang === "fa" ? "سوالات متداول" : "Common Questions"}
              </h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "16px",
                }}
              >
                {[
                  {
                    q: lang === "fa" ? "آیا ارسال رایگان دارد؟" : "Do you offer free shipping?",
                    a: lang === "fa"
                      ? "بله، برای سفارشاتی بالای ۵۰ دلار، ارسال رایگان در تهران و مناطق دور از تهران با هزینهی جزئی امکان‌پذیر است."
                      : "Yes, orders over $50 qualify for free shipping within the city, with discounted rates for regional delivery.",
                  },
                  {
                    q: lang === "fa" ? "چگونه می‌توانم کتاب را بازگردانم؟" : "How do I return a book?",
                    a: lang === "fa"
                      ? "می‌توانید کتاب را در 의약품 ۳۰ روز پس از خرید با包装های اصلی و فاکتور بازگردانید."
                      : "You can return books within 30 days of purchase in their original condition with receipt.",
                  },
                  {
                    q: lang === "fa" ? "آیا کتاب‌های کمیابی را می‌توانید فراهم کنید؟" : "Can you source rare books?",
                    a: lang === "fa"
                      ? "بله، ما خدمات جست‌وجو و تأمین کتاب‌های نایاب و کمیاب را نیز ارائه می‌دهیم. لطفاً با ما تماس بگیرید."
                      : "Yes, we offer rare book sourcing services. Please contact us with details of what you are looking for.",
                  },
                  {
                    q: lang === "fa" ? "آیا نسخه‌های دیجیتال را نیز می‌فروشید؟" : "Do you sell digital editions?",
                    a: lang === "fa"
                      ? "در حال حاضر تمرکز ما بر کталог فیزیکی است، اما ما به連絡 با ناشران دیجیتال در حلقه‌های پروژه‌ای هستیم."
                      : "We currently focus on our physical catalog, but we partner with digital publishers and can recommend electronic editions.",
                  },
                ].map((faq, i) => (
                  <div
                    key={i}
                    style={{
                      padding: "16px",
                      background: "var(--paper-alt)",
                      borderRadius: "var(--radius-lg)",
                      border: "1px solid var(--line)",
                    }}
                  >
                    <p
                      style={{
                        fontWeight: "600",
                        fontSize: "0.9rem",
                        color: "var(--ink)",
                        marginBottom: "6px",
                      }}
                    >
                      {faq.q}
                    </p>
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--ink-muted)",
                        lineHeight: "1.6",
                      }}
                    >
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </Chrome>
  );
}
