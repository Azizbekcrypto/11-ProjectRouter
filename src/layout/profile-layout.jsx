import { Link, Outlet } from 'react-router-dom';
import { useState } from 'react';
import userImg from '../assets/profile-user.png';

export default function ProfileLayout() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="flex gap-6 p-8 bg-[#f8f9fb] min-h-[calc(100vh-120px)]">
      {/* Left Menu */}
      <div className="w-[280px] bg-white p-6 rounded-2xl shadow-sm flex flex-col justify-between h-fit sticky top-8">
        <div className="flex flex-col gap-1">
          <Link 
            to="/profile" 
            className="px-4 py-3 text-[15px] font-medium text-[#333] hover:bg-[#f5f7ff] rounded-lg transition"
          >
            Обуна бўлиш
          </Link>
          <Link 
            to="/profile/xisob" 
            className="px-4 py-3 text-[15px] font-medium text-[#333] hover:bg-[#f5f7ff] rounded-lg transition"
          >
            Э-Хисоб
          </Link>
          <Link 
            to="/profile/kitoblarim" 
            className="px-4 py-3 text-[15px] font-medium text-[#333] hover:bg-[#f5f7ff] rounded-lg transition"
          >
            Китобларим
          </Link>
          <Link 
            to="/profile/saqlanganlar" 
            className="px-4 py-3 text-[15px] font-medium text-[#333] hover:bg-[#f5f7ff] rounded-lg transition"
          >
            Сақланганлар
          </Link>
          <Link 
            to="/profile/sozlamalar" 
            className="px-4 py-3 text-[15px] font-medium text-[#333] hover:bg-[#f5f7ff] rounded-lg transition"
          >
            Созламалар
          </Link>
        </div>

        <div className="flex items-center justify-between mt-8 pt-5 border-t border-[#e8e8e8]">
          <span className="text-[15px] text-[#333]">Тунги режим</span>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`w-[48px] h-[26px] rounded-full relative transition ${
              darkMode ? 'bg-[#5570f1]' : 'bg-[#d1d5db]'
            }`}
          >
            <span
              className={`absolute top-[2px] left-[2px] w-[22px] h-[22px] bg-white rounded-full transition shadow-sm ${
                darkMode ? 'translate-x-[22px]' : ''
              }`}
            ></span>
          </button>
        </div>
      </div>

      {/* Right Content */}
      <div className="flex-1 max-w-[900px]">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl p-6 flex items-center gap-5 mb-6 shadow-sm">
          <img
            src={userImg}
            className="w-[70px] h-[70px] rounded-full object-cover"
            alt="user"
          />
          <div>
            <h2 className="text-[20px] font-semibold text-[#1a1a1a]">Судужона Икромова</h2>
            <p className="text-[#666] text-[15px] mt-1">+998 90 123 45 67</p>
            <p className="text-[#999] text-[13px] mt-0.5">
              ID: 0011 | Бошланғич она тили ўқитувчи
            </p>
          </div>
        </div>

        <Outlet />
      </div>
    </div>
  );
}