import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronRight, CircleDot,
  Dumbbell, Mail, MapPin, Menu, Mic2, Music2, Sparkles,
  Users, X
} from "lucide-react";

type HeroSlide = {
  id: string;
  eyebrow: string;
  video: string;
  poster: string;
  source: string;
};

const heroSlides: HeroSlide[] = [
  {
    id: "fashion-runway",
    eyebrow: "DUNES · DÉFILÉ DE MODE",
    video: "https://videos.pexels.com/video-files/9512045/9512045-uhd_2732_1440_25fps.mp4",
    poster: "https://images.pexels.com/videos/9512045/pexels-photo-9512045.jpeg?auto=compress&cs=tinysrgb&w=1800",
    source: "https://www.pexels.com/video/a-woman-walking-down-the-runway-9512045/"
  },
  {
    id: "basketball-game",
    eyebrow: "DUNES · BASKETBALL",
    video: "https://videos.pexels.com/video-files/6767260/6767260-uhd_2732_1440_25fps.mp4",
    poster: "https://images.pexels.com/videos/6767260/pexels-photo-6767260.jpeg?auto=compress&cs=tinysrgb&w=1800",
    source: "https://www.pexels.com/video/women-playing-basketball-6767260/"
  },
  {
    id: "business-conference",
    eyebrow: "DUNES · CONFÉRENCE",
    video: "https://videos.pexels.com/video-files/8716577/8716577-uhd_2560_1440_25fps.mp4",
    poster: "https://images.pexels.com/videos/8716577/pexels-photo-8716577.jpeg?auto=compress&cs=tinysrgb&w=1800",
    source: "https://www.pexels.com/video/person-presenting-at-a-conference-8716577/"
  }
];

const serviceOptions = [
  {
    title: "DUNES Fitness",
    icon: Dumbbell,
    image: "https://images.pexels.com/videos/35585667/pexels-photo-35585667.jpeg?auto=compress&cs=tinysrgb&w=1000",
    video: "https://videos.pexels.com/video-files/35585667/15079739_1920_1080_30fps.mp4",
    intro: "Bouger, se retrouver et partager une activité.",
    detail: "La brochure entreprise décrit deux cours par semaine et par collaborateur. Les créneaux indiqués sont 10 h 45–11 h 30, 12 h 30–13 h 30 et 18 h–19 h, annoncés comme proposés chaque jour. Les disponibilités actuelles sont à confirmer.",
    tag: "Mouvement"
  },
  {
    title: "Basketball & entraînement",
    icon: CircleDot,
    image: "https://images.pexels.com/videos/10341419/pexels-photo-10341419.jpeg?auto=compress&cs=tinysrgb&w=1000",
    video: "https://videos.pexels.com/video-files/10341419/10341419-uhd_2732_1440_25fps.mp4",
    intro: "Un terrain pour apprendre le jeu et progresser.",
    detail: "Le basketball et l’entraînement font partie des activités mises en avant par DUNES. Les modalités, les âges accueillis, les encadrants et les places disponibles ne sont pas précisés dans les documents : parlons de votre besoin.",
    tag: "Basketball"
  },
  {
    title: "Afterworks & rencontres",
    icon: Users,
    image: "https://images.pexels.com/videos/8716582/pexels-photo-8716582.jpeg?auto=compress&cs=tinysrgb&w=1000",
    video: "https://videos.pexels.com/video-files/8716582/8716582-uhd_2560_1440_25fps.mp4",
    intro: "Des rendez-vous pour faire vivre le réseau local.",
    detail: "L’offre entreprise présentée prévoit trois afterworks supplémentaires après la soirée de lancement, entre janvier et juin 2027. Coppélia Événement est citée comme partenaire. Le calendrier futur reste à confirmer.",
    tag: "Réseau"
  },
  {
    title: "Formations avec RYZE Institute",
    icon: Mic2,
    image: "https://images.pexels.com/videos/9034405/pexels-photo-9034405.jpeg?auto=compress&cs=tinysrgb&w=1000",
    video: "https://videos.pexels.com/video-files/9034405/9034405-uhd_2560_1440_24fps.mp4",
    intro: "Faire grandir les compétences de votre équipe.",
    detail: "Les thèmes présentés sont l’intelligence artificielle, la communication et la cohésion, la prise de parole en public, l’anglais professionnel et le bien-être physique au travail. La brochure précise que les formations sont proposées séparément de l’abonnement.",
    tag: "Compétences"
  },
  {
    title: "Location de salle",
    icon: Sparkles,
    image: "https://images.pexels.com/videos/8716780/pexels-photo-8716780.jpeg?auto=compress&cs=tinysrgb&w=1000",
    video: "https://videos.pexels.com/video-files/8716780/8716780-uhd_2560_1440_25fps.mp4",
    intro: "Un espace à découvrir pour vos temps collectifs.",
    detail: "La location de salle figure parmi les offres à découvrir. Les capacités, équipements, tarifs et conditions ne sont pas détaillés dans le contexte disponible ; contactez DUNES pour décrire votre projet.",
    tag: "Événements"
  },
  {
    title: "Gym privative & bien-être",
    icon: Dumbbell,
    image: "https://images.pexels.com/videos/3209241/free-video-3209241.jpg?auto=compress&cs=tinysrgb&w=1000",
    video: "https://videos.pexels.com/video-files/3209241/3209241-uhd_2560_1440_25fps.mp4",
    intro: "Un cadre pour prendre soin de l’énergie collective.",
    detail: "La brochure invite également à découvrir la salle de sport privative. Les modalités d’accès, les créneaux et les formules ne sont pas indiqués ; ils sont à valider directement avec l’équipe.",
    tag: "Bien-être"
  }
];

