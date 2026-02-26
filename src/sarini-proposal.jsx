import { useState } from "react";

const Section = ({ id, title, children, accent }) => (
  <section id={id} style={{ marginBottom: "3rem" }}>
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        marginBottom: "1.5rem",
      }}
    >
      <div
        style={{
          width: "4px",
          height: "2.5rem",
          background: accent,
          borderRadius: "2px",
          flexShrink: 0,
        }}
      />
      <h2
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "1.5rem",
          fontWeight: "700",
          color: "#1a1a2e",
          margin: 0,
        }}
      >
        {title}
      </h2>
    </div>
    {children}
  </section>
);

const Card = ({ children, style = {} }) => (
  <div
    style={{
      background: "#fff",
      border: "1px solid #e8e8f0",
      borderRadius: "8px",
      padding: "1.25rem 1.5rem",
      marginBottom: "1rem",
      ...style,
    }}
  >
    {children}
  </div>
);

const Badge = ({ children, color }) => (
  <span
    style={{
      display: "inline-block",
      padding: "2px 10px",
      borderRadius: "20px",
      fontSize: "0.72rem",
      fontWeight: "600",
      letterSpacing: "0.04em",
      background: color + "18",
      color: color,
      border: `1px solid ${color}40`,
      marginRight: "6px",
    }}
  >
    {children}
  </span>
);

