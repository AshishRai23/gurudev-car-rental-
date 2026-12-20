import React, { useMemo, useState } from "react";
import {
  Menu,
  X,
  Phone,
  MessageCircle,
  MapPin,
  ShieldCheck,
  CarFront,
  Users,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";

const phone = "916203387170";
const cars = [
  {
    name: "Maruti Suzuki Fronx",
    type: "SUV",
    seats: "5 Seater",
    image: "/public%20image/2.jpeg",
    imageFit: "contain",
    desc: "Stylish, comfortable and city-friendly.",
  },
  {
    name: "Maruti Suzuki Baleno",
    type: "Hatchback",
    seats: "5 Seater",
    image:
      "/public%20image/5.jpeg",
      imageFit: "contain",
    desc: "A practical choice for everyday journeys.",
  },
  {
    name: "Toyota Fortuner",
    type: "Premium SUV",
    seats: "7 Seater",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85",
    desc: "Premium space and commanding road presence.",
  },
  {
    name: "Mahindra Thar",
    type: "SUV",
    seats: "4 Seater",
    image:
      "/public%20image/6.jpeg",
    desc: "An adventurous choice for memorable drives.",
  },
  {
    name: "Mahindra Scorpio Classic",
    type: "SUV",
    seats: "7 Seater",
    image:
      "/public%20image/3.jpeg",
    imageFit: "contain",
    desc: "Rugged comfort for family and group travel.",
  },
  {
    name: "Mahindra Scorpio-N",
    type: "Premium SUV",
    seats: "7 Seater",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85",
    desc: "Modern SUV comfort with a bold design.",
  },
];
const wa = (car = "") =>
  `https://wa.me/${phone}?text=${encodeURIComponent(car ? `Hello Gurudev Car Rental, I want to enquire about ${car}. Please share details.` : "Hello Gurudev Car Rental, I would like to enquire about your cars.")}`;
export default function App() {
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const filtered = useMemo(
    () =>
      cars.filter(
        (c) =>
          (filter === "All" || c.type === filter) &&
          c.name.toLowerCase().includes(search.toLowerCase()),
      ),
    [filter, search],
  );
  const links = [
    ["Home", "#home"],
    ["Our Cars", "#cars"],
    ["About Us", "#about"],
    ["How It Works", "#process"],
    ["Contact", "#contact"],
  ];
  return (
    <>
      <header className="header">
        <a className="brand" href="#home">
          <span className="brand-mark">
            <CarFront size={25} />
          </span>
          <span>
            GURUDEV <b>CAR RENTAL</b>
            <small>YOUR JOURNEY, OUR PRIORITY</small>
          </span>
        </a>
        <nav className={menu ? "nav open" : "nav"}>
          {links.map(([t, h]) => (
            <a key={t} href={h} onClick={() => setMenu(false)}>
              {t}
            </a>
          ))}
          <a className="nav-call" href={`tel:+${phone}`}>
            <Phone size={16} /> Call Now
          </a>
        </nav>
        <button
          className="menu-btn"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle menu"
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      <main>
        <section className="hero" id="home">
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow">WELCOME TO GURUDEV CAR RENTAL</p>
            <h1>
              GURUDEV
              <br />
              <em>CAR RENTAL</em>
            </h1>
            <p className="hero-copy">
              The right car for every journey. Explore our fleet and connect
              with our authorized agent for a simple, personal booking
              experience.
            </p>
            <div className="hero-actions">
              <a className="btn gold" href="#cars">
                Explore Our Cars <ArrowUpRight size={18} />
              </a>
              <a
                className="btn outline"
                href={wa()}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} /> WhatsApp Us
              </a>
            </div>
            <div className="hero-note">
              <ShieldCheck size={17} /> Bookings handled personally by our
              authorized agent
            </div>
          </div>
          <div className="hero-bottom">
            <span>COMFORT</span>
            <span>RELIABILITY</span>
            <span>EVERY JOURNEY</span>
          </div>
        </section>
        <section className="stats">
          <div>
            <CarFront />
            <strong>Multiple Choices</strong>
            <span>A car for every occasion</span>
          </div>
          <div>
            <Users />
            <strong>Personal Assistance</strong>
            <span>Speak with our agent</span>
          </div>
          <div>
            <ShieldCheck />
            <strong>Simple Booking</strong>
            <span>Direct and transparent process</span>
          </div>
        </section>
        <section className="section fleet" id="cars">
          <div className="section-head">
            <div>
              <p className="eyebrow">OUR FLEET</p>
              <h2>
                Find your <em>perfect ride.</em>
              </h2>
              <p className="muted">
                Explore our available vehicle categories. Contact our agent for
                current availability and pricing.
              </p>
            </div>
            <a
              className="text-link"
              href={wa()}
              target="_blank"
              rel="noreferrer"
            >
              Enquire on WhatsApp <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="filters">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search a car..."
              aria-label="Search cars"
            />
            <div className="filter-buttons">
              {["All", "SUV", "Hatchback", "Premium SUV"].map((x) => (
                <button
                  className={filter === x ? "active" : ""}
                  key={x}
                  onClick={() => setFilter(x)}
                >
                  {x}
                </button>
              ))}
            </div>
          </div>
          <div className="car-grid">
            {filtered.map((c, i) => (
              <article className="car-card" key={c.name}>
                <div className="car-img">
                  <img
                    src={c.image}
                    alt={c.name}
                    style={{ objectFit: c.imageFit || "cover" }}
                  />
                  <span>{c.type}</span>
                </div>
                <div className="car-info">
                  <div className="car-title">
                    <h3>{c.name}</h3>
                    <span>{c.seats}</span>
                  </div>
                  <p>{c.desc}</p>
                  <div className="car-bottom">
                    <b>Contact for price</b>
                    <a href={wa(c.name)} target="_blank" rel="noreferrer">
                      Enquire <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="empty">
              No cars match your search. Try another name or category.
            </p>
          )}
          <p className="photo-note">
            Vehicle images are illustrative. Please contact our agent for actual
            vehicle photos, availability and details.
          </p>
        </section>
        <section className="about section" id="about">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=85"
              alt="Car on an open road"
            />
            <div className="image-tag">YOUR JOURNEY STARTS HERE</div>
          </div>
          <div className="about-copy">
            <p className="eyebrow">ABOUT GURUDEV</p>
            <h2>
              Travel with comfort.
              <br />
              <em>Travel with confidence.</em>
            </h2>
            <p>
              At Gurudev Car Rental, we make it easy to explore vehicle options
              for your next journey. Browse our fleet, speak directly with our
              authorized agent, and complete your booking in person.
            </p>
            <ul>
              <li>
                <CheckCircle2 /> Multiple vehicle options
              </li>
              <li>
                <CheckCircle2 /> Personal assistance from our agent
              </li>
              <li>
                <CheckCircle2 /> Booking completed physically
              </li>
            </ul>
            <a className="btn dark" href="#contact">
              Get in Touch <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
        <section className="process section" id="process">
          <div className="center-head">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>
              Simple steps. <em>Personal service.</em>
            </h2>
            <p className="muted">
              No online checkout or payment. Our authorized agent will assist
              you directly.
            </p>
          </div>
          <div className="steps">
            <div>
              <span>01</span>
              <h3>Explore Cars</h3>
              <p>
                Browse our vehicle collection and shortlist your preferred car.
              </p>
            </div>
            <div>
              <span>02</span>
              <h3>Contact Our Agent</h3>
              <p>Call or WhatsApp us to ask about pricing and availability.</p>
            </div>
            <div>
              <span>03</span>
              <h3>Book in Person</h3>
              <p>Complete your booking physically with our authorized agent.</p>
            </div>
          </div>
        </section>
        <section className="contact section" id="contact">
          <div>
            <p className="eyebrow">LET'S PLAN YOUR JOURNEY</p>
            <h2>
              Ready to hit <em>the road?</em>
            </h2>
            <p>
              Contact Gurudev Car Rental for vehicle details, current
              availability and physical booking assistance.
            </p>
            <div className="contact-details">
              <span>
                <Phone /> +91 62033 87170
              </span>
              <span>
                <MapPin /> Greater Noida, Uttar Pradesh
              </span>
            </div>
          </div>
          <div className="contact-side">
            <img
              className="contact-image"
              src="/public%20image/1.jpeg"
              alt="Gurudev Car Rental"
            />
            <div className="contact-actions">
              <a className="btn gold" href={`tel:+${phone}`}>
                <Phone /> Call Our Agent
              </a>
              <a
                className="btn light"
                href={wa()}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle /> WhatsApp Enquiry
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">
            <CarFront />
          </span>
          <span>
            GURUDEV <b>CAR RENTAL</b>
            <small>YOUR JOURNEY, OUR PRIORITY</small>
          </span>
        </a>
        <p>
          © {new Date().getFullYear()} Gurudev Car Rental. All rights reserved.
        </p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
