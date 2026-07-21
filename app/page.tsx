import Link from 'next/link';
import { ArrowRight, Star, Mail, Linkedin, Phone, MapPin, Clock } from 'lucide-react';
import { FadeIn, ParallaxImage, StaggerChildren } from '@/components/ui/animations';
import { ContactForm } from '@/components/contact/ContactForm';
import { CalendlyWidget } from '@/components/booking/CalendlyWidget';
import { LinkedInFeed } from '@/components/social/LinkedInFeed';
import { fetchTestimonials } from '@/lib/cms';
import { siteConfig } from '@/config/site';
import { LinkPreview } from '@/components/ui/link-preview';

const capabilities = [
  {
    number: '01',
    title: 'Treasury Architecture',
    desc: 'We map your cash conversion cycle against institutional investment policies to engineer a treasury framework that preserves liquidity while maximizing non-operating yield.',
    points: ['Liquidity Modeling', 'Yield Optimization Strategy', 'Bank Fee Arbitration', 'Cash Sweep Structuring']
  },
  {
    number: '02',
    title: 'Credit Restructuring',
    desc: 'Covenants should not constrict growth. We model your operating realities and negotiate term sheets that provide maximum headroom, lower cost of capital, and covenant flexibility.',
    points: ['Covenant Renegotiation', 'Asset-Based Facility Structuring', 'Revolver Expansion', 'Syndicated Debt Strategy']
  },
  {
    number: '03',
    title: 'Institutional Defense',
    desc: 'The bank’s agenda is not your agenda. We act as your external corporate finance layer, defending your margins during annual reviews, audits, and credit committee renewals.',
    points: ['Credit Review Preparation', 'RFP Orchestration', 'Multi-Bank Diversification', 'Lender Due Diligence']
  },
  {
    number: '04',
    title: 'M&A Capital Structuring',
    desc: 'When executing a roll-up or singular acquisition, the debt structure defines the outcome. We engineer acquisition financing that aligns with your post-merger integration timeline.',
    points: ['LBO Debt Structuring', 'Acquisition Facility Sizing', 'Mezzanine Debt Sourcing', 'Post-Merger Capital Strategy']
  }
];

