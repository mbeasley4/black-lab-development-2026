import { NextResponse } from "next/server";
import { Resend } from "resend";

// Env vars are read per request (not at module load) so `next build` doesn't
// require email secrets — e.g. Vercel preview deployments without them.
function getEmailConfig() {
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.CONTACT_FROM_EMAIL;
    const to = process.env.CONTACT_TO_EMAIL;
    if (!apiKey || !from || !to) return null;
    return { apiKey, from, to };
}

function escapeHtml(value: string) {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// A domain with an optional scheme and path, e.g. "example.com/shop".
const WEBSITE_RE = /^(https?:\/\/)?[a-z0-9-]+(\.[a-z0-9-]+)+([/?#]\S*)?$/i;

type Source = { landingPage: string; referrer: string; pages: string[] };

// The browser reports where the visitor came from. Treat it as untrusted:
// keep only short strings and a bounded list.
function readSource(value: unknown): Source {
    const text = (v: unknown) => (typeof v === "string" ? v.slice(0, 300) : "");
    const input = (value ?? {}) as Record<string, unknown>;
    const pages = Array.isArray(input.pages)
        ? input.pages.filter((p): p is string => typeof p === "string").slice(-15).map((p) => p.slice(0, 300))
        : [];
    return { landingPage: text(input.landingPage), referrer: text(input.referrer), pages };
}

function sourceHtml(source: Source) {
    // The last page is the contact page itself; the one before it is what
    // prompted the inquiry.
    const previousPage = source.pages.length > 1 ? source.pages[source.pages.length - 2] : "";
    const rows = [
        ["Came from", source.referrer || "Direct or not shared"],
        ["Landed on", source.landingPage || "Unknown"],
        ["Page before contact", previousPage || "None (went straight to contact)"],
        ["Pages viewed", source.pages.join(" → ") || "Unknown"],
    ];
    return `
        <hr />
        <p><strong>Where this inquiry came from</strong></p>
        ${rows.map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`).join("\n        ")}
      `;
}

export async function POST(req: Request) {
    const config = getEmailConfig();
    if (!config) {
        console.error("Contact error: missing RESEND_API_KEY, CONTACT_FROM_EMAIL, or CONTACT_TO_EMAIL");
        return NextResponse.json(
            { error: "Contact form is not configured" },
            { status: 500 }
        );
    }

    try {
        const body = await req.json().catch(() => null);
        const name = typeof body?.name === "string" ? body.name.trim() : "";
        const email = typeof body?.email === "string" ? body.email.trim() : "";
        const message = typeof body?.message === "string" ? body.message.trim() : "";
        const website = typeof body?.website === "string" ? body.website.trim() : "";
        const isReview = body?.inquiryType === "review";
        const source = readSource(body?.source);
        const turnstileToken = body?.turnstileToken;

        // A site review needs the site; a project inquiry needs a message.
        if (!name || !email || (isReview ? !website : !message)) {
            return NextResponse.json(
                { error: "Missing fields" },
                { status: 400 }
            );
        }

        if (
            !EMAIL_RE.test(email) ||
            name.length > 200 ||
            message.length > 10000 ||
            website.length > 300 ||
            (website && !WEBSITE_RE.test(website))
        ) {
            return NextResponse.json(
                { error: "Invalid fields" },
                { status: 400 }
            );
        }

        const verifyRes = await fetch(
            "https://challenges.cloudflare.com/turnstile/v0/siteverify",
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    secret: process.env.TURNSTILE_SECRET_KEY,
                    response: turnstileToken,
                }),
            }
        );
        const verifyData = await verifyRes.json();

        if (!verifyData.success) {
            return NextResponse.json(
                { error: "Bot check failed" },
                { status: 400 }
            );
        }

        const resend = new Resend(config.apiKey);
        const { error } = await resend.emails.send({
            from: config.from,
            to: [config.to],
            subject: `${isReview ? "Site Review Request" : "New Contact"} — ${name.replace(/[\r\n]+/g, " ")}`,
            replyTo: email,
            html: `
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Type:</strong> ${isReview ? "Site review request" : "Project inquiry"}</p>
        ${website ? `<p><strong>Website:</strong> ${escapeHtml(website)}</p>` : ""}
        ${message ? `<p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>` : ""}
        ${sourceHtml(source)}
      `,
        });

        if (error) throw error;

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error("Contact error:", err);
        return NextResponse.json(
            { error: "Submission failed" },
            { status: 500 }
        );
    }
}
