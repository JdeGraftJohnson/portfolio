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
        <div
          style={{
            position: "relative",
            borderRadius: 12,
            border: "1px solid rgba(255,255,255,0.10)",
            overflow: "hidden",
            background: "#000",
            boxShadow: "0 10px 32px rgba(0,0,0,0.45)",
            height: "min(88vh, 960px)",
            minHeight: 560,
          }}
        >
          <iframe
            src={EMBED_URL}
            title="ASI Treasury dashboard"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            style={{
              width: "100%",
              height: "100%",
              border: "0",
              display: "block",
              background: "#0e1116",
            }}
          />
        </div>
        <p
          style={{
            fontSize: 11,
            color: "rgba(255,255,255,0.45)",
            margin: "10px 4px 0",
            maxWidth: 1100,
          }}
        >
          Embedded from Streamlit Community Cloud. Data refreshes 4×/day on the GH Actions cron
          (05:00 / 11:35 / 13:05 / 17:00 ET). If interactivity feels constrained inside the iframe, use{" "}
          <a href={EMBED_URL} target="_blank" rel="noopener noreferrer" style={{ color: "#34d399" }}>
            Open in new tab ↗
          </a>
          .
        </p>
      </div>
    </main>
  );
}
