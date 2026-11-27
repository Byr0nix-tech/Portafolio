
"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import WelcomeScreen from "@/components/effects/WelcomeScreen";

const experiences = [
  {
    date: "SEPTIEMBRE 2026",
    title: "Feria CIMAT",
    type: "Exposición de proyectos",
    description:
      "Participación en una exposición de proyectos, compartiendo ideas y conocimientos en un espacio dedicado a presentar propuestas y trabajos académicos.",
    number: "01",
  },
  {
    date: "AGOSTO 2026",
    title: "Encuentro sobre Psicología de la Felicidad",
    type: "Experiencia formativa",
    description:
      "Encuentro enfocado en reflexionar sobre la felicidad, el bienestar y los factores psicológicos que influyen en nuestra vida.",
    number: "02",
  },
  {
    date: "JULIO 2026",
    title: "ExpoTech",
    type: "Innovación y tecnología",
    description:
      "Puse en práctica las capacidades y los conocimientos adquiridos durante tres años de formación para plantear soluciones a una problemática de El Salvador.",
    number: "03",
  },
  {
    date: "DICIEMBRE 2025",
    title: "Reconocimiento a la Solidaridad",
    type: "Reconocimiento",
    description:
      "Reconocimiento otorgado por mi solidaridad, por ayudar a los demás, ser un buen compañero y brindar apoyo sin esperar nada a cambio.",
    number: "04",
  },
  {
    date: "SEPTIEMBRE 2025",
    title: "Expo de Logros",
    type: "Exposición y competencia",
    description:
      "Participación en una exposición y competencia de proyectos entre estudiantes de mi promoción, demostrando los conocimientos y habilidades desarrollados durante mi formación.",
    number: "05",
  },
];

const projects = [
  {
    number: "01",
    name: "SAFEN",
    subtitle: "Refugio Seguro ante Desastres Naturales",
    category: "Impacto social · Desarrollo web",
    description:
      "Proyecto enfocado en la prevención y atención ante desastres naturales en El Salvador, con el propósito de ayudar a proteger vidas y facilitar el acceso a información sobre refugios y asistencia.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP"],
    visual: "safen",
    symbol: "⌁",
  },
  {
    number: "02",
    name: "Wertify",
    subtitle: "Catálogo inteligente de plantas",
    category: "Educación · Tecnología",
    description:
      "Catálogo digital acompañado de un chatbot orientado a enseñar sobre el cultivo de plantas y brindar orientación para conocer sus cuidados.",
    technologies: ["Catálogo digital", "Chatbot"],
    visual: "wertify",
    symbol: "✿",
  },
  {
    number: "03",
    name: "SafeCare",
    subtitle: "Protección y acompañamiento",
    category: "Inclusión · Impacto social",
    description:
      "Propuesta enfocada en el cuidado y la protección de niños y jóvenes con autismo, buscando contribuir a entornos más seguros y brindar acompañamiento.",
    technologies: ["Diseño de soluciones", "Inclusión"],
    visual: "safecare",
    symbol: "✧",
  },
  {
    number: "04",
    name: "Regresión lineal",
    subtitle: "Modelado y predicción de datos",
    category: "Machine Learning",
    description:
      "Aplicación de conceptos de análisis de datos y aprendizaje automático para estudiar relaciones entre variables y realizar predicciones.",
    technologies: ["Datos", "Predicción", "Machine Learning"],
    visual: "regression",
    symbol: "∿",
  },
  {
    number: "05",
    name: "Laberinto",
    subtitle: "Árboles de decisión",
    category: "Algoritmos · Lógica",
    description:
      "Proyecto para explorar la toma de decisiones mediante algoritmos y estructuras de decisión aplicadas a la resolución de problemas.",
    technologies: ["Algoritmos", "Árboles de decisión"],
    visual: "maze",
    symbol: "⌘",
  },
  {
    number: "06",
    name: "AI Challenge",
    subtitle: "K-Means y KNN",
    category: "Inteligencia artificial",
    description:
      "Exploración de algoritmos de Machine Learning para comprender la clasificación y agrupación de datos.",
    technologies: ["K-Means", "KNN", "Machine Learning"],
    visual: "ai",
    symbol: "◉",
  },
  {
    number: "07",
    name: "Hotspots Comerciales",
    subtitle: "Análisis de zonas de interés",
    category: "Análisis de datos",
    description:
      "Proyecto de análisis de datos orientado a identificar zonas de interés comercial mediante la interpretación de información y patrones.",
    technologies: ["Análisis de datos", "Visualización"],
    visual: "hotspots",
    symbol: "⌖",
  },
];

