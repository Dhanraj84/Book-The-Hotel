import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Users } from 'lucide-react';
import toast from 'react-hot-toast';

const SearchBar = ({ initialData = {} }) => {
  const navigate = useNavigate();
  const [destination, setDestination] = useState(initialData.destination || '');
  const [checkIn, setCheckIn] = useState(initialData.checkIn || '');
  const [checkOut, setCheckOut] = useState(initialData.checkOut || '');
  const [guests, setGuests] = useState(initialData.guests || '1');

  // Today's date in YYYY-MM-DD for min date attribute
  const today = new Date().toISOString().split('T')[0];

  const handleSearch = (e) => {
    e.preventDefault();

    if (!destination.trim()) {
      toast.error('Please enter a destination');
      return;
    }

    if (checkIn && checkOut && new Date(checkIn) >= new Date(checkOut)) {
      toast.error('Check-out date must be after check-in date');
      return;
    }

    // Build query parameters
    const params = new URLSearchParams();
    params.append('destination', destination.trim());
    if (checkIn) params.append('checkIn', checkIn);
    if (checkOut) params.append('checkOut', checkOut);
    params.append('guests', guests);

    navigate(`/hotels?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full bg-white rounded-2xl md:rounded-full shadow-xl border border-slate-100 p-4 md:py-2 md:px-6 flex flex-col md:flex-row items-center gap-4 md:gap-2"
    >
      {/* Destination input */}
      <div className="w-full md:flex-1 flex items-center gap-3 py-2 px-3 hover:bg-slate-50 rounded-xl md:rounded-full transition-all">
        <MapPin className="w-5 h-5 text-brand-500 shrink-0" />
        <div className="w-full text-left">
          <label className="block text-[10px] uppercase tracking-wider text-slate-400 font-bold leading-tight">Where to?</label>
          <input
            type="text"
            placeholder="e.g. Paris, Bali, New York"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full bg-transparent border-none text-slate-800 font-semibold placeholder-slate-400 text-sm focus:outline-none p-0 mt-0.5"
          />
        </div>
      </div>

      <div className="hidden md:block w-px h-10 bg-slate-100"></div>

      {/* Check In Date */}
      <div className="w-full md:w-44 flex items-center gap-3 py-2 px-3 hover:bg-slate-50 rounded-xl md:rounded-full transition-all">
        <Calendar className="w-5 h-5 text-brand-500 shrink-0" />
        <div className="w-full text-left">
          <label className="block text-[10px] uppercase tracking-wider text-slate-400 font-bold leading-tight">Check In</label>
          <input
            type="date"
            min={today}
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full bg-transparent border-none text-slate-800 font-semibold text-sm focus:outline-none p-0 mt-0.5"
          />
        </div>
      </div>

      <div className="hidden md:block w-px h-10 bg-slate-100"></div>

      {/* Check Out Date */}
      <div className="w-full md:w-44 flex items-center gap-3 py-2 px-3 hover:bg-slate-50 rounded-xl md:rounded-full transition-all">
        <Calendar className="w-5 h-5 text-brand-500 shrink-0" />
        <div className="w-full text-left">
          <label className="block text-[10px] uppercase tracking-wider text-slate-400 font-bold leading-tight">Check Out</label>
          <input
            type="date"
            min={checkIn || today}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full bg-transparent border-none text-slate-800 font-semibold text-sm focus:outline-none p-0 mt-0.5"
          />
        </div>
      </div>

      <div className="hidden md:block w-px h-10 bg-slate-100"></div>

      {/* Guests selector */}
      <div className="w-full md:w-40 flex items-center gap-3 py-2 px-3 hover:bg-slate-50 rounded-xl md:rounded-full transition-all">
        <Users className="w-5 h-5 text-brand-500 shrink-0" />
        <div className="w-full text-left">
          <label className="block text-[10px] uppercase tracking-wider text-slate-400 font-bold leading-tight">Guests</label>
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="w-full bg-transparent border-none text-slate-800 font-semibold text-sm focus:outline-none p-0 mt-0.5 cursor-pointer"
          >
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4 Guests</option>
            <option value="5">5+ Guests</option>
          </select>
        </div>
      </div>

      {/* Search Button */}
      <button
        type="submit"
        className="w-full md:w-auto bg-brand-600 hover:bg-brand-700 text-white font-medium p-4 md:p-3.5 rounded-xl md:rounded-full transition-all active:scale-95 flex items-center justify-center shadow-lg shadow-brand-600/20 shrink-0"
      >
        <Search className="w-5 h-5" />
        <span className="md:hidden ml-2 font-semibold">Search Stays</span>
      </button>
    </form>
  );
};

export default SearchBar;
