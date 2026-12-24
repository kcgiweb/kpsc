
import React, { useEffect, useRef, useState } from 'react';
import SEO from '../components/SEO';
import { 
  Search, Filter, ImageIcon, Camera, 
  X, Maximize2, Play, ChevronLeft, ChevronRight, 
  Download, Share2, Heart, Award
} from 'lucide-react';

const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedMedia, setSelectedMedia] = useState<{ url: string; type?: 'image' | 'video'; title: string } | null>(null);
  const filterScrollRef = useRef<HTMLDivElement>(null);

  const scrollFilters = (direction: 'left' | 'right') => {
    if (filterScrollRef.current) {
      filterScrollRef.current.scrollBy({
        left: direction === 'left' ? -260 : 260,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [activeFilter]);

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
    'School Trip',
    'Campus',
    'Sports',
    'Academic',
    'Events',
    'Arts',
    'Awards',
  ];

  const galleryItems: Array<{ id: number; category: string; tags?: string[]; title: string; url: string; type?: 'image' | 'video' }> = [
    { id: 201, category: 'National Mathematics Day 2026', title: 'National Mathematics Day 2026', url: '/images/India is celebrating National Mathematics Day 2026/WhatsApp Image 2026-12-22 at 12.37.21 PM.jpeg' },
    { id: 202, category: 'National Mathematics Day 2026', title: 'National Mathematics Day 2026: Activity Showcase', url: '/images/India is celebrating National Mathematics Day 2026/WhatsApp Image 2026-12-22 at 12.37.21 PM (1).jpeg' },
    { id: 203, category: 'National Mathematics Day 2026', title: 'National Mathematics Day 2026: Student Models', url: '/images/India is celebrating National Mathematics Day 2026/WhatsApp Image 2026-12-22 at 12.37.21 PM (2).jpeg' },
    { id: 204, category: 'National Mathematics Day 2026', title: 'National Mathematics Day 2026: Presentations', url: '/images/India is celebrating National Mathematics Day 2026/WhatsApp Image 2026-12-22 at 12.37.23 PM.jpeg' },
    { id: 205, category: 'National Mathematics Day 2026', title: 'National Mathematics Day 2026: Math Exhibition', url: '/images/India is celebrating National Mathematics Day 2026/WhatsApp Image 2026-12-22 at 12.37.23 PM (1).jpeg' },
    { id: 206, category: 'National Mathematics Day 2026', title: 'National Mathematics Day 2026: Celebrations', url: '/images/India is celebrating National Mathematics Day 2026/WhatsApp Image 2026-12-22 at 12.37.23 PM (2).jpeg' },
    { id: 207, category: 'National Mathematics Day 2026', title: 'National Mathematics Day 2026: Video Highlight 1', url: '/images/India is celebrating National Mathematics Day 2026/WhatsApp Video 2026-12-22 at 12.37.21 PM.mp4', type: 'video' },
    { id: 208, category: 'National Mathematics Day 2026', title: 'National Mathematics Day 2026: Video Highlight 2', url: '/images/India is celebrating National Mathematics Day 2026/WhatsApp Video 2026-12-22 at 12.37.23 PM.mp4', type: 'video' },
    { id: 209, category: 'National Mathematics Day 2026', title: 'National Mathematics Day 2026: Video Highlight 3', url: '/images/India is celebrating National Mathematics Day 2026/WhatsApp Video 2026-12-22 at 12.37.23 PM (1).mp4', type: 'video' },
    { id: 210, category: 'National Mathematics Day 2026', title: 'National Mathematics Day 2026: Video Highlight 4', url: '/images/India is celebrating National Mathematics Day 2026/WhatsApp Video 2026-12-22 at 12.37.23 PM (2).mp4', type: 'video' },
    { id: 301, category: 'Aarohan 2026', tags: ['Sports', 'Events'], title: 'AAROHAN 2026: Sports Day', url: '/images/instagram/aarohan-sports-day-2026.jpg' },
    { id: 302, category: 'Yoga Day', tags: ['Sports', 'Events'], title: 'International Yoga Day', url: '/images/instagram/international-yoga-day.jpg' },
    { id: 303, category: 'Awards', tags: ['Sports'], title: 'Inter-School Sports Trophy Victory', url: '/images/instagram/sports-trophy-victory.jpg' },
    { id: 304, category: 'Investiture Ceremony', tags: ['Awards', 'Events'], title: 'Investiture Ceremony 2026-27', url: '/images/instagram/investiture-ceremony-2026.jpg' },
    { id: 305, category: 'Arts', title: 'Cultural & Costume Showcase', url: '/images/instagram/cultural-costume-showcase.jpg' },
    { id: 306, category: 'Karnataka Rajyotsava', tags: ['Events', 'Arts'], title: 'Karnataka Rajyotsava Celebration', url: '/images/instagram/karnataka-rajyotsava-2026.jpg' },
    { id: 307, category: 'School Trip', tags: ['Events', 'Academic'], title: 'School Trip: Malpe Beach & Nature Paradise', url: '/images/instagram/school-trip-malpe-2026.jpg' },
    { id: 308, category: "Children's Day", tags: ['Events'], title: "Children's Day Celebration", url: '/images/instagram/childrens-day-2026.jpg' },
    { id: 309, category: 'Arts', tags: ['Events'], title: 'Halloween Creative Costumes', url: '/images/instagram/halloween-celebration-2026.jpg' },
    { id: 310, category: 'Events', title: 'Stage & Dais Celebration', url: '/images/instagram/dais-event-oct-2026.jpg' },
    { id: 311, category: "Teachers' Day", tags: ['Events'], title: "Teachers' Day Celebration", url: '/images/instagram/teachers-day-2026.jpg' },
    { id: 312, category: 'Independence Day', tags: ['Events'], title: 'Independence Day Celebration', url: '/images/instagram/independence-day-2026.jpg' },
    { id: 313, category: 'Events', title: "Father's Day Celebration", url: '/images/instagram/fathers-day-2026.jpg' },
    { id: 314, category: 'Campus', title: 'Student Life & Campus', url: '/images/instagram/student-life-campus-2026.jpg' },
    { id: 315, category: 'Campus', title: 'Campus Activities', url: '/images/instagram/campus-activity-sep-2026.jpg' },
    { id: 316, category: 'Campus', title: 'Campus Highlights', url: '/images/instagram/school-highlight-sep-2026.jpg' },
    { id: 317, category: 'Academic', title: 'Academic & Learning Highlight', url: '/images/instagram/academic-highlight-jul-2026.jpg' },
    { id: 101, category: 'Awards', title: 'Category 5: Operations Star Award', url: '/images/awards_winners/1.JPG' },
    { id: 102, category: 'Awards', title: 'Educator Award Ceremony', url: '/images/awards_winners/2.JPG' },
    { id: 103, category: 'Awards', title: 'Category 3: Champion Scholastic Educator Award', url: '/images/awards_winners/3.JPG' },
    { id: 104, category: 'Awards', title: 'Proud Winners', url: '/images/awards_winners/4.JPG' },
    { id: 1, category: 'Events', title: 'School Gathering', url: '/images/homeGallery.jpg' },
    { id: 2, category: 'Sports', title: 'Sports Action', url: '/images/IMG_9757.JPG' },
    { id: 3, category: 'Campus', title: 'Campus Life', url: '/images/homeGallery1.jpg' },
    { id: 4, category: 'Academic', title: 'Classroom Moments', url: '/images/homeAcademics.JPG' },
    { id: 5, category: 'Arts', title: 'Creative Arts', url: '/images/IMG_9762.JPG' },
    { id: 6, category: 'Events', title: 'Celebrations', url: '/images/homeGallery.jpg' },
    { id: 7, category: 'Sports', title: 'Team Spirit', url: '/images/IMG_9757.JPG' },
    { id: 8, category: 'Campus', title: 'School Grounds', url: '/images/homeGallery1.jpg' },
    { id: 9, category: 'Academic', title: 'Learning Together', url: '/images/home-about-pic.JPG' },
    { id: 10, category: 'Arts', title: 'Cultural Performance', url: '/images/IMG_9762.JPG' },
    { id: 11, category: 'Events', title: 'Special Occasion', url: '/images/homeGallery.jpg' },
    { id: 12, category: 'Sports', title: 'Athletic Meet', url: '/images/IMG_9757.JPG' },
    { id: 13, category: 'Campus', title: 'Student Activities', url: '/images/homeGallery1.jpg' },
    { id: 14, category: 'Academic', title: 'Knowledge Hub', url: '/images/homeAcademics.JPG' },
    { id: 15, category: 'Arts', title: 'Artistic Expression', url: '/images/IMG_9762.JPG' },
    { id: 16, category: 'Events', title: 'Community Event', url: '/images/homeGallery.jpg' },
    { id: 17, category: 'Sports', title: 'Game Day', url: '/images/IMG_9757.JPG' },
    { id: 18, category: 'Campus', title: 'Our Campus', url: '/images/homeGallery1.jpg' },
    { id: 19, category: 'Academic', title: 'Study Session', url: '/images/homeAcademics.JPG' },
    { id: 20, category: 'Arts', title: 'Creative Works', url: '/images/IMG_9762.JPG' },
    { id: 21, category: 'Events', title: 'Memorable Moments', url: '/images/homeGallery.jpg' },
    { id: 22, category: 'Sports', title: 'Active Lifestyle', url: '/images/IMG_9757.JPG' },
    { id: 23, category: 'Campus', title: 'School Infrastructure', url: '/images/homeGallery1.jpg' },
    { id: 24, category: 'Academic', title: 'Focus and Learn', url: '/images/homeAcademics.JPG' },
    { id: 25, category: 'Arts', title: 'Performance Arts', url: '/images/IMG_9762.JPG' },
    { id: 26, category: 'Events', title: 'Annual Function', url: '/images/homeGallery.jpg' },
    { id: 27, category: 'Sports', title: 'Sportsmanship', url: '/images/IMG_9757.JPG' },
    { id: 28, category: 'Campus', title: 'Green Campus', url: '/images/homeGallery1.jpg' },
    { id: 29, category: 'Academic', title: 'Academic Excellence', url: '/images/homeAcademics.JPG' },
    { id: 30, category: 'Arts', title: 'Visual Arts', url: '/images/IMG_9762.JPG' },
    { id: 31, category: 'Events', title: 'School Spirit', url: '/images/homeGallery.jpg' },
    { id: 32, category: 'Campus', title: 'Modern Facilities', url: '/images/homeGallery1.jpg' },
    { id: 33, category: 'Academic', title: 'Future Leaders', url: '/images/homeAcademics.JPG' },
  ];

  const filteredItems = activeFilter === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter || item.tags?.includes(activeFilter));

  return (
    <main className="bg-[#fcfcfc] min-h-screen">
      <SEO title="Gallery" />
      {/* Editorial Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/images/homeAcademics.JPG" 
            className="w-full h-full object-cover grayscale brightness-50" 
            alt="Photography background" 
          />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h4 className="text-secondary font-black uppercase tracking-[0.5em] text-[10px] mb-6 reveal">Visual Archive</h4>
          <h1 className="text-white text-5xl md:text-8xl font-serif font-black mb-6 reveal delay-100 italic">
            Snapshots of <span className="text-secondary not-italic underline decoration-2 underline-offset-8">Excellence.</span>
          </h1>
          <p className="text-white/60 max-w-2xl mx-auto text-lg reveal delay-200">
            A window into the vibrant life at Karnataka Public School. Witness the joy of discovery and the spirit of competition.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-[72px] z-30 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="container mx-auto px-6">
          <div className="relative flex items-center h-20 gap-2">
            <button
              type="button"
              onClick={() => scrollFilters('left')}
              aria-label="Scroll categories left"
              className="shrink-0 w-9 h-9 rounded-full border border-gray-200 bg-white text-primary flex items-center justify-center hover:border-secondary hover:text-secondary transition-all shadow-sm"
            >
              <ChevronLeft size={16} />
            </button>
            <div ref={filterScrollRef} className="flex items-center overflow-x-auto no-scrollbar scroll-smooth gap-2 flex-1 py-2">
              {categories.map((cat) => (
                <button type="button"
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`shrink-0 px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border ${
                    activeFilter === cat 
                      ? 'bg-secondary border-secondary text-white shadow-xl shadow-secondary/20' 
                      : 'bg-white border-gray-200 text-black hover:border-secondary hover:text-secondary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => scrollFilters('right')}
              aria-label="Scroll categories right"
              className="shrink-0 w-9 h-9 rounded-full border border-gray-200 bg-white text-primary flex items-center justify-center hover:border-secondary hover:text-secondary transition-all shadow-sm"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {filteredItems.map((item, i) => (
              <div 
                key={item.id} 
                className="reveal break-inside-avoid group relative cursor-pointer overflow-hidden rounded-[2.5rem] border border-gray-100 shadow-lg bg-white transition-all duration-700 hover:shadow-2xl hover:-translate-y-2"
                style={{ transitionDelay: `${(i % 3) * 100}ms` }}
                onClick={() => setSelectedMedia({ url: item.url, type: item.type, title: item.title })}
              >
                <div className="relative overflow-hidden aspect-auto">
                  {item.type === 'video' ? (
                    <video
                      src={item.url}
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                  ) : (
                    <img 
                      src={item.url} 
                      alt={item.title} 
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                    />
                  )}
                  <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-8 text-center">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white mb-6 scale-90 group-hover:scale-100 transition-transform duration-500">
                      {item.type === 'video' ? <Play size={24} /> : <Maximize2 size={24} />}
                    </div>
                    <h3 className="text-white font-serif font-bold text-xl mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{item.title}</h3>
                    <span className="text-secondary font-black uppercase text-[10px] tracking-[0.3em] translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{item.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredItems.length === 0 && (
            <div className="py-32 text-center">
              <Camera className="mx-auto text-black mb-8" size={64} />
              <h2 className="text-3xl font-serif font-bold text-black italic">No memories found in this category yet.</h2>
            </div>
          )}
        </div>
      </section>

      {/* Media Stats Banner */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: `url('/images/homeGallery1.jpg')`, backgroundSize: '400px' }}></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {[
              { label: 'High Res Images', val: '5,000+', icon: Camera },
              { label: 'Event Videos', val: '200+', icon: Play },
              { label: 'Awards Won', val: '50+', icon: Award },
              { label: 'Memory Points', val: '25 Yrs', icon: Heart },
            ].map((stat, i) => (
              <div key={i} className="reveal group" style={{ transitionDelay: `${i * 150}ms` }}>
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/10 mb-6 group-hover:bg-secondary transition-all">
                  <stat.icon size={28} className="text-secondary group-hover:text-white" />
                </div>
                <h3 className="text-4xl md:text-5xl font-black mb-2">{stat.val}</h3>
                <p className="text-[10px] uppercase font-black tracking-widest text-white/40">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedMedia && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-10 animate-fade-in" onClick={() => setSelectedMedia(null)}>
          <button type="button" onClick={() => setSelectedMedia(null)} aria-label="Close media preview" className="absolute top-10 right-10 w-12 h-12 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center hover:bg-secondary transition-all group">
            <X size={24} />
          </button>
          
          {selectedMedia.type === 'video' ? (
            <video
              src={selectedMedia.url}
              controls
              autoPlay
              className="max-w-full max-h-[80vh] rounded-2xl shadow-2xl animate-zoom-in"
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <img 
              src={selectedMedia.url} 
              className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl animate-zoom-in" 
              alt={selectedMedia.title} 
              onClick={(e) => e.stopPropagation()}
            />
          )}
          
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center space-x-6 text-white/60" onClick={(e) => e.stopPropagation()}>
             <a href={selectedMedia.url} download className="hover:text-secondary transition-colors flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                <Download size={18} /> Download
             </a>
             <div className="w-px h-6 bg-white/10"></div>
             <button type="button" onClick={() => { if (navigator.share) { navigator.share({ title: 'KPS Gallery', url: window.location.href }).catch(() => {}); } else { navigator.clipboard?.writeText(window.location.href); } }} className="hover:text-secondary transition-colors flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                <Share2 size={18} /> Share
             </button>
          </div>
        </div>
      )}

      {/* Social CTA */}
      <section className="py-24 bg-white text-center">
        <div className="container mx-auto px-6 reveal">
           <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-8 leading-tight italic">Relive the moments that <br /> <span className="text-secondary not-italic underline decoration-2 underline-offset-8">define us.</span></h2>
           <p className="text-black max-w-xl mx-auto mb-12">Follow our journey in real-time on our social handles for daily updates and live event coverage.</p>
           <div className="flex flex-wrap justify-center gap-6">
              <a href="https://www.instagram.com/kpscbse?igsh=ZnB5cm4ya2p6bXBt" target="_blank" rel="noopener noreferrer" className="bg-primary text-white px-12 py-5 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-secondary transition-all shadow-xl inline-block">
                 Follow on Instagram
              </a>
              <a href="https://youtube.com/@kps_cbse?si=-KFwPAut3yTHvs1a" target="_blank" rel="noopener noreferrer" className="bg-gray-100 text-primary px-12 py-5 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-gray-200 transition-all inline-block">
                 Our YouTube Channel
              </a>
           </div>
        </div>
      </section>
    </main>
  );
};

export default Gallery;
