import React from 'react';

// Biểu tượng SVG cho logo
export function Logo() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6 26L6 6C6 5.46957 6.21071 4.96086 6.58579 4.58579C6.96086 4.21071 7.46957 4 8 4H24C24.5304 4 25.0391 4.21071 25.4142 4.58579C25.7893 4.96086 26 5.46957 26 6V26L16 21L6 26Z"
        fill="#38bdf8"
      />
      <path
        d="M13 10H19"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 10V16"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}



export function PromoPanel() {
  return (
    <div className="hidden lg:flex w-full h-full bg-gradient-to-br from-purple-600 via-indigo-700 to-purple-800 flex-col items-center justify-center p-12 text-white text-center relative overflow-hidden">
      {/* Background decorative elements with gradients */}
      <div className="absolute -top-20 -right-20 w-72 h-72 bg-gradient-to-br from-white/10 to-purple-400/5 rounded-full blur-sm"></div>
      <div className="absolute -bottom-24 -left-16 w-80 h-80 bg-gradient-to-tr from-indigo-300/8 to-white/5 rounded-full blur-sm"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-white/5 to-purple-500/3 rounded-full blur-md"></div>
      
      <div className="z-10 relative">
        {/* Enhanced 3D Card Illustration */}
        <div className="relative w-80 h-80 mx-auto mb-8">
                     {/* Main white card with enhanced styling */}
           <div className="absolute inset-0 bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl transform rotate-6 border border-white/20"></div>
           <div className="absolute inset-0 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl transform -rotate-3 border border-white/30"></div>
           <div className="absolute inset-0 bg-white rounded-2xl shadow-2xl border border-white/40 p-6 flex flex-col justify-between">
             {/* Content lines */}
             <div className="space-y-3">
               <div className="w-3/4 h-4 bg-purple-200 rounded-full"></div>
               <div className="w-full h-4 bg-purple-200 rounded-full"></div>
               <div className="w-2/3 h-4 bg-purple-200 rounded-full"></div>
             </div>
             {/* Button */}
             <div className="w-full h-12 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl shadow-lg"></div>
           </div>
           
           {/* Floating elements around the card */}
           <div className="absolute -top-4 -right-4 w-16 h-16 bg-purple-300/30 rounded-xl transform rotate-12"></div>
           <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-indigo-400/40 rounded-lg transform -rotate-12"></div>
           <div className="absolute top-1/2 -right-8 w-8 h-8 bg-purple-500/50 rounded-full"></div>
        </div>

        {/* Enhanced text content with gradients */}
        <h2 className="text-5xl font-black mb-6 leading-tight tracking-tight">
          <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
            Master English,
          </span>
          <br />
          <span className="bg-gradient-to-r from-blue-200 via-white to-blue-300 bg-clip-text text-transparent">
            Unlock Your World
          </span>
        </h2>
        <p className="text-xl font-medium text-blue-50/90 max-w-md mx-auto leading-relaxed">
          Join thousands of learners on their journey to fluency with our interactive lessons and personalized feedback.
        </p>
        

      </div>
    </div>
  );
}

// Layout chính: full background + form ở giữa
export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-sky-400 to-blue-500 relative overflow-hidden">
        {/* PromoPanel làm nền mờ */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <PromoPanel />
        </div>
  
        {/* Form ở giữa */}
        <div className="relative z-10 bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
          {children}
        </div>
      </div>
    );
  }
