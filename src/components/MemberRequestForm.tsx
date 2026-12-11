"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Loader2,
} from "lucide-react";
import {
  MEMBERSHIP_PLANS,
  PERSONAL_TRAINING_TIERS,

  SPECIAL_PACKAGES,
  TRAINING_PROGRAMS,
} from "@/lib/gym-data";

const SUBMIT_ENDPOINT =
  "https://ihozibniosrmupujveht.supabase.co/functions/v1/submit-member-request";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const GOAL_OPTIONS = [
  "Strength & Conditioning",
  "Weight Loss",
  "Muscle Building",
  "Hyrox & CrossFit",
  "HIIT & Functional",
  "General Fitness",
] as const;

type RequestType = "membership" | "trial";

interface FormErrors {
  first_name?: string;
  phone?: string;
  email?: string;
  dob?: string;
  preferred_start_date?: string;
  requested_trial_days?: string;
  emergency_contact_phone?: string;
}

interface PlanOption {
  value: string;
  label: string;
  planUuid?: string;
}

const PLAN_OPTIONS: PlanOption[] = [
  ...MEMBERSHIP_PLANS.map((p) => ({
    value: `Membership: ${p.tier}`,
    label: `${p.tier} (${p.duration} — ${p.price})`,
  })),
  {
    value: "Personal Training",
    label: `Personal Training (${PERSONAL_TRAINING_TIERS[0].price})`,
  },
  {
    value: "Transformation Package (3 Months)",
    label: `${SPECIAL_PACKAGES.transformation.title} (${SPECIAL_PACKAGES.transformation.duration} — ${SPECIAL_PACKAGES.transformation.price})`,
  },
  {
    value: "Day Pass (₹449/-)",
    label: `${SPECIAL_PACKAGES.dayPass.title} (${SPECIAL_PACKAGES.dayPass.price})`,
  },
  ...TRAINING_PROGRAMS.map((prog) => ({
    value: `Program: ${prog.title}`,
    label: `Program: ${prog.title}`,
  })),
];

function normalizePhone10(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

function isValidDateString(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00`);
  return !Number.isNaN(parsed.getTime());
}

export default function MemberRequestForm() {
  const [requestType, setRequestType] = useState<RequestType>("membership");

  // Required fields
  const [firstName, setFirstName] = useState("");
  const [phone, setPhone] = useState("");

  // Optional fields
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");
  const [dob, setDob] = useState("");
  const [address, setAddress] = useState("");
  const [goals, setGoals] = useState<string[]>([]);
  const [medicalNotes, setMedicalNotes] = useState("");
  const [emergencyContactName, setEmergencyContactName] = useState("");
  const [emergencyContactPhone, setEmergencyContactPhone] = useState("");
  const [emergencyContactRelation, setEmergencyContactRelation] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("Membership: Annual");
  const [preferredStartDate, setPreferredStartDate] = useState("");
  const [requestedTrialDays, setRequestedTrialDays] = useState("7");
  const [notes, setNotes] = useState("");

  // UI state
  const [showAdditional, setShowAdditional] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [apiFeedback, setApiFeedback] = useState<{
    type: "conflict" | "error";
    message: string;
  } | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const firstNameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const trialDaysRef = useRef<HTMLInputElement | null>(null);
  const startDateRef = useRef<HTMLInputElement | null>(null);
  const dobRef = useRef<HTMLInputElement | null>(null);
  const emergencyPhoneRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onSelectEnquiry = (event: Event) => {
      const custom = event as CustomEvent<{
        interest?: string;
        requestType?: RequestType;
      }>;
      if (custom.detail?.requestType) {
        setRequestType(custom.detail.requestType);
      } else {
        setRequestType("membership");
      }
      if (custom.detail?.interest) {
        const match = PLAN_OPTIONS.find(
          (o) => o.value === custom.detail?.interest
        );
        if (match) {
          setSelectedPlan(match.value);
        }
      }
      setSubmitSuccess(false);
      setApiFeedback(null);
    };

    window.addEventListener("guha:select-enquiry", onSelectEnquiry);
    return () =>
      window.removeEventListener("guha:select-enquiry", onSelectEnquiry);
  }, []);

  const validateField = (
    field: keyof FormErrors,
    value: string
  ): string | undefined => {
    switch (field) {
      case "first_name": {
        if (!value.trim()) return "First name is required.";
        if (value.trim().length < 2)
          return "First name must be at least 2 characters.";
        return undefined;
      }
      case "phone": {
        if (!value.trim()) return "Phone number is required.";
        const normalized = normalizePhone10(value);
        if (normalized.length !== 10)
          return "Enter a valid 10-digit phone number.";
        return undefined;
      }
      case "email": {
        if (!value.trim()) return undefined;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
          return "Enter an email address in the format name@example.com.";
        }
        return undefined;
      }
      case "dob": {
        if (!value.trim()) return undefined;
        if (!isValidDateString(value)) return "Enter a valid date of birth.";
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (new Date(`${value}T00:00:00`) > today) {
          return "Date of birth cannot be in the future.";
        }
        return undefined;
      }
      case "preferred_start_date": {
        if (!value.trim()) return undefined;
        if (!isValidDateString(value)) return "Enter a valid start date.";
        return undefined;
      }
      case "requested_trial_days": {
        if (requestType !== "trial") return undefined;
        const num = Number(value);
        if (!value.trim() || !Number.isInteger(num) || num < 1 || num > 90) {
          return "Trial duration must be between 1 and 90 days.";
        }
        return undefined;
      }
      case "emergency_contact_phone": {
        if (!value.trim()) return undefined;
        const normalized = normalizePhone10(value);
        if (normalized.length !== 10) {
          return "Emergency phone must contain 10 digits.";
        }
        return undefined;
      }
    }
  };

  const handleBlur = (field: keyof FormErrors, value: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: err }));
    if (err) setAnnouncement(err);
  };

  const handleInput = (
    field: keyof FormErrors,
    value: string,
    setter: (v: string) => void
  ) => {
    setter(value);
    if (apiFeedback) setApiFeedback(null);
    if (touched[field] && errors[field]) {
      const err = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const toggleGoal = (goal: string) => {
    setGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]
    );
  };

  const resetForm = () => {
    setFirstName("");
    setLastName("");
    setPhone("");
    setEmail("");
    setGender("");
    setDob("");
    setAddress("");
    setGoals([]);
    setMedicalNotes("");
    setEmergencyContactName("");
    setEmergencyContactPhone("");
    setEmergencyContactRelation("");
    setPreferredStartDate("");
    setRequestedTrialDays("7");
    setNotes("");
    setErrors({});
    setTouched({});
    setApiFeedback(null);
    setSubmitSuccess(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setApiFeedback(null);

    const nextErrors: FormErrors = {
      first_name: validateField("first_name", firstName),
      phone: validateField("phone", phone),
      email: validateField("email", email),
      dob: validateField("dob", dob),
      preferred_start_date: validateField(
        "preferred_start_date",
        preferredStartDate
      ),
      requested_trial_days: validateField(
        "requested_trial_days",
        requestedTrialDays
      ),
      emergency_contact_phone: validateField(
        "emergency_contact_phone",
        emergencyContactPhone
      ),
    };

    setTouched({
      first_name: true,
      phone: true,
      email: true,
      dob: true,
      preferred_start_date: true,
      requested_trial_days: true,
      emergency_contact_phone: true,
    });
    setErrors(nextErrors);

    if (nextErrors.first_name) {
      firstNameRef.current?.focus();
      setAnnouncement(nextErrors.first_name);
      return;
    }
    if (nextErrors.phone) {
      phoneRef.current?.focus();
      setAnnouncement(nextErrors.phone);
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      setAnnouncement(nextErrors.email);
      return;
    }
    if (nextErrors.preferred_start_date) {
      startDateRef.current?.focus();
      setAnnouncement(nextErrors.preferred_start_date);
      return;
    }
    if (nextErrors.requested_trial_days) {
      trialDaysRef.current?.focus();
      setAnnouncement(nextErrors.requested_trial_days);
      return;
    }
    if (nextErrors.dob) {
      setShowAdditional(true);
      setTimeout(() => dobRef.current?.focus(), 0);
      setAnnouncement(nextErrors.dob);
      return;
    }
    if (nextErrors.emergency_contact_phone) {
      setShowAdditional(true);
      setTimeout(() => emergencyPhoneRef.current?.focus(), 0);
      setAnnouncement(nextErrors.emergency_contact_phone);
      return;
    }

    const gymId = process.env.NEXT_PUBLIC_GYM_ID?.trim();
    if (!gymId) {
      const msg =
        "Gym registration is not configured yet (missing NEXT_PUBLIC_GYM_ID). Please call +91 77605 33112 or enquire on WhatsApp.";
      setApiFeedback({ type: "error", message: msg });
      setAnnouncement(msg);
      return;
    }

    const matchedPlan = PLAN_OPTIONS.find((p) => p.value === selectedPlan);
    const planUuid =
      matchedPlan?.planUuid && UUID_REGEX.test(matchedPlan.planUuid)
        ? matchedPlan.planUuid
        : undefined;

    const combinedNotesParts: string[] = [];
    if (selectedPlan && !planUuid) {
      combinedNotesParts.push(`Interested in: ${selectedPlan}`);
    }
    if (notes.trim()) {
      combinedNotesParts.push(notes.trim());
    }

    const payload: Record<string, unknown> = {
      gym_id: gymId,
      request_type: requestType,
      source: "website",
      first_name: firstName.trim(),
      phone: normalizePhone10(phone),
    };

    if (lastName.trim()) payload.last_name = lastName.trim();
    if (email.trim()) payload.email = email.trim();
    if (gender) payload.gender = gender;
    if (dob) payload.dob = dob;
    if (address.trim()) payload.address = address.trim();
    if (goals.length > 0) payload.goals = goals;
    if (medicalNotes.trim()) payload.medical_notes = medicalNotes.trim();
    if (emergencyContactName.trim())
      payload.emergency_contact_name = emergencyContactName.trim();
    if (emergencyContactPhone.trim())
      payload.emergency_contact_phone = normalizePhone10(emergencyContactPhone);
    if (emergencyContactRelation.trim())
      payload.emergency_contact_relation = emergencyContactRelation.trim();
    if (planUuid) payload.preferred_plan_id = planUuid;
    if (preferredStartDate) payload.preferred_start_date = preferredStartDate;
    if (requestType === "trial") {
      payload.requested_trial_days = Number(requestedTrialDays);
    }
    if (combinedNotesParts.length > 0) {
      payload.notes = combinedNotesParts.join(" | ");
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(SUBMIT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      let body: { error?: string; message?: string } | null = null;
      try {
        body = await response.json();
      } catch {
        body = null;
      }

      if (response.status === 201 || response.ok) {
        setSubmitSuccess(true);
        setAnnouncement(
          "Your request has been submitted successfully! Our gym team will review your request and contact you shortly."
        );
        return;
      }

      if (response.status === 409) {
        const conflictMsg =
          "An active request already exists for this phone number. Our team will contact you shortly.";
        setApiFeedback({ type: "conflict", message: conflictMsg });
        setAnnouncement(conflictMsg);
        return;
      }

      const apiError =
        body?.error ||
        body?.message ||
        `Unable to submit your request (HTTP ${response.status}). Please try again.`;
      setApiFeedback({ type: "error", message: apiError });
      setAnnouncement(apiError);
    } catch {
      const networkMsg =
        "Network or connection error while submitting your request. Please check your connection and try again.";
      setApiFeedback({ type: "error", message: networkMsg });
      setAnnouncement(networkMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="bg-[#151515] p-7 sm:p-10">
        <div className="visually-hidden" aria-live="polite" role="status">
          {announcement}
        </div>
        <div className="border border-accent/45 bg-[#080808] p-6 sm:p-8">
          <div className="flex items-start gap-3.5">
            <CheckCircle2
              aria-hidden="true"
              className="mt-0.5 h-6 w-6 shrink-0 text-accent"
            />
            <div>
              <p className="font-mono-tech text-[0.68rem] tracking-[0.22em] text-accent uppercase">
                {requestType === "trial"
                  ? "Free Trial Booked"
                  : "Membership Request Submitted"}
              </p>
              <h3 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white uppercase">
                REQUEST RECEIVED
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#D4D4D4] sm:text-base">
                Your request has been submitted successfully! Our gym team will
                review your request and contact you shortly.
              </p>
              <button
                type="button"
                onClick={resetForm}
                className="mt-6 border border-white/25 px-5 py-2.5 font-mono-tech text-[0.7rem] tracking-[0.18em] text-white uppercase transition-colors hover:border-accent hover:text-accent"
              >
                Submit Another Request
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#151515] p-7 sm:p-10">
      <div className="visually-hidden" aria-live="polite" role="status">
        {announcement}
      </div>

      <p className="font-mono-tech text-[0.7rem] tracking-[0.24em] text-accent uppercase">
        Online Registration
      </p>
      <h3 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
        START YOUR TRANSFORMATION
      </h3>
      <p className="mt-2 text-sm text-[#A0A0A0]">
        Choose to apply for a membership or book a free trial at GUHA FITNESS
        Talaghattapura.
      </p>

      {/* Request Type Tabs */}
      <div
        role="tablist"
        aria-label="Registration type"
        className="mt-6 grid grid-cols-2 border border-white/15 bg-[#080808] p-1"
      >
        <button
          type="button"
          role="tab"
          id="tab-membership"
          aria-selected={requestType === "membership"}
          aria-controls="member-request-panel"
          onClick={() => {
            setRequestType("membership");
            setApiFeedback(null);
          }}
          className={`min-h-11 px-3 py-2.5 font-mono-tech text-xs font-bold tracking-[0.16em] uppercase transition-colors ${requestType === "membership"
              ? "bg-accent text-accent-ink"
              : "text-[#A0A0A0] hover:text-white"
            }`}
        >
          Join Membership
        </button>
        <button
          type="button"
          role="tab"
          id="tab-trial"
          aria-selected={requestType === "trial"}
          aria-controls="member-request-panel"
          onClick={() => {
            setRequestType("trial");
            setApiFeedback(null);
          }}
          className={`min-h-11 px-3 py-2.5 font-mono-tech text-xs font-bold tracking-[0.16em] uppercase transition-colors ${requestType === "trial"
              ? "bg-accent text-accent-ink"
              : "text-[#A0A0A0] hover:text-white"
            }`}
        >
          Book Free Trial
        </button>
      </div>

      {/* API Error / 409 Conflict Banner */}
      {apiFeedback && (
        <div
          role="alert"
          className={`mt-6 flex items-start gap-3 border p-4 text-sm ${apiFeedback.type === "conflict"
              ? "border-accent/55 bg-[#080808] text-white"
              : "border-[#ff5a5f]/70 bg-[#2a0e10]/60 text-[#ffd2d4]"
            }`}
        >
          <AlertCircle
            aria-hidden="true"
            className={`mt-0.5 h-4 w-4 shrink-0 ${apiFeedback.type === "conflict" ? "text-accent" : "text-[#ff8a8e]"
              }`}
          />
          <span>{apiFeedback.message}</span>
        </div>
      )}

      <form
        id="member-request-panel"
        role="tabpanel"
        aria-labelledby={
          requestType === "membership" ? "tab-membership" : "tab-trial"
        }
        onSubmit={handleSubmit}
        noValidate
        className="mt-7 space-y-5"
      >
        {/* First Name & Last Name */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="req-first-name"
              className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
            >
              First Name <span aria-hidden="true" className="text-accent">*</span>
            </label>
            <input
              ref={firstNameRef}
              id="req-first-name"
              name="first_name"
              type="text"
              required
              autoComplete="given-name"
              enterKeyHint="next"
              value={firstName}
              onChange={(e) =>
                handleInput("first_name", e.target.value, setFirstName)
              }
              onBlur={(e) => handleBlur("first_name", e.target.value)}
              aria-invalid={errors.first_name ? "true" : "false"}
              aria-describedby={
                errors.first_name ? "req-first-name-error" : undefined
              }
              className={`guha-input min-h-12 w-full border bg-[#080808] px-4 py-3 text-base text-white placeholder:text-[#6B6B6B] ${errors.first_name
                  ? "user-invalid-fallback border-[#ff5a5f]"
                  : "border-white/20 focus:border-accent"
                }`}
              placeholder="First name"
            />
            {errors.first_name && (
              <p
                id="req-first-name-error"
                className="mt-2 flex items-center gap-2 text-xs text-[#ff8a8e]"
              >
                <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.first_name}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="req-last-name"
              className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
            >
              Last Name
            </label>
            <input
              id="req-last-name"
              name="last_name"
              type="text"
              autoComplete="family-name"
              enterKeyHint="next"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="min-h-12 w-full border border-white/20 bg-[#080808] px-4 py-3 text-base text-white placeholder:text-[#6B6B6B] focus:border-accent"
              placeholder="Last name (optional)"
            />
          </div>
        </div>

        {/* Phone & Email */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="req-phone"
              className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
            >
              Phone (10-digit){" "}
              <span aria-hidden="true" className="text-accent">*</span>
            </label>
            <input
              ref={phoneRef}
              id="req-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              required
              autoComplete="tel"
              enterKeyHint="next"
              value={phone}
              onChange={(e) => handleInput("phone", e.target.value, setPhone)}
              onBlur={(e) => handleBlur("phone", e.target.value)}
              aria-invalid={errors.phone ? "true" : "false"}
              aria-describedby={errors.phone ? "req-phone-error" : undefined}
              className={`guha-input min-h-12 w-full border bg-[#080808] px-4 py-3 text-base text-white placeholder:text-[#6B6B6B] ${errors.phone
                  ? "user-invalid-fallback border-[#ff5a5f]"
                  : "border-white/20 focus:border-accent"
                }`}
              placeholder="98XXXXXXXX"
            />
            {errors.phone && (
              <p
                id="req-phone-error"
                className="mt-2 flex items-center gap-2 text-xs text-[#ff8a8e]"
              >
                <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="req-email"
              className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
            >
              Email
            </label>
            <input
              ref={emailRef}
              id="req-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              value={email}
              onChange={(e) => handleInput("email", e.target.value, setEmail)}
              onBlur={(e) => handleBlur("email", e.target.value)}
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby={errors.email ? "req-email-error" : undefined}
              className={`guha-input min-h-12 w-full border bg-[#080808] px-4 py-3 text-base text-white placeholder:text-[#6B6B6B] ${errors.email
                  ? "user-invalid-fallback border-[#ff5a5f]"
                  : "border-white/20 focus:border-accent"
                }`}
              placeholder="you@example.com"
            />
            {errors.email && (
              <p
                id="req-email-error"
                className="mt-2 flex items-center gap-2 text-xs text-[#ff8a8e]"
              >
                <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>
        </div>

        {/* Trial-specific or Membership Plan + Start Date */}
        {requestType === "trial" ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="req-start-date"
                className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
              >
                Preferred Start Date
              </label>
              <input
                ref={startDateRef}
                id="req-start-date"
                name="preferred_start_date"
                type="date"
                value={preferredStartDate}
                onChange={(e) =>
                  handleInput(
                    "preferred_start_date",
                    e.target.value,
                    setPreferredStartDate
                  )
                }
                onBlur={(e) =>
                  handleBlur("preferred_start_date", e.target.value)
                }
                aria-invalid={errors.preferred_start_date ? "true" : "false"}
                aria-describedby={
                  errors.preferred_start_date
                    ? "req-start-date-error"
                    : undefined
                }
                className="min-h-12 w-full border border-white/20 bg-[#080808] px-4 py-3 text-base text-white focus:border-accent"
              />
              {errors.preferred_start_date && (
                <p
                  id="req-start-date-error"
                  className="mt-2 flex items-center gap-2 text-xs text-[#ff8a8e]"
                >
                  <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.preferred_start_date}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="req-trial-days"
                className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
              >
                Trial Duration (1–90 Days)
              </label>
              <input
                ref={trialDaysRef}
                id="req-trial-days"
                name="requested_trial_days"
                type="number"
                min={1}
                max={90}
                value={requestedTrialDays}
                onChange={(e) =>
                  handleInput(
                    "requested_trial_days",
                    e.target.value,
                    setRequestedTrialDays
                  )
                }
                onBlur={(e) =>
                  handleBlur("requested_trial_days", e.target.value)
                }
                aria-invalid={errors.requested_trial_days ? "true" : "false"}
                aria-describedby={
                  errors.requested_trial_days
                    ? "req-trial-days-error"
                    : undefined
                }
                className={`guha-input min-h-12 w-full border bg-[#080808] px-4 py-3 text-base text-white focus:border-accent ${errors.requested_trial_days
                    ? "user-invalid-fallback border-[#ff5a5f]"
                    : "border-white/20"
                  }`}
              />
              {errors.requested_trial_days && (
                <p
                  id="req-trial-days-error"
                  className="mt-2 flex items-center gap-2 text-xs text-[#ff8a8e]"
                >
                  <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.requested_trial_days}</span>
                </p>
              )}
            </div>
          </div>
        ) : null}

        {/* Preferred Plan & Start Date (optional for trial) */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className={requestType === "trial" ? "sm:col-span-2" : ""}>
            <label
              htmlFor="req-plan"
              className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
            >
              {requestType === "trial"
                ? "Preferred Plan (Optional)"
                : "Preferred Plan / Package"}
            </label>
            <select
              id="req-plan"
              name="preferred_plan"
              value={selectedPlan}
              onChange={(e) => setSelectedPlan(e.target.value)}
              className="min-h-12 w-full border border-white/20 bg-[#080808] px-4 py-3 text-base text-white focus:border-accent"
            >
              {requestType === "trial" && (
                <option value="">Undecided — Decide after trial</option>
              )}
              {PLAN_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {requestType === "membership" && (
            <div>
              <label
                htmlFor="req-start-date-membership"
                className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
              >
                Preferred Start Date
              </label>
              <input
                ref={startDateRef}
                id="req-start-date-membership"
                name="preferred_start_date"
                type="date"
                value={preferredStartDate}
                onChange={(e) =>
                  handleInput(
                    "preferred_start_date",
                    e.target.value,
                    setPreferredStartDate
                  )
                }
                onBlur={(e) =>
                  handleBlur("preferred_start_date", e.target.value)
                }
                aria-invalid={errors.preferred_start_date ? "true" : "false"}
                className="min-h-12 w-full border border-white/20 bg-[#080808] px-4 py-3 text-base text-white focus:border-accent"
              />
            </div>
          )}
        </div>

        {/* Goals Multi-Select */}
        <fieldset>
          <legend className="mb-2.5 font-mono-tech text-xs tracking-[0.18em] text-white uppercase">
            Fitness Goals (Optional)
          </legend>
          <div className="flex flex-wrap gap-2">
            {GOAL_OPTIONS.map((goal) => {
              const selected = goals.includes(goal);
              return (
                <button
                  key={goal}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleGoal(goal)}
                  className={`min-h-9 border px-3 py-1.5 font-mono-tech text-[0.68rem] tracking-wider uppercase transition-colors ${selected
                      ? "border-accent bg-accent text-accent-ink font-bold"
                      : "border-white/15 bg-[#080808] text-[#D4D4D4] hover:border-white/40"
                    }`}
                >
                  {goal}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Notes */}
        <div>
          <label
            htmlFor="req-notes"
            className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
          >
            Notes
          </label>
          <textarea
            id="req-notes"
            name="notes"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full border border-white/20 bg-[#080808] px-4 py-3 text-base text-white placeholder:text-[#6B6B6B] focus:border-accent"
            placeholder="Preferred workout slot, questions, or training background..."
          />
        </div>

        {/* Collapsible Optional Profile & Emergency Details */}
        <div className="border-t border-white/10 pt-4">
          <button
            type="button"
            aria-expanded={showAdditional}
            aria-controls="req-additional-details"
            onClick={() => setShowAdditional((prev) => !prev)}
            className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-[0.16em] text-[#A0A0A0] uppercase transition-colors hover:text-accent"
          >
            <span>Additional Details (DOB, Gender, Address, Emergency)</span>
            <ChevronDown
              aria-hidden="true"
              className={`h-4 w-4 transition-transform duration-200 ${showAdditional ? "rotate-180 text-accent" : ""
                }`}
            />
          </button>

          {showAdditional && (
            <div
              id="req-additional-details"
              className="mt-5 space-y-5 border border-white/10 bg-[#080808]/60 p-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="req-gender"
                    className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
                  >
                    Gender
                  </label>
                  <select
                    id="req-gender"
                    name="gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="min-h-11 w-full border border-white/20 bg-[#080808] px-3.5 py-2.5 text-sm text-white focus:border-accent"
                  >
                    <option value="">Prefer not to say</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="req-dob"
                    className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
                  >
                    Date of Birth
                  </label>
                  <input
                    ref={dobRef}
                    id="req-dob"
                    name="dob"
                    type="date"
                    autoComplete="bday"
                    value={dob}
                    onChange={(e) =>
                      handleInput("dob", e.target.value, setDob)
                    }
                    onBlur={(e) => handleBlur("dob", e.target.value)}
                    aria-invalid={errors.dob ? "true" : "false"}
                    aria-describedby={errors.dob ? "req-dob-error" : undefined}
                    className="min-h-11 w-full border border-white/20 bg-[#080808] px-3.5 py-2.5 text-sm text-white focus:border-accent"
                  />
                  {errors.dob && (
                    <p
                      id="req-dob-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#ff8a8e]"
                    >
                      <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.dob}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="req-address"
                  className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
                >
                  Address
                </label>
                <input
                  id="req-address"
                  name="address"
                  type="text"
                  autoComplete="street-address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="min-h-11 w-full border border-white/20 bg-[#080808] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6B6B6B] focus:border-accent"
                  placeholder="Area / street address"
                />
              </div>

              <div>
                <label
                  htmlFor="req-medical-notes"
                  className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
                >
                  Medical Notes
                </label>
                <input
                  id="req-medical-notes"
                  name="medical_notes"
                  type="text"
                  value={medicalNotes}
                  onChange={(e) => setMedicalNotes(e.target.value)}
                  className="min-h-11 w-full border border-white/20 bg-[#080808] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6B6B6B] focus:border-accent"
                  placeholder="Any injuries or conditions trainers should know"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="req-emg-name"
                    className="mb-2 block font-mono-tech text-[0.68rem] tracking-[0.14em] text-white uppercase"
                  >
                    Emergency Name
                  </label>
                  <input
                    id="req-emg-name"
                    name="emergency_contact_name"
                    type="text"
                    value={emergencyContactName}
                    onChange={(e) => setEmergencyContactName(e.target.value)}
                    className="min-h-11 w-full border border-white/20 bg-[#080808] px-3 py-2 text-sm text-white placeholder:text-[#6B6B6B] focus:border-accent"
                    placeholder="Contact name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="req-emg-phone"
                    className="mb-2 block font-mono-tech text-[0.68rem] tracking-[0.14em] text-white uppercase"
                  >
                    Emergency Phone
                  </label>
                  <input
                    ref={emergencyPhoneRef}
                    id="req-emg-phone"
                    name="emergency_contact_phone"
                    type="tel"
                    inputMode="tel"
                    value={emergencyContactPhone}
                    onChange={(e) =>
                      handleInput(
                        "emergency_contact_phone",
                        e.target.value,
                        setEmergencyContactPhone
                      )
                    }
                    onBlur={(e) =>
                      handleBlur("emergency_contact_phone", e.target.value)
                    }
                    aria-invalid={
                      errors.emergency_contact_phone ? "true" : "false"
                    }
                    className="min-h-11 w-full border border-white/20 bg-[#080808] px-3 py-2 text-sm text-white placeholder:text-[#6B6B6B] focus:border-accent"
                    placeholder="10-digit phone"
                  />
                  {errors.emergency_contact_phone && (
                    <p className="mt-1 text-[0.7rem] text-[#ff8a8e]">
                      {errors.emergency_contact_phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="req-emg-relation"
                    className="mb-2 block font-mono-tech text-[0.68rem] tracking-[0.14em] text-white uppercase"
                  >
                    Relation
                  </label>
                  <input
                    id="req-emg-relation"
                    name="emergency_contact_relation"
                    type="text"
                    value={emergencyContactRelation}
                    onChange={(e) =>
                      setEmergencyContactRelation(e.target.value)
                    }
                    className="min-h-11 w-full border border-white/20 bg-[#080808] px-3 py-2 text-sm text-white placeholder:text-[#6B6B6B] focus:border-accent"
                    placeholder="e.g. Parent / Spouse"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          data-magnetic="true"
          className="group inline-flex min-h-13 w-full items-center justify-center gap-3 bg-accent px-7 py-4 text-xs font-bold tracking-[0.22em] text-accent-ink uppercase transition-all duration-300 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
              <span>Submitting Request...</span>
            </>
          ) : (
            <>
              <span>
                {requestType === "trial"
                  ? "Book Free Trial"
                  : "Submit Membership Request"}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
