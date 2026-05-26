import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';
import SearchBar from '../components/SearchBar';
import RatingStars from '../components/RatingStars';
import { Star, MapPin, Shield, CheckCircle, ChevronLeft, ChevronRight, Award } from 'lucide-react';
import toast from 'react-hot-toast';

const Home = () => {
  const navigate = useNavigate();
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const response = await api.get('/hotels');
        setHotels(response.data.data);
      } catch (error) {
        console.error('Error loading hotels:', error);
        toast.error('Failed to load properties');
      } finally {
        setLoading(false);
      }
    };
    fetchHotels();
  }, []);

  const popularDestinations = [
    {
      name: 'Goa',
      country: 'India',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
      propertiesCount: 'Over 500 stays'
    },
    {
      name: 'Kerala',
      country: 'India',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
      propertiesCount: 'Over 400 stays'
    },
    {
      name: 'Jaipur',
      country: 'India',
      image: 'https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=600&q=80',
      propertiesCount: 'Over 350 stays'
    },
    {
      name: 'Shimla',
      country: 'India',
      image: 'https://images.unsplash.com/photo-1522199670076-2852f80289c7?auto=format&fit=crop&w=600&q=80',
      propertiesCount: 'Over 200 stays'
    }
  ];

  const testimonials = [
    {
      quote: "Make the Trip made booking our honeymoon in Bali so easy. The Overwater villa we stayed at was exactly as pictured! 10/10 service.",
      author: "Jessica & David Miller",
      role: "Travel Enthusiasts",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
    },
    {
      quote: "The interface is sleek and pricing is transparent. I had to modify my booking check-in date, and the support was instant and helpful.",
      author: "Raj Kumar",
      role: "Business Traveler",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
    },
    {
      quote: "Seeding search with filters is extremely fast. We locked down a historic suite in Rome with a direct view of the Colosseum! A dream.",
      author: "Elena Rostova",
      role: "Food & History Blogger",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80"
    }
  ];

  const nextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleDestinationClick = (cityName) => {
    navigate(`/hotels?destination=${cityName}`);
  };

  // Featured stays (highest rating)
  const featuredStays = [...hotels]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  // Trending / Deals (lowest base price or unique listings)
  const trendingStays = [...hotels]
    .sort((a, b) => a.pricePerNight - b.pricePerNight)
    .slice(0, 3);

  return (
    <div className="space-y-20 pb-20">
      
      {/* Hero Banner Section */}
      <div className="relative min-h-[550px] flex items-center justify-center bg-slate-950 text-white overflow-hidden py-16 px-4">
        {/* Parallax/Scenic background overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1920&q=85"
            alt="Travel Hero Banner"
            className="w-full h-full object-cover opacity-45 transform scale-105 hover:scale-100 transition-all duration-[8000ms] pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-950"></div>
        </div>

        <div className="relative z-10 max-w-4xl w-full text-center space-y-8">
          <div className="space-y-4">
            <span className="bg-brand-500/20 text-brand-300 font-semibold px-4 py-1.5 rounded-full border border-brand-500/30 text-xs uppercase tracking-wider inline-block">
              Exclusive Accommodations Await
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
              Escape Ordinary. <br className="sm:hidden" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-amber-300">
                Book Extravagant Stays.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
              Find premium hotels, boutique apartments, wellness resorts, and cozy cabins at the best guaranteed rates.
            </p>
          </div>

          {/* SearchBar wrapper */}
          <div className="max-w-3xl mx-auto pt-4">
            <SearchBar />
          </div>
        </div>
      </div>

      {/* Popular Destinations Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center md:text-left space-y-2">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Explore Popular Destinations</h2>
          <p className="text-slate-500 text-sm">Vibrant cities, tranquil escapes, and historic landmarks recommended for you.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularDestinations.map((dest) => (
            <div
              key={dest.name}
              onClick={() => handleDestinationClick(dest.name)}
              className="group relative h-72 rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-300"
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white space-y-1">
                <p className="text-xs font-semibold text-brand-300 uppercase tracking-widest">{dest.country}</p>
                <h3 className="text-2xl font-bold">{dest.name}</h3>
                <p className="text-xs text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300">{dest.propertiesCount}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Properties Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-brand-600 font-bold text-sm">
              <Award className="w-5 h-5 text-gold-500" />
              <span>TOP CHOICE ACCOMMODATIONS</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Featured Luxury Properties</h2>
            <p className="text-slate-500 text-sm">The absolute best of hospitality, cleanliness, and premium services.</p>
          </div>
          <Link
            to="/hotels"
            className="text-brand-600 hover:text-brand-700 font-semibold text-sm hover:underline text-center shrink-0"
          >
            Browse all properties →
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="h-96 bg-slate-200 animate-shimmer rounded-2xl"></div>
            <div className="h-96 bg-slate-200 animate-shimmer rounded-2xl"></div>
            <div className="h-96 bg-slate-200 animate-shimmer rounded-2xl"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredStays.map((hotel) => (
              <div
                key={hotel._id}
                className="bg-white rounded-2xl border border-slate-100 hover-card overflow-hidden flex flex-col justify-between"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={hotel.images[0]}
                    alt={hotel.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-brand-900 shadow-sm border border-white">
                    {hotel.propertyType}
                  </div>
                  <div className="absolute top-4 right-4 bg-gold-500 text-white font-bold text-xs px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                    <Star className="w-3.5 h-3.5 fill-white" />
                    <span>{hotel.rating}</span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center text-slate-400 text-xs gap-1">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span>{hotel.location.city}, {hotel.location.country}</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 line-clamp-1">{hotel.name}</h3>
                    <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed">
                      {hotel.description}
                    </p>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-slate-50">
                    <div>
                      <span className="text-slate-400 text-[11px] block uppercase font-semibold">Base Price</span>
                      <p className="text-slate-900 font-extrabold text-xl">
                        ₹{hotel.pricePerNight}
                        <span className="text-xs text-slate-400 font-normal"> / night</span>
                      </p>
                    </div>
                    <Link
                      to={`/hotels/${hotel._id}`}
                      className="bg-brand-50 text-brand-600 hover:bg-brand-600 hover:text-white font-semibold text-xs py-2.5 px-4 rounded-xl transition-all duration-200 active:scale-95"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Trust & Features Section */}
      <div className="bg-brand-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div className="flex flex-col items-center space-y-3 p-4">
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-2">
              <Shield className="w-7 h-7 text-brand-300" />
            </div>
            <h3 className="text-xl font-bold">100% Secure Checkouts</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Your details are protected using encrypted protocols. Book stress-free with guaranteed security.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-3 p-4">
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-2">
              <Award className="w-7 h-7 text-brand-300" />
            </div>
            <h3 className="text-xl font-bold">Best Price Match</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Found a lower price elsewhere? We match it instantly. We guarantee absolute best rates on stays.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-3 p-4">
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-2">
              <CheckCircle className="w-7 h-7 text-brand-300" />
            </div>
            <h3 className="text-xl font-bold">Instant Confirmation</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              No phone calls or waiting rooms. Click, secure checkout, and receive booking codes immediately.
            </p>
          </div>
        </div>
      </div>

      {/* Best Stays/Trending Deals Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2 text-center md:text-left">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Best Deals & Trending Stays</h2>
          <p className="text-slate-500 text-sm">Highly rated properties featuring competitive pricing for limited time frames.</p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="h-96 bg-slate-200 animate-shimmer rounded-2xl"></div>
            <div className="h-96 bg-slate-200 animate-shimmer rounded-2xl"></div>
            <div className="h-96 bg-slate-200 animate-shimmer rounded-2xl"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trendingStays.map((hotel) => (
              <div
                key={hotel._id}
                className="bg-white rounded-2xl border border-slate-100 hover-card overflow-hidden flex flex-col justify-between"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={hotel.images[1] || hotel.images[0]}
                    alt={hotel.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-red-500 text-white font-bold text-xs px-3 py-1 rounded-full shadow-sm">
                    Trending Deal
                  </div>
                  <div className="absolute top-4 right-4 bg-slate-900/85 backdrop-blur-sm text-white font-semibold text-xs px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                    <Star className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />
                    <span>{hotel.rating}</span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center text-slate-400 text-xs gap-1">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span>{hotel.location.city}, {hotel.location.country}</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 line-clamp-1">{hotel.name}</h3>
                    <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed">
                      {hotel.description}
                    </p>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-slate-50">
                    <div>
                      <span className="text-slate-400 text-[11px] block uppercase font-semibold">Special Price</span>
                      <p className="text-slate-900 font-extrabold text-xl">
                        ₹{hotel.pricePerNight}
                        <span className="text-xs text-slate-400 font-normal"> / night</span>
                      </p>
                    </div>
                    <Link
                      to={`/hotels/${hotel._id}`}
                      className="bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs py-2.5 px-4 rounded-xl transition-all duration-200 active:scale-95 shadow-sm shadow-brand-600/10"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Testimonials Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-100 rounded-3xl p-8 sm:p-12 md:p-16 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
          
          <div className="absolute top-10 left-10 text-9xl text-brand-600/5 font-serif font-extrabold select-none leading-none pointer-events-none">
            “
          </div>

          <div className="w-full md:w-1/3 text-center md:text-left space-y-4">
            <span className="text-brand-600 font-bold text-xs uppercase tracking-wider block">Customer Stories</span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">What Our Happy Guests Say</h2>
            <p className="text-slate-500 text-sm">
              We help thousands of globetrotters lock down their dream accommodations weekly.
            </p>
            <div className="flex justify-center md:justify-start gap-3 pt-2">
              <button
                onClick={prevTestimonial}
                className="p-2.5 rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-brand-600 hover:text-white transition-all shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextTestimonial}
                className="p-2.5 rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-brand-600 hover:text-white transition-all shadow-sm"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="w-full md:w-2/3 bg-white p-8 sm:p-10 rounded-2xl border border-slate-100 shadow-xl shadow-slate-200/20 relative z-10 flex flex-col justify-between min-h-64 transition-all duration-300">
            <div className="space-y-4">
              <RatingStars rating={5} size={18} />
              <p className="text-slate-600 text-base md:text-lg italic font-medium leading-relaxed">
                "{testimonials[testimonialIndex].quote}"
              </p>
            </div>

            <div className="flex items-center gap-4 pt-6 border-t border-slate-50">
              <img
                src={testimonials[testimonialIndex].avatar}
                alt={testimonials[testimonialIndex].author}
                className="w-12 h-12 rounded-full object-cover border-2 border-brand-100"
              />
              <div>
                <h4 className="font-bold text-slate-900 text-sm">{testimonials[testimonialIndex].author}</h4>
                <p className="text-slate-400 text-xs font-semibold">{testimonials[testimonialIndex].role}</p>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Home;
