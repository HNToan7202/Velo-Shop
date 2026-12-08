export type Lang = 'vi' | 'en';

export const TRANSLATIONS = {
  vi: {
    nav: {
      all: 'Tất cả',
      allMobile: 'Tất cả phụ kiện',
      hatsScarves: 'Nón & Khăn',
      beltsWatches: 'Dây Nịt & Đồng Hồ',
      about: 'Về VELO',
      member: 'Thành viên VELO',
      flashSale: 'FLASH SALE',
    },
    header: {
      searchPlaceholder: 'Tìm kiếm',
      mobileSearchPlaceholder: 'Tìm kiếm dây nịt, nón, khăn, đồng hồ...',
      login: 'Đăng nhập',
      loginTitle: 'Đăng nhập thành viên VELO',
      loginDesc:
        'Đăng nhập bằng số điện thoại để tích điểm Gen Z Member và theo dõi đơn hàng nhanh chóng.',
      phoneLabel: 'Số điện thoại',
      continueBtn: 'TIẾP TỤC',
    },
    announcements: [
      'MIỄN PHÍ vận chuyển đơn hàng từ 499K  •  Nhập mã GENZ20 giảm 20% phụ kiện',
      'FLASH SALE GEN Z DROP 2026  •  Mua 02 Giảm 10% • Mua 03 Giảm 15%',
      'ĐỔI TRẢ MIỄN PHÍ 30 NGÀY  •  Tư vấn phối đồ AI Stylist 24/7',
    ],
    hero: [
      {
        badge: 'GEN Z DROP 2026 • SLIDE 01 / 03',
        titleLine1: 'Phụ Kiện Streetwear',
        titleLine2: 'Gen Z – Sale Đến 50%!',
        subtitle:
          'Dây nịt Y2K, nón lưỡi trai washed, khăn len caro, đồng hồ matte black và găng tay streetwear cực chất.',
        ctaText: 'MUA NGAY →',
      },
      {
        badge: 'WINTER STREETWEAR • SLIDE 02 / 03',
        titleLine1: 'Nón Washed & Khăn Len',
        titleLine2: 'Mix Đồ Chuẩn Vibe Hàn!',
        subtitle:
          'Bộ sưu tập nón lưỡi trai washed, khăn choàng len và găng tay tech-knit giữ ấm cực đỉnh.',
        ctaText: 'KHÁM PHÁ →',
      },
      {
        badge: 'MATTE BLACK EDITION • SLIDE 03 / 03',
        titleLine1: 'Đồng Hồ & Thắt Lưng',
        titleLine2: 'Minimalist Đậm Chất Riêng',
        subtitle:
          'Hoàn thiện outfit hàng ngày với đồng hồ Chrono Matte Black 40mm và dây nịt khóa kim loại Y2K.',
        ctaText: 'XEM BỘ SƯU TẬP →',
      },
    ],
    subcategories: {
      'Nón - Băng Đô': 'Nón - Băng Đô',
      'Thắt Lưng Y2K': 'Thắt Lưng Y2K',
      'Khăn Choàng': 'Khăn Choàng',
      'Đồng Hồ': 'Đồng Hồ',
      'Găng Tay': 'Găng Tay',
      'Combo Streetwear': 'Combo Streetwear',
    } as Record<string, string>,
    home: {
      productsCountDefault: '71 Sản phẩm',
      productsCountSuffix: 'Sản phẩm',
      home: 'Trang chủ',
      accessories: 'Phụ Kiện',
      cols4: '⊞ 4 cột',
      cols2: '⊟ 2 cột',
      filtering: 'Đang lọc:',
      sortBy: 'Sắp xếp theo',
      filter: 'Bộ lọc',
      sortOptions: {
        featured: 'Nổi bật nhất',
        'price-asc': 'Giá: Thấp đến Cao',
        'price-desc': 'Giá: Cao đến Thấp',
        rating: 'Đánh giá cao nhất',
      },
      onlyFlashSale: 'Chỉ hiện FLASH SALE',
      emptyText: 'Không tìm thấy sản phẩm phù hợp.',
      viewAllBtn: 'Xem tất cả phụ kiện',
      seoTitle: 'Phụ Kiện Thời Trang Gen Z',
      seoShort:
        'Khám phá bộ sưu tập phụ kiện streetwear trẻ trung dành cho độ tuổi 18–25: Dây nịt Y2K khóa kim loại, Nón lưỡi trai washed cá tính, Khăn choàng len caro, Đồng hồ thể thao matte black và Găng tay tech-knit...',
      seoFull:
        'Khám phá bộ sưu tập phụ kiện streetwear trẻ trung dành cho độ tuổi 18–25: Dây nịt Y2K khóa kim loại, Nón lưỡi trai washed cá tính, Khăn choàng len caro, Đồng hồ thể thao matte black và Găng tay tech-knit. Tất cả sản phẩm tại VELO được tuyển chọn kỹ về chất liệu, form dáng chuẩn streetwear và hỗ trợ đổi trả miễn phí trong 30 ngày cùng ưu đãi Freeship cho đơn từ 499K.',
      readMore: 'Xem thêm',
      showLess: 'Thu gọn',
    },
    pdp: {
      reviewsWord: 'đánh giá',
      colorLabel: 'Màu sắc:',
      sizeLabel: 'Kích thước:',
      qtyLabel: 'Số lượng:',
      inStockPrefix: 'Còn',
      inStockSuffix: 'sản phẩm',
      addToCart: 'THÊM VÀO GIỎ HÀNG',
      buyNow: 'MUA NGAY',
      descHeading: 'MÔ TẢ SẢN PHẨM',
      careHeading: 'CHẤT LIỆU & HƯỚNG DẪN BẢO QUẢN',
      returnHeading: 'CHÍNH SÁCH ĐỔI TRẢ 30 NGÀY',
      returnBody:
        '• Hỗ trợ đổi size, đổi mẫu hoặc hoàn tiền trong 30 ngày nếu sản phẩm còn nguyên tem mác và chưa qua sử dụng. Miễn phí thu hồi tận nơi với lỗi từ nhà sản xuất.',
      reviewsHeading: 'ĐÁNH GIÁ KHÁCH HÀNG',
      basedOn: 'Dựa trên',
      purchases: 'lượt mua thực tế',
      writeReview: 'VIẾT ĐÁNH GIÁ CỦA BẠN',
      yourName: 'Tên của bạn',
      chooseStars: 'Chọn số sao',
      yourComment: 'Cảm nhận về sản phẩm',
      submitReview: 'GỬI ĐÁNH GIÁ',
      relatedHeading: 'SẢN PHẨM LIÊN QUAN',
    },
    cart: {
      breadcrumbCart: 'Giỏ hàng của bạn',
      itemsUnit: 'sản phẩm',
      freeShipOk:
        '🎉 Tuyệt vời! Đơn hàng của bạn đã đủ điều kiện MIỄN PHÍ VẬN CHUYỂN (từ 499K)',
      freeShipMorePrefix: 'Mua thêm',
      freeShipMoreSuffix: 'để được MIỄN PHÍ VẬN CHUYỂN (từ 499K)',
      colProduct: 'SẢN PHẨM',
      colPrice: 'ĐƠN GIÁ',
      colQty: 'SỐ LƯỢNG',
      colSubtotal: 'TẠM TÍNH',
      emptyCart: 'Giỏ hàng của bạn đang trống.',
      continueShopping: 'TIẾP TỤC MUA SẮM →',
      orderSuccessBadge: 'ĐẶT HÀNG THÀNH CÔNG',
      orderIdPrefix: 'Mã đơn hàng:',
      trackInChat: '📦 Tra cứu đơn trong Chatbot',
      summaryTitle: 'TÓM TẮT ĐƠN HÀNG',
      promoPlaceholder: 'Nhập mã giảm giá (VD: GENZ20)',
      apply: 'Áp dụng',
      subtotal: 'Tạm tính',
      discount: 'Giảm giá mã GENZ20',
      shipping: 'Phí vận chuyển',
      free: 'Miễn phí',
      total: 'TỔNG CỘNG',
      checkoutBtn: 'THANH TOÁN NGAY →',
      checkoutTitle: 'Thông tin giao hàng & Thanh toán',
      receiverName: 'Họ và tên người nhận',
      phone: 'Số điện thoại',
      address: 'Địa chỉ giao hàng',
      paymentMethod: 'Phương thức thanh toán',
      payNowLabel: 'Thanh toán',
      confirmOrder: 'XÁC NHẬN ĐẶT HÀNG',
    },
    footer: {
      newsletterTitle: 'ĐĂNG KÝ NHẬN ƯU ĐÃI GEN Z DROP',
      newsletterSub:
        'Nhận thông báo Flash Sale 50% và mã giảm giá độc quyền qua Email.',
      newsletterPlaceholder: 'Nhập email của bạn...',
      newsletterBtn: 'ĐĂNG KÝ',
      aboutHeading: 'VỀ CHÚNG TÔI',
      aboutLink: 'Giới thiệu VELO',
      storesLink: 'Hệ thống cửa hàng',
      faqLink: 'Câu hỏi thường gặp',
      policiesHeading: 'CHÍNH SÁCH KHÁCH HÀNG',
      warrantyLink: 'Chính sách bảo hành',
      returnLink: 'Chính sách đổi trả 30 ngày',
      loyaltyLink: 'Khách hàng thân thiết',
      shippingLink: 'Chính sách vận chuyển',
      guideHeading: 'HƯỚNG DẪN MUA SẮM',
      guideLink: 'Hướng dẫn mua Online',
      memberLink: 'Kiểm tra hạng Member',
      pointsLink: 'Đổi điểm tích lũy',
      aiLink: 'Tư vấn AI Stylist 24/7',
      connectHeading: 'KẾT NỐI VỚI VELO',
    },
    chat: {
      launcherTitle: 'AI Tư Vấn Phụ Kiện',
      launcherPill: 'Hỏi đáp nhanh',
      headerTitle: 'Stylist AI Tư Vấn',
      placeholder: 'Send a message',
      trackOrderBtn: '📦 Tra cứu đơn hàng',
      trackTitle: 'Tra cứu đơn hàng',
      orderCodeLabel: 'Mã đơn hàng:',
      phoneOpt: 'Số điện thoại',
      emailOpt: 'Email',
      submit: 'Gửi',
    },
  },
  en: {
    nav: {
      all: 'All',
      allMobile: 'All Accessories',
      hatsScarves: 'Hats & Scarves',
      beltsWatches: 'Belts & Watches',
      about: 'About VELO',
      member: 'VELO Member',
      flashSale: 'FLASH SALE',
    },
    header: {
      searchPlaceholder: 'Search',
      mobileSearchPlaceholder: 'Search belts, caps, scarves, watches...',
      login: 'Sign in',
      loginTitle: 'VELO Member Sign In',
      loginDesc:
        'Sign in with your phone number to earn Gen Z Member points and track your orders easily.',
      phoneLabel: 'Phone number',
      continueBtn: 'CONTINUE',
    },
    announcements: [
      'FREE shipping on orders from 499K  •  Use code GENZ20 for 20% off accessories',
      'FLASH SALE GEN Z DROP 2026  •  Buy 2 Get 10% Off • Buy 3 Get 15% Off',
      '30-DAY FREE RETURNS  •  24/7 AI Stylist Assistance',
    ],
    hero: [
      {
        badge: 'GEN Z DROP 2026 • SLIDE 01 / 03',
        titleLine1: 'Streetwear Accessories',
        titleLine2: 'Gen Z – Up to 50% Off!',
        subtitle:
          'Y2K belts, washed baseball caps, plaid wool scarves, matte black watches, and streetwear gloves.',
        ctaText: 'SHOP NOW →',
      },
      {
        badge: 'WINTER STREETWEAR • SLIDE 02 / 03',
        titleLine1: 'Washed Caps & Scarves',
        titleLine2: 'Effortless K-Street Vibe!',
        subtitle:
          'Curated washed caps, cozy knit scarves, and tech-knit gloves to elevate your winter fit.',
        ctaText: 'EXPLORE →',
      },
      {
        badge: 'MATTE BLACK EDITION • SLIDE 03 / 03',
        titleLine1: 'Watches & Y2K Belts',
        titleLine2: 'Minimalist Bold Statement',
        subtitle:
          'Complete your daily outfit with the 40mm Chrono Matte Black watch and metal-buckle Y2K belt.',
        ctaText: 'VIEW COLLECTION →',
      },
    ],
    subcategories: {
      'Nón - Băng Đô': 'Caps & Hats',
      'Thắt Lưng Y2K': 'Y2K Belts',
      'Khăn Choàng': 'Scarves',
      'Đồng Hồ': 'Watches',
      'Găng Tay': 'Gloves',
      'Combo Streetwear': 'Streetwear Combos',
    } as Record<string, string>,
    home: {
      productsCountDefault: '71 Products',
      productsCountSuffix: 'Products',
      home: 'Home',
      accessories: 'Accessories',
      cols4: '⊞ 4 cols',
      cols2: '⊟ 2 cols',
      filtering: 'Filtering:',
      sortBy: 'Sort by',
      filter: 'Filter',
      sortOptions: {
        featured: 'Featured',
        'price-asc': 'Price: Low to High',
        'price-desc': 'Price: High to Low',
        rating: 'Top Rated',
      },
      onlyFlashSale: 'FLASH SALE only',
      emptyText: 'No matching products found.',
      viewAllBtn: 'View all accessories',
      seoTitle: 'Gen Z Streetwear Accessories',
      seoShort:
        'Explore our youth-driven streetwear accessories for ages 18–25: Y2K metal-buckle belts, washed caps, plaid knit scarves, matte black sport watches, and tech-knit gloves...',
      seoFull:
        'Explore our youth-driven streetwear accessories for ages 18–25: Y2K metal-buckle belts, washed caps, plaid knit scarves, matte black sport watches, and tech-knit gloves. Every VELO item is carefully curated for quality, streetwear silhouette, 30-day free returns, and free shipping from 499K.',
      readMore: 'Read more',
      showLess: 'Show less',
    },
    pdp: {
      reviewsWord: 'reviews',
      colorLabel: 'Color:',
      sizeLabel: 'Size:',
      qtyLabel: 'Quantity:',
      inStockPrefix: '',
      inStockSuffix: 'in stock',
      addToCart: 'ADD TO CART',
      buyNow: 'BUY NOW',
      descHeading: 'PRODUCT DESCRIPTION',
      careHeading: 'MATERIALS & CARE GUIDE',
      returnHeading: '30-DAY RETURN POLICY',
      returnBody:
        '• Free size exchange, item swap, or refund within 30 days for unworn items with original tags. Free two-way pickup for manufacturing defects.',
      reviewsHeading: 'CUSTOMER REVIEWS',
      basedOn: 'Based on',
      purchases: 'verified purchases',
      writeReview: 'WRITE A REVIEW',
      yourName: 'Your name',
      chooseStars: 'Rating',
      yourComment: 'Your review',
      submitReview: 'SUBMIT REVIEW',
      relatedHeading: 'RELATED PRODUCTS',
    },
    cart: {
      breadcrumbCart: 'Your Cart',
      itemsUnit: 'items',
      freeShipOk:
        '🎉 Awesome! Your order qualifies for FREE SHIPPING (from 499K)',
      freeShipMorePrefix: 'Add',
      freeShipMoreSuffix: 'more to unlock FREE SHIPPING (from 499K)',
      colProduct: 'PRODUCT',
      colPrice: 'PRICE',
      colQty: 'QTY',
      colSubtotal: 'SUBTOTAL',
      emptyCart: 'Your shopping cart is empty.',
      continueShopping: 'CONTINUE SHOPPING →',
      orderSuccessBadge: 'ORDER CONFIRMED',
      orderIdPrefix: 'Order ID:',
      trackInChat: '📦 Track Order in Chatbot',
      summaryTitle: 'ORDER SUMMARY',
      promoPlaceholder: 'Promo code (e.g. GENZ20)',
      apply: 'Apply',
      subtotal: 'Subtotal',
      discount: 'GENZ20 Discount',
      shipping: 'Shipping',
      free: 'Free',
      total: 'TOTAL',
      checkoutBtn: 'CHECKOUT NOW →',
      checkoutTitle: 'Shipping & Payment Details',
      receiverName: 'Recipient Name',
      phone: 'Phone Number',
      address: 'Shipping Address',
      paymentMethod: 'Payment Method',
      payNowLabel: 'Total',
      confirmOrder: 'CONFIRM ORDER',
    },
    footer: {
      newsletterTitle: 'JOIN THE GEN Z DROP NEWSLETTER',
      newsletterSub:
        'Get 50% Flash Sale alerts and exclusive promo codes via Email.',
      newsletterPlaceholder: 'Enter your email...',
      newsletterBtn: 'SUBSCRIBE',
      aboutHeading: 'ABOUT US',
      aboutLink: 'About VELO',
      storesLink: 'Store Locations',
      faqLink: 'FAQs',
      policiesHeading: 'CUSTOMER POLICIES',
      warrantyLink: 'Warranty Policy',
      returnLink: '30-Day Return Policy',
      loyaltyLink: 'Loyalty Program',
      shippingLink: 'Shipping Policy',
      guideHeading: 'SHOPPING GUIDE',
      guideLink: 'How to Shop Online',
      memberLink: 'Check Member Tier',
      pointsLink: 'Redeem Points',
      aiLink: '24/7 AI Stylist',
      connectHeading: 'CONNECT WITH VELO',
    },
    chat: {
      launcherTitle: 'AI Style Assistant',
      launcherPill: 'Quick Chat',
      headerTitle: 'AI Style Advisor',
      placeholder: 'Send a message',
      trackOrderBtn: '📦 Track Order',
      trackTitle: 'Track Order',
      orderCodeLabel: 'Order ID:',
      phoneOpt: 'Phone',
      emailOpt: 'Email',
      submit: 'Submit',
    },
  },
} as const;

