import { Link } from "react-router-dom";
import { Truck, Users, Route, Fuel, Wrench, BarChart3, ShieldCheck, ArrowRight } from "lucide-react";
import { useAuth } from "../Context/AuthContext";
import Logo from "../Components/Logo";
import "../Style/login.css";      // design tokens (--fm-*) + logo styles
import "../Style/Landing.css";

const features = [
  { icon: Truck, title: "Vehicle Management", text: "Track every vehicle's status, capacity, insurance, permit and service due dates in one place." },
  { icon: Users, title: "Driver Management", text: "Maintain driver profiles, license details and live availability." },
  { icon: Route, title: "Trip Dispatching", text: "Assign driver and vehicle, then follow each trip from scheduled to closed." },
  { icon: Fuel, title: "Fuel Logs", text: "Drivers log fuel after delivery so every trip has cost and mileage data." },
  { icon: Wrench, title: "Maintenance", text: "Record services and plan the next service date for each vehicle." },
  { icon: BarChart3, title: "Dashboards & Reports", text: "Charts and summaries to understand trips, costs and fleet usage." },
];

const roles = [
  ["Admin", "Manages users, vehicles, drivers, reports"],
  ["Fleet Manager", "Maintenance, vehicles, drivers, fuel"],
  ["Dispatcher", "Creates and monitors trips"],
  ["Driver", "Updates trip status, logs fuel"],
];

const steps = ["Add vehicles & drivers", "Dispatcher creates a trip", "Driver delivers & logs fuel", "Trip closed, reports updated"];

export default function Landing() {
  const { user } = useAuth();
  const cta = user ? { to: "/dashboard", label: "Go to Dashboard" } : { to: "/login", label: "Sign In" };

  return (
    <div className="fm-root lp">
      <header className="lp-nav">
        <Logo />
        <nav className="lp-links">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <a href="#roles">Roles</a>
        </nav>
        <Link to={cta.to} className="lp-btn lp-btn-sm">{cta.label}</Link>
      </header>

      <section className="lp-hero">
        <div className="lp-hero-text">
          <span className="lp-badge">Fleet & Driver Management System</span>
          <h1>Manage your entire fleet from one dashboard.</h1>
          <p>Vehicles, drivers, trips, fuel and maintenance, organised with role-based access for your whole team.</p>
          <div className="lp-actions">
            <Link to={cta.to} className="lp-btn">{cta.label} <ArrowRight size={18} /></Link>
            <a href="#features" className="lp-btn lp-btn-ghost">Explore features</a>
          </div>
        </div>
        <div className="lp-hero-card" aria-hidden="true">
          {["scheduled", "in-transit", "delivered", "closed"].map((s, i) => (
            <div key={s} className="lp-flow-row">
              <span className="lp-dot" data-i={i} />
              <span>Trip status</span>
              <strong>{s}</strong>
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="lp-section">
        <h2>Everything your fleet needs</h2>
        <div className="lp-grid">
          {features.map(({ icon: Icon, title, text }) => (
            <article key={title} className="lp-card">
              <div className="lp-icon"><Icon size={22} /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how" className="lp-section lp-alt">
        <h2>How it works</h2>
        <ol className="lp-steps">
          {steps.map((s, i) => (
            <li key={s}><span>{i + 1}</span>{s}</li>
          ))}
        </ol>
      </section>

      <section id="roles" className="lp-section">
        <h2><ShieldCheck size={26} /> Built for every role</h2>
        <div className="lp-grid lp-grid-4">
          {roles.map(([name, text]) => (
            <article key={name} className="lp-card">
              <h3>{name}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="lp-cta">
        <h2>Ready to get started?</h2>
        <Link to={cta.to} className="lp-btn">{cta.label} <ArrowRight size={18} /></Link>
      </section>

      <footer className="lp-footer">© {new Date().getFullYear()} Fleet Management System</footer>
    </div>
  );
}