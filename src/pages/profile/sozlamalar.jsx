// import React from 'react'

// export const Sozlamalar = () => {
//   return (
//     <div>Созламалар</div>
//   )
// }

// src/pages/profile/sozlamalar.jsx

import { useState } from 'react';

export default function Sozlamalar() {
  const [name, setName] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  // Rasm yuklash
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      // Preview uchun
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Saqlash
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Bu yerda API ga yuborish kerak
    console.log('Saqlandi:', { name, image });
    
    alert('✅ Ma\'lumotlar saqlandi!');
  };

  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm max-w-[600px]">
      <h2 className="text-[22px] font-bold text-[#1a1a1a] mb-8">Созламалар</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Rasm yuklash */}
        <div>
          <label className="block text-[14px] font-medium text-[#666] mb-3">
            Сурат юклаш
          </label>
          
          <div className="flex items-center gap-6">
            {/* Avatar preview */}
            <div className="relative">
              <div className="w-[100px] h-[100px] rounded-full bg-[#f0f0f0] border-2 border-dashed border-[#d0d0d0] flex items-center justify-center overflow-hidden">
                {imagePreview ? (
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" fill="#999"/>
                  </svg>
                )}
              </div>
              
              {/* Upload button */}
              <label 
                htmlFor="imageUpload" 
                className="absolute bottom-0 right-0 w-[32px] h-[32px] bg-[#5570f1] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#4460e0] transition shadow-md"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 17.25V21H6.75L17.81 9.94L14.06 6.19L3 17.25ZM20.71 7.04C21.1 6.65 21.1 6.02 20.71 5.63L18.37 3.29C17.98 2.9 17.35 2.9 16.96 3.29L15.13 5.12L18.88 8.87L20.71 7.04Z" fill="white"/>
                </svg>
              </label>
              
              <input 
                type="file" 
                id="imageUpload" 
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </div>

            <div className="flex-1">
              <p className="text-[13px] text-[#999] mb-2">
                JPG, PNG yoki GIF formatda rasm yuklang
              </p>
              <p className="text-[12px] text-[#bbb]">
                Maksimal hajm: 5MB
              </p>
            </div>
          </div>
        </div>

        {/* Ismingiz */}
        <div>
          <label className="block text-[14px] font-medium text-[#666] mb-2">
            Исмингиз
          </label>
          <input 
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Исмингизни киритинг"
            className="w-full px-4 py-3 border-2 border-[#e8e8e8] rounded-lg text-[15px] focus:outline-none focus:border-[#5570f1] transition"
          />
        </div>

        {/* Saqla tugmasi */}
        <button 
          type="submit"
          className="w-full bg-[#5570f1] text-white py-3.5 rounded-xl text-[16px] font-semibold hover:bg-[#4460e0] transition shadow-sm"
        >
          Сақлаш
        </button>
      </form>
    </div>
  );
}