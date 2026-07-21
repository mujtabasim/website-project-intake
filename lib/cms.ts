export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  company: string;
}

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  { quote: "Nexus Advisory renegotiated our credit facility and saved us over $400K in annual fees. They understood our business better than our bank did.", name: 'Robert Chen', title: 'CFO', company: 'Pacific Distribution Group — $180M revenue' },
  { quote: "We were heading into a covenant breach and didn't know it. Nexus caught it early, restructured our covenants, and preserved our banking relationship. Invaluable.", name: 'Sarah Mitchell', title: 'CEO', company: 'Meridian Industrial Partners — PE-backed' },
  { quote: "Their treasury management framework freed up $3M in idle cash we didn't even know we had. That capital went straight into our expansion.", name: 'David Torres', title: 'VP Finance', company: 'Coastal Holdings — $250M revenue' },
  { quote: "When we were acquiring a competitor, Nexus managed the entire financing process. We closed in 60 days with terms better than our investment banker expected.", name: 'Jennifer Park', title: 'Founder & CEO', company: 'Apex Healthcare Services — $40M revenue' },
  { quote: "Our multi-bank strategy was a mess. Nexus consolidated it into a clean structure with a clear primary/secondary relationship. Night and day difference.", name: 'Marcus Williams', title: 'CFO', company: 'Williams Infrastructure Group — $120M revenue' },
  { quote: "They don't just advise — they execute. Nexus sat across the table from our lenders and fought for our terms. That's exactly what we needed.", name: 'Amanda Foster', title: 'CEO', company: 'Foster Food Group — $90M revenue' },
];

export async function fetchTestimonials(): Promise<Testimonial[]> {
  const projectId = process.env.SANITY_PROJECT_ID;
  const dataset = process.env.SANITY_DATASET || 'production';
  const apiVersion = process.env.SANITY_API_VERSION || '2024-01-01';

  if (!projectId) {
    console.warn('--- SANITY_PROJECT_ID NOT PROVIDED: RETURNING DEFAULT LOCAL TESTIMONIALS ---');
    return DEFAULT_TESTIMONIALS;
  }

  try {
    const query = encodeURIComponent(`*[_type == "testimonial"]{quote, name, title, company}`);
    const url = `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?query=${query}`;
    
    const response = await fetch(url, {
      next: { revalidate: 3600 }, // Cache on CDN for 1 hour
    });

    if (!response.ok) {
      throw new Error(`Sanity API error: status ${response.status}`);
    }

    const data = await response.json();
    if (data.result && Array.isArray(data.result)) {
      return data.result.map((item: any) => ({
        quote: item.quote || '',
        name: item.name || '',
        title: item.title || '',
        company: item.company || '',
      }));
    }

    return DEFAULT_TESTIMONIALS;
  } catch (error) {
    console.error('Failed to fetch testimonials from Sanity, falling back to local defaults:', error);
    return DEFAULT_TESTIMONIALS;
  }
}
