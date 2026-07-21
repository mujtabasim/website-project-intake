'use client';

import React, { useState, useEffect } from 'react';

interface CalendlyWidgetProps {
  url?: string;
  height?: string;
}

export function CalendlyWidget({ 
  url = 'https://calendly.com/nexus-discovery/meeting', 
  height = '700px' 
}: CalendlyWidgetProps) {
  const [isLoading, setIsLoading] = useState(true);

  // Parse url to append query params for cleaner embedded styling if not already present
  const embedUrl = React.useMemo(() => {
    try {
      const urlObj = new URL(url);
      urlObj.searchParams.set('embed_domain', typeof window !== 'undefined' ? window.location.hostname : '');
      urlObj.searchParams.set('embed_type', 'Inline');
      urlObj.searchParams.set('hide_landing_page_details', '1');
      urlObj.searchParams.set('hide_gdpr_banner', '1');
      
      // Customize colors if supported by Calendly plan (Navy blue is #0f172a / #1e3a8a, text is #1e293b)
      urlObj.searchParams.set('background_color', 'ffffff');
      urlObj.searchParams.set('text_color', '1e293b');
      urlObj.searchParams.set('primary_color', '0f172a');
      
      return urlObj.toString();
    } catch {
      return url;
    }
  }, [url]);

  useEffect(() => {
    // Add a small delay/timeout or let the iframe load event trigger it
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full relative bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
      {isLoading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50/80 backdrop-blur-xs z-10">
          <div className="w-10 h-10 border-4 border-slate-300 border-t-slate-800 rounded-full animate-spin"></div>
          <p className="mt-4 text-sm font-medium text-slate-600">Loading scheduling options...</p>
        </div>
      )}
      
      <iframe
        src={embedUrl}
        width="100%"
        height={height}
        frameBorder="0"
        onLoad={() => setIsLoading(false)}
        title="Select a date & time for discovery meeting"
        className="w-full bg-transparent"
        style={{ minHeight: height }}
      />
    </div>
  );
}