const stakeholders = [
  {
    title: "Entreprises de Touraine",
    kicker: "L’offre entreprise",
    icon: Users,
    benefits: [
      ["400 € HT / mois", "Offre décrite pour un engagement de six mois, du 1er janvier au 30 juin 2027, jusqu’à cinq collaborateurs."],
      ["Bouger & se rencontrer", "Deux cours DUNES Fitness par semaine et par personne, plus trois afterworks après la soirée de lancement."]
    ]
  },
  {
    title: "Parents & familles",
    kicker: "Basketball",
    icon: Sparkles,
    benefits: [
      ["Entraînement de basketball", "Cette activité est citée dans la brochure parmi les offres à découvrir."],
      ["Renseignements avant inscription", "Âges, encadrement, horaires et conditions d’accueil ne sont pas détaillés dans le document : demandez confirmation à DUNES."]
    ]
  },
  {
    title: "Personnes & talents",
    kicker: "Autres offres à découvrir",
    icon: Dumbbell,
    benefits: [
      ["Salle de sport privative", "La brochure invite à découvrir la salle de sport privative de DUNES."],
      ["Location de salle", "Une offre également mentionnée dans le document. Accès, équipements et conditions sont à confirmer auprès de DUNES."]
    ]
  }
];

const trainingTopics = [
  ["Intelligence artificielle", "Gagnez en aisance avec les outils d’IA au travail."],
  ["Communication & cohésion", "Mieux échanger et collaborer au quotidien."],
  ["Prise de parole en public", "Structurez votre message. Exprimez-vous avec impact."],
  ["Anglais professionnel", "Communiquez avec vos interlocuteurs internationaux."],
  ["Bien-être physique au travail", "Intégrez mouvement, mobilité et bonnes habitudes."]
];

const eventCards = [
  {
    title: "Défilé & talents",
    text: "Le programme du 6 novembre 2026 associait défilé de mode, artistes et rencontres. Cet événement passé illustre un format, pas une date à venir.",
    image: "https://images.pexels.com/videos/9511253/pexels-photo-9511253.jpeg?auto=compress&cs=tinysrgb&w=1000",
    video: "https://videos.pexels.com/video-files/9511253/9511253-uhd_2732_1440_25fps.mp4"
  },
  {
    title: "Danse & expressions",
    text: "Des formats de spectacle ou de danse peuvent inspirer vos projets d’animation. La programmation DUNES et les prochaines dates sont à confirmer.",
    image: "https://images.pexels.com/videos/26590492/pexels-photo-26590492.jpeg?auto=compress&cs=tinysrgb&w=1000",
    video: "https://videos.pexels.com/video-files/26590492/11967101_1920_1080_30fps.mp4"
  },
  {
    title: "Afterworks & réseau",
    text: "La proposition entreprise prévoit trois rendez-vous supplémentaires après le lancement, entre janvier et juin 2027. Le programme reste à confirmer.",
    image: "https://images.pexels.com/videos/17017674/audience-business-conference-presentation-public-speaking-17017674.jpeg?auto=compress&cs=tinysrgb&w=1000",
    video: "https://videos.pexels.com/video-files/17017674/17017674-hd_1920_1080_60fps.mp4"
  },
  {
    title: "Tournois & animations",
    text: "Basketball, animations et rencontres peuvent donner du rythme à un événement. Échangeons sur les idées et leur faisabilité.",
    image: "https://images.pexels.com/videos/6767262/pexels-photo-6767262.jpeg?auto=compress&cs=tinysrgb&w=1000",
    video: "https://videos.pexels.com/video-files/6767262/6767262-uhd_2732_1440_25fps.mp4"
  }
];

