import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Truck, Users, Route, Fuel, Wrench, BarChart3, ShieldCheck, KeyRound,
  History, Gauge, ArrowRight, Menu, X, ChevronDown, CalendarClock, Check,
} from "lucide-react";
import { useAuth } from "../Context/AuthContext";
import Logo from "../Components/Logo";
import useReveal from "../Hooks/useReveal";
import "../Style/login.css"; // brand tokens (--fm-*) + Logo styles
import "../Style/Landing.css";

/* ---------- content (only features that exist in the product) ---------- */
const NAV = [["Features", "#features"], ["Why FleetOps", "#why"], ["Roles", "#roles"], ["FAQ", "#faq"]];

const WHY = [
  { icon: Gauge, title: "Capacity-safe dispatch", text: "A trip cannot be created if cargo weight exceeds the vehicle capacity." },
  { icon: History, title: "Trip status history", text: "Every status change is stored with a timestamp, so each trip has a clear trail." },
  { icon: Fuel, title: "Fuel before closing", text: "A trip can only be closed after the driver adds its fuel details." },
  { icon: KeyRound, title: "Role-based access", text: "Admin, fleet manager, dispatcher and driver each see only what they need." },
];

const ROLES = [
  [ShieldCheck, "Admin", "Manages users, vehicles, drivers, fuel and reports."],
  [Wrench, "Fleet Manager", "Handles vehicles, drivers and maintenance records."],
  [Route, "Dispatcher", "Creates trips by assigning an available driver and vehicle."],
  [Truck, "Driver", "Moves trips forward and logs fuel after delivery."],
];

const FAQ = [
  ["Which roles does FleetOps support?", "Four roles: admin, fleet manager, dispatcher and driver. Each has its own workspace and permissions."],
  ["How does a trip move through the system?", "A trip goes scheduled, in-transit, delivered, then closed. The driver updates each step in order."],
  ["Why can't I close a trip?", "A fuel log must be added after delivery before the trip can be closed."],
  ["What is tracked for each vehicle?", "Registration, type, fuel type, capacity, status, and insurance, permit and service due dates."],
];

/* ---------- small visual mockups (sample data, built with CSS) ---------- */
const Chip = ({ tone = "blue", children }) => <span className={`lp-chip ${tone}`}>{children}</span>;

function DashboardMock() {
  const bars = [38, 52, 44, 66, 58, 78, 70, 90];
  return (
    <div className="lp-mock" aria-hidden="true">
      <div className="lp-mock-bar"><i /><i /><i /><span>Dashboard</span></div>
      <div className="lp-mock-body">
        <div className="lp-kpis">
          {[["Vehicles", Truck], ["Drivers", Users], ["Active trips", Route], ["Service due", CalendarClock]].map(([l, Icon]) => (
            <div key={l} className="lp-kpi"><Icon size={16} /><small>{l}</small><b>00</b></div>
          ))}
        </div>
        <div className="lp-mock-grid">
          <div className="lp-panel">
            <small>Trips overview</small>
            <div className="lp-bars">{bars.map((h, i) => <span key={i} style={{ height: `${h}%`, transitionDelay: `${0.4 + i * 0.07}s` }} />)}</div>
          </div>
          <div className="lp-panel">
            <small>Recent trips</small>
            {[["Scheduled", "amber"], ["In-transit", "blue"], ["Delivered", "green"]].map(([s, t]) => (
              <div key={s} className="lp-row"><span className="lp-line" /><Chip tone={t}>{s}</Chip></div>
            ))}
          </div>
        </div>
        <p className="lp-note">Illustrative preview with sample data</p>
      </div>
    </div>
  );
}

const VehicleMock = () => (
  <div className="lp-card lp-visual" aria-hidden="true">
    {[["Truck", "Available", "green"], ["Mini Truck", "In-use", "blue"], ["Van", "Available", "green"]].map(([t, s, tone]) => (
      <div key={t} className="lp-row lp-row-lg"><div className="lp-ico"><Truck size={18} /></div><div><b>{t}</b><small>Insurance · Permit · Service</small></div><Chip tone={tone}>{s}</Chip></div>
    ))}
  </div>
);

const TripMock = () => (
  <div className="lp-card lp-visual" aria-hidden="true">
    <ol className="lp-steps">
      {["Scheduled", "In-transit", "Delivered", "Closed"].map((s, i) => (
        <li key={s} style={{ transitionDelay: `${0.2 + i * 0.15}s` }}><span>{i + 1}</span>{s}</li>
      ))}
    </ol>
    <p className="lp-note">Fuel log required before closing</p>
  </div>
);

const FuelMock = () => (
  <div className="lp-card lp-visual" aria-hidden="true">
    {[["Fuel log", Fuel], ["Maintenance record", Wrench], ["Next service date", CalendarClock]].map(([t, Icon]) => (
      <div key={t} className="lp-row lp-row-lg"><div className="lp-ico"><Icon size={18} /></div><b>{t}</b><span className="lp-line" /></div>
    ))}
  </div>
);

