/** @author Maher
 * @file Contact.jsx
 * @description Contact & Inquiry Form component recreated in the "Rooted" woodland
 * theme and localized via LanguageContext. Features validation, OTP handling,
 * email suggestions, dynamic inquiry hints, and live message preview.
 *
 * Jira: SCRUM-8 | SRS: [ID 101], [ID 201], [ID 410]
 */

import React, { useState, useEffect } from "react";
import axios from "axios";
import { usePageText } from "../context/LanguageContext";
import SectionAudioButton from "../Components/SectionAudioButton";
import heroBg from "../assets/Light BG Image.jpg";

const InquiryForm = () => {
  const { pageText, language } = usePageText("contact");
  const errText = pageText.errors || {};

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
  const [shakeOffset, setShakeOffset] = useState(0);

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleSendOtp = async () => {
    if (!validateEmail(formData.email)) {
      setErrors({
        ...errors,
        email:
          errText.emailBeforeOtp || "Enter a valid email before sending OTP.",
      });
      return;
    }

    try {
      setSendingOtp(true);
      const res = await axios.post("/api/send-otp", { email: formData.email });
      setOtpSent(true);
      alert(res.data.message);
    } catch {
      alert("Failed to send OTP.");
    } finally {
      setSendingOtp(false);
    }
  };

  const verifyOtp = async () => {
    if (!formData.otp) {
      setErrors({
        ...errors,
        otp: errText.otpRequired || "Enter the OTP before verifying.",
      });
      return;
    }

    try {
      setVerifyingOtp(true);
      const res = await axios.post("/api/verify-otp", {
        email: formData.email,
        otp: formData.otp,
      });
      setFormData({ ...formData, otpVerified: true });
      alert(res.data.message);
    } catch {
      alert("Incorrect OTP.");
    } finally {
      setVerifyingOtp(false);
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
    setFormData({ ...formData, email: nextEmail });
    if (errors.email) setErrors({ ...errors, email: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    const newErrors = {};
    if (!formData.fullName)
      newErrors.fullName =
        errText.fullNameRequired || "Full Name is required.";
    if (!formData.email)
      newErrors.email = errText.emailRequired || "Email is required.";
    else if (!validateEmail(formData.email))
      newErrors.email =
        errText.emailInvalid || "Enter a valid email address.";

    if (!formData.inquiryType)
      newErrors.inquiryType =
        errText.inquiryTypeRequired || "Please choose an inquiry type.";

    if (formData.message && formData.message.length > 500) {
      newErrors.message =
        errText.messageTooLong || "Message exceeds 500 characters.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length !== 0) {
      setFormError(
        errText.formError ||
          "Please fill in all required fields correctly before submitting the form."
      );
      triggerShake();
      return;
    }

    try {
      setSubmitting(true);
      const res = await axios.post("/api/send-confirmation", {
        email: formData.email,
        fullName: formData.fullName,
        inquiryType: formData.inquiryType,
        message: formData.message,
      });

      alert(res.data.message);
      setSubmitted(true);

      setFormData({
        fullName: "",
        email: "",
        inquiryType: "",
        message: "",
        otp: "",
        otpVerified: false,
      });
      setOtpSent(false);
      setErrors({});
      setFormError("");
    } catch {
      alert("Failed to submit form.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleClear = () => {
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
    setOtpSent(false);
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
      className="min-h-screen bg-[#f4f6f4] text-neutral-900 dark:bg-[#0d0f0e] dark:text-neutral-100"
      data-cy="contact-page"
    >
      {/* Misty Hero Header */}
      <section
        className="relative w-full bg-cover bg-center -mt-20 pt-28 pb-14 px-6 text-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(244,246,244,0.92) 0%, rgba(244,246,244,0.75) 55%, rgba(244,246,244,1) 100%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.22em] text-neutral-700 mb-2">
            {pageText.badge || "GET IN TOUCH"}
          </p>
          <h1 className="text-3xl sm:text-5xl font-normal tracking-tight text-neutral-950">
            {pageText.pageTitle || "Contact & Inquiry Form"}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-neutral-700 max-w-xl mx-auto">
            {pageText.subtitle}
          </p>
          {language !== "mic" && (
            <div className="mt-3 text-neutral-900">
              <SectionAudioButton pageId="contact" sectionId="intro" sectionTitle={pageText.pageTitle} tone="light" />
            </div>
          )}
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-5 pb-16">
        {/* Success Banner */}
        {submitted && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-100 text-emerald-900 border border-emerald-300 text-sm">
            {pageText.successBanner ||
              "Your form has been submitted successfully!"}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-8 bg-white dark:bg-[#151816] border border-black/10 dark:border-white/10 shadow-xl rounded-3xl p-6 sm:p-10 transition-opacity duration-500"
        >
          {/* GLOBAL ERROR MESSAGE */}
          {formError && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-300 dark:border-red-800">
              <p className="text-red-600 dark:text-red-300 text-sm">
                {formError}
              </p>
            </div>
          )}

          {/* Section A: Personal Information */}
          <div>
            <h2 className="text-xl font-medium mb-4 pb-2 border-b border-black/10 dark:border-white/10">
              {pageText.personalInfoHeading || "Personal Information"}
            </h2>

            {/* Full Name */}
            <div className="mb-5">
              <label className="block text-sm font-medium mb-1.5">
                {pageText.fullNameLabel || "Full Name"}{" "}
                <span className="italic text-neutral-400 ml-1">
                  {pageText.requiredTag || "(Required)"}
                </span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                  👤
                </span>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={`w-full p-2.5 pl-10 rounded-xl border bg-transparent ${
                    errors.fullName
                      ? "border-red-500"
                      : formData.fullName
                      ? "border-emerald-600"
                      : "border-black/15 dark:border-white/20"
                  } focus:outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/30`}
                />
              </div>
              {errors.fullName && (
                <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
              )}
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1.5">
                {pageText.emailLabel || "Email Address"}{" "}
                <span className="italic text-neutral-400 ml-1">
                  {pageText.requiredTag || "(Required)"}
                </span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                  ✉️
                </span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full p-2.5 pl-10 rounded-xl border bg-transparent ${
                    errors.email
                      ? "border-red-500"
                      : formData.email
                      ? "border-emerald-600"
                      : "border-black/15 dark:border-white/20"
                  } focus:outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/30`}
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}

              {/* Email domain suggestions */}
              {emailSuggestions.length > 0 && (
                <div className="mt-2 text-xs text-neutral-700 dark:text-neutral-200">
                  <span className="mr-2">
                    {pageText.suggestionsLabel || "Suggestions:"}
                  </span>
                  {emailSuggestions.map(({ local, domain }) => (
                    <button
                      key={domain}
                      type="button"
                      onClick={() => applyEmailSuggestion(local, domain)}
                      className="inline-flex items-center px-2.5 py-0.5 mr-2 mt-1 rounded-full border border-neutral-300 dark:border-neutral-600 text-xs hover:bg-neutral-100 dark:hover:bg-neutral-800"
                    >
                      {local}@{domain}
                    </button>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={handleSendOtp}
                disabled={sendingOtp}
                className="mt-3 px-4 py-1.5 text-xs font-medium bg-neutral-900 dark:bg-white text-white dark:text-black rounded-full hover:opacity-90 disabled:opacity-60 transition"
              >
                {sendingOtp
                  ? pageText.sendingOtpBtn || "Sending..."
                  : pageText.sendOtpBtn || "Send OTP"}
              </button>
            </div>

            {/* OTP Entry */}
            {otpSent && (
              <div className="mb-4 mt-3 p-4 rounded-2xl border border-black/10 dark:border-white/10 bg-[#f4f6f4] dark:bg-black/30">
                <label className="block text-sm font-medium mb-1">
                  {pageText.enterOtpLabel || "Enter OTP"}
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                    🔑
                  </span>
                  <input
                    type="text"
                    name="otp"
                    value={formData.otp}
                    onChange={handleChange}
                    className="w-full p-2.5 pl-10 rounded-xl border border-black/15 dark:border-white/20 bg-white dark:bg-neutral-900"
                  />
                </div>
                {errors.otp && (
                  <p className="text-red-500 text-xs mt-1">{errors.otp}</p>
                )}

                <button
                  type="button"
                  onClick={verifyOtp}
                  disabled={verifyingOtp}
                  className="mt-2.5 px-4 py-1.5 text-xs font-medium bg-emerald-800 text-white rounded-full hover:bg-emerald-700 disabled:opacity-60"
                >
                  {verifyingOtp
                    ? pageText.verifyingOtpBtn || "Verifying..."
                    : pageText.verifyOtpBtn || "Verify OTP"}
                </button>

                {formData.otpVerified && (
                  <p className="text-emerald-700 dark:text-emerald-400 text-xs mt-1.5">
                    {pageText.otpVerifiedMsg || "✔ Email verified successfully."}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Section B: Inquiry Details */}
          <div>
            <h2 className="text-xl font-medium mb-4 pb-2 border-b border-black/10 dark:border-white/10">
              {pageText.inquiryDetailsHeading || "Inquiry Details"}
            </h2>

            {/* Inquiry Type */}
            <div className="mb-5">
              <label className="block text-sm font-medium mb-1.5">
                {pageText.inquiryTypeLabel || "Inquiry Type"}{" "}
                <span className="italic text-neutral-400 ml-1">
                  {pageText.requiredTag || "(Required)"}
                </span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                  📂
                </span>
                <select
                  name="inquiryType"
                  value={formData.inquiryType}
                  onChange={handleChange}
                  className={`w-full p-2.5 pl-10 rounded-xl border bg-white dark:bg-neutral-900 ${
                    errors.inquiryType
                      ? "border-red-500"
                      : formData.inquiryType
                      ? "border-emerald-600"
                      : "border-black/15 dark:border-white/20"
                  } focus:outline-none focus:ring-2 focus:ring-black/20`}
                >
                  <option value="">
                    {pageText.selectOption || "Select an option"}
                  </option>
                  <option value="General Inquiry">
                    {pageText.optionGeneral || "📌 General Inquiry"}
                  </option>
                  <option value="Site Visit Request">
                    {pageText.optionVisit || "🌲 Site Visit Request"}
                  </option>
                  <option value="Burial Service Query">
                    {pageText.optionBurial || "⚰ Burial Service Query"}
                  </option>
                </select>
              </div>
              {errors.inquiryType && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.inquiryType}
                </p>
              )}

              {inquiryHint && (
                <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-1.5">
                  {inquiryHint}
                </p>
              )}
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium mb-1.5">
                {pageText.messageLabel || "Message (500 characters max)"}{" "}
                <span className="italic text-neutral-400 ml-1">
                  {pageText.optionalTag || "(Optional)"}
                </span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-3 pointer-events-none">
                  📝
                </span>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  maxLength="500"
                  rows="5"
                  style={{ resize: "vertical", minHeight: "110px" }}
                  className={`w-full p-2.5 pl-10 rounded-xl border bg-transparent ${
                    errors.message
                      ? "border-red-500"
                      : formData.message
                      ? "border-emerald-600"
                      : "border-black/15 dark:border-white/20"
                  } focus:outline-none focus:ring-2 focus:ring-black/20`}
                ></textarea>
              </div>

              <div className="flex justify-between text-xs mt-1">
                <span>
                  {errors.message && (
                    <span className="text-red-500">{errors.message}</span>
                  )}
                </span>
                <span
                  className={
                    formData.message.length > 450
                      ? "text-red-500"
                      : "text-neutral-500"
                  }
                >
                  {formData.message.length}/500
                </span>
              </div>

              {/* Live Preview of Message */}
              <div className="mt-4 border border-black/10 dark:border-white/10 rounded-2xl p-4 bg-[#f4f6f4] dark:bg-black/30 text-sm">
                <p className="font-medium text-xs uppercase tracking-wider text-neutral-500 mb-1">
                  {pageText.previewTitle || "Preview of your message:"}
                </p>
                <div className="whitespace-pre-wrap text-neutral-800 dark:text-neutral-100 min-h-[36px] text-xs sm:text-sm">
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
              className="w-full sm:flex-1 py-3 px-6 rounded-full bg-black dark:bg-white text-white dark:text-black text-sm font-medium shadow hover:opacity-90 disabled:opacity-60 transition"
            >
              {submitting
                ? pageText.submittingBtn || "Submitting..."
                : pageText.submitBtn || "Submit Inquiry"}
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="w-full sm:w-auto py-3 px-6 rounded-full border border-black/20 dark:border-white/20 text-neutral-800 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-white/10 text-sm font-medium transition"
            >
              {pageText.clearBtn || "Clear Form"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InquiryForm;