const serviceInquiryOptions: Record<string, string[]> = {
  "Offre entreprise": ["Comprendre l’offre 2027", "Adhésion de mon équipe", "Disponibilités & créneaux", "Autre question entreprise"],
  "DUNES Fitness": ["Créneaux & séances", "Accès à la salle privative", "Bien-être au travail", "Autre demande fitness"],
  "Basketball & entraînement": ["Entraînement d’un enfant", "Entraînement individuel", "Basketball en entreprise", "Âges, horaires & inscription"],
  "Afterworks & événements": ["Prochaines dates", "Organiser un événement", "Partenariat", "Défilé, spectacle ou animation"],
  "Formations RYZE Institute": ["Intelligence artificielle", "Communication & cohésion", "Prise de parole", "Anglais professionnel", "Bien-être physique au travail"],
  "Location de salle": ["Réserver un espace", "Capacité & équipements", "Événement professionnel", "Autre demande de location"],
  "Autre": ["Question générale", "Presse & partenariat", "Autre demande"]
};

const faqs = [
  ["Comment fonctionne l’abonnement entreprise ?", "La brochure présente une offre à 400 € HT par mois, avec un engagement de six mois du 1er janvier au 30 juin 2027, jusqu’à cinq collaborateurs, deux cours par semaine et par personne, et trois afterworks supplémentaires après la soirée de lancement. Vérifiez avec DUNES que ces conditions sont toujours disponibles."],
  ["Puis-je participer aux événements sans être membre ?", "Les conditions d’accès hors abonnement ne sont pas précisées dans les documents. Écrivez-nous pour connaître les modalités de chaque événement."],
  ["Quels sont les modes de paiement acceptés ?", "Ils ne sont pas indiqués dans le contexte fourni. Nous vous invitons à les confirmer directement avec DUNES."],
  ["L’accès est-il réservé aux entreprises ?", "La brochure présente une offre dédiée aux entreprises et invite aussi à échanger sur les adhésions, le basketball, les formations et les autres services. Les offres individuelles et leurs modalités sont à confirmer."],
  ["Les formations RYZE sont-elles comprises dans l’abonnement ?", "Non. La brochure précise que les formations sont proposées séparément de l’abonnement."],
  ["Où se trouve DUNES ?", "2 rue de Saint-Gobain, 37700 Saint-Pierre-des-Corps. Le programme du 6 novembre 2026 indique également un afterparty chez Brasserie Hoppoe, au 23 rue de Saint-Gobain."]
];

function randomOtherIndex(current: number, count: number) {
  if (count < 2) return current;
  let next = current;
  while (next === current) next = Math.floor(Math.random() * count);
  return next;
}

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a className={`brand ${footer ? "brand--footer" : ""}`} href={footer ? "#accueil" : "#accueil"} aria-label="DUNES — accueil">
      <span className="brand__mark" aria-hidden="true"><span>D</span></span>
      <span className="brand__word">DUNES<span className="brand__sub">FITNESS · AFTERWORKS · FORMATIONS</span></span>
    </a>
  );
}

function SectionHeading({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return (
    <div className={`section-heading ${light ? "section-heading--light" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text && <p className="section-heading__text">{text}</p>}
    </div>
  );
}

function Header({ activeSection }: { activeSection: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ["La proposition", "#proposition"],
    ["Les services", "#services"],
    ["Les événements", "#evenements"],
    ["Formations", "#formations"],
    ["L’offre entreprise", "#offres"],
    ["Contact", "#rejoindre"]
  ];
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Brand />
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`main-nav ${menuOpen ? "main-nav--open" : ""}`} aria-label="Navigation principale">
          {links.map(([label, href]) => (
            <a key={href} href={href} aria-current={activeSection === href.slice(1) ? "location" : undefined} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-cta" href="#rejoindre" onClick={() => setMenuOpen(false)}>Parlons de votre projet <ArrowUpRight size={15} /></a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  const [active, setActive] = useState(() => Math.floor(Math.random() * heroSlides.length));
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playAttempt = useRef(0);
  const slide = heroSlides[active];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const goToRandomSlide = () => setActive((current) => randomOtherIndex(current, heroSlides.length));

  useEffect(() => {
    setVideoFailed(false);
    if (videoRef.current) {
      const video = videoRef.current;
      const attempt = ++playAttempt.current;
      video.muted = true;
      video.defaultMuted = true;
      if (!reducedMotion) {
        void video.play().catch((error: unknown) => {
          if (error instanceof DOMException && error.name === "AbortError") return;
          if (attempt === playAttempt.current && videoRef.current === video) {
            console.error("Unable to play the DUNES hero video.", error);
            setVideoFailed(true);
          }
        });
      }
    }
  }, [active, reducedMotion]);

  return (
    <section className="hero" id="accueil" aria-label="Présentation DUNES">
      <div className="hero__media">
        {(!videoFailed && !reducedMotion) ? (
          <video
            key={slide.id}
            ref={videoRef}
            className={`hero__video${slide.id === "fashion-runway" ? " hero__video--cover" : ""}`}
            autoPlay
            muted
            playsInline
            loop={false}
            preload="metadata"
            poster={slide.poster}
            aria-label={`Vidéo silencieuse : ${slide.eyebrow.toLocaleLowerCase("fr-FR")}`}
            onEnded={goToRandomSlide}
            onError={(event) => {
              const video = event.currentTarget;
              if (video === videoRef.current && video.error?.code !== 1) {
                console.error("The DUNES hero video could not be loaded.", video.currentSrc, video.error);
                setVideoFailed(true);
              }
            }}
            onVolumeChange={(event) => {
              if (!event.currentTarget.muted) event.currentTarget.muted = true;
            }}
          >
            <source src={slide.video} type="video/mp4" />
          </video>
        ) : (
          <img className={`hero__poster${slide.id === "fashion-runway" ? " hero__poster--cover" : ""}`} src={slide.poster} alt="" />
        )}
        <div className="hero__scrim" />
        <div className="hero__copy">
          <p className="eyebrow">DUNES · ENTREPRISES</p>
          <h1>Un lieu. Des rencontres. De nouvelles possibilités.</h1>
          <p>Réunissez le bien-être de vos collaborateurs, votre réseau professionnel et le développement de vos compétences dans un même lieu. À Saint-Pierre-des-Corps, DUNES accueille votre entreprise pour bouger, échanger et avancer ensemble.</p>
          <div className="hero__actions">
            <a className="button button--gold" href="#offres">DÉCOUVRIR L’OFFRE ENTREPRISE <ArrowRight size={16} /></a>
            <a className="button button--glass" href="#rejoindre">REJOINDRE DUNES</a>
          </div>
        </div>
        <div className="hero__controls">
          <span className="hero__sound"><span className="sound-bars" aria-hidden="true">▮▮▮</span> Vidéo sans son · <a href={slide.source} target="_blank" rel="noreferrer">Source Pexels <ArrowUpRight size={12} /></a></span>
          <div className="hero__dots" aria-label="Choisir une ambiance">
            {heroSlides.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Afficher : ${item.eyebrow}`}
                aria-current={index === active}
                className={index === active ? "is-active" : ""}
                onClick={() => setActive(index)}
              />
            ))}
            <button type="button" className="hero__next" aria-label="Choisir une autre vidéo au hasard" onClick={goToRandomSlide}><ChevronRight size={17} /></button>
          </div>
        </div>
        <a className="hero__scroll" href="#proposition"><span>Faire défiler</span><ArrowDown size={16} /></a>
      </div>
    </section>
  );
}

