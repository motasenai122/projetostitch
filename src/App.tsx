/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  ShieldCheck, 
  Sparkles, 
  Snowflake, 
  CheckCircle2, 
  Quote, 
  Star,
  ArrowRight,
  ArrowUpRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/70 backdrop-blur-xl border-b border-brand-primary/5 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center">
            <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white" />
          </div>
          <span className="text-xl font-semibold tracking-tight text-brand-deep">FreshMint</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {['Science', 'Shop', 'Reviews', 'FAQ'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-sm font-medium text-brand-muted hover:text-brand-primary transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <button className="p-2 text-brand-muted hover:text-brand-primary transition-colors">
            <ShoppingBag size={20} />
          </button>
          <button className="hidden md:block bg-brand-primary text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:opacity-90 transition-all active:scale-95">
            Shop Now
          </button>
          <button 
            className="md:hidden p-2 text-brand-deep"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-b border-brand-primary/5 p-6 flex flex-col gap-4 md:hidden glass-card"
          >
            {['Science', 'Shop', 'Reviews', 'FAQ'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-lg font-medium text-brand-deep"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button className="w-full bg-brand-primary text-white py-3 rounded-full font-semibold">
              Shop Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const FeatureCard = ({ iconPath: Icon, title, description, delay = 0 }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay }}
    className="glass-card p-10 rounded-xl flex flex-col items-start gap-6 hover:shadow-xl transition-all duration-500 group"
  >
    <div className="p-4 bg-brand-primary-container rounded-lg text-brand-primary group-hover:scale-110 transition-transform duration-300">
      <Icon size={32} strokeWidth={1.5} />
    </div>
    <h3 className="text-2xl font-medium text-brand-deep underline underline-offset-4 decoration-transparent group-hover:decoration-brand-primary/30 transition-all">
      {title}
    </h3>
    <p className="text-brand-muted leading-relaxed">
      {description}
    </p>
  </motion.div>
);

const TestimonialCard = ({ name, title, quote, rating = 5 }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    className="glass-card p-12 rounded-2xl relative overflow-hidden group"
  >
    <Quote className="absolute -top-4 -right-4 w-32 h-32 text-brand-primary/5 group-hover:text-brand-primary/10 transition-colors" />
    <div className="flex gap-1 mb-6">
      {[...Array(rating)].map((_, i) => (
        <Star key={i} size={16} fill="currentColor" className="text-brand-primary" />
      ))}
    </div>
    <p className="text-lg text-brand-deep mb-8 italic leading-relaxed relative z-10">
      "{quote}"
    </p>
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 bg-brand-primary-container rounded-full flex items-center justify-center">
        <span className="text-brand-primary font-bold text-sm">{name.charAt(0)}</span>
      </div>
      <div>
        <h5 className="font-semibold text-brand-deep">{name}</h5>
        <p className="text-xs text-brand-muted uppercase tracking-widest">{title}</p>
      </div>
    </div>
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden hero-gradient pt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="z-10 space-y-8"
          >
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-brand-primary-container text-brand-primary text-xs font-semibold tracking-widest uppercase">
              Pureza Clínica Certificada
            </div>
            <h1 className="text-5xl md:text-7xl font-semibold leading-[1.1] tracking-tight text-brand-deep">
              O Futuro do Sorriso é <span className="text-brand-primary italic">Puro</span> e Fresco
            </h1>
            <p className="text-lg text-brand-muted max-w-lg leading-relaxed">
              Combinando biotecnologia de ponta com ingredientes botânicos orgânicos para uma experiência de higiene oral que redefine o luxo clínico.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="bg-brand-primary text-white px-8 py-4 rounded-full font-semibold hover:opacity-90 transition-all shadow-lg shadow-brand-primary/20 flex items-center gap-2 group">
                Experimente Agora
                <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
              <button className="bg-transparent border border-brand-primary/20 px-8 py-4 rounded-full font-semibold hover:bg-white/50 transition-all">
                Saiba Mais
              </button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute inset-0 bg-brand-primary/5 rounded-full blur-3xl -z-10 transform translate-y-10 scale-125" />
            <img 
              referrerPolicy="no-referrer"
              alt="FreshMint Toothpaste Tube" 
              className="w-full h-auto drop-shadow-[0_35px_35px_rgba(0,0,0,0.1)] hover:scale-105 transition-transform duration-700"
              src="https://images.unsplash.com/photo-1610484726428-24c1ba62cddc?q=80&w=2070&auto=format&fit=crop" 
            />
            {/* Floating Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 glass-card p-6 rounded-2xl hidden lg:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-primary flex items-center justify-center text-white">
                  <Star size={20} fill="currentColor" />
                </div>
                <div>
                  <div className="text-sm font-bold">99.9% Pureza</div>
                  <div className="text-xs text-brand-muted">Biologicamente Ativo</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="science" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-24">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-semibold text-brand-deep mb-6"
            >
              Excelência Sensorial
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-brand-muted max-w-2xl mx-auto leading-relaxed"
            >
              Desenvolvido por dentistas para proporcionar resultados visíveis sem comprometer a integridade do seu esmalte.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              iconPath={Sparkles}
              title="Branqueamento Natural"
              description="Fórmula com carvão ativado e minerais finos que removem manchas superficiais sem abrasão excessiva."
              delay={0}
            />
            <FeatureCard 
              iconPath={ShieldCheck}
              title="Proteção 24h"
              description="Escudo remineralizante que protege contra cáries e sensibilidade ao longo de todo o dia e noite."
              delay={0.1}
            />
            <FeatureCard 
              iconPath={Snowflake}
              title="Sabor Menta Ártica"
              description="Infusão de menta orgânica de colheita tardia para um hálito instantaneamente fresco e duradouro."
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* Product Detail Section */}
      <section className="py-32 bg-brand-surface-container overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-20 items-center">
          <div className="md:col-span-7 relative">
            <motion.div
              initial={{ opacity: 0, rotate: -2 }}
              whileInView={{ opacity: 1, rotate: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden shadow-2xl"
            >
              <img 
                referrerPolicy="no-referrer"
                alt="Product Scientific Focus" 
                className="w-full h-auto"
                src="https://images.unsplash.com/photo-1559839734-2b71f1e3c7e0?q=80&w=2070&auto=format&fit=crop" 
              />
              <div className="absolute inset-0 bg-brand-primary/10 mix-blend-overlay" />
            </motion.div>

            {/* Float Overlays */}
            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="absolute -right-8 top-1/4 glass-card p-6 rounded-2xl hidden md:block max-w-[260px] shadow-2xl"
            >
              <span className="text-xs font-bold text-brand-primary mb-2 block uppercase tracking-widest">Ingrediente Ativo</span>
              <h4 className="text-xl font-semibold text-brand-deep mb-1">Hidroxiapatita</h4>
              <p className="text-sm text-brand-muted leading-relaxed">Reconstrói o esmalte de forma biomimética e natural.</p>
            </motion.div>

            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="absolute -left-8 bottom-1/4 glass-card p-6 rounded-2xl hidden md:block max-w-[260px] shadow-2xl"
            >
              <span className="text-xs font-bold text-brand-primary mb-2 block uppercase tracking-widest">Essência Botânica</span>
              <h4 className="text-xl font-semibold text-brand-deep mb-1">Menta Orgânica</h4>
              <p className="text-sm text-brand-muted leading-relaxed">Cultivada de forma sustentável para pureza absoluta sem aditivos.</p>
            </motion.div>
          </div>

          <div className="md:col-span-5 space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-semibold text-brand-deep mb-6">Ciência sem Compromissos</h2>
              <p className="text-lg text-brand-muted leading-relaxed">
                Nossa fórmula elimina sulfatos, parabenos e corantes artificiais, focando apenas no que o seu sorriso realmente precisa para brilhar naturalmente.
              </p>
            </motion.div>
            
            <motion.ul className="space-y-6">
              {[
                "100% Vegano e Cruelty-Free",
                "Embalagem de Alumínio Infinitamente Reciclável",
                "pH Balanceado para Saúde da Microbiota Oral"
              ].map((text, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-primary flex items-center justify-center text-white">
                    <CheckCircle2 size={16} />
                  </div>
                  <span className="text-brand-deep font-medium">{text}</span>
                </motion.li>
              ))}
            </motion.ul>

            <button className="text-brand-primary font-bold flex items-center gap-2 group">
              Explorar nossa biotecnologia
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-semibold text-brand-deep mb-6">Recomendado por Especialistas</h2>
            <p className="text-lg text-brand-muted max-w-2xl mx-auto leading-relaxed">
              O que dizem os profissionais que cuidam dos sorrisos mais exigentes do mundo em todo o cenário clínico internacional.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <TestimonialCard 
              name="Dr. Ricardo Menezes"
              title="Especialista em Odontologia Estética"
              quote="A FreshMint conseguiu unir o rigor clínico da hidroxiapatita com uma experiência de uso extremamente prazerosa. É o produto que eu recomendo para quem busca o máximo de cuidado em casa."
            />
            <TestimonialCard 
              name="Dra. Beatriz Santos"
              title="Periodontista e Pesquisadora"
              quote="A pureza dos ingredientes é o que mais me impressionou. Finalmente uma alternativa premium que respeita a saúde periodontal sem aditivos desnecessários."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-brand-primary rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,rgba(255,255,255,0.2),transparent)]" />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative z-10 space-y-8"
          >
            <h2 className="text-4xl md:text-6xl font-semibold">Transforme seu cuidado diário</h2>
            <p className="text-xl text-white/80 max-w-xl mx-auto">
              Junte-se a milhares de pessoas que já elevaram sua rotina de higiene para um patamar de luxo clínico.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center pt-4">
              <button className="bg-white text-brand-primary px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-all shadow-xl">
                Começar agora
              </button>
              <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-full font-bold text-lg hover:bg-white/20 transition-all">
                Ver todos os produtos
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-brand-primary/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white" />
                </div>
                <span className="text-2xl font-bold tracking-tight text-brand-deep">FreshMint</span>
              </div>
              <p className="text-brand-muted max-w-xs leading-relaxed font-medium">
                © 2024 AETHER Dental Systems.<br />Clinically Pure. Visually Refined.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              <div className="space-y-6">
                <h6 className="font-bold uppercase tracking-widest text-xs text-brand-deep">Shop</h6>
                <ul className="space-y-4 text-brand-muted font-medium">
                  <li><a href="#" className="hover:text-brand-primary transition-colors">Bundles</a></li>
                  <li><a href="#" className="hover:text-brand-primary transition-colors">Essentials</a></li>
                  <li><a href="#" className="hover:text-brand-primary transition-colors">Gifts</a></li>
                </ul>
              </div>
              <div className="space-y-6">
                <h6 className="font-bold uppercase tracking-widest text-xs text-brand-deep">Company</h6>
                <ul className="space-y-4 text-brand-muted font-medium">
                  <li><a href="#" className="hover:text-brand-primary transition-colors">About</a></li>
                  <li><a href="#" className="hover:text-brand-primary transition-colors">Sustainability</a></li>
                  <li><a href="#" className="hover:text-brand-primary transition-colors">Careers</a></li>
                </ul>
              </div>
              <div className="space-y-6">
                <h6 className="font-bold uppercase tracking-widest text-xs text-brand-deep">Help</h6>
                <ul className="space-y-4 text-brand-muted font-medium">
                  <li><a href="#" className="hover:text-brand-primary transition-colors">Shipping</a></li>
                  <li><a href="#" className="hover:text-brand-primary transition-colors">Returns</a></li>
                  <li><a href="#" className="hover:text-brand-primary transition-colors">Contact</a></li>
                </ul>
              </div>
              <div className="space-y-6">
                <h6 className="font-bold uppercase tracking-widest text-xs text-brand-deep">Social</h6>
                <ul className="space-y-4 text-brand-muted font-medium">
                  <li><a href="#" className="hover:text-brand-primary transition-colors">Instagram</a></li>
                  <li><a href="#" className="hover:text-brand-primary transition-colors">Twitter</a></li>
                  <li><a href="#" className="hover:text-brand-primary transition-colors">LinkedIn</a></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="pt-10 border-t border-brand-primary/5 flex flex-col md:flex-row justify-between items-center gap-6 text-sm font-medium text-brand-muted">
            <div className="flex gap-8">
              <a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-brand-primary transition-colors">Terms of Service</a>
            </div>
            <div className="flex gap-4">
              <span>Made with clinical precision</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
