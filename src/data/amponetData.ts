import serviceWebDevImg from '../assets/images/service_web_dev_1797419274830.jpg';
import serviceMobileAppImg from '../assets/images/service_mobile_app_1797419275244.jpg';
import serviceBlogWebImg from '../assets/images/service_blog_web_1797419275331.jpg';
import serviceItSupportImg from '../assets/images/service_it_support_1797419276249.jpg';
import serviceGraphicDesignImg from '../assets/images/service_graphic_design_1797419276427.jpg';
import serviceSoftwareDevImg from '../assets/images/service_software_dev_1797641042539.jpg';
import gordonFlyerImg from '../assets/images/gordon_flyer_polished_portrait_1797642448892.jpg';

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  tags: string;
  icon: 'globe' | 'smartphone' | 'file-text' | 'code' | 'wrench' | 'palette';
  image: string;
  imageAlt: string;
}

export interface VoucherTier {
  duration: string;
  price: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FeedbackItem {
  quote: string;
  body: string;
  author: string;
}

export interface PolicySection {
  heading: string;
  text: string;
}

export const AMPONET_ASSETS = {
  logo: '/assets/gordon/gordon-logo.png',
  flyer: gordonFlyerImg,
};

export const AMPONET_CONTACT = {
  whatsappUrl: 'https://wa.me/233556535797',
  whatsappNumber: '055 653 5797',
  whatsappDisplay: '055 653 5797 · WhatsApp',
  phones: [{ label: '055 653 5797', href: 'tel:+233556535797' }],
  email: 'gordonkodji43@gmail.com',
  locationTitle: 'GORDON DIGITAL · KOFORIDUA',
  locationPlace: 'Koforidua, Eastern Region, Ghana',
};

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Stunning Website Development',
    description:
      'Custom, fast, and responsive websites crafted for businesses, brands, and organizations—built to look sharp and convert visitors on desktop and mobile.',
    tags: 'CUSTOM WEB DESIGN & CODE',
    icon: 'globe',
    image: serviceWebDevImg,
    imageAlt: 'Laptop displaying a responsive modern website layout',
  },
  {
    number: '02',
    title: 'Mobile App Application',
    description:
      'User-friendly Android and iOS mobile applications engineered for smooth everyday performance, intuitive navigation, and dependable real-world use.',
    tags: 'IOS & ANDROID APPS',
    icon: 'smartphone',
    image: serviceMobileAppImg,
    imageAlt: 'Hand holding a smartphone running a clean mobile application',
  },
  {
    number: '03',
    title: 'Blog Websites',
    description:
      'Clean, fast-loading editorial and blog platforms structured for effortless publishing, readable typography, and strong search engine visibility.',
    tags: 'CONTENT & PUBLISHING',
    icon: 'file-text',
    image: serviceBlogWebImg,
    imageAlt: 'Laptop showing a structured blog and editorial publishing website',
  },
  {
    number: '04',
    title: 'Software & System Development',
    description:
      'Custom desktop, web-based, and business management software engineered to streamline workflows, automate operations, and scale reliably with your organization.',
    tags: 'CUSTOM SOFTWARE & SYSTEMS',
    icon: 'code',
    image: serviceSoftwareDevImg,
    imageAlt: 'Laptop and wide monitor displaying custom software architecture diagrams and a business system dashboard',
  },
  {
    number: '05',
    title: 'IT Support & Maintenance',
    description:
      'Hands-on computer diagnostics, hardware repairs, software setup, network configuration, and dependable ongoing IT maintenance for homes and offices.',
    tags: 'SUPPORT, REPAIRS & MAINTENANCE',
    icon: 'wrench',
    image: serviceItSupportImg,
    imageAlt: 'IT support workstation with diagnostic laptop and organized network switches',
  },
  {
    number: '06',
    title: 'Graphic Designer',
    description:
      'Distinctive flyers, logos, brand identities, and social media visuals designed to communicate your message clearly and stand out everywhere.',
    tags: 'FLYERS, LOGOS & BRANDING',
    icon: 'palette',
    image: serviceGraphicDesignImg,
    imageAlt: 'Designer desk with monitor showing brand logo and poster grids',
  },
];