function ValueSection() {
  return (
    <section className="section section--ivory" id="proposition">
      <div className="container">
        <SectionHeading
          eyebrow="UNE PROPOSITION POUR LES ENTREPRISES"
          title="L’énergie de vos équipes. La force de votre réseau."
          text="À Saint-Pierre-des-Corps, DUNES réunit le bien-être des collaborateurs, le réseau professionnel et le développement des compétences. Retrouvez Darnell Williams pour découvrir l’offre entreprise et préparer votre inscription."
        />
        <div className="stakeholder-grid">
          {stakeholders.map(({ title, kicker, icon: Icon, benefits }, index) => (
            <article className="stakeholder-card" key={title}>
              <div className="stakeholder-card__top"><span className="stakeholder-card__icon"><Icon size={20} /></span><span className="eyebrow">{kicker}</span><span className="stakeholder-card__index">0{index + 1}</span></div>
              <h3>{title}</h3>
              <div className="stakeholder-card__benefits">
                {benefits.map(([heading, description]) => (
                  <div className="mini-benefit" key={heading}>
                    <span className="mini-benefit__check"><Check size={14} /></span>
                    <div><h4>{heading}</h4><p>{description}</p></div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="source-note">Les activités et disponibilités destinées aux familles et aux particuliers sont à confirmer avec DUNES.</p>
      </div>
    </section>
  );
}

function useVisibleMedia() {
  const containerRef = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.1 });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);
  return { containerRef, visible };
}

function EventVideo({ image, video, title }: { image: string; video: string; title: string }) {
  const { containerRef, visible } = useVisibleMedia();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        videoRef.current?.pause();
        setPaused(true);
      }
    };
    motionPreference.addEventListener("change", handleChange);
    return () => motionPreference.removeEventListener("change", handleChange);
  }, []);

  return (
    <span className="event-card__visual" ref={containerRef}>
      {visible && !failed ? (
        <video
          ref={videoRef}
          src={video}
          poster={image}
          autoPlay={!paused}
          muted
          playsInline
          loop
          controls
          preload="metadata"
          aria-label={`Vidéo : ${title}`}
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
          onError={(event) => {
            console.error("The DUNES event video could not be loaded.", video, event.currentTarget.error);
            setFailed(true);
          }}
        />
      ) : <img src={image} alt="" loading="lazy" />}
    </span>
  );
}

function ServiceVideo({ image, video, enabled }: { image: string; video: string; enabled: boolean }) {
  const { containerRef, visible } = useVisibleMedia();
  const [failed, setFailed] = useState(false);
  return (
    <span className="flip-card__visual" ref={containerRef}>
      {enabled && visible && !failed ? (
        <video
          src={video}
          poster={image}
          autoPlay
          muted
          playsInline
          loop
          preload="metadata"
          aria-hidden="true"
          onError={(event) => {
            console.error("The DUNES service video could not be loaded.", video, event.currentTarget.error);
            setFailed(true);
          }}
        />
      ) : <img src={image} alt="" loading="lazy" />}
    </span>
  );
}

