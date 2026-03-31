import React from 'react';
import { Heart, MapPin, DollarSign } from 'lucide-react';

const PropertyCard = ({ property, isFavourite, onToggleFavourite, isLoading }) => {
  const { _id, name, price, location, image } = property;

  return (
    <div className="group bg-white rounded-3xl shadow-sm hover:shadow-2xl hover:-translate-y-2 ring-1 ring-slate-200 transition-all duration-300 overflow-hidden">
      {/* Property Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Floating Actions */}
        <div className="absolute top-4 right-4 z-10">
          <button
            onClick={() => onToggleFavourite(property)}
            disabled={isLoading}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-all active:scale-95 ${
              isFavourite
                ? 'bg-rose-500 text-white shadow-rose-200'
                : 'bg-white/90 text-slate-600 hover:bg-white hover:text-rose-500 backdrop-blur-md shadow-slate-200'
            } ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            <Heart size={22} fill={isFavourite ? 'currentColor' : 'none'} className={isLoading ? 'animate-pulse' : ''} />
          </button>
        </div>

        {/* Floating Badges */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center pointer-events-none">
          <div className="px-3 py-1.5 bg-white/90 backdrop-blur-md rounded-xl shadow-sm flex items-center gap-1.5 border border-white/20">
            <MapPin size={12} className="text-indigo-600" />
            <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest leading-none truncate max-w-[120px]">
              {location.split(',')[0]}
            </span>
          </div>
          <div className="px-3 py-1.5 bg-indigo-600/90 backdrop-blur-md rounded-xl shadow-sm border border-indigo-400/20">
            <span className="text-[10px] font-black text-white uppercase tracking-widest leading-none">
              Top Rated
            </span>
          </div>
        </div>
      </div>

      {/* Property Info */}
      <div className="p-6">
        <h3 className="text-xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors leading-tight mb-4">
          {name}
        </h3>
        
        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Price</span>
            <div className="flex items-baseline text-indigo-600">
              <span className="text-sm font-black mr-0.5">$</span>
              <span className="text-2xl font-black tracking-tighter">{price}</span>
            </div>
          </div>
          
          <button className="bg-slate-900 hover:bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-xs font-black transition-all shadow-lg shadow-slate-900/10 active:scale-95">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
