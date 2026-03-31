import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import { getFavourites, removeFavourite } from '../services/api';
import { toast } from 'react-toastify';
import { Heart, House, Search, ArrowRight } from 'lucide-react';

const DashboardPage = () => {
  const [favourites, setFavourites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toggleLoading, setToggleLoading] = useState(null);

  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    fetchFavourites();
  }, []);

  const fetchFavourites = async () => {
    try {
      setLoading(true);
      const { data } = await getFavourites();
      setFavourites(data);
    } catch (error) {
      toast.error('Failed to load your saved properties');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavourite = async (property) => {
    const existing = favourites.find((f) => f.propertyId === property._id);
    if (!existing) return;
    
    setToggleLoading(property._id);
    try {
      await removeFavourite(existing._id);
      setFavourites(favourites.filter((f) => f._id !== existing._id));
      toast.info('Removed from favorites');
    } catch (error) {
      toast.error('Failed to remove property');
    } finally {
      setToggleLoading(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 font-black text-xs uppercase tracking-widest border border-indigo-100 shadow-sm">
            <Heart size={14} className="fill-indigo-600" />
            <span>Personal Collection</span>
          </div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter leading-none">
            Welcome Back, <span className="text-indigo-600">{user?.email.split('@')[0]}</span>
          </h1>
          <p className="text-slate-500 font-bold text-lg max-w-xl">
            You have saved <span className="text-slate-900">{favourites.length}</span> {favourites.length === 1 ? 'property' : 'properties'} in your personal portfolio.
          </p>
        </div>
        
        <Link 
          to="/" 
          className="group flex items-center gap-3 bg-white border-2 border-slate-100 px-6 py-4 rounded-2xl font-black text-slate-900 transition-all hover:bg-slate-900 hover:text-white hover:border-slate-900 active:scale-95 shadow-lg shadow-slate-200/50"
        >
          <Search size={20} />
          Find More
          <ArrowRight size={18} className="translate-x-0 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Property Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1,2,3].map(i => (
            <div key={i} className="aspect-[4/3] bg-white rounded-[2.5rem] border border-slate-100 animate-pulse"></div>
          ))}
        </div>
      ) : favourites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {favourites.map((fav) => (
            <PropertyCard
              key={fav._id}
              property={{
                _id: fav.propertyId,
                name: fav.propertyName,
                price: fav.propertyDetails.price,
                location: fav.propertyDetails.location,
                image: fav.propertyDetails.image
              }}
              isFavourite={true}
              onToggleFavourite={handleRemoveFavourite}
              isLoading={toggleLoading === fav.propertyId}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-white rounded-[3.5rem] border-2 border-dashed border-slate-100 shadow-sm">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-indigo-50 text-indigo-200 mb-8 border border-indigo-100/50">
            <Heart size={48} />
          </div>
          <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tighter">Your collection is empty</h3>
          <p className="text-slate-400 font-bold text-lg max-w-md mx-auto mb-10 leading-relaxed">
            Dream properties are waiting for you. Head back to the marketplace to start building your portfolio.
          </p>
          <Link 
            to="/"
            className="inline-flex items-center gap-3 bg-indigo-600 hover:bg-indigo-500 text-white font-black px-10 py-5 rounded-2xl transition-all shadow-2xl shadow-indigo-600/30 active:scale-95"
          >
            <House size={20} />
            Browse Properties
          </Link>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