function EventSection() {
  return (
    <section className="section section--dark" id="evenements">
      <div className="container">
        <SectionHeading
          eyebrow="DUNES AFTERWORK · VENDREDI 6 NOVEMBRE 2026"
          title="Le programme de votre soirée."
          text="DUNES · Saint-Pierre-des-Corps. « Se rencontrer. Découvrir. Créer des liens. » Retour sur le programme publié pour cette date."
          light
        />
        <div className="event-grid">
          {eventCards.map((item, index) => (
            <article className="event-card" key={item.title}>
              <div className="event-card__image">
                <EventVideo image={item.image} video={item.video} title={item.title} />
                <span className="event-card__number">0{index + 1}</span>
              </div>
              <div className="event-card__body"><h3>{item.title}</h3><p>{item.text}</p><a href="#rejoindre">En savoir plus <ArrowRight size={14} /></a></div>
            </article>
          ))}
        </div>
        <div className="event-memory">
          <div>
            <p className="eyebrow">CEUX QUI FONT LA SOIRÉE · PARTENAIRES · TALENTS · RENCONTRES</p>
            <h3>La soirée continue chez Brasserie Hoppoe dès 21 h</h3>
            <p>Notre partenaire principal : Brasserie Hoppoe, 23 rue de Saint-Gobain, Saint-Pierre-des-Corps. En partenariat avec Coppélia Événement. Partenaire impression : Tereygeol.</p>
            <details className="event-memory__details">
              <summary>Programme détaillé, partenaires & talents <ChevronDown size={14} /></summary>
              <div className="event-memory__program">
                <p><strong>18 h 30–19 h 45 · ACCUEIL & RENCONTRES</strong> Accueil des invités et échanges entre entrepreneurs, autour d’un verre, dans une ambiance musicale signée Stazia.</p>
                <p><strong>19 h 45–20 h · PRISE DE PAROLE & PARTENAIRES</strong> Sosthène, maître de cérémonie, présente les organisateurs, sponsors et partenaires.</p>
                <p><strong>20 h–20 h 30 · DÉFILÉ DE MODE</strong> Découvrez les créations et les talents du défilé.</p>
                <p><strong>20 h 30–20 h 45 · MOT DE CLÔTURE & REMERCIEMENTS</strong> Sosthène clôture l’événement et remercie les partenaires, tout particulièrement Brasserie Hoppoe.</p>
                <p><strong>Dès 21 h · LA SOIRÉE CONTINUE CHEZ HOPPOE</strong> 23 rue de Saint-Gobain, Saint-Pierre-des-Corps.</p>
                <p><strong>À L’HONNEUR CE SOIR</strong> Stazia, DJ de la soirée. Atelier By Lilie A — Aurélie, artiste peintre (@atelierbyliliea). EOX, maître de cérémonie, mannequin, consultant et formateur en intelligence artificielle.</p>
                <p><strong>ORGANISATION & TALENTS DU DÉFILÉ</strong> DUNES — Darnell Williams · Coppélia Événement — Carole · CFAM (Centre de Formation des Arts de la Mode), direction Mme Frédérique Payat · Boutique Laurence Baudouin, décoration et prêt-à-porter féminin à Joué-lès-Tours · Tiphaine — ARMINDA PARIS · Aurore — AURUM · stylistes : Aurélie, Pauline et Eva.</p>
              </div>
            </details>
          </div>
          <a href="#rejoindre" className="event-memory__link">Imaginer un prochain rendez-vous <ArrowUpRight size={16} /></a>
        </div>
        <p className="source-note source-note--dark">Visuels d’illustration Pexels, soumis à leur licence. Ils ne représentent pas nécessairement les installations ou événements DUNES.</p>
      </div>
    </section>
  );
}