export default async function HomePage() {
  const testimonials = await fetchTestimonials();

  return (
    <>
      <div className="noise-overlay" />

      {/* =====================================================================
          HOME
      ======================================================================*/}
      <div id="home">
        {/* ─── HERO ─────────────────────────────────────── */}
        <section className="section section-dark" style={{ paddingBottom: '2rem', minHeight: '100vh', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', width: '100%' }}>
          <div className="glow-blob" style={{ top: '-10%', right: '-10%' }} />
          
          {/* Image: absolutely positioned, completely independent of text layout */}
          <div style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '48%',
            height: '100%',
            animation: 'imgFadeIn 1.2s ease 0.3s both',
          }}>
            <ParallaxImage
              src="/images/hero_abstract.jpg"
              alt="Abstract metallic forms"
              className="image-wrapper"
              speed={0.15}
            />
          </div>

          {/* Text: flows normally, never affected by the image */}
          <div className="container" style={{ position: 'relative', zIndex: 10 }}>
            <div style={{ maxWidth: '55%' }}>
              <FadeIn delay={0.1}>
                <span className="eyebrow eyebrow-dark" style={{ color: '#d4af37' }}>Nexus Advisory</span>
              </FadeIn>
              <FadeIn delay={0.3}>
                <h1 className="heading-display">
                  Capital Architecture<br/>for the Mid-Market.
                </h1>
              </FadeIn>
              <FadeIn delay={0.5}>
                <p className="body-lg" style={{ maxWidth: '480px', marginBottom: '3rem' }}>
                  We engineer sophisticated banking structures, optimize working capital, and orchestrate treasury operations for enterprise clients operating in complex financial landscapes.
                </p>
              </FadeIn>
              <FadeIn delay={0.7}>
                <Link href="#contact" className="btn btn-primary">
                  Initiate Engagement <ArrowRight size={18} />
                </Link>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ─── EDITORIAL NARRATIVE ─── */}
        <section className="section section-light" style={{ padding: '12rem 0' }}>
          <div className="container">
            <div className="grid-12">
              <div style={{ gridColumn: '2 / span 4' }}>
                <FadeIn direction="up">
                  <span className="eyebrow eyebrow-dark">The Divide</span>
                  <h2 className="heading-lg" style={{ marginTop: '1rem' }}>
                    The asymmetry of banking knowledge.
                  </h2>
                </FadeIn>
              </div>
              <div style={{ gridColumn: '7 / span 5' }}>
                <FadeIn direction="up" delay={0.2}>
                  <p className="body-lg" style={{ marginBottom: '2rem' }}>
                    Most enterprises negotiate against institutions without realizing the structural disadvantage they face. We exist to bridge that divide, bringing institutional-grade banking strategy to the middle market.
                  </p>
                  <div style={{ display: 'flex', gap: '3rem', borderTop: '1px solid #e4e4e7', paddingTop: '2rem' }}>
                    <div>
                      <div style={{ fontSize: '3rem', fontWeight: 800, color: '#18181b', lineHeight: 1 }}>$2B+</div>
                      <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#52525b', marginTop: '0.5rem' }}>Capital Advised</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '3rem', fontWeight: 800, color: '#18181b', lineHeight: 1 }}>98%</div>
                      <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#52525b', marginTop: '0.5rem' }}>Client Retention</div>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* ─── ASYMMETRICAL SERVICES ───────────────────── */}
        <section className="section section-dark" style={{ overflow: 'hidden' }}>
          <div className="glow-blob" style={{ top: '30%', left: '-20%' }} />
          <div className="container">
            <FadeIn>
              <span className="eyebrow" style={{ color: '#d4af37' }}>Core Capabilities</span>
            </FadeIn>
            
            {/* Service 1 */}
            <div className="grid-12" style={{ alignItems: 'center', marginTop: '4rem', marginBottom: '8rem' }}>
              <div style={{ gridColumn: '1 / span 5', height: '600px', animation: 'imgFadeIn 1s ease 0.2s both' }}>
                <ParallaxImage src="/images/treasury_glass.jpg" alt="Treasury Optimization" speed={0.1} />
              </div>
              <div style={{ gridColumn: '7 / span 5' }}>
                <FadeIn direction="left">
                  <div style={{ fontSize: '0.875rem', color: '#d4af37', marginBottom: '1rem', fontWeight: 700 }}>01</div>
                  <h3 className="heading-xl">Treasury Architecture</h3>
                  <p className="body-lg" style={{ marginBottom: '2rem' }}>
                    Liquidity is the lifeblood of the enterprise. We engineer resilient treasury frameworks that protect core assets while systematically optimizing yield and eliminating bank friction.
                  </p>
                  <Link href="#services" className="btn btn-outline" style={{ padding: '0.75rem 1.5rem' }}>Explore Treasury <ArrowRight size={16} /></Link>
                </FadeIn>
              </div>
            </div>

            {/* Service 2 */}
            <div className="grid-12" style={{ alignItems: 'center', marginBottom: '4rem' }}>
              <div style={{ gridColumn: '2 / span 5' }}>
                <FadeIn direction="right">
                  <div style={{ fontSize: '0.875rem', color: '#d4af37', marginBottom: '1rem', fontWeight: 700 }}>02</div>
                  <h3 className="heading-xl">Capital Restructuring</h3>
                  <p className="body-lg" style={{ marginBottom: '2rem' }}>
                    Debt should serve strategy, not dictate it. We intervene in complex credit relationships to restructure term loans and revolving facilities, aligning your capital structure with actual operating cycles.
                  </p>
                  <Link href="#services" className="btn btn-outline" style={{ padding: '0.75rem 1.5rem' }}>Explore Lending <ArrowRight size={16} /></Link>
                </FadeIn>
              </div>
              <div style={{ gridColumn: '8 / span 5', height: '600px', animation: 'imgFadeIn 1s ease 0.2s both' }}>
                <ParallaxImage src="/images/strategic_metal.jpg" alt="Strategic Restructuring" speed={0.1} />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* =====================================================================
          ABOUT
      ======================================================================*/}
      <div id="about">
        {/* ─── HERO EDITORIAL ────────────────────────────── */}
        <section className="section section-dark" style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
          <div className="glow-blob" style={{ top: '-20%', left: '-20%' }} />
          <div className="container">
            <div className="grid-12">
              <div style={{ gridColumn: '1 / span 10', zIndex: 10 }}>
                <FadeIn>
                  <span className="eyebrow" style={{ color: '#d4af37' }}>The Nexus Thesis</span>
                </FadeIn>
                <FadeIn delay={0.1}>
                  <h1 className="heading-display" style={{ marginTop: '1rem', marginBottom: '2rem' }}>
                    Banks have institutional advocates.<br/>You should too.
                  </h1>
                </FadeIn>
              </div>
              <div style={{ gridColumn: '7 / span 5' }}>
                <FadeIn delay={0.3}>
                  <p className="body-lg" style={{ color: '#a1a1aa' }}>
                    The middle market generates the majority of economic growth, yet it is routinely underserved by legacy banking institutions. Nexus Advisory was formed by former institutional bankers who realized that corporate finance leaders were entering negotiations fundamentally disadvantaged by an asymmetry of information.
                  </p>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* ─── MANIFESTO (Full width pull quote) ───────── */}
        <section className="section section-light" style={{ padding: '8rem 0' }}>
          <div className="container">
            <FadeIn direction="up">
              <h2 className="heading-xl" style={{ textAlign: 'center', maxWidth: '1000px', margin: '0 auto', color: '#18181b', lineHeight: 1.2 }}>
                &ldquo;We don’t just advise. We intercede. We sit across the table from your institutional lenders and force transparency into opaque credit models.&rdquo;
              </h2>
            </FadeIn>
          </div>
        </section>

        {/* ─── PRINCIPLES ──────────────────────────────── */}
        <section className="section section-dark">
          <div className="container">
            <FadeIn>
              <span className="eyebrow" style={{ color: '#d4af37' }}>Founding Principles</span>
            </FadeIn>
            <div className="grid-12" style={{ marginTop: '4rem' }}>
              <div style={{ gridColumn: '1 / span 4' }}>
                <FadeIn direction="up" delay={0.1}>
                  <h3 className="heading-lg" style={{ marginBottom: '1rem' }}>Absolute Precision</h3>
                  <div style={{ width: '2rem', height: '1px', backgroundColor: '#d4af37', marginBottom: '1.5rem' }} />
                  <p className="body-lg">
                    Every recommendation we make is grounded in rigorous financial analysis, modeled against real market intelligence and live interbank data. We do not guess.
                  </p>
                </FadeIn>
              </div>
              <div style={{ gridColumn: '5 / span 4' }}>
                <FadeIn direction="up" delay={0.2}>
                  <h3 className="heading-lg" style={{ marginBottom: '1rem' }}>Fiduciary Discretion</h3>
                  <div style={{ width: '2rem', height: '1px', backgroundColor: '#d4af37', marginBottom: '1.5rem' }} />
                  <p className="body-lg">
                    Operating in the shadows of institutional finance requires absolute confidentiality. Your strategic data and corporate trajectory remain strictly protected.
                  </p>
                </FadeIn>
              </div>
              <div style={{ gridColumn: '9 / span 4' }}>
                <FadeIn direction="up" delay={0.3}>
                  <h3 className="heading-lg" style={{ marginBottom: '1rem' }}>Unyielding Leverage</h3>
                  <div style={{ width: '2rem', height: '1px', backgroundColor: '#d4af37', marginBottom: '1.5rem' }} />
                  <p className="body-lg">
                    We are not bound by bank allegiances. We architect multi-institution competition to manufacture leverage where our clients previously had none.
                  </p>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* =====================================================================
          SERVICES
      ======================================================================*/}
      <div id="services">
        {/* ─── HERO ─────────────────────────────────────── */}
        <section className="section section-dark" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
          <div className="glow-blob" style={{ top: '20%', right: '-20%' }} />
          <div className="container">
            <div className="grid-12">
              <div style={{ gridColumn: '1 / span 10', zIndex: 10 }}>
                <FadeIn>
                  <span className="eyebrow" style={{ color: '#d4af37' }}>Our Capabilities</span>
                </FadeIn>
                <FadeIn delay={0.1}>
                  <h1 className="heading-display" style={{ marginTop: '1rem', marginBottom: '2rem' }}>
                    Strategic intervention across the capital stack.
                  </h1>
                </FadeIn>
              </div>
              <div style={{ gridColumn: '7 / span 5' }}>
                <FadeIn delay={0.3}>
                  <p className="body-lg" style={{ color: '#a1a1aa' }}>
                    We deploy institutional tactics to optimize your commercial banking relationships, restructure your debt facilities, and secure your treasury operations against counterparty risk.
                  </p>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* ─── STICKY SCROLL SECTION ───────────────────── */}
        <section className="section section-light" style={{ padding: '8rem 0' }}>
          <div className="container">
            <div className="grid-12">
              
              {/* Left Sticky Header */}
              <div style={{ gridColumn: '1 / span 4' }}>
                <div style={{ position: 'sticky', top: '120px' }}>
                  <FadeIn direction="right">
                    <h2 className="heading-xl" style={{ color: '#18181b', marginBottom: '1rem' }}>Surgical. <br/>Methodical. <br/>Uncompromising.</h2>
                    <p className="body-lg" style={{ color: '#52525b' }}>
                      We do not offer generic consulting. We execute precise tactical mandates across four distinct domains.
                    </p>
                  </FadeIn>
                </div>
              </div>

              {/* Right Scrolling Content */}
              <div style={{ gridColumn: '6 / span 7', display: 'flex', flexDirection: 'column', gap: '8rem' }}>
                {capabilities.map((cap, i) => (
                  <FadeIn key={cap.number} direction="up" delay={0.1}>
                    <div style={{ borderTop: '2px solid #18181b', paddingTop: '2rem' }}>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', marginBottom: '1.5rem' }}>
                        <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#d4af37', fontFamily: 'var(--font-heading)' }}>{cap.number}</span>
                        <h3 className="heading-lg" style={{ color: '#18181b', margin: 0 }}>{cap.title}</h3>
                      </div>
                      <p className="body-lg" style={{ color: '#3f3f46', marginBottom: '2rem' }}>{cap.desc}</p>
                      
                      {/* Points grid */}
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        {cap.points.map((point) => (
                          <div key={point} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', background: '#f4f4f5', borderRadius: '4px' }}>
                            <div style={{ width: '6px', height: '6px', backgroundColor: '#d4af37', borderRadius: '50%' }} />
                            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#27272a' }}>{point}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>

            </div>
          </div>
        </section>
      </div>

      {/* =====================================================================
          TESTIMONIALS
      ======================================================================*/}
      <div id="testimonials">
        {/* Page Header */}
        <section style={{ background: 'linear-gradient(160deg, #060c18 0%, #0d1526 60%, #112240 100%)', color: '#fff', padding: '10rem 0 5rem', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(59,130,196,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,196,0.04) 1px, transparent 1px)', backgroundSize: '60px 60px', pointerEvents: 'none' }} />
          <div className="container" style={{ position: 'relative', maxWidth: '760px' }}>
            <FadeIn>
              <span className="eyebrow">Client Stories</span>
              <h2 className="heading-display" style={{ color: '#fff', marginBottom: '1.25rem' }}>
                What Finance Leaders Say About Us
              </h2>
              <p style={{ color: '#93b4d8', fontSize: '1.0625rem', lineHeight: 1.8 }}>
                Real outcomes from CFOs, CEOs, and Finance Directors who partnered with Nexus Advisory to solve their most complex banking challenges.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* Testimonials */}
        <section className="section bg-light">
          <div className="container">
            <StaggerChildren
              staggerDelay={0.1}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}
            >
              {testimonials.map(({ quote, name, title, company }) => (
                <div key={name} className="testimonial-card">
                  <div style={{ display: 'flex', gap: '0.25rem' }}>
                    {[...Array(5)].map((_, i) => <Star key={i} size={15} fill="#c9a84c" color="#c9a84c" />)}
                  </div>
                  <p style={{ color: '#1e293b', lineHeight: 1.8, fontStyle: 'italic', flexGrow: 1, fontSize: '0.9375rem' }}>
                    &ldquo;{quote}&rdquo;
                  </p>
                  <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1rem' }}>
                    <div style={{ fontWeight: 700, color: '#0d1526' }}>{name}</div>
                    <div style={{ color: '#1a3a6b', fontSize: '0.875rem', fontWeight: 600 }}>{title}</div>
                    <div style={{ color: '#94a3b8', fontSize: '0.8125rem', marginTop: '0.2rem' }}>{company}</div>
                  </div>
                </div>
              ))}
            </StaggerChildren>
          </div>
        </section>
      </div>

      {/* =====================================================================
          CONTACT
      ======================================================================*/}
      <div id="contact">
        {/* Page Header */}
        <section style={{ background: 'linear-gradient(160deg, #060c18 0%, #0d1526 60%, #112240 100%)', color: '#fff', padding: '10rem 0 5rem', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(59,130,196,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,196,0.04) 1px, transparent 1px)', backgroundSize: '60px 60px', pointerEvents: 'none' }} />
          <div className="container" style={{ position: 'relative', maxWidth: '680px' }}>
            <FadeIn>
              <span className="eyebrow">Get In Touch</span>
              <h2 className="heading-display" style={{ color: '#fff', marginBottom: '1.25rem' }}>
                Let&apos;s Talk About<br />Your Capital Needs
              </h2>
              <p style={{ color: '#93b4d8', fontSize: '1.0625rem', lineHeight: 1.8 }}>
                Schedule a complimentary 30-minute discovery call. No pitch — just an honest conversation about where we can help.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* Form + Info */}
        <section className="section bg-light">
          <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'start' }}>
            {/* Contact Form */}
            <FadeIn direction="right">
              <ContactForm />
            </FadeIn>

            {/* Info Panel */}
            <FadeIn direction="left" delay={0.15}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {/* Calendly Widget */}
                <div className="card card-dark" style={{ padding: '2rem' }}>
                  <h3 style={{ color: '#fff', marginBottom: '0.625rem' }}>Prefer to Book Directly?</h3>
                  <p style={{ color: '#93b4d8', fontSize: '0.9375rem', lineHeight: 1.75, marginBottom: '1.5rem' }}>
                    Pick a time directly on our calendar for a 30-minute discovery meeting.
                  </p>
                  <CalendlyWidget url={siteConfig.calendlyUrl} height="450px" />
                </div>
                
                {/* Contact Info */}
                <div className="card">
                  <h3 style={{ marginBottom: '1rem' }}>Contact Information</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                    <a href={`mailto:${siteConfig.contact.email}`} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#1a3a6b', textDecoration: 'none', fontWeight: 500 }}>
                      <Mail size={18} /> {siteConfig.contact.email}
                    </a>
                    <a href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#1a3a6b', textDecoration: 'none', fontWeight: 500 }}>
                      <Phone size={18} /> {siteConfig.contact.phone}
                    </a>
                    <LinkPreview url={siteConfig.socials.linkedin} isStatic imageSrc="/images/Linkedin.png" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#1a3a6b', textDecoration: 'none', fontWeight: 500 }}>
                      <Linkedin size={18} /> Connect on LinkedIn
                    </LinkPreview>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* LinkedIn Feed Section */}
          <div className="container" style={{ marginTop: '5rem', borderTop: '1px solid #e2e8f0', paddingTop: '4rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '2.5rem' }}>
              <div>
                <h3 className="heading-lg" style={{ color: '#18181b', margin: 0 }}>Latest Insights</h3>
                <p className="body-lg" style={{ color: '#52525b', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                  Updates from our leadership team on working capital strategy and commercial lending.
                </p>
              </div>
              <LinkPreview
                url={siteConfig.socials.linkedin}
                isStatic
                imageSrc="/images/Linkedin.png"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'none', fontSize: '0.875rem', fontWeight: 600, color: '#1a3a6b' }}
              >
                Follow on LinkedIn &rarr;
              </LinkPreview>
            </div>
            <div style={{ maxWidth: '800px' }}>
              <LinkedInFeed />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