export const VOUCHER_TIERS: VoucherTier[] = [
  { duration: 'Websites & Blogs', price: 'Custom Build' },
  { duration: 'Mobile Apps', price: 'iOS & Android' },
  { duration: 'Software & System Development', price: 'Custom Build' },
  { duration: 'IT Support & Maintenance', price: 'Same-Day Fix' },
  { duration: 'Graphic Design', price: 'Fast Turnaround' },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What does Gordon Digital do?',
    answer:
      'Gordon Digital is a creative technology and IT partner based in Koforidua—building custom websites, blog platforms, mobile apps, and software & system development solutions alongside reliable IT support & maintenance and graphic design.',
  },
  {
    question: 'How do I start a website, app, software, design, or IT request?',
    answer:
      'Message Gordon Digital on WhatsApp (055 653 5797) and share what you need—whether a business website, mobile app, blog, custom software or system, logo or flyer design, or IT support & maintenance. We confirm your project scope, turnaround time, and quote before starting.',
  },
  {
    question: 'What is included in the monthly retainer plan?',
    answer:
      'Our Monthly Digital & IT Care plan gives businesses ongoing website and software maintenance, content updates, backups, IT support & maintenance, and priority graphic design support with flexible monthly billing.',
  },
  {
    question: 'How do I order or pay for a Gordon Digital service?',
    answer:
      'Once we agree on your project deliverables or IT support & maintenance scope on WhatsApp (055 653 5797), we send a clear project breakdown or digital invoice so you can pay conveniently via Mobile Money (MTN MoMo, Telecel Cash, AT Money) or bank transfer.',
  },
  {
    question: 'How do I get support, revisions, or repairs after delivery?',
    answer:
      'Message Gordon Digital on WhatsApp at 055 653 5797 anytime you need design revisions, website or software updates, or urgent IT support & maintenance. Never share private account passwords over chat unless guided securely.',
  },
];

export const FEEDBACK_ITEMS: FeedbackItem[] = [
  {
    quote: 'Sharp websites and dependable IT work!',
    body: 'Gordon Digital delivered a clean, responsive website and consistent IT support for our operations. Everything runs fast, looks professional, and follow-up on WhatsApp is always quick.',
    author: 'Emmanuel Appong — Business Owner, Amponet Technologies & NIA ATEO (Koforidua, Yaw Kyerema)',
  },
  {
    quote: 'Strong digital presence for our brand',
    body: 'From clean branding visuals to our online presence, Gordon Digital captured what Reindolf Trucks and Trailers stands for—reliable delivery, clear communication, and practical tech solutions.',
    author: 'Reindolf-Otu Acquah — CEO of Reindolf Trucks and Trailers & NIA DRO (Koforidua, Ghana)',
  },
  {
    quote: 'Professional design with fast turnaround',
    body: 'Whether it is crisp graphic design, digital layouts, or dependable systems support, Gordon Digital handles every request with care, clarity, and professionalism.',
    author: 'Cecilia Ampong — NIA CFO Commissioner (Koforidua)',
  },
  {
    quote: 'Our go-to partner for design and systems',
    body: 'For Best Buy Computers, working with Gordon Digital on promotional flyers, blog updates, and computer systems support has made daily business smoother and brought in more customers.',
    author: 'Madam Dorcas — Business Owner of Best Buy Computers (Koforidua)',
  },
  {
    quote: 'Fast, creative, and dependable tech support',
    body: 'Gordon Digital brings mobile app development, clean web design, and hands-on IT troubleshooting together in one place. Whenever an urgent fix or design comes up, they deliver on time.',
    author: 'Bright Doglo — NIA AAO',
  },
];

