import React, { useState , useRef} from "react";
import "./landingpage.css";
import p1 from "./images/p1.png";
import p2 from "./images/p2.png";
import p3 from "./images/p3.png";
import p4 from "./images/p4.png";
import p5 from "./images/p5.png";
import p6 from "./images/p6.png";
import p8 from "./images/p8.png";
import p9 from "./images/p9.jpg";
import p10 from "./images/p10.jpg";
import logo from "./images/image.png";
import darLogo from "./images/logo-nav.png"; 
import video from "./images/video.mp4";     
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-regular-svg-icons";
import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube, FaWhatsapp } from "react-icons/fa";
import footer from "./images/footer-logo.png";

const features = [
  { icon: "💰", title: "Transparent Pricing", description: "Instantly view costs as you design no hidden fees. Every choice you make updates pricing in real-time so you stay in full control of your budget." },
  { icon: "⚡", title: "Faster Process", description: "Skip the back-and-forth with contractors. Our smart platform reduces design and approval time from weeks to just a few clicks." },
  { icon: "📈", title: "Track Projects Online", description: "Track your projects, approvals, and updates seamlessly online. Whether on desktop, tablet, or mobile your designs go wherever you go." },
  { icon: "🎨", title: "Design It Your Way", description: "From dimensions to finishes, create furniture that matches your exact style and needs. With DAR, you’re not limited to templates." },
  { icon: "🚚", title: "Trusted Delivery", description: "From production to installation, DAR ensures your furniture is delivered and set up with precision, giving you peace of mind from start to finish." },
  { icon: "🛠️", title: "Expert Support", description: "Our team is ready to assist with design, adjustments, or questions to make sure your project runs smoothly from start to finish." },
];

const catalogues = [
  { title: "Sweden melody", location: "Paris, France", year: 2019, image: p1 },
  { title: "Modern mix", location: "Madrid, Spain", year: 2021, image: p2 },
  { title: "Airy cave", location: "Amsterdam, Netherlands", year: 2023, image: p3 },
  { title: "Sweden melody", location: "Paris, France", year: 2019, image: p4 },
  { title: "Modern mix", location: "Madrid, Spain", year: 2021, image: p5 },
  { title: "Airy cave", location: "Amsterdam, Netherlands", year: 2023, image: p6 },
];


const steps = [
  { number: 1, title: "Booking Phase", description: "Schedule a visit or start designing online to begin your furniture journey of your own design and style." },
  { number: 2, title: "Measurement Phase", description: "Our team measures your space to ensure your desired furniture is a perfect fit." },
  { number: 3, title: "Design Phase", description: "Use the DAR platform to design in 3D, customize materials, and see live pricing." },
  { number: 4, title: "Approval Phase", description: "Review the design, confirm details, and get instant cost transparency. No hidden fees or costs." },
  { number: 5, title: "Production Phase", description: "Your design is crafted with high-quality materials and are crafted by expert workmanship." },
  { number: 6, title: "Delivery & Installation", description: "DAR delivers and installs your furniture, for you at your doorstep, ready to use hassle free." },
];

const teamMembers = [
  { name: "Sarah", role: "Operations Manager", img: p9 },
  { name: "James", role: "Head of Marketing", img: p9 },
  { name: "Emily", role: "CFO", img: p9 },
  { name: "Michael", role: "Head Designer", img: p9 },
  { name: "James", role: "Accountant", img: p9 },
  { name: "Sarah", role: "Legal Head", img: p9 },
];

const departments = [
  "Management",
  "IT Department",
  "HR Department",
  "Marketing",
  "Legal Department",
];

