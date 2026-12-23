import {useEffect, useMemo, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {BackToTop, CursorSpotlight} from './components/BackToTop';
import {CertificateModal} from './components/CertificateModal';
import {CertificatesSection} from './components/CertificatesSection';
import {ContactSection} from './components/ContactSection';
import {ExperienceModal} from './components/ExperienceModal';
import {ExperienceSection} from './components/ExperienceSection';
import {FeaturedProjects} from './components/FeaturedProjects';
import {Footer} from './components/Footer';
import {GuestbookErrorBoundary} from './components/GuestbookErrorBoundary';
import {GuestbookSection} from './components/GuestbookSection';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {IntroCurtain} from './components/IntroCurtain';
import {MatchaViewportCorners} from './components/MatchaOrnaments';
import {ProjectExplorer} from './components/ProjectExplorer';
import {ProjectModal} from './components/ProjectModal';
import {SkillsSection} from './components/SkillsSection';
import {PROJECTS} from './data/projects';
import {useReveal} from './hooks/useReveal';
import {useScrollEffects} from './hooks/useScrollEffects';
import {useTheme} from './hooks/useTheme';
import {
  getLocalizedCertificates,
  getLocalizedExperiences,
  getLocalizedProject,
  UI_COPY,
} from './i18n/translations';
import {useLanguage} from './i18n/useLanguage';
import {
  type CategoryFilter,
  type SortOption,
  filterAndSortProjects,
  getFeaturedProjects,
} from './utils/projectFilters';
import {classifyClickSound, playClickSound} from './utils/sound';

const Analytics = () => null;
const SpeedInsights = () => null;

function shouldSkipIntro(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') {
    return true;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function App() {
  const skipIntro = useMemo(() => shouldSkipIntro(), []);
  const [revealLive, setRevealLive] = useState<boolean>(skipIntro);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('date');
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(
    null,
  );
  const [selectedExperienceId, setSelectedExperienceId] = useState<
    string | null
  >(null);
  const [selectedCertificateId, setSelectedCertificateId] = useState<
    string | null
  >(null);

  const {lang, toggleLanguage} = useLanguage();
  const {theme, toggleTheme} = useTheme();
  const {showBackToTop, scrollToTop} = useScrollEffects();
  const copy = UI_COPY[lang];

  useEffect(() => {
    const handleGlobalClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const kind = classifyClickSound(target);
      if (kind) {
        playClickSound(kind);
      }
    };

    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, []);

  useEffect(() => {
    if (skipIntro) {
      setRevealLive(true);
      return;
    }
    const timer = window.setTimeout(() => setRevealLive(true), 1150);
    return () => window.clearTimeout(timer);
  }, [skipIntro]);

  const localizedProjects = useMemo(
    () => PROJECTS.map((project) => getLocalizedProject(project, lang)),
    [lang],
  );

  const featuredProjects = useMemo(
    () => getFeaturedProjects(localizedProjects),
    [localizedProjects],
  );

  const filteredProjects = useMemo(
    () =>
      filterAndSortProjects(localizedProjects, {
        category: activeCategory,
        query: searchQuery,
        sortBy,
      }),
    [localizedProjects, activeCategory, searchQuery, sortBy],
  );

  const selectedProject = useMemo(
    () =>
      selectedProjectId !== null
        ? (localizedProjects.find((p) => p.id === selectedProjectId) ?? null)
        : null,
    [localizedProjects, selectedProjectId],
  );

  const selectedExperience = useMemo(
    () =>
      selectedExperienceId !== null
        ? (getLocalizedExperiences(lang).find(
            (item) => item.id === selectedExperienceId,
          ) ?? null)
        : null,
    [lang, selectedExperienceId],
  );

  const selectedCertificate = useMemo(
    () =>
      selectedCertificateId !== null
        ? (getLocalizedCertificates(lang).find(
            (item) => item.id === selectedCertificateId,
          ) ?? null)
        : null,
    [lang, selectedCertificateId],
  );

  useReveal(revealLive, filteredProjects);

  const handleResetFilters = () => {
    setActiveCategory('Semua');
    setSearchQuery('');
    setSortBy('date');
  };

  return (
    <>
      <IntroCurtain skip={skipIntro} />
      <CursorSpotlight />
      <MatchaViewportCorners />

      <Header
        lang={lang}
        onToggleLang={toggleLanguage}
        theme={theme}
        onToggleTheme={toggleTheme}
        instantHeader={skipIntro}
      />

      <main className="lang-fade-target">
        <Hero lang={lang} />
        <FeaturedProjects
          lang={lang}
          projects={featuredProjects}
          onSelectProject={(project) => setSelectedProjectId(project.id)}
        />
        <ProjectExplorer
          lang={lang}
          projects={filteredProjects}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          sortBy={sortBy}
          onCategoryChange={setActiveCategory}
          onSearchChange={setSearchQuery}
          onSortChange={setSortBy}
          onResetFilters={handleResetFilters}
          onSelectProject={(project) => setSelectedProjectId(project.id)}
        />
        <AboutSection lang={lang} />
        <ExperienceSection
          lang={lang}
          onSelectExperience={(experience) =>
            setSelectedExperienceId(experience.id)
          }
        />
        <CertificatesSection
          lang={lang}
          onSelectCertificate={(certificate) =>
            setSelectedCertificateId(certificate.id)
          }
        />
        <SkillsSection lang={lang} />
        <GuestbookErrorBoundary
          fallbackTitle={copy.guestbook.boundaryTitle}
          fallbackText={copy.guestbook.boundaryText}
          retryLabel={copy.guestbook.retry}
        >
          <GuestbookSection lang={lang} />
        </GuestbookErrorBoundary>
        <ContactSection lang={lang} />
      </main>

      <Footer lang={lang} />
      <BackToTop
        visible={showBackToTop}
        onClick={scrollToTop}
        ariaLabel={copy.backToTopAria}
      />
      <ProjectModal
        lang={lang}
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
      />
      <ExperienceModal
        lang={lang}
        experience={selectedExperience}
        onClose={() => setSelectedExperienceId(null)}
      />
      <CertificateModal
        lang={lang}
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificateId(null)}
      />
      <Analytics />
      <SpeedInsights />
    </>
  );
}
