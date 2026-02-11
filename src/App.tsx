import NavBar from './components/NavBar';
import Background3D from './components/Background3D';
import ThemeSwitcher from './components/ThemeSwitcher';
import AnimatedSection from './components/AnimatedSection';
import HomeSection from './components/sections/HomeSection';
import DocsSection from './components/sections/DocsSection';
import BlogSection from './components/sections/BlogSection';
import FAQSection from './components/sections/FAQSection';
import ContactSection from './components/sections/ContactSection';
import './index.css';

function App() {
  return (
    <>
      <Background3D />
      <ThemeSwitcher />
      <NavBar />
      <main>
        <AnimatedSection id="home">
          <HomeSection />
        </AnimatedSection>

        <AnimatedSection id="docs">
          <DocsSection />
        </AnimatedSection>

        <AnimatedSection id="blog">
          <BlogSection />
        </AnimatedSection>

        <AnimatedSection id="faq">
          <FAQSection />
        </AnimatedSection>

        <AnimatedSection id="contact">
          <ContactSection />
        </AnimatedSection>
      </main>
    </>
  );
}

export default App;
