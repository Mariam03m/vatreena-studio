import type { Language } from "./site-config"

/** A value that exists in both languages. */
export type Localized<T = string> = Record<Language, T>

/* -------------------------------------------------------------------------- */
/*  UI dictionary                                                              */
/* -------------------------------------------------------------------------- */

export const dictionary = {
  nav: {
    home: { ar: "الرئيسية", en: "Home" },
    workshops: { ar: "الورش", en: "Workshops" },
    privateEvents: { ar: "الفعاليات الخاصة", en: "Private Events" },
    howItWorks: { ar: "كيف نعمل؟", en: "How it works" },
    about: { ar: "عن Vatreena", en: "About Vatreena" },
    contact: { ar: "تواصل معنا", en: "Contact" },
  },
  common: {
    bookNow: { ar: "احجز الآن", en: "Book now" },
    bookOnWhatsapp: { ar: "احجز عبر واتساب", en: "Book on WhatsApp" },
    requestEvent: { ar: "اطلب فعالية خاصة", en: "Request a private event" },
    contactWhatsapp: { ar: "تواصل عبر واتساب", en: "Contact on WhatsApp" },
    viewWorkshops: { ar: "شاهد الورش القادمة", en: "View upcoming workshops" },
    langSwitch: { ar: "English", en: "العربية" },
    menu: { ar: "القائمة", en: "Menu" },
    close: { ar: "إغلاق", en: "Close" },
  },
  hero: {
    badge: { ar: "ورش وفعاليات فنية متنقلة", en: "Mobile art workshops & events" },
    title: {
      ar: "نأتي بالفن والإبداع إلى أي مكان",
      en: "We bring art & creativity to any space",
    },
    subtitle: {
      ar: "Vatreena فكرة فنية متنقلة من أسيوط، ننظّم ورشًا وتجارب إبداعية في الكافيهات والمدارس والجامعات والشركات والمناسبات الخاصة — نأتي إليك أينما كنت.",
      en: "Vatreena is a mobile creative studio from Asyut. We run art workshops and hands-on experiences in cafés, schools, universities, companies and private celebrations — we come to you.",
    },
    note: {
      ar: "لا نعتمد على مكان ثابت — المساحة الإبداعية تتحرك معك.",
      en: "No fixed venue — our creative space travels to you.",
    },
  },
  services: {
    kicker: { ar: "ماذا نقدّم", en: "What we offer" },
    title: { ar: "ورش وتجارب فنية لكل مناسبة", en: "Art workshops for every occasion" },
    subtitle: {
      ar: "من الماندالا إلى تزيين الكيك، نصمّم تجربة فنية تناسب مجموعتك ومناسبتك.",
      en: "From mandala to cake decorating, we design a creative experience that fits your group and occasion.",
    },
  },
  workshops: {
    kicker: { ar: "الورش القادمة", en: "Upcoming workshops" },
    title: { ar: "انضم إلى ورشتنا القادمة", en: "Join our next workshop" },
    subtitle: {
      ar: "أماكن محدودة في كل ورشة. احجز مكانك عبر واتساب.",
      en: "Seats are limited for each session. Reserve your spot on WhatsApp.",
    },
    seeAll: { ar: "كل الورش", en: "See all workshops" },
    locationAfterBooking: { ar: "يُحدد المكان بعد الحجز", en: "Location shared after booking" },
    priceOnBooking: { ar: "السعر عند الحجز", en: "Price shared on booking" },
    seatsLeft: { ar: "مقعد متاح", en: "seats left" },
    includes: { ar: "يشمل", en: "What's included" },
    ageGroup: { ar: "الفئة العمرية", en: "Age group" },
    duration: { ar: "المدة", en: "Duration" },
    date: { ar: "التاريخ", en: "Date" },
    time: { ar: "الوقت", en: "Time" },
    location: { ar: "المكان", en: "Location" },
    price: { ar: "السعر", en: "Price" },
    empty: {
      ar: "لا توجد ورش معلنة حالياً. تابعنا أو راسلنا على واتساب لتعرف عن أقرب موعد.",
      en: "No workshops are announced right now. Follow us or message us on WhatsApp to hear about the next date.",
    },
  },
  privateEvents: {
    kicker: { ar: "فعاليات خاصة", en: "Private events" },
    title: { ar: "صمّم فعاليتك الإبداعية الخاصة", en: "Design your own creative event" },
    subtitle: {
      ar: "أعياد ميلاد، فعاليات جامعية ومدرسية، بناء فرق العمل، أو تجمّع خاص — نأتي بالورشة إليك ونجهّز كل شيء.",
      en: "Birthdays, university and school activities, team-building, or a private gathering — we bring the workshop to you and handle everything.",
    },
    formTitle: { ar: "أرسل طلب فعالية", en: "Send an event request" },
    formSubtitle: {
      ar: "املأ التفاصيل وسنجهّز رسالة واتساب جاهزة للإرسال.",
      en: "Fill in the details and we'll prepare a ready-to-send WhatsApp message.",
    },
    fields: {
      name: { ar: "الاسم", en: "Name" },
      phone: { ar: "رقم الهاتف", en: "Phone number" },
      eventType: { ar: "نوع الفعالية", en: "Event type" },
      date: { ar: "التاريخ المفضل", en: "Preferred date" },
      attendees: { ar: "عدد الحضور", en: "Number of attendees" },
      location: { ar: "المكان المفضل", en: "Preferred location" },
      ageGroup: { ar: "الفئة العمرية", en: "Age group" },
      notes: { ar: "ملاحظات إضافية", en: "Additional notes" },
      select: { ar: "اختر...", en: "Select..." },
      optional: { ar: "اختياري", en: "optional" },
    },
    submit: { ar: "جهّز رسالة واتساب", en: "Prepare WhatsApp message" },
    successTitle: { ar: "طلبك جاهز!", en: "Your request is ready!" },
    successBody: {
      ar: "لقد جهّزنا رسالتك. اضغط الزر لفتح واتساب وإرسالها إلينا مباشرة.",
      en: "We've prepared your message. Tap the button to open WhatsApp and send it to us.",
    },
    openWhatsapp: { ar: "افتح واتساب لإرسال الطلب", en: "Open WhatsApp to send" },
    editAgain: { ar: "تعديل الطلب", en: "Edit request" },
    validation: {
      required: { ar: "هذا الحقل مطلوب", en: "This field is required" },
      phone: { ar: "من فضلك أدخل رقم هاتف صحيح", en: "Please enter a valid phone number" },
    },
  },
  process: {
    kicker: { ar: "كيف نعمل؟", en: "How it works" },
    title: { ar: "ثلاث خطوات بسيطة", en: "Three simple steps" },
    subtitle: {
      ar: "من أول رسالة إلى نهاية الورشة، نحن نتكفّل بكل التفاصيل.",
      en: "From the first message to the last brushstroke, we handle every detail.",
    },
  },
  testimonials: {
    kicker: { ar: "آراء ضيوفنا", en: "What guests say" },
    title: { ar: "تجارب حقيقية من ورشنا", en: "Real experiences from our sessions" },
    empty: {
      ar: "نجمع حالياً آراء ضيوفنا. شاركنا تجربتك عبر واتساب لتظهر هنا قريباً.",
      en: "We're collecting guest reviews right now. Share yours on WhatsApp to be featured here soon.",
    },
  },
  about: {
    kicker: { ar: "عن Vatreena", en: "About Vatreena" },
    title: { ar: "مساحة فنية متنقلة من قلب أسيوط", en: "A mobile creative space from the heart of Asyut" },
    body: {
      ar: "بدأت Vatreena كصفحة ورش على السوشيال ميديا، وكبرت لتصبح علامة تجارية للتجارب الفنية والإبداعية. لا نرتبط بمكان واحد — نأخذ الفن والفرح إلى الكافيهات والمدارس والجامعات والشركات والبيوت. هدفنا أن يعيش كل شخص لحظة إبداع حقيقية.",
      en: "Vatreena began as a social-media workshop page and grew into a brand for creative experiences. We aren't tied to one venue — we take art and joy to cafés, schools, universities, companies and homes. Our goal is for everyone to live a genuine moment of creativity.",
    },
  },
  contact: {
    kicker: { ar: "تواصل معنا", en: "Get in touch" },
    title: { ar: "جاهزون لصنع شيء جميل معك", en: "Ready to make something beautiful with you" },
    subtitle: {
      ar: "راسلنا على واتساب لأي حجز أو استفسار، أو تابعنا على السوشيال ميديا.",
      en: "Message us on WhatsApp for any booking or question, or follow us on social media.",
    },
  },
  footer: {
    tagline: {
      ar: "ورش وفعاليات فنية متنقلة في أسيوط وإلى أي مكان.",
      en: "Mobile art workshops and creative events in Asyut and beyond.",
    },
    quickLinks: { ar: "روابط سريعة", en: "Quick links" },
    followUs: { ar: "تابعنا", en: "Follow us" },
    rights: { ar: "جميع الحقوق محفوظة", en: "All rights reserved" },
  },
  whatsappFloat: { ar: "تواصل معنا على واتساب", en: "Chat with us on WhatsApp" },
} as const

