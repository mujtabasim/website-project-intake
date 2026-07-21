import React from 'react';
import { siteConfig } from '@/config/site';
import { Linkedin, Twitter, Shield, Heart } from 'lucide-react';
import { LinkPreview } from '@/components/ui/link-preview';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center pb-8 border-b border-slate-800">
          
          {/* Company Details */}
          <div>
            <span className="text-white font-bold text-lg tracking-tight">{siteConfig.name}</span>
            <p className="mt-2 text-xs leading-relaxed text-slate-500 max-w-xs">
              Providing premium cash flow lending advisory and treasury optimization services for mid-market corporations.
            </p>
          </div>

          {/* Contact Details */}
          <div className="text-xs space-y-1">
            <h4 className="text-slate-200 font-semibold uppercase tracking-wider mb-2">Direct Line</h4>
            <p>Phone: {siteConfig.contact.phone}</p>
            <p>Email: {siteConfig.contact.email}</p>
          </div>

          {/* Social Links */}
          <div className="flex flex-col md:items-end gap-3">
            <h4 className="text-slate-200 font-semibold text-xs uppercase tracking-wider md:text-right">
              Social Channels
            </h4>
            <div className="flex gap-4">
              <LinkPreview
                url={siteConfig.socials.linkedin}
                isStatic
                imageSrc="/images/Linkedin.png"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors duration-200 p-2 bg-slate-800 rounded-full flex items-center justify-center"
                title="Follow Nexus on LinkedIn"
              >
                <Linkedin className="w-4 h-4 text-slate-300" />
              </LinkPreview>
              <LinkPreview
                url={siteConfig.socials.twitter}
                isStatic
                imageSrc="/images/Twitter.png"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors duration-200 p-2 bg-slate-800 rounded-full flex items-center justify-center"
                title="Follow Nexus on Twitter"
              >
                <Twitter className="w-4 h-4 text-slate-300" />
              </LinkPreview>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>&copy; {currentYear} {siteConfig.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-300 flex items-center gap-1">
              <Shield className="w-3.5 h-3.5" /> Privacy Policy
            </a>
            <a href="#" className="hover:text-slate-300">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
