import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import { getFavourites, addFavourite, removeFavourite, getProperties } from '../services/api';
import { toast } from 'react-toastify';
import { Search, MapPin, Sparkles } from 'lucide-react';

const HomePage = () => {
  const [properties, setProperties] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toggleLoading, setToggleLoading] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const propsRes = await getProperties();
      setProperties(propsRes.data);
      
      if (user) {
        const favsRes = await getFavourites();
        setFavourites(favsRes.data);
      }
    } catch (error) {
      toast.error('Failed to load portal data');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFavourite = async (property) => {
    if (!user) {
      toast.info('Please login to save properties');
      navigate('/login');
      return;
    }

    const existing = favourites.find((f) => f.propertyId === property._id);
    setToggleLoading(property._id);

    try {
      if (existing) {
        await removeFavourite(existing._id);
        setFavourites(favourites.filter((f) => f._id !== existing._id));
        toast.info('Removed from favorites');
      } else {
        const { data } = await addFavourite({
          propertyId: property._id,
          propertyName: property.name,
          propertyDetails: {
            price: property.price,
            location: property.location,
            image: property.image,
          },
        });
        setFavourites([...favourites, data]);
        toast.success(`${property.name} saved!`);
      }
    } catch (error) {
      toast.error('Action failed');
    } finally {
      setToggleLoading(null);
    }
  };

  const filteredProperties = properties.filter(p => 
    p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <div className="relative h-[500px] mb-16 rounded-[3rem] overflow-hidden group">
        <div className="absolute inset-0 bg-slate-900">
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6199fbfd0b?auto=format&fit=crop&w=1600&q=80" 
            className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-[10s]"
            alt="Hero"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent"></div>
        
        <div className="relative h-full max-w-7xl mx-auto px-8 flex flex-col justify-center items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-black uppercase tracking-widest mb-8">
            <Sparkles size={14} className="text-yellow-400" />
            <span>Premium Real Estate Portal</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-6 max-w-4xl leading-[0.9]">
            Find Your Dream Home <br /> 
            <span className="text-indigo-400">Precisely</span> Where You Want It.
          </h1>
          
          <p className="text-slate-300 text-lg md:text-xl font-medium max-w-2xl mb-12">
            Explore our curated selection of high-end listings across the country. 
            Luxury living starts with a single click.
          </p>

          {/* Search Box */}
          <div className="w-full max-w-2xl relative group/search">
            <div className="absolute inset-y-0 left-6 flex items-center text-slate-400 group-focus-within/search:text-indigo-500 transition-colors">
              <Search size={24} />
            </div>
            <input 
              type="text"
              placeholder="Search by city, state or property name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-20 bg-white rounded-3xl pl-16 pr-8 text-lg font-bold text-slate-900 shadow-2xl focus:ring-8 focus:ring-indigo-600/10 transition-all outline-none placeholder:text-slate-400"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            {searchQuery ? `Showing results for "${searchQuery}"` : 'Featured Listings'}
          </h2>
          <div className="h-px flex-grow bg-slate-100 mx-8"></div>
          <span className="text-sm font-black text-slate-400 uppercase tracking-widest">
            {filteredProperties.length} Properies
          </span>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1,2,3].map(i => (
              <div key={i} className="aspect-[4/3] bg-slate-100 rounded-3xl animate-pulse"></div>
            ))}
          </div>
        ) : filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 animate-in slide-in-from-bottom-8 duration-500">
            {filteredProperties.map((property) => (
              <PropertyCard
                key={property._id}
                property={property}
                isFavourite={favourites.some((f) => f.propertyId === property._id)}
                onToggleFavourite={handleToggleFavourite}
                isLoading={toggleLoading === property._id}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-slate-100 text-slate-400 mb-6">
              <MapPin size={40} />
            </div>
            <h3 className="text-2xl font-black text-slate-700">No matches found</h3>
            <p className="text-slate-500 mt-2 font-bold">Try searching for a different city or area.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