export const PRIVACY_POLICY = {
  title: 'Privacy policy',
  intro: 'A clear explanation of privacy on this information-only website.',
  lastUpdated: 'Last updated: 18 December 2026',
  sections: [
    {
      heading: 'Information collected on this website',
      text: 'This website introduces Gordon Digital services in website development, mobile apps, blog platforms, software & system development, IT support & maintenance, and graphic design. It has no user accounts, checkout forms, or direct payment processing. We do not collect your personal or payment details directly through this website.',
    },
    {
      heading: 'Technical information',
      text: 'The hosting infrastructure may process basic technical information such as IP addresses, browser metadata, and request logs to deliver and protect the website reliably.',
    },
    {
      heading: 'Cookies and external resources',
      text: 'This website does not use advertising trackers. Typography and visual assets may load from external resource providers, which receive standard technical request headers needed to deliver those files.',
    },
    {
      heading: 'Enquiries and project files',
      text: 'Messages, design briefs, or project materials you share when contacting Gordon Digital via WhatsApp (055 653 5797), phone, or email (gordonkodji43@gmail.com) are used solely to scope, build, and support your project.',
    },
    {
      heading: 'Privacy enquiries and updates',
      text: 'For any privacy questions, reach Gordon Digital on WhatsApp at 055 653 5797 or email gordonkodji43@gmail.com. This policy may be updated periodically as our services grow.',
    },
  ] satisfies PolicySection[],
};

export const TERMS_OF_SERVICE = {
  title: 'Website terms',
  intro: 'What to know when exploring Gordon Digital online.',
  lastUpdated: 'Last updated: 18 December 2026',
  sections: [
    {
      heading: 'About this website',
      text: 'Gordon Digital is a creative technology and IT service provider in Koforidua offering website development, blog websites, mobile apps, software & system development, IT support & maintenance, and graphic design. Viewing this website does not create a formal project contract.',
    },
    {
      heading: 'Project scope and pricing',
      text: 'Exact project timelines, deliverables, revisions, and quotes—whether for a Monthly Retainer or a Single Project & Fast Service—are agreed directly with Gordon Digital before work begins.',
    },
    {
      heading: 'Quotes, invoices, and payments',
      text: 'This website accepts no automated online checkout. All project quotes, milestones, and invoices are shared directly via WhatsApp (055 653 5797) or email (gordonkodji43@gmail.com) and settled via Mobile Money or bank transfer.',
    },
    {
      heading: 'Intellectual property and usage',
      text: 'Upon agreed project completion and final settlement, deliverables such as custom websites, graphics, or app builds are transferred or licensed to you according to your agreed project brief.',
    },
    {
      heading: 'Responsible use',
      text: 'Use this website for lawful purposes. Do not attempt to disrupt its operation or copy branding assets without permission.',
    },
    {
      heading: 'Questions',
      text: 'Raise any questions with Gordon Digital on WhatsApp at 055 653 5797 or by email at gordonkodji43@gmail.com.',
    },
  ] satisfies PolicySection[],
};

export const DELIVERY_REFUND_POLICY = {
  title: 'Delivery & Refund Policy',
  intro:
    'How Gordon Digital delivers websites, apps, software, graphic design, IT support & maintenance, and monthly retainers, and how cancellations work.',
  lastUpdated: 'Last updated: 18 December 2026',
  sections: [
    {
      heading: '1. Project & Design Delivery Timelines',
      text: 'Graphic design assets (flyers, logos, branding kits) are typically delivered digitally via high-resolution downloads on WhatsApp or email within agreed fast-turnaround windows. Websites, blog platforms, mobile apps, and custom software & systems are delivered in milestone previews before final launch and handover.',
    },
    {
      heading: '2. IT Support & Maintenance and Monthly Retainers',
      text: 'On-demand IT support & maintenance diagnostics are scheduled in Koforidua based on fault assessment. Monthly Digital & IT Care plans provide ongoing maintenance, content updates, backups, and support throughout each active billing month.',
    },
  ] satisfies PolicySection[],
  refundBullets: [
    {
      label: 'Cancellations Before Work Starts:',
      text: 'If a project or design booking is cancelled before work has commenced, any upfront deposit is refundable in full via Mobile Money or bank transfer within 3 to 5 business days.',
    },
    {
      label: 'In-Progress Projects & Revisions:',
      text: 'Once design drafts, development milestones, or IT diagnostics have started, deposits cover completed work and time allocated. Agreed revision rounds are included to ensure you are satisfied with the final output.',
    },
    {
      label: 'Monthly Retainer Plans:',
      text: 'Monthly care retainers can be paused or cancelled ahead of the next billing cycle via WhatsApp (055 653 5797) or email (gordonkodji43@gmail.com).',
    },
  ],
};
