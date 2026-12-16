import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';
import { Map, Clock, Compass, ChevronDown, ChevronUp, MapPin, BedDouble } from 'lucide-react';
import { SAFARI_ITINERARIES } from '../constants';
import SectionHeader from '../components/SectionHeader';
import OptimizedImage from '../components/OptimizedImage';
import GlareHover from '../components/GlareHover';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import type { BookingLocationState } from '../types';
import { resolvePropertySlug } from '../constants';
const Safaris: React.FC = () => {
  const { t } = useTranslation();
  const [expandedItinerary, setExpandedItinerary] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const bookSafari = (itineraryId: string, title: string) => {
    const state: BookingLocationState = {
      slug: resolvePropertySlug(itineraryId),
      name: title,
      type: 'safari',
    };
    navigate('/booking', { state });
  };

  const toggleItinerary = (id: string) => {
    setExpandedItinerary(expandedItinerary === id ? null : id);
  };

  return (
    <div className="w-full">
      <Helmet>
        <title>Safari Experiences | Kenya Wildlife Tours | New Manyatta Kenya</title>
        <meta name="description" content="Experience the thrill of Kenya safaris with New Manyatta. Explore Tsavo, Amboseli, and Maasai Mara. Curated itineraries for unforgettable wildlife adventures." />
        <meta name="keywords" content="Kenya safaris, wildlife tours, Tsavo safari, Amboseli safari, Maasai Mara, safari itineraries" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Safari Experiences | Kenya Wildlife Adventures" />
        <meta property="og:description" content="Curated safari experiences across Kenya's best national parks" />
        <meta property="og:image" content="https://www.onthegotours.com/repository/Tsavo-West-National-Park-watering-hole--Kenya-safaris--On-The-Go-Tours-831311706788391_crop_flip_2250_1200_f2f2f2_center-center.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://newmanyattakenya.com/safaris" />
      </Helmet>
      {/* Hero */}
      <div className="relative h-[60vh] w-full bg-dark overflow-hidden">
        <OptimizedImage
          src="https://www.onthegotours.com/repository/Tsavo-West-National-Park-watering-hole--Kenya-safaris--On-The-Go-Tours-831311706788391_crop_flip_2250_1200_f2f2f2_center-center.jpg"
          alt="Safari"
          className="opacity-60"
          fill
          priority
          objectFit="cover"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
          <h1 className="font-serif text-5xl md:text-7xl text-white max-w-4xl leading-tight">
            {t('content.safarisTitle')} <br /> <span className="italic">{t('content.safarisStory')}</span>
          </h1>
        </div>
      </div>

      {/* Philosophy */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <p className="font-serif text-2xl md:text-3xl text-dark leading-relaxed">
            {t('content.safariIntro')}
          </p>
        </div>
      </section>

      {/* Interactive Itineraries */}
      <section className="py-20 bg-stone-100">
        <div className="container mx-auto px-6">
          <SectionHeader title={t('content.curatedItineraries')} />

          <div className="grid gap-12">
            {SAFARI_ITINERARIES.map((itinerary) => (
              <motion.div 
                key={itinerary.id} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-primary/20 hover:-translate-y-2 cursor-pointer group"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Image Section */}
                  <div className="w-full md:w-2/5 h-64 md:h-auto relative">
                    <GlareHover
                      glareColor="#ffffff"
                      glareOpacity={0.2}
                      glareAngle={-30}
                      glareSize={400}
                      transitionDuration={700}
                      playOnce={false}
                    >
                      <OptimizedImage
                        src={itinerary.image}
                        alt={t(`content.tour_${itinerary.id.replace(/-/g, '_')}_title`, { defaultValue: itinerary.title })}
                        className=""
                        fill
                        objectFit="cover"
                      />
                    </GlareHover>
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-4 py-2 rounded-full flex items-center gap-2 shadow-sm">
                      <Clock size={14} className="text-primary" />
                      <span className="text-xs font-bold uppercase tracking-wide">{t(`content.tour_${itinerary.id.replace(/-/g, '_')}_duration`, { defaultValue: itinerary.duration })}</span>
                    </div>
                  </div>

                  {/* Summary Section */}
                  <div className="w-full md:w-3/5 p-8 md:p-10 flex flex-col justify-center">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-serif text-3xl text-dark">{t(`content.tour_${itinerary.id.replace(/-/g, '_')}_title`, { defaultValue: itinerary.title })}</h3>
                      <span className="bg-orange-50 text-primary px-4 py-2 rounded-lg font-bold text-sm">
                        {t('content.priceOnRequest')}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {itinerary.locations.map((loc, i) => (
                        <span key={i} className="text-xs font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full uppercase tracking-wider">
                          {loc}
                        </span>
                      ))}
                    </div>

                    <p className="text-gray-600 mb-8 leading-relaxed">
                      {t(`content.tour_${itinerary.id.replace(/-/g, '_')}_description`, { defaultValue: itinerary.description })}
                    </p>

                    <div className="flex gap-4">
                      <button
                        onClick={() => toggleItinerary(itinerary.id)}
                        className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-medium transition-all uppercase tracking-wide ${expandedItinerary === itinerary.id
                          ? 'bg-dark text-white shadow-lg'
                          : 'border border-primary text-primary hover:bg-primary/10 hover:shadow-md'
                          }`}
                      >
                        {expandedItinerary === itinerary.id ? t('content.closeItinerary') : t('content.viewDayByDay')}
                        {expandedItinerary === itinerary.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </button>
                      <button
                        className="flex-1 bg-primary hover:bg-[#c4492e] text-white px-6 py-3 rounded-lg text-sm font-medium transition-all uppercase tracking-wide shadow-md hover:shadow-lg active:scale-95"
                        onClick={() => bookSafari(itinerary.id, t(`content.tour_${itinerary.id.replace(/-/g, '_')}_title`, { defaultValue: itinerary.title }))}
                      >
                        {t('navigation.bookNow')}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Expanded Details */}
                <AnimatePresence>
                  {expandedItinerary === itinerary.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="bg-gradient-to-b from-stone-50 to-white border-t border-gray-200 overflow-hidden"
                    >
                      <div className="p-8 md:p-10">
                        {itinerary.itineraryPdf && (
                          <div className="mb-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                            <div className="flex flex-col gap-3 border-b border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                              <div>
                                <h4 className="font-serif text-xl text-dark">{t('content.fullItinerary')}</h4>
                                <p className="mt-1 text-sm text-gray-500">{t('content.reviewItinerary', { title: t(`content.tour_${itinerary.id.replace(/-/g, '_')}_title`, { defaultValue: itinerary.title }) })}</p>
                              </div>
                              <a
                                href={itinerary.itineraryPdf}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-primary/85 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                              >
                                {t('content.openPdf')}
                              </a>
                            </div>
                            <iframe
                              src={`${itinerary.itineraryPdf}#view=FitH`}
                              title={`${t(`content.tour_${itinerary.id.replace(/-/g, '_')}_title`, { defaultValue: itinerary.title })} ${t('content.fullItinerary')}`}
                              className="h-[55vh] min-h-[420px] w-full bg-stone-50 sm:h-[620px]"
                            />
                          </div>
                        )}

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Viz Placeholder */}
      <section className="py-20 bg-black text-white text-center">
        <div className="container mx-auto px-6">
          <div className="bg-gray-900 rounded-xl p-8 max-w-5xl mx-auto border border-gray-800 relative overflow-hidden min-h-[400px] flex flex-col items-center justify-center">
            {/* Abstract Map UI */}
            <div className="absolute inset-0 opacity-20">
              {/* Just lines and dots to simulate a map */}
              <svg className="w-full h-full" viewBox="0 0 800 400">
                <path d="M100,300 Q250,100 400,200 T700,150" fill="none" stroke="#DD5536" strokeWidth="2" strokeDasharray="5,5" />
                <circle cx="100" cy="300" r="4" fill="white" />
                <circle cx="400" cy="200" r="4" fill="white" />
                <circle cx="700" cy="150" r="4" fill="white" />
              </svg>
            </div>

            <Map size={48} className="text-primary mb-6 relative z-10" />
            <h2 className="font-serif text-3xl mb-4 relative z-10">{t('content.safariMap')}</h2>
            <p className="text-gray-400 max-w-lg mx-auto mb-8 relative z-10">
              Visualize your journey from the highlands to the plains. See how our properties connect to key wildlife corridors.
            </p>
            <div className="relative z-10 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
              {t('content.comingSoon')}
            </div>
          </div>
        </div>
      </section>

      {/* Customization CTA */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="container mx-auto px-6">
          <Compass size={48} className="mx-auto mb-6 text-white/80" />
          <h2 className="font-serif text-4xl mb-6">{t('content.createYourPath')}</h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            {t('content.customizeDescription')}
          </p>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
            {t('content.customizeSafari')}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Safaris;
