import React, { useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { Check, Calendar, MapPin, Printer, Compass, ArrowRight, User, Award } from 'lucide-react';
import toast from 'react-hot-toast';

const BookingConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const booking = location.state?.booking;
  const nights = location.state?.nights || 1;

  useEffect(() => {
    // If someone accesses this page directly without placing a booking, redirect them to dashboard
    if (!booking) {
      toast.error('No active reservation details found.');
      navigate('/dashboard');
    }
  }, [booking, navigate]);

  if (!booking) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-slate-50 min-h-screen py-16 px-4">
      <div className="max-w-2xl mx-auto space-y-8">
        
        {/* Success Card */}
        <div className="bg-white rounded-3xl border border-slate-100 p-8 sm:p-10 shadow-xl shadow-slate-200/50 text-center space-y-6">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-green-50 text-green-500 rounded-full flex items-center justify-center border border-green-200 animate-bounce">
              <Check className="w-8 h-8" />
            </div>
          </div>
          <div className="space-y-2">
            <span className="text-xs font-bold text-green-600 uppercase tracking-widest bg-green-50 px-3 py-1 rounded-full border border-green-100">
              Payment Successful
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Your Stay is Confirmed!</h1>
            <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
              Congratulations! Your reservation at <span className="font-bold text-slate-800">{booking.hotel?.name}</span> is completed. A confirmation voucher has been sent to your email.
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 inline-block text-xs font-bold uppercase tracking-wider text-slate-500">
            Booking Code Reference: <span className="text-brand-700 font-extrabold">{booking._id.toUpperCase()}</span>
          </div>
        </div>

        {/* Invoice Receipt details Card */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/30 overflow-hidden">
          {/* Hotel brief banner */}
          <div className="bg-brand-900 text-white p-6 sm:p-8 flex items-center justify-between gap-6 flex-wrap">
            <div className="space-y-1">
              <h2 className="text-xl font-bold">{booking.hotel?.name}</h2>
              <div className="flex items-center text-brand-300 text-xs gap-1">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{booking.hotel?.location?.address}, {booking.hotel?.location?.city}</span>
              </div>
            </div>
            <div className="bg-white/10 px-3.5 py-1.5 rounded-full border border-white/20 text-xs font-bold shrink-0">
              {booking.hotel?.propertyType || 'Stays'}
            </div>
          </div>

          {/* Details breakdown */}
          <div className="p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-2 gap-6 text-sm border-b border-slate-100 pb-6">
              <div>
                <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block mb-1">Check-In Schedule</span>
                <p className="font-extrabold text-slate-800 text-sm flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-brand-600 shrink-0" />
                  {new Date(booking.checkIn).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
                <span className="text-xs text-slate-400 mt-0.5 block">After 2:00 PM</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] uppercase font-bold tracking-wider block mb-1">Check-Out Schedule</span>
                <p className="font-extrabold text-slate-800 text-sm flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-brand-600 shrink-0" />
                  {new Date(booking.checkOut).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
                <span className="text-xs text-slate-400 mt-0.5 block">Before 11:00 AM</span>
              </div>
            </div>

            <div className="space-y-3.5 text-sm border-b border-slate-100 pb-6">
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">Stay Details</span>
                <span className="text-slate-800 font-bold">{nights} {nights === 1 ? 'night' : 'nights'} Stay</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">Room Selection</span>
                <span className="text-slate-800 font-bold">{booking.roomType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">Travelers</span>
                <span className="text-slate-800 font-bold flex items-center gap-1">
                  <User className="w-4 h-4 text-slate-400" />
                  {booking.guests?.adults} Adults
                </span>
              </div>
            </div>

            <div className="flex justify-between items-center pt-2">
              <div>
                <span className="text-slate-400 text-[10px] block uppercase font-bold tracking-wider">Method</span>
                <p className="text-slate-600 text-xs font-semibold">Mock Card ending in **** 4444</p>
              </div>
              <div className="text-right">
                <span className="text-slate-400 text-[10px] block uppercase font-bold tracking-wider">Total Paid</span>
                <p className="text-2xl font-black text-brand-700 leading-none mt-1">${booking.totalAmount}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <button
            onClick={handlePrint}
            className="w-full sm:w-auto text-slate-600 hover:text-slate-800 font-bold flex items-center justify-center gap-2 text-sm bg-white border border-slate-200 py-3 px-6 rounded-xl hover:bg-slate-50 transition-all shadow-sm active:scale-95"
          >
            <Printer className="w-4 h-4" />
            <span>Print Invoice</span>
          </button>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Link
              to="/dashboard"
              className="w-full sm:w-auto text-center font-bold text-sm bg-white border border-slate-200 text-brand-600 hover:bg-brand-50/50 py-3 px-6 rounded-xl transition-all shadow-sm active:scale-95"
            >
              My Bookings
            </Link>
            <Link
              to="/"
              className="w-full sm:w-auto text-center font-bold text-sm bg-brand-600 hover:bg-brand-700 text-white py-3 px-6 rounded-xl shadow-lg shadow-brand-600/10 hover:shadow-brand-700/20 transition-all active:scale-95 flex items-center justify-center gap-1.5"
            >
              <Compass className="w-4 h-4" />
              <span>Explore More Stays</span>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default BookingConfirmation;
