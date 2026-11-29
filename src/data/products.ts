import { HeroSlide, Product, Subcategory } from '../types/store';

export const ANNOUNCEMENTS: string[] = [
  'MIỄN PHÍ vận chuyển đơn hàng từ 499K  •  Nhập mã GENZ20 giảm 20% phụ kiện',
  'FLASH SALE GEN Z DROP 2026  •  Mua 02 Giảm 10% • Mua 03 Giảm 15%',
  'ĐỔI TRẢ MIỄN PHÍ 30 NGÀY  •  Tư vấn phối đồ AI Stylist 24/7',
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    badge: 'GEN Z DROP 2026 • SLIDE 01 / 03',
    titleLine1: 'Phụ Kiện Streetwear',
    titleLine2: 'Gen Z – Sale Đến 50%!',
    subtitle:
      'Dây nịt Y2K, nón lưỡi trai washed, khăn len caro, đồng hồ matte black và găng tay streetwear cực chất.',
    ctaText: 'MUA NGAY →',
    image: '/assets/hero-slide-1.png',
  },
  {
    id: 2,
    badge: 'WINTER STREETWEAR • SLIDE 02 / 03',
    titleLine1: 'Nón Washed & Khăn Len',
    titleLine2: 'Mix Đồ Chuẩn Vibe Hàn!',
    subtitle:
      'Bộ sưu tập nón lưỡi trai washed, khăn choàng len và găng tay tech-knit giữ ấm cực đỉnh.',
    ctaText: 'KHÁM PHÁ →',
    image: '/assets/hero-slide-2.png',
    filterCategory: 'Nón - Băng Đô',
  },
  {
    id: 3,
    badge: 'MATTE BLACK EDITION • SLIDE 03 / 03',
    titleLine1: 'Đồng Hồ & Thắt Lưng',
    titleLine2: 'Minimalist Đậm Chất Riêng',
    subtitle:
      'Hoàn thiện outfit hàng ngày với đồng hồ Chrono Matte Black 40mm và dây nịt khóa kim loại Y2K.',
    ctaText: 'XEM BỘ SƯU TẬP →',
    image: '/assets/hero-slide-3.png',
    filterCategory: 'Đồng Hồ',
  },
];

