import React from 'react';

// Spinner for buttons or inline elements
export const Spinner = ({ size = 'md', color = 'brand' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4',
  };

  const colorClasses = {
    brand: 'border-t-brand-600 border-brand-100',
    white: 'border-t-white border-white/20',
  };

  return (
    <div className={`rounded-full animate-spin ${sizeClasses[size]} ${colorClasses[color]}`}></div>
  );
};

// Full Page loading state
export const PageLoader = ({ message = 'Loading details...' }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <Spinner size="lg" />
      <p className="mt-4 text-slate-500 font-medium animate-pulse text-sm">{message}</p>
    </div>
  );
};

// Skeleton card for hotel search results
export const HotelCardSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col md:flex-row h-auto md:h-64">
      {/* Image Skeleton */}
      <div className="w-full md:w-80 h-48 md:h-full animate-shimmer shrink-0"></div>

      {/* Info Skeleton */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="flex justify-between items-start">
            {/* Title */}
            <div className="h-6 w-2/3 bg-slate-200 rounded-lg animate-pulse"></div>
            {/* Rating */}
            <div className="h-5 w-12 bg-slate-200 rounded-full animate-pulse"></div>
          </div>
          {/* Location */}
          <div className="h-4 w-1/3 bg-slate-200 rounded-lg animate-pulse"></div>
          {/* Amenities */}
          <div className="flex gap-2 pt-2">
            <div className="h-6 w-16 bg-slate-200 rounded-full animate-pulse"></div>
            <div className="h-6 w-20 bg-slate-200 rounded-full animate-pulse"></div>
            <div className="h-6 w-14 bg-slate-200 rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Pricing Skeleton */}
        <div className="flex justify-between items-end mt-4 pt-4 border-t border-slate-50">
          <div className="space-y-2">
            <div className="h-3 w-16 bg-slate-200 rounded animate-pulse"></div>
            <div className="h-7 w-24 bg-slate-200 rounded-lg animate-pulse"></div>
          </div>
          <div className="h-10 w-28 bg-slate-200 rounded-xl animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

// Multi-card listing skeleton loader
export const ListingLoader = () => {
  return (
    <div className="space-y-6">
      <HotelCardSkeleton />
      <HotelCardSkeleton />
      <HotelCardSkeleton />
    </div>
  );
};

// Hotel Details Page skeleton loader
export const DetailsLoader = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Title & Metadata */}
      <div className="space-y-3">
        <div className="h-8 w-1/3 bg-slate-200 rounded-lg animate-pulse"></div>
        <div className="flex gap-4">
          <div className="h-4 w-24 bg-slate-200 rounded animate-pulse"></div>
          <div className="h-4 w-32 bg-slate-200 rounded animate-pulse"></div>
        </div>
      </div>

      {/* Gallery Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[450px]">
        <div className="md:col-span-2 h-full bg-slate-200 rounded-2xl animate-shimmer"></div>
        <div className="grid grid-cols-2 md:grid-cols-1 md:col-span-2 gap-4 h-full">
          <div className="bg-slate-200 rounded-2xl h-full animate-shimmer"></div>
          <div className="bg-slate-200 rounded-2xl h-full animate-shimmer"></div>
        </div>
      </div>

      {/* Description & Selection Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="h-6 w-36 bg-slate-200 rounded-lg animate-pulse"></div>
          <div className="space-y-2">
            <div className="h-4 w-full bg-slate-200 rounded animate-pulse"></div>
            <div className="h-4 w-full bg-slate-200 rounded animate-pulse"></div>
            <div className="h-4 w-3/4 bg-slate-200 rounded animate-pulse"></div>
          </div>
        </div>
        <div className="bg-slate-200 rounded-2xl h-64 animate-shimmer"></div>
      </div>
    </div>
  );
};
