// Per-route search titles and descriptions. Titles stay under ~60 chars,
// descriptions under ~155. SEO.tsx looks up the current path here first.
export const SITE_URL = 'https://www.kpscbse.edu.in';

type Meta = { title: string; description: string };

const M: Record<string, Meta> = {
  '/': {
    title: 'CBSE School in Yelahanka, Bengaluru | Karnataka Public School',
    description: 'Karnataka Public School is a co-ed CBSE school in Chokkanahalli, Hegde Nagar, Yelahanka. Pre-Nursery to Class 10 since 2005. Admissions open for 2027–2028.',
  },
  '/about': {
    title: 'About Karnataka Public School, Yelahanka | Since 2005',
    description: 'Learn about Karnataka Public School, a CBSE school on Hegde Nagar Main Road, Bengaluru, run by Akola Education Society since 2005.',
  },
  '/about/philosophy': {
    title: 'Our Philosophy | Karnataka Public School, Bengaluru',
    description: 'The values and teaching philosophy behind Karnataka Public School, a CBSE school in Yelahanka, North Bengaluru.',
  },
  '/about/vision-mission': {
    title: 'Vision & Mission | Karnataka Public School',
    description: 'The vision and mission guiding Karnataka Public School, a co-ed CBSE school in Hegde Nagar, Yelahanka.',
  },
  '/about/directors-speak': {
    title: 'Management & Directors | Karnataka Public School',
    description: 'A message from the management and board of directors of Karnataka Public School, Chokkanahalli, Bengaluru.',
  },
  '/about/principals-message': {
    title: "Principal's Message | Karnataka Public School",
    description: 'A letter from the Principal of Karnataka Public School, CBSE school in Yelahanka, to parents and students.',
  },
  '/about/faculty': {
    title: 'Our Teachers & Faculty | Karnataka Public School',
    description: 'Meet the qualified, experienced teachers at Karnataka Public School, a CBSE school in Hegde Nagar, Bengaluru.',
  },
  '/about/why-kps': {
    title: 'Why Choose KPS? | CBSE School in Hegde Nagar, Yelahanka',
    description: 'Why parents in Yelahanka, Hegde Nagar and Jakkur choose Karnataka Public School: academics, 2-acre campus, sports and care.',
  },
  '/academics': {
    title: 'Academics | CBSE Curriculum at Karnataka Public School',
    description: 'CBSE academics from Pre-Nursery to Class 10 at Karnataka Public School, Yelahanka: curriculum, assessment, library and results.',
  },
  '/academics/overview': {
    title: 'Academics Overview | Karnataka Public School',
    description: 'How learning is organised at Karnataka Public School, from pre-primary through CBSE Class 10.',
  },
  '/academics/curriculum': {
    title: 'CBSE Curriculum, Pre-Nursery to Class 10 | KPS Bengaluru',
    description: 'The CBSE curriculum at Karnataka Public School, Yelahanka: subjects and approach for pre-primary, primary, middle and secondary.',
  },
  '/academics/assessment': {
    title: 'Assessment & Exams | Karnataka Public School',
    description: 'How students are assessed at Karnataka Public School under CBSE guidelines: periodic tests, term exams and report cards.',
  },
  '/academics/holidays': {
    title: 'Holiday Calendar | Karnataka Public School, Bengaluru',
    description: 'The academic year holiday calendar for Karnataka Public School, CBSE school in Yelahanka, Bengaluru.',
  },
  '/academics/library': {
    title: 'School Library | Karnataka Public School',
    description: 'The library at Karnataka Public School, Yelahanka: books, reading programmes and resources for every class.',
  },
  '/academics/results': {
    title: 'CBSE Class 10 Results & Toppers | Karnataka Public School',
    description: 'CBSE Class 10 board results and toppers at Karnataka Public School, Hegde Nagar, Yelahanka, Bengaluru.',
  },
  '/infrastructure': {
    title: 'Campus & Infrastructure | Karnataka Public School',
    description: 'The 2-acre campus of Karnataka Public School in Chokkanahalli: classrooms, labs, sports, transport and safety.',
  },
  '/infrastructure/campus': {
    title: '2-Acre School Campus in Yelahanka | Karnataka Public School',
    description: 'Tour the Karnataka Public School campus on Hegde Nagar Main Road: smart classrooms, labs, playgrounds and more.',
  },
  '/infrastructure/details': {
    title: 'Facilities & Labs | Karnataka Public School',
    description: 'Science and computer labs, smart classrooms and facilities at Karnataka Public School, Bengaluru.',
  },
  '/infrastructure/lp': {
    title: 'Learning Programme | Karnataka Public School',
    description: 'The learning programme and enrichment offered at Karnataka Public School, CBSE school in Yelahanka.',
  },
  '/infrastructure/transport': {
    title: 'School Bus Transport, Yelahanka & Hegde Nagar | KPS',
    description: 'School bus transport at Karnataka Public School covering Hegde Nagar, Chokkanahalli, Yelahanka, Jakkur and Thanisandra.',
  },
  '/infrastructure/security': {
    title: 'Safety & Security | Karnataka Public School',
    description: 'How Karnataka Public School keeps students safe: CCTV, controlled entry, trained staff and transport safety.',
  },
  '/infrastructure/wellness': {
    title: 'Health & Wellness | Karnataka Public School',
    description: 'Student health, counselling and wellness support at Karnataka Public School, Yelahanka, Bengaluru.',
  },
  '/school': {
    title: 'School Life | Karnataka Public School, Yelahanka',
    description: 'Daily life at Karnataka Public School: timings, code of conduct, uniform and school kit.',
  },
  '/school/timings': {
    title: 'School Timings | Karnataka Public School',
    description: 'School timings for pre-primary, primary and secondary classes at Karnataka Public School, Bengaluru.',
  },
  '/school/conduct': {
    title: 'Code of Conduct | Karnataka Public School',
    description: 'The student code of conduct and school rules at Karnataka Public School, CBSE school in Yelahanka.',
  },
  '/school/uniform': {
    title: 'School Uniform | Karnataka Public School',
    description: 'Uniform guidelines for every class at Karnataka Public School, Hegde Nagar, Bengaluru.',
  },
  '/school/kit': {
    title: 'School Kit & Books | Karnataka Public School',
    description: 'Books, stationery and school kit information for parents at Karnataka Public School, Yelahanka.',
  },
  '/media': {
    title: 'Media, News & Gallery | Karnataka Public School',
    description: 'News, events and photo gallery from Karnataka Public School, CBSE school in Yelahanka, Bengaluru.',
  },
  '/media/gallery': {
    title: 'Photo Gallery | Karnataka Public School, Bengaluru',
    description: 'Photos of campus life, events, sports and celebrations at Karnataka Public School, Yelahanka.',
  },
  '/media/news': {
    title: 'School News & Events | Karnataka Public School',
    description: 'Latest news, events and announcements from Karnataka Public School, Hegde Nagar, Bengaluru.',
  },
  '/admissions': {
    title: 'Admissions 2027–2028 | CBSE School in Yelahanka | KPS',
    description: 'Admissions open for 2027–2028 at Karnataka Public School, Yelahanka for Pre-Nursery to Class 10. See the process, FAQs and apply online.',
  },
  '/admissions/process': {
    title: 'Admission Process 2027–2028 | Karnataka Public School',
    description: 'Step-by-step admission process, eligibility and documents for Academic Year 2027–2028 at Karnataka Public School, Bengaluru.',
  },
  '/admissions/faqs': {
    title: 'Admission FAQs | Karnataka Public School, Yelahanka',
    description: 'Answers to common questions from parents about admissions, age criteria, transport and fees at Karnataka Public School.',
  },
  '/achievements': {
    title: 'Achievements | Karnataka Public School',
    description: 'Awards, CBSE results, sports and co-curricular achievements of Karnataka Public School students.',
  },
  '/achievements/awards': {
    title: 'School Awards & Recognition | Karnataka Public School',
    description: 'National awards and recognition earned by Karnataka Public School, CBSE school in Yelahanka, Bengaluru.',
  },
  '/achievements/results': {
    title: 'CBSE Board Results | Karnataka Public School',
    description: 'CBSE Class 10 board results and toppers at Karnataka Public School, Hegde Nagar, Bengaluru.',
  },
  '/achievements/co-curricular': {
    title: 'Co-Curricular Activities | Karnataka Public School',
    description: 'Clubs, arts, competitions and co-curricular achievements at Karnataka Public School, Yelahanka.',
  },
  '/achievements/sports': {
    title: 'Sports & Championships | Karnataka Public School',
    description: 'Sports facilities, coaching and inter-school championship wins at Karnataka Public School, Bengaluru.',
  },
  '/careers': {
    title: 'Teaching Jobs in Yelahanka | Careers at KPS',
    description: 'Teaching and staff vacancies at Karnataka Public School, CBSE school in Hegde Nagar, Yelahanka, Bengaluru.',
  },
  '/contact': {
    title: 'Contact & Directions | Karnataka Public School, Yelahanka',
    description: 'Visit Karnataka Public School at 22/1 Chokkanahalli, Hegde Nagar Main Road, Bengaluru 560064. Call 9071887788.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Karnataka Public School',
    description: 'How Karnataka Public School, Bengaluru collects and uses personal data from enquiries and admissions.',
  },
  '/terms': {
    title: 'Terms of Service | Karnataka Public School',
    description: 'Terms of use for the Karnataka Public School, Bengaluru website.',
  },
};

// Duplicate routes share their canonical page's metadata and canonical URL.
export const CANONICAL_ALIAS: Record<string, string> = {
  '/about/us': '/about',
  '/infrastructure/overview': '/infrastructure',
  '/campus': '/infrastructure/campus',
  '/curriculum': '/academics/curriculum',
  '/assessment': '/academics/assessment',
  '/library': '/academics/library',
  '/achievements/results': '/academics/results',
};

export const getRouteMeta = (path: string): Meta | undefined => {
  const clean = path !== '/' ? path.replace(/\/+$/, '') : path;
  return M[CANONICAL_ALIAS[clean] ?? clean] ?? M[clean];
};

export const canonicalPath = (path: string): string => {
  const clean = path !== '/' ? path.replace(/\/+$/, '') : path;
  return CANONICAL_ALIAS[clean] ?? clean;
};