export const SUBCATEGORIES: Subcategory[] = [
  { id: 'non', name: 'Nón - Băng Đô', image: '/assets/cap.png' },
  { id: 'that-lung', name: 'Thắt Lưng Y2K', image: '/assets/belt.png' },
  { id: 'khan-choang', name: 'Khăn Choàng', image: '/assets/scarf.png' },
  { id: 'dong-ho', name: 'Đồng Hồ', image: '/assets/watch.png' },
  { id: 'gang-tay', name: 'Găng Tay', image: '/assets/gloves.png' },
  { id: 'combo', name: 'Combo Streetwear', image: '/assets/belt.png' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'day-nit-y2k-khoa-kim-loai',
    sku: 'VELO-DN01',
    name: 'Dây Nịt Y2K Khóa Kim Loại.Freesize',
    category: 'Thắt Lưng Y2K',
    price: 320000,
    originalPrice: 420000,
    discountPercent: 24,
    isFlashSale: true,
    promoText: 'FLASH SALE  |  Mua 02 Giảm 10% • Mua 03 Giảm 15%',
    image: '/assets/belt.png',
    gallery: [
      '/assets/belt.png',
      '/assets/cap.png',
      '/assets/watch.png',
      '/assets/gloves.png',
    ],
    colors: [
      { name: 'Đen Bạc', hex: '#111827' },
      { name: 'Xám Chì', hex: '#6b7280' },
      { name: 'Bạc Nhạt', hex: '#d1d5db' },
    ],
    sizes: ['Freesize (95-115cm)', '105cm', '115cm'],
    rating: 4.9,
    reviewCount: 342,
    stock: 120,
    description: [
      'Chất liệu: Da PU cao cấp phủ mờ chống nứt gãy, khóa hợp kim kẽm phay xước phong cách Y2K.',
      'Thiết kế khoen tròn cá tính, dễ dàng điều chỉnh vòng eo từ 68cm – 102cm.',
      'Phù hợp mix cùng quần jeans ống rộng, cargo pants, váy ngắn cho các bạn trẻ 18–25 tuổi.',
    ],
    careInstructions: [
      'Lau sạch bằng khăn mềm ẩm, tránh ngâm nước hoặc giặt máy.',
      'Bảo quản nơi khô ráo, tránh ánh nắng trực tiếp trong thời gian dài.',
      'Treo thẳng hoặc cuộn nhẹ để giữ form dây da bền đẹp.',
    ],
  },
  {
    id: 'non-luoi-trai-washed-star',
    sku: 'VELO-NL02',
    name: 'Nón Lưỡi Trai Washed Star.Freesize',
    category: 'Nón - Băng Đô',
    price: 250000,
    originalPrice: 320000,
    discountPercent: 22,
    isFlashSale: true,
    promoText: 'FLASH SALE  |  Mua 02 Giảm 10% • Mua 03 Giảm 15%',
    image: '/assets/cap.png',
    gallery: [
      '/assets/cap.png',
      '/assets/belt.png',
      '/assets/scarf.png',
      '/assets/gloves.png',
    ],
    colors: [
      { name: 'Xám Khói', hex: '#374151' },
      { name: 'Đen Washed', hex: '#111827' },
      { name: 'Ghi Sáng', hex: '#9ca3af' },
    ],
    sizes: ['Freesize'],
    rating: 4.8,
    reviewCount: 218,
    stock: 85,
    description: [
      'Chất liệu: Cotton kaki dày dặn xử lý wash vintage tạo hiệu ứng bạc màu tự nhiên.',
      'Thêu họa tiết ngôi sao 4 cánh tối giản phía trước, khóa đồng phía sau dễ điều chỉnh.',
      'Form nón ôm đầu chuẩn streetwear, che nắng tốt và dễ phối mọi outfit.',
    ],
    careInstructions: [
      'Giặt tay nhẹ nhàng với nước lạnh, không dùng chất tẩy mạnh.',
      'Phơi trong bóng râm, không vắt xoắn làm gãy form lưỡi trai.',
    ],
  },
  {
    id: 'khan-choang-len-caro-tim',
    sku: 'VELO-KC03',
    name: 'Khăn Choàng Len Caro Tím.Freesize',
    category: 'Khăn Choàng',
    price: 290000,
    isFlashSale: false,
    image: '/assets/scarf.png',
    gallery: [
      '/assets/scarf.png',
      '/assets/cap.png',
      '/assets/gloves.png',
      '/assets/belt.png',
    ],
    colors: [
      { name: 'Tím Pastel', hex: '#2563eb' },
      { name: 'Than Chì', hex: '#1f2937' },
    ],
    sizes: ['Freesize (200x45cm)'],
    rating: 4.9,
    reviewCount: 164,
    stock: 64,
    description: [
      'Chất liệu: Len cashmere tổng hợp siêu mềm mịn, không gây ngứa hay xù lông.',
      'Họa tiết caro tím pastel phối xám kem nổi bật, tua rua 2 đầu tinh tế.',
      'Kích thước bản rộng 200x45cm giữ ấm tốt khi đi học, đi chơi hoặc du lịch Đà Lạt.',
    ],
    careInstructions: [
      'Giặt tay với nước lạnh dưới 30°C và dầu xả làm mềm sợi len.',
      'Phơi phẳng trên mặt lưới để tránh giãn dài.',
    ],
  },
  {
    id: 'dong-ho-chrono-matte-black',
    sku: 'VELO-DH04',
    name: 'Đồng Hồ Chrono Matte Black.40mm',
    category: 'Đồng Hồ',
    price: 1290000,
    originalPrice: 1650000,
    discountPercent: 22,
    isFlashSale: true,
    promoText: 'FLASH SALE  |  Mua 02 Giảm 10% • Mua 03 Giảm 15%',
    image: '/assets/watch.png',
    gallery: [
      '/assets/watch.png',
      '/assets/belt.png',
      '/assets/gloves.png',
      '/assets/cap.png',
    ],
    colors: [
      { name: 'Matte Black', hex: '#000000' },
      { name: 'Gunmetal', hex: '#4b5563' },
    ],
    sizes: ['40mm'],
    rating: 5.0,
    reviewCount: 412,
    stock: 42,
    description: [
      'Vỏ thép không gỉ mạ đen nhám PVD cao cấp, mặt kính khoáng chống trầy xước.',
      'Bộ máy Quartz Chronograph 3 mặt phụ bấm giờ thể thao chính xác, chống nước 5ATM.',
      'Dây silicone mềm ôm tay, phù hợp cả phong cách streetwear lẫn smart-casual.',
    ],
    careInstructions: [
      'Tránh tiếp xúc hóa chất tẩy rửa, nước hoa trực tiếp lên vỏ đồng hồ.',
      'Lau khô sau khi đi mưa hoặc rửa tay.',
    ],
  },
  {
    id: 'gang-tay-streetwear-tech-knit',
    sku: 'VELO-GT05',
    name: 'Găng Tay Streetwear Tech-Knit.Freesize',
    category: 'Găng Tay',
    price: 190000,
    originalPrice: 240000,
    discountPercent: 21,
    isFlashSale: true,
    promoText: 'FLASH SALE  |  Mua 02 Giảm 10% • Mua 03 Giảm 15%',
    image: '/assets/gloves.png',
    gallery: [
      '/assets/gloves.png',
      '/assets/cap.png',
      '/assets/watch.png',
      '/assets/belt.png',
    ],
    colors: [
      { name: 'Đen Tuyền', hex: '#111827' },
      { name: 'Xám Đậm', hex: '#374151' },
    ],
    sizes: ['Freesize'],
    rating: 4.8,
    reviewCount: 189,
    stock: 95,
    description: [
      'Chất liệu: Dệt kim Tech-Knit co giãn 4 chiều kết hợp đệm da lòng bàn tay chống trượt.',
      'Đầu ngón trỏ và ngón cái hỗ trợ cảm ứng điện thoại mượt mà.',
      'Thiết kế tối giản chuẩn techwear, phù hợp chạy xe máy và giữ ấm mùa lạnh.',
    ],
    careInstructions: [
      'Giặt nhẹ bằng tay với xà phòng dịu nhẹ.',
      'Không sấy nóng để bảo vệ lớp phủ cảm ứng.',
    ],
  },
  {
    id: 'day-nit-canvas-khoa-kep',
    sku: 'VELO-DN06',
    name: 'Dây Nịt Canvas Khóa Kẹp.Freesize',
    category: 'Thắt Lưng Y2K',
    price: 240000,
    isFlashSale: false,
    image: '/assets/belt.png',
    gallery: [
      '/assets/belt.png',
      '/assets/watch.png',
      '/assets/cap.png',
      '/assets/gloves.png',
    ],
    colors: [
      { name: 'Đen', hex: '#000000' },
      { name: 'Rêu Đá', hex: '#78716c' },
    ],
    sizes: ['Freesize (110cm)', '120cm'],
    rating: 4.7,
    reviewCount: 130,
    stock: 74,
    description: [
      'Dây vải canvas dệt dày siêu bền kết hợp khóa kim loại chắc chắn.',
      'Không cần đục lỗ, điều chỉnh linh hoạt theo mọi vòng eo.',
      'Lý tưởng khi phối cùng quần short cargo, quần túi hộp và áo thun oversize.',
    ],
    careInstructions: [
      'Có thể giặt tay phần dây vải, lau khô phần khóa kim loại.',
    ],
  },
  {
    id: 'khan-bandana-len-mong',
    sku: 'VELO-KC07',
    name: 'Khăn Bandana & Len Mỏng.Freesize',
    category: 'Khăn Choàng',
    price: 180000,
    originalPrice: 230000,
    discountPercent: 22,
    isFlashSale: true,
    promoText: 'FLASH SALE  |  Mua 02 Giảm 10% • Mua 03 Giảm 15%',
    image: '/assets/scarf.png',
    gallery: [
      '/assets/scarf.png',
      '/assets/cap.png',
      '/assets/belt.png',
      '/assets/gloves.png',
    ],
    colors: [
      { name: 'Xanh Nhạt', hex: '#dbeafe' },
      { name: 'Đen', hex: '#111827' },
      { name: 'Tím Đậm', hex: '#6d28d9' },
    ],
    sizes: ['Freesize'],
    rating: 4.8,
    reviewCount: 97,
    stock: 110,
    description: [
      'Khăn đa năng chất liệu len mỏng thoáng nhẹ, dễ tạo kiểu buộc cổ, buộc túi hoặc trùm đầu.',
      'Bảng màu trendy dễ kết hợp cùng áo khoác denim, bomber và hoodie.',
    ],
    careInstructions: [
      'Giặt tay với nước mát, không vắt mạnh.',
    ],
  },
  {
    id: 'dong-ho-digital-retro-y2k',
    sku: 'VELO-DH08',
    name: 'Đồng Hồ Digital Retro Y2K.38mm',
    category: 'Đồng Hồ',
    price: 890000,
    isFlashSale: false,
    image: '/assets/watch.png',
    gallery: [
      '/assets/watch.png',
      '/assets/belt.png',
      '/assets/cap.png',
      '/assets/gloves.png',
    ],
    colors: [
      { name: 'Đen Nhám', hex: '#111827' },
      { name: 'Bạc Retro', hex: '#d1d5db' },
    ],
    sizes: ['38mm'],
    rating: 4.9,
    reviewCount: 276,
    stock: 55,
    description: [
      'Thiết kế mặt số 38mm cổ điển đậm chất retro Y2K, đèn nền LED xem giờ ban đêm.',
      'Chống nước sinh hoạt 3ATM, pin tuổi thọ cao lên đến 3 năm.',
    ],
    careInstructions: [
      'Tránh nhấn nút dưới nước.',
      'Lau sạch dây và mặt kính định kỳ bằng khăn microfiber.',
    ],
  },
];

export const MOCK_ORDERS: Record<
  string,
  {
    orderId: string;
    status: string;
    eta: string;
    items: string;
    total: string;
  }
> = {
  '#PK-6545': {
    orderId: '#PK-6545',
    status: 'Đang giao hàng (Tài xế đang trên đường đến bạn)',
    eta: 'Dự kiến giao hôm nay trước 18:00',
    items: 'Dây Nịt Y2K Khóa Kim Loại x1, Nón Lưỡi Trai Washed Star x1',
    total: '456.000 đ',
  },
  '#PK-8821': {
    orderId: '#PK-8821',
    status: 'Đã đóng gói tại kho TP.HCM',
    eta: 'Dự kiến giao trong 1–2 ngày tới',
    items: 'Đồng Hồ Chrono Matte Black.40mm x1',
    total: '1.032.000 đ',
  },
};

export function formatVND(amount: number): string {
  return `${amount.toLocaleString('vi-VN')} đ`;
}
