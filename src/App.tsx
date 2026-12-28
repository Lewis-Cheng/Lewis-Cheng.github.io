import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { AboutSection } from "@/components/AboutSection";
import { BenchmarksSection } from "@/components/BenchmarksSection";
import { ContactSection } from "@/components/ContactSection";
import { DiagramLightbox, type LightboxImage } from "@/components/DiagramLightbox";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HeroSection } from "@/components/HeroSection";
import { MascotGuide } from "@/components/MascotGuide";
import { Navbar, type ThemeMode } from "@/components/Navbar";
import { ProjectDialog } from "@/components/ProjectDialog";
import { ProjectsSection } from "@/components/ProjectsSection";
import { StackSection } from "@/components/StackSection";
import { PORTFOLIO_DATA, type FlagshipProject } from "@/data/portfolioData";

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [activeProject, setActiveProject] = useState<FlagshipProject | null>(null);
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      setShowTop(window.scrollY > 520);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress.toFixed(4)})` }}
        aria-hidden="true"
      />

      <div data-sd-shell="">
        <Navbar
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        />

        <main id="main-content" tabIndex={-1}>
          <HeroSection />
          <ProjectsSection
            onOpenProject={setActiveProject}
            onZoomDiagram={(src, alt, caption) => setLightboxImage({ src, alt, caption })}
          />
          <AboutSection />
          <BenchmarksSection />
          <StackSection />
          <ExperienceSection />
          <ContactSection />
        </main>

        <footer className="footer">
          <div className="container">
            <div className="footer-grid">
              <div className="footer-col">
                <h4 className="footer-col-title">Selected Work</h4>
                <ul>
                  <li>
                    <a href="#projects">CityU 3D/4D Motion &amp; Watermarking</a>
                  </li>
                  <li>
                    <a href="https://github.com/Lewis-Cheng/kaggle_UMUD" target="_blank" rel="noopener noreferrer">
                      Kaggle UMUD Ultrasound
                    </a>
                  </li>
                  <li>
                    <a href="https://github.com/Lewis-Cheng/meme-caption-ai" target="_blank" rel="noopener noreferrer">
                      Meme Caption AI (Qwen2-VL)
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/Lewis-Cheng/imbalanced-tabular-classification-pytorch"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Rare-Event Tabular ML
                    </a>
                  </li>
                  <li>
                    <a href="https://github.com/Lewis-Cheng/finbert-lora-rag-sentiment" target="_blank" rel="noopener noreferrer">
                      FinBERT LoRA &amp; RAG
                    </a>
                  </li>
                </ul>
              </div>
              <div className="footer-col">
                <h4 className="footer-col-title">Navigate</h4>
                <ul>
                  <li>
                    <a href="#projects">Work</a>
                  </li>
                  <li>
                    <a href="#about-profile">About &amp; Certs</a>
                  </li>
                  <li>
                    <a href="#benchmarks">Benchmarks</a>
                  </li>
                  <li>
                    <a href="#experience">Experience</a>
                  </li>
                </ul>
              </div>
              <div className="footer-col">
                <h4 className="footer-col-title">Credentials</h4>
                <ul>
                  <li>
                    <a href="cv.html">Printable CV / PDF ↗</a>
                  </li>
                  <li>
                    <a href="#about-profile">IBM AI Certifications (5)</a>
                  </li>
                  <li>
                    <a href="#experience">BSc Data Science · CityU</a>
                  </li>
                </ul>
              </div>
              <div className="footer-col">
                <h4 className="footer-col-title">Links</h4>
                <ul>
                  <li>
                    <a href={PORTFOLIO_DATA.profile.github} target="_blank" rel="noopener noreferrer">
                      GitHub ↗
                    </a>
                  </li>
                  <li>
                    <a href={PORTFOLIO_DATA.profile.linkedin} target="_blank" rel="noopener noreferrer">
                      LinkedIn ↗
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${PORTFOLIO_DATA.profile.email}`}>{PORTFOLIO_DATA.profile.email}</a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="footer-bottom">
              <span>&copy; {new Date().getFullYear()} Lewis Cheng (Cheng Cho Yu) · Built with React &amp; Sodium UI</span>
              <a className="editorial-link" href="#top">
                Back to top ↑
              </a>
            </div>
          </div>
        </footer>
      </div>

      <MascotGuide modalOpen={Boolean(activeProject || lightboxImage)} />

      <Button
        className={`floating-top-btn${showTop ? " is-visible" : ""}`}
        variant="outline"
        size="icon"
        aria-label="Scroll back to top"
        tabIndex={showTop ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </Button>

      <ProjectDialog
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onZoomDiagram={(src, alt, caption) => setLightboxImage({ src, alt, caption })}
      />

      <DiagramLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </>
  );
}
