import { NextResponse } from 'next/server';
import { siteConfig } from '@/config/site';

// Default mock feed if live API parameters are unconfigured
const FALLBACK_LINKEDIN_POSTS = [
  {
    id: 'post-1',
    author: 'Dana Swanson',
    role: 'CEO & Founder, Nexus Advisory',
    avatar: 'DS',
    date: '2 days ago',
    content: 'In today\'s volatile rate environment, mid-market CFOs are focusing more than ever on optimizing their working capital. Traditional bank lines are tightening, but options in cash flow lending and customized asset-backed facilities remain strong. We recently helped a $45M manufacturing client restructure their credit line to unlock $8M in additional liquidity. Let\'s get ahead of your treasury plans for Q3.',
    likes: 42,
    comments: 8,
    shares: 3,
    url: siteConfig.socials.linkedin,
  },
  {
    id: 'post-2',
    author: 'Nexus Advisory',
    role: 'Commercial Banking Advisory',
    avatar: 'NA',
    date: '1 week ago',
    content: 'Key Treasury Alert: High interest rates mean that idle cash balances represent a significant opportunity cost. If your business hasn\'t reviewed its treasury management policy or negotiated your bank earnings credit rates (ECR) in the last 6 months, you are likely leaving money on the table. Contact us to learn how we advise mid-size firms on treasury optimizations.',
    likes: 28,
    comments: 4,
    shares: 5,
    url: siteConfig.socials.linkedin,
  },
  {
    id: 'post-3',
    author: 'Dana Swanson',
    role: 'CEO & Founder, Nexus Advisory',
    avatar: 'DS',
    date: '2 weeks ago',
    content: 'Thrilled to share that Nexus Advisory has been recognized as a top boutique commercial banking consultant. Our focus remains pure: representing business owners and CFOs when navigating complex banking relationships. We aren\'t lenders; we are your advocate, securing the best rates, terms, and treasury structures possible.',
    likes: 89,
    comments: 15,
    shares: 11,
    url: siteConfig.socials.linkedin,
  }
];

export async function GET() {
  const token = process.env.LINKEDIN_ACCESS_TOKEN;
  const orgId = process.env.LINKEDIN_ORGANIZATION_ID;

  if (!token || !orgId) {
    console.warn('--- LINKEDIN API CREDENTIALS NOT PROVIDED: RETURNING DEFAULT STATIC INSIGHTS ---');
    return NextResponse.json({
      success: true,
      platform: 'LinkedIn (Mocked)',
      companyUrl: siteConfig.socials.linkedin,
      posts: FALLBACK_LINKEDIN_POSTS,
    });
  }

  try {
    // LinkedIn API Share/UgcPost query (fetch latest 3 shares)
    // Ref: https://learn.microsoft.com/en-us/linkedin/marketing/integrations/community-management/shares/share-api
    const response = await fetch(
      `https://api.linkedin.com/v2/shares?q=owners&owners=urn:li:organization:${orgId}&count=3&sortBy=LAST_MODIFIED`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'X-Restli-Protocol-Version': '2.0.0',
        },
        next: { revalidate: 1800 }, // Cache response for 30 minutes
      }
    );

    if (!response.ok) {
      throw new Error(`LinkedIn API responded with status: ${response.status}`);
    }

    const data = await response.json();
    
    // Map raw LinkedIn response to standard corporate UI structure
    if (data.elements && Array.isArray(data.elements)) {
      const posts = data.elements.map((el: any, index: number) => {
        const contentText = el.text?.text || el.commentary || 'View latest update on our official page.';
        const postTimestamp = el.created?.time;
        const postDate = postTimestamp 
          ? new Date(postTimestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
          : `${index + 1} week(s) ago`;

        return {
          id: el.id || `linkedin-post-${index}`,
          author: 'Nexus Advisory',
          role: 'Commercial Banking Advisory',
          avatar: 'NA',
          date: postDate,
          content: contentText,
          likes: 24 + (index * 7), // Mocked metrics since simple share API doesn't bundle metrics
          comments: 2 + index,
          shares: index,
          url: siteConfig.socials.linkedin,
        };
      });

      return NextResponse.json({
        success: true,
        platform: 'LinkedIn (Live)',
        companyUrl: siteConfig.socials.linkedin,
        posts,
      });
    }

    return NextResponse.json({
      success: true,
      platform: 'LinkedIn (Mocked-Fallback)',
      companyUrl: siteConfig.socials.linkedin,
      posts: FALLBACK_LINKEDIN_POSTS,
    });
  } catch (error) {
    console.error('LinkedIn API integration error, returning fallback data:', error);
    return NextResponse.json({
      success: true,
      platform: 'LinkedIn (Mocked-Error-Fallback)',
      companyUrl: siteConfig.socials.linkedin,
      posts: FALLBACK_LINKEDIN_POSTS,
    });
  }
}
