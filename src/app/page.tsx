"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import { Award, CheckCircle, Smile, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="mediumLarge"
        background="fluid"
        cardStyle="subtle-shadow"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Portfolio",
          id: "portfolio",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="TNT Landscaping"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{
        variant: "gradient-bars",
      }}
      title="Transforming Outdoor Spaces"
      description="TNT Landscaping LLC provides elite lawn care, hardscaping, and garden design services tailored to your property's unique beauty."
      tag="Expert Landscaping Services"
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-panorama-green-city-park-dawn_1127-3213.jpg",
          imageAlt: "Landscaping work",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-shot-white-wooden-garden-arch_181624-18297.jpg",
          imageAlt: "Landscape design",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-shot-stone-building-with-lovely-yard-blue-sky-punta-de-lobos-chile_181624-13685.jpg",
          imageAlt: "Stone house with lovely yard",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/plants-seen-from_1160-867.jpg",
          imageAlt: "Plants seen from above",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/white-umbrellas-seen-from-tree_1203-297.jpg",
          imageAlt: "Garden lifestyle outdoor view",
        },
      ]}
      mediaAnimation="slide-up"
      rating={5}
      ratingText="Rated 5 stars by happy customers"
      tagIcon={Sparkles}
      buttons={[
        {
          text: "Get Started",
          href: "#contact",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="Why Choose TNT Landscaping?"
      metrics={[
        {
          icon: CheckCircle,
          label: "Projects Completed",
          value: "500+",
        },
        {
          icon: Award,
          label: "Years Experience",
          value: "15",
        },
        {
          icon: Smile,
          label: "Happy Clients",
          value: "300+",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Lawn Care",
          description: "Professional mowing, trimming, and fertilization for healthy grass.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-cutting-grass-with-lawn-mover-back-yard-male-black-apron-guy-repairs_1157-41431.jpg",
          buttonIcon: "ArrowRight",
        },
        {
          title: "Landscape Lighting",
          description: "High-quality outdoor lighting design for ambiance and security.",
          imageSrc: "http://img.b2bpic.net/free-photo/tree-with-lamp-lighting_1339-7214.jpg",
          buttonIcon: "ArrowRight",
        },
        {
          title: "Hardscaping",
          description: "Durable patios, walkways, and retaining walls built to last.",
          imageSrc: "http://img.b2bpic.net/free-photo/stone-road_1417-1558.jpg",
          buttonIcon: "ArrowRight",
        },
        {
          title: "Planting & Design",
          description: "Seasonal flower beds, shrubbery, and sustainable landscape design.",
          imageSrc: "http://img.b2bpic.net/free-photo/gardening-concept-with-woman_23-2147999999.jpg",
          buttonIcon: "ArrowRight",
        },
        {
          title: "Tree Care",
          description: "Professional trimming and pruning to ensure tree health.",
          imageSrc: "http://img.b2bpic.net/free-photo/unrecognizable-male-gardener-pushing-modern-lawn-mower-while-walking-grass-view-handyman_7502-10570.jpg",
          buttonIcon: "ArrowRight",
        },
      ]}
      title="Our Expert Services"
      description="From daily maintenance to complex hardscaping, we provide professional care to make your yard the envy of the neighborhood."
    />
  </div>

  <div id="portfolio" data-section="portfolio">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Basic Maintenance",
          price: "From $49",
          imageSrc: "http://img.b2bpic.net/free-photo/composition-garden-tools_93675-131220.jpg",
        },
        {
          id: "p2",
          name: "Patio Installation",
          price: "Custom Quote",
          imageSrc: "http://img.b2bpic.net/free-photo/up-green-rock-era-colored_1232-3768.jpg",
        },
        {
          id: "p3",
          name: "Tree Planting",
          price: "From $150",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-cutting-plant-leaves_23-2148905279.jpg",
        },
        {
          id: "p4",
          name: "Irrigation Install",
          price: "From $300",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-works-garden_1157-24646.jpg",
        },
        {
          id: "p5",
          name: "Aeration & Seeding",
          price: "From $120",
          imageSrc: "http://img.b2bpic.net/free-photo/overhead-view-gardener-s-hand-wearing-glove_23-2147844297.jpg",
        },
        {
          id: "p6",
          name: "Mulching Service",
          price: "From $80",
          imageSrc: "http://img.b2bpic.net/free-photo/kids-learnign-about-environment_23-2149176599.jpg",
        },
      ]}
      title="Services Catalog"
      description="Professional residential landscaping solutions."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "basic",
          tag: "Essential",
          price: "$120",
          period: "/mo",
          description: "Basic lawn care for small properties.",
          button: {
            text: "Select Plan",
          },
          featuresTitle: "Includes",
          features: [
            "Mowing",
            "Trimming",
            "Blowing",
          ],
        },
        {
          id: "premium",
          tag: "Popular",
          price: "$250",
          period: "/mo",
          description: "Full-service maintenance for beautiful yards.",
          button: {
            text: "Select Plan",
          },
          featuresTitle: "Includes",
          features: [
            "Mowing",
            "Trimming",
            "Fertilizing",
            "Weeding",
          ],
        },
        {
          id: "elite",
          tag: "Ultimate",
          price: "$400",
          period: "/mo",
          description: "Complete care for large estate properties.",
          button: {
            text: "Select Plan",
          },
          featuresTitle: "Includes",
          features: [
            "Everything in Premium",
            "Pruning",
            "Edging",
            "Priority Scheduling",
          ],
        },
      ]}
      title="Maintenance Plans"
      description="Choose a recurring plan for hassle-free yard perfection."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          role: "Homeowner",
          company: "Local Customer",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/green-eyed-red-haired-girl-loves-nature-cute-model-posing-with-smile-holding-plant-her-hands_197531-12268.jpg",
        },
        {
          id: "2",
          name: "Mike R.",
          role: "Homeowner",
          company: "Local Customer",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-woman-cute-clothes-reaching-plants-greenhouse_197531-12328.jpg",
        },
        {
          id: "3",
          name: "Emily P.",
          role: "Homeowner",
          company: "Local Customer",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-senior-couple-with-water-hose_23-2148256621.jpg",
        },
        {
          id: "4",
          name: "David L.",
          role: "Homeowner",
          company: "Local Customer",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-goodlooking-bearded-gardener-with-garden-tools-smiling-standing-trees-shadow-crossing-hands-looking-camera-with-relaxed-face-expression_176420-55230.jpg",
        },
        {
          id: "5",
          name: "Jessica M.",
          role: "Homeowner",
          company: "Local Customer",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-enjoying-his-free-time-park_23-2148297541.jpg",
        },
      ]}
      title="Client Reviews"
      description="See why our customers love TNT Landscaping."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Do you offer free estimates?",
          content: "Yes, we provide free, no-obligation quotes for all our services.",
        },
        {
          id: "q2",
          title: "Are you fully insured?",
          content: "Yes, TNT Landscaping LLC is fully licensed and insured for your peace of mind.",
        },
        {
          id: "q3",
          title: "What areas do you serve?",
          content: "We serve the entire surrounding metro area. Contact us to check your specific address.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Have questions about our services? We have answers."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Contact Us"
      title="Ready for a beautiful yard?"
      description="Schedule your free consultation with the experts today."
      buttons={[
        {
          text: "Get Quote",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="TNT Landscaping LLC"
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "Lawn Care",
              href: "#",
            },
            {
              label: "Hardscaping",
              href: "#",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#",
            },
            {
              label: "Contact",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 TNT Landscaping LLC"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
