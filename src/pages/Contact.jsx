/** @author Maher
 * @file Contact.jsx
 * @description Contact & Inquiry Form component recreated in the "Rooted" woodland
 * theme and localized via LanguageContext. Features validation, OTP handling,
 * email suggestions, dynamic inquiry hints, and live message preview.
 *
 * Jira: SCRUM-8 | SRS: [ID 101], [ID 201], [ID 410]
 */

import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { FiUser, FiMail, FiKey, FiFolder, FiEdit3 } from "react-icons/fi";
import { usePageText } from "../context/LanguageContext";
import SectionAudioButton from "../Components/SectionAudioButton";
import GentleMessage from "../Components/GentleMessage.jsx";
import { useText } from "../i18n/useText";
import heroBg from "../assets/Light BG Image.jpg";


function confirmedMessage(response) {
  if (typeof response.data?.message !== "string" || !response.data.message.trim()) {
    throw new Error("Invalid contact service response");
  }
  return response.data.message;
}

const InquiryForm = () => {
  const { pageText, language } = usePageText("contact");
  const errText = pageText.errors || {};
  const t = useText();

  // Translate validation errors at render time so they
  // remain synchronized with the selected language.
  const validationMessage = (key) =>
    errText[key] ||
    t(`contact.errors.${key === "formError" ? "formInvalid" : key}`);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    inquiryType: "",
    message: "",
    otp: "",
    otpVerified: false,
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  // SCRUM-71: accessible on-page feedback.
  const [otpMessage, setOtpMessage] = useState(null);
  const [verifyMessage, setVerifyMessage] = useState(null);
  const [submitMessage, setSubmitMessage] = useState(null);
  const [shakeOffset, setShakeOffset] = useState(0);
  const otpAttempt = useRef(0);
  const submitAttempt = useRef(0);

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  useEffect(() => {
    const email = formData.email.toLowerCase();
    if (!email || formData.inquiryType) return;

    let inferred = "";
    if (email.endsWith("@smu.ca")) {
      inferred = "Site Visit Request";
    } else if (email.includes("funeral")) {
      inferred = "Burial Service Query";
    } else if (email.endsWith("@gmail.com")) {
      inferred = "General Inquiry";
    }

    if (inferred && formData.inquiryType !== inferred) {
      setFormData((prev) => ({ ...prev, inquiryType: inferred }));
    }
  }, [formData.email, formData.inquiryType]);

  const triggerShake = () => {
    const sequence = [0, -4, 4, -4, 4, 0];
    let i = 0;
    const interval = setInterval(() => {
      setShakeOffset(sequence[i]);
      i++;
      if (i >= sequence.length) {
        clearInterval(interval);
      }
    }, 40);
  };

  const resetOtp = () => {
    otpAttempt.current += 1;
    setOtpSent(false);
    setSendingOtp(false);
    setVerifyingOtp(false);
    setOtpMessage(null);
    setVerifyMessage(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "email") {
      resetOtp();
      setFormData(current => ({ ...current, email: value, otp: "", otpVerified: false }));
    } else {
      setFormData(current => ({ ...current, [name]: value }));
    }
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleSendOtp = async () => {
    if (!validateEmail(formData.email)) {
      setErrors({
        ...errors,
        email:
          "emailBeforeOtp",
      });
      return;
    }

    resetOtp();
    const attempt = otpAttempt.current;
    setFormData(current => ({ ...current, otp: "", otpVerified: false }));
    try {
      setSendingOtp(true);
      const res = await axios.post("/api/send-otp", { email: formData.email });
      const message = confirmedMessage(res);
      if (attempt !== otpAttempt.current) return;
      setOtpSent(true);
      setOtpMessage({
        kind: "good",
        text: message
      });
    } catch {
      if (attempt === otpAttempt.current) setOtpMessage({
        kind: "careful",
        textKey: "contact.alerts.sendOtpFailed"
      });
    } finally {
      if (attempt === otpAttempt.current) setSendingOtp(false);
    }
  };

  const verifyOtp = async () => {
    if (!formData.otp) {
      setErrors({
        ...errors,
        otp: "otpRequired",
      });
      return;
    }

    const attempt = ++otpAttempt.current;
    try {
      setVerifyMessage(null);
      setVerifyingOtp(true);
      const res = await axios.post("/api/verify-otp", {
        email: formData.email,
        otp: formData.otp,
      });
      const message = confirmedMessage(res);
      if (attempt !== otpAttempt.current) return;
      setFormData(current => ({ ...current, otpVerified: true }));
      setVerifyMessage({
        kind: "good",
        text: message
      });
    } catch {
      if (attempt === otpAttempt.current) setVerifyMessage({
        kind: "careful",
        textKey: "contact.alerts.incorrectOtp"
      });
    } finally {
      if (attempt === otpAttempt.current) setVerifyingOtp(false);
    }
  };

  const COMMON_DOMAINS = [
    "smu.ca",
    "gmail.com",
    "outlook.com",
    "icloud.com",
    "hotmail.com",
  ];

  const getEmailSuggestions = (email) => {
    if (!email.includes("@")) return [];
    const [local, domainFragment] = email.split("@");
    if (!domainFragment || domainFragment.includes(".")) return [];
    return COMMON_DOMAINS.filter((d) =>
      d.toLowerCase().startsWith(domainFragment.toLowerCase())
    ).map((d) => ({ local, domain: d }));
  };

  const emailSuggestions = getEmailSuggestions(formData.email);

  const applyEmailSuggestion = (local, domain) => {
    const nextEmail = `${local}@${domain}`;
    resetOtp();
    setFormData(current => ({ ...current, email: nextEmail, otp: "", otpVerified: false }));
    if (errors.email) setErrors({ ...errors, email: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(false);
    setFormError("");
    setSubmitMessage(null);

    const newErrors = {};
    if (!formData.fullName.trim())
      newErrors.fullName =
        "fullNameRequired";
    if (!formData.email)
      newErrors.email = "emailRequired";
    else if (!validateEmail(formData.email))
      newErrors.email =
        "emailInvalid";

    if (!formData.inquiryType)
      newErrors.inquiryType =
        "inquiryTypeRequired";

    if (formData.message && formData.message.length > 500) {
      newErrors.message =
        "messageTooLong";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length !== 0) {
      setFormError(
        "formError"
      );
      triggerShake();
      return;
    }

    const attempt = ++submitAttempt.current;
    try {
      setSubmitting(true);
      const res = await axios.post("/api/send-confirmation", {
        email: formData.email,
        fullName: formData.fullName.trim(),
        inquiryType: formData.inquiryType,
        message: formData.message,
      });

      const message = confirmedMessage(res);
      if (attempt !== submitAttempt.current) return;
      setSubmitMessage({
        kind: "good",
        text: message
      });
      setSubmitted(true);

      setFormData({
        fullName: "",
        email: "",
        inquiryType: "",
        message: "",
        otp: "",
        otpVerified: false,
      });
      resetOtp();
      setErrors({});
      setFormError("");
    } catch {
      if (attempt === submitAttempt.current) setSubmitMessage({
        kind: "careful",
        textKey: "contact.alerts.submitFailed"
      });
    } finally {
      if (attempt === submitAttempt.current) setSubmitting(false);
    }
  };

  const handleClear = () => {
    submitAttempt.current += 1;
    setSubmitting(false);
    setFormData({
      fullName: "",
      email: "",
      inquiryType: "",
      message: "",
      otp: "",
      otpVerified: false,
    });
    setErrors({});
    setSubmitted(false);
    resetOtp();
    setSubmitMessage(null);
    setFormError("");
  };

  const renderInquiryHint = () => {
    if (formData.inquiryType === "General Inquiry") {
      return (
        pageText.hintGeneral ||
        "For general questions about the woodland site or conservation work."
      );
    }
    if (formData.inquiryType === "Site Visit Request") {
      return (
        pageText.hintVisit ||
        "Use this if you would like to arrange a visit to the site."
      );
    }
    if (formData.inquiryType === "Burial Service Query") {
      return (
        pageText.hintBurial ||
        "Use this for questions about natural burial services and availability."
      );
    }
    return "";
  };

  const inquiryHint = renderInquiryHint();

  return (
    <div
      className="min-h-screen woodland-page"
      data-cy="contact-page"
    >
      {/* Misty Hero Header */}
      <section
        className="relative w-full bg-cover bg-center -mt-20 pt-28 pb-14 px-6 text-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 pointer-events-none woodland-photo-overlay" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="text-[length:max(18px,1rem)] uppercase tracking-[0.22em] mb-2 woodland-line">
            {pageText.badge || "GET IN TOUCH"}
          </p>
          <h1 className="text-3xl sm:text-5xl font-normal tracking-tight woodland-line">
            {pageText.pageTitle || "Contact & Inquiry Form"}
          </h1>
          <p className="mt-3 text-[length:max(18px,1rem)] sm:text-[length:max(18px,1rem)] max-w-xl mx-auto woodland-line">
            {pageText.subtitle}
          </p>
          {language !== "mic" && (
            <div className="mt-3">
              <SectionAudioButton pageId="contact" sectionId="intro" sectionTitle={pageText.pageTitle} tone="light" />
            </div>
          )}
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-5 pb-16">
        {/* Success Banner */}
        {submitted && (
          <div className="mb-6 p-4 rounded-xl woodland-surface border woodland-status text-[length:max(18px,1rem)] woodland-line">
            {pageText.successBanner ||
              "Your form has been submitted successfully!"}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-8 border border-black/10 dark:border-white/10 shadow-xl rounded-3xl p-6 sm:p-10 transition-opacity duration-500 woodland-surface"
        >
          {/* GLOBAL ERROR MESSAGE */}
          {formError && (
            <div className="mb-4 p-3 rounded-xl woodland-surface border-2 woodland-status">
              <p className="text-[length:max(18px,1rem)] woodland-line">
                {validationMessage(formError)}
              </p>
            </div>
          )}

          {/* Section A: Personal Information */}
          <div>
            <h2 className="text-xl font-normal mb-4 pb-2 border-b border-black/10 dark:border-white/10 woodland-line">
              {pageText.personalInfoHeading || "Personal Information"}
            </h2>

            {/* Full Name */}
            <div className="mb-5">
              <label className="block text-[length:max(18px,1rem)] font-normal mb-1.5 woodland-line">
                {pageText.fullNameLabel || "Full Name"}{" "}
                <span className="italic ml-1">
                  {pageText.requiredTag || "(Required)"}
                </span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                  <FiUser aria-hidden="true" focusable="false" />
                </span>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={`w-full p-2.5 pl-10 rounded-xl border woodland-field ${
                    errors.fullName
                      ? "woodland-field-error"
                      : formData.fullName
                      ? "woodland-field-filled"
                      : "border-black/15 dark:border-white/20"
                  } focus:outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/30`}
                />
              </div>
              {errors.fullName && (
                <p className="text-[length:max(18px,1rem)] mt-1 woodland-line">{validationMessage(errors.fullName)}</p>
              )}
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="block text-[length:max(18px,1rem)] font-normal mb-1.5 woodland-line">
                {pageText.emailLabel || "Email Address"}{" "}
                <span className="italic ml-1">
                  {pageText.requiredTag || "(Required)"}
                </span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                  <FiMail aria-hidden="true" focusable="false" />
                </span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full p-2.5 pl-10 rounded-xl border woodland-field ${
                    errors.email
                      ? "woodland-field-error"
                      : formData.email
                      ? "woodland-field-filled"
                      : "border-black/15 dark:border-white/20"
                  } focus:outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/30`}
                />
              </div>
              {errors.email && (
                <p className="text-[length:max(18px,1rem)] mt-1 woodland-line">{validationMessage(errors.email)}</p>
              )}

              {/* Email domain suggestions */}
              {emailSuggestions.length > 0 && (
                <div className="mt-2 text-[length:max(18px,1rem)] woodland-line">
                  <span className="mr-2">
                    {pageText.suggestionsLabel || "Suggestions:"}
                  </span>
                  {emailSuggestions.map(({ local, domain }) => (
                    <button
                      key={domain}
                      type="button"
                      onClick={() => applyEmailSuggestion(local, domain)}
                      className="inline-flex items-center px-2.5 py-0.5 mr-2 mt-1 rounded-full border text-[length:max(18px,1rem)] woodland-action woodland-line"
                    >
                      {local}@{domain}
                    </button>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={handleSendOtp}
                disabled={sendingOtp || verifyingOtp}
                className="mt-3 px-4 py-1.5 text-[length:max(18px,1rem)] font-normal rounded-full transition woodland-action woodland-line"
              >
                {sendingOtp
                  ? pageText.sendingOtpBtn || "Sending..."
                  : pageText.sendOtpBtn || "Send OTP"}
              </button>

              {otpMessage && (
                <div className="mt-3" data-cy="otp-message">
                  <GentleMessage
                    kind={otpMessage.kind}
                    onDismiss={() => setOtpMessage(null)}
                  >
                    {otpMessage.textKey
                      ? t(otpMessage.textKey)
                      : otpMessage.text}
                  </GentleMessage>
                </div>
              )}
            </div>

            {/* OTP Entry */}
            {otpSent && (
              <div className="mb-4 mt-3 p-4 rounded-2xl border border-black/10 dark:border-white/10 woodland-surface">
                <label className="block text-[length:max(18px,1rem)] font-normal mb-1 woodland-line">
                  {pageText.enterOtpLabel || "Enter OTP"}
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                    <FiKey aria-hidden="true" focusable="false" />
                  </span>
                  <input
                    type="text"
                    name="otp"
                    value={formData.otp}
                    onChange={handleChange}
                    className="w-full p-2.5 pl-10 rounded-xl border woodland-field"
                  />
                </div>
                {errors.otp && (
                  <p className="text-[length:max(18px,1rem)] mt-1 woodland-line">{validationMessage(errors.otp)}</p>
                )}

                <button
                  type="button"
                  onClick={verifyOtp}
                  disabled={verifyingOtp}
                  className="mt-2.5 px-4 py-1.5 text-[length:max(18px,1rem)] font-normal rounded-full woodland-action woodland-line"
                >
                  {verifyingOtp
                    ? pageText.verifyingOtpBtn || "Verifying..."
                    : pageText.verifyOtpBtn || "Verify OTP"}
                </button>

                {verifyMessage && (
                  <div className="mt-3" data-cy="verify-message">
                    <GentleMessage
                      kind={verifyMessage.kind}
                      onDismiss={() => setVerifyMessage(null)}
                    >
                      {verifyMessage.textKey
                        ? t(verifyMessage.textKey)
                        : verifyMessage.text}
                    </GentleMessage>
                  </div>
                )}

                {formData.otpVerified && (
                  <p className="text-[length:max(18px,1rem)] mt-1.5 woodland-line">
                    {pageText.otpVerifiedMsg || "✔ Email verified successfully."}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Section B: Inquiry Details */}
          <div>
            <h2 className="text-xl font-normal mb-4 pb-2 border-b border-black/10 dark:border-white/10 woodland-line">
              {pageText.inquiryDetailsHeading || "Inquiry Details"}
            </h2>

            {/* Inquiry Type */}
            <div className="mb-5">
              <label className="block text-[length:max(18px,1rem)] font-normal mb-1.5 woodland-line">
                {pageText.inquiryTypeLabel || "Inquiry Type"}{" "}
                <span className="italic ml-1">
                  {pageText.requiredTag || "(Required)"}
                </span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                  <FiFolder aria-hidden="true" focusable="false" />
                </span>
                <select
                  name="inquiryType"
                  value={formData.inquiryType}
                  onChange={handleChange}
                  className={`w-full p-2.5 pl-10 rounded-xl border woodland-field ${
                    errors.inquiryType
                      ? "woodland-field-error"
                      : formData.inquiryType
                      ? "woodland-field-filled"
                      : "border-black/15 dark:border-white/20"
                  } focus:outline-none focus:ring-2 focus:ring-black/20`}
                >
                  <option value="">
                    {pageText.selectOption || "Select an option"}
                  </option>
                  <option value="General Inquiry">
                    {pageText.optionGeneral || "General Inquiry"}
                  </option>
                  <option value="Site Visit Request">
                    {pageText.optionVisit || "Site Visit Request"}
                  </option>
                  <option value="Burial Service Query">
                    {pageText.optionBurial || "Burial Service Query"}
                  </option>
                </select>
              </div>
              {errors.inquiryType && (
                <p className="text-[length:max(18px,1rem)] mt-1 woodland-line">
                  {validationMessage(errors.inquiryType)}
                </p>
              )}

              {inquiryHint && (
                <p className="text-[length:max(18px,1rem)] mt-1.5 woodland-line">
                  {inquiryHint}
                </p>
              )}
            </div>

            {/* Message */}
            <div>
              <label className="block text-[length:max(18px,1rem)] font-normal mb-1.5 woodland-line">
                {pageText.messageLabel || "Message (500 characters max)"}{" "}
                <span className="italic ml-1">
                  {pageText.optionalTag || "(Optional)"}
                </span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-3 pointer-events-none">
                  <FiEdit3 aria-hidden="true" focusable="false" />
                </span>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  maxLength="500"
                  rows="5"
                  style={{ resize: "vertical", minHeight: "110px" }}
                  className={`w-full p-2.5 pl-10 rounded-xl border woodland-field ${
                    errors.message
                      ? "woodland-field-error"
                      : formData.message
                      ? "woodland-field-filled"
                      : "border-black/15 dark:border-white/20"
                  } focus:outline-none focus:ring-2 focus:ring-black/20`}
                ></textarea>
              </div>

              <div className="flex justify-between text-[length:max(18px,1rem)] mt-1 woodland-line">
                <span>
                  {errors.message && (
                    <span className="woodland-warning">{validationMessage(errors.message)}</span>
                  )}
                </span>
                <span
                  className={
                    formData.message.length > 450
                      ? "woodland-warning"
                      : "woodland-warning"
                  }
                >
                  {formData.message.length}/500
                </span>
              </div>

              {/* Live Preview of Message */}
              <div className="mt-4 border border-black/10 dark:border-white/10 rounded-2xl p-4 text-[length:max(18px,1rem)] woodland-surface woodland-line">
                <p className="font-normal text-[length:max(18px,1rem)] uppercase tracking-wider mb-1 woodland-line">
                  {pageText.previewTitle || "Preview of your message:"}
                </p>
                <div className="whitespace-pre-wrap min-h-[36px] text-[length:max(18px,1rem)] sm:text-[length:max(18px,1rem)] woodland-line">
                  {formData.message.trim()
                    ? formData.message
                    : pageText.previewPlaceholder ||
                      "Your message preview will appear here as you type."}
                </div>
              </div>
            </div>
          </div>

          {/* Section C: Submit */}
          <div className="pt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="submit"
              disabled={submitting}
              style={{ transform: `translateX(${shakeOffset}px)` }}
              className="w-full sm:flex-1 py-3 px-6 rounded-full text-[length:max(18px,1rem)] font-normal shadow transition woodland-action woodland-line"
            >
              {submitting
                ? pageText.submittingBtn || "Submitting..."
                : pageText.submitBtn || "Submit Inquiry"}
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="w-full sm:w-auto py-3 px-6 rounded-full border text-[length:max(18px,1rem)] font-normal transition woodland-action woodland-line"
            >
              {pageText.clearBtn || "Clear Form"}
            </button>
          </div>

          {submitMessage && (
            <div data-cy="submit-message">
              <GentleMessage
                kind={submitMessage.kind}
                onDismiss={() => setSubmitMessage(null)}
              >
                {submitMessage.textKey
                  ? t(submitMessage.textKey)
                  : submitMessage.text}
              </GentleMessage>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default InquiryForm;