import { Product } from '../types/store';

interface ProductTranslation {
  name: string;
  promoText?: string;
  colorNames: string[];
  description: string[];
  careInstructions: string[];
}

export const PRODUCT_EN: Record<string, ProductTranslation> = {
  'day-nit-y2k-khoa-kim-loai': {
    name: 'Y2K Metal Buckle Belt.Freesize',
    promoText: 'FLASH SALE  |  Buy 2 Get 10% Off • Buy 3 Get 15% Off',
    colorNames: ['Black Silver', 'Charcoal', 'Light Silver'],
    description: [
      'Material: Matte-coated premium PU leather resistant to cracking, brushed zinc-alloy Y2K buckle.',
      'Edgy grommet hole design, easily adjustable for waists from 68cm – 102cm.',
      'Pairs effortlessly with baggy jeans, cargo pants, and mini skirts for ages 18–25.',
    ],
    careInstructions: [
      'Wipe clean with a soft damp cloth; do not soak or machine wash.',
      'Store in a cool, dry place away from direct sunlight.',
      'Hang straight or roll loosely to preserve the belt shape.',
    ],
  },
  'non-luoi-trai-washed-star': {
    name: 'Washed Star Baseball Cap.Freesize',
    promoText: 'FLASH SALE  |  Buy 2 Get 10% Off • Buy 3 Get 15% Off',
    colorNames: ['Smoke Grey', 'Washed Black', 'Light Grey'],
    description: [
      'Material: Heavyweight cotton twill with vintage wash finish for a natural faded look.',
      'Minimalist 4-point star embroidery on the front with adjustable brass strap at the back.',
      'Classic streetwear crown fit, great sun protection and easy everyday styling.',
    ],
    careInstructions: [
      'Hand wash gently in cold water; do not bleach.',
      'Air dry in the shade; avoid wringing to keep the brim structured.',
    ],
  },
  'khan-choang-len-caro-tim': {
    name: 'Purple Plaid Knit Scarf.Freesize',
    colorNames: ['Pastel Purple', 'Dark Charcoal'],
    description: [
      'Material: Ultra-soft synthetic cashmere knit, itch-free and anti-pilling.',
      'Bold pastel purple and cream plaid pattern with delicate fringed ends.',
      'Generous 200x45cm size to keep warm on campus, city walks, or weekend trips.',
    ],
    careInstructions: [
      'Hand wash in cold water below 30°C with mild fabric softener.',
      'Dry flat on a mesh rack to prevent stretching.',
    ],
  },
  'dong-ho-chrono-matte-black': {
    name: 'Chrono Matte Black Watch.40mm',
    promoText: 'FLASH SALE  |  Buy 2 Get 10% Off • Buy 3 Get 15% Off',
    colorNames: ['Matte Black', 'Gunmetal'],
    description: [
      'PVD matte-black stainless steel case with scratch-resistant mineral crystal.',
      'Accurate 3-subdial Quartz Chronograph movement with 5ATM water resistance.',
      'Soft silicone strap built for both streetwear and smart-casual outfits.',
    ],
    careInstructions: [
      'Avoid direct contact with harsh detergents or perfume.',
      'Wipe dry after rain or handwashing.',
    ],
  },
  'gang-tay-streetwear-tech-knit': {
    name: 'Streetwear Tech-Knit Gloves.Freesize',
    promoText: 'FLASH SALE  |  Buy 2 Get 10% Off • Buy 3 Get 15% Off',
    colorNames: ['Jet Black', 'Dark Grey'],
    description: [
      'Material: 4-way stretch Tech-Knit fabric with anti-slip leatherette palm padding.',
      'Touchscreen-compatible thumb and index fingertips for smooth phone use.',
      'Minimalist techwear silhouette ideal for commuting and chilly weather.',
    ],
    careInstructions: [
      'Hand wash gently with mild soap.',
      'Do not tumble dry to protect touchscreen conductive tips.',
    ],
  },
  'day-nit-canvas-khoa-kep': {
    name: 'Tactical Buckle Canvas Belt.Freesize',
    colorNames: ['Black', 'Olive Stone'],
    description: [
      'Heavy-duty woven canvas webbing paired with a quick-release alloy tactical buckle.',
      'Hole-free micro-adjustment for a custom fit at any waist size.',
      'Ideal match for cargo shorts, utility pants, and oversized tees.',
    ],
    careInstructions: [
      'Hand wash the canvas strap if needed and wipe the metal buckle dry.',
    ],
  },
  'khan-choang-len-soc-xanh-kem': {
    name: 'Cobalt & Cream Striped Scarf.Freesize',
    promoText: 'FLASH SALE  |  Buy 2 Get 10% Off • Buy 3 Get 15% Off',
    colorNames: ['Cobalt Blue', 'Cream', 'Black'],
    description: [
      'Chunky ribbed knit yarn that feels plush and locks in warmth.',
      'Vibrant cobalt blue & cream stripes for a preppy streetwear look.',
    ],
    careInstructions: [
      'Hand wash in cool water and dry flat to preserve knit elasticity.',
    ],
  },
  'dong-ho-digital-retro-y2k': {
    name: 'Digital Retro Y2K Watch.38mm',
    colorNames: ['Retro Silver', 'Matte Black'],
    description: [
      'Classic 38mm square dial with Y2K retro charm and polished stainless steel band.',
      '3ATM splash resistance, LED backlight for night viewing, and up to 3-year battery life.',
    ],
    careInstructions: [
      'Avoid pressing buttons underwater.',
      'Clean the band and crystal regularly with a microfiber cloth.',
    ],
  },
  'non-bucket-washed-navy': {
    name: 'Washed Navy Bucket Hat.Freesize',
    promoText: 'FLASH SALE  |  Buy 2 Get 10% Off • Buy 3 Get 15% Off',
    colorNames: ['Washed Navy', 'Washed Black'],
    description: [
      'Soft enzyme-washed denim cotton with a relaxed, sun-shielding brim.',
      'Packable and lightweight for street strolls, beach days, and festivals.',
    ],
    careInstructions: [
      'Hand wash gently in cold water and air dry.',
    ],
  },
  'gang-tay-ho-ngon-streetwear': {
    name: 'Fingerless Streetwear Gloves.Freesize',
    colorNames: ['Jet Black', 'Ash Grey'],
    description: [
      'Half-finger knit design for effortless texting, photography, and daily movement.',
      'Snug ribbed cuffs keep wrists warm while staying breathable.',
    ],
    careInstructions: [
      'Hand wash gently; do not tumble dry on high heat.',
    ],
  },
  'khan-bandana-len-mong': {
    name: 'Lightweight Knit Bandana Scarf.Freesize',
    promoText: 'FLASH SALE  |  Buy 2 Get 10% Off • Buy 3 Get 15% Off',
    colorNames: ['Ice Blue', 'Black', 'Deep Violet'],
    description: [
      'Versatile lightweight knit bandana—style around your neck, bag handle, or hair.',
      'Trendy color palette tailored for denim jackets, bombers, and hoodies.',
    ],
    careInstructions: [
      'Hand wash in cool water; do not wring.',
    ],
  },
  'combo-streetwear-y2k': {
    name: 'Y2K Streetwear Combo (Cap + Belt).Freesize',
    promoText: 'FLASH SALE  |  Save 150K on this Combo',
    colorNames: ['Black Silver', 'Smoke Grey'],
    description: [
      'VELO’s #1 bestselling duo: Y2K Metal Buckle Belt + Washed Star Baseball Cap.',
      'Automatically qualifies for FREE nationwide shipping.',
    ],
    careInstructions: [
      'Refer to individual care instructions included inside the gift box.',
    ],
  },
};

export function localizeProduct(product: Product, lang: Lang): Product {
  if (lang === 'vi') return product;
  const tr = PRODUCT_EN[product.id];
  if (!tr) return product;
  return {
    ...product,
    name: tr.name,
    promoText: tr.promoText ?? product.promoText,
    colors: product.colors.map((c, idx) => ({
      ...c,
      name: tr.colorNames[idx] || c.name,
    })),
    description: tr.description,
    careInstructions: tr.careInstructions,
  };
}
