"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import AboutPhoneTimeline from '@/components/sections/about/AboutPhoneTimeline';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import FeatureCardTwo from '@/components/sections/feature/FeatureCardTwo';
import TestimonialCardThree from '@/components/sections/testimonial/TestimonialCardThree';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import ContactText from '@/components/sections/contact/ContactText';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import { Users, Search, Image, Network } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="entrance-slide"
      borderRadius="sharp"
      contentWidth="small"
      sizing="smallSizeLargeTitles"
      background="radialGradient"
      cardStyle="elevated"
      primaryButtonStyle="flat"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="LuxuryGirl"
          navItems={[
            {"name": "Models", "id": "models"},
            {"name": "Services", "id": "services"},
            {"name": "About", "id": "about"},
            {"name": "FAQ", "id": "faq"},
            {"name": "Contact", "id": "contact"}
          ]}
          button={{
            "text": "Apply Now",
            "href": "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroOverlay
          title="Discover Elite Talent"
          description="Welcome to LuxuryGirl, where exceptional models meet premium opportunities. We represent the most talented and versatile models ready to elevate your campaigns."
          tag="Premium Models Agency"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765381037943-3019y3m0.jpg"
          imageAlt="Luxury fashion model portrait"
          textPosition="bottom-left"
          showBlur={true}
          showDimOverlay={true}
          buttons={[
            {"text": "Browse Models", "href": "models"},
            {"text": "Get Started", "href": "contact"}
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <AboutPhoneTimeline
          tag="About LuxuryGirl"
          title="Shaping Futures in Fashion"
          description="Since 2015, LuxuryGirl has been the bridge between exceptional talent and prestigious brands. Our agency specializes in discovering and developing models who define contemporary beauty and style. We work with top fashion houses, luxury brands, and international campaigns."
          textboxLayout="default"
          phoneOne={{
            "imageSrc": "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765381044019-aec3ww97.jpg",
            "imageAlt": "Professional photoshoot at our agency"
          }}
          phoneTwo={{
            "imageSrc": "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765381045106-r57vuqhl.jpg",
            "imageAlt": "Magazine editorial shoot with our models"
          }}
          buttons={[
            {"text": "Learn More", "href": "#"}
          ]}
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="models" data-section="models">
        <ProductCardFour
          title="Featured Models"
          description="Meet our exclusive roster of talented professionals ready for your next project"
          tag="Our Talent"
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          containerStyle="default"
          useInvertedBackground="noInvert"
          products={[
            {
              "id": "model-1",
              "name": "Alexandra Monroe",
              "price": "Premium",
              "variant": "Fashion, Runway, Commercial",
              "imageSrc": "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765381039229-6xaanlw8.jpg",
              "imageAlt": "Alexandra Monroe professional headshot"
            },
            {
              "id": "model-2",
              "name": "Victoria Chen",
              "price": "Elite",
              "variant": "High Fashion, Editorial, Beauty",
              "imageSrc": "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765381040520-y0jq4ft4.jpg",
              "imageAlt": "Victoria Chen runway portrait"
            },
            {
              "id": "model-3",
              "name": "Emma Sterling",
              "price": "Premium",
              "variant": "Commercial, Branding, Lifestyle",
              "imageSrc": "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765381041524-g7pwkve6.jpg",
              "imageAlt": "Emma Sterling glamour shot"
            },
            {
              "id": "model-4",
              "name": "Sophia Laurent",
              "price": "Elite",
              "variant": "Fashion, Print, Campaigns",
              "imageSrc": "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765381042956-l8pr0trb.jpg",
              "imageAlt": "Sophia Laurent professional portfolio"
            }
          ]}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardTwo
          title="Our Services"
          description="Complete talent management and placement solutions for discerning brands"
          tag="What We Offer"
          textboxLayout="default"
          animationType="slide-up"
          containerStyle="default"
          useInvertedBackground="noInvert"
          gridVariant="uniform-all-items-equal"
          features={[
            {
              "title": "Model Representation",
              "description": "Complete career management and professional representation for our talented roster of exclusive models.",
              "icon": Users
            },
            {
              "title": "Casting Services",
              "description": "Expert casting for fashion shoots, campaigns, runway shows, and commercial projects tailored to your needs.",
              "icon": Search
            },
            {
              "title": "Portfolio Development",
              "description": "Professional portfolio creation and enhancement services to showcase model potential to top brands.",
              "icon": Image
            },
            {
              "title": "Industry Connections",
              "description": "Direct access to top photographers, designers, and luxury brands through our extensive professional network.",
              "icon": Network
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThree
          title="What Clients Say"
          description="Trusted by photographers, brands, and creative directors worldwide"
          tag="Testimonials"
          textboxLayout="default"
          animationType="slide-up"
          containerStyle="default"
          useInvertedBackground="noInvert"
          testimonials={[
            {
              "id": "1",
              "name": "Marcus Williams",
              "handle": "Fashion Photographer",
              "testimonial": "LuxuryGirl consistently provides exceptional talent for my editorial shoots. The professionalism and dedication of their models is unmatched.",
              "imageSrc": "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765381046498-bl83n21m.jpg",
              "imageAlt": "Marcus Williams portrait"
            },
            {
              "id": "2",
              "name": "Isabella Romano",
              "handle": "Creative Director",
              "testimonial": "Working with LuxuryGirl has transformed our campaign production. Their models bring authenticity and polish to every project.",
              "imageSrc": "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765381047987-tpvtj2oc.jpg",
              "imageAlt": "Isabella Romano professional photo"
            },
            {
              "id": "3",
              "name": "James Mitchell",
              "handle": "Brand Director",
              "testimonial": "The level of professionalism and quality of talent LuxuryGirl provides is exceptional. They truly understand luxury branding.",
              "imageSrc": "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765381048816-39ikajz3.jpg",
              "imageAlt": "James Mitchell headshot"
            },
            {
              "id": "4",
              "name": "Sophie Laurent",
              "handle": "Casting Agent",
              "testimonial": "LuxuryGirl has become our go-to agency for premium talent. Their models are always prepared, professional, and perfect for our campaigns.",
              "imageSrc": "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765381049883-bdvnujsg.jpg",
              "imageAlt": "Sophie Laurent professional portrait"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Everything you need to know about working with LuxuryGirl"
          tag="Help & Support"
          textboxLayout="default"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765381051028-fe6l3jfb.jpg"
          imageAlt="Professional photo shoot setup"
          mediaPosition="left"
          animationType="smooth"
          useInvertedBackground="noInvert"
          faqs={[
            {
              "id": "1",
              "title": "How do I book a model from LuxuryGirl?",
              "content": "Contact our casting team through our contact form or email. We will discuss your project requirements, timeline, and budget to match you with the perfect talent from our roster."
            },
            {
              "id": "2",
              "title": "What types of projects do you handle?",
              "content": "We specialize in fashion editorials, runway shows, commercial campaigns, luxury brand promotions, print advertising, television commercials, and high-end product photography."
            },
            {
              "id": "3",
              "title": "How can I become a model with LuxuryGirl?",
              "content": "We accept submissions through our application portal. Submit your portfolio, measurements, and professional headshots. Our talent scouts review applications regularly and contact promising candidates for interviews."
            },
            {
              "id": "4",
              "title": "What are your booking rates?",
              "content": "Rates vary based on model experience level, project scope, usage rights, and exclusivity requirements. We offer competitive pricing for commercial bookings and negotiate custom packages for larger campaigns."
            },
            {
              "id": "5",
              "title": "Do you offer international placements?",
              "content": "Yes, we have connections with agencies worldwide and can facilitate international bookings for global campaigns, international fashion weeks, and luxury brand projects across Europe and Asia."
            },
            {
              "id": "6",
              "title": "What is your cancellation policy?",
              "content": "Cancellations must be made at least 48 hours before the booked session. Cancellations within 48 hours may incur fees. Emergency situations are handled case-by-case with our management team."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to work with our exceptional talent or showcase your models? Get in touch with our team to discuss your project."
          animationType="entrance-slide"
          useInvertedBackground="noInvert"
          buttons={[
            {"text": "Contact Us", "href": "#"},
            {"text": "Apply as Model", "href": "#"}
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          copyrightText="© 2025 LuxuryGirl Models. All rights reserved."
          columns={[
            {
              "title": "Agency",
              "items": [
                {"label": "About Us", "href": "about"},
                {"label": "Our Models", "href": "models"},
                {"label": "Services", "href": "services"}
              ]
            },
            {
              "title": "Support",
              "items": [
                {"label": "FAQ", "href": "faq"},
                {"label": "Contact", "href": "contact"},
                {"label": "Apply Now", "href": "#"}
              ]
            },
            {
              "title": "Legal",
              "items": [
                {"label": "Privacy Policy", "href": "#"},
                {"label": "Terms & Conditions", "href": "#"},
                {"label": "Cookie Policy", "href": "#"}
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}