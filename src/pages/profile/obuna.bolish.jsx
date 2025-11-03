import React from 'react'

// export const ObunaBolish = () => {
//   return (
//     <div>Обуна бўлиш</div>
//   )
// }


export default function ObunaBolish() {
    return (
      <div className="space-y-6">
        {/* Banner */}
        <div className="bg-gradient-to-r from-[#ff8a65] to-[#ff6e40] rounded-2xl p-8 flex items-center justify-between shadow-sm overflow-hidden relative">
          <div className="z-10">
            <h2 className="text-white text-[24px] font-bold mb-2">
              Ўзингиз севган бўлимга
            </h2>
            <h3 className="text-white text-[24px] font-bold">
              обуна бўлинг
            </h3>
          </div>
          
          {/* Illustration */}
          <div className="absolute right-8 bottom-0">
            <svg width="200" height="160" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="100" cy="40" r="30" fill="#ffffff" opacity="0.2"/>
              <path d="M70 80 Q100 60 130 80 L130 140 Q100 160 70 140 Z" fill="#ffffff" opacity="0.3"/>
              <rect x="80" y="90" width="40" height="50" rx="8" fill="#ffffff" opacity="0.4"/>
            </svg>
          </div>
        </div>
  
        {/* Obuna Section */}
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <h3 className="text-[22px] font-bold text-[#1a1a1a] mb-6">Обуна</h3>
  
          {/* Obuna davom etish vaqti */}
          <div className="mb-6">
            <label className="block text-[14px] text-[#666] mb-2">
              Обуна давом этиш вақти
            </label>
            <select className="w-full px-4 py-3 border-2 border-[#e8e8e8] rounded-lg text-[15px] focus:outline-none focus:border-[#5570f1] transition">
              <option>30 кун</option>
            </select>
          </div>
  
          {/* Bulimni tanlash */}
          <div className="mb-8">
            <label className="block text-[14px] text-[#666] mb-2">
              Бўлимни танлаш
            </label>
            <select className="w-full px-4 py-3 border-2 border-[#e8e8e8] rounded-lg text-[15px] focus:outline-none focus:border-[#5570f1] transition">
              <option>Филмакташ</option>
            </select>
          </div>
  
          {/* Obuna 30 kun davom etadi */}
          <h4 className="text-[18px] font-semibold text-[#1a1a1a] mb-4">
            Обуна 30 кун давом этади
          </h4>
  
          {/* Ma'lumotlar */}
          <div className="space-y-3 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-[15px] text-[#666]">Бошланиш вақти</span>
              <span className="text-[15px] font-medium text-[#1a1a1a]">12/09/2021</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-[15px] text-[#666]">Тугалланиш вақти</span>
              <span className="text-[15px] font-medium text-[#1a1a1a]">12/10/2021</span>
            </div>
            
            <div className="flex justify-between items-center pt-3 border-t border-[#f0f0f0]">
              <span className="text-[15px] text-[#666]">Обуна нархи</span>
              <span className="text-[18px] font-bold text-[#5570f1]">12 000 сўм</span>
            </div>
          </div>
  
          {/* Obuna button */}
          <button className="w-full bg-[#5570f1] text-white py-4 rounded-xl text-[16px] font-semibold hover:bg-[#4460e0] transition shadow-sm">
            Обуна бўлиш
          </button>
        </div>
      </div>
    );
  }