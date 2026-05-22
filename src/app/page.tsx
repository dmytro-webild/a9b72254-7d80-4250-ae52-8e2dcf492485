"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Award, Sparkles, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="small"
        sizing="mediumLargeSizeMediumTitles"
        background="circleGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "/",
        },
        {
          name: "Portfolio",
          id: "/portfolio",
        },
        {
          name: "Contact",
          id: "/contact",
        },
      ]}
      brandName="WEBILD"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Unforgettable Digital Craft"
      description="We sculpt premium digital experiences for forward-thinking brands."
      buttons={[
        {
          text: "Start Project",
          href: "/contact",
        },
      ]}
      carouselItems={[
        {
          id: "1",
          imageSrc: "http://img.b2bpic.net/free-photo/crystal-balls-with-purple-background_23-2150439131.jpg",
          imageAlt: "dark agency editorial background",
        },
        {
          id: "2",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-new-year-party-golden-lights_23-2148339532.jpg",
          imageAlt: "abstract gold lighting agency",
        },
        {
          id: "3",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-working-with-laptop-coffee-shop_53876-15993.jpg",
          imageAlt: "agency workspace editorial",
        },
        {
          id: "4",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-graphic-design-office_23-2151345417.jpg",
          imageAlt: "gold marble luxury texture",
        },
        {
          id: "5",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-glasses-camera-arrangement_23-2149558789.jpg",
          imageAlt: "sophisticated agency branding",
        },
        {
          id: "6",
          imageSrc: "http://img.b2bpic.net/free-photo/young-pregnant-woman-work_23-2149292795.jpg",
          imageAlt: "gold foil typography black",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Crafting Perfection"
      description="Our agency bridges the gap between vision and reality, delivering bespoke digital solutions that resonate in the luxury market."
      metrics={[
        {
          value: "$10M+",
          title: "Brand Value Created",
        },
        {
          value: "150+",
          title: "Projects Delivered",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/portrait-handsome-smiling-stylish-businessman-dark-background_613910-15034.jpg?_wi=1"
      imageAlt="professional portrait luxury studio"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureBorderGlow
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: Sparkles,
          title: "Brand Identity",
          description: "Defining your legacy.",
        },
        {
          icon: Award,
          title: "Digital Strategy",
          description: "Precision-focused growth.",
        },
        {
          icon: Zap,
          title: "Editorial Web",
          description: "Unforgettable user experiences.",
        },
      ]}
      title="Bespoke Services"
      description="Exclusively crafted for luxury brands."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      title="Common Inquiries"
      description="Everything you need to know about our luxury design process."
      faqsAnimation="slide-up"
      faqs={[
        {
          id: "f1",
          title: "How do we start?",
          content: "Reach out via our form to schedule an initial discovery call.",
        },
        {
          id: "f2",
          title: "What is the timeline?",
          content: "Our projects typically span 8 to 12 weeks depending on scope.",
        },
        {
          id: "f3",
          title: "Do you work globally?",
          content: "Yes, we serve high-end brands worldwide.",
        },
        {
          id: "f4",
          title: "Are designs custom?",
          content: "Everything is bespoke and built from scratch for you.",
        },
        {
          id: "f5",
          title: "Support included?",
          content: "We offer premium ongoing maintenance and support packages.",
        },
      ]}
    />
  </div>

  <div id="testimonial" data-section="testimonial">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      title="Client Perspectives"
      description="What industry leaders say about our digital craftsmanship."
      testimonials={[
        {
          id: "t1",
          title: "Exceptional",
          quote: "The team transformed our vision into an iconic digital presence.",
          name: "Sarah J.",
          role: "Creative Director",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-serrated-leaf-with-dark-red-purple-hues_84443-94353.jpg",
          imageAlt: "luxury dark background gold accents",
        },
        {
          id: "t2",
          title: "Reliable",
          quote: "Professionalism at its finest, with unparalleled attention to detail.",
          name: "Marcus L.",
          role: "CEO",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-smiling-stylish-businessman-dark-background_613910-15034.jpg?_wi=2",
          imageAlt: "luxury dark background gold accents",
        },
        {
          id: "t3",
          title: "Stunning",
          quote: "A masterclass in modern, luxury web design and strategy.",
          name: "Elena R.",
          role: "Founder",
          imageSrc: "http://img.b2bpic.net/free-psd/luxury-men-s-fashion-landing-page_23-2150827174.jpg?_wi=1",
          imageAlt: "luxury dark background gold accents",
        },
        {
          id: "t4",
          title: "Efficient",
          quote: "Seamless collaboration from start to finish.",
          name: "David K.",
          role: "Brand Manager",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-desk-dark-concept-with-copy-space_23-2148459511.jpg?_wi=1",
          imageAlt: "luxury dark background gold accents",
        },
        {
          id: "t5",
          title: "Visionary",
          quote: "The results significantly exceeded our market growth targets.",
          name: "Chloe B.",
          role: "CMO",
          imageSrc: "http://img.b2bpic.net/free-photo/view-robotic-vacuum-cleaner-flat-surface_23-2151736744.jpg?_wi=1",
          imageAlt: "luxury dark background gold accents",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="WEBILD"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Contact Us",
        href: "/contact",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
