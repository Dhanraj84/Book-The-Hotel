import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { PageLoader } from '../components/Loader';
import { Calendar, Briefcase, User, Mail, ShieldAlert, Award, Compass, CreditCard, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await api.get('/bookings/my-bookings');
        setBookings(response.data.data);
      } catch (error) {
        console.error('Failed to load bookings:', error);
        toast.error('Failed to load reservation history');
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'completed':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'cancelled':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const calculateDays = (startStr, endStr) => {
    const start = new Date(startStr);
    const end = new Date(endStr);
    const diffTime = Math.abs(end - start);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  if (loading) return <PageLoader message="Loading your dashboard details..." />;

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      
      {/* 1. Header Banner */}
      <div className="bg-brand-900 text-white py-12 px-4 shadow-inner">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-3xl bg-white/10 flex items-center justify-center border border-white/20 font-black text-2xl text-brand-300">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">Welcome, {user?.name}</h1>
              <p className="text-brand-200 text-sm mt-1">Manage your account profile and view reservation receipts.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-center shrink-0">
              <span className="text-brand-300 text-[10px] uppercase font-bold tracking-widest block">Level status</span>
              <span className="font-extrabold text-sm flex items-center gap-1.5 justify-center mt-0.5">
                <Award className="w-4 h-4 text-gold-500" />
                Genius Member
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          
          {/* 2. Left column: Account Profile Cards */}
          <aside className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm space-y-6">
              <h3 className="font-extrabold text-slate-900 text-lg border-b border-slate-50 pb-3">
                Account Details
              </h3>
              
              <div className="space-y-4 text-sm">
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-slate-400 shrink-0" />
                  <div>
                    <span className="text-slate-400 text-[10px] block uppercase font-bold">Full Name</span>
                    <p className="text-slate-800 font-semibold">{user?.name}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-slate-400 shrink-0" />
                  <div className="min-w-0">
                    <span className="text-slate-400 text-[10px] block uppercase font-bold">Email Address</span>
                    <p className="text-slate-800 font-semibold truncate">{user?.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Briefcase className="w-5 h-5 text-slate-400 shrink-0" />
                  <div>
                    <span className="text-slate-400 text-[10px] block uppercase font-bold">Membership</span>
                    <p className="text-slate-800 font-semibold capitalize">{user?.role} Account</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Support block widget */}
            <div className="bg-brand-50 rounded-3xl p-6 border border-brand-100 text-center space-y-3">
              <Compass className="w-8 h-8 text-brand-600 mx-auto animate-float" />
              <h4 className="font-bold text-slate-900 text-sm">Need Help with a Stay?</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Contact our customer desk 24/7. Quote your Booking Reference Code for swift assistance.
              </p>
              <a href="mailto:support@makethetrip.com" className="text-brand-600 hover:text-brand-700 font-extrabold text-xs block hover:underline">
                Contact Desk
              </a>
            </div>
          </aside>

          {/* 3. Right column: Booking History List */}
          <main className="lg:col-span-3 space-y-6">
            <h2 className="text-xl font-bold text-slate-950 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-brand-600" />
              <span>Reservation History ({bookings.length})</span>
            </h2>

            {bookings.length === 0 ? (
              /* Empty state bookings */
              <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center space-y-5 shadow-sm">
                <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto">
                  <Briefcase className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">No trips booked yet</h3>
                <p className="text-slate-500 max-w-sm mx-auto text-sm">
                  Ready to start exploring? Search through our luxury collections and secure your first accommodation today.
                </p>
                <Link
                  to="/hotels"
                  className="inline-flex bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-md"
                >
                  Find Stays
                </Link>
              </div>
            ) : (
              /* Mapping bookings list */
              <div className="space-y-6">
                {bookings.map((booking) => {
                  const days = calculateDays(booking.checkIn, booking.checkOut);
                  return (
                    <div
                      key={booking._id}
                      className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col md:flex-row"
                    >
                      {/* Image side */}
                      <div className="w-full md:w-56 h-44 md:h-auto shrink-0 relative bg-slate-100">
                        <img
                          src={booking.hotel?.images?.[0]}
                          alt={booking.hotel?.name || 'Hotel'}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Content details side */}
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-4">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-1 rounded border">
                              ID: {booking._id.substring(0, 10).toUpperCase()}...
                            </span>
                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getStatusColor(booking.status)}`}>
                              {booking.status}
                            </span>
                          </div>

                          <h3 className="text-lg font-bold text-slate-900 hover:text-brand-600 transition-colors">
                            <Link to={`/hotels/${booking.hotel?._id}`}>{booking.hotel?.name}</Link>
                          </h3>

                          <p className="text-slate-500 text-xs flex items-center gap-1.5 font-semibold">
                            <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                            <span>
                              {new Date(booking.checkIn).toLocaleDateString()} to {new Date(booking.checkOut).toLocaleDateString()} ({days} {days === 1 ? 'night' : 'nights'})
                            </span>
                          </p>

                          <div className="text-slate-500 text-xs font-medium pt-1">
                            <span className="font-semibold text-slate-700">Room Type:</span> {booking.roomType} &nbsp;|&nbsp;{' '}
                            <span className="font-semibold text-slate-700">Guests:</span> {booking.guests?.adults} Adults
                          </div>
                        </div>

                        {/* Pricing details footer */}
                        <div className="flex justify-between items-end border-t border-slate-50 pt-4">
                          <div className="flex items-center gap-2 text-xs text-slate-400">
                            <CreditCard className="w-4.5 h-4.5 text-slate-400" />
                            <span>Paid via Mock Card</span>
                          </div>
                          <div>
                            <span className="text-slate-400 text-[10px] block uppercase font-bold tracking-wider text-right">Total Paid</span>
                            <p className="text-slate-950 font-black text-xl">${booking.totalAmount}</p>
                          </div>
                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </main>

        </div>
      </div>

    </div>
  );
};

export default Dashboard;
