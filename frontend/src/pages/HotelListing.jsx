import React, { useEffect, useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import RatingStars from '../components/RatingStars';
import SearchBar from '../components/SearchBar';
import { ListingLoader } from '../components/Loader';
import { MapPin, Star, Filter, SlidersHorizontal, Check, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

const HotelListing = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Parse query parameters on load
  const queryParams = new URLSearchParams(location.search);
  const urlDestination = queryParams.get('destination') || '';
  const urlCheckIn = queryParams.get('checkIn') || '';
  const urlCheckOut = queryParams.get('checkOut') || '';
  const urlGuests = queryParams.get('guests') || '1';

  // Filter States
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedRating, setSelectedRating] = useState('');
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [sort, setSort] = useState('default');
  
  // Sidebar visibility on mobile
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const propertyTypes = ['Hotel', 'Resort', 'Villa', 'Apartment', 'Cabin'];
  const amenityOptions = ['Free WiFi', 'Fitness Center', 'Spa & Wellness', 'Infinity Pool', 'Restaurant', 'Free Breakfast', 'Private Pool', 'Fireplace'];

  // Trigger search whenever search params, filters, or sorting changes
  useEffect(() => {
    const fetchHotels = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (urlDestination) params.append('destination', urlDestination);
        if (urlGuests) params.append('guests', urlGuests);
        if (minPrice) params.append('minPrice', minPrice);
        if (maxPrice) params.append('maxPrice', maxPrice);
        if (selectedRating) params.append('rating', selectedRating);
        if (sort !== 'default') params.append('sort', sort);
        
        if (selectedTypes.length > 0) {
          params.append('propertyType', selectedTypes.join(','));
        }
        
        if (selectedAmenities.length > 0) {
          params.append('amenities', selectedAmenities.join(','));
        }

        const response = await api.get(`/hotels?${params.toString()}`);
        setHotels(response.data.data);
      } catch (error) {
        console.error('Failed to search hotels:', error);
        toast.error('Search failed. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, [
    urlDestination,
    urlCheckIn,
    urlCheckOut,
    urlGuests,
    minPrice,
    maxPrice,
    selectedRating,
    selectedTypes,
    selectedAmenities,
    sort,
  ]);

  const handleTypeChange = (type) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleAmenityChange = (amenity) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  const handleResetFilters = () => {
    setMinPrice('');
    setMaxPrice('');
    setSelectedRating('');
    setSelectedTypes([]);
    setSelectedAmenities([]);
    setSort('default');
    toast.success('Filters reset successfully');
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      
      {/* Search Header Banner */}
      <div className="bg-brand-900 pt-8 pb-12 px-4 shadow-inner">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="text-center sm:text-left">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Find Your Next Stay</h1>
            <p className="text-brand-200 text-xs sm:text-sm mt-1">Comparing prices across premium properties instantly.</p>
          </div>
          <div className="max-w-4xl">
            <SearchBar initialData={{ destination: urlDestination, checkIn: urlCheckIn, checkOut: urlCheckOut, guests: urlGuests }} />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* Results Metadata Header */}
        <div className="flex items-center justify-between py-4 border-b border-slate-200 mb-6 gap-4">
          <div>
            <p className="text-sm text-slate-500 font-medium">
              Showing <span className="font-bold text-slate-900">{hotels.length}</span> properties
              {urlDestination && <span> in <span className="font-bold text-brand-700 capitalize">{urlDestination}</span></span>}
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 hidden sm:block">Sort By</label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-white border border-slate-200 text-slate-700 text-sm font-semibold rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 cursor-pointer shadow-sm"
            >
              <option value="default">Newest stays</option>
              <option value="priceAsc">Price: Low to High</option>
              <option value="priceDesc">Price: High to Low</option>
              <option value="ratingDesc">Class/Rating: High to Low</option>
            </select>

            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="md:hidden flex items-center gap-2 bg-white border border-slate-200 text-slate-700 font-semibold px-4 py-2.5 rounded-xl shadow-sm hover:bg-slate-50"
            >
              <Filter className="w-4 h-4 text-brand-600" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          
          {/* 1. Sidebar Filters (Desktop) */}
          <aside className="hidden lg:block bg-white rounded-3xl border border-slate-100 p-6 space-y-8 shadow-sm sticky top-20">
            <div className="flex items-center justify-between border-b border-slate-50 pb-4">
              <h3 className="font-extrabold text-slate-900 text-lg flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-brand-600" />
                <span>Filters</span>
              </h3>
              <button
                onClick={handleResetFilters}
                className="text-xs font-bold text-red-600 hover:text-red-700 hover:underline flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" />
                Reset
              </button>
            </div>

            {/* Budget Filter */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">Nightly Budget (USD)</h4>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Min</label>
                  <input
                    type="number"
                    placeholder="Min"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:ring-1 focus:ring-brand-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Max</label>
                  <input
                    type="number"
                    placeholder="Max"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:ring-1 focus:ring-brand-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Star Rating Filter */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">Star Rating</h4>
              <div className="space-y-2">
                {[5, 4, 3, 2].map((starsCount) => (
                  <label
                    key={starsCount}
                    className="flex items-center gap-3 text-slate-600 hover:text-slate-800 cursor-pointer text-sm font-medium"
                  >
                    <input
                      type="radio"
                      name="ratingFilter"
                      checked={Number(selectedRating) === starsCount}
                      onChange={() => setSelectedRating(starsCount.toString())}
                      className="w-4 h-4 text-brand-600 border-slate-200 rounded-full focus:ring-brand-500 cursor-pointer"
                    />
                    <RatingStars rating={starsCount} size={15} />
                    <span>{starsCount}.0+ Stars</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Property Types */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">Property Type</h4>
              <div className="space-y-2.5">
                {propertyTypes.map((type) => (
                  <label key={type} className="flex items-center gap-3 cursor-pointer text-sm text-slate-600 hover:text-slate-800">
                    <input
                      type="checkbox"
                      checked={selectedTypes.includes(type)}
                      onChange={() => handleTypeChange(type)}
                      className="w-4.5 h-4.5 rounded border-slate-300 text-brand-600 focus:ring-brand-500 cursor-pointer"
                    />
                    <span className="font-medium">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">Amenities</h4>
              <div className="space-y-2.5">
                {amenityOptions.map((amenity) => (
                  <label key={amenity} className="flex items-center gap-3 cursor-pointer text-sm text-slate-600 hover:text-slate-800">
                    <input
                      type="checkbox"
                      checked={selectedAmenities.includes(amenity)}
                      onChange={() => handleAmenityChange(amenity)}
                      className="w-4.5 h-4.5 rounded border-slate-300 text-brand-600 focus:ring-brand-500 cursor-pointer"
                    />
                    <span className="font-medium">{amenity}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* 2. Hotel Cards Feed (Right Column) */}
          <main className="lg:col-span-3 space-y-6">
            {loading ? (
              <ListingLoader />
            ) : hotels.length === 0 ? (
              /* Empty state */
              <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center space-y-4 shadow-sm">
                <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto">
                  <Filter className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">No properties found</h3>
                <p className="text-slate-500 max-w-sm mx-auto text-sm">
                  We couldn't find any stays matching your current filters or destination search. Try clearing filters or expanding your budget limits.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="bg-brand-600 hover:bg-brand-700 text-white font-semibold py-2.5 px-6 rounded-xl transition-all shadow-md"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              /* Stays card mapping */
              hotels.map((hotel) => (
                <div
                  key={hotel._id}
                  className="bg-white rounded-3xl border border-slate-100 hover:shadow-xl hover:shadow-slate-200/40 transition-all duration-300 overflow-hidden flex flex-col md:flex-row h-auto md:h-64 shadow-sm"
                >
                  {/* Left Column: Image with badges */}
                  <div className="relative w-full md:w-80 h-52 md:h-full shrink-0">
                    <img
                      src={hotel.images[0]}
                      alt={hotel.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-brand-900 shadow-sm border border-white">
                      {hotel.propertyType}
                    </div>
                  </div>

                  {/* Right Column: Hotel Details */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-start gap-4">
                        <h3 className="text-xl font-bold text-slate-900 hover:text-brand-600 transition-colors">
                          <Link to={`/hotels/${hotel._id}`}>{hotel.name}</Link>
                        </h3>
                        <div className="bg-brand-50 text-brand-700 font-extrabold text-xs px-2.5 py-1.5 rounded-lg flex items-center gap-1 self-start shrink-0">
                          <Star className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />
                          <span>{hotel.rating}</span>
                        </div>
                      </div>

                      <div className="flex items-center text-slate-400 text-xs gap-1">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{hotel.location.address}, {hotel.location.city}</span>
                      </div>

                      {/* Display amenities tags (max 3 tags to keep card clean) */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {hotel.amenities.slice(0, 3).map((amenity) => (
                          <span
                            key={amenity}
                            className="bg-slate-100 text-slate-500 rounded-md px-2 py-0.5 text-[11px] font-medium"
                          >
                            {amenity}
                          </span>
                        ))}
                        {hotel.amenities.length > 3 && (
                          <span className="text-[11px] text-slate-400 font-medium px-1">
                            +{hotel.amenities.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Booking call to action */}
                    <div className="flex justify-between items-end pt-4 border-t border-slate-50">
                      <div>
                        <span className="text-slate-400 text-[10px] block uppercase font-bold tracking-wider">Per Night Base</span>
                        <p className="text-slate-900 font-extrabold text-2xl leading-none">
                          ${hotel.pricePerNight}
                          <span className="text-xs text-slate-400 font-medium"> / night</span>
                        </p>
                      </div>
                      <Link
                        to={`/hotels/${hotel._id}`}
                        className="bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm py-3 px-5 rounded-xl transition-all shadow-md shadow-brand-600/10 hover:shadow-brand-700/20 active:scale-95"
                      >
                        View Details
                      </Link>
                    </div>

                  </div>
                </div>
              ))
            )}
          </main>

        </div>
      </div>

      {/* 3. Mobile Filter Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto lg:hidden">
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setMobileFilterOpen(false)}></div>
          
          <div className="relative min-h-screen flex justify-end">
            <div className="relative w-full max-w-sm bg-white p-6 flex flex-col justify-between shadow-2xl">
              
              <div className="space-y-6 overflow-y-auto max-h-[85vh] pr-2">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h3 className="font-extrabold text-slate-900 text-lg">Filters</h3>
                  <button
                    onClick={handleResetFilters}
                    className="text-xs font-bold text-red-600 hover:underline"
                  >
                    Reset All
                  </button>
                </div>

                {/* Price */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Nightly Budget (USD)</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="number"
                      placeholder="Min"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none"
                    />
                  </div>
                </div>

                {/* Rating */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Star Rating</h4>
                  <div className="space-y-2">
                    {[5, 4, 3, 2].map((starsCount) => (
                      <label key={starsCount} className="flex items-center gap-3 cursor-pointer text-sm text-slate-600 font-medium">
                        <input
                          type="radio"
                          name="ratingFilterMobile"
                          checked={Number(selectedRating) === starsCount}
                          onChange={() => setSelectedRating(starsCount.toString())}
                          className="w-4 h-4 text-brand-600"
                        />
                        <RatingStars rating={starsCount} size={14} />
                        <span>{starsCount}.0+</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Property Types */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Property Type</h4>
                  <div className="space-y-2">
                    {propertyTypes.map((type) => (
                      <label key={type} className="flex items-center gap-3 cursor-pointer text-sm text-slate-600">
                        <input
                          type="checkbox"
                          checked={selectedTypes.includes(type)}
                          onChange={() => handleTypeChange(type)}
                          className="w-4.5 h-4.5 rounded border-slate-300 text-brand-600"
                        />
                        <span className="font-medium">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Amenities */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Amenities</h4>
                  <div className="space-y-2">
                    {amenityOptions.map((amenity) => (
                      <label key={amenity} className="flex items-center gap-3 cursor-pointer text-sm text-slate-600">
                        <input
                          type="checkbox"
                          checked={selectedAmenities.includes(amenity)}
                          onChange={() => handleAmenityChange(amenity)}
                          className="w-4.5 h-4.5 rounded border-slate-300 text-brand-600"
                        />
                        <span className="font-medium">{amenity}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4 mt-6">
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="w-full bg-brand-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2"
                >
                  <Check className="w-5 h-5" />
                  <span>Apply Filters</span>
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default HotelListing;
