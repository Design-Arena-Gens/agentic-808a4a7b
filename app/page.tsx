import Logo from "@/components/Logo";
import dynamic from "next/dynamic";

const DownloadButtons = dynamic(() => import("@/components/DownloadButtons"), {
  ssr: false
});

const palette = [
  {
    name: "Pulse Cyan",
    hex: "#1CC2FF",
    tone: "primary",
    copy: "Couleur principale symbolisant la dynamique des candidatures et la transparence."
  },
  {
    name: "Insight Navy",
    hex: "#0A1F33",
    tone: "deep",
    copy: "Base stratégique, utilisée pour les titres et les fonds contrastés."
  },
  {
    name: "Motivation Amber",
    hex: "#FF9F1C",
    tone: "accent",
    copy: "Accent énergétique pour les appels à l’action et les interactions clés."
  },
  {
    name: "Skyline Mist",
    hex: "#F3F7FB",
    tone: "muted",
    copy: "Fond clair aidant à structurer les blocs de contenu et mettre en avant le logo."
  }
];

const pillars = [
  {
    title: "Connexion intelligente",
    detail:
      "Les cercles reliés matérialisent le lien entre candidat, opportunité et agent IA PostuLink."
  },
  {
    title: "Clarté et confiance",
    detail:
      "Typographie en capitales arrondies pour inspirer stabilité, sérieux et simplicité d’usage."
  },
  {
    title: "Énergie personnalisée",
    detail:
      "Le dégradé vivant illustre la personnalisation continue des candidatures et documents générés."
  }
];

export default function Home() {
  return (
    <main className="app-shell">
      <header className="app-header">
        <div className="app-header-inner">
          <span className="hero-tagline">Identité PostuLink</span>
          <h1 className="hero-title">Logo et univers visuel pour des candidatures assistées</h1>
          <p className="hero-subtitle">
            PostuLink connecte les talents aux offres adaptées en automatisant l’analyse et la
            production de candidatures sur-mesure. Le logotype incarne cette passerelle intelligente
            entre profil et opportunité.
          </p>
          <span className="accent-badge">
            <span className="accent-dot" />
            Signature graphique exclusive
          </span>
        </div>
      </header>
      <section className="app-content">
        <section className="section logo-board">
          <div className="logo-display">
            <Logo variant="default" size={320} />
            <p>
              La version principale assemble le symbole en forme de passerelle fluide avec une
              typographie moderne rappelant la fiabilité de l’accompagnement PostuLink. Les nœuds
              reliés représentent les offres d’emploi, le candidat et l’agent d’assistance.
            </p>
          </div>
          <div className="logo-variant-grid">
            <div className="logo-variant">
              <Logo variant="default" size={220} />
            </div>
            <div className="logo-variant dark">
              <Logo variant="dark" size={220} />
            </div>
            <div className="logo-variant">
              <Logo variant="mono" size={220} />
            </div>
          </div>
        </section>

        <section className="section">
          <h2 className="section-heading">Principes créatifs</h2>
          <div className="brand-columns">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="brand-card">
                <h3>{pillar.title}</h3>
                <p>{pillar.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <h2 className="section-heading">Palette chromatique</h2>
          <div className="brand-columns">
            <div className="brand-card">
              <div className="swatch-grid">
                {palette.map((item) => (
                  <div
                    key={item.name}
                    className="swatch"
                    data-tone={item.tone === "accent" ? "accent" : undefined}
                    style={{ background: item.hex }}
                  >
                    {item.hex}
                  </div>
                ))}
              </div>
            </div>
            <div className="brand-card">
              {palette.map((item) => (
                <div key={item.name}>
                  <strong>{item.name}</strong>
                  <p style={{ marginTop: "0.35rem" }}>{item.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <h2 className="section-heading">Typographie</h2>
          <div className="brand-columns">
            <div className="brand-card typography-stack">
              <div>
                <strong>Space Grotesk</strong>
                <p>Utilisée pour les titres, les logotypes et les accents visuels.</p>
              </div>
              <h2 style={{ fontSize: "2.3rem" }}>PostuLink — connecter. analyser. propulser.</h2>
              <h3 style={{ fontWeight: 600 }}>Préparez chaque candidature avec l’IA PostuLink.</h3>
            </div>
            <div className="brand-card typography-stack">
              <div>
                <strong>IBM Plex Sans</strong>
                <p>Famille pour les textes courants, claire et accessible.</p>
              </div>
              <p>
                « L’agent PostuLink analyse la compatibilité du profil utilisateur et rédige des
                documents personnalisés pour maximiser les chances d’obtenir un entretien. »
              </p>
            </div>
          </div>
        </section>

        <DownloadButtons />

        <div className="grid-divider" />

        <footer className="footer">
          <span>
            <strong>PostuLink</strong> — Identité visuelle prête pour le lancement produit.
          </span>
          <span>Version 1.0 · Janvier 2024</span>
        </footer>
      </section>
    </main>
  );
}
