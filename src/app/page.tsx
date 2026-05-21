"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqBase from '@/components/sections/faq/FaqBase';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="compact"
        sizing="mediumLargeSizeMediumTitles"
        background="blurBottom"
        cardStyle="solid"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",          id: "hero"},
        {
          name: "About Us",          id: "about"},
        {
          name: "Products",          id: "products"},
        {
          name: "Contact",          id: "contact"},
      ]}
      brandName="Al-Shahm Group"
      button={{ text: "Sign In", href: "#contact" }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "gradient-bars"}}
      title="Al-Shahm Group: Your Premier Destination for Food Products & Entertainment"
      description="We offer a wide selection of premium food products, entertainment supplies, tobacco, and cigarettes, with the highest quality and best prices in the heart of Baghdad."
      buttons={[
        {
          text: "Browse Products",          href: "#products"},
        {
          text: "Contact Us",          href: "#contact"},
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/african-american-employee-preparing-clients-orders_482257-77586.jpg?_wi=1"
      imageAlt="Al-Shahm Group Warehouse"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/blurred-shopping-mall_1203-713.jpg",          alt: "Blurred shopping mall"},
        {
          src: "http://img.b2bpic.net/free-photo/diverse-warehouse-employee-analyzing-goods-logistics_482257-90447.jpg",          alt: "Diverse warehouse employee analyzing goods logistics"},
        {
          src: "http://img.b2bpic.net/free-photo/traffic-light-city-streets_23-2149092014.jpg",          alt: "Traffic light for city streets"},
        {
          src: "http://img.b2bpic.net/free-photo/middle-eastern-man-looks-produce_482257-76743.jpg",          alt: "Middle eastern man looks at produce"},
        {
          src: "http://img.b2bpic.net/free-photo/green-living-man-checks-fruits-store_482257-76246.jpg",          alt: "Green living man checks fruits in store"},
      ]}
      marqueeItems={[
        {
          type: "text",          text: "High Quality"},
        {
          type: "text",          text: "Fast Delivery"},
        {
          type: "text",          text: "Global Brands"},
        {
          type: "text",          text: "Competitive Prices"},
        {
          type: "text",          text: "Huge Variety"},
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="About Us"
      description="Al-Shahm Group is a leading commercial institution in Baghdad, specializing in providing essential and premium food products, entertainment supplies, smoking goods, and cigarettes. We are committed to high quality standards and excellent service for our clients."
      imageSrc="http://img.b2bpic.net/free-photo/vendor-displaying-box-lemons_482257-109956.jpg?_wi=1"
      imageAlt="Al-Shahm Group Team"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "1",          name: "Various Food Products",          price: "Contact for Price",          variant: "Food",          imageSrc: "http://img.b2bpic.net/free-photo/top-view-arrangement-healthy-food_23-2148685776.jpg?_wi=1"},
        {
          id: "2",          name: "Entertainment Supplies",          price: "Contact for Price",          variant: "Entertainment",          imageSrc: "http://img.b2bpic.net/free-photo/hookah-still-life-arrangement_23-2149213281.jpg?_wi=1"},
        {
          id: "3",          name: "Snacks & Drinks",          price: "Contact for Price",          variant: "Food",          imageSrc: "http://img.b2bpic.net/free-photo/close-up-japanese-street-food_23-2149287814.jpg?_wi=1"},
        {
          id: "4",          name: "Hookah Accessories",          price: "Contact for Price",          variant: "Smoking",          imageSrc: "http://img.b2bpic.net/free-photo/bearded-relaxed-man-is-sitting-armchair-smoking-hookah-near-fireplace_613910-21365.jpg"},
        {
          id: "5",          name: "Global Cigarettes",          price: "Contact for Price",          variant: "Smoking",          imageSrc: "http://img.b2bpic.net/free-photo/manual-worker-with-face-mask-working-carpentry-warehouse-coronavirus-pandemic_637285-11777.jpg"},
        {
          id: "6",          name: "Wholesale Products",          price: "Contact for Price",          variant: "General",          imageSrc: "http://img.b2bpic.net/free-photo/virtual-reality-headset-popcorn_23-2148912758.jpg"},
      ]}
      title="Our Products"
      description="We provide a diverse list of products that meet all market needs with competitive prices and global brands."
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Al-Shahm Trading",        "Iraq Foods",        "Global Entertainment",        "Elite Cigarettes",        "Hookah Trading"]}
      title="Our Partners & Agencies"
      description="We are proud to collaborate with major global and local companies."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",          name: "Ahmed Ali",          date: "2024-10-01",          title: "Store Owner",          quote: "Excellent service and very high quality products. Dealing with Al-Shahm Group is very easy.",          tag: "Trade",          avatarSrc: "http://img.b2bpic.net/free-photo/middle-eastern-customer-holds-points-glass-jar-filled-with-certain-organic-food-product-while-another-man-gestures-thumbs-up-grocery-store-also-store-was-black-woman-looking-around_482257-74051.jpg",          imageSrc: "http://img.b2bpic.net/free-photo/african-american-employee-preparing-clients-orders_482257-77586.jpg?_wi=2",          imageAlt: "smiling satisfied business partner"},
        {
          id: "2",          name: "Sara Mohamed",          date: "2024-09-15",          title: "Purchasing Manager",          quote: "Best prices and variety in Baghdad. Very committed to delivery schedules.",          tag: "Business",          avatarSrc: "http://img.b2bpic.net/free-photo/side-view-smiling-young-barber-wearing-gray-apron-holding-comb-scissor-looking-something-right-side-blue-color-background_140725-155135.jpg",          imageSrc: "http://img.b2bpic.net/free-photo/vendor-displaying-box-lemons_482257-109956.jpg?_wi=2",          imageAlt: "smiling satisfied business partner"},
        {
          id: "3",          name: "Khalid Mahmoud",          date: "2024-08-20",          title: "Cafe Owner",          quote: "The hookah supplies they provide are the best in the market right now.",          tag: "Entertainment",          avatarSrc: "http://img.b2bpic.net/free-photo/business-people-shaking-hands-meeting-room_53876-64863.jpg",          imageSrc: "http://img.b2bpic.net/free-photo/top-view-arrangement-healthy-food_23-2148685776.jpg?_wi=2",          imageAlt: "smiling satisfied business partner"},
        {
          id: "4",          name: "Laila Hassan",          date: "2024-07-10",          title: "Marketing Manager",          quote: "Tremendous variety of cigarettes and products. I cannot find this variety anywhere else.",          tag: "Trade",          avatarSrc: "http://img.b2bpic.net/free-photo/girl-red-holding-hot-chili-peppers-fruits-store_627829-9467.jpg",          imageSrc: "http://img.b2bpic.net/free-photo/hookah-still-life-arrangement_23-2149213281.jpg?_wi=2",          imageAlt: "smiling satisfied business partner"},
        {
          id: "5",          name: "Yasser Ibrahim",          date: "2024-06-05",          title: "Wholesale Distributor",          quote: "Competitive prices and very classy treatment from all Al-Shahm Group employees.",          tag: "Distribution",          avatarSrc: "http://img.b2bpic.net/free-photo/smiling-wife-looking-her-husband-holding-healthy-salad_23-2148076125.jpg",          imageSrc: "http://img.b2bpic.net/free-photo/close-up-japanese-street-food_23-2149287814.jpg?_wi=2",          imageAlt: "smiling satisfied business partner"},
      ]}
      title="What Clients Say"
      description="Our clients' trust is our main motivation to develop our services."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",          title: "Do you offer delivery service inside Baghdad?",          content: "Yes, we provide fast and secure delivery to all areas of Baghdad."},
        {
          id: "2",          title: "Can I order products wholesale?",          content: "Certainly, we specialize in supplying large orders and wholesale."},
        {
          id: "3",          title: "How can I know product prices?",          content: "You can contact us via the website or direct phone call to get an updated price list."},
      ]}
      title="Frequently Asked Questions"
      description="Have a question? Here are answers to the most frequently asked questions."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars"}}
      tag="Contact Us"
      title="Do you want to inquire about our products?"
      description="Feel free to reach out to us for any inquiry or to request our price list."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/local-retailer-taking-care-his-business_23-2149349403.jpg"
      logoText="Al-Shahm Group"
      columns={[
        {
          title: "Company",          items: [
            {
              label: "About Us",              href: "#about"},
            {
              label: "Products",              href: "#products"},
          ],
        },
        {
          title: "Support",          items: [
            {
              label: "Contact Us",              href: "#contact"},
            {
              label: "FAQ",              href: "#faq"},
          ],
        },
        {
          title: "Legal",          items: [
            {
              label: "Privacy Policy",              href: "#"},
            {
              label: "Terms of Use",              href: "#"},
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}