import {useEffect, useMemo, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {BackToTop, CursorSpotlight} from './components/BackToTop';
import {CertificateModal} from './components/CertificateModal';
import {CertificatesSection} from './components/CertificatesSection';
import {ContactSection} from './components/ContactSection';
import {CornerMascot} from './components/CornerMascot';
import {ExperienceModal} from './components/ExperienceModal';
import {ExperienceSection} from './components/ExperienceSection';
import {FeaturedProjects} from './components/FeaturedProjects';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {IntroCurtain} from './components/IntroCurtain';
import {MatchaViewportCorners} from './components/MatchaOrnaments';
import {ProjectExplorer} from './components/ProjectExplorer';
import {ProjectModal} from './components/ProjectModal';
import {SkillsSection} from './components/SkillsSection';
import type {CertificateItem} from './data/certificates';
import type {ExperienceItem} from './data/profile';
import {PROJECTS, type ProjectItem} from './data/projects';
import {useReveal} from './hooks/useReveal';
import {useScrollEffects} from './hooks/useScrollEffects';
import {useTheme} from './hooks/useTheme';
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
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [selectedExperience, setSelectedExperience] =
    useState<ExperienceItem | null>(null);
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificateItem | null>(null);

  const {theme, toggleTheme} = useTheme();
  const {showBackToTop, scrollToTop} = useScrollEffects();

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

  const featuredProjects = useMemo(() => getFeaturedProjects(PROJECTS), []);

  const filteredProjects = useMemo(
    () =>
      filterAndSortProjects(PROJECTS, {
        category: activeCategory,
        query: searchQuery,
        sortBy,
      }),
    [activeCategory, searchQuery, sortBy],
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
        theme={theme}
        onToggleTheme={toggleTheme}
        instantHeader={skipIntro}
      />

      <main>
        <Hero />
        <FeaturedProjects
          projects={featuredProjects}
          onSelectProject={setSelectedProject}
        />
        <ProjectExplorer
          projects={filteredProjects}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          sortBy={sortBy}
          onCategoryChange={setActiveCategory}
          onSearchChange={setSearchQuery}
          onSortChange={setSortBy}
          onResetFilters={handleResetFilters}
          onSelectProject={setSelectedProject}
        />
        <AboutSection />
        <ExperienceSection onSelectExperience={setSelectedExperience} />
        <CertificatesSection onSelectCertificate={setSelectedCertificate} />
        <SkillsSection />
        <ContactSection />
      </main>

      <Footer />
      <CornerMascot />
      <BackToTop visible={showBackToTop} onClick={scrollToTop} />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ExperienceModal
        experience={selectedExperience}
        onClose={() => setSelectedExperience(null)}
      />
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
      <Analytics />
      <SpeedInsights />
    </>
  );
}
