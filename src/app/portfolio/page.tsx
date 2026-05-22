"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TextAbout from '@/components/sections/about/TextAbout';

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

  <div id="portfolio-grid" data-section="portfolio-grid">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Luxury Fashion Site",
          price: "Featured",
          imageSrc: "http://img.b2bpic.net/free-psd/luxury-men-s-fashion-landing-page_23-2150827174.jpg?_wi=2",
        },
        {
          id: "p2",
          name: "Architectural Design",
          price: "Featured",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-desk-dark-concept-with-copy-space_23-2148459511.jpg?_wi=2",
        },
        {
          id: "p3",
          name: "Tech Luxury SaaS",
          price: "Featured",
          imageSrc: "http://img.b2bpic.net/free-photo/view-robotic-vacuum-cleaner-flat-surface_23-2151736744.jpg?_wi=2",
        },
        {
          id: "p4",
          name: "Ecommerce Retail",
          price: "Featured",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hand-holding-card_23-2149241415.jpg",
        },
        {
          id: "p5",
          name: "Lifestyle Brand",
          price: "Featured",
          imageSrc: "http://img.b2bpic.net/free-photo/research-literature-information-dictionary-background_1150-1617.jpg",
        },
        {
          id: "p6",
          name: "Gallery Exhibition",
          price: "Featured",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-city-building-shadows_23-2149283227.jpg",
        },
      ]}
      title="Our Work"
      description="Case studies of our latest collaborations."
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      title="Trusted by Leaders"
      description="Collaborating with the world's most innovative luxury brands."
      names={[
        "Luxe Interior",
        "FashionHaus",
        "Archia",
        "TechStyle",
        "Noir Studio",
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="We believe digital design should evoke emotion and command presence."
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