function ServicesSection() {
  const [flipped, setFlipped] = useState<string | null>(null);
  const [videosPaused, setVideosPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setVideosPaused(true);
    };
    motionPreference.addEventListener("change", handleChange);
    return () => motionPreference.removeEventListener("change", handleChange);
  }, []);
  return (
    <section className="section section--ivory" id="services">
      <div className="container">
        <SectionHeading
          eyebrow="DÉCOUVREZ AUSSI"
          title="Les autres offres DUNES."
          text="Survolez ou sélectionnez une carte pour en savoir plus. Les détails et conditions qui ne figurent pas dans les documents sont à confirmer auprès de l’équipe."
        />
        <button className="service-grid__motion" type="button" onClick={() => setVideosPaused((paused) => !paused)}>
          {videosPaused ? "Lire les aperçus vidéo" : "Mettre en pause les aperçus vidéo"}
        </button>
        <div className="service-grid">
          {serviceOptions.map(({ title, icon: Icon, image, video, intro, detail, tag }) => {
            const isFlipped = flipped === title;
            return (
              <article className={`flip-card ${isFlipped ? "flip-card--flipped" : ""}`} key={title} onMouseLeave={() => setFlipped(null)}>
                <div className="flip-card__inner">
                  <div className="flip-card__face flip-card__front">
                    <ServiceVideo image={image} video={video} enabled={!videosPaused && !isFlipped} />
                    <div className="flip-card__shade" />
                    <span className="service-tag">{tag}</span>
                    <div className="flip-card__front-copy"><span className="service-icon"><Icon size={19} /></span><h3>{title}</h3><p>{intro}</p></div>
                    <button className="flip-card__flip" type="button" aria-label={`Découvrir ${title}`} aria-expanded={isFlipped} onClick={() => setFlipped(isFlipped ? null : title)}><ArrowUpRight size={17} /></button>
                  </div>
                  <div className="flip-card__face flip-card__back">
                    <span className="eyebrow">{tag} · DUNES</span>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                    <a className="button button--gold" href="#rejoindre" onClick={() => setFlipped(null)}>Parlons de votre projet <ArrowRight size={15} /></a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="extra-services">
          <span className="eyebrow">Également à découvrir</span>
          <p><strong>Salle de sport privative</strong> · <strong>Location de salle</strong> · <strong>Entraînement de basketball</strong> · <strong>Formations RYZE Institute</strong>. Les formations sont proposées séparément de l’abonnement.</p>
        </div>
      </div>
    </section>
  );
}

function MembershipSection() {
  return (
    <section className="section section--dark" id="offres">
      <div className="container">
        <SectionHeading eyebrow="01 / L’OFFRE ENTREPRISE" title="Investissez dans l’énergie collective." text="La brochure présente une offre entreprise du 1er janvier au 30 juin 2027." light />
        <div className="offer-price"><span className="offer-price__amount">400 €</span><span className="offer-price__terms">HT / MOIS <i /> ENGAGEMENT 6 MOIS</span></div>
        <div className="offer-grid">
          <article className="offer-card">
            <span className="offer-card__number">01</span>
            <h3>L’offre entreprise</h3>
            <p>Jusqu’à cinq salariés bénéficiaires au sein de votre entreprise.</p>
            <p>Deux cours par semaine pour chaque collaborateur, dans les cours DUNES Fitness.</p>
            <p>Trois rendez-vous supplémentaires après la soirée de lancement.</p>
            <span className="offer-card__date">DU 1<sup>er</sup> JANVIER AU 30 JUIN 2027</span>
          </article>
          <article className="offer-card">
            <span className="offer-card__number">02</span>
            <h3>Bouger & se rencontrer</h3>
            <h4>DUNES FITNESS</h4>
            <p>Deux séances par semaine et par personne pour bouger, se retrouver et partager une activité.</p>
            <p className="offer-card__slots"><strong>VOS CRÉNEAUX AU CHOIX</strong><br />10 h 45–11 h 30 · 12 h 30–13 h 30 · 18 h–19 h<br /><small>Créneaux proposés chaque jour.</small></p>
            <h4>DUNES AFTERWORK</h4>
            <p>Trois soirées entre janvier et juin pour rencontrer des entrepreneurs, échanger et développer votre réseau.</p>
            <span className="partner-mark partner-mark--pink">EN PARTENARIAT AVEC COPPÉLIA ÉVÉNEMENT</span>
          </article>
          <article className="offer-card">
            <span className="offer-card__number">03</span>
            <h3>Développer les compétences</h3>
            <span className="partner-mark partner-mark--gold">RYZE INSTITUTE</span>
            <p>Faites grandir votre équipe avec des formations autour de :</p>
            <ul className="training-list">{trainingTopics.map(([title]) => <li key={title}>{title}</li>)}</ul>
            <p className="offer-card__separate">Formations proposées séparément de l’abonnement.</p>
          </article>
        </div>
        <div className="offer-cta"><p>Votre équipe a un projet&nbsp;? Parlons de votre adhésion et de vos besoins de formation.</p><a className="button button--gold" href="#rejoindre">ÉCHANGER AVEC DARNELL WILLIAMS <ArrowRight size={16} /></a></div>
      </div>
    </section>
  );
}

function TrainingSection() {
  return (
    <section className="section section--sand" id="formations">
      <div className="container">
        <SectionHeading eyebrow="RYZE INSTITUTE · LES THÈMES DE FORMATION" title="Faites grandir votre équipe." text="Les formations sont proposées séparément de l’abonnement." />
        <div className="training-grid">
          {trainingTopics.map(([title, description], index) => (
            <article className="training-card" key={title}><span className="training-card__number">0{index + 1}</span><h3>{title}</h3><p>{description}</p></article>
          ))}
        </div>
        <div className="training-ribbon"><span className="training-ribbon__icon"><Mic2 size={20} /></span><div><p className="eyebrow">VOTRE ÉQUIPE A UN PROJET ?</p><h3>Parlons de vos besoins de formation avec RYZE Institute.</h3></div><a href="#rejoindre" aria-label="Demander des informations sur les formations"><ArrowUpRight size={19} /></a></div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="section section--ivory" id="questions">
      <div className="container faq-layout">
        <SectionHeading eyebrow="On vous répond" title="Questions fréquentes." text="Une question plus précise ? Dites-nous ce que vous cherchez." />
        <div className="faq-list">
          {faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<ChevronDown size={17} /></summary><p>{answer}</p></details>)}
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [service, setService] = useState("");
  const [inquiry, setInquiry] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [formError, setFormError] = useState("");
  const inquiryOptions = useMemo(() => serviceInquiryOptions[service] ?? [], [service]);
  const configured = Boolean(
    import.meta.env.VITE_EMAILJS_SERVICE_ID &&
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID &&
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  );

  const selectService = (value: string) => {
    setService(value);
    setInquiry("");
    setFormError("");
    setMenuOpen(false);
    if (formRef.current) {
      const field = formRef.current.elements.namedItem("service");
      if (field instanceof HTMLInputElement) field.value = value;
    }
  };

  async function sendEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;
    if (form.elements.namedItem("website") instanceof HTMLInputElement && (form.elements.namedItem("website") as HTMLInputElement).value) return;
    if (!service || !inquiry) {
      setFormError("Choisissez un service et le sujet de votre demande.");
      return;
    }
    if (!configured) {
      console.error("EmailJS configuration missing. Configure the service ID, template ID, and public key.");
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID!,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID!,
        form,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY! }
      );
      setStatus("success");
      setFormError("");
      form.reset();
      setService("");
      setInquiry("");
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
    }
  }

  return (
    <section className="section section--sand contact-section" id="rejoindre">
      <div className="container contact-layout">
        <div className="contact-intro">
          <p className="eyebrow">REJOIGNEZ DUNES</p>
          <h2>Votre prochaine rencontre peut tout changer.</h2>
          <p>Retrouvez Darnell Williams pour découvrir l’offre entreprise et préparer votre inscription. Échangeons aussi sur vos besoins de formation avec RYZE Institute.</p>
          <a className="contact-detail" href="mailto:dunes.become@gmail.com"><Mail size={18} /><span><small>Écrivez-nous</small>dunes.become@gmail.com</span><ArrowUpRight size={16} /></a>
          <div className="contact-detail"><MapPin size={18} /><span><small>Retrouvez-nous</small>2 rue de Saint-Gobain<br />37700 Saint-Pierre-des-Corps</span></div>
          <p className="contact-fineprint">Téléphone et horaires d’accueil : informations à confirmer auprès de DUNES.</p>
        </div>
        <form className="contact-form" ref={formRef} onSubmit={sendEmail}>
          <div className="contact-form__heading"><span className="eyebrow">Votre demande</span><span className="form-required">* Champs obligatoires</span></div>
          <div className="form-row">
            <label>Nom complet *<input autoComplete="name" name="name" required maxLength={120} placeholder="Votre nom et prénom" /></label>
            <label>Adresse e-mail *<input autoComplete="email" name="email" type="email" required maxLength={254} pattern="[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$" title="Veuillez entrer une adresse e-mail valide." placeholder="vous@entreprise.fr" /></label>
          </div>
          <div className="form-row">
            <label>Entreprise<input autoComplete="organization" name="company" maxLength={160} placeholder="Nom de votre entreprise (facultatif)" /></label>
            <label>Téléphone<input autoComplete="tel" name="phone" type="tel" maxLength={40} placeholder="Votre numéro (facultatif)" /></label>
          </div>
          <input type="hidden" name="service" value={service} />
          <div className="form-row form-row--selection">
            <div className="service-picker">
              <span className="field-label">Votre demande concerne *</span>
              <details className="service-menu" open={menuOpen} onToggle={(event) => setMenuOpen(event.currentTarget.open)}>
                <summary aria-label="Choisir un service DUNES">{service || "Choisissez un service"}<ChevronDown size={16} /></summary>
                <div className="service-menu__options">
                  {Object.keys(serviceInquiryOptions).map((option) => (
                    <button type="button" key={option} className={service === option ? "is-selected" : ""} onClick={() => selectService(option)}>{option}<ArrowRight size={14} /></button>
                  ))}
                </div>
              </details>
              {!service && <span className="field-hint">Sélectionnez un service pour préciser votre question.</span>}
            </div>
            <label>Catégorie de la demande *
              <select name="inquiry" required value={inquiry} disabled={!service} onChange={(event) => setInquiry(event.target.value)}>
                <option value="">{service ? "Choisissez un sujet" : "Sélectionnez d’abord un service"}</option>
                {inquiryOptions.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </label>
          </div>
          <label>Votre message *<textarea name="message" rows={5} required minLength={10} maxLength={4000} placeholder={service ? `Dites-nous en plus sur votre demande ${service.toLocaleLowerCase("fr-FR")}…` : "Décrivez votre projet ou votre question…"} /></label>
          <label className="consent"><input type="checkbox" name="consent" required /><span>J’accepte que les informations saisies soient utilisées pour répondre à ma demande. *</span></label>
          <label className="honeypot" aria-hidden="true">Ne pas remplir<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
          <button className="button button--gold contact-submit" type="submit" disabled={status === "loading"}>{status === "loading" ? "Envoi en cours…" : "Envoyer ma demande"} <ArrowRight size={16} /></button>
          {formError && <p className="form-feedback form-feedback--error" role="alert">{formError}</p>}
          {status === "success" && <p className="form-feedback form-feedback--success" role="status">Merci, votre message a bien été envoyé. Nous vous répondrons dès que possible.</p>}
          {status === "error" && <p className="form-feedback form-feedback--error" role="alert">{configured ? "Une erreur est survenue. Veuillez réessayer ou nous contacter par e-mail." : "Le formulaire d’envoi n’est pas encore configuré. Vous pouvez nous écrire à dunes.become@gmail.com."}</p>}
          <p className="privacy-note">Les données sont destinées au traitement de votre demande via EmailJS. L’adresse de destination et la durée de conservation doivent être confirmées dans la configuration du service avant publication.</p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__main">
          <div><Brand footer /><p>Un lieu. Des rencontres.<br />De nouvelles possibilités.</p></div>
          <div className="site-footer__links"><span className="eyebrow">Explorer</span><a href="#proposition">La proposition</a><a href="#services">Les services</a><a href="#evenements">Événements</a><a href="#offres">Offre entreprise</a></div>
          <div className="site-footer__links"><span className="eyebrow">Nous trouver</span><span>2 rue de Saint-Gobain</span><span>37700 Saint-Pierre-des-Corps</span><a href="mailto:dunes.become@gmail.com">dunes.become@gmail.com</a><span>Téléphone : à confirmer</span></div>
          <div className="site-footer__links"><span className="eyebrow">Partenaires & talents cités</span><span>Coppélia Événement · RYZE Institute</span><span>Brasserie Hoppoe · Tereygeol</span><span>Darnell Williams · Stazia · Sosthène</span><span>Atelier By Lilie A · EOX</span></div>
        </div>
        <div className="site-footer__event"><Music2 size={17} /><span>Souvenir DUNES AFTERWORK — 6 novembre 2026 · partenaire impression : Tereygeol · organisation DUNES — Darnell Williams, Coppélia Événement & CFAM (Centre de Formation des Arts de la Mode), direction Mme Frédérique Payat ; Boutique Laurence Baudouin · Tiphaine / ARMINDA PARIS · Aurore / AURUM · stylistes : Aurélie, Pauline et Eva.</span></div>
        <details className="legal-details" id="mentions-legales">
          <summary>Mentions légales & confidentialité <ChevronDown size={14} /></summary>
          <div><p>Éditeur du site : DUNES, 2 rue de Saint-Gobain, 37700 Saint-Pierre-des-Corps. Responsable de publication, statut juridique, téléphone et informations d’immatriculation : à confirmer avant mise en ligne publique.</p><p>Hébergement statique prévu : GitHub Pages. Le formulaire transmet les champs au service EmailJS configuré par l’éditeur ; destination, politique de conservation et coordonnées pour l’exercice des droits doivent être renseignées et validées avant ouverture au public. Contact : <a href="mailto:dunes.become@gmail.com">dunes.become@gmail.com</a>.</p></div>
        </details>
        <div className="site-footer__bottom"><span>© {new Date().getFullYear()} DUNES · Tous droits réservés</span><span>Fitness · Afterworks · Formations</span><a href="#accueil">Retour en haut <ArrowUpRight size={14} /></a></div>
      </div>
    </footer>
  );
}

function App() {
  const [activeSection, setActiveSection] = useState("accueil");
  useEffect(() => {
    const sections = ["accueil", "proposition", "services", "evenements", "formations", "offres", "rejoindre"]
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-25% 0px -65% 0px", threshold: [0, 0.1, 0.3, 0.6] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#proposition">Aller au contenu</a>
      <Header activeSection={activeSection} />
      <main>
        <Hero />
        <ValueSection />
        <EventSection />
        <ServicesSection />
        <TrainingSection />
        <MembershipSection />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
      <nav className="mobile-dock" aria-label="Navigation rapide">
        <a className={activeSection === "accueil" ? "is-active" : ""} href="#accueil">Accueil</a>
        <a className={activeSection === "services" ? "is-active" : ""} href="#services">Services</a>
        <a className="mobile-dock__cta" href="#rejoindre">Nous écrire</a>
      </nav>
    </>
  );
}

export default App;
