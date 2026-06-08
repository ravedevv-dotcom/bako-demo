/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Heart, MessageSquare, Instagram, ExternalLink, Calendar, MapPin, MessageCircle, X } from 'lucide-react';
import { InstagramPost } from './types';
import { INSTAGRAM_POSTS } from './cars';

export default function InstagramFeed() {
  const [selectedPost, setSelectedPost] = useState<InstagramPost | null>(null);
  const [storedPosts] = useState<InstagramPost[]>(() => {
    const local = localStorage.getItem('bako_custom_instagram_posts');
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const allPosts = [...storedPosts, ...INSTAGRAM_POSTS];

  return (
    <div id="instagram-integration-section" className="py-12">
      {/* Feed Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 border-b border-stone-900 pb-8">
        <div>
          <div className="flex items-center space-x-2 text-[#8b5e3c] mb-2 font-mono text-[10px] tracking-[0.25em] uppercase font-bold">
            <Instagram className="w-3.5 h-3.5" />
            <span>@BAKOCARS_ ON INSTAGRAM</span>
          </div>
          <h2 className="text-3xl font-serif font-light tracking-tight text-stone-100">
            Recent Showroom <span className="italic text-[#a67c52]">Deliveries</span>
          </h2>
          <p className="text-stone-500 font-sans text-xs mt-2">
            Real time stock arrivals, customer deliveries, and verified luxury inventory directly from our Abuja lot.
          </p>
        </div>

        {/* Integration Buttons */}
        <div className="mt-4 sm:mt-0 flex flex-wrap gap-2.5">
          <a
            href="https://www.instagram.com/bakocars_"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-[#8b5e3c] text-black hover:bg-[#a67c52] text-stone-300 font-bold font-mono tracking-widest text-[9.5px] uppercase px-5 py-3 rounded-none transition-colors duration-300 cursor-pointer"
            id="instagram-bio-redirect"
          >
            <Instagram className="w-3.5 h-3.5" />
            <span>FOLLOW ON INSTAGRAM</span>
            <ExternalLink className="w-3" />
          </a>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {allPosts.map((post) => (
          <div
            key={post.id}
            onClick={() => setSelectedPost(post)}
            className="group relative cursor-pointer aspect-square rounded-none overflow-hidden border border-stone-900 bg-[#0c0c0c] hover:border-[#8b5e3c]/40 transition-all duration-300"
            id={`instagram-post-${post.id}`}
          >
            {/* Post Image */}
            <img
              src={post.imageUrl || null}
              alt="Bako Cars Stock"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
            />

            {/* Hover Mask */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-6 text-white text-sm font-mono font-bold">
              <span className="flex items-center space-x-1.5">
                <Heart className="w-4 h-4 fill-white text-white" />
                <span>{post.likes}</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <MessageSquare className="w-4 h-4 fill-white text-white" />
                <span>{post.comments}</span>
              </span>
            </div>

            {/* Accent badge */}
            <div className="absolute bottom-3 right-3 bg-black/85 backdrop-blur-md p-2 rounded-none border border-stone-850 text-stone-300 pointer-events-none">
              <Instagram className="w-3.5 h-3.5" />
            </div>
          </div>
        ))}
      </div>

      {/* Post Details Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xs animate-fadeIn" id="instagram-post-modal">
          <div className="bg-[#0b0b0b] border border-stone-800 rounded-none overflow-hidden max-w-3xl w-full flex flex-col md:flex-row shadow-2xl relative">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedPost(null)}
              className="absolute top-4 right-4 z-10 bg-black hover:bg-stone-900 border border-stone-850 text-stone-400 hover:text-white p-2 rounded-none transition-colors"
              aria-label="Close modal"
              id="close-instagram-modal"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Image Area */}
            <div className="md:w-1/2 aspect-square relative bg-stone-950 flex items-center justify-center">
              <img
                src={selectedPost.imageUrl || null}
                alt="Instagram Stock Post detail"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-none border border-stone-855 flex items-center space-x-1.5 text-[9px] font-mono tracking-wider text-stone-300 uppercase">
                <Calendar className="w-3 h-3 text-[#8b5e3c]" />
                <span>{selectedPost.date}</span>
              </div>
            </div>

            {/* Modal Detail Side */}
            <div className="md:w-1/2 p-6 flex flex-col justify-between text-stone-300">
              <div className="mt-4 md:mt-2">
                {/* Account Header */}
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 rounded-none bg-[#8b5e3c] flex items-center justify-center font-serif font-bold text-black border border-stone-800">
                    B
                  </div>
                  <div>
                    <h4 className="text-xs font-mono font-bold tracking-widest text-[#eeeeee] uppercase leading-none">
                      bakocars_
                    </h4>
                    <span className="text-[9px] font-mono text-[#8b5e3c] flex items-center uppercase mt-1 tracking-wider">
                      <MapPin className="w-3 h-3 mr-0.5 text-[#8b5e3c]" /> Abuja, Federal Capital Territory
                    </span>
                  </div>
                </div>

                {/* Caption Scroll area */}
                <div className="bg-stone-950/80 border border-stone-900 rounded-none p-4 max-h-[160px] md:max-h-[220px] overflow-y-auto text-stone-400 text-xs font-sans leading-relaxed font-light scrollbar-hide">
                  {selectedPost.caption}
                </div>

                {/* Activity stats */}
                <div className="flex items-center space-x-4 mt-4 text-[10px] font-mono text-stone-500 uppercase tracking-widest">
                  <span className="flex items-center space-x-1">
                    <Heart className="w-3.5 h-3.5 text-[#8b5e3c] fill-[#8b5e3c]/20" />
                    <span>{selectedPost.likes} Likes</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <MessageSquare className="w-3.5 h-3.5 text-stone-500" />
                    <span>{selectedPost.comments} Comments</span>
                  </span>
                </div>
              </div>

              {/* CTAs */}
              <div className="space-y-2 mt-6">
                <a
                  href={`https://wa.me/2347058099349?text=${encodeURIComponent(`Hello Bako Cars, I saw your Instagram post from ${selectedPost.date} showing a car and would like to ask if it is still available.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#8b5e3c] hover:bg-[#a67c52] text-black text-center font-bold font-mono tracking-widest text-xs uppercase py-3 rounded-none flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Inquire via WhatsApp</span>
                </a>

                <a
                  href={selectedPost.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#050505] hover:bg-[#121212] text-stone-300 hover:text-white text-center font-mono tracking-widest text-[10px] uppercase py-2.5 rounded-none flex items-center justify-center space-x-1.5 transition-colors border border-stone-850 cursor-pointer"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>View Original Post</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
