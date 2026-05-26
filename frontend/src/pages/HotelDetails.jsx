import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import RatingStars from '../components/RatingStars';
import { DetailsLoader } from '../components/Loader';
import { MapPin, Calendar, Users, Coffee, Wifi, Sparkles, User, Star, Plus, Check, CreditCard, ChevronRight, Lock } from 'lucide-react';
import toast from 'react-hot-toast';

const HotelDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  // Page states
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState('');

  // Booking states
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');
  const [selectedRoom, setSelectedRoom] = useState(null);
  
  // Checkout Modal State
  const [showCheckout, setShowCheckout] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);

  // Review states
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        const response = await api.get(`/hotels/${id}`);
        setHotel(response.data.data);
        if (response.data.data.images?.length > 0) {
          setActiveImage(response.data.data.images[0]);
        }
        if (response.data.data.rooms?.length > 0) {
          setSelectedRoom(response.data.data.rooms[0]);
        }
      } catch (error) {
        console.error('Failed to load hotel details:', error);
        toast.error('Hotel not found');
        navigate('/hotels');
      } finally {
        setLoading(false);
      }
    };
    fetchHotel();
  }, [id, navigate]);

  // Calculate booking length (nights)
  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return isNaN(diffDays) ? 0 : diffDays;
  };

  const nightsCount = calculateNights();
  const totalPrice = selectedRoom ? selectedRoom.price * (nightsCount || 1) : 0;

  const handleOpenCheckout = (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please sign in to make a booking');
      navigate('/login', { state: { from: { pathname: `/hotels/${id}` } } });
      return;
    }

    if (!checkIn || !checkOut) {
      toast.error('Please select both Check-In and Check-Out dates');
      return;
    }

    if (new Date(checkIn) >= new Date(checkOut)) {
      toast.error('Check-out date must be after check-in date');
      return;
    }

    if (!selectedRoom) {
      toast.error('Please choose a room');
      return;
    }

    setShowCheckout(true);
  };

  const handleCreateBooking = async (e) => {
    e.preventDefault();
    
    // Card inputs mock validation
    if (cardNumber.replace(/\s/g, '').length !== 16) {
      toast.error('Please enter a valid 16-digit credit card number');
      return;
    }
    if (!cardExpiry.match(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/)) {
      toast.error('Please enter expiry in MM/YY format');
      return;
    }
    if (cardCvv.length !== 3) {
      toast.error('Please enter a valid 3-digit CVV');
      return;
    }

    setBookingLoading(true);
    try {
      const response = await api.post('/bookings', {
        hotelId: hotel._id,
        roomType: selectedRoom.type,
        checkIn,
        checkOut,
        guests: {
          adults: Number(guests),
          children: 0,
        },
        totalAmount: totalPrice,
      });

      toast.success('Reservation confirmed!');
      setShowCheckout(false);
      
      // Redirect to booking confirmation and pass data in state
      navigate('/bookings/confirmation', {
        state: { booking: response.data.data, nights: nightsCount }
      });
    } catch (error) {
      console.error('Booking failed:', error);
      toast.error(error.response?.data?.message || 'Booking creation failed');
    } finally {
      setBookingLoading(false);
    }
  };

  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!reviewComment.trim()) {
      toast.error('Please add a comment for your review');
      return;
    }

    setSubmittingReview(true);
    try {
      await api.post('/reviews', {
        hotelId: hotel._id,
        rating: reviewRating,
        comment: reviewComment,
      });

      toast.success('Thank you for your review!');
      setReviewComment('');
      setReviewRating(5);
      
      // Reload hotel data to refresh reviews list and score
      const response = await api.get(`/hotels/${id}`);
      setHotel(response.data.data);
    } catch (error) {
      console.error('Review failed:', error);
      toast.error(error.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  const getAmenityIcon = (name) => {
    const n = name.toLowerCase();
    if (n.includes('wifi')) return <Wifi className="w-5 h-5 text-brand-600" />;
    if (n.includes('breakfast')) return <Coffee className="w-5 h-5 text-brand-600" />;
    if (n.includes('spa') || n.includes('massage')) return <Sparkles className="w-5 h-5 text-brand-600" />;
    return <Sparkles className="w-5 h-5 text-brand-600" />; // Fallback icon
  };

  if (loading) return <DetailsLoader />;
  if (!hotel) return null;

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      
      {/* 1. Header Navigation and Info */}
      <div className="bg-white border-b border-slate-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <Link to="/" className="hover:text-brand-600">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/hotels" className="hover:text-brand-600">Stays</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-500 truncate">{hotel.name}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="bg-brand-50 text-brand-700 font-bold text-xs px-3 py-1 rounded-full border border-brand-100">
                  {hotel.propertyType}
                </span>
                <RatingStars rating={hotel.rating} size={15} />
              </div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{hotel.name}</h1>
              <div className="flex items-center text-slate-500 text-sm gap-1.5">
                <MapPin className="w-4 h-4 text-brand-500 shrink-0" />
                <span>{hotel.location.address}, {hotel.location.city}, {hotel.location.country}</span>
              </div>
            </div>
            
            <div className="text-left md:text-right shrink-0">
              <span className="text-slate-400 text-xs block font-semibold uppercase">From</span>
              <p className="text-3xl font-black text-slate-950">
                ${hotel.pricePerNight}
                <span className="text-sm text-slate-500 font-medium"> / night</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* 2. Custom Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[300px] md:h-[450px]">
          {/* Main Large Photo */}
          <div className="md:col-span-2 h-full rounded-3xl overflow-hidden border border-slate-100 shadow-sm bg-white">
            <img
              src={activeImage}
              alt={hotel.name}
              className="w-full h-full object-cover"
            />
          </div>
          {/* Thumbnails grid */}
          <div className="grid grid-cols-3 md:grid-cols-1 md:col-span-2 gap-4 h-full">
            {hotel.images.slice(0, 3).map((img, i) => (
              <div
                key={i}
                onClick={() => setActiveImage(img)}
                className={`relative rounded-2xl overflow-hidden cursor-pointer border-2 bg-white transition-all h-full ${
                  activeImage === img ? 'border-brand-500 shadow-md' : 'border-transparent hover:border-slate-300'
                }`}
              >
                <img
                  src={img}
                  alt={`Thumbnail ${i}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* 3. Columns: Info & Room Selection vs Reservation Sticky */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12 items-start">
          
          {/* Left Column: Description, Amenities, Rooms */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Description */}
            <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm space-y-4">
              <h2 className="text-xl font-bold text-slate-900">About this property</h2>
              <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                {hotel.description}
              </p>
            </div>

            {/* Amenities Grid */}
            <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm space-y-6">
              <h2 className="text-xl font-bold text-slate-900">Amenities offered</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {hotel.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-3 text-sm text-slate-600 bg-slate-50 p-3 rounded-xl">
                    <div className="shrink-0">
                      {getAmenityIcon(amenity)}
                    </div>
                    <span className="font-semibold text-xs sm:text-sm text-slate-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Room Options */}
            <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm space-y-6">
              <h2 className="text-xl font-bold text-slate-900">Available Room Types</h2>
              <div className="space-y-4">
                {hotel.rooms.map((room) => (
                  <div
                    key={room._id}
                    onClick={() => setSelectedRoom(room)}
                    className={`border-2 rounded-2xl p-6 transition-all cursor-pointer flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center ${
                      selectedRoom?.type === room.type
                        ? 'border-brand-500 bg-brand-50/20 shadow-sm'
                        : 'border-slate-100 hover:border-slate-200 bg-white'
                    }`}
                  >
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="roomSelector"
                          checked={selectedRoom?.type === room.type}
                          onChange={() => setSelectedRoom(room)}
                          className="w-4 h-4 text-brand-600 focus:ring-brand-500 cursor-pointer"
                        />
                        <h4 className="font-bold text-slate-900 text-base sm:text-lg">{room.type}</h4>
                      </div>
                      <p className="text-slate-500 text-xs leading-relaxed">{room.description}</p>
                      
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {room.amenities.map((a) => (
                          <span key={a} className="bg-slate-100 text-slate-500 rounded px-2 py-0.5 text-[10px] font-semibold">
                            {a}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="text-left sm:text-right shrink-0 space-y-2">
                      <div className="flex items-center sm:justify-end gap-1.5 text-xs text-slate-500 font-semibold">
                        <Users className="w-4 h-4 text-slate-400" />
                        <span>Up to {room.capacity} guests</span>
                      </div>
                      <p className="text-slate-900 font-black text-xl">
                        ${room.price}
                        <span className="text-xs text-slate-500 font-medium"> / night</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Booking Widget */}
          <aside className="bg-white rounded-3xl border border-slate-100 p-6 shadow-md space-y-6 sticky top-24">
            <div>
              <h3 className="text-lg font-bold text-slate-950">Book Your Stay</h3>
              <p className="text-slate-500 text-xs mt-1">Enter details to unlock final rates.</p>
            </div>

            <form onSubmit={handleOpenCheckout} className="space-y-4">
              {/* Check-In Date */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Check-In</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Calendar className="w-4.5 h-4.5" />
                  </div>
                  <input
                    type="date"
                    min={today}
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    required
                    className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm focus:ring-1 focus:ring-brand-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Check-Out Date */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Check-Out</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Calendar className="w-4.5 h-4.5" />
                  </div>
                  <input
                    type="date"
                    min={checkIn || today}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    required
                    className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm focus:ring-1 focus:ring-brand-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Guests Count */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Guests</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Users className="w-4.5 h-4.5" />
                  </div>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm focus:ring-1 focus:ring-brand-500 focus:outline-none"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                  </select>
                </div>
              </div>

              {/* Selected Room Recap */}
              {selectedRoom && (
                <div className="bg-slate-50 p-4 rounded-2xl text-xs space-y-2 border border-slate-100">
                  <p className="text-slate-400 font-bold uppercase tracking-wider">Selected Room</p>
                  <p className="font-bold text-slate-800">{selectedRoom.type}</p>
                  <p className="text-slate-500">${selectedRoom.price} per night</p>
                </div>
              )}

              {/* Cost Summary Calculation */}
              {checkIn && checkOut && nightsCount > 0 && selectedRoom && (
                <div className="space-y-2.5 pt-4 border-t border-slate-100">
                  <div className="flex justify-between text-sm text-slate-500 font-medium">
                    <span>${selectedRoom.price} x {nightsCount} nights</span>
                    <span>${totalPrice}</span>
                  </div>
                  <div className="flex justify-between text-sm text-slate-500 font-medium">
                    <span>Service tax & fees</span>
                    <span className="text-green-600 font-semibold">Free</span>
                  </div>
                  <div className="flex justify-between items-center text-base text-slate-900 font-extrabold pt-2 border-t border-slate-100">
                    <span>Total Amount</span>
                    <span className="text-xl text-brand-700 font-black">${totalPrice}</span>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-brand-600/10 hover:shadow-brand-700/20 transition-all duration-200 flex items-center justify-center gap-2 text-sm active:scale-95 mt-4"
              >
                <span>Reserve Room</span>
              </button>
            </form>
          </aside>
        </div>

        {/* 4. Review Sections: Summary Stats, List & Form */}
        <div className="mt-16 border-t border-slate-200 pt-16 grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* Review Stats Summary & Form (Left Column) */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-950">Ratings Summary</h2>
              <div className="flex items-center gap-4 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <div className="bg-brand-50 text-brand-800 text-3xl font-black px-4 py-3 rounded-2xl flex items-center justify-center shrink-0">
                  {hotel.rating}
                </div>
                <div>
                  <RatingStars rating={hotel.rating} size={16} />
                  <p className="text-xs text-slate-400 font-bold mt-1 uppercase tracking-wider">{hotel.numReviews} Guest Reviews</p>
                </div>
              </div>
            </div>

            {/* Add Review Form */}
            <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-900 text-lg">Write a Review</h3>
              
              {user ? (
                <form onSubmit={handleAddReview} className="space-y-4">
                  {/* Stars select */}
                  <div>
                    <label className="block text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          className="text-slate-300 hover:text-gold-500 transition-colors"
                        >
                          <Star
                            size={24}
                            className={star <= reviewRating ? 'fill-gold-500 text-gold-500' : 'text-slate-300'}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Comment */}
                  <div>
                    <label className="block text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">Review Comment</label>
                    <textarea
                      placeholder="Share your stay experience in detail..."
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      required
                      rows={4}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-1 focus:ring-brand-500 focus:outline-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={submittingReview}
                    className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 rounded-xl shadow-md transition-all text-xs disabled:opacity-50"
                  >
                    {submittingReview ? 'Submitting...' : 'Post Review'}
                  </button>
                </form>
              ) : (
                <div className="bg-slate-50 rounded-2xl p-4 border border-dashed border-slate-200 text-center">
                  <p className="text-xs text-slate-500 font-medium">
                    You must be{' '}
                    <Link to="/login" className="text-brand-600 hover:underline font-bold">logged in</Link>{' '}
                    to leave a hotel review.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* User Reviews List Feed (Right Column) */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-bold text-slate-950">Guest Feedback</h2>
            
            {hotel.reviewsList?.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-100 p-8 text-center text-slate-400 text-sm shadow-sm">
                No reviews yet. Be the first to review this stay!
              </div>
            ) : (
              <div className="space-y-4">
                {hotel.reviewsList?.map((review) => (
                  <div key={review._id} className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 font-bold text-xs uppercase border border-slate-200">
                          {review.userName ? review.userName.charAt(0) : <User className="w-4 h-4" />}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm">{review.userName || 'Anonymous'}</h4>
                          <span className="text-[10px] text-slate-400 font-semibold uppercase">
                            {new Date(review.createdAt).toLocaleDateString(undefined, {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            })}
                          </span>
                        </div>
                      </div>
                      
                      <RatingStars rating={review.rating} size={14} />
                    </div>

                    <p className="text-slate-600 text-sm leading-relaxed pl-11">
                      "{review.comment}"
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

      {/* 5. Checkout & Mock Payment Modal Drawer */}
      {showCheckout && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Overlay */}
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={() => setShowCheckout(false)}></div>
          
          <div className="relative min-h-screen flex items-center justify-center p-4">
            <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
              
              {/* Header */}
              <div className="bg-brand-900 text-white p-6 space-y-2">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Lock className="w-5 h-5 text-brand-300" />
                  <span>Secure Checkout</span>
                </h3>
                <p className="text-brand-200 text-xs">Confirm your booking details and make a mock payment.</p>
              </div>

              {/* Booking Summary Recap */}
              <div className="p-6 space-y-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2 text-xs">
                  <p className="text-slate-500 font-bold uppercase tracking-wider">Reservation Summary</p>
                  <p className="font-bold text-slate-800 text-sm">{hotel.name}</p>
                  <p className="text-slate-600"><span className="font-semibold">Room:</span> {selectedRoom?.type}</p>
                  <p className="text-slate-600"><span className="font-semibold">Dates:</span> {checkIn} to {checkOut} ({nightsCount} nights)</p>
                  <p className="text-slate-600"><span className="font-semibold">Guests:</span> {guests} Adults</p>
                  <div className="border-t border-slate-200 pt-2 flex justify-between font-black text-slate-900 text-sm">
                    <span>Total Amount</span>
                    <span className="text-brand-700">${totalPrice}</span>
                  </div>
                </div>

                {/* Mock Card Form */}
                <form onSubmit={handleCreateBooking} className="space-y-4">
                  {/* Card Number */}
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Card Number</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <CreditCard className="w-4.5 h-4.5" />
                      </div>
                      <input
                        type="text"
                        placeholder="4111 2222 3333 4444"
                        value={cardNumber}
                        maxLength={19}
                        onChange={(e) => {
                          // basic spacing format
                          const v = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
                          const matches = v.match(/\d{4,16}/g);
                          const match = matches && matches[0] || '';
                          const parts = [];
                          for (let i = 0, len = match.length; i < len; i += 4) {
                            parts.push(match.substring(i, i + 4));
                          }
                          if (parts.length > 0) {
                            setCardNumber(parts.join(' '));
                          } else {
                            setCardNumber(v);
                          }
                        }}
                        required
                        className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-1 focus:ring-brand-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Expiry & CVV */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Expiry (MM/YY)</label>
                      <input
                        type="text"
                        placeholder="12/28"
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        required
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-1 focus:ring-brand-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">CVV</label>
                      <input
                        type="password"
                        placeholder="***"
                        maxLength={3}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/[^0-9]/gi, ''))}
                        required
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-1 focus:ring-brand-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={bookingLoading}
                      className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 text-sm disabled:opacity-50 active:scale-95"
                    >
                      {bookingLoading ? 'Processing Payment...' : `Pay & Confirm $${totalPrice}`}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCheckout(false)}
                      className="w-full text-slate-400 hover:text-slate-600 text-xs font-bold py-2.5 mt-2"
                    >
                      Cancel booking
                    </button>
                  </div>
                </form>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default HotelDetails;