const FEATURES = [
  { id: "vehicles", title: "Vehicles & drivers, organised", text: "Keep every vehicle and driver record in one place, with the dates that matter.",
    points: ["Capacity, fuel type and live status", "Insurance, permit and service due dates", "Driver license details and availability"], mock: <VehicleMock /> },
  { id: "trips", title: "Trips from schedule to close", text: "Dispatchers assign an available driver and vehicle; drivers update progress step by step.",
    points: ["Four clear trip stages", "Timestamped status history", "Driver and vehicle freed on close"], mock: <TripMock /> },
  { id: "fuel", title: "Fuel and maintenance tracking", text: "Capture running costs and plan servicing so vehicles stay road-ready.",
    points: ["Litres, cost and odometer per trip", "Service type, cost and next due date", "Reports and charts for admins"], mock: <FuelMock /> },
];

/* ---------- page ---------- */
export default function Landing() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);
  const navRef = useRef(null);
  useReveal();

  // close the mobile menu on outside tap or Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (navRef.current && !navRef.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const cta = user ? { to: "/dashboard", label: "Go to Dashboard" } : { to: "/login", label: "Sign In" };

  return (
    <div className="fm-root lp">
      <header className="lp-nav" ref={navRef}>
        <a href="#top" aria-label="FleetOps home"><Logo /></a>
        <nav id="lp-menu" className={`lp-links ${open ? "open" : ""}`} aria-label="Main">
          {NAV.map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)}>{l}</a>)}
          <Link to={cta.to} className="lp-btn lp-menu-cta" onClick={() => setOpen(false)}>{cta.label}</Link>
        </nav>
        <div className="lp-nav-cta">
          <Link to={cta.to} className="lp-btn lp-btn-sm">{cta.label}</Link>
          <button className="lp-burger" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open} aria-controls="lp-menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="lp-hero">
          <span className="lp-pill rv">Fleet Management System</span>
          <h1 className="rv" style={{ "--d": ".08s" }}>Modern Fleet & Logistics <br />Command Center</h1>
          <p className="rv" style={{ "--d": ".16s" }}>Manage vehicles, drivers, trips, fuel and maintenance from one role-based dashboard.</p>
          <div className="lp-actions rv" style={{ "--d": ".24s" }}>
            <Link to={cta.to} className="lp-btn">{cta.label} <ArrowRight size={18} /></Link>
            <a href="#features" className="lp-btn lp-btn-ghost">Explore features</a>
          </div>
          <div className="lp-hero-mock rv" style={{ "--d": ".32s" }}><DashboardMock /></div>
        </section>

        <section className="lp-intro rv">
          <h2>Everything your fleet runs on</h2>
          <p>Centralise operations, assign work with confidence and keep every trip accountable.</p>
        </section>

        <section id="features">
          {FEATURES.map((f, i) => (
            <div key={f.id} className={`lp-feature ${i % 2 ? "flip" : ""}`}>
              <div className="lp-feature-text rv">
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                <ul>{f.points.map((p) => <li key={p}><Check size={16} />{p}</li>)}</ul>
              </div>
              <div className="rv">{f.mock}</div>
            </div>
          ))}
        </section>

        <section id="why" className="lp-block">
          <h2 className="rv">Why teams choose FleetOps</h2>
          <p className="lp-sub rv">Business rules are built into the workflow, not left to memory.</p>
          <div className="lp-grid4">
            {WHY.map(({ icon: Icon, title, text }, i) => (
              <article key={title} className="lp-tint rv" style={{ "--d": `${i * 0.1}s` }}>
                <div className="lp-ico"><Icon size={20} /></div>
                <h4>{title}</h4><p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="roles" className="lp-block">
          <h2 className="rv">One platform, four workspaces</h2>
          <p className="lp-sub rv">Each role gets a focused view of the same fleet data.</p>
          <div className="lp-grid4">
            {ROLES.map(([Icon, name, text], i) => (
              <article key={name} className="lp-card rv" style={{ "--d": `${i * 0.1}s` }}>
                <div className="lp-ico"><Icon size={20} /></div>
                <h4>{name}</h4><p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className="lp-block lp-faq">
          <h2 className="rv">Frequently asked questions</h2>
          <div className="lp-faq-list">
            {FAQ.map(([q, a], i) => (
              /* wrapper keeps a static className so React never wipes the reveal classes */
              <div key={q} className="rv" style={{ "--d": `${i * 0.08}s` }}>
                <div className={`lp-card lp-acc ${faqOpen === i ? "open" : ""}`}>
                  <button id={`faq-q-${i}`} className="lp-acc-q" aria-expanded={faqOpen === i} aria-controls={`faq-a-${i}`}
                    onClick={() => setFaqOpen(faqOpen === i ? -1 : i)}>
                    {q}<ChevronDown size={18} />
                  </button>
                  <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="lp-acc-a">
                    <div><p>{a}</p></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="lp-cta rv">
          <h2>Ready to take control of your fleet?</h2>
          <p>Sign in to your workspace and start managing operations.</p>
          <Link to={cta.to} className="lp-btn lp-btn-light">{cta.label} <ArrowRight size={18} /></Link>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-footer-top">
          <div><Logo /><p>Fleet management for vehicles, drivers, trips, fuel and maintenance.</p></div>
          <nav aria-label="Footer">
            <b>Product</b>
            {NAV.map(([l, h]) => <a key={l} href={h}>{l}</a>)}
            <Link to="/login">Sign In</Link>
          </nav>
        </div>
        <small>© {new Date().getFullYear()} FleetOps. All rights reserved.</small>
        <div className="lp-wordmark rv" aria-hidden="true">FleetOps</div>
      </footer>
    </div>
  );
}