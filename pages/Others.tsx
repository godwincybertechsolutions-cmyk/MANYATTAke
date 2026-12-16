import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';
import { Coffee, Heart, ArrowRight, ShoppingBag, Droplets, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import StoryModal from '../components/StoryModal';
import ImpactReportModal from '../components/ImpactReportModal';
import OptimizedImage from '../components/OptimizedImage';
import { COFFEE_PRODUCTS, CSR_PROJECTS, BLOG_POSTS, CONCIERGE_1_WHATSAPP } from '../constants';
import { usePreferences } from '../context/PreferencesContext';

const Others: React.FC = () => {
  const { t } = useTranslation();
  const [selectedStory, setSelectedStory] = useState<number | null>(null);
  const [selectedReport, setSelectedReport] = useState<number | null>(null);
  const { formatPrice } = usePreferences();
  return (
    <div className="w-full">
      <Helmet>
        <title>Experiences, Stories & Lifestyle | New Manyatta Kenya</title>
        <meta name="description" content="Explore curated lifestyle experiences, authentic Kenyan coffee, CSR initiatives, and travel stories. Discover the magic of Manyatta through our unique offerings." />
        <meta name="keywords" content="Kenya lifestyle, authentic coffee, CSR projects, travel stories, Manyatta experiences" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Curated Experiences & Lifestyle | New Manyatta Kenya" />
        <meta property="og:description" content="Discover curated lifestyle experiences and authentic Kenyan stories" />
        <meta property="og:image" content="/assets/Others Hero Image/The-Narumoru-Route-Climb-up-Mount-Kenya.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://newmanyattakenya.com/others" />
      </Helmet>
      {/* Hero */}
      <div className="relative h-[50vh] w-full bg-stone-900">
        <OptimizedImage 
          src="/assets/Others%20Hero%20Image/The-Narumoru-Route-Climb-up-Mount-Kenya.jpg" 
          alt="Curated Lifestyle" 
          fill
          priority
          objectFit="cover"
          className="opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60"></div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center p-6"
        >
           <h1 className="font-serif text-5xl md:text-6xl text-white">{t('content.curatedCommunity')}</h1>
        </motion.div>
      </div>

      {/* Coffee Showcase */}
      <section className="py-24 bg-stone-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12 mb-16">
            <div className="md:w-1/2">
              <span className="text-primary font-bold uppercase tracking-widest text-xs mb-4 block">{t('content.pantry')}</span>
              <h2 className="font-serif text-4xl mb-6 text-dark">{t('content.coffeeTitle')}</h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Grown in the volcanic soils of Mt. Elgon, our exclusive coffee selection brings the rich, complex flavors of the Kenyan highlands to your cup. Hand-picked, sun-dried, and roasted to perfection.
              </p>
              <div className="flex items-center gap-4 text-sm font-medium text-dark">
                <div className="flex items-center gap-2">
                  <Coffee size={18} className="text-primary" /> {t('content.singleOrigin')}
                </div>
                <div className="flex items-center gap-2">
                  <Heart size={18} className="text-primary" /> {t('content.fairTrade')}
                </div>
              </div>
            </div>
            <div className="md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {COFFEE_PRODUCTS.map((product) => (
                <motion.div 
                  key={product.id} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5 }}
                  className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 group hover:shadow-lg hover:-translate-y-2 transition-all duration-300 hover:border-primary/30"
                >
                  <div className="aspect-square bg-gray-100 rounded-lg mb-4 overflow-hidden relative">
                    <OptimizedImage 
                      src={product.image} 
                      alt={product.name} 
                      fill
                      objectFit="cover"
                      className="group-hover:scale-105 transition-transform duration-500"
                    />
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="absolute bottom-3 right-3 bg-white p-2 rounded-full shadow-md text-primary hover:bg-primary hover:text-white transition-colors z-10"
                    >
                      <ShoppingBag size={18} />
                    </motion.button>
                  </div>
                  <h3 className="font-serif text-xl mb-1">{product.name}</h3>
                  <p className="text-xs text-gray-500 mb-3 uppercase tracking-wide">{product.roast}</p>
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-dark">{formatPrice(product.price)}</span>
                    <span className="text-xs text-gray-400 italic">{product.notes}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Official Merchandise Section */}
          <div className="mt-16 flex flex-col items-center gap-12 md:flex-row">
            <div className="w-full md:w-1/2">
              <span className="mb-4 block text-xs font-bold uppercase tracking-widest text-primary">{t('content.collection')}</span>
              <h3 className="mb-6 font-serif text-4xl text-dark md:text-5xl">{t('content.merchandise')}</h3>
              <p className="mb-8 leading-relaxed text-gray-600">
                Carry a little piece of Manyatta with you. Explore our collection of thoughtfully made apparel and travel essentials, designed for life on the road and inspired by the Kenyan highlands.
              </p>
              <div className="flex items-center gap-4 text-sm font-medium text-dark">
                <div className="flex items-center gap-2"><ShoppingBag size={18} className="text-primary" /> Signature essentials</div>
              </div>
            </div>

            <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 md:w-1/2">
              {[
                {
                  name: 'T-shirts',
                  image: '/assets/Merch/New Manyatta T-Shirt Design.png',
                  alt: 'Manyatta signature T-shirt',
                  description: 'Soft premium cotton apparel inspired by the Kenyan highlands.',
                  price: 'Ksh 2,800',
                },
                {
                  name: 'Caps',
                  image: '/assets/Merch/New Manyatta Cap Design.png',
                  alt: 'Manyatta signature cap',
                  description: 'Breathable embroidered cap made for sunny days and open-air adventures.',
                  price: 'Ksh 3,500',
                },
                {
                  name: 'Hoodies',
                  image: '/assets/Merch/New Manyatta Hoodie Design.png',
                  alt: 'Manyatta signature hoodie',
                  description: 'A warm everyday layer for cool highland mornings and evenings.',
                  price: 'Ksh 4,500',
                },
              ].map((item) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5 }}
                  className="group flex flex-col justify-between rounded-2xl border border-gray-100 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-primary/30 hover:shadow-lg"
                >
                  <div>
                    <div className="aspect-[4/3] rounded-xl overflow-hidden mb-5 bg-stone-100">
                      <OptimizedImage src={item.image} alt={item.alt} fill objectFit="cover" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full inline-block mb-3">
                      {t('content.apparel')}
                    </span>
                    <h4 className="font-serif text-xl text-dark mb-2">{item.name}</h4>
                    <p className="text-xs text-gray-500 mb-4 leading-relaxed">{item.description}</p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200/60">
                    <span className="font-medium text-dark text-sm">{item.price}</span>
                    <a href={CONCIERGE_1_WHATSAPP} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-primary hover:underline">
                      {t('content.orderConcierge')}
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CSR Section */}
      <section className="py-24 bg-dark text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 max-w-2xl mx-auto px-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] mb-4 block text-primary"><a href="#our-responsibility" className="hover:text-white transition-colors">{t('content.ourResponsibility')}</a></span>
            <h2 className="font-serif text-4xl md:text-5xl font-medium mb-6 text-white">{t('content.givingBack')}</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {CSR_PROJECTS.map((project, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col md:flex-row gap-6 bg-gray-800 rounded-2xl overflow-hidden hover:bg-gray-750 transition-all duration-300 cursor-pointer group hover:-translate-y-2 hover:shadow-xl" 
                onClick={() => setSelectedReport(index)}
              >
                <div className="md:w-2/5 h-64 md:h-auto overflow-hidden relative">
                  <OptimizedImage 
                    src={project.image} 
                    alt={project.title} 
                    fill
                    objectFit="cover"
                    className="group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-8 md:w-3/5 flex flex-col justify-center">
                  <h3 className="font-serif text-2xl mb-4 text-primary">{project.title}</h3>
                  <p className="text-gray-300 leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <motion.button 
                    whileHover={{ gap: "0.75rem" }}
                    className="inline-flex items-center gap-2 text-sm font-medium hover:text-primary transition-all"
                  >
                    {t('content.impactReport')} <ArrowRight size={16} />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog & Gallery Split */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 max-w-2xl mx-auto px-4 lg:hidden">
            <span className="text-xs font-bold uppercase tracking-[0.2em] mb-4 block text-primary"><a href="#the-journal" className="hover:text-dark transition-colors">The Journal</a></span>
            <h2 className="font-serif text-4xl md:text-5xl font-medium mb-6 text-dark">{t('content.stories')}</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            
            {/* Blog Section (2/3 width) */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-10">
                <BookOpen className="text-primary" />
                <a href="#the-journal" className="font-serif text-3xl text-dark hover:text-primary transition-colors">The Journal</a>
              </div>
              
              <div className="space-y-10">
                {BLOG_POSTS.map((post, index) => (
                  <motion.div 
                    key={index} 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group flex flex-col sm:flex-row gap-6 items-start border-b border-gray-200 pb-10 last:border-0 cursor-pointer hover:bg-stone-50 p-4 -mx-4 rounded-lg transition-all duration-300"
                  >
                    <div className="w-full sm:w-48 h-32 rounded-lg overflow-hidden shrink-0 relative">
                      <OptimizedImage 
                        src={post.image} 
                        alt={post.title} 
                        fill
                        objectFit="cover"
                        className="group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-primary uppercase tracking-wider mb-2 block">{post.date}</span>
                      <h3 className="font-serif text-2xl mb-3 group-hover:text-primary transition-colors cursor-pointer">{post.title}</h3>
                      <p className="text-gray-500 leading-relaxed text-sm mb-4">
                        {post.excerpt}
                      </p>
                      <motion.button 
                        whileHover={{ textDecoration: "underline", color: "#DD5536" }}
                        onClick={() => setSelectedStory(index)} 
                        className="text-dark text-sm font-medium underline decoration-gray-300 underline-offset-4 transition-all"
                      >
                        {t('content.readStory')}
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
      {selectedStory !== null && (
        <StoryModal
          isOpen={selectedStory !== null}
          onClose={() => setSelectedStory(null)}
          title={BLOG_POSTS[selectedStory]?.title || ''}
          date={BLOG_POSTS[selectedStory]?.date || ''}
          image={BLOG_POSTS[selectedStory]?.image || ''}
          author={BLOG_POSTS[selectedStory]?.author || 'New Manyatta Team'}
          content={BLOG_POSTS[selectedStory]?.fullContent || BLOG_POSTS[selectedStory]?.excerpt || ''}
        />
      )}

      {selectedReport !== null && (
        <ImpactReportModal
          isOpen={selectedReport !== null}
          onClose={() => setSelectedReport(null)}
          title={CSR_PROJECTS[selectedReport]?.title || ''}
          description={CSR_PROJECTS[selectedReport]?.description || ''}
          image={CSR_PROJECTS[selectedReport]?.image || ''}
          reportContent={CSR_PROJECTS[selectedReport]?.reportContent || CSR_PROJECTS[selectedReport]?.description || ''}
          year="2024"
          impact={CSR_PROJECTS[selectedReport]?.impact || []}
        />
      )}
    </div>
  );
};

export default Others;