const testimonials = [
  {
    name: "Morgan Dufresne",
    role: "Company owner",
    img: p10,
    quote:
      "From concept to reality, DAR turned my vision into a stunning, livable space. I couldn’t be happier with this!",
    details:
      "Morgan wanted a modern, functional office. We delivered a bright, stylish space with smart design solutions, perfectly tailored to his company style.",
  },
  {
    name: "Sarah Williams",
    role: "CEO",
    img: p9,
    quote:
      "The team exceeded our expectations, creating a space that inspires creativity and productivity every day.",
    details:
      "Sarah's office needed a balance of style and functionality. We delivered an innovative workspace that matches her vision.",
  },
  {
    name: "James Carter",
    role: "Founder",
    img: p10,
    quote:
      "DAR’s team is incredible! Our office space now perfectly represents our brand and culture.",
    details:
      "James wanted a modern open-plan office. Our design team implemented a fully functional, stylish solution.",
  },
];



const careerCards = [
  {
    title: "Design And Interactions",
    description: "Lorem ipsum dolor sit amet consectetur. Sociis mattis sed sagittis tincidunt nibh vitae nibh amet nullam. Est eleifend molestie tortor sapien."
  },
  {
    title: "Design And Interactions",
    description: "Lorem ipsum dolor sit amet consectetur. Sociis mattis sed sagittis tincidunt nibh vitae nibh amet nullam. Est eleifend molestie tortor sapien."
  },
  
  {
    title: "Design And Interactions",
    description: "Lorem ipsum dolor sit amet consectetur. Sociis mattis sed sagittis tincidunt nibh vitae nibh amet nullam. Est eleifend molestie tortor sapien."
  },
   {
    title: "Design And Interactions",
    description: "Lorem ipsum dolor sit amet consectetur. Sociis mattis sed sagittis tincidunt nibh vitae nibh amet nullam. Est eleifend molestie tortor sapien."
  },
  {
    title: "Design And Interactions",
    description: "Lorem ipsum dolor sit amet consectetur. Sociis mattis sed sagittis tincidunt nibh vitae nibh amet nullam. Est eleifend molestie tortor sapien."
  },
  {
    title: "Design And Interactions",
    description: "Lorem ipsum dolor sit amet consectetur. Sociis mattis sed sagittis tincidunt nibh vitae nibh amet nullam. Est eleifend molestie tortor sapien."
  },
   {
    title: "Design And Interactions",
    description: "Lorem ipsum dolor sit amet consectetur. Sociis mattis sed sagittis tincidunt nibh vitae nibh amet nullam. Est eleifend molestie tortor sapien."
  },
  {
    title: "Design And Interactions",
    description: "Lorem ipsum dolor sit amet consectetur. Sociis mattis sed sagittis tincidunt nibh vitae nibh amet nullam. Est eleifend molestie tortor sapien."
  },
  {
    title: "Design And Interactions",
    description: "Lorem ipsum dolor sit amet consectetur. Sociis mattis sed sagittis tincidunt nibh vitae nibh amet nullam. Est eleifend molestie tortor sapien."
  },
];



function Landingpage() {
  const [open, setOpen] = useState(false);

  
  const showcaseRef = useRef(null);
  const catalogueRef = useRef(null);

  
  const scrollShowcase = (distance) => {
    if (showcaseRef.current) {
      showcaseRef.current.scrollBy({ left: distance, behavior: "smooth" });
    }
  };

  const scrollCatalogue = (distance) => {
    if (catalogueRef.current) {
      catalogueRef.current.scrollBy({ left: distance, behavior: "smooth" });
    }
  };

  let photoArray = [p1, p2, p3, p4, p5, p6, p8, p9];

    const [current, setCurrent] = useState(0);

  const nextTestimonial = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrent((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const { name, role, img, quote, details } = testimonials[current];

 const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
  
      <div className="content">
        <nav className="nav-links">
          <ul>
            <img src={darLogo} alt="" />
            <li className="links">
              <a href="#">About</a>
              <a href="#">Projects</a>
              <a href="#">Catalogue</a>
              <a href="#">Appointment</a>
            </li>
            <li className="login">
              <div className="dropdown" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
                <span className="drop-btn">EN <span className="arrow">▾</span></span>
                {open && (
                  <div className="dropdown-menu">
                    <a href="#">🇬🇧 English</a>
                    <a href="#">🇸🇦 Arabic</a>
                    <a href="#">🇵🇰 Urdu</a>
                  </div>
                )}
              </div>
              <span>Login / Sign up</span>
              <button className="button">Go to Dar Platform <span className="arrow">↗</span></button>
            </li>
          </ul>
        </nav>
      </div>

    
      <div className="container">
        <p className="star"><span className="bg"><FontAwesomeIcon icon={faStar} style={{ color: "black" }} /></span>+1200 Trusted Customers</p>
        <h1>Design It Yourself And Control <br /> The Design</h1>
        <p className="description">Experience Kuwait's first interactive 3D configurator. Customize finishes, set room dimensions, and see real-time pricing before you book.</p>
        <div className="buttons">
          <button className="btn1">Book Measurement <span className="arrow">↗</span></button>
          <button className="btn2">Go to Dar Platform <span className="arrow">↗</span></button>
        </div>
        <div className="image-slider">
          {photoArray.map((img, idx) => (<img src={img} alt={`Slider ${idx}`} key={idx} />))}
        </div>
      </div>

   
      <div className="space-section">
        <div className="space-actions">
          <button className="action-btn"><span className="icon">👤</span>Book DAR Crew</button>
          <button className="action-btn"><span className="icon">📏</span>Book Measurements</button>
          <button className="action-btn"><span className="icon">📦</span>Track Your Order</button>
        </div>
        <div className="space-banner">
          <div className="space-text">
            <h2>Design Your Space Your Way</h2>
            <p>Bring your ideas to life, create custom furniture <br /> tailored to your room.</p>
            <button className="space-cta">Click to Go to DAR Platform <span>↗</span></button>
          </div>
          <div className="space-logo">
            <img src={logo} alt="DAR" />
          </div>
        </div>
      </div>

    
      <section className="journey">
         <section className="journey">
      <div className="journey-header">
        <span className="journey-tag">OUR JOURNEY</span>
        <h2>
          Whether it’s your home, office, or a commercial project,
          we are always dedicated to bringing your vision to life.
        </h2>
      </div>

      <div className="journey-content">
     
        <div className="timeline">
          <div className="timeline-item">
            <span className="dot"></span>
            <span className="timeline-label">The Beginning</span>
            <h3>2020 - Innovation Born in Crisis</h3>
            <p>
              During COVID, we built DAR’s first digital system to solve
              interior design challenges remotely.
            </p>
          </div>

          <div className="timeline-item">
            <span className="dot"></span>
            <span className="timeline-label">Crew Integration</span>
            <h3>2021 - Building Our Core Team</h3>
            <p>
              As demand grew, we expanded our crew of designers,
              engineers, and project managers to deliver faster,
              reliable results.
            </p>
          </div>

          <div className="timeline-item">
            <span className="dot"></span>
            <span className="timeline-label">Omaksan Partnership</span>
          </div>
        </div>

      
        <div className="journey-image">
          <img src={p5} alt="Interior Design" />
        </div>
      </div>
    </section>
      </section>

      
      <section className="demo-section">
        <p className="demo-label">DEMO WALKTHROUGH</p>
        <h2 className="demo-title">
          So how easy it is to design your <br />
          furniture online in minutes with DAR's <br />
          technology platform
        </h2>
        <div className="video-wrapper">
          <video className="demo-video" controls preload="metadata" width="100%" height="auto">
            <source src={video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </section>

      
      <div className="showcase-container">
        <div className="showcase-header">
          <div>
            <p className="subtitle">WHAT WE PROUD OF</p>
            <h1>DAR Project Showcase</h1>
          </div>
          <div className="scroll-buttons">
            <button onClick={() => scrollShowcase(-200)}>←</button>
            <button onClick={() => scrollShowcase(200)}>→</button>
          </div>
        </div>
        <div className="gallery-wrapper">
          <div className="scroll-gallery" ref={showcaseRef}>
            {photoArray.map((src, index) => (
              <div className="project-card" key={index}>
                <img src={src} alt={`Project ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>
        <div className="book-wrapper">
          <button className="book-button">Book DAR Crew →</button>
        </div>
      </div>
    <div className="why-dar-container">
      <p className="subtitle">WHY CHOOSE DAR</p>
      <h2>
        We craft experiences that transform your living space into a reflection
        of your style.
      </h2>

      <div className="features-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <div className="icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </div>

    
   
  
      <div className="dar-catalogue-container">
        <div className="catalogue-header">
          <div>
            <p className="subtitle">WHAT WE PROUD OF</p>
            <h1>DAR Catalogue</h1>
          </div>
          <div className="scroll-buttons">
            <button onClick={() => scrollCatalogue(-300)}>←</button>
            <button onClick={() => scrollCatalogue(300)}>→</button>
          </div>
        </div>
        <div className="catalogue-gallery" ref={catalogueRef}>
          {catalogues.map((cat, index) => (
            <div className="catalogue-card" key={index}>
              <img src={cat.image} alt={cat.title} />
              <div className="catalogue-info">
                <h3>{cat.title}</h3>
                <p>{cat.location}</p>
                <p>{cat.year}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="catalogue-button-wrapper">
          <button className="catalogue-button">View DAR Catalogue →</button>
        </div>
      </div>

          <section className="hero-3d">
      <div className="hero-container">
        
        <div className="hero-left">
          <p className="powered">POWERED BY TECHNOLOGY</p>
          <h1>
            Kuwait’s first 3D furniture design technology that brings your furniture from design to life.
          </h1>

          <div className="text-block">
            <h2>3D FURNITURE DESIGN</h2>
            <p className="sub">INSTANT UPDATES - SEAMLESS PROCESS</p>
            <p className="description">
              Easily visualize your ideas in an interactive 3D environment. Change dimensions, finishes, and layouts with a few clicks, no technical skills required.
            </p>
            <p className="highlight">
              With DAR, technology transforms the traditional furniture journey into a smart, interactive, and stress-free process.
            </p>
          </div>

          <span className="bg-text">3D FURNITURE</span>
        </div>

        
        
        <div className="hero-right">
          <img src={p1} alt="3D Bedroom" />
        </div>
      </div>
    </section>
        <section className="how-it-works">
      <div className="containers ">
        <p className="section-subtitle">HOW IT WORKS</p>
        <h2 className="section-title">
          From idea to installation, DAR makes the journey <br /> effortless and transparent.
        </h2>

        <div className="steps-grid">
          {steps.map((step) => (
            <div className="step-card" key={step.number}>
              <div className="step-header">
                <span className="step-number">{step.number}</span>
                <span className="step-title">{step.title}</span>
              </div>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

   <section className="team-section">
      <h2>Meet Our Team</h2>
      <p className="subtitle">
        We are a passionate team of designers dedicated to transforming your
        vision into beautifully crafted spaces.
      </p>

      <div className="departments">
        {departments.map((dept) => (
          <span key={dept}>{dept}</span>
        ))}
      </div>

    
      <div className="team-row">
        {teamMembers.slice(0, 4).map((member, index) => (
          <div className="team-member" key={index}>
            <img src={member.img} alt={member.name} />
            <div className="info">
              <h4>{member.name}</h4>
              <p>{member.role}</p>
            </div>
          </div>
        ))}
      </div>

     
      <div className="team-row">
        <div className="team-member small">
          <img src={teamMembers[4].img} alt={teamMembers[4].name} />
          <div className="info">
            <h4>{teamMembers[4].name}</h4>
            <p>{teamMembers[4].role}</p>
          </div>
        </div>

        <div className="team-highlight">
          <i>👥</i>
          DAR is powered by a team of 50+ professionals across design,
          operations, customer service, marketing, HR, finance, and production.
        </div>

        <div className="team-member small">
          <img src={teamMembers[5].img} alt={teamMembers[5].name} />
          <div className="info">
            <h4>{teamMembers[5].name}</h4>
            <p>{teamMembers[5].role}</p>
          </div>
        </div>
      </div>
    </section>

   <section className="testimonial-section">
  <div className="testimonial-header">
    <h4>OUR CLIENTS SAY</h4>
    <p className="subtitle">The warm words of our clients let us achieve more</p>
  </div>

  <div className="testimonial-card">
    <div className="testimonial-img">
      <img src={img} alt={name} />
    </div>
    <div className="testimonial-content">
      <span className="quote-mark">“</span>
      <p className="quote">{quote}</p>
      <p className="details">{details}</p>
      <p className="client-name">{name}</p>
      <p className="client-role">{role}</p>
    </div>
  </div>

  <div className="testimonial-nav">
    <button onClick={prevTestimonial}>←</button>
    <button onClick={nextTestimonial}>→</button>
  </div>
</section>

    <section className="hero-mood">
      <img src={p4} alt="Bedroom" className="hero-bg" />
      <div className="overlay">
        <div className="hero-text">
          <p className="subheading">
            Crafting Environments<br />
            <span className="highlight">That Inspire</span>
          </p>

          <h1 className="main-heading">
            It is so Easy to<br />
            Change<br />
            <span className="highlight">the mood</span>
          </h1>

          <button className="cta-btn">Book Measurements →</button>
        </div>
      </div>
    </section>

 <section className="careers-section">
      <div className="careers-left">
        <span className="subtitle">OUR CAREERS</span>
        <h2>Ready to Join Our Journey</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur. Tortor quis elementum cum nunc
          libero. Elit purus ipsum mauris ullamcorper. Lacus.
        </p>
        <div className="arrow-buttons">
          <button onClick={() => scroll("left")}>←</button>
          <button onClick={() => scroll("right")}>→</button>
        </div>
      </div>

      <div className="careers-right" ref={scrollRef}>
        {careerCards.map((card, idx) => (
          <div className="career-card" key={idx}>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
            <button className="apply-btn">Apply Now →</button>
          </div>
        ))}
      </div>
    </section>

      <footer className="footer">
      <div className="footer-top">
        <div className="footer-left">
          <img src={footer} alt="DAR Logo" className="footer-logo"/>
          <p>support@dar.com</p>
          <p>+965 1234 6584</p>
          <p>+965 1234 6584</p>
        </div>

        <div className="footer-middle">
          <div className="footer-links">
            <h4>Pages</h4>
            <ul>
              <li>Home</li>
              <li>About us</li>
              <li>Catalogue</li>
              <li>Projects</li>
              <li>Appointments</li>
              <li>Contact</li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>Legal</h4>
            <ul>
              <li>Terms</li>
              <li>Privacy</li>
            </ul>
          </div>
        </div>

        <div className="footer-right">
          <div className="newsletter-card">
            <img src={p1} alt="Newsletter"/>
            <div className="newsletter-text">
              <h4>Subscribe to Our Newsletter</h4>
              <p>Lorem ipsum dolor sit amet consectetur. Duis scelerisque cursus nisl amet in. Habitant nullam nam bibendum consequat.</p>
            </div>
            <span className="arrow">→</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="social-icons">
  <FaInstagram  className="border"/>
  <FaFacebookF  className="border"/>
  <FaTwitter  className="border"/> 
  <FaYoutube  className="border"/>
  <FaWhatsapp  className="border"/>
</div>
        <p>Copyright © 2025 Dar. All rights reserved.</p>
      </div>
    </footer>

    </>
  );
}

export default Landingpage;
