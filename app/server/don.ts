import { createServerFn } from "@tanstack/react-start";
import { getCookie, setCookie } from "@tanstack/react-start/server";

/**
 * Contributions to the pot, collected through Lungor.
 *
 * The app key authenticates this site as a whole, so it never reaches the
 * browser: a key in the bundle lets anyone open checkout sessions against the
 * app. The amount is checked here and again by Lungor, which prices the plan —
 * what this function sends is a request, not an instruction.
 *
 * Nothing is written locally. The payment, the customer and the invoice are
 * Lungor's records; this only opens the session and hands back where to go.
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MIN_CENTS = 100;
const MAX_CENTS = 500_000;

const apiURL = process.env.LUNGOR_API_URL;
const apiKey = process.env.LUNGOR_APP_KEY;
const planID = process.env.LUNGOR_DON_PLAN_ID;
const siteURL = process.env.PUBLIC_SITE_URL;

/**
 * A site without payment configuration still serves /pot: the section hides
 * itself rather than offering a form that cannot lead anywhere. Same reason
 * db.ts keeps dbConfigured — a local clone and the build run without any of it.
 */
export const donConfigured = Boolean(apiURL && apiKey && planID && siteURL);

type Echec =
  | "invalid-email"
  | "invalid-amount"
  | "invalid-organisation"
  | "organisations-closed"
  | "unavailable"
  | "refused";

export type Contributeur = "particulier" | "organisation";

export const creerDon = createServerFn({ method: "POST" })
  .inputValidator(
    (d: {
      amountCents: number;
      email: string;
      name?: string;
      locale?: "fr" | "en";
      contributeur?: Contributeur;
      adresse?: string[];
      siren?: string;
    }) => d,
  )
  .handler(async ({ data }) => {
    if (!donConfigured) {
      return { ok: false as const, reason: "unavailable" satisfies Echec };
    }

    const email = data.email.trim().toLowerCase();
    if (email.length > 254 || !EMAIL.test(email)) {
      return { ok: false as const, reason: "invalid-email" satisfies Echec };
    }

    const amountCents = Math.round(data.amountCents);
    if (
      !Number.isFinite(amountCents) ||
      amountCents < MIN_CENTS ||
      amountCents > MAX_CENTS
    ) {
      return { ok: false as const, reason: "invalid-amount" satisfies Echec };
    }

    const organisation = data.contributeur === "organisation";
    const name = (data.name ?? "").trim().slice(0, 120);
    const adresse = (data.adresse ?? [])
      .map((l) => l.trim().slice(0, 120))
      .filter(Boolean)
      .slice(0, 4);
    if (organisation && (name === "" || adresse.length === 0)) {
      return { ok: false as const, reason: "invalid-organisation" satisfies Echec };
    }

    const locale = data.locale ?? "fr";
    const base = siteURL!.replace(/\/$/, "");
    const prefix = locale === "en" ? "/en" : "";

    const res = await fetch(`${apiURL!.replace(/\/$/, "")}/finance/checkout`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        price_id: planID,
        amount_cents: amountCents,
        email,
        name,
        country: "FR",
        ...(organisation
          ? {
              buyer_kind: "business",
              address_lines: adresse,
              legal_id: (data.siren ?? "").replace(/\D/g, "").slice(0, 14),
            }
          : {}),
        // Lungor refuses anything that is not absolute https.
        success_url: `${base}${prefix}/pot/merci`,
        cancel_url: `${base}${prefix}/pot`,
        // Contributions carry no account, and Lungor scopes a customer by this
        // id. The address is what identifies a returning contributor.
        external_user_id: `don:${email}`,
      }),
    });

    if (!res.ok) {
      // Lungor's message is logged, never shown: only the two refusals a
      // visitor can act on are told apart.
      const detail = await res.text();
      console.error("lungor checkout refused", res.status, detail);
      if (detail.includes("business_buyers_not_accepted")) {
        return { ok: false as const, reason: "organisations-closed" satisfies Echec };
      }
      if (res.status === 400 && detail.includes("billing address")) {
        return { ok: false as const, reason: "invalid-organisation" satisfies Echec };
      }
      return { ok: false as const, reason: "refused" satisfies Echec };
    }

    const body = (await res.json()) as {
      redirect_url?: string;
      session_id?: string;
    };
    if (!body.redirect_url) {
      console.error("lungor checkout returned no redirect url");
      return { ok: false as const, reason: "refused" satisfies Echec };
    }

    if (body.session_id) {
      setCookie(SESSION_COOKIE, body.session_id, {
        httpOnly: true,
        secure: true,
        // Lax still rides the top-level redirect back from the payment page.
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24,
      });
    }

    return { ok: true as const, redirectURL: body.redirect_url };
  });

const SESSION_COOKIE = "don_session";

export type StatutDon = "paid" | "pending" | "failed" | "unknown";

export const lireStatutDon = createServerFn({ method: "GET" }).handler(
  async (): Promise<StatutDon> => {
    const sessionID = getCookie(SESSION_COOKIE);
    if (!donConfigured || !sessionID) return "unknown";

    const res = await fetch(
      `${apiURL!.replace(/\/$/, "")}/finance/checkout/${encodeURIComponent(sessionID)}`,
      { headers: { authorization: `Bearer ${apiKey}` } },
    );
    if (!res.ok) {
      console.error("lungor checkout read failed", res.status);
      return "unknown";
    }

    const body = (await res.json()) as { status?: string; paid?: boolean };
    if (body.paid) return "paid";
    if (body.status === "pending" || body.status === "redirected") {
      return "pending";
    }
    return "failed";
  },
);

export const bornes = { minCents: MIN_CENTS, maxCents: MAX_CENTS };
