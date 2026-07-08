import Link from "next/link";

// TODO(operator): after `share.streamlit.io` deploy, replace this with the live URL.
// The Streamlit repo is JdeGraftJohnson/asi-treasury, entry point streamlit_app/app.py.
const EMBED_URL = "https://jdegraftjohnson-asi-treasury-streamlit-appapp-lfspsb.streamlit.app";

export const metadata = {
  title: "ASI Treasury Dashboard · John DeGraft-Johnson",
  description:
    "Live US Treasury dashboard — par yields, auctions, buyer composition, curve equations (2s10s, 3m10y, flies), regime classification. dbt-medallion pipeline on BigQuery, published via Streamlit.",
};

export default function TreasuryDashboardPage() {
  return (
    <main
      className="min-h-screen flex flex-col"
      style={{ background: "#05050f", color: "rgba(255,255,255,0.92)" }}
    >
      <nav
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          width: "100%",
          padding: "14px 16px 8px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <Link
          href="/"
          style={{
            fontSize: 13,
            color: "#34d399",
            textDecoration: "none",
            fontFamily: "ui-monospace, SFMono-Regular, monospace",
          }}
        >
          ← johndegraft.app
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <span
            style={{
              fontSize: 10,
              textTransform: "uppercase",
              letterSpacing: "0.18em",
              color: "#34d399",
              fontWeight: 700,
            }}
          >
            Fiscal Data · dbt · BigQuery · Streamlit
          </span>
          <a
            href={EMBED_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: 12,
              color: "#34d399",
              textDecoration: "none",
              padding: "5px 10px",
              borderRadius: 6,
              border: "1px solid rgba(52,211,153,0.35)",
              background: "rgba(52,211,153,0.06)",
            }}
          >
            Open in new tab ↗
          </a>
        </div>
      </nav>

      <header style={{ maxWidth: 1280, margin: "0 auto", width: "100%", padding: "8px 16px 12px" }}>
        <h1
          style={{
            fontSize: "clamp(22px, 2.6vw, 32px)",
            fontWeight: 800,
            margin: 0,
            letterSpacing: "-0.01em",
            color: "rgba(255,255,255,0.96)",
          }}
        >
          ASI Treasury · US par yields, auctions & regime
        </h1>
        <p
          style={{
            fontSize: 13,
            color: "rgba(255,255,255,0.65)",
            margin: "6px 0 0",
            maxWidth: 900,
            lineHeight: 1.55,
          }}
        >
          Daily/weekly/quarterly refreshes of the US Treasury Fiscal Data API, layered with FRED macro and
          NBER-tagged cycle phases. Silver normalizes auction reopenings to nominal tenor{" "}
          (<code style={{ color: "#6ee7b7" }}>tenor_group</code>); gold surfaces 2s10s / 3m10y / flies / DV01 / probit{" "}
          P(recession). Built with Python, dbt-BigQuery, and Streamlit on GitHub Actions cron.
        </p>
      </header>

      <div
        style={{
          flex: 1,
          maxWidth: 1280,
          width: "100%",
          margin: "0 auto",
          padding: "0 16px 24px",
        }}
      >
        <a
          href={EMBED_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 18,
            textDecoration: "none",
            color: "inherit",
            borderRadius: 12,
            border: "1px solid rgba(52,211,153,0.25)",
            background:
              "radial-gradient(ellipse at top, rgba(52,211,153,0.10), transparent 70%), #0a0a12",
            boxShadow: "0 10px 32px rgba(0,0,0,0.45)",
            height: "min(70vh, 640px)",
            minHeight: 420,
            padding: "48px 24px",
            textAlign: "center",
            transition: "transform 120ms ease, border-color 120ms ease",
          }}
        >
          <div
            style={{
              fontSize: 10,
              textTransform: "uppercase",
              letterSpacing: "0.24em",
              color: "#34d399",
              fontWeight: 700,
            }}
          >
            Live dashboard · Streamlit Community Cloud
          </div>
          <h2
            style={{
              fontSize: "clamp(24px, 3vw, 40px)",
              fontWeight: 800,
              margin: 0,
              color: "rgba(255,255,255,0.96)",
              maxWidth: 720,
              lineHeight: 1.2,
            }}
          >
            Open the ASI Treasury dashboard →
          </h2>
          <p
            style={{
              fontSize: 14,
              color: "rgba(255,255,255,0.65)",
              margin: 0,
              maxWidth: 640,
              lineHeight: 1.6,
            }}
          >
            Streamlit Community Cloud now requires a one-click sign-in for every viewer,
            which iframes can&apos;t complete. The dashboard itself is unchanged — click through
            to view par yields, auctions, buyer mix (with the new noncompetitive column), and
            regime chips in a full-page view.
          </p>
          <div
            style={{
              marginTop: 10,
              fontSize: 14,
              fontWeight: 700,
              color: "#05050f",
              background: "#34d399",
              padding: "12px 24px",
              borderRadius: 8,
              letterSpacing: "0.01em",
            }}
          >
            Launch dashboard ↗
          </div>
          <div
            style={{
              fontSize: 11,
              color: "rgba(255,255,255,0.45)",
              marginTop: 6,
              maxWidth: 720,
            }}
          >
            Opens {new URL(EMBED_URL).host} in a new tab. Data refreshes 4×/day
            (05:00 / 11:35 / 13:05 / 17:00 ET) plus staged auction windows (12:00 / 13:00 ET).
          </div>
        </a>
      </div>
    </main>
  );
}
