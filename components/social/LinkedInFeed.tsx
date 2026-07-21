'use client';

import React, { useEffect, useState } from 'react';
import { ThumbsUp, MessageSquare, Share2, ExternalLink, Linkedin } from 'lucide-react';

interface Post {
  id: string;
  author: string;
  role: string;
  avatar: string;
  date: string;
  content: string;
  likes: number;
  comments: number;
  shares: number;
  url: string;
}

export function LinkedInFeed() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchFeed() {
      try {
        const res = await fetch('/api/social/linkedin');
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        if (data.success) {
          setPosts(data.posts);
        } else {
          throw new Error();
        }
      } catch (err) {
        console.error('Error fetching social feed:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchFeed();
  }, []);

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2].map((i) => (
          <div key={i} className="animate-pulse bg-white border border-slate-200 rounded-lg p-6 space-y-4 shadow-sm">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-slate-200 rounded-full"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-slate-200 rounded w-1/4"></div>
                <div className="h-3 bg-slate-200 rounded w-1/3"></div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-4 bg-slate-200 rounded w-full"></div>
              <div className="h-4 bg-slate-200 rounded w-5/6"></div>
            </div>
            <div className="h-8 bg-slate-100 rounded w-full"></div>
          </div>
        ))}
      </div>
    );
  }

  if (error || posts.length === 0) {
    return (
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-8 text-center shadow-xs">
        <Linkedin className="w-8 h-8 text-slate-400 mx-auto mb-3" />
        <h4 className="font-semibold text-slate-800 mb-1">Could not load live feed</h4>
        <p className="text-sm text-slate-500 mb-4">You can visit our official profile directly for latest insights.</p>
        <a
          href="https://www.linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-slate-800 rounded-md hover:bg-slate-700 transition-colors"
        >
          Go to LinkedIn <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <div 
          key={post.id} 
          className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs hover:shadow-sm transition-shadow duration-200 flex flex-col justify-between"
        >
          <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 relative rounded-full overflow-hidden flex items-center justify-center border border-slate-100 bg-slate-50">
                  <img 
                    src="/images/Linkedin.png" 
                    alt={post.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 leading-tight text-sm md:text-base">{post.author}</h4>
                  <p className="text-xs text-slate-500">{post.role}</p>
                </div>
              </div>
              <a 
                href={post.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-slate-400 hover:text-slate-900 transition-colors"
                title="View on LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>

            {/* Date */}
            <div className="text-xs text-slate-400 mb-3">{post.date}</div>

            {/* Content */}
            <p className="text-slate-700 text-sm md:text-base leading-relaxed mb-4 whitespace-pre-line">
              {post.content}
            </p>
          </div>

          {/* Actions & Metrics */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-slate-500 text-xs md:text-sm">
            <button className="flex items-center gap-1.5 hover:text-slate-900 transition-colors py-1 px-2 rounded-md hover:bg-slate-50 cursor-pointer">
              <ThumbsUp className="w-4 h-4" />
              <span>{post.likes}</span>
            </button>
            <button className="flex items-center gap-1.5 hover:text-slate-900 transition-colors py-1 px-2 rounded-md hover:bg-slate-50 cursor-pointer">
              <MessageSquare className="w-4 h-4" />
              <span>{post.comments}</span>
            </button>
            <button className="flex items-center gap-1.5 hover:text-slate-900 transition-colors py-1 px-2 rounded-md hover:bg-slate-50 cursor-pointer">
              <Share2 className="w-4 h-4" />
              <span>{post.shares}</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
