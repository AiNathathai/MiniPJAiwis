import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Artist } from '../types';
import { motion } from 'motion/react';

interface ArtistCardProps {
  artist: Artist;
}

const ArtistCard: React.FC<ArtistCardProps> = ({ artist }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group flex flex-col items-center p-6 rounded-xl bg-white shadow-sm border border-slate-100 transition-all hover:shadow-xl hover:-translate-y-1"
    >
      <div className="relative mb-6">
        <div className="absolute -inset-2 bg-gradient-to-tr from-primary/20 to-purple-400/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div 
          className="relative size-32 bg-center bg-no-repeat bg-cover rounded-full ring-4 ring-primary/10"
          style={{ backgroundImage: `url(${artist.image})` }}
        />
      </div>
      <div className="text-center flex flex-col gap-2 flex-1">
        <h3 className="text-slate-900 text-xl font-bold">{artist.name}</h3>
        <div className={`px-2 py-0.5 rounded-full ${artist.color} text-primary text-[10px] font-bold uppercase tracking-wider self-center mb-1`}>
          {artist.role}
        </div>
        <p className="text-slate-600 text-sm leading-relaxed mb-6">
          {artist.bio}
        </p>
      </div>
      <Link 
        to={`/artists`}
        className="w-full flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-primary text-white text-sm font-bold transition-all hover:bg-primary/90 active:scale-95 shadow-md shadow-primary/20"
      >
        View Shop
        <ArrowRight size={18} />
      </Link>
    </motion.div>
  );
};

export default ArtistCard;
