import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Logo, PromoPanel } from '../components/common';

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && password) {
      setMessage("Đăng ký thành công! Vui lòng đăng nhập.");
      setTimeout(() => {
        navigate('/login');
      }, 1500);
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
          <h1 className="text-4xl font-extrabold text-gray-900 mb-3">Tạo tài khoản</h1>
          <p className="text-gray-600 text-lg mb-10">Bắt đầu hành trình học tiếng Anh của bạn ngay hôm nay!</p>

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
            {/* Họ tên */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Họ và tên</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nguyễn Văn A"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200 text-black placeholder-gray-500"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200 text-black placeholder-gray-500"
                required
              />
            </div>

            {/* Mật khẩu */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mật khẩu</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Tối thiểu 6 ký tự"
                minLength={6}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-200 text-black placeholder-gray-500"
                required
              />
            </div>

            {/* Nút tạo tài khoản */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition-colors duration-300 shadow-lg hover:shadow-xl"
            >
              Tạo tài khoản
            </button>
          </form>

          {/* Link đăng nhập */}
          <div className="text-center mt-6">
            <p className="text-gray-600">
              Đã có tài khoản?{' '}
              <Link to="/login" className="font-medium text-blue-600 hover:text-blue-700">
                Đăng nhập
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Bảng Quảng cáo */}
      <div className="hidden lg:flex w-1/2">
        <div className="bg-gradient-to-br from-blue-600 to-blue-400 text-white p-12 rounded-l-2xl w-full h-full flex items-center">
          <PromoPanel />
        </div>
      </div>
    </div>
  );
}