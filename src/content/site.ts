// Shared copy and settings used across multiple pages.
// Edit the words here and every page that uses them updates.
// Copy follows the Kör Body Website Copy Guide. Bracketed text is a placeholder to finalize.

export interface NavItem {
  label: string
  to: string
}

export interface PhotoInfo {
  src: string
  alt: string
}

export interface Step {
  number: string
  name: string
  title: string
  text: string
  photo?: PhotoInfo
}

export interface Credential {
  title: string
  detail?: string
}

export interface Testimonial {
  quote: string
  author: string
}

export interface Faq {
  question: string
  answer: string
}

export interface Service {
  name: string
  summary: string
  description: string
  duration: string
  investment: string
  cta: string
}

// Where every "Book" button goes. Swap for the JaneApp booking link when it is live.
export const BOOKING_URL = '/contact#book'

// Link to the VoyageLA article.
export const FEATURE_URL: string | null =
  'https://voyagela.com/interview/conversations-with-dr-tiffany-nguyen-dc/'

// Link for "Read more reviews" (e.g. your Google reviews page). The button stays hidden until set.
export const REVIEWS_URL: string | null = null

export const INSTAGRAM_HANDLE = 'thechiropractiff'

// Location and contact details. Replace the bracketed placeholders once they are verified.
export const PRACTICE_NAME = 'Kör Body Chiropractic & Wellness'
export const OFFICE_HOST = 'Inside Skin & Soul'
export const OFFICE_ADDRESS = '[Verified street address], Fountain Valley, CA [ZIP]'
export const OFFICE_HOURS = '[Approved business hours]'
export const OFFICE_EMAIL = '[Business email]'
export const OFFICE_PHONE = '[Business phone]'
// Google Maps link for "Get directions" buttons. They point to the contact page until this is set.
export const MAPS_URL: string | null = null

export const navLinks: NavItem[] = [
  { label: 'About', to: '/about' },
  { label: 'Services & Pricing', to: '/services' },
  { label: 'What to Expect', to: '/what-to-expect' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
]

export const footerLinks: NavItem[] = [{ label: 'Home', to: '/' }, ...navLinks]

export const services: Service[] = [
  {
    name: 'Initial chiropractic visit',
    summary:
      "Let's get to know your history, your movement and your goals. We'll assess and discuss a plan that makes sense for you.",
    description:
      "Your first visit is about understanding the bigger picture. We'll talk about your health history, what you're experiencing and what you want to get back to doing. I'll perform an appropriate assessment, explain my findings and discuss a care plan. Treatment may begin when appropriate.",
    duration: '[Confirmed time]',
    investment: '[Confirmed fee]',
    cta: 'Book an initial visit',
  },
  {
    name: 'Follow-up chiropractic visit',
    summary:
      "We'll check in on your progress, adapt hands-on care and build on movement strategies as appropriate.",
    description:
      "We'll revisit how you're feeling and moving, check your progress and tailor hands-on care and movement work as appropriate. Your plan should evolve with you.",
    duration: '[Confirmed time]',
    investment: '[Confirmed fee]',
    cta: 'Book a follow-up visit',
  },
  {
    name: 'Prenatal & postpartum care',
    summary: 'Individualized care that considers your changing body, comfort and goals.',
    description:
      "Thoughtful, individualized chiropractic care during pregnancy and postpartum, with consideration for your comfort, stage of pregnancy or recovery, preferences and goals. We'll discuss whether care is appropriate for you.",
    duration: '[Confirmed time]',
    investment: '[Confirmed fee or applicable visit type]',
    cta: 'Explore availability',
  },
]

export const firstVisitSteps: Step[] = [
  {
    number: '01',
    name: 'Connect',
    title: 'We start with a conversation.',
    text: "I want to know your history, how you're feeling, what your day-to-day looks like and what you want to get back to doing.",
  },
  {
    number: '02',
    name: 'Clarity',
    title: 'We assess together.',
    photo: {
      src: '/images/low-back-adjustment.webp',
      alt: "Dr. Tiffany assessing a patient's lower back",
    },
    text: "We'll complete an appropriate assessment and talk about what we find, what may be contributing to your symptoms and whether additional evaluation is needed.",
  },
  {
    number: '03',
    name: 'Cultivate',
    title: 'We create a plan together.',
    text: 'We’ll discuss options and create a plan together. I want you to understand what I recommend and why. You always have a say in your care.',
  },
  {
    number: '04',
    name: 'Restore',
    title: 'Hands-on care begins.',
    photo: {
      src: '/images/muscle-scraping.webp',
      alt: "Instrument-assisted muscle scraping on a patient's lower back",
    },
    text: "When appropriate, we'll begin individualized hands-on care, which may include adjustments, soft tissue work or other techniques based on your assessment and comfort.",
  },
  {
    number: '05',
    name: 'Transform',
    title: 'We build from there.',
    text: "We'll build from there with relevant movement and strengthening strategies, check your progress and adapt your plan along the way.",
  },
]

// Only verified credentials belong here.
export const credentials: Credential[] = [
  { title: 'Doctor of Chiropractic', detail: 'Dr. Tiffany Nguyen, DC' },
  { title: 'Webster Technique' },
  { title: 'Functional Range Conditioning' },
  // TODO: add current CA license and other verified credentials.
]

// Approved patient testimonials only, with permission. The section stays hidden while this is empty.
export const testimonials: Testimonial[] = []

export const faqs: Faq[] = [
  {
    question: 'Do I need to be an athlete?',
    answer:
      'Not at all. Whether you love lifting, sit at a desk, work with clients, or are completely new to exercise, care starts where you are.',
  },
  {
    question: 'Do you only do adjustments?',
    answer:
      'No. Depending on your assessment and goals, care may include soft tissue therapy, mobility work, strengthening strategies or adjustments.',
  },
  {
    question: 'Will I be adjusted on my first visit?',
    answer:
      "Not necessarily. We assess first, discuss what's appropriate and make decisions together.",
  },
  {
    question: 'Do I have to keep coming forever?',
    answer:
      "No preset lifelong plan. We'll reassess your progress, talk through your goals and make decisions about next steps together.",
  },
  {
    question: 'What should I wear?',
    answer: 'Comfortable clothing that allows you to move.',
  },
  {
    question: 'Do you accept insurance?',
    answer: 'Kör Body is private-pay. [Confirm receipt/superbill process before adding specifics.]',
  },
  {
    question: 'How do I schedule?',
    answer:
      "Choose a visit in our online booking system. If you're unsure which visit to select, reach out before booking.",
  },
]
