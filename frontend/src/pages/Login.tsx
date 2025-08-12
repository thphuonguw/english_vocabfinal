import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';
import { Logo, PromoPanel } from '../components/common';

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      setMessage("Đăng nhập thành công! Chào mừng trở lại.");
      setTimeout(() => {
        navigate('/dashboard');
      }, 1000);
    } else {
      setMessage("Vui lòng điền đầy đủ thông tin.");
    }
  };

  return (
    <div className="min-h-screen font-[Inter] flex bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Form */}
      <div className="flex flex-col justify-center w-full lg:w-1/2 p-8 sm:p-16 bg-white/95 backdrop-blur-md shadow-xl">
        <div className="max-w-md w-full mx-auto">
          <div className="flex items-center space-x-3 mb-10">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Logo />
            </div>
            <span className="text-3xl font-bold text-gray-800">Learn English with Thu Phuong</span>
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-3">Chào mừng trở lại!</h1>
          <p className="text-gray-600 text-lg mb-10">Vui lòng nhập thông tin của bạn để đăng nhập.</p>

          {message && (
            <p
              className={`text-center p-3 rounded-lg mb-4 ${
                message.includes("thành công")
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {message}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-4 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-black placeholder-gray-400 text-base"
                required
              />
            </div>

            {/* Mật khẩu */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Mật khẩu</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-4 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-black placeholder-gray-400 text-base pr-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? (
                    <EyeSlashIcon className="h-5 w-5" />
                  ) : (
                    <EyeIcon className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Nút đăng nhập */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Đăng nhập
            </button>
          </form>

          {/* Link đăng ký */}
          <div className="text-center mt-8">
            <p className="text-gray-600 text-base">
              Chưa có tài khoản?{' '}
              <Link to="/register" className="font-semibold text-blue-600 hover:text-blue-700 underline-offset-2 hover:underline transition-all">
                Đăng ký ngay
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Bảng Quảng cáo */}
      <div className="hidden lg:flex w-1/2">
        <div className="bg-gradient-to-br from-blue-600 to-blue-400 text-white p-12 rounded-l-2xl w-full h-full flex">
          <PromoPanel />
        </div>
      </div>
    </div>
  );
}