const Table = ({ headers, rows, accent }) => (
  <div
    style={{
      overflowX: "auto",
      borderRadius: "8px",
      border: "1px solid #e8e8f0",
      marginBottom: "1rem",
    }}
  >
    <table
      style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.88rem" }}
    >
      <thead>
        <tr style={{ background: accent + "12" }}>
          {headers.map((h, i) => (
            <th
              key={i}
              style={{
                padding: "10px 14px",
                textAlign: "left",
                fontWeight: "600",
                color: accent,
                borderBottom: `2px solid ${accent}30`,
                whiteSpace: "nowrap",
              }}
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} style={{ background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
            {row.map((cell, j) => (
              <td
                key={j}
                style={{
                  padding: "9px 14px",
                  borderBottom: "1px solid #f0f0f6",
                  color: "#333",
                  verticalAlign: "top",
                }}
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const RoleCard = ({ role, person, responsibilities, color }) => (
  <div
    style={{
      border: `1px solid ${color}30`,
      borderRadius: "8px",
      padding: "1.1rem 1.25rem",
      marginBottom: "0.75rem",
      borderLeft: `4px solid ${color}`,
    }}
  >
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        flexWrap: "wrap",
        gap: "0.5rem",
        marginBottom: "0.5rem",
      }}
    >
      <span
        style={{ fontWeight: "700", color: "#1a1a2e", fontSize: "0.95rem" }}
      >
        {role}
      </span>
      <Badge color={color}>{person}</Badge>
    </div>
    <ul
      style={{
        margin: 0,
        paddingLeft: "1.2rem",
        color: "#555",
        fontSize: "0.85rem",
      }}
    >
      {responsibilities.map((r, i) => (
        <li key={i} style={{ marginBottom: "3px" }}>
          {r}
        </li>
      ))}
    </ul>
  </div>
);

const navItems = [
  { id: "overview", label: "Overview" },
  { id: "architecture", label: "Architecture" },
  { id: "features", label: "Features" },
  { id: "roles", label: "Roles & Control" },
  { id: "transparency", label: "Transparency" },
  { id: "accountability", label: "Accountability" },
  { id: "docs", label: "Document Policy" },
  { id: "risks", label: "Risks" },
  { id: "next", label: "Next Steps" },
];

export default function Proposal() {
  const [activeNav, setActiveNav] = useState("overview");
  const TEAL = "#0d7377";
  const AMBER = "#c77b17";
  const PLUM = "#6b3fa0";
  const GREEN = "#1a7a4a";
  const RED = "#c0392b";

  const scrollTo = (id) => {
    setActiveNav(id);
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      style={{
        fontFamily: "'Source Sans 3', 'Segoe UI', sans-serif",
        background: "#f7f7fb",
        minHeight: "100vh",
        color: "#1a1a2e",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Source+Sans+3:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      {/* Header */}
      <div
        style={{
          background:
            "linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)",
          color: "#fff",
          padding: "3rem 2rem 2.5rem",
        }}
      >
        <div style={{ maxWidth: "860px", margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1rem",
            }}
          >
            <div
              style={{
                width: "36px",
                height: "36px",
                background: TEAL,
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.1rem",
              }}
            >
              🏛
            </div>
            <span
              style={{
                fontSize: "0.8rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                opacity: 0.7,
              }}
            >
              Sarini Co-operative Housing Society{" "}
            </span>
          </div>
          <h1
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              fontWeight: "900",
              margin: "0 0 0.75rem",
              lineHeight: 1.2,
            }}
          >
            Digital Transparency &<br />
            Governance System
          </h1>
          <p
            style={{
              opacity: 0.75,
              fontSize: "1rem",
              maxWidth: "580px",
              lineHeight: 1.6,
              margin: "0 0 1.5rem",
            }}
          >
            A member-only information portal for redevelopment governance —
            built on trust, documentation, and clear accountability. Mandated by
            AGM resolution and designed to reduce disputes and eliminate
            misinformation throughout the redevelopment process.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            {[
              ["24 Members", TEAL],
              ["Redevelopment Phase", AMBER],
              ["Member-Only Access", PLUM],
              ["Google Ecosystem", GREEN],
            ].map(([label, color]) => (
              <span
                key={label}
                style={{
                  padding: "4px 14px",
                  borderRadius: "20px",
                  fontSize: "0.78rem",
                  fontWeight: "600",
                  background: color + "30",
                  color:
                    color === TEAL
                      ? "#5ee7eb"
                      : color === AMBER
                        ? "#ffc875"
                        : color === PLUM
                          ? "#c9a7f5"
                          : "#7fffc0",
                  border: `1px solid ${color}50`,
                }}
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Nav */}
      <div
        style={{
          background: "#fff",
          borderBottom: "1px solid #e8e8f0",
          position: "sticky",
          top: 0,
          zIndex: 100,
          overflowX: "auto",
        }}
      >
        <div style={{ maxWidth: "860px", margin: "0 auto", display: "flex" }}>
          {navItems.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              style={{
                padding: "0.75rem 1rem",
                fontSize: "0.8rem",
                fontWeight: activeNav === id ? "700" : "500",
                color: activeNav === id ? TEAL : "#666",
                background: "none",
                border: "none",
                borderBottom:
                  activeNav === id
                    ? `2px solid ${TEAL}`
                    : "2px solid transparent",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "all 0.15s",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div
        style={{
          maxWidth: "860px",
          margin: "0 auto",
          padding: "2.5rem 1.5rem",
        }}
      >
        {/* Overview */}
        <Section id="overview" title="Project Overview" accent={TEAL}>
          <Card>
            <p style={{ color: "#444", lineHeight: 1.75, margin: "0 0 1rem" }}>
              This proposal describes a digital transparency and governance
              system for Sarini Co-operative Housing Society, a 24-member
              society undergoing redevelopment in Maharashtra. The system was
              mandated by the Annual General Meeting (AGM) resolution and is
              designed to reduce disputes, eliminate misinformation, and
              establish an auditable record of all society communications and
              documents.
            </p>
            <p style={{ color: "#444", lineHeight: 1.75, margin: 0 }}>
              The system is deliberately simple and maintainable by
              non-technical committee members entirely within the Google
              ecosystem. It covers the full AGM mandate: document sharing,
              notice distribution, member Q&A with accountability, and process
              transparency throughout the redevelopment lifecycle.
            </p>
          </Card>
          <Card style={{ background: "#f0f8ff", border: "1px solid #b2d4f5" }}>
            <div
              style={{
                fontWeight: "700",
                color: TEAL,
                marginBottom: "0.6rem",
                fontSize: "0.9rem",
              }}
            >
              Why the Google Ecosystem
            </div>
            <p
              style={{
                margin: 0,
                color: "#555",
                fontSize: "0.85rem",
                lineHeight: 1.7,
              }}
            >
              The entire system lives within Google — Sites as the portal, Drive
              for documents, Forms for Q&A, and Sheets for the accountability
              tracker. Any committee member can update the site without touching
              code. Access control uses the same Google accounts members already
              have. There is no external hosting to manage, no technical
              knowledge required for ongoing maintenance, and no risk of the
              system breaking due to a software update or a missing technical
              person.
            </p>
          </Card>
        </Section>

        {/* Architecture */}
        <Section id="architecture" title="System Architecture" accent={TEAL}>
          <Card>
            <p
              style={{
                color: "#555",
                fontSize: "0.9rem",
                marginBottom: "1.25rem",
                lineHeight: 1.7,
              }}
            >
              Three layers, each doing one job. All within the Google ecosystem.
              Access at every layer is controlled by the same 24 member Gmail
              accounts — members need nothing new to log in.
            </p>
            {[
              {
                layer: "Layer 1 — Member Portal",
                tool: "Google Sites (two restricted pages)",
                description:
                  "Two separate Google Sites pages: a Member Page accessible to all 24 member Gmails, and an MC Page restricted to Managing Committee members only. The Member Page is the organised index — sections for Notices, Documents, Project Timeline, Q&A Form, and Q&A Tracker. The MC Page provides access to internal working documents and draft communications. Page-level access is controlled by Google account sharing — members cannot see the MC page.",
                color: TEAL,
              },
              {
                layer: "Layer 2 — Document Storage",
                tool: "Google Drive (categorised folders)",
                description:
                  "All PDFs, notices, minutes, financial summaries, legal documents, and developer communications live in organised Google Drive folders. Folders are embedded directly in the Google Sites pages — when a new document is uploaded, it automatically appears on the portal with no separate site update required. Member-visible folders are shared with all 24 Gmails (view-only). The MC-only folder is shared with MC members exclusively.",
                color: PLUM,
              },
              {
                layer: "Layer 3 — Q&A Accountability",
                tool: "Google Forms + Google Sheets",
                description:
                  "Members submit questions via a Google Form linked from the portal. Each submission automatically emails the committee. The committee responds within 7 days per the Information Policy. A Google Sheet — visible to all 24 members and linked from the portal — logs every question with the date asked, current status, and date answered. No question can be silently removed.",
                color: AMBER,
              },
            ].map(({ layer, tool, description, color }) => (
              <div
                key={layer}
                style={{
                  borderLeft: `4px solid ${color}`,
                  paddingLeft: "1rem",
                  marginBottom: "1.25rem",
                }}
              >
                <div
                  style={{
                    fontWeight: "700",
                    color: "#1a1a2e",
                    fontSize: "0.95rem",
                    marginBottom: "2px",
                  }}
                >
                  {layer}
                </div>
                <Badge color={color}>{tool}</Badge>
                <p
                  style={{
                    color: "#555",
                    fontSize: "0.85rem",
                    lineHeight: 1.65,
                    marginTop: "0.5rem",
                    marginBottom: 0,
                  }}
                >
                  {description}
                </p>
              </div>
            ))}
          </Card>

          <Card style={{ background: "#f0faf4", border: "1px solid #b2dfc7" }}>
            <div
              style={{
                fontWeight: "700",
                color: GREEN,
                marginBottom: "0.75rem",
                fontSize: "0.9rem",
              }}
            >
              🔐 Two-Page Access Structure
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0.75rem",
              }}
            >
              <div
                style={{
                  background: "#fff",
                  borderRadius: "6px",
                  padding: "0.9rem",
                  border: "1px solid #d0ecd8",
                }}
              >
                <div
                  style={{
                    fontWeight: "700",
                    color: GREEN,
                    fontSize: "0.85rem",
                    marginBottom: "6px",
                  }}
                >
                  Member Page
                </div>
                <div
                  style={{ color: "#555", fontSize: "0.8rem", lineHeight: 1.6 }}
                >
                  Accessible to all 24 member Gmails. Contains notices,
                  documents by category, project timeline, Q&A form link, and
                  accountability tracker link.
                </div>
              </div>
              <div
                style={{
                  background: "#fff",
                  borderRadius: "6px",
                  padding: "0.9rem",
                  border: "1px solid #d0c8f0",
                }}
              >
                <div
                  style={{
                    fontWeight: "700",
                    color: PLUM,
                    fontSize: "0.85rem",
                    marginBottom: "6px",
                  }}
                >
                  MC Page
                </div>
                <div
                  style={{ color: "#555", fontSize: "0.8rem", lineHeight: 1.6 }}
                >
                  Accessible only to MC member Gmails. Contains working
                  documents, draft communications, and internal notes. Members
                  know this page exists but cannot access it.
                </div>
              </div>
            </div>
          </Card>
        </Section>

        {/* Features */}
        <Section id="features" title="Features Covered" accent={PLUM}>
          <Table
            accent={PLUM}
            headers={["Feature", "How Delivered"]}
            rows={[
              [
                "Member-only portal",
                "Google Sites sharing restricted to 24 member Gmails",
              ],
              [
                "Separate MC workspace",
                "Dedicated Google Sites MC Page with MC-only access",
              ],
              [
                "Notice board",
                "Notices Drive folder embedded in member portal — new uploads appear automatically",
              ],
              [
                "Document repository",
                "Categorised Google Drive folders embedded by section",
              ],
              ["Meeting minutes", "Dedicated Drive folder embedded in portal"],

              [
                "Member Q&A submission",
                "Google Form linked from the member portal",
              ],
              [
                "Q&A accountability log",
                "Google Sheet visible to all 24 members, linked from portal",
              ],
              [
                "Auto-populate document lists",
                "Google Drive folder embeds — uploads appear without any site edit",
              ],
              ["Last updated indicator", "Displayed on portal homepage"],
              [
                "Mobile accessible",
                "Google Sites renders correctly on all phones and tablets",
              ],
              [
                "Email alerts on new questions",
                "Google Form auto-notifies committee on every submission",
              ],
            ]}
          />
        </Section>

        {/* Roles & Control */}
        <Section
          id="roles"
          title="Roles, Responsibilities & Access Control"
          accent={AMBER}
        >
          <Card
            style={{
              background: "#fffbf0",
              border: "1px solid #f5d88e",
              marginBottom: "1.25rem",
            }}
          >
            <div
              style={{
                fontWeight: "700",
                color: AMBER,
                marginBottom: "0.5rem",
              }}
            >
              ⚠ Core Governance Principle
            </div>
            <p
              style={{
                margin: 0,
                color: "#555",
                fontSize: "0.85rem",
                lineHeight: 1.65,
              }}
            >
              The person who controls document uploads controls the narrative.
              Upload responsibility and committee membership must therefore be
              partially separated. The structure below distributes control
              across distinct roles with clearly bounded access — no single
              person has unilateral control over what members see.
            </p>
          </Card>

          <RoleCard
            role="Document Custodian"
            person="Nominated Non-MC Member (or Independent)"
            color={TEAL}
            responsibilities={[
              "Sole person with upload access to member-visible Google Drive folders",
              "Uploads documents only after receiving written authorisation from at least one MC member (email is sufficient)",
              "Cannot delete or edit already-uploaded documents — only add new ones",
              "Maintains an upload log: document name, date uploaded, authorised by (MC member name)",
              "Reports to all members, not just the committee",
              "Their name and role is disclosed to all members in the Information Policy",
            ]}
          />
          <RoleCard
            role="Portal Administrator"
            person="One MC Member + One Backup"
            color={PLUM}
            responsibilities={[
              "Manages the Google Sites pages and the member Gmail access list",
              "Adds or removes members from Site and Drive sharing when membership changes",
              "Updates the project timeline Google Sheet monthly",
              "Keeps the 'Last Updated' indicator on the homepage current",
              "Does not upload to member-visible Drive folders — that is the Custodian's role exclusively",
            ]}
          />
          <RoleCard
            role="Q&A Respondent"
            person="Designated MC Member (Secretary or Chairman)"
            color={AMBER}
            responsibilities={[
              "Monitors the Google Form for new question submissions",
              "Responds to each question within 7 days as per the Information Policy",
              "Updates the Q&A accountability Google Sheet after each response",
              "For personal or flat-specific questions: responds privately by email, notes 'private response sent' with date in the tracker",
              "Cannot delete any entry from the Sheet — only add the response column",
            ]}
          />
          <RoleCard
            role="Members (24)"
            person="All Society Members"
            color={GREEN}
            responsibilities={[
              "View access to all documents, notices, and timeline on the member portal",
              "Can submit questions via the Google Form at any time",
              "Can view the Q&A accountability tracker at any time",
              "Access granted via personal Gmail added to the whitelist by the Portal Administrator",
            ]}
          />

          <div style={{ marginTop: "1.25rem" }}>
            <div
              style={{
                fontWeight: "700",
                color: "#1a1a2e",
                marginBottom: "0.75rem",
                fontSize: "0.95rem",
              }}
            >
              Google Drive Access Control Matrix
            </div>
            <Table
              accent={AMBER}
              headers={[
                "Folder",
                "MC Members",
                "Document Custodian",
                "All 24 Members",
              ]}
              rows={[
                ["Notices", "View only", "Upload + View", "View only"],
                [
                  "AGM / SGM Minutes",
                  "View only",
                  "Upload + View",
                  "View only",
                ],
                ["Legal Documents", "View only", "Upload + View", "View only"],
                [
                  "PMC Communications",
                  "View only",
                  "Upload + View",
                  "View only",
                ],
                [
                  "Financial Summaries",
                  "View only",
                  "Upload + View",
                  "View only",
                ],
                [
                  "Redevelopment Plans & Drawings",
                  "View only",
                  "Upload + View",
                  "View only",
                ],
                [
                  "MC Internal Working Documents",
                  "Upload + View",
                  "No access",
                  "No access",
                ],
              ]}
            />
          </div>
          <Card style={{ background: "#f0f4ff", border: "1px solid #b2c5f5" }}>
            <div
              style={{
                fontWeight: "700",
                color: PLUM,
                marginBottom: "0.5rem",
                fontSize: "0.9rem",
              }}
            >
              📁 MC-Only Folder
            </div>
            <p
              style={{
                margin: 0,
                color: "#555",
                fontSize: "0.85rem",
                lineHeight: 1.65,
              }}
            >
              A separate Google Drive folder for MC working documents — draft
              communications, negotiation notes, legal strategy — is accessible
              only to MC members and linked from the MC Google Sites page. The
              existence of this folder is disclosed to all members in the
              Information Policy. Members know it exists; they do not have
              access to its contents. All final, decided documents move to the
              relevant member-visible folder.
            </p>
          </Card>
        </Section>

        {/* Transparency */}
        <Section
          id="transparency"
          title="How Transparency Is Established"
          accent={GREEN}
        >
          {[
            {
              title: "Document Transparency",
              points: [
                "Every uploaded document has a Google Drive timestamp — when it was added is immutable and visible to all members",
                "Naming convention (YYYY-MM-DD_Category_Description.pdf) makes the chronological record unambiguous and tamper-evident",
                "Drive folder embeds on the portal mean members see exactly the same folder the committee works from — no selective display is possible",
                "All 24 members have equal access to all documents — no information asymmetry between committee and members",
              ],
            },
            {
              title: "Financial Transparency",
              points: [
                "Monthly financial summary PDF uploaded within 7 days of month-end in plain language: corpus received, expenditure by category, closing balance",
                "All previous months remain permanently visible — members can view the full financial history at any time",
                "Annual CA-audited accounts uploaded as soon as they are available",
              ],
            },
            {
              title: "Process Transparency",
              points: [
                "Redevelopment milestone timeline updated monthly — original planned date, revised date, and reason for any change all visible to members",
                "All developer communications uploaded as received, not filtered or summarised by the committee",
                "Legal notices (RERA, Registrar, Municipal) uploaded within 3 days of receipt per the Information Policy",
              ],
            },
            {
              title: "Communication Transparency",
              points: [
                "All official notices posted on the portal — this is the single authoritative source for all society communications",
                "AGM and SGM minutes uploaded within 72 hours of each meeting",
                "Decisions documented with the meeting date and reference — members can verify what was decided and when it was communicated",
              ],
            },
          ].map(({ title, points }) => (
            <Card key={title}>
              <div
                style={{
                  fontWeight: "700",
                  color: GREEN,
                  marginBottom: "0.6rem",
                  fontSize: "0.9rem",
                }}
              >
                ✦ {title}
              </div>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: "1.2rem",
                  color: "#444",
                  fontSize: "0.85rem",
                }}
              >
                {points.map((p, i) => (
                  <li key={i} style={{ marginBottom: "5px", lineHeight: 1.6 }}>
                    {p}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </Section>

        {/* Accountability */}
        <Section
          id="accountability"
          title="How Accountability Is Enforced"
          accent={RED}
        >
          <Card style={{ background: "#fff8f8", border: "1px solid #f5c2c2" }}>
            <div
              style={{ fontWeight: "700", color: RED, marginBottom: "0.75rem" }}
            >
              The Q&A Accountability Mechanism
            </div>
            <p
              style={{
                color: "#555",
                fontSize: "0.85rem",
                lineHeight: 1.65,
                margin: "0 0 1rem",
              }}
            >
              Accountability works because all 24 members can see every question
              and its current status at all times. Unanswered questions are as
              visible as answered ones. The Google Sheet is the permanent record
              — rows are only ever added, never removed.
            </p>
            <Table
              accent={RED}
              headers={[
                "#",
                "Date Asked",
                "Question Summary",
                "Flat No.",
                "Status",
                "Date Answered",
                "Response / Note",
              ]}
              rows={[
                [
                  "001",
                  "2025-01-05",
                  "What is the carpet area commitment?",
                  "A-4",
                  "✅ Answered",
                  "2025-01-09",
                  "As per developer agreement Cl. 4.2",
                ],
                [
                  "002",
                  "2025-01-12",
                  "When does transit rent begin?",
                  "B-2",
                  "⏳ Pending",
                  "—",
                  "Expected response by 2025-01-19",
                ],
                [
                  "003",
                  "2025-01-15",
                  "Personal flat-specific query",
                  "C-1",
                  "📩 Private",
                  "2025-01-16",
                  "Response sent directly by email",
                ],
              ]}
            />
            <p style={{ color: "#888", fontSize: "0.8rem", margin: 0 }}>
              View-only for all 24 members. Only the Q&A Respondent can add or
              update rows. No row can ever be deleted.
            </p>
          </Card>

          <Card>
            <div
              style={{
                fontWeight: "700",
                color: RED,
                marginBottom: "0.75rem",
                fontSize: "0.9rem",
              }}
            >
              Supporting Accountability Mechanisms
            </div>
            {[
              [
                "7-Day Response Commitment",
                "Stated on the form page and in the Information Policy. Any question unanswered beyond 7 days is visible to all members and is a raisable agenda item at any AGM or SGM.",
              ],
              [
                "Auto-Notification on Every Submission",
                "Google Form configured to email all 24 members when a question is submitted. The committee cannot claim they did not see it.",
              ],
              [
                "Upload Log",
                "The Document Custodian maintains a log of every upload: document name, date, and which MC member authorised it. Available to all members on request and tabled at the AGM.",
              ],
              [
                "Last Updated Indicator",
                "The portal homepage shows when it was last updated. Staleness is immediately visible to every member — a passive, continuous accountability signal.",
              ],
              [
                "AGM Accountability Review",
                "The Q&A tracker is printed and tabled at every AGM and SGM. Pending or long-unanswered questions become standing agenda items the committee must address in open session.",
              ],
            ].map(([title, desc]) => (
              <div
                key={title}
                style={{
                  borderLeft: `3px solid ${RED}40`,
                  paddingLeft: "0.9rem",
                  marginBottom: "0.9rem",
                }}
              >
                <div
                  style={{
                    fontWeight: "600",
                    color: "#1a1a2e",
                    fontSize: "0.88rem",
                    marginBottom: "2px",
                  }}
                >
                  {title}
                </div>
                <div
                  style={{
                    color: "#555",
                    fontSize: "0.83rem",
                    lineHeight: 1.6,
                  }}
                >
                  {desc}
                </div>
              </div>
            ))}
          </Card>
        </Section>

        {/* Document Policy */}
        <Section
          id="docs"
          title="Information & Document Upload Policy"
          accent={PLUM}
        >
          <Card style={{ background: "#f8f4ff", border: "1px solid #d4b8f5" }}>
            <p
              style={{
                color: "#555",
                fontSize: "0.85rem",
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              This one-page policy must be ratified at a committee meeting and
              noted in the minutes <strong>before the system goes live.</strong>{" "}
              It is the legal and procedural foundation for the entire system —
              protecting the committee, the Document Custodian, and all members.
            </p>
          </Card>
          {[
            {
              heading: "What Will Be Published to All Members",
              items: [
                "All AGM and SGM meeting notices and minutes",
                "All society notices and circulars",
                "Redevelopment documents: developer agreement, architect plans, approvals, NOCs",
                "All legal notices received (RERA, Registrar, BMC, and others) — uploaded within 3 days of receipt",
                "Monthly financial summaries (corpus received, expenditure by category, closing balance)",
                "Project milestone timeline updated monthly with original and revised dates",
                "Developer communications (letters and emails) after committee review",
              ],
            },
            {
              heading: "What Remains in the MC-Only Folder",
              items: [
                "Draft communications and active negotiation positions",
                "Legal strategy and professional advice from the society's lawyer",
                "Individual member financial dues or personal disputes",
                "Documents explicitly marked confidential by a legal professional",
              ],
            },
            {
              heading: "Document Upload Rules",
              items: [
                "Only the designated Document Custodian may upload to member-visible Drive folders",
                "Every upload requires written authorisation from at least one MC member (email is sufficient evidence)",
                "Documents may not be deleted after upload — superseded versions are added alongside the original",
                "Naming convention for all files: YYYY-MM-DD_Category_Description.pdf",
                "WhatsApp screenshots are not accepted as official documents",
              ],
            },
            {
              heading: "Q&A Rules",
              items: [
                "All questions submitted via the Google Form are logged in the tracker — none may be removed",
                "The committee commits to a written response within 7 days of each submission",
                "Personal or flat-specific questions may be answered privately by email — the tracker will record 'private response sent' with the date",
                "Questions unanswered beyond 7 days are tabled at the next committee meeting as a standing agenda item",
                "The complete Q&A tracker is reviewed and tabled at every AGM and SGM",
              ],
            },
          ].map(({ heading, items }) => (
            <Card key={heading}>
              <div
                style={{
                  fontWeight: "700",
                  color: PLUM,
                  marginBottom: "0.6rem",
                  fontSize: "0.88rem",
                }}
              >
                {heading}
              </div>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: "1.2rem",
                  color: "#444",
                  fontSize: "0.84rem",
                }}
              >
                {items.map((item, i) => (
                  <li key={i} style={{ marginBottom: "4px", lineHeight: 1.6 }}>
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </Section>

        {/* Risks */}
        <Section id="risks" title="Risks & Mitigations" accent={AMBER}>
          <Table
            accent={AMBER}
            headers={["Risk", "Likelihood", "Mitigation"]}
            rows={[
              [
                "MC does not update the Q&A tracker",
                "Medium",
                "Auto-notification to all 24 members on every submission; tracker visible to all; tabled at every AGM/SGM",
              ],
              [
                "Document Custodian unavailable or resigns",
                "Low–Medium",
                "A backup is always trained; the role is procedural not technical and can be handed over in a single session",
              ],
              [
                "Disputed document authenticity",
                "Low",
                "Upload policy requires physical stamp or official letterhead; upload log records who authorised each upload",
              ],
              [
                "A faction accuses the system of bias",
                "Medium",
                "Policy is ratified and noted in minutes before go-live; both parties' communications are uploaded equally; Custodian is a neutral independent role",
              ],
              [
                "Elderly or non-digital members excluded",
                "Medium",
                "A family member's Gmail is used for access; a printed monthly summary is posted on the physical notice board",
              ],
              [
                "Committee turnover disrupts maintenance",
                "Medium",
                "Google Sites requires zero technical knowledge; the Information Policy documents all procedures for incoming committee members",
              ],
              [
                "MC-only page accessed by non-MC members",
                "Low",
                "Access controlled entirely by Gmail sharing — revocable instantly by the Portal Administrator",
              ],
            ]}
          />
        </Section>

        {/* Next Steps */}
        <Section id="next" title="Recommended Next Steps" accent={TEAL}>
          {[
            {
              step: "01",
              title: "Ratify the Information Policy",
              desc: "Draft the one-page Information Policy based on this proposal. Table it at the next committee meeting and have it noted in the minutes. The system should not go live before this step — the policy is the foundation.",
              timeline: "Week 1",
            },
            {
              step: "02",
              title: "Collect All 24 Member Gmails",
              desc: "Send a message asking every member to share their Gmail address. For elderly members without Gmail, collect a family member's Gmail. Set a two-week deadline so setup is not delayed.",
              timeline: "Week 1–2",
            },
            {
              step: "03",
              title: "Nominate the Document Custodian",
              desc: "Identify a trusted non-MC member to serve as Document Custodian. Brief them on the upload policy and their responsibilities. Note their nomination in the committee meeting minutes.",
              timeline: "Week 2",
            },
            {
              step: "04",
              title: "Set Up Google Drive Folder Structure",
              desc: "Create all member-visible folders and the MC-only folder. Share member-visible folders with all 24 Gmails on view-only. Share the MC folder with MC members only. Upload the first batch of existing documents using the naming convention.",
              timeline: "Week 2–3",
            },
            {
              step: "05",
              title: "Build the Google Sites Portal",
              desc: "Create the Member Page and the MC Page. Embed the relevant Drive folders in each. Add the Q&A Form link and Q&A Tracker link to the Member Page. Set the correct sharing permissions on both pages. Add the Last Updated indicator to the Member Page homepage.",
              timeline: "Week 3–4",
            },
            {
              step: "06",
              title: "Announce to All Members",
              desc: "Send one message with the portal link and a brief plain-language explanation. Offer a short walkthrough for members who want help. Post the Information Policy on the physical notice board for members without digital access.",
              timeline: "Week 4",
            },
            {
              step: "07",
              title: "Review After 90 Days",
              desc: "At the 90-day mark assess whether documents are being uploaded consistently, questions are being answered within 7 days, and the tracker is current. Address any process gaps before they become habits.",
              timeline: "Month 4",
            },
          ].map(({ step, title, desc, timeline }) => (
            <div
              key={step}
              style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}
            >
              <div
                style={{
                  flexShrink: 0,
                  width: "40px",
                  height: "40px",
                  background: TEAL,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontWeight: "700",
                  fontSize: "0.8rem",
                }}
              >
                {step}
              </div>
              <Card style={{ flex: 1, margin: 0 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    gap: "0.5rem",
                    marginBottom: "4px",
                  }}
                >
                  <div
                    style={{
                      fontWeight: "700",
                      color: "#1a1a2e",
                      fontSize: "0.9rem",
                    }}
                  >
                    {title}
                  </div>
                  <Badge color={TEAL}>{timeline}</Badge>
                </div>
                <div
                  style={{
                    color: "#555",
                    fontSize: "0.84rem",
                    lineHeight: 1.65,
                  }}
                >
                  {desc}
                </div>
              </Card>
            </div>
          ))}
        </Section>

        {/* Footer */}
        <div
          style={{
            textAlign: "center",
            padding: "2rem 0 1rem",
            borderTop: "1px solid #e8e8f0",
            color: "#aaa",
            fontSize: "0.8rem",
          }}
        >
          <div
            style={{ fontWeight: "600", color: "#666", marginBottom: "4px" }}
          >
            Sarini Co-operative Housing Society · Redevelopment Governance
            Proposal
          </div>
          Prepared for internal use
        </div>
      </div>
    </div>
  );
}
