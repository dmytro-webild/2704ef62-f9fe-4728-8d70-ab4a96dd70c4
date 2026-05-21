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
          name: "الرئيسية",
          id: "hero",
        },
        {
          name: "من نحن",
          id: "about",
        },
        {
          name: "المنتجات",
          id: "products",
        },
        {
          name: "التواصل",
          id: "contact",
        },
      ]}
      brandName="الشهم الگروب"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "gradient-bars",
      }}
      title="الشهم الگروب: وجهتكم الأولى للمنتجات الغذائية والترفيه"
      description="نقدم لكم تشكيلة واسعة من المواد الغذائية المتميزة، مستلزمات الترفيه، والدخان والسكائر، بأعلى جودة وأفضل الأسعار في قلب بغداد."
      buttons={[
        {
          text: "استعرض المنتجات",
          href: "#products",
        },
        {
          text: "تواصل معنا",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/african-american-employee-preparing-clients-orders_482257-77586.jpg?_wi=1"
      imageAlt="مستودع شركة الشهم الگروب"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/blurred-shopping-mall_1203-713.jpg",
          alt: "Blurred shopping mall",
        },
        {
          src: "http://img.b2bpic.net/free-photo/diverse-warehouse-employee-analyzing-goods-logistics_482257-90447.jpg",
          alt: "Diverse warehouse employee analyzing goods logistics",
        },
        {
          src: "http://img.b2bpic.net/free-photo/traffic-light-city-streets_23-2149092014.jpg",
          alt: "Traffic light for city streets",
        },
        {
          src: "http://img.b2bpic.net/free-photo/middle-eastern-man-looks-produce_482257-76743.jpg",
          alt: "Middle eastern man looks at produce",
        },
        {
          src: "http://img.b2bpic.net/free-photo/green-living-man-checks-fruits-store_482257-76246.jpg",
          alt: "Green living man checks fruits in store",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "جودة عالية",
        },
        {
          type: "text",
          text: "توصيل سريع",
        },
        {
          type: "text",
          text: "ماركات عالمية",
        },
        {
          type: "text",
          text: "أسعار تنافسية",
        },
        {
          type: "text",
          text: "تنوع كبير",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="من نحن؟"
      description="شركة الشهم الگروب هي مؤسسة تجارية رائدة في بغداد، متخصصة في تأمين المنتجات الغذائية الأساسية والفاخرة، بالإضافة إلى مستلزمات الترفيه ومنتجات التدخين والسكائر والاراكيل. نلتزم بمعايير الجودة العالية والخدمة المتميزة لعملائنا."
      imageSrc="http://img.b2bpic.net/free-photo/vendor-displaying-box-lemons_482257-109956.jpg?_wi=1"
      imageAlt="فريق شركة الشهم الگروب"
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
          id: "1",
          name: "مواد غذائية متنوعة",
          price: "تواصل لمعرفة السعر",
          variant: "غذائيات",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-arrangement-healthy-food_23-2148685776.jpg?_wi=1",
        },
        {
          id: "2",
          name: "مستلزمات ترفيه",
          price: "تواصل لمعرفة السعر",
          variant: "ترفيه",
          imageSrc: "http://img.b2bpic.net/free-photo/hookah-still-life-arrangement_23-2149213281.jpg?_wi=1",
        },
        {
          id: "3",
          name: "وجبات خفيفة ومشروبات",
          price: "تواصل لمعرفة السعر",
          variant: "غذائيات",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-japanese-street-food_23-2149287814.jpg?_wi=1",
        },
        {
          id: "4",
          name: "مستلزمات الاراكيل",
          price: "تواصل لمعرفة السعر",
          variant: "تدخين",
          imageSrc: "http://img.b2bpic.net/free-photo/bearded-relaxed-man-is-sitting-armchair-smoking-hookah-near-fireplace_613910-21365.jpg",
        },
        {
          id: "5",
          name: "سكائر عالمية",
          price: "تواصل لمعرفة السعر",
          variant: "تدخين",
          imageSrc: "http://img.b2bpic.net/free-photo/manual-worker-with-face-mask-working-carpentry-warehouse-coronavirus-pandemic_637285-11777.jpg",
        },
        {
          id: "6",
          name: "منتجات بالجملة",
          price: "تواصل لمعرفة السعر",
          variant: "عام",
          imageSrc: "http://img.b2bpic.net/free-photo/virtual-reality-headset-popcorn_23-2148912758.jpg",
        },
      ]}
      title="منتجاتنا"
      description="نقدم قائمة متنوعة من المنتجات تلبي كافة احتياجات السوق بأسعار تنافسية وماركات عالمية."
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "شركة الشهم التجارية",
        "غذائيات العراق",
        "مستلزمات الترفيه العالمية",
        "سكائر النخبة",
        "تجارة الاراكيل",
      ]}
      title="شركاؤنا ووكالاتنا"
      description="نفخر بتعاوننا مع كبرى الشركات العالمية والمحلية."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "أحمد علي",
          date: "2024-10-01",
          title: "صاحب متجر",
          quote: "خدمة ممتازة ومنتجات ذات جودة عالية جداً، التعامل مع الشهم الگروب سهل للغاية.",
          tag: "تجارة",
          avatarSrc: "http://img.b2bpic.net/free-photo/middle-eastern-customer-holds-points-glass-jar-filled-with-certain-organic-food-product-while-another-man-gestures-thumbs-up-grocery-store-also-store-was-black-woman-looking-around_482257-74051.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-employee-preparing-clients-orders_482257-77586.jpg?_wi=2",
          imageAlt: "smiling satisfied business partner",
        },
        {
          id: "2",
          name: "سارة محمد",
          date: "2024-09-15",
          title: "مديرة مشتريات",
          quote: "أفضل أسعار وتشكيلة منتجات في بغداد، ملتزمون جداً في مواعيد التوصيل.",
          tag: "أعمال",
          avatarSrc: "http://img.b2bpic.net/free-photo/side-view-smiling-young-barber-wearing-gray-apron-holding-comb-scissor-looking-something-right-side-blue-color-background_140725-155135.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/vendor-displaying-box-lemons_482257-109956.jpg?_wi=2",
          imageAlt: "smiling satisfied business partner",
        },
        {
          id: "3",
          name: "خالد محمود",
          date: "2024-08-20",
          title: "صاحب كافيه",
          quote: "مستلزمات الأراكيل التي يوفرونها هي الأفضل في السوق حالياً.",
          tag: "ترفيه",
          avatarSrc: "http://img.b2bpic.net/free-photo/business-people-shaking-hands-meeting-room_53876-64863.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-arrangement-healthy-food_23-2148685776.jpg?_wi=2",
          imageAlt: "smiling satisfied business partner",
        },
        {
          id: "4",
          name: "ليلى حسن",
          date: "2024-07-10",
          title: "مسؤولة تسويق",
          quote: "تنوع رهيب في السكائر والمنتجات، لا أجد هذا التنوع في مكان آخر.",
          tag: "تجارة",
          avatarSrc: "http://img.b2bpic.net/free-photo/girl-red-holding-hot-chili-peppers-fruits-store_627829-9467.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/hookah-still-life-arrangement_23-2149213281.jpg?_wi=2",
          imageAlt: "smiling satisfied business partner",
        },
        {
          id: "5",
          name: "ياسر إبراهيم",
          date: "2024-06-05",
          title: "موزع جملة",
          quote: "أسعار تنافسية وتعامل راقي جداً من كافة موظفي الشهم الگروب.",
          tag: "توزيع",
          avatarSrc: "http://img.b2bpic.net/free-photo/smiling-wife-looking-her-husband-holding-healthy-salad_23-2148076125.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-japanese-street-food_23-2149287814.jpg?_wi=2",
          imageAlt: "smiling satisfied business partner",
        },
      ]}
      title="آراء عملائنا"
      description="ثقة عملائنا هي الدافع الأساسي لنا لتطوير خدماتنا."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "هل يتوفر لديكم خدمة توصيل داخل بغداد؟",
          content: "نعم، نوفر خدمة توصيل سريعة وآمنة لكافة مناطق بغداد.",
        },
        {
          id: "2",
          title: "هل يمكنني طلب المنتجات بالجملة؟",
          content: "بالتأكيد، نحن متخصصون في توريد الطلبات الكبيرة والبيع بالجملة.",
        },
        {
          id: "3",
          title: "كيف يمكنني معرفة أسعار المنتجات؟",
          content: "يمكنكم التواصل معنا عبر الموقع أو الاتصال المباشر للحصول على قائمة الأسعار المحدثة.",
        },
      ]}
      title="الأسئلة الشائعة"
      description="هل لديك استفسار؟ إليك الإجابات على أكثر الأسئلة تكراراً."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="تواصل معنا"
      title="هل تود الاستفسار عن منتجاتنا؟"
      description="لا تتردد في مراسلتنا لأي استفسار أو لطلب قائمة الأسعار الخاصة بنا."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/local-retailer-taking-care-his-business_23-2149349403.jpg"
      logoText="الشهم الگروب"
      columns={[
        {
          title: "الشركة",
          items: [
            {
              label: "من نحن",
              href: "#about",
            },
            {
              label: "المنتجات",
              href: "#products",
            },
          ],
        },
        {
          title: "الدعم",
          items: [
            {
              label: "اتصل بنا",
              href: "#contact",
            },
            {
              label: "الأسئلة الشائعة",
              href: "#faq",
            },
          ],
        },
        {
          title: "قانوني",
          items: [
            {
              label: "سياسة الخصوصية",
              href: "#",
            },
            {
              label: "شروط الاستخدام",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
