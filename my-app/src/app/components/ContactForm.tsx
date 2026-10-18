"use client";

import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [messageError, setMessageError] = useState("");

  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    let hasError = false;

    if (name.trim() === "") {
      setNameError("Please enter your name");
      hasError = true;
    } else {
      setNameError("");
    }

    if (email.trim() === "") {
      setEmailError("Please enter your email");
      hasError = true;
    } else if (!email.includes("@") || !email.includes(".")) {
      setEmailError("Please enter a valid email address");
      hasError = true;
    } else {
      setEmailError("");
    }

    if (message.trim().length < 50) {
      setMessageError("Message must be at least 50 characters");
      hasError = true;
    } else if (message.trim().length > 5000) {
      setMessageError("Message must be no longer than 5000 characters");
      hasError = true;
    } else {
      setMessageError("");
    }

    if (hasError) return;

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("message", message);
    const honeypot = e.currentTarget.elements.namedItem("website") as HTMLInputElement | null;
    formData.append("website", honeypot?.value ?? "");

    const res = await fetch("/api/contact", {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      setSent(true);
      setName("");
      setEmail("");
      setMessage("");
    } else if (res.status === 429) {
      setMessageError(await res.text());
    } else {
      setMessageError("Something went wrong. Please try again.");
    }
  }

  const inputClass =
    "w-full rounded-lg border border-slate-700 bg-slate-800/80 px-4 py-3 text-base text-white placeholder:text-slate-500 transition focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30";
  const labelClass = "text-sm sm:text-base font-medium text-slate-200";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-5 sm:gap-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-7 md:p-8 lg:col-span-3"
    >
      <div className="grid gap-5 sm:gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className={labelClass}>
            Name <span className="text-red-400">*</span>
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
          {nameError && <p className="text-sm text-red-400">{nameError}</p>}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className={labelClass}>
            Email <span className="text-red-400">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
          {emailError && <p className="text-sm text-red-400">{emailError}</p>}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className={labelClass}>
          Message <span className="text-red-400">*</span>
        </label>
        <textarea
          id="message"
          rows={7}
          placeholder="How can I help?"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputClass} resize-none`}
        />
        <div className="flex items-start justify-between gap-3">
          {messageError ? (
            <p className="text-sm text-red-400">{messageError}</p>
          ) : (
            <p className="text-sm text-slate-500">At least 50 characters</p>
          )}
          <p className={`shrink-0 text-sm ${message.trim().length >= 50 ? "text-emerald-400" : "text-slate-500"}`}>
            {message.trim().length}/50
          </p>
        </div>
      </div>

      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
        <button
          type="submit"
          className="w-full sm:w-auto rounded-lg bg-sky-500 px-6 sm:px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-sky-400"
        >
          Send message
        </button>
        {sent && <p className="text-sm text-emerald-400">Thanks! Your message has been sent.</p>}
      </div>
    </form>
  );
}
