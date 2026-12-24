
import React, { useRef, useEffect, useState } from 'react';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';
import {
  ArrowRight, BookOpen, Users, Trophy, ShieldCheck,
  GraduationCap, MapPin, Calendar, Star, Play,
  ChevronRight, Microscope, Laptop, Library as LibraryIcon,
  Bus, Video, Radio, Quote, Award, Heart, Phone, Image as ImageIcon,
  Monitor, Camera, Dumbbell, School, Briefcase, Globe, ChevronLeft,
  MessageSquare, Book, Search, Music, Target, Bot, Lightbulb, BarChart3,
  Sparkles
} from 'lucide-react';
import ContactForm from '../components/ContactForm';

const Home: React.FC = () => {
  const alumniScrollRef = useRef<HTMLDivElement>(null);
  const feedbackScrollRef = useRef<HTMLDivElement>(null);
  const galleryFilterScrollRef = useRef<HTMLDivElement>(null);
  const [isAlumniPaused, setIsAlumniPaused] = useState(false);
  const [isFeedbackPaused, setIsFeedbackPaused] = useState(false);

  const categories = [
    'All',
    'National Mathematics Day 2026',
    'Aarohan 2026',
    'Karnataka Rajyotsava',
    "Children's Day",
    "Teachers' Day",
    'Independence Day',
    'Investiture Ceremony',
    'Yoga Day',
    'Campus',
    'Events',
    'Sports',
    'Academic',
  ];
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const bgPatternUrl = "/images/bgPatternUrl.png";

  const galleryItems: Array<{ id: number; category: string; tags?: string[]; title: string; url: string }> = [
    { id: 10, category: 'National Mathematics Day 2026', title: 'National Mathematics Day 2026', url: '/images/India is celebrating National Mathematics Day 2026/WhatsApp Image 2026-12-22 at 12.37.21 PM.jpeg' },
    { id: 11, category: 'National Mathematics Day 2026', title: 'National Mathematics Day 2026: Activity Showcase', url: '/images/India is celebrating National Mathematics Day 2026/WhatsApp Image 2026-12-22 at 12.37.21 PM (1).jpeg' },
    { id: 12, category: 'National Mathematics Day 2026', title: 'National Mathematics Day 2026: Student Models', url: '/images/India is celebrating National Mathematics Day 2026/WhatsApp Image 2026-12-22 at 12.37.21 PM (2).jpeg' },
    { id: 13, category: 'National Mathematics Day 2026', title: 'National Mathematics Day 2026: Presentations', url: '/images/India is celebrating National Mathematics Day 2026/WhatsApp Image 2026-12-22 at 12.37.23 PM.jpeg' },
    { id: 14, category: 'National Mathematics Day 2026', title: 'National Mathematics Day 2026: Math Exhibition', url: '/images/India is celebrating National Mathematics Day 2026/WhatsApp Image 2026-12-22 at 12.37.23 PM (1).jpeg' },
    { id: 15, category: 'National Mathematics Day 2026', title: 'National Mathematics Day 2026: Celebrations', url: '/images/India is celebrating National Mathematics Day 2026/WhatsApp Image 2026-12-22 at 12.37.23 PM (2).jpeg' },
    { id: 16, category: 'Aarohan 2026', tags: ['Sports', 'Events'], title: 'AAROHAN 2026: Sports Day', url: '/images/instagram/aarohan-sports-day-2026.jpg' },
    { id: 17, category: 'Yoga Day', tags: ['Sports', 'Events'], title: 'International Yoga Day', url: '/images/instagram/international-yoga-day.jpg' },
    { id: 18, category: 'Karnataka Rajyotsava', tags: ['Events'], title: 'Karnataka Rajyotsava Celebration', url: '/images/instagram/karnataka-rajyotsava-2026.jpg' },
    { id: 19, category: "Children's Day", tags: ['Events'], title: "Children's Day Celebration", url: '/images/instagram/childrens-day-2026.jpg' },
    { id: 22, category: "Teachers' Day", tags: ['Events'], title: "Teachers' Day Celebration", url: '/images/instagram/teachers-day-2026.jpg' },
    { id: 23, category: 'Independence Day', tags: ['Events'], title: 'Independence Day Celebration', url: '/images/instagram/independence-day-2026.jpg' },
    { id: 24, category: 'Investiture Ceremony', tags: ['Events'], title: 'Investiture Ceremony 2026-27', url: '/images/instagram/investiture-ceremony-2026.jpg' },
    { id: 20, category: 'Campus', title: 'Student Life & Campus', url: '/images/instagram/student-life-campus-2026.jpg' },
    { id: 21, category: 'Academic', title: 'Academic & Learning Highlight', url: '/images/instagram/academic-highlight-jul-2026.jpg' },
    { id: 1, category: 'Academic', title: 'Classroom Learning', url: '/images/homeAcademics.JPG' },
    { id: 2, category: 'Events', title: 'Cultural Fest', url: '/images/homeGallery.jpg' },
    { id: 3, category: 'Campus', title: 'School Assembly', url: '/images/homeGallery1.jpg' },
    { id: 4, category: 'Academic', title: 'STEM Workshop', url: '/images/stem_workshop.jpeg' },
    { id: 5, category: 'Sports', title: 'Throwball Champions', url: '/images/Inter-School Throwball Championship.JPG' },
    { id: 6, category: 'Events', title: 'Exhibition Winners', url: '/images/bhavans_exhibition.jpeg' },
    { id: 7, category: 'Academic', title: 'Class 10 Achievers', url: '/images/10thclass.jpeg' },
    { id: 8, category: 'Sports', title: 'Sports Highlights', url: '/images/IMG_9757.JPG' },
    { id: 9, category: 'Campus', title: 'Student Life', url: '/images/home-about-pic.JPG' },
  ];

  const toppers2025 = [
    { name: "Chandu Reddy", stream: "Academic Excellence", badge: "93%", image: "/images/toppers-2025/Chandu Reddy.jpeg" },
    { name: "Himanshu Kumar Sah", stream: "Academic Excellence", badge: "91%", image: "/images/toppers-2025/Himanshu Kamar sah.jpeg" },
    { name: "Rakshitha Shankar", stream: "Academic Excellence", badge: "84%", image: "/images/toppers-2025/Rakshitha Sankar.jpeg" }
  ];

  const filteredItems = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter || item.tags?.includes(activeFilter));

  const scroll = (ref: React.RefObject<HTMLDivElement | null>, direction: 'left' | 'right') => {
    if (ref.current) {
      const { scrollLeft, clientWidth, scrollWidth } = ref.current;
      const scrollAmount = clientWidth / 2;
      let scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      if (scrollTo < 0) scrollTo = scrollWidth;
      if (scrollTo > scrollWidth - clientWidth) scrollTo = 0;

      ref.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    // Reveal Observer for Scroll Animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          // Once it's revealed, stop observing it for performance
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    // Auto-scroll functions
    const autoScroll = (ref: React.RefObject<HTMLDivElement | null>, paused: boolean) => {
      if (paused) return null;
      return setInterval(() => {
        if (ref.current) {
          const { scrollLeft, clientWidth, scrollWidth } = ref.current;
          const maxScroll = scrollWidth - clientWidth;
          if (scrollLeft >= maxScroll - 5) {
            ref.current.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            ref.current.scrollTo({ left: scrollLeft + 320, behavior: 'smooth' });
          }
        }
      }, 3500);
    };

    const alumniInterval = autoScroll(alumniScrollRef, isAlumniPaused);
    const feedbackInterval = autoScroll(feedbackScrollRef, isFeedbackPaused);

    return () => {
      observer.disconnect();
      if (alumniInterval) clearInterval(alumniInterval);
      if (feedbackInterval) clearInterval(feedbackInterval);
    };
  }, [isAlumniPaused, isFeedbackPaused]);

  const alumniData = [
    { name: "Darshan K S", image: "/images/homeAcademics.JPG", school: "Karnataka Public School, Batch 2018", field: "Computer Science & Information Technology", uni: "Manipal Institute of Technology (MIT), Manipal University", loc: "Australia" },
    { name: "Shrujana A", image: "/images/homeAcademics.JPG", school: "Karnataka Public School, Batch 2022", field: "Economics & Commerce", uni: "Mount Carmel College", loc: "India" },
    { name: "Nida Fathima", image: "/images/homeAcademics.JPG", school: "Karnataka Public School, Batch 2007", field: "Engineering & Technology", uni: "RV College of Engineering (RVCE)", loc: "India" },
    { name: "Ashish Ahuja", image: "/images/homeAcademics.JPG", school: "Karnataka Public School, Batch 2020", field: "Engineering & Technology", uni: "Indian Institute of Technology, Kanpur (IIT Kanpur)", loc: "India" },
    { name: "Meera Nair", image: "/images/homeAcademics.JPG", school: "Karnataka Public School, Batch 2014", field: "Public Policy & Law", uni: "National Law School (NLSIU)", loc: "India" }
  ];

  const feedbackData = [
    { name: "Zaara Rumana", grade: "Class 10", image: "/images/Zara Rumana.JPG", text: "My school takes great pride in its vibrant sports culture, giving every student a chance to shine. Through regular competitions and excellent training, our sports program builds discipline, teamwork, and true sportsmanship.", topic: "Sports Culture" },
    { name: "Tejaswi Sagar", grade: "Class 9", image: "/images/Tejaswi Sagar.JPG", text: "I love my school, Karnataka Public School, because it teaches me many new things every day. The teachers are kind and always help us. Our school has a good environment and fun activities. I feel happy and proud to study here because it is like my second home.", topic: "School Environment" },
    { name: "Sannidhi P", grade: "Grade 9", image: "/images/Sannidhi.JPG", text: "My school is a supportive and inspiring place where I discovered my interests and strengths. The teachers and community help me grow both academically and personally.", topic: "Personal Growth" },
    { name: "Suraj", grade: "Grade IX", image: "/images/Suraj.JPG", text: "My school is an auspicious place where we learn values, life lessons, experiences and many more. The school also provides holistic education and sporting facilities.", topic: "Holistic Education" },
    { name: "Vishishta", grade: "Class 10", image: "/images/Vishishta.JPG", text: "The teachers are friendly to approach freely and lively classes are conducted", topic: "Friendly Faculty" },
    { name: "Bindu Shree", grade: "Grade X", image: "/images/Bindushree.JPG", text: "My journey at this school has been truly transformative, shaping me into a confident and motivated individual. I am constantly inspired by our dedicated teachers who go the extra mile to make every lesson engaging and meaningful. The school provides a nurturing and inclusive environment where every student feels a genuine sense of belonging.", topic: "Student Transformation" }
  ];

  const awards = [
    {
      title: "All India Bhavan's School Exhibition",
      org: "First Prize - Water Conservation",
      year: "2026",
      desc: "Our students proudly participated in the All India Bhavan's School Exhibition, competing among 26 schools from Bangalore and 50 schools from Bharatiya Vidya Bhavan’s schools, and emerged as the FIRST PRIZE WINNERS!",
      image: "/images/bhavans_exhibition.jpeg",
      bg: "bg-blue-50"
    },
    {
      title: "India School Merit Award",
      org: "Education Today",
      year: "2023",
      desc: "Ranked No.1 in Co-Curricular Education among India’s Top CBSE Schools. This recognition highlights Karnataka Public School’s strong focus on holistic development through sports, arts, and extracurricular programs.",
      image: "/images/India School Merit Award2023.JPG",
      bg: "bg-orange-50"
    },
    {
      title: "India School Merit Award",
      org: "Holistic Education",
      year: "2023",
      desc: "Recognized among India’s Top CBSE Schools for excellence in holistic education, emphasizing balanced growth through academics, creativity, and life-skills development.",
      image: "/images/India School Merit Award2.JPG",
      bg: "bg-blue-50"
    },
    {
      title: "Best Innovative Curriculum Practices",
      org: "MEGA",
      year: "2022",
      desc: "Awarded by Manipal Educational Global Alliance (MEGA) for implementing innovative teaching methods and modern curriculum strategies that enhance student engagement and practical learning.",
      image: "/images/Best Innovative Curriculum Practices.JPG",
      bg: "bg-green-50"
    },
    {
      title: "ITC WOW Green Award",
      org: "ITC",
      year: "2025",
      desc: "Received the Appreciation Award for outstanding commitment to sustainability, promoting eco-friendly initiatives, recycling programs, and environmental awareness within the school community.",
      image: "/images/ITC WOW Green Award.JPG",
      bg: "bg-yellow-50"
    },
    {
      title: "Inter-School Sports Competition",
      org: "Throwball (Girls)",
      year: "2025",
      desc: "The girls’ throwball team secured Runner-Up position, demonstrating strong teamwork, dedication, and sporting excellence.",
      image: "/images/Inter-School Sports Competition.JPG",
      bg: "bg-red-50"
    },
    {
      title: "Smash League Championship",
      org: "Winners",
      year: "2025",
      desc: "Karnataka Public School achieved First Place in the Smash League Championship, reflecting the school’s active participation and success in competitive sports.",
      image: "/images/Smash League Championship.JPG",
      bg: "bg-purple-50"
    },
    {
      title: "Certificate of Achievement",
      org: "MEGA",
      year: "2022",
      desc: "Recognized by Manipal Educational Global Alliance for excellence in curriculum innovation and leadership in modern K-12 education practices.",
      image: "/images/Certificate of Achievement.JPG",
      bg: "bg-indigo-50"
    },
    {
      title: "India’s Most Prominent Education Award",
      org: "Merit Awards & Market Research",
      year: "2017",
      desc: "Awarded as the Best CBSE School in Bangalore by Merit Awards & Market Research, acknowledging the institution’s outstanding academic performance and quality education.",
      image: "/images/India’s Most Prominent Education Award.JPG",
      bg: "bg-pink-50"
    },
    {
      title: "Oxford Advantage Programme",
      org: "Oxford University Press",
      year: "2024",
      desc: "Karnataka Public School partnered with Oxford University Press to adopt the Oxford Advantage Programme, enhancing teaching quality with global educational resources.",
      image: "/images/Oxford Advantage Programme.JPG",
      bg: "bg-teal-50"
    },
    {
      title: "India’s Activities Excellence Award",
      org: "Education Today",
      year: "2025",
      desc: "Honored for excellence in extracurricular programs that support creativity, leadership, cultural activities, and student talent development.",
      image: "/images/India’s Activities Excellence Award2.JPG",
      bg: "bg-cyan-50"
    },
    {
      title: "India K-12 Awards",
      org: "Bengaluru",
      year: "2025",
      desc: "Recognized for Excellence in Sustainable and Holistic Growth Programs, highlighting the school’s balanced approach to academics, innovation, and student well-being.",
      image: "/images/India K-12 Awards.JPG",
      bg: "bg-emerald-50"
    },
    {
      title: "Certificate of Achievement",
      org: "Education Today",
      year: "2023",
      desc: "Ranked among India’s Top CBSE Schools – Parameter Wise, achieving No.1 position in Co-Curricular Education.",
      image: "/images/Certificate of Achievement.JPG",
      bg: "bg-rose-50"
    },
    {
      title: "Inter-School Throwball Championship",
      org: "Winners",
      year: "2025",
      desc: "The girls’ throwball team secured First Place, showcasing the school’s commitment to sports excellence and student achievement.",
      image: "/images/Inter-School Throwball Championship.JPG",
      bg: "bg-amber-50"
    }
  ];

  return (
    <main className="overflow-hidden relative bg-white">
      <SEO title="Home" />
      {/* Background Pattern Layer */}
      <div
        className="fixed inset-0 z-0 opacity-10 pointer-events-none fixed-bg-pattern"
        style={{
          backgroundImage: `url(${bgPatternUrl})`,
          backgroundRepeat: 'repeat',
          backgroundSize: '500px'
        }}
      />

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden z-10">
        <div className="absolute inset-0">
          <video
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster="/images/homeGallery.jpg"
            title="Karnataka Public School Campus Video"
          >
            <source src="/videos/herovideo.mp4" type="video/mp4" />
            <track kind="captions" srcLang="en" label="English" default />
            Your browser does not support the video tag.
          </video>
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
        <div className="absolute bottom-20 left-0 right-0 px-4 text-center text-white">
          <h1 className="text-3xl md:text-5xl font-serif font-bold drop-shadow-lg">
            CBSE School in Yelahanka, Bengaluru
          </h1>
          <p className="mt-3 text-sm md:text-lg font-medium drop-shadow">
            Pre-Nursery to Class 10 · Hegde Nagar, Chokkanahalli · Since 2005
          </p>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce opacity-50">
          <div className="w-px h-8 bg-white mb-2"></div>
          <span className="text-white text-[9px] uppercase font-bold tracking-widest">Scroll</span>
        </div>
      </section>

      {/* Scrolling Orange Ticker */}
      <div className="orange-ticker h-12 flex items-center relative z-20 shadow-2xl bg-[#E67E00] text-black">
        <div className="animate-marquee flex items-center space-x-20 w-max px-10" style={{ animationDuration: '35s' }}>
          {[1, 2, 3, 4].map(i => (
            <span key={i} className="text-xs font-black uppercase tracking-[0.3em] whitespace-nowrap text-black">
              Admissions open for Academic Year 2026-27. Visit campus for details. • Awarded "Best Infrastructure" by Education World 2023. • Pre-Nursery to Class 10 CBSE Curriculum · Hegde Nagar, Yelahanka.
            </span>
          ))}
        </div>
      </div>

      {/* Action Grid - Sequential Reveal */}
      <section className="py-10 relative z-10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-8 items-stretch">
            <div className="lg:w-3/4 grid grid-cols-1 md:grid-cols-3 gap-8 perspective-3000">
              {[
                { title: 'Admission Process', desc: 'Take the first step to prepare your child for life. Click here to view the application procedure.', link: '/admissions/process', img: '/images/homeAdmission Process.png', bg: 'bg-[#e3f2fd]', border: 'border-[#0d47a1]', text: 'text-[#1a237e]', accent: 'text-[#0d47a1]' },
                { title: 'The Curriculum', desc: 'Thematic or Integrated approach to studying. Introduced in 1995-96, the study is based on themes.', link: '/academics/curriculum', img: '/images/homeCurriculum.png', bg: 'bg-[#fbe9e7]', border: 'border-[#d84315]', text: 'text-[#bf360c]', accent: 'text-[#d84315]' },
                { title: 'Gallery', desc: 'Read and see articles and video clips on Karnataka Public School in the media & publications.', link: '/media/gallery', img: '/images/homeGallery1.jpg', bg: 'bg-[#f1f8e9]', border: 'border-[#558b2f]', text: 'text-[#33691e]', accent: 'text-[#558b2f]' },
              ].map((card, i) => (
                <div key={i} className="reveal card-container flex flex-col h-full preserve-3d" style={{ transitionDelay: `${i * 150}ms` }}>
                  <div className={`${card.bg} rounded-[2.5rem] p-3 pb-0 border-b-[10px] ${card.border} card-3d-hover preserve-3d h-full shadow-2xl flex flex-col group transition-all duration-500`}>
                    <div className="p-3 preserve-3d translate-z-image">
                      <img src={card.img} className="w-full h-56 object-cover rounded-[2rem] shadow-lg group-hover:scale-105 transition-transform duration-700" alt={card.title} />
                    </div>
                    <div className="p-8 pt-4 text-center flex-grow preserve-3d">
                      <h3 className={`text-xl font-black ${card.text} mb-4 leading-tight translate-z-text`}>{card.title}</h3>
                      <p className={`${card.accent} text-[14px] leading-relaxed mb-6 flex-grow font-medium translate-z-text`}>{card.desc}</p>
                      <Link to={card.link} className={`inline-block ${card.accent} font-black text-md underline decoration-2 underline-offset-4 hover:text-primary transition-colors translate-z-text`}>Know More</Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="reveal lg:w-1/4 bg-white rounded-[2.5rem] p-8 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.08)] border border-gray-100 flex flex-col" style={{ transitionDelay: '450ms' }}>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-black text-primary uppercase tracking-[0.2em]">Events</h2>
                <Link to="/media/news" className="text-[9px] text-secondary font-black uppercase tracking-[0.3em] hover:text-primary transition-colors">All</Link>
              </div>
              <div className="space-y-6 flex-grow">
                {[
                  { title: 'National Mathematics Day 2026', cat: 'Events' },
                  { title: 'STEM Workshop', cat: 'Academics' },
                  { title: 'Bhavan\'s Exhibition 1st Prize', cat: 'Achievements' },
                  { title: 'Annual Sports Meet', cat: 'Sports' },
                ].map((event, i) => (
                  <Link key={i} to="/media/news" className="flex gap-4 group cursor-pointer items-center">
                    <div className="shrink-0 w-12 h-12 bg-white rounded-xl shadow-[0_5px_15px_rgba(0,0,0,0.05)] border-b-4 border-secondary/20 group-hover:border-secondary transition-all flex items-center justify-center group-hover:-translate-y-1">
                      <Calendar size={14} className="text-black group-hover:text-secondary transition-colors" />
                    </div>
                    <div className="flex flex-col">
                      <h3 className="text-[13px] font-bold text-primary leading-tight group-hover:text-secondary transition-colors mb-0.5">{event.title}</h3>
                      <span className="text-[8px] font-black text-secondary uppercase tracking-[0.2em]">{event.cat}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Reveal */}
      <section className="reveal py-12 bg-primary text-white relative overflow-hidden shadow-2xl z-10">
        <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2 relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-secondary/20 rounded-full blur-2xl"></div>
              <img src="/images/home-about-pic.JPG" width="800" height="450" loading="lazy" className="rounded-[2rem] shadow-2xl relative z-10 w-full" alt="Director" />
              <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-2xl shadow-2xl z-20 hidden md:block max-w-sm">
                <Quote className="text-secondary mb-3" size={24} />
                <p className="text-black italic text-md leading-relaxed mb-3">"At KPS, we empower future thinkers, innovators, and leaders who will shape the global narrative."</p>
                <p className="text-primary font-black uppercase text-[10px] tracking-widest">Director's Message</p>
              </div>
            </div>
            <div className="lg:w-1/2">
              <p className="text-secondary font-black uppercase tracking-[0.4em] text-xs mb-4">Our Philosophy</p>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-[1.2]">A Tradition of <br /> Innovation.</h2>
              <div className="space-y-4 text-white/70 text-md leading-relaxed">
                <p>Karnataka Public School is designed to nurture curiosity, confidence, and character. We blend strong academic foundations with values based learning, ensuring every child grows into a responsible and capable global citizen.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-secondary"><Users size={24} /></div>
                  <span className="font-bold text-[11px] tracking-widest uppercase">Student Centric Learning</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-secondary"><GraduationCap size={24} /></div>
                  <span className="font-bold text-[11px] tracking-widest uppercase">Qualified & Dedicated Staff</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-secondary"><Heart size={24} /></div>
                  <span className="font-bold text-[11px] tracking-widest uppercase">Holistic Development</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-secondary"><ShieldCheck size={24} /></div>
                  <span className="font-bold text-[11px] tracking-widest uppercase">Safe & Inclusive Environment</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Initiatives Section */}
      <section className="py-24 bg-gray-50 relative z-10">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto mb-16 reveal">
            <p className="text-secondary font-black uppercase tracking-[0.4em] text-xs mb-4">Future Ready</p>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">New Initiatives</h2>
            <p className="text-xl text-black/70 font-medium">Transforming Education for Tomorrow!</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Sports Excellence for All",
                desc: "Dedicated teams in Cricket, Football, Throwball, Volleyball, Tennis & Taekwondo for both boys and girls, building strength, teamwork, and leadership.",
                icon: Trophy,
                color: "bg-orange-50 text-orange-600"
              },
              {
                title: "Focused & Result-Oriented Academics",
                desc: "Structured goals, strong mentorship, and measurable outcomes to ensure academic success.",
                icon: Target,
                color: "bg-blue-50 text-blue-600"
              },
              {
                title: "AI & STEM Innovation Lab",
                desc: "A future-ready AI & STEM Lab to nurture creativity, coding skills, innovation, and critical thinking.",
                icon: Bot,
                color: "bg-purple-50 text-purple-600"
              },
              {
                title: "Skill-Based Education",
                desc: "Introduction of skill subjects aligned with Central Board of Secondary Education (CBSE) to empower students with practical and career-oriented knowledge.",
                icon: Lightbulb,
                color: "bg-yellow-50 text-yellow-600"
              },
              {
                title: "Continuous Teacher Empowerment",
                desc: "Regular proficiency training for all educators as per CBSE guidelines to enhance teaching excellence.",
                icon: BookOpen,
                color: "bg-pink-50 text-pink-600"
              },
              {
                title: "Microsoft Elevate School",
                desc: "Complete Digital Transformation. All students and teachers will be integrated into the Microsoft ecosystem, using advanced digital tools for learning, collaboration, creativity, and communication.",
                icon: Monitor,
                color: "bg-cyan-50 text-cyan-600"
              },
              {
                title: "Smart ERP Communication Portal",
                desc: "Implementation of a modern ERP system for seamless communication with parents: real-time updates, student reports, attendance, circulars, and academic progress at your fingertips.",
                icon: BarChart3,
                color: "bg-green-50 text-green-600"
              }
            ].map((item, i, arr) => {
              const isMicrosoft = item.title === "Microsoft Elevate School";
              return (
                <div key={i} className={`reveal group relative bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300 border ${isMicrosoft ? 'border-secondary ring-4 ring-secondary/10 shadow-2xl scale-[1.02] z-10' : 'border-gray-100'} ${i === arr.length - 1 ? 'md:col-span-2 lg:col-span-1 lg:col-start-2' : ''}`}>
                  {isMicrosoft && (
                    <div className="absolute top-0 right-0 bg-secondary text-white text-[9px] font-black uppercase tracking-widest px-4 py-2 rounded-bl-2xl rounded-tr-[2rem]">
                      Featured
                    </div>
                  )}
                  <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <item.icon size={28} />
                  </div>
                  <h3 className={`text-xl font-bold mb-4 ${isMicrosoft ? 'text-secondary' : 'text-primary'}`}>{item.title}</h3>
                  <p className="text-black/70 leading-relaxed text-sm">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-24 bg-white relative z-10">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto mb-16 reveal">
            <p className="text-secondary font-black uppercase tracking-[0.4em] text-xs mb-4">Infrastructure</p>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">Our Facilities</h2>
            <p className="text-xl text-black/70 font-medium">Creating an environment for growth and exploration.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
            {[
              {
                title: "Science Laboratory",
                desc: "A fully equipped science lab that encourages exploration, experimentation, and hands on learning. Students actively engage in scientific inquiry under the guidance of trained educators.",
                icon: Microscope,
                color: "bg-teal-50 text-teal-600"
              },
              {
                title: "Library",
                desc: "A well stocked library with a diverse collection of storybooks, reference materials, and digital resources. It is a quiet and welcoming space that promotes reading habits and independent learning.",
                icon: LibraryIcon,
                color: "bg-indigo-50 text-indigo-600"
              },
              {
                title: "Playground",
                desc: "A large outdoor playground that supports physical fitness and team sports. Students enjoy regular games, sports coaching, and free play sessions to build strength, coordination, and sportsmanship.",
                icon: Trophy,
                color: "bg-orange-50 text-orange-600"
              },
              {
                title: "Assembly Area",
                desc: "A dedicated assembly area where students gather for morning prayer, celebrations, cultural activities, and important announcements, fostering unity, discipline, and school spirit.",
                icon: Users,
                color: "bg-rose-50 text-rose-600"
              },
              {
                title: "Play Area",
                desc: "A safe and child friendly play zone equipped with age appropriate equipment for young learners, encouraging exploration, fun, and motor skill development.",
                icon: Star,
                color: "bg-yellow-50 text-yellow-600"
              }
            ].map((facility, i) => (
              <div key={i} className="reveal group bg-gray-50 p-8 rounded-[2rem] hover:bg-white hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className={`w-14 h-14 rounded-2xl ${facility.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <facility.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">{facility.title}</h3>
                <p className="text-black/70 leading-relaxed text-sm">{facility.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Tour Reveal */}
      <section className="reveal relative py-16 z-10">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-10 text-primary">Virtual Tour of KPS</h2>
          <div className="w-full max-w-6xl mx-auto perspective-3000">
            <div className="bg-primary rounded-[2rem] p-6 md:p-10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.4)] border-b-[6px] border-secondary flex flex-wrap justify-between items-center gap-4">
              {[
                { label: 'Laboratories', Icon: Microscope, link: '/infrastructure/details' },
                { label: 'Smart Classrooms', Icon: Monitor, link: '/infrastructure/details' },
                { label: 'Sports Facilities', Icon: Dumbbell, link: '/achievements/sports' },
                { label: 'Computer Lab', Icon: Laptop, link: '/infrastructure/details' },
                { label: 'Library', Icon: LibraryIcon, link: '/academics/library' },
                { label: 'GPS Transport', Icon: MapPin, link: '/infrastructure/transport' },
                { label: 'CCTV Surveillance', Icon: Camera, link: '/infrastructure/security' },
              ].map((item, i) => (
                <Link key={i} to={item.link} className="flex flex-col items-center group cursor-pointer flex-1 min-w-[90px]">
                  <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-primary mb-3 shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                    <item.Icon size={26} strokeWidth={2} />
                  </div>
                  <span className="text-white text-[9px] font-black uppercase tracking-wider text-center">{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars Reveal */}
      <section className="py-10 relative z-10">
        <div className="container mx-auto px-6 pt-12 lg:pt-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 perspective-3000">
            {[
              { title: 'Academics', desc: 'Every student, a unique story. Explore our diverse academics capturing personalized learning.', img: '/images/homeAcademics.JPG', color: '#1a237e', accent: '#0d47a1', bg: '#e3f2fd', link: '/academics/overview' },
              { title: 'Facilities', desc: 'Imagine sparking your child\'s imagination in our bright and airy classrooms with interactive learning tools.', img: '/images/homeFacilities.png', color: '#bf360c', accent: '#d84315', bg: '#fbe9e7', link: '/infrastructure/overview' },
              { title: 'Picture Gallery', desc: 'Step into our world! Our picture gallery captures the spirit of learning and fun at KPS.', img: '/images/homeGallery.jpg', color: '#33691e', accent: '#558b2f', bg: '#f1f8e9', link: '/media/gallery' }
            ].map((pillar, i) => (
              <div key={i} className="reveal card-container preserve-3d" style={{ transitionDelay: `${i * 200}ms` }}>
                <div className="rounded-[2.5rem] p-3 pb-0 border-b-[10px] card-3d-hover preserve-3d h-full shadow-2xl flex flex-col" style={{ backgroundColor: pillar.bg, borderColor: pillar.accent }}>
                  <div className="p-3 preserve-3d translate-z-image">
                    <img src={pillar.img} className="w-full h-56 object-cover rounded-[2rem] shadow-lg" alt={pillar.title} />
                  </div>
                  <div className="p-8 pt-4 text-center flex-grow preserve-3d">
                    <h3 className="text-xl font-black mb-4 translate-z-text" style={{ color: pillar.color }}>{pillar.title}</h3>
                    <p className="text-[14px] leading-relaxed mb-8 translate-z-text" style={{ color: pillar.accent }}>{pillar.desc}</p>
                    <Link to={pillar.link} className="inline-block font-black text-md underline decoration-2 underline-offset-4 hover:text-primary transition-colors translate-z-text" style={{ color: pillar.accent }}>Know More</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2025 Academic Toppers Spotlight */}
      <section className="py-20 bg-gray-50/80 relative z-10 border-y border-gray-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 reveal">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="text-secondary" size={16} />
                <p className="text-secondary font-black uppercase tracking-[0.4em] text-[11px]">Academic Brilliance</p>
              </div>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary">
                Meet Our <span className="text-secondary italic">2025 Toppers.</span>
              </h2>
            </div>
            <Link 
              to="/achievements/results" 
              className="mt-6 md:mt-0 inline-flex items-center gap-2 text-primary hover:text-secondary font-bold text-sm transition-colors group"
            >
              <span>View Full Results</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {toppers2025.map((topper, i) => (
              <div key={i} className="reveal group" style={{ transitionDelay: `${i * 150}ms` }}>
                <div className="bg-white rounded-[2.5rem] p-6 border border-gray-100 shadow-md hover:shadow-2xl transition-all duration-500 h-full flex flex-col items-center text-center">
                  <div className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden mb-6 bg-gray-50 border border-gray-100 shadow-inner">
                    <img 
                      src={topper.image} 
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" 
                      alt={topper.name} 
                    />
                    <div className="absolute top-3.5 right-3.5 bg-secondary text-white px-3.5 py-1.5 rounded-full font-black text-xs uppercase tracking-wider shadow-lg flex items-center gap-1.5 z-10">
                      <Sparkles size={12} />
                      <span>{topper.badge}</span>
                    </div>
                  </div>
                  <h3 className="text-xl md:text-2xl font-serif font-bold text-primary mb-1 italic">{topper.name}</h3>
                  <p className="text-secondary font-black text-[11px] uppercase tracking-widest mb-6">Academic Excellence</p>
                  <div className="mt-auto w-full pt-4 border-t border-gray-100 flex items-center justify-center gap-2">
                    <Sparkles className="text-secondary" size={14} />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Class of 2025</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alumni Reveal */}
      <section className="reveal py-12 bg-primary relative overflow-hidden shadow-2xl z-10" onMouseEnter={() => setIsAlumniPaused(true)} onMouseLeave={() => setIsAlumniPaused(false)}>
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-8 text-white px-4">
            <div className="max-w-xl">
              <p className="text-secondary font-black uppercase tracking-[0.5em] text-[10px] mb-3">Our Legacy</p>
              <h2 className="text-3xl md:text-5xl font-serif font-bold">Pride of KPS</h2>
            </div>
            <div className="flex space-x-3 mt-6 md:mt-0">
              <button type="button" onClick={() => scroll(alumniScrollRef, 'left')} aria-label="Previous alumni" className="w-9 h-9 rounded-full border-2 border-white/20 text-white flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all shadow-lg active:scale-95"><ChevronLeft size={16} /></button>
              <button type="button" onClick={() => scroll(alumniScrollRef, 'right')} aria-label="Next alumni" className="w-9 h-9 rounded-full border-2 border-white/20 text-white flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all shadow-lg active:scale-95"><ChevronRight size={16} /></button>
            </div>
          </div>
          <div ref={alumniScrollRef} className="flex overflow-x-auto gap-6 pb-6 px-4 no-scrollbar scroll-smooth">
            {alumniData.map((alum, i) => (
              <div key={i} className="flex-shrink-0 w-[280px] md:w-[320px] bg-white rounded-[1.5rem] p-5 shadow-2xl flex flex-col items-center group transition-all duration-500 hover:scale-[1.02]">
                <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-4 border-gray-50 shadow-xl group-hover:border-secondary transition-colors flex items-center justify-center bg-gray-100 text-4xl font-bold text-primary">
                  {alum.name.charAt(0)}
                </div>
                <h3 className="text-lg font-black text-primary mb-3 text-center group-hover:text-secondary transition-colors">{alum.name}</h3>
                <div className="w-full h-px bg-gray-100 mb-4"></div>
                <div className="w-full space-y-3">
                  <div className="flex items-start space-x-2"><School className="text-secondary shrink-0 mt-0.5" size={14} /><p className="text-[10px] font-bold text-black leading-tight">{alum.school}</p></div>
                  <div className="flex items-start space-x-2"><Briefcase className="text-secondary shrink-0 mt-0.5" size={14} /><p className="text-[10px] font-bold text-black leading-tight">{alum.field}</p></div>
                  <div className="flex items-start space-x-2"><GraduationCap className="text-secondary shrink-0 mt-0.5" size={14} /><p className="text-[10px] font-bold text-black leading-tight">{alum.uni}</p></div>
                  <div className="flex items-start space-x-2"><MapPin className="text-secondary shrink-0 mt-0.5" size={14} /><p className="text-[10px] font-bold text-black leading-tight">{alum.loc}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Feedback Reveal */}
      <section className="reveal py-12 relative overflow-hidden z-10" onMouseEnter={() => setIsFeedbackPaused(true)} onMouseLeave={() => setIsFeedbackPaused(false)}>
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-8 px-4">
            <div className="max-w-xl">
              <p className="text-secondary font-black uppercase tracking-[0.5em] text-[10px] mb-3">Student Voices</p>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary">What Our Students Say</h2>
            </div>
            <div className="flex space-x-3 mt-6 md:mt-0">
              <button type="button" onClick={() => scroll(feedbackScrollRef, 'left')} aria-label="Previous student testimonial" className="w-9 h-9 rounded-full border-2 border-primary/20 text-primary flex items-center justify-center hover:bg-secondary hover:text-white hover:border-secondary transition-all shadow-lg active:scale-95"><ChevronLeft size={16} /></button>
              <button type="button" onClick={() => scroll(feedbackScrollRef, 'right')} aria-label="Next student testimonial" className="w-9 h-9 rounded-full border-2 border-primary/20 text-primary flex items-center justify-center hover:bg-secondary hover:text-white hover:border-secondary transition-all shadow-lg active:scale-95"><ChevronRight size={16} /></button>
            </div>
          </div>
          <div ref={feedbackScrollRef} className="flex overflow-x-auto gap-6 pb-6 px-4 no-scrollbar scroll-smooth">
            {feedbackData.map((feedback, i) => (
              <div key={i} className="flex-shrink-0 w-[280px] md:w-[320px] bg-white rounded-[1.5rem] p-5 shadow-xl flex flex-col group transition-all duration-500 hover:scale-[1.02] border border-gray-100">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-secondary shadow-md shrink-0">
                    <img src={feedback.image} className="w-full h-full object-cover" alt={feedback.name} />
                  </div>
                  <div>
                    <h3 className="text-md font-black text-primary group-hover:text-secondary transition-colors">{feedback.name}</h3>
                    <p className="text-[9px] font-bold text-black uppercase tracking-widest">{feedback.grade}</p>
                  </div>
                </div>
                <div className="relative mb-4 flex-grow">
                  <Quote className="text-secondary/10 absolute -top-2 -left-2" size={32} />
                  <p className="text-black font-medium italic leading-relaxed relative z-10 text-[13px]">"{feedback.text}"</p>
                </div>
                <div className="w-full h-px bg-gray-50 mb-3"></div>
                <div className="flex items-center space-x-3 text-secondary font-black text-[8px] uppercase tracking-widest">
                  <MessageSquare size={10} />
                  <span>Topic: {feedback.topic}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Reveal */}
      <section id="gallery" className="reveal py-12 relative overflow-hidden z-10">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-6xl font-sans font-black text-primary mb-10">Explore <span className="text-secondary">KPS</span> Gallery</h2>
            <div className="relative flex items-center max-w-5xl mx-auto mb-8 gap-2">
              <button
                type="button"
                onClick={() => galleryFilterScrollRef.current?.scrollBy({ left: -240, behavior: 'smooth' })}
                aria-label="Scroll gallery categories left"
                className="shrink-0 w-8 h-8 rounded-full border border-black/15 bg-white text-primary flex items-center justify-center hover:border-secondary hover:text-secondary transition-all shadow-sm"
              >
                <ChevronLeft size={14} />
              </button>
              <div ref={galleryFilterScrollRef} className="flex items-center overflow-x-auto no-scrollbar scroll-smooth gap-2 flex-1 py-1">
                {categories.map(cat => (
                  <button type="button" key={cat} onClick={() => setActiveFilter(cat)} className={`shrink-0 px-4 py-1.5 rounded-lg font-bold text-[10px] tracking-wide whitespace-nowrap transition-all duration-300 border ${activeFilter === cat ? 'bg-white text-secondary border-secondary shadow-sm scale-105' : 'bg-white text-black border-black/20 hover:border-secondary/30 hover:text-secondary'}`}>{cat}</button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => galleryFilterScrollRef.current?.scrollBy({ left: 240, behavior: 'smooth' })}
                aria-label="Scroll gallery categories right"
                className="shrink-0 w-8 h-8 rounded-full border border-black/15 bg-white text-primary flex items-center justify-center hover:border-secondary hover:text-secondary transition-all shadow-sm"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredItems.map((item, i) => (
              <div key={item.id} className="group relative cursor-pointer overflow-hidden rounded-[2rem] border-[1px] border-secondary p-1 bg-white shadow-md transition-all duration-500 hover:shadow-2xl hover:-translate-y-1" style={{ transitionDelay: `${i * 100}ms` }} onClick={() => setSelectedImage(item.url)}>
                <div className="aspect-[4/3] overflow-hidden rounded-[1.8rem]">
                  <img src={item.url} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-8 h-8 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/40"><Search size={16} /></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Reveal */}
      <section id="contact" className="reveal py-12 relative z-10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="lg:w-1/2">
              <p className="text-secondary font-black uppercase tracking-[0.4em] text-xs mb-4">Contact Us</p>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8 leading-tight">Start Your Child's <br /><span className="text-secondary italic">Excellence</span> Journey.</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-5 group">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-primary shadow-lg border-b-4 border-secondary shrink-0 group-hover:bg-secondary group-hover:text-white transition-all"><MapPin size={18} /></div>
                  <div>
                    <p className="font-black text-[11px] uppercase tracking-widest text-primary mb-1">Visit Us</p>
                    <p className="text-black font-medium text-[13px]">22/1, Chokkanahalli, Hegde Nagar Main Road, Yelahanka Hobli,
                      <br />Bengaluru, Karnataka 560064</p>
                  </div>
                </div>
                <div className="flex items-start space-x-5 group">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-primary shadow-lg border-b-4 border-secondary shrink-0 group-hover:bg-secondary group-hover:text-white transition-all"><Phone size={18} /></div>
                  <div>
                    <p className="font-black text-[11px] uppercase tracking-widest text-primary mb-1">Admissions Hotline</p>
                    <p className="text-black font-medium text-[13px]">+91 9071887788 <br />+91 8310663628</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="relative perspective-3000">
                <div className="card-container preserve-3d max-w-lg ml-auto">
                  <div className="card-3d-hover preserve-3d"><ContactForm title="Quick Enquiry" /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-16 bg-gray-50 overflow-hidden relative z-10">
        <div className="container mx-auto px-6 mb-12 text-center reveal">
          <p className="text-secondary font-black uppercase tracking-[0.4em] text-xs mb-4">Achievements</p>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary">Awards & Recognition</h2>
        </div>

        <div className="relative w-full overflow-hidden">
          <div className="flex animate-marquee space-x-8 w-max px-4 hover:[animation-play-state:paused]" style={{ animationDuration: '60s' }}>
            {/* Duplicate the awards list to create a seamless loop */}
            {[...awards, ...awards].map((award, i) => (
              <div key={i} className="w-[350px] bg-white p-6 rounded-[2rem] shadow-xl border border-gray-100 flex flex-col items-center text-center shrink-0 group hover:-translate-y-2 transition-transform duration-300">
                <div className="w-full h-48 mb-6 relative rounded-2xl overflow-hidden shadow-sm">
                  <img src={award.image} alt={award.title} width="350" height="192" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="mb-4 flex items-center justify-center gap-2">
                  <span className="bg-primary text-white text-[10px] font-black uppercase px-3 py-1 rounded-full shadow-md">{award.year}</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#B35300]">{award.org}</span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-3 leading-tight">{award.title}</h3>
                <p className="text-black/70 text-sm leading-relaxed">{award.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Affiliations & Approvals */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-12">Affiliations & Approvals</h2>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
            {/* CBSE */}
            <div className="flex flex-col items-center gap-4 group">
              <img src="/images/partners/cbse.png" width="160" height="80" loading="lazy" alt="CBSE" className="h-20 object-contain" />
              <p className="text-[11px] font-black uppercase tracking-widest text-primary">CBSE Affiliated</p>
            </div>

            {/* Oxford Advantage */}
            <div className="flex flex-col items-center gap-4 group">
              <img src="/images/partners/oxford.png" width="160" height="80" loading="lazy" alt="Oxford Advantage" className="h-20 object-contain" />
              <p className="text-[11px] font-black uppercase tracking-widest text-primary">Oxford Advantage</p>
            </div>

            {/* Microsoft Elevate */}
            <div className="flex flex-col items-center gap-4 group">
              <img src="/images/partners/microsoft.png" width="160" height="80" loading="lazy" alt="Microsoft Elevate" className="h-20 object-contain" />
              <p className="text-[11px] font-black uppercase tracking-widest text-primary">Microsoft Elevate</p>
            </div>

            {/* Karnataka Govt */}
            <div className="flex flex-col items-center gap-4 group">
              <img src="/images/partners/karnataka-govt.png" width="160" height="80" loading="lazy" alt="Karnataka Govt" className="h-20 object-contain" />
              <p className="text-[11px] font-black uppercase tracking-widest text-primary">Govt. Recognized</p>
            </div>

            {/* NCERT */}
            <div className="flex flex-col items-center gap-4 group">
              <img src="/images/partners/ncert.png" width="160" height="80" loading="lazy" alt="NCERT" className="h-20 object-contain" />
              <p className="text-[11px] font-black uppercase tracking-widest text-primary">NCERT Curriculum</p>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox for Gallery */}
      {selectedImage && (
        <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-10 transition-all duration-300" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl animate-zoom-in" alt="Full size" />
        </div>
      )}
    </main>
  );
};

export default Home;
