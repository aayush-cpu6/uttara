'use client';
import Navigation from './Navigation';
import Preloader from './Preloader';
import Marquee from './Marquee';
import ArchiveSection from './ArchiveSection';
import IntroSection from './IntroSection';
import FilmsSection from './FilmsSection';
import SelectedWork from './SelectedWork';
import StatementSection from './StatementSection';
import ContactSection from './ContactSection';
import Footer from './Footer';
import PhotoLightbox from './PhotoLightbox';
import FilmLightbox from './FilmLightbox';
import Reveal from './Reveal';

export default function Site(){
  return <>
    <Preloader />
    <div className="noise" />
    <div className="site-shell">
      <Navigation />
      <main id="top">
        <ArchiveSection />
        <Marquee />
        <Reveal><IntroSection /></Reveal>
        <Reveal><FilmsSection /></Reveal>
        <Reveal><SelectedWork /></Reveal>
        <Reveal><StatementSection /></Reveal>
        <Reveal><ContactSection /></Reveal>
      </main>
      <Footer />
    </div>
    <PhotoLightbox />
    <FilmLightbox />
  </>;
}
