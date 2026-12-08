import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AmbientParticles } from './components/AmbientParticles';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';
import { WelcomeScreen } from './components/WelcomeScreen';
import {
  certificationsData,
  contactLinks,
  navItems,
  profileData,
  projectsData,
  resumeData,
} from './data/portfolio';
import { resolveAssetUrl } from './utils/assets';

type ThemeMode = 'light' | 'dark';

const THEME_STORAGE_KEY = 'suryajalu-theme';

// Gambar yang di-preload selama Welcome (dipakai Lanyard di hero)
const PRELOAD_IMAGES = [
  resolveAssetUrl(profileData.lanyardImageUrl),
  resolveAssetUrl('/images/slogo.png'),
];

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  // Isi web baru di-mount saat Welcome mulai menghilang,
  // jadi semua animasi load (nama, lanyard, partikel) mulai dari titik itu.
  const [contentReady, setContentReady] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures in restricted browser modes.
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="relative min-h-dvh bg-[var(--bg)] text-[var(--ink)]">
      <WelcomeScreen
        preloadImages={PRELOAD_IMAGES}
        onLeave={() => setContentReady(true)}
      />

      {contentReady && (
        <>
          <AmbientParticles />

          <a href="#main-content" className="skip-link">
            Langsung ke konten utama
          </a>

          <div className="relative z-10">
            <Navbar
              brandName={profileData.brandName ?? profileData.name}
              items={navItems}
              theme={theme}
              onToggleTheme={toggleTheme}
            />

            <main id="main-content">
              <HeroSection profile={profileData} />
              <AboutSection profile={profileData} />
              <ResumeSection resume={resumeData} />
              <ProjectsSection projects={projectsData} />
              <SkillsSection />
              <CertificationsSection certifications={certificationsData} />
            </main>

            <ContactSection profile={profileData} links={contactLinks} />
          </div>
        </>
      )}
    </div>
  );
}

export default App;