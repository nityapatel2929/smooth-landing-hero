import { useEffect, useState } from 'react';
import { motion, useAnimationControls } from 'framer-motion';
import { Award, ChevronDown, Clock, PenTool as Tool, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { asString, fallbackSettings, getPageContent, getSiteSettings, getVisibleTestimonials, type PageContent, type SiteSettings, type Testimonial } from '@/lib/cms';
import { publicPageSeo } from '@/lib/seo-content';
import { usePageSeo } from '@/lib/seo';

const featureDefaults = [
  ['Premium Quality Interior Design', 'Expert interior designers delivering premium materials and craftsmanship', 'Tool'],
  ['Timely Project Delivery', 'On-time completion with professional project execution', 'Clock'],
  ['Expert Interior Team', 'Skilled designers and craftsmen with years of experience', 'Award'],
  ['Customer-Focused Approach', 'Thoughtful service and lasting customer satisfaction', 'Users'],
];
const featureIcons = { Tool, Clock, Award, Users };

function Testimonials({ rows }: { rows: Testimonial[] }) {
  const controls = useAnimationControls();
  const repeated = rows.length ? [...rows, ...rows, ...rows] : [];
  useEffect(() => { if (repeated.length) void controls.start({ x: [0, -(repeated.length * 350)], transition: { duration: 40, ease: 'linear', repeat: Infinity } }); }, [controls, repeated.length]);
  return <div onMouseEnter={() => controls.stop()} onMouseLeave={() => { if (repeated.length) void controls.start({ x: [0, -(repeated.length * 350)], transition: { duration: 40, ease: 'linear', repeat: Infinity } }); }}><div className="overflow-hidden"><motion.div animate={controls} className="flex gap-6" style={{ minWidth: 'max-content' }}>{repeated.map((row, index) => <div key={`${row.id}-${index}`} className="bg-white/10 backdrop-blur-sm p-8 rounded-xl w-[320px] shrink-0"><div className="flex items-center mb-6"><div className="w-16 h-16 rounded-full bg-primary/30 flex items-center justify-center text-white text-xl font-bold mr-4">{row.name.charAt(0)}</div><div><h3 className="text-xl font-semibold text-white">{row.name}</h3><p className="text-gray-300">{row.role}</p></div></div><p className="text-gray-100 italic">{row.quote}</p></div>)}</motion.div></div></div>;
}

export default function Home() {
  usePageSeo({ ...publicPageSeo[0], path: '/' });
  const [content, setContent] = useState<PageContent>({});
  const [settings, setSettings] = useState<SiteSettings>(fallbackSettings);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  useEffect(() => { void Promise.all([getPageContent('home'), getSiteSettings(), getVisibleTestimonials()]).then(([page, site, rows]) => { setContent(page); setSettings(site); setTestimonials(rows); }); }, []);
  const features = featureDefaults.map(([title, description, iconName], index) => {
    const Icon = featureIcons[iconName as keyof typeof featureIcons];
    return { Icon, title: asString(content[`why_${index + 1}_title`], title), description: asString(content[`why_${index + 1}_description`], description) };
  });
  const poster = asString(content.hero_poster, 'https://images.unsplash.com/photo-1588854337115-1c67d9247e4d?auto=format&fit=crop&q=80&w=2000');
  const heroVideo = asString(content.hero_video);
  const whyBackground = asString(content.why_background, 'https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?auto=format&fit=crop&q=80&w=2000');
  const testimonialsBackground = asString(content.testimonials_background, 'https://images.unsplash.com/photo-1564069114553-7215e1ff1890?auto=format&fit=crop&q=80&w=2000');
  return <div className="min-h-screen"><section className="relative h-screen"><div className="absolute inset-0 overflow-hidden">{heroVideo ? <video autoPlay loop muted playsInline poster={poster} className="w-full h-full object-cover"><source src={heroVideo} type="video/mp4" /></video> : <img src={poster} alt="Interior design" fetchPriority="high" decoding="async" className="w-full h-full object-cover" />}<div className="absolute inset-0 bg-gray-900/60" /></div><div className="relative h-full flex flex-col items-center justify-center text-white px-4 text-center"><motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-bold mb-6">{asString(content.hero_title, 'From Concept to Creation')}</motion.h1><motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-xl md:text-2xl mb-8 max-w-2xl">{asString(content.hero_subtitle, 'Premium Plywood, Hardware & Expert Interior Construction Turnkey Solutions')}</motion.p><div className="flex flex-wrap justify-center gap-4"><a href={`https://wa.me/${settings.whatsapp_number.replace(/[^\d]/g, '')}`} target="_blank" rel="noreferrer" className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-full text-lg font-semibold">Get a Quote</a><Link to="/services/" className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-full text-lg font-semibold">Explore Services</Link></div></div><ChevronDown className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white w-8 h-8 animate-bounce" /></section><section className="py-20 px-4 relative"><img loading="lazy" src={whyBackground} alt="Woodworking craftsmanship" className="absolute inset-0 w-full h-full object-cover" /><div className="absolute inset-0 bg-white/85" /><div className="max-w-7xl mx-auto relative"><div className="text-center mb-16"><h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{asString(content.why_title, 'Why Choose Us')}</h2><p className="text-gray-600 max-w-2xl mx-auto">{asString(content.why_subtitle, 'We deliver excellence in every aspect of our work, from materials to execution')}</p></div><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">{features.map(({ Icon, title, description }) => <div key={title} className="bg-white/90 p-6 rounded-xl shadow-lg"><div className="text-primary mb-4"><Icon className="w-12 h-12" /></div><h3 className="text-xl font-semibold mb-3">{title}</h3><p className="text-gray-600">{description}</p></div>)}</div></div></section><section className="py-20 px-4 relative"><img loading="lazy" src={testimonialsBackground} alt="Interior workshop" className="absolute inset-0 w-full h-full object-cover" /><div className="absolute inset-0 bg-gray-900/80" /><div className="max-w-7xl mx-auto relative"><h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-white">{asString(content.testimonials_title, 'What Our Clients Say')}</h2><Testimonials rows={testimonials} /></div></section></div>;
}