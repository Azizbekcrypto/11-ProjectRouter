// src/pages/profile/saqlanganlar.jsx

export default function Saqlanganlar() {
    // Demo ma'lumotlar (API dan keladi)
    const savedBooks = [
      {
        id: 1,
        title: 'Элкернга аталган гуллар',
        author: 'SHUXRAT FANTASTIKA',
        rating: 4.7,
        reviews: 244,
        image: '/assets/book1.jpg', // O'z rasmingizni qo'ying
        category: 'Ўқиймиз'
      },
      {
        id: 2,
        title: 'Элкернга аталган гуллар',
        author: 'SHUXRAT FANTASTIKA',
        rating: 4.7,
        reviews: 244,
        image: '/assets/book2.jpg',
        category: 'Ўқиймиз'
      },
    ];
  
    return (
      <div className="space-y-6">
        <h2 className="text-[22px] font-bold text-[#1a1a1a]">Сақлангалар</h2>
  
        {/* Kitoblar grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {savedBooks.map((book) => (
            <div 
              key={book.id}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition group cursor-pointer"
            >
              {/* Kitob rasmi */}
              <div className="relative h-[280px] bg-gradient-to-br from-[#e8f5e9] to-[#c8e6c9] overflow-hidden">
                {/* Placeholder rasm (o'zingiznikini qo'ying) */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-6">
                    <div className="w-[120px] h-[160px] bg-white/30 rounded-lg mx-auto mb-4 flex items-center justify-center">
                      <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M18 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V4C20 2.9 19.1 2 18 2ZM18 20H6V4H18V20Z" fill="#4CAF50"/>
                        <path d="M9 8H15V10H9V8ZM9 12H15V14H9V12Z" fill="#4CAF50"/>
                      </svg>
                    </div>
                    <p className="text-[14px] font-bold text-[#2e7d32]">{book.title}</p>
                  </div>
                </div>
  
                {/* Saqlangan badge */}
                <div className="absolute top-3 right-3 w-[36px] h-[36px] bg-white rounded-full flex items-center justify-center shadow-md">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#5570f1" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17 3H7C5.9 3 5 3.9 5 5V21L12 18L19 21V5C19 3.9 18.1 3 17 3Z"/>
                  </svg>
                </div>
              </div>
  
              {/* Kitob ma'lumotlari */}
              <div className="p-4">
                <h3 className="text-[15px] font-semibold text-[#1a1a1a] mb-1 line-clamp-2">
                  {book.title}
                </h3>
                <p className="text-[13px] text-[#666] mb-2">
                  {book.author}
                </p>
  
                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#FFC107" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"/>
                    </svg>
                    <span className="text-[13px] font-semibold text-[#333]">
                      {book.rating}
                    </span>
                  </div>
                  <span className="text-[12px] text-[#999]">
                    {book.reviews} фикр
                  </span>
                </div>
  
                {/* O'qish tugmasi */}
                <button className="w-full mt-3 bg-[#5570f1] text-white py-2 rounded-lg text-[13px] font-medium hover:bg-[#4460e0] transition">
                  {book.category}
                </button>
              </div>
            </div>
          ))}
        </div>
  
        {/* Bo'sh holat */}
        {savedBooks.length === 0 && (
          <div className="bg-white rounded-xl p-12 text-center">
            <svg className="w-[120px] h-[120px] mx-auto mb-4 opacity-20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17 3H7C5.9 3 5 3.9 5 5V21L12 18L19 21V5C19 3.9 18.1 3 17 3Z" fill="#999"/>
            </svg>
            <h3 className="text-[18px] font-semibold text-[#1a1a1a] mb-2">
              Сақланган китоблар йўқ
            </h3>
            <p className="text-[14px] text-[#999]">
              Йўқотмаслик учун севимли китобларингизни сақланг
            </p>
          </div>
        )}
      </div>
    );
  }