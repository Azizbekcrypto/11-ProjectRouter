// src/pages/profile/xisob.jsx

import { useState } from 'react';

export default function Xisob() {
  const [balance] = useState(15000); // Balans
  const [showTopUp, setShowTopUp] = useState(false); // To'ldirish ko'rsatish
  const [amount, setAmount] = useState(''); // Summa

  // To'ldirish
  const handleTopUp = (e) => {
    e.preventDefault();
    alert(`✅ ${amount} сўм қўшилди!`);
    setAmount('');
    setShowTopUp(false);
  };

  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm">
      {/* Э-Хисоб */}
      {!showTopUp && (
        <div>
          <h2 className="text-[22px] font-bold text-[#1a1a1a] mb-6">Э-Хисоб</h2>

          {/* Balans */}
          <div className="bg-gradient-to-r from-[#5570f1] to-[#4460e0] rounded-2xl p-8 mb-6">
            <p className="text-white/80 text-[14px] mb-2">Хисобингиз</p>
            <h3 className="text-white text-[36px] font-bold">
              {balance.toLocaleString()} сўм
            </h3>
          </div>

          {/* Tugmalar */}
          <div className="flex gap-4">
            <button
              onClick={() => setShowTopUp(true)}
              className="flex-1 bg-[#5570f1] text-white py-3.5 rounded-xl text-[15px] font-semibold hover:bg-[#4460e0] transition"
            >
              Рўйхат
            </button>
            <button
              onClick={() => setShowTopUp(true)}
              className="flex-1 bg-[#5570f1] text-white py-3.5 rounded-xl text-[15px] font-semibold hover:bg-[#4460e0] transition"
            >
              Сўма
            </button>
          </div>
        </div>
      )}

      {/* Хисобни тўлдириш */}
      {showTopUp && (
        <div>
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => setShowTopUp(false)}
              className="w-[36px] h-[36px] flex items-center justify-center rounded-lg hover:bg-[#f0f0f0] transition"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M15 18L9 12L15 6"
                  stroke="#333"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <h2 className="text-[22px] font-bold text-[#1a1a1a]">
              Хисобни тўлдириш
            </h2>
          </div>

          <form onSubmit={handleTopUp} className="space-y-6">
            {/* Balans */}
            <div className="bg-gradient-to-r from-[#5570f1] to-[#4460e0] rounded-xl p-6">
              <p className="text-white/80 text-[13px] mb-1">Жорий баланс</p>
              <h3 className="text-white text-[24px] font-bold">
                {balance.toLocaleString()} сўм
              </h3>
            </div>

            {/* Input */}
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Сумма"
              className="w-full px-4 py-4 border-2 border-[#e8e8e8] rounded-lg text-[18px] focus:outline-none focus:border-[#5570f1]"
            />

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-[#5570f1] text-white py-4 rounded-xl text-[16px] font-semibold hover:bg-[#4460e0] transition"
            >
              Тўлдириш
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
