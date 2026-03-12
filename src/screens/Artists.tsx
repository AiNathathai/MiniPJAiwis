import React from 'react';
import { ARTISTS } from '../constants';
import ArtistCard from '../components/ArtistCard';
import { Palette, Sparkles, Heart } from 'lucide-react';

const Artists: React.FC = () => {
  return (
    <main className="flex-1 max-w-7xl mx-auto w-full px-6 md:px-20 py-12">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-widest mb-4">
          <Sparkles size={14} />
          Our Creative Community
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Meet the Artists</h1>
        <p className="text-slate-600 text-lg">
          Discover the talented creators behind your favorite fandom treasures. Every purchase directly supports their craft and passion.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
        {ARTISTS.map(artist => (
          <ArtistCard key={artist.id} artist={artist} />
        ))}
      </div>

      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-12 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Palette size={200} />
        </div>
        <div className="relative z-10 max-w-xl">
          <h2 className="text-3xl font-bold mb-4">Want to join our circle?</h2>
          <p className="text-slate-400 mb-8 text-lg">
            We're always looking for passionate artists who create unique, high-quality fan merchandise. Apply now to open your shop!
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="h-12 px-8 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl transition-all">
              Apply to Sell
            </button>
            <button className="h-12 px-8 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl border border-white/10 transition-all">
              Artist FAQ
            </button>
          </div>
        </div>
      </div>

      <div className="mt-20 text-center">
        <Heart size={32} className="text-rose-500 mx-auto mb-4" />
        <p className="text-slate-400 font-medium italic">"Art is the only way to run away without leaving home."</p>
      </div>
    </main>
  );
};

export default Artists;