/* -------------------------------------------------------------------------- */
/*  Services / event categories                                                */
/* -------------------------------------------------------------------------- */

export type Service = {
  id: string
  icon: string
  title: Localized
  description: Localized
}

export const services: Service[] = [
  {
    id: "art-workshops",
    icon: "Palette",
    title: { ar: "ورش فنية", en: "Art workshops" },
    description: {
      ar: "رسم وألوان وتقنيات فنية متنوعة لكل المستويات.",
      en: "Painting, colour and mixed techniques for every level.",
    },
  },
  {
    id: "mandala",
    icon: "Flower2",
    title: { ar: "ماندالا", en: "Mandala" },
    description: {
      ar: "جلسات ماندالا هادئة للتركيز والاسترخاء.",
      en: "Calming mandala sessions for focus and relaxation.",
    },
  },
  {
    id: "art-journaling",
    icon: "NotebookPen",
    title: { ar: "أرت جورنالينج", en: "Art journaling" },
    description: {
      ar: "يوميات فنية تجمع بين الكتابة والرسم والتعبير.",
      en: "Creative journals blending writing, drawing and expression.",
    },
  },
  {
    id: "cake-decoration",
    icon: "CakeSlice",
    title: { ar: "تزيين الكيك", en: "Cake decoration" },
    description: {
      ar: "تعلّم تزيين الكيك والحلويات بلمسة فنية.",
      en: "Learn to decorate cakes and treats with an artistic touch.",
    },
  },
  {
    id: "handmade",
    icon: "Scissors",
    title: { ar: "أنشطة يدوية", en: "Handmade activities" },
    description: {
      ar: "أشغال يدوية ممتعة من خامات بسيطة.",
      en: "Fun handmade crafts made from simple materials.",
    },
  },
  {
    id: "kids",
    icon: "Baby",
    title: { ar: "تجارب الأطفال", en: "Children's experiences" },
    description: {
      ar: "أنشطة آمنة وممتعة تنمّي إبداع الأطفال.",
      en: "Safe, playful activities that grow kids' creativity.",
    },
  },
  {
    id: "university",
    icon: "GraduationCap",
    title: { ar: "فعاليات جامعية", en: "University events" },
    description: {
      ar: "فعاليات فنية للطلاب والفعاليات الجامعية.",
      en: "Creative activities for students and campus events.",
    },
  },
  {
    id: "company",
    icon: "Users",
    title: { ar: "بناء فرق العمل", en: "Team building" },
    description: {
      ar: "ورش إبداعية تقرّب فريق العمل وتكسر الروتين.",
      en: "Creative workshops that bond teams and break routine.",
    },
  },
]

