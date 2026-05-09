"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="largeSizeMediumTitles"
        background="fluid"
        cardStyle="inset"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",          id: "hero"},
        {
          name: "About",          id: "about"},
        {
          name: "Catering",          id: "features"},
        {
          name: "Contact",          id: "contact"},
      ]}
      brandName="Sam's N.Y. System"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars"}}
      title="Sam's N.Y. System"
      description="Appreciating your business since the beginning. We're happy to answer your questions or host your next group event. Stop by for the authentic experience."
      testimonials={[
        {
          name: "John D.",          handle: "@johnd",          testimonial: "The best hot dogs around. Always fresh and consistent.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-friends-having-good-time_23-2148395391.jpg"},
        {
          name: "Sarah K.",          handle: "@sarahk",          testimonial: "Fantastic catering for our family reunion! Highly recommend.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-friends-restaurant_23-2148395392.jpg"},
        {
          name: "Mike R.",          handle: "@miker",          testimonial: "Classic atmosphere, great food, and even better service.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-redhead-woman-having-fun-while-having-dinner-with-friends-home_637285-3551.jpg"},
        {
          name: "Lisa B.",          handle: "@lisab",          testimonial: "A staple in the Warwick community. We love this place.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-friends-enjoying-dinner-party_52683-132626.jpg"},
        {
          name: "Tom H.",          handle: "@tomh",          testimonial: "A must-visit for anyone in the RI area. Excellent value.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/indoor-shot-interracial-group-three-young-stylish-people-having-easy-lively-conversation_273609-8987.jpg"},
      ]}
      buttons={[
        {
          text: "View Menu",          href: "#menu"},
        {
          text: "Contact Us",          href: "#contact"},
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/high-angle-hot-dogs-plate_23-2148768253.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/minimalist-fast-food-hot-dog-flat-lay_23-2148668447.jpg",          alt: "Customer 1"},
        {
          src: "http://img.b2bpic.net/free-photo/top-view-two-hot-dogs-with-copy-space_23-2148655660.jpg",          alt: "Customer 2"},
        {
          src: "http://img.b2bpic.net/free-photo/appetizing-hot-dog-with-tomato-sauce_23-2147684599.jpg",          alt: "Customer 3"},
        {
          src: "http://img.b2bpic.net/free-photo/high-angle-sausages-pan-with-sauces_23-2148679012.jpg",          alt: "Customer 4"},
        {
          src: "http://img.b2bpic.net/free-photo/happy-waitress-serving-coffee-couple-who-is-eating-cake-cafe_637285-9100.jpg",          alt: "Customer 5"},
      ]}
      avatarText="Join 10,000+ satisfied customers"
      marqueeItems={[
        {
          type: "text",          text: "Authentic N.Y. System Style"},
        {
          type: "text",          text: "Fresh Ingredients Daily"},
        {
          type: "text",          text: "Family Owned & Operated"},
        {
          type: "text",          text: "Community Favorite"},
        {
          type: "text",          text: "Event Catering Available"},
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="A Legacy of Flavor"
      description="Since our founding, we've focused on quality ingredients and friendly service. Whether you're stopping in for a quick lunch or planning a major celebration, we're here to serve you the best."
      bulletPoints={[
        {
          title: "Traditional Recipes",          description: "Authentic N.Y. System style preparation."},
        {
          title: "Family Friendly",          description: "Perfect for events, groups, and all ages."},
        {
          title: "Community Focus",          description: "Serving Warwick with pride for decades."},
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/side-view-woman-working-service-industry_23-2150722790.jpg"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyOne
      useInvertedBackground={false}
      title="Private Catering & Events"
      description="Planning an event? Let us handle the food. From corporate lunches to neighborhood parties, we bring the Sam's N.Y. System experience to you."
      accordionItems={[
        {
          id: "event-1",          title: "Corporate Events",          content: "Professional catering options for your team."},
        {
          id: "event-2",          title: "Family Gatherings",          content: "Memorable food for your family reunions."},
        {
          id: "event-3",          title: "Outdoor Parties",          content: "Delicious classics served wherever you are."},
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/plates-tomatoes-cucumbers-cherry-tomatoes_141793-1107.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",          name: "Hot Dog Special",          price: "$3.50",          imageSrc: "http://img.b2bpic.net/free-photo/breakfast-lemon-tea-berries-cheesecake-o-black-background_23-2148067092.jpg"},
        {
          id: "p2",          name: "Classic Fries",          price: "$4.00",          imageSrc: "http://img.b2bpic.net/free-photo/delicious-french-breakfast-with-croissant_23-2150408577.jpg"},
        {
          id: "p3",          name: "Coffee Milk",          price: "$2.50",          imageSrc: "http://img.b2bpic.net/free-photo/top-view-avocado-salad-with-raddish-yellow-bell-pepper-fresh-herbs_140725-1462.jpg"},
        {
          id: "p4",          name: "Chili Dog",          price: "$4.50",          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-hot-dogs-with-american-flag-baking-tray_23-2148679044.jpg"},
        {
          id: "p5",          name: "Burger Deluxe",          price: "$6.00",          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-tasty-hot-dogs-plate_23-2148768212.jpg"},
        {
          id: "p6",          name: "Cheese Fries",          price: "$5.00",          imageSrc: "http://img.b2bpic.net/free-photo/homemade-fried-eggs-salad-bacon-plate-front-coffee-cup_23-2148067053.jpg"},
      ]}
      title="Our Menu Favorites"
      description="Explore the classics that make Sam's N.Y. System a local favorite."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",          name: "Mark D.",          role: "Regular",          company: "Warwick Local",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/group-diverse-friends-using-mobile-phone-while-enjoying-meal-together-restaurant-friends-concept_58466-16797.jpg"},
        {
          id: "2",          name: "Jennifer T.",          role: "Event Planner",          company: "Party Co.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-people-spending-time-together_23-2149152906.jpg"},
        {
          id: "3",          name: "David W.",          role: "Regular",          company: "Local Resident",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/indoor-shot-happy-bearded-man-with-specific-appearance-uses-tablet-computer_273609-8927.jpg"},
        {
          id: "4",          name: "Samantha P.",          role: "Catering Client",          company: "Family Gatherings",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-women-with-delicious-food_23-2149250117.jpg"},
        {
          id: "5",          name: "Robert B.",          role: "Regular",          company: "Warwick Local",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-holding-toast-while-enjoying-lunch-with-her-friends-home_637285-5886.jpg"},
        {
          id: "6",          name: "Boston Brandon",          role: "Foodie",          company: "The Daily Review",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-with-beard-smiling-happy_23-2148395376.jpg"},
        {
          id: "7",          name: "Elaura",          role: "Blogger",          company: "City Eats",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-woman-with-long-hair_23-2148395374.jpg"},
        {
          id: "8",          name: "Jill Powers",          role: "Local",          company: "Warwick",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-holding-cup-coffee-smiling_23-2148395370.jpg"}
      ]}
      kpiItems={[
        {
          value: "10k+",          label: "Hot Dogs Served"},
        {
          value: "500+",          label: "Events Catered"},
        {
          value: "4.8",          label: "Avg Rating"},
      ]}
      title="Hear From Our Guests"
      description="We are proud to serve our community and appreciate the kind words shared by our regulars."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq1",          title: "What are your business hours?",          content: "We are open daily during business hours."},
        {
          id: "faq2",          title: "Do you accept reservations?",          content: "We accommodate group reservations and event requests."},
        {
          id: "faq3",          title: "Can you cater outside events?",          content: "Yes, we specialize in providing catering services for events and parties."},
      ]}
      title="Frequently Asked Questions"
      description="Have questions about our hours, menu, or catering services? We've got answers."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars"}}
      tag="Get in Touch"
      title="We'd Love to Hear From You"
      description="Have a question or want to book an event? Reach out to us at (401) 742-2105 or fill out the form below and we'll get back to you soon."
      imageSrc="http://img.b2bpic.net/free-photo/china-stairs-stone-tiles-old-water_1417-577.jpg"
      mediaAnimation="slide-up"
      inputPlaceholder="Enter your email address"
      buttonText="Send Message"
      termsText="By submitting, you agree to our privacy policy and terms."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Navigation",          items: [
            {
              label: "Home",              href: "#hero"},
            {
              label: "About us",              href: "#about"},
            {
              label: "Menu",              href: "#menu"},
            {
              label: "Contact us",              href: "#contact"},
          ],
        },
        {
          title: "Location",          items: [
            {
              label: "6 Freeborne Street, Warwick, RI",              href: "#"},
          ],
        },
        {
          title: "Legal",          items: [
            {
              label: "Terms and Conditions",              href: "#"},
            {
              label: "Privacy Policy",              href: "#"},
          ],
        },
      ]}
      logoText="Sam's N.Y. System"
      copyrightText="© 2025 Sam's N.Y. System. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}