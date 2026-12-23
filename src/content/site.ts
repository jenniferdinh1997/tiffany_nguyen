// Shared copy and settings used across multiple pages.
// Edit the words here and every page that uses them updates.
// Copy follows the Kör Body Website Copy Guide (revised). Bracketed text is a placeholder to confirm.

export interface NavItem {
  label: string
  to: string
}

export interface PhotoInfo {
  src: string
  alt: string
  /** Optional crop focus (CSS object-position), e.g. "center 75%" to show more of the lower part. */
  position?: string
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
  /** The certifying organization's website, where visitors can learn more. */
  url: string
  /** One short sentence on what the certification is. */
  description: string
  /** Who runs the certification, shown in the link line. */
  source: string
}

export interface Testimonial {
  /** The patient's words. Separate paragraphs with a blank line. */
  quote: string
  /** Optional. Leave out to show the quote without a name. */
  author?: string
}

export interface Faq {
  question: string
  answer: string
}

export interface Pillar {
  name: string
  /** Optional small note shown after the name in a lighter color, e.g. "(Static / Dynamic)". */
  note?: string
  text: string
  photo?: PhotoInfo
  /** Short check-mark points shown under the description on the Our Care page. */
  benefits?: string[]
}

// The main call to action, used on every booking button.
export const BOOK_LABEL = 'Book Your Experience'

// Where every booking button goes: Dr. Tiffany's JaneApp booking page (opens in a new tab).
export const BOOKING_URL = 'https://thechiropractiff.janeapp.com/#staff_member/1'

// Link to the VoyageLA article.
export const FEATURE_URL: string | null =
  'https://voyagela.com/interview/conversations-with-dr-tiffany-nguyen-dc/'

// Link for "Read more reviews" (e.g. your Google reviews page). The button stays hidden until set.
export const REVIEWS_URL: string | null = null

export const INSTAGRAM_HANDLE = 'thechiropractiff'
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`

// Location and contact details. Replace the bracketed placeholders once they are verified.
export const PRACTICE_NAME = 'Kör Body Chiropractic & Wellness'
export const OFFICE_ADDRESS = '10900 Warner Ave Ste 124, Fountain Valley, CA 92708'
export const OFFICE_HOURS = '[Approved business hours]'
export const OFFICE_EMAIL = '[Business email]'
export const OFFICE_PHONE = '[Business phone]'
// Google Maps search for the office address, used by "Get directions" buttons.
export const MAPS_URL: string | null = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(OFFICE_ADDRESS)}`

export const navLinks: NavItem[] = [
  { label: 'About', to: '/about' },
  { label: 'Our Care', to: '/our-care' },
  { label: 'New Patients', to: '/new-patients' },
  { label: 'Contact', to: '/contact' },
]

export const footerLinks: NavItem[] = [{ label: 'Home', to: '/' }, ...navLinks]

// "Care that takes the time to understand you." The one-on-one patient experience.
export const careSteps: Step[] = [
  {
    number: '01',
    name: 'Listen',
    title: 'We start by listening.',
    text: 'We take the time to understand your concerns, lifestyle, health history and personal goals.',
  },
  {
    number: '02',
    name: 'Understand',
    title: 'We look at the whole picture.',
    photo: {
      src: '/images/low-back-adjustment.webp',
      alt: "Dr. Tiffany assessing a patient's lower back",
    },
    text: 'Through an individualized assessment, we explore factors that may be contributing to your symptoms or movement limitations and discuss our findings with you.',
  },
  {
    number: '03',
    name: 'Care',
    title: 'Care tailored to you.',
    photo: {
      src: '/images/muscle-scraping.webp',
      alt: "Instrument-assisted soft tissue work on a patient's lower back",
    },
    text: 'We tailor treatment to your needs, combining appropriate hands-on techniques and movement-based care.',
  },
  {
    number: '04',
    name: 'Empower',
    title: 'Tools for life beyond the visit.',
    text: 'We share practical strategies and education to help you better understand and care for your body beyond your appointment.',
  },
]

// "A whole-body approach to chiropractic care." Parts of one plan, not separate appointments.
export const modalities: Pillar[] = [
  {
    name: 'Chiropractic adjustments',
    text: 'High-velocity, controlled thrusting force applied to joints to improve mechanics and restrictions.',
    photo: {
      src: '/images/neck-adjustment.webp',
      alt: "Dr. Tiffany adjusting a patient's neck",
      position: 'center 72%',
    },
    benefits: [
      'Restores joint mobility',
      'Pain relief and improved function',
      'Better posture and movement quality',
    ],
  },
  {
    name: 'Soft tissue therapy',
    text: 'Targeted hands-on techniques to address muscular tension, discomfort and movement restrictions.',
    photo: {
      src: '/images/low-back-adjustment.webp',
      alt: 'Hands-on soft tissue work on the lower back',
    },
    benefits: [
      'Helps release muscle tension',
      'Eases tightness and discomfort',
      'Supports range of motion',
    ],
  },
  {
    name: 'Cupping therapy',
    note: '(Static / Dynamic)',
    text: 'Suction therapy uses glass, silicone, or plastic cups placed on skin to create negative pressure.',
    photo: { src: '/images/cupping.webp', alt: "Cupping therapy on a patient's lower back" },
    benefits: [
      'Breaks up adhesions and restrictions',
      'Reduced muscle tension',
      'Speeds up healing and recovery process',
      'Pain relief',
      'Improved mobility',
    ],
  },
  {
    name: 'Instrument-assisted soft tissue mobilization',
    text: 'Uses specialized stainless steel instruments to apply controlled microtrauma to soft tissue, triggering the body’s healing response.',
    photo: {
      src: '/images/muscle-scraping.webp',
      alt: 'Instrument-assisted soft tissue mobilization on the lower back',
    },
    benefits: [
      'Breaks up scar tissue',
      'Improves tissue quality and mobility',
      'Faster recovery from injury',
      'Reduced chronic pain',
    ],
  },
  {
    name: 'Mobility and corrective exercises',
    text: 'Targeted, progressive exercises designed to address specific dysfunctions and imbalances.',
    photo: {
      src: '/images/shoulder-assessment.webp',
      alt: "Dr. Tiffany checking a seated patient's shoulder and neck movement",
      position: 'center 45%',
    },
    benefits: [
      'Prevents re-injury and recurrence',
      'Sustainable, long-term results',
      'Improves confidence in movement',
    ],
  },
  {
    name: 'Kinesiology taping',
    text: 'A supportive technique that may be incorporated into your care based on your individual needs and activities.',
    benefits: [
      'Offers support during activity',
      'Supports comfort as you move',
      'Keeps your full range of motion',
    ],
  },
  {
    name: 'Prenatal chiropractic care',
    text: 'Individualized care that considers the physical changes, comfort and movement needs of the body throughout pregnancy.',
    benefits: [
      'Care adapted to each stage of pregnancy',
      'Helps ease pregnancy-related discomfort',
      'Supports posture as your body changes',
    ],
  },
]

// "Care for every chapter of life."
export const audiences: string[] = [
  'Desk workers navigating the physical demands of prolonged sitting.',
  'Beauty professionals who spend hours in repetitive or sustained positions.',
  'Active individuals looking to support their movement and physical well-being.',
  'Expecting mothers navigating the physical changes of pregnancy.',
  'Parents balancing the demands of caring for themselves and their families.',
  'Anyone experiencing everyday stiffness, discomfort or movement limitations.',
]

// "What we treat": Dr. Tiffany's conditions list from the original site.
export const conditions: string[] = [
  'Back pain',
  'Neck pain',
  'Shoulder pain',
  'Hip pain',
  'Knee pain',
  'Sciatica',
  'Disc-related conditions',
  'Headaches & migraines',
  'Muscle tension',
  'Mobility restrictions',
  'Sports injuries',
  'Ankle sprains & strains',
  "Tennis & golfer's elbow",
  'Carpal tunnel',
  'Osteoarthritis',
  'Prenatal & postpartum care',
  'Recovery & rehabilitation',
]

// "The meaning behind Kör Body."
export const meaning: Pillar[] = [
  {
    name: 'Wholeness',
    text: 'Inspired by the symbolism of a circle, Kör represents wholeness, interconnectedness and the importance of seeing the body beyond its individual parts.',
  },
  {
    name: 'Strength',
    text: 'The connection between Kör and “core” reflects our appreciation for movement, stability, strength and rehabilitation. We encourage you to take an active role in your physical well-being.',
  },
  {
    name: 'Connection',
    text: 'At the core of our practice is you. Your experiences, goals, concerns and individual needs guide the care we provide.',
  },
  {
    name: 'Body',
    text: 'Body represents our passion for hands-on care, movement and developing a deeper understanding of the body that carries us through life.',
  },
]

// "The values at our core."
export const values: Pillar[] = [
  {
    name: 'Compassion',
    text: 'We see the person beyond their symptoms and honor the individuality of every patient’s experience.',
  },
  {
    name: 'Intention',
    text: 'From the way we listen to the way we provide care, every part of your experience has a purpose.',
  },
  {
    name: 'Education',
    text: 'Understanding your body is an important step toward developing confidence in it.',
  },
  {
    name: 'Movement',
    text: 'We support physical capabilities and encourage an active role in your own well-being.',
  },
  {
    name: 'Connection',
    text: 'We strive to create a welcoming environment built on trust, respect, communication and collaboration.',
  },
  {
    name: 'Growth',
    text: 'Every journey is different. We celebrate progress, encourage curiosity and embrace the process of becoming more capable.',
  },
]

// Only verified credentials belong here.
export const credentials: Credential[] = [
  {
    title: 'Webster Technique',
    description:
      'A specific chiropractic analysis and adjustment that supports pelvic balance and function, commonly used throughout pregnancy.',
    source: 'ICPA',
    url: 'https://icpa4kids.com/',
  },
  {
    title: 'Functional Range Conditioning',
    description:
      'A joint training system for building mobility, strength and control, so you can actively use your full range of motion.',
    source: 'Functional Anatomy Seminars',
    url: 'https://functionalanatomyseminars.com/',
  },
]

// Approved patient testimonials only, with permission. The section stays hidden while this is empty.
export const testimonials: Testimonial[] = [
  {
    quote:
      'Dr. Tiffany is the absolute best! I started seeing her when I was a few months pregnant and was experiencing severe hip pain. I have a history of back and hip pain, pregnant was making it far worse. Under her care within a few treatments I was pain free and feeling better than I had pre pregnancy! She genuinely cares about her patients and tailors all treatments for their health and success. Will be seeing her again!',
  },
  {
    quote: [
      'I recently visited Dr. Tiffany, and I couldn’t be more impressed. She was extremely helpful, knowledgeable, and took the time to thoroughly understand my concerns. Her patient and caring approach made me feel completely at ease throughout the process.',
      'What stood out the most was her passion for her work. It’s clear that she genuinely cares about her patients and is dedicated to helping them feel their best. She explained everything in detail, ensuring that I understood the treatments and their benefits.',
      'Thanks to her expertise, I left feeling better both physically and mentally. I highly recommend Dr. Tiffany to anyone seeking a skilled and compassionate chiropractor!',
    ].join('\n\n'),
  },
  {
    quote:
      'I have gone to Dr. Nguyen numerous of times for my back, neck, and trap issues. I always walk out feeling so relieved! She is attentive to detail and has extraordinary bedside manner. I recommend all my friends to her :)',
  },
  {
    quote:
      'I had a great experience with Tiffany during my appointment. Tiffany demonstrated impressive skill and professionalism while adjusting my back. Her gentle approach and clear explanations made me feel at ease, and I noticed a significant improvement in my discomfort right away. She broke down the details of the procedure and explained everything she was doing, so I felt informed and comfortable throughout. I highly recommend her for anyone seeking quality chiropractic care.',
  },
  {
    quote:
      'I’ve had a great experience with Tiffany. She’s knowledgeable, professional, and really takes the time to listen. She’s super easy to talk to. I never felt rushed at my appointments. My body feels so much better since starting my treatment. Highly recommend!',
  },
  {
    quote:
      'I have a shoulder injury and need to go through therapy. I tried acupuncture, cortisone shot and have seen other professionals but it did not help much with my pain. I still couldn’t lift my hand or move. So, I went to see a chiropractor and her name is Tiffany. My first time seeing her, I really like her. She was very professional and she listened to me and paid attention to how I felt and wants to help me feel better. Since I have seen Tiffany I feel a lot better now, I am able to lift my hand and move without as much pain as before, thanks to Tiffany. I would highly recommend her to anyone. Don’t hesitate to see her if you have any injuries.',
  },
  {
    quote:
      'I always feel amazing after my treatments with Tiffany. I’ve never had anyone like Tiffany treat me in the way that she does before. She is so different and incredibly skilled. Tiffany spends so much time with me and puts in so much effort into making sure I feel my best. She goes the extra mile for her patients. I honestly wish I was able to be treated by her more often.',
  },
  {
    quote:
      'My treatments with Tiffany was amazing! Tiffany is knowledgeable in her field and I can tell she truly has a passion for chiropractic practice. She made sure I was comfortable with the intensity of pressures before applying more. She also provided me with stretches I can do at home to help relieve the pain.',
  },
  {
    quote:
      'This was my first time seeing Tiffany and I can’t express how much of a difference it has made in my life! For my first visit, I felt welcomed and heard. Tiffany took the time to really understand my concerns and created tailored treatment plan for me. The level of professionalism and knowledge shown is outstanding.',
  },
  {
    quote:
      'I had a headache, neck pain, and back pain that wouldn’t go away due to my work as a dental assistant. I sit at a desk and bend my neck and back a lot. I made an appointment with Dr. Tiffany. From the start, she really listened to all of my concerns and made me feel heard. Throughout the physical examinations, she was always both professional and reassuring. Dr. Tiffany was dedicated in explaining the exercises and made sure that I understood the treatments. She always made sure that I was comfortable every step of the way. My muscles felt so relaxed after her treatments on me. She’s so patient, knowledgeable, passionate, and gentle to her patients. I can’t recommend her enough.',
  },
  {
    quote:
      'Tiffany is by far the best chiropractor I’ve ever seen. As a woman, I truly appreciate receiving care from someone who understands the female body so well. She’s incredibly gentle and patient during treatments, always taking the time to address my muscle tension thoroughly. After each adjustment, I feel like a completely different person. Her work is that transformative. She also created a tailored treatment plan for me, along with exercises to help maintain my progress and keep my body in balance. I love how she consistently follows up with me, ensuring I’m doing well and offering support when needed.',
  },
  {
    quote:
      'Tiffany is the best!! She is so sweet and treated my body with great work! She did cupping, manual release therapies with the right pressure and her adjustments are very great. My body felt so relaxed and better. I need to see her more often!!!!!',
  },
  {
    quote:
      'I have a shoulder injury from my work. I have seen many professionals for physical therapy, acupuncture and had a cortisone shot with other as well but it didn’t help much with my injury. I went to see Tiffany for the first visit, I like how she is very professional. For example, she listened to me about my injury and pain and she focused on working on that area. Since then I only see her and will continue to see her in the future if I need too. I would recommend Tiffany to anyone if you have any injuries.',
  },
]

// Answers use only confirmed details. Pricing, visit lengths and policies are added once confirmed.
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
    answer: 'Kör Body is a private-pay practice.',
  },
  {
    question: 'How do I schedule?',
    answer:
      "Choose a visit in our online booking system. If you're unsure which visit to select, reach out before booking.",
  },
]
