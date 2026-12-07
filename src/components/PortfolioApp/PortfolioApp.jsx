"use client";

import { useEffect, useState } from "react";

import LoadingScreen from "@/components/layout/LoadingScreen/LoadingScreen";
import BackgroundGlow from "@/components/layout/BackgroundGlow/BackgroundGlow";
import CursorTrail from "@/components/ui/CursorTrail/CursorTrail";
import Navbar from "@/components/layout/Navbar/Navbar";
import Footer from "@/components/layout/Footer/Footer";

import HeroSection from "@/components/sections/HeroSection/HeroSection";
import JournalSection from "@/components/sections/JournalSection/JournalSection";
import CertificatesSection from "@/components/sections/CertificatesSection/CertificatesSection";
import GallerySection from "@/components/sections/GallerySection/GallerySection";
import SkillsSection from "@/components/sections/SkillsSection/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection/ProjectsSection";

import AboutPage from "@/components/pages/AboutPage/AboutPage";
import ResumePage from "@/components/pages/ResumePage/ResumePage";

import JournalModal from "@/components/modals/JournalModal/JournalModal";
import CertificateModal from "@/components/modals/CertificateModal/CertificateModal";
import GalleryLightbox from "@/components/modals/GalleryLightbox/GalleryLightbox";

import { PAGE_IDS, TOUR_SECTION_IDS } from "@/data/navigation";
import { DEFAULT_PROFILE_PHOTO } from "@/data/profile";

// Top-level client component: owns shared state and wires the pieces together.
export default function PortfolioApp() {
  const [isLoading, setIsLoading] = useState(true);
  const [activePage, setActivePage] = useState("tour");
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJournal, setSelectedJournal] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [galleryFilter, setGalleryFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const [aboutPhoto, setAboutPhoto] = useState(DEFAULT_PROFILE_PHOTO);
  const [photoError, setPhotoError] = useState(false);

  // Scroll-spy for Tour Portfolio sections
  useEffect(() => {
    if (activePage !== "tour") return;
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      for (const id of TOUR_SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activePage]);

  // Sections (all but the hero, which has its own intro) slide in the first
  // time they scroll into view. Skipped when the visitor prefers less motion.
  useEffect(() => {
    if (activePage !== "tour") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sections = document.querySelectorAll("main > section:not(#hero)");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
    );
    sections.forEach((section) => {
      section.classList.add("reveal");
      observer.observe(section);
    });
    return () => observer.disconnect();
  }, [activePage]);

  const navigateToSection = (sectionId) => {
    setMobileMenuOpen(false);
    if (PAGE_IDS.includes(sectionId)) {
      setActivePage(sectionId);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setActivePage("tour");
    setActiveSection(sectionId);
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 50);
  };

  const handlePhotoUpload = (dataUrl) => {
    setAboutPhoto(dataUrl);
    setPhotoError(false);
  };

  return (
    <div className="min-h-screen bg-term-void text-term-glow font-mono relative">
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      <BackgroundGlow />
      <CursorTrail />

      <Navbar
        activePage={activePage}
        activeSection={activeSection}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        onNavigate={navigateToSection}
      />

      {activePage === "about" ? (
        <AboutPage
          photo={aboutPhoto}
          photoError={photoError}
          onPhotoError={() => setPhotoError(true)}
          onPhotoUpload={handlePhotoUpload}
          onBack={() => navigateToSection("hero")}
        />
      ) : activePage === "resume" ? (
        <ResumePage onBack={() => navigateToSection("hero")} />
      ) : (
        <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-20">
          <HeroSection onNavigate={navigateToSection} ready={!isLoading} />
          <JournalSection
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onReadEntry={setSelectedJournal}
          />
          <SkillsSection />
          <ProjectsSection />
          <CertificatesSection onSelectCertificate={setSelectedCertificate} />
          <GallerySection
            galleryFilter={galleryFilter}
            onFilterChange={setGalleryFilter}
            onOpenItem={setLightboxIndex}
          />
        </main>
      )}

      <Footer />

      {selectedJournal && (
        <JournalModal entry={selectedJournal} onClose={() => setSelectedJournal(null)} />
      )}

      {selectedCertificate && (
        <CertificateModal
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
        />
      )}

      {lightboxIndex !== null && (
        <GalleryLightbox
          index={lightboxIndex}
          onChangeIndex={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </div>
  );
}
