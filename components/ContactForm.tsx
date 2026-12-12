"use client";

import { useRef, useState } from "react";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { trackContactSubmit, trackLead } from "@/lib/analytics";
import { getVisitSource } from "@/lib/attribution";

export type InquiryType = "project" | "review";

const INQUIRY_OPTIONS: { value: InquiryType; label: string; hint: string }[] = [
    { value: "project", label: "Talk about a project", hint: "A new site, a redesign, or ongoing work" },
    { value: "review", label: "Get a quick site review", hint: "I'll email you what I'd fix first. No call needed" },
];

export default function ContactForm({ defaultType = "project" }: { defaultType?: InquiryType }) {
    const [inquiryType, setInquiryType] = useState<InquiryType>(defaultType);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState<boolean | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const turnstileRef = useRef<TurnstileInstance>(null);

    const isReview = inquiryType === "review";

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!token) return;

        // Capture the form now — React nulls e.currentTarget once the
        // handler yields at the first await.
        const form = e.currentTarget;
        const formData = new FormData(form);
        const source = getVisitSource();

        setLoading(true);
        setSuccess(null);
        setErrorMessage(null);

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: formData.get("name"),
                    email: formData.get("email"),
                    website: formData.get("website"),
                    message: formData.get("message"),
                    inquiryType,
                    source,
                    turnstileToken: token,
                }),
            });

            if (res.ok) {
                setSuccess(true);
                form.reset();
                trackContactSubmit({
                    inquiryType,
                    landingPage: source.landingPage,
                    // The page viewed just before the contact page.
                    previousPage: source.pages[source.pages.length - 2],
                });
                trackLead(isReview ? "Site Review Request" : "Contact");
            } else {
                const data = await res.json().catch(() => null);
                setSuccess(false);
                setErrorMessage(
                    data?.error === "Bot check failed"
                        ? "The verification check failed or expired. Please complete it again and resubmit."
                        : data?.error === "Invalid fields"
                          ? "Please check that your email and website address are valid and try again."
                          : null
                );
            }
        } catch {
            setSuccess(false);
        } finally {
            setLoading(false);
            turnstileRef.current?.reset();
            setToken(null);
        }
    }

    const inputClass =
        "w-full bg-black border border-neutral-700 px-4 py-3 text-white placeholder-neutral-500 " +
        "focus:outline-none focus:border-neutral-500 focus:shadow-[0_0_16px_rgba(34,211,238,0.4)] " +
        "transition-all duration-200";

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <fieldset>
                <legend className="mb-3 text-sm font-medium text-neutral-300">What can I help with?</legend>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {INQUIRY_OPTIONS.map((option) => {
                        const selected = inquiryType === option.value;
                        return (
                            <label
                                key={option.value}
                                className={`cursor-pointer border px-4 py-3 transition-colors duration-200 focus-within:border-neutral-400 ${
                                    selected ? "border-volt-500 bg-white/[0.04]" : "border-neutral-700 hover:border-neutral-500"
                                }`}
                            >
                                <input
                                    type="radio"
                                    name="inquiryType"
                                    value={option.value}
                                    checked={selected}
                                    onChange={() => setInquiryType(option.value)}
                                    className="sr-only"
                                />
                                <span className="block text-sm font-semibold text-white">{option.label}</span>
                                <span className="mt-1 block text-xs leading-snug text-neutral-400">{option.hint}</span>
                            </label>
                        );
                    })}
                </div>
            </fieldset>

            <input
                name="name"
                required
                placeholder="Name"
                aria-label="Name"
                autoComplete="name"
                className={inputClass}
            />

            <input
                type="email"
                name="email"
                required
                placeholder="Email"
                aria-label="Email"
                autoComplete="email"
                className={inputClass}
            />

            <input
                name="website"
                required={isReview}
                placeholder={isReview ? "Your website address" : "Your website address (optional)"}
                aria-label="Your website address"
                autoComplete="url"
                inputMode="url"
                className={inputClass}
            />

            <textarea
                name="message"
                required={!isReview}
                rows={5}
                placeholder={
                    isReview
                        ? "Anything in particular you'd like me to look at? (optional)"
                        : "Message"
                }
                aria-label="Message"
                className={inputClass}
            />

            <Turnstile
                ref={turnstileRef}
                siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                onSuccess={setToken}
                onExpire={() => setToken(null)}
                onError={() => setToken(null)}
                options={{ theme: "dark" }}
            />

            <button
                type="submit"
                disabled={loading || !token}
                className="btn btn-primary"
            >
                {loading ? "Sending…" : isReview ? "Request My Site Review" : "Send Message"}
            </button>

            <p className="text-xs leading-relaxed text-neutral-500">
                Your message includes the pages you viewed on this visit, so I know what you were looking at.
            </p>

            {success === true && (
                <p className="text-white text-sm" role="status">
                    {isReview
                        ? "Got it. I'll take a look at your site and reply by email."
                        : "Message sent. It goes straight to me, so expect a reply from an actual person."}
                </p>
            )}
            {success === false && (
                <p className="text-red-400 text-sm" role="alert">
                    {errorMessage ?? (
                        <>
                            Your message couldn&apos;t be sent. Please try again, or call{" "}
                            <a href="tel:+15135204362" className="underline">
                                (513) 520-4362
                            </a>
                            .
                        </>
                    )}
                </p>
            )}
        </form>
    );
}