/* -------------------------------------------------------------------------- */
/*  Upcoming workshops                                                         */
/*                                                                             */
/*  NOTE: The entries below are SAMPLE placeholders so the layout renders.     */
/*  Replace them with real dates, prices, seats and locations — or empty the   */
/*  array to show the clean empty state. This shape can later be fed from a    */
/*  CMS/API without touching the UI. Do not present these as real events.      */
/* -------------------------------------------------------------------------- */

export type Workshop = {
  id: string
  image: string
  title: Localized
  /** Human-readable display date per language. */
  date: Localized
  time: Localized
  /** null => "location shared after booking" */
  location: Localized | null
  duration: Localized
  /** null => "price shared on booking" */
  price: Localized | null
  ageGroup: Localized
  /** null => seats not shown */
  seats: number | null
  description: Localized
  includes: Localized<string[]>
}

export const workshops: Workshop[] = [
  {
    id: "mandala-evening",
    image: "/images/workshop-mandala.png",
    title: { ar: "أمسية ماندالا", en: "Mandala Evening" },
    date: { ar: "قريباً — يُحدد الموعد", en: "Coming soon — date TBA" },
    time: { ar: "٧:٠٠ – ٩:٠٠ مساءً", en: "7:00 – 9:00 PM" },
    location: null,
    duration: { ar: "ساعتان", en: "2 hours" },
    price: null,
    ageGroup: { ar: "١٦ سنة فأكثر", en: "16+" },
    seats: 12,
    description: {
      ar: "جلسة ماندالا هادئة مع موسيقى وأجواء مريحة لإطلاق إبداعك.",
      en: "A calming mandala session with music and a cozy atmosphere to unwind and create.",
    },
    includes: {
      ar: ["كل الخامات والأدوات", "مشروب ساخن", "لوحتك الخاصة لأخذها معك"],
      en: ["All materials & tools", "A hot drink", "Your own artwork to take home"],
    },
  },
  {
    id: "cake-decor-basics",
    image: "/images/workshop-cake.png",
    title: { ar: "أساسيات تزيين الكيك", en: "Cake Decorating Basics" },
    date: { ar: "قريباً — يُحدد الموعد", en: "Coming soon — date TBA" },
    time: { ar: "١١:٠٠ ص – ٢:٠٠ م", en: "11:00 AM – 2:00 PM" },
    location: null,
    duration: { ar: "٣ ساعات", en: "3 hours" },
    price: null,
    ageGroup: { ar: "١٢ سنة فأكثر", en: "12+" },
    seats: 10,
    description: {
      ar: "تعلّم أساسيات الكريمة والتزيين واصنع كيكة جميلة من البداية للنهاية.",
      en: "Learn buttercream and piping basics and decorate a beautiful cake from start to finish.",
    },
    includes: {
      ar: ["كل مكوّنات وأدوات التزيين", "كيكتك لأخذها معك", "دليل مطبوع بالخطوات"],
      en: ["All ingredients & tools", "Your cake to take home", "A printed step-by-step guide"],
    },
  },
  {
    id: "art-journaling-intro",
    image: "/images/workshop-journal.png",
    title: { ar: "مقدمة في الأرت جورنالينج", en: "Intro to Art Journaling" },
    date: { ar: "قريباً — يُحدد الموعد", en: "Coming soon — date TBA" },
    time: { ar: "٥:٠٠ – ٧:٠٠ مساءً", en: "5:00 – 7:00 PM" },
    location: null,
    duration: { ar: "ساعتان", en: "2 hours" },
    price: null,
    ageGroup: { ar: "١٤ سنة فأكثر", en: "14+" },
    seats: null,
    description: {
      ar: "ابدأ يومياتك الفنية الخاصة وتعلّم تقنيات الكولاج والخط والتلوين.",
      en: "Start your own art journal and learn collage, lettering and colouring techniques.",
    },
    includes: {
      ar: ["دفتر فني", "مجموعة أدوات للبداية", "أفكار ملهمة للاستمرار"],
      en: ["An art journal", "A starter tool kit", "Inspiration to keep going"],
    },
  },
  {
    id: "kids-creative-day",
    image: "/images/workshop-kids.png",
    title: { ar: "يوم إبداعي للأطفال", en: "Kids Creative Day" },
    date: { ar: "قريباً — يُحدد الموعد", en: "Coming soon — date TBA" },
    time: { ar: "١٠:٠٠ ص – ١٢:٠٠ م", en: "10:00 AM – 12:00 PM" },
    location: null,
    duration: { ar: "ساعتان", en: "2 hours" },
    price: null,
    ageGroup: { ar: "٦ – ١٠ سنوات", en: "Ages 6 – 10" },
    seats: 15,
    description: {
      ar: "أنشطة فنية آمنة وممتعة تُطلق خيال الأطفال وتُدخل البهجة.",
      en: "Safe, playful art activities that spark kids' imagination and bring joy.",
    },
    includes: {
      ar: ["كل الخامات الآمنة", "إشراف كامل", "أعمال الطفل لأخذها معه"],
      en: ["All child-safe materials", "Full supervision", "Their artwork to take home"],
    },
  },
]

/* -------------------------------------------------------------------------- */
/*  Private event types (used in the request form select)                      */
/* -------------------------------------------------------------------------- */

export const eventTypes: { id: string; label: Localized }[] = [
  { id: "birthday", label: { ar: "عيد ميلاد", en: "Birthday" } },
  { id: "university", label: { ar: "فعالية جامعية", en: "University activity" } },
  { id: "school", label: { ar: "نشاط مدرسي", en: "School activity" } },
  { id: "company", label: { ar: "بناء فريق عمل", en: "Company team-building" } },
  { id: "cafe", label: { ar: "بوب-أب في كافيه", en: "Café pop-up" } },
  { id: "private-group", label: { ar: "مجموعة خاصة", en: "Private group" } },
  { id: "seasonal", label: { ar: "فعالية موسمية", en: "Seasonal event" } },
]

/* -------------------------------------------------------------------------- */
/*  Testimonials                                                               */
/*                                                                             */
/*  Leave this array EMPTY until you have real, approved reviews. Do not add    */
/*  invented testimonials. Add approved ones in this shape and they render      */
/*  automatically; while empty a clean placeholder state is shown.             */
/* -------------------------------------------------------------------------- */

export type Testimonial = {
  id: string
  name: Localized
  eventType: Localized
  quote: Localized
  image?: string
  instagram?: string
}

export const testimonials: Testimonial[] = []

/** Helper to read a localized value. */
export function t<T>(value: Record<Language, T>, lang: Language): T {
  return value[lang]
}