const skillGroups = [
  {
    title: "Desarrollo y tecnología",
    description: "Herramientas y lenguajes que he trabajado.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Python",
      "Power Apps",
    ],
  },
  {
    title: "Datos e inteligencia artificial",
    description: "Conceptos aplicados en proyectos académicos.",
    skills: [
      "Machine Learning",
      "K-Means",
      "KNN",
      "Regresión lineal",
      "Análisis de datos",
      "Algoritmos",
    ],
  },
  {
    title: "Habilidades personales",
    description: "Capacidades que fortalecen mi forma de trabajar.",
    skills: [
      "Pensamiento crítico",
      "Creatividad",
      "Trabajo en equipo",
      "Comunicación",
      "Resolución de problemas",
      "Adaptabilidad",
      "Empatía",
      "Aprendizaje autónomo",
      "Organización",
    ],
  },
];

const education = [
  {
    period: "2025 — 2026",
    institution: "Instituto Nacional General Manuel José Arce",
    degree: "Bachillerato General",
    description:
      "Formación académica orientada al desarrollo de conocimientos, pensamiento crítico y preparación para la educación superior.",
    tag: "Educación media",
  },
  {
    period: "2024 — 2026",
    institution: "Centro ¡Supérate! Fundación Frech",
    degree: "Formación complementaria",
    description:
      "Formación en inglés, tecnología y valores, fortaleciendo habilidades personales, académicas y de trabajo en equipo.",
    tag: "Formación complementaria",
  },
  {
    period: "2012 — 2024",
    institution: "Centro Escolar Confederación Suiza",
    degree: "Educación básica",
    description:
      "Formación escolar y desarrollo de las bases académicas y personales.",
    tag: "Formación académica",
  },
];

const interests = [
  { name: "Escuchar música", symbol: "♫" },
  { name: "Bailar", symbol: "✧" },
  { name: "Calistenia", symbol: "↗" },
  { name: "Origami", symbol: "◇" },
  { name: "Flores de papel", symbol: "✿" },
  { name: "Salir con amigos", symbol: "∞" },
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const reduceMotion = useReducedMotion();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const transition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.7, ease: "easeOut" as const };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("No se pudo enviar el mensaje.");
      }

      setForm({ name: "", email: "", message: "" });
      setFormStatus("success");
    } catch {
      setFormStatus("error");
    }
  }

  return (
    <main className="portfolio">
      <WelcomeScreen />

      <header className="site-header">
        <a href="#inicio" className="brand" aria-label="Ir al inicio">
          <span className="brand-mark">B.</span>
          <span className="brand-name">BYRON <span>RAMÍREZ</span></span>
        </a>

        <nav className="desktop-nav" aria-label="Navegación principal">
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#experiencia">Experiencia</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#habilidades">Habilidades</a>
          <a href="#educacion">Educación</a>
        </nav>

        <a className="header-contact" href="#contacto">
          Hablemos <span>↗</span>
        </a>
      </header>

      <section className="hero section-shell" id="inicio">
        <div className="hero-orbit hero-orbit-one" />
        <div className="hero-orbit hero-orbit-two" />
        <div className="hero-stars" aria-hidden="true">
          <span>✦</span><span>✧</span><span>·</span><span>✦</span>
          <span>✧</span><span>·</span><span>✦</span><span>✧</span>
        </div>

        <motion.div
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={reveal}
          transition={transition}
        >
          <p className="eyebrow"><span /> PORTAFOLIO DIGITAL · 2026</p>
          <h1>
            Ideas que
            <br />
            se convierten
            <br />
            en <span className="gradient-word">posibilidades.</span>
          </h1>
          <p className="hero-description">
            Soy Byron Steeven Ramírez Méndez. Exploro, aprendo y creo
            soluciones combinando tecnología, creatividad y propósito.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#proyectos">
              Explorar proyectos <span>↗</span>
            </a>
            <a className="button-quiet" href="#sobre-mi">
              Conocer mi historia <span>↓</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.88, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: reduceMotion ? 0 : 1.2, delay: 0.2 }}
          aria-label="Ilustración abstracta inspirada en un cielo estrellado"
        >
          <div className="art-glow" />
          <div className="art-moon" />
          <div className="art-swirl art-swirl-one" />
          <div className="art-swirl art-swirl-two" />
          <div className="art-hill art-hill-back" />
          <div className="art-hill art-hill-front" />
          <span className="art-star art-star-a">✦</span>
          <span className="art-star art-star-b">✧</span>
          <span className="art-star art-star-c">✦</span>
          <span className="art-star art-star-d">✧</span>
          <span className="art-caption">CURIOSIDAD · CREATIVIDAD · PROPÓSITO</span>
        </motion.div>

        <div className="hero-bottom">
          <span>EL SALVADOR · SAN SALVADOR</span>
          <a href="#sobre-mi">DESLIZA PARA DESCUBRIR <span>↓</span></a>
          <span>01 / 09</span>
        </div>
      </section>

      <section className="intro-strip">
        <p>APRENDER <span>✳</span> CREAR <span>✳</span> EXPLORAR <span>✳</span> COMPARTIR</p>
      </section>

      <section className="section-shell about-section section-space" id="sobre-mi">
        <div className="section-heading">
          <p className="eyebrow">01 / UN POCO SOBRE MÍ</p>
          <h2>Detrás de cada idea,<br /><span>hay una historia.</span></h2>
        </div>

        <div className="about-grid">
          <motion.div
            className="about-main"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            transition={transition}
          >
            <p className="about-lead">
              ¡Un gusto! Soy <strong>Byron Steeven Ramírez Méndez</strong>,
              tengo 18 años y soy salvadoreño.
            </p>
            <p>
              Me considero una persona curiosa, creativa y con muchas ganas
              de aprender. Soy apasionado por la psicología humana y me
              interesa comprender cómo pensamos, sentimos y nos relacionamos
              con los demás.
            </p>
            <p>
              Amo el inglés, disfruto trabajar en equipo y aprender de las
              experiencias de otras personas. También encuentro inspiración
              en la música: <strong>Ariana Grande es mi artista favorita.</strong>
            </p>
            <p>
              Creo que cada conocimiento representa una oportunidad para
              crecer y que las mejores ideas surgen cuando combinamos
              diferentes perspectivas.
            </p>
          </motion.div>

          <motion.aside
            className="about-note"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reveal}
            transition={{ ...transition, delay: 0.12 }}
          >
            <span className="note-symbol">✳</span>
            <p className="note-label">MI FORMA DE VER EL MUNDO</p>
            <h3>La curiosidad abre caminos que todavía no conocemos.</h3>
            <div className="note-line" />
            <p className="note-small">
              Me gusta pensar diferente, ayudar a los demás y convertir lo
              que aprendo en algo positivo.
            </p>
            <span className="note-signature">Byron.</span>
          </motion.aside>
        </div>

        <div className="quote-line">
          <span className="quote-mark">“</span>
          <p>Work really hard and dedicate all of your time.</p>
          <span className="quote-author">— ARIANA GRANDE</span>
        </div>
      </section>

      <section className="experience-section section-space" id="experiencia">
        <div className="section-shell">
          <div className="section-heading section-heading-row">
            <div>
              <p className="eyebrow">02 / MI RECORRIDO</p>
              <h2>Experiencias que<br /><span>me hacen crecer.</span></h2>
            </div>
            <p className="heading-aside">
              Cada experiencia me ha dejado un aprendizaje, una perspectiva
              nueva y una razón más para seguir avanzando.
            </p>
          </div>

          <div className="timeline">
            {experiences.map((item) => (
              <motion.article
                className="timeline-item"
                key={item.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={reveal}
                transition={transition}
              >
                <div className="timeline-number">{item.number}</div>
                <div className="timeline-date">{item.date}</div>
                <div className="timeline-content">
                  <p className="card-kicker">{item.type}</p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <span className="timeline-arrow">↗</span>
              </motion.article>
            ))}
          </div>

          <div className="quote-line quote-line-right">
            <span className="quote-mark">“</span>
            <p>Be kind, work hard and tune out the noise.</p>
            <span className="quote-author">— ARIANA GRANDE</span>
          </div>
        </div>
      </section>

      <section className="section-shell projects-section section-space" id="proyectos">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">03 / LO QUE HE CREADO</p>
            <h2>Ideas llevadas<br /><span>a la práctica.</span></h2>
          </div>
          <p className="heading-aside">
            Una selección de proyectos y experiencias académicas en los que
            he explorado la tecnología, el análisis y la creatividad.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className={`project-card project-${project.visual}`}
              key={project.number}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={reveal}
              transition={{ ...transition, delay: reduceMotion ? 0 : (index % 2) * 0.08 }}
            >
              <div className="project-visual">
                <span className="project-visual-number">{project.number}</span>
                <span className="project-symbol">{project.symbol}</span>
                <div className="visual-decoration" />
                <span className="project-visual-label">{project.category}</span>
              </div>
              <div className="project-body">
                <p className="card-kicker">{project.category}</p>
                <h3>{project.name}</h3>
                <h4>{project.subtitle}</h4>
                <p className="project-description">{project.description}</p>
                <div className="tag-list">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="projects-footnote">
          <span>✳</span>
          <p>Aprender haciendo también es una forma de descubrir hasta dónde podemos llegar.</p>
        </div>

        <div className="quote-line">
          <span className="quote-mark">“</span>
          <p>Use our voices to help make a difference.</p>
          <span className="quote-author">— ARIANA GRANDE</span>
        </div>
      </section>

      <section className="skills-section section-space" id="habilidades">
        <div className="section-shell">
          <div className="section-heading">
            <p className="eyebrow">04 / LO QUE ME IMPULSA</p>
            <h2>Herramientas para<br /><span>seguir evolucionando.</span></h2>
            <p className="section-intro">
              Habilidades y conocimientos que he desarrollado a través de
              mi formación, mis proyectos y el aprendizaje constante.
            </p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <motion.article
                className="skill-card"
                key={group.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={reveal}
                transition={{ ...transition, delay: index * 0.1 }}
              >
                <span className="skill-index">0{index + 1}</span>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="tag-list skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>

          <div className="quote-line quote-line-right">
            <span className="quote-mark">“</span>
            <p>Music needs to make people feel hopeful and free and happy.</p>
            <span className="quote-author">— ARIANA GRANDE</span>
          </div>
        </div>
      </section>

      <section className="section-shell education-section section-space" id="educacion">
        <div className="section-heading">
          <p className="eyebrow">05 / MI FORMACIÓN</p>
          <h2>Aprendizajes que<br /><span>construyen mi camino.</span></h2>
        </div>

        <div className="education-list">
          {education.map((item, index) => (
            <motion.article
              className="education-item"
              key={item.institution}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
              transition={transition}
            >
              <div className="education-period">{item.period}</div>
              <div className="education-marker">{index + 1}</div>
              <div className="education-details">
                <span className="education-tag">{item.tag}</span>
                <h3>{item.institution}</h3>
                <h4>{item.degree}</h4>
                <p>{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="quote-line">
          <span className="quote-mark">“</span>
          <p>I could do anything that I dreamt of.</p>
          <span className="quote-author">— ARIANA GRANDE</span>
        </div>
      </section>

      <section className="interests-section section-space" id="intereses">
        <div className="section-shell interests-layout">
          <div className="section-heading">
            <p className="eyebrow">06 / MÁS ALLÁ DEL AULA</p>
            <h2>Lo que disfruto<br /><span>también habla de mí.</span></h2>
            <p className="section-intro">
              Son pequeños espacios que alimentan mi creatividad, energía
              y forma de expresarme.
            </p>
          </div>

          <div className="interest-grid">
            {interests.map((interest) => (
              <div className="interest-item" key={interest.name}>
                <span>{interest.symbol}</span>
                <p>{interest.name}</p>
              </div>
            ))}
          </div>
          <div className="favorite-artist">
            <span className="favorite-star">✦</span>
            <div>
              <p className="card-kicker">ARTISTA FAVORITA</p>
              <h3>Ariana Grande</h3>
              <p>Una voz y una artista que forman parte de mi mundo musical.</p>
            </div>
            <span className="favorite-note">♫</span>
          </div>
        </div>
      </section>

      <section className="contact-section section-space" id="contacto">
        <div className="section-shell contact-layout">
          <div className="contact-copy">
            <p className="eyebrow">07 / CONECTEMOS</p>
            <h2>Las buenas ideas<br />también empiezan<br /><span>con una conversación.</span></h2>
            <p>
              Estoy abierto a nuevas oportunidades, proyectos, colaboraciones
              y experiencias que me permitan seguir aprendiendo.
            </p>

            <div className="contact-links">
              <a href="mailto:byronmendezsv@gmail.com">
                <span className="contact-icon">✉</span>
                <span>
                  <small>ESCRÍBEME</small>
                  byronmendezsv@gmail.com
                </span>
                <b>↗</b>
              </a>
              <a href="https://wa.me/50370579958" target="_blank" rel="noreferrer">
                <span className="contact-icon">◌</span>
                <span>
                  <small>WHATSAPP</small>
                  +503 7057-9958
                </span>
                <b>↗</b>
              </a>
              <a href="https://github.com/Byr0nix-tech" target="_blank" rel="noreferrer">
                <span className="contact-icon">⌘</span>
                <span>
                  <small>GITHUB</small>
                  github.com/Byr0nix-tech
                </span>
                <b>↗</b>
              </a>
            </div>
          </div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={reveal}
            transition={transition}
          >
            <p className="card-kicker">FORMULARIO DE CONTACTO</p>
            <h3>Cuéntame tu idea.</h3>
            <p className="form-intro">
              Completa los campos y déjame un mensaje.
            </p>

            <label htmlFor="contact-name">Nombre</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder="¿Cómo te llamas?"
              value={form.name}
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
              required
              minLength={2}
              maxLength={80}
            />

            <label htmlFor="contact-email">Correo electrónico</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="tu correo electrónico"
              value={form.email}
              onChange={(event) =>
                setForm({ ...form, email: event.target.value })
              }
              required
              maxLength={120}
            />

            <label htmlFor="contact-message">Mensaje</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Escribe tu mensaje aquí..."
              rows={4}
              value={form.message}
              onChange={(event) =>
                setForm({ ...form, message: event.target.value })
              }
              required
              minLength={10}
              maxLength={2000}
            />

            <button className="button-primary form-button" type="submit" disabled={formStatus === "loading"}>
              {formStatus === "loading" ? "Enviando..." : "Enviar mensaje"}
              <span>↗</span>
            </button>

            {formStatus === "success" && (
              <p className="form-feedback success" role="status">
                ¡Mensaje recibido! Gracias por escribirme.
              </p>
            )}
            {formStatus === "error" && (
              <p className="form-feedback error" role="alert">
                No se pudo enviar el mensaje. Inténtalo nuevamente.
              </p>
            )}
          </motion.form>
        </div>
      </section>

      <footer className="site-footer">
        <div className="section-shell footer-content">
          <a href="#inicio" className="brand">
            <span className="brand-mark">B.</span>
            <span className="brand-name">BYRON <span>RAMÍREZ</span></span>
          </a>
          <p>Diseñado y construido con curiosidad, creatividad y propósito.</p>
          <a href="#inicio" className="back-top">VOLVER ARRIBA ↑</a>
        </div>
        <div className="section-shell footer-bottom">
          <span>© 2026 BYRON STEEVEN RAMÍREZ MÉNDEZ</span>
          <span>HECHO EN EL SALVADOR ✦</span>
        </div>
      </footer>
    </main>
  );
}
