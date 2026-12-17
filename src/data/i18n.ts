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
      prevAnnouncement: 'Thông báo trước',
      nextAnnouncement: 'Thông báo tiếp',
      openMenu: 'Mở menu',
      closeMenu: 'Đóng menu',
      mainNavLabel: 'Điều hướng chính',
      mobileNavLabel: 'Menu di động',
      langToggleAria: 'Chuyển đổi ngôn ngữ Tiếng Việt / English',
      langToggleTitle: 'Switch to English',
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
      'Nón - Băng Đô': 'Nón & Băng Đô',
      'Thắt Lưng Y2K': 'Thắt Lưng Da & Y2K',
      'Khăn Choàng': 'Khăn Choàng Len',
      'Đồng Hồ': 'Đồng Hồ',
      'Găng Tay': 'Găng Tay',
      'Combo Streetwear': 'Bộ Đôi Phối Sẵn',
      'Balo & Túi': 'Balo & Túi Xách',
      'Kính Mát': 'Kính Mát',
      'Phụ Kiện Thể Thao': 'Phụ Kiện Vận Động',
      'Tất Thể Thao': 'Tất Thể Thao',
    } as Record<string, string>,
    home: {
      productsCountDefault: '23 Tuyệt tác phụ kiện',
      productsCountSuffix: 'Sản phẩm',
      home: 'Trang chủ',
      accessories: 'Phụ Kiện',
      cols4: '⊞ 4 cột',
      cols2: '⊟ 2 cột',
      filtering: 'Đang lọc:',
      sortBy: 'Sắp xếp',
      filter: 'Bộ lọc',
      soldLabel: 'Đã bán',
      categoriesEyebrow: 'MAISON VELO • DANH MỤC',
      categoriesTitle: ' Tuyển Chọn Theo Dòng Phụ Kiện',
      privilegeBadge: 'ƯU ĐÃI',
      sortOptions: {
        featured: 'Nổi bật nhất',
        'best-selling': 'Bán chạy nhất',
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
      prevSlide: 'Slide trước',
      nextSlide: 'Slide tiếp theo',
      selectSlide: 'Chọn slide',
      clearFilter: 'Xóa bộ lọc',
      colorPrefix: 'Màu',
      paginationLabel: 'Phân trang',
      prevPage: 'Trang trước',
      nextPage: 'Trang sau',
      editorial: {
        eyebrow: 'MAISON VELO  •  PHIM THỜI TRANG 2026',
        watchFilmBtn: 'Xem bản đầy đủ & tải .MP4',
        pauseVideo: 'Tạm dừng chuyển động',
        playVideo: 'Phát chuyển động',
        closeModal: 'Đóng trình phát phim',
        downloadMp4: 'Tải video .MP4 (1080p 60fps)',
        chapters: [
          {
            numeral: 'I',
            tag: 'L’ATELIER',
            title: 'Nghệ Thuật Của Sự Tinh Giản',
            subtitle:
              'Khăn cashmere dệt caro, đồng hồ Chrono Matte Black và dây nịt khóa kim loại trong ánh nắng chiều.',
            cta: 'Khám phá bộ sưu tập',
            filterCategory: null,
          },
          {
            numeral: 'II',
            tag: 'LE MOUVEMENT',
            title: 'Chuyển Động Mềm Mại',
            subtitle:
              'Từng thớ len cashmere bay nhẹ theo nhịp bước, kết hợp găng tay dệt kim tech-knit tối giản.',
            cta: 'Xem Khăn & Găng tay',
            filterCategory: 'Khăn Choàng',
          },
          {
            numeral: 'III',
            tag: 'LA MATIÈRE',
            title: 'Chuẩn Mực Kiến Trúc & Thời Gian',
            subtitle:
              'Vỏ thép đen nhám PVD 40mm đặt cạnh đường cong da thuộc và khóa kim loại phay xước.',
            cta: 'Xem Đồng hồ & Dây nịt',
            filterCategory: 'Đồng Hồ',
          },
          {
            numeral: 'IV',
            tag: 'LA SILHOUETTE',
            title: 'Dạo Bước Giữa Khoảng Không',
            subtitle:
              'Nón lưỡi trai cotton washed và khăn len sọc xanh cobalt tạo điểm nhấn thanh lịch đầy tự do.',
            cta: 'Xem Nón & Phụ kiện',
            filterCategory: 'Nón - Băng Đô',
          },
        ],
        marquee: [
          'L’ART DU DÉTAIL',
          'VELO ÉDITION 2026',
          'CASHMERE & LEN DỆT',
          'CHRONOGRAPH 40MM',
          'DA THUỘC & HỢP KIM PHAY XƯỚC',
        ],
        storyEyebrow: 'CÂU CHUYỆN MÙA MỚI',
        storyTitle: 'Chuyển Động Tĩnh Lặng, Khí Chất Riêng Biệt',
        storyLead:
          'Lấy cảm hứng từ nghệ thuật sắp đặt tối giản kiểu Pháp, mỗi thiết kế phụ kiện VELO tôn vinh chất liệu nguyên bản, ánh sáng tự nhiên và nhịp chuyển động thanh thoát.',
        storyCtaAll: 'Xem toàn bộ danh mục bên dưới ↓',
        curatedLabel: 'TÁC PHẨM TIÊU BIỂU',
        discoverItem: 'Khám phá →',
        cards: [
          {
            chapter: '01 / CHẤT LIỆU MỀM',
            title: 'Khăn Len Cashmere & Nón Washed',
            caption: 'Sự giao thoa giữa độ rủ tự nhiên của sợi dệt và phom dáng cổ điển.',
            image: '/assets/editorial-cashmere.jpg',
            category: 'Khăn Choàng',
            featuredProductIds: ['khan-choang-len-caro-tim', 'non-luoi-trai-washed-star'],
          },
          {
            chapter: '02 / ĐƯỜNG NÉT CƠ KHÍ',
            title: 'Chronograph Matte & Dây Nịt Điêu Khắc',
            caption: 'Bề mặt đen nhám PVD đối lập tinh tế với ánh bạc phay xước.',
            image: '/assets/editorial-horology.jpg',
            category: 'Đồng Hồ',
            featuredProductIds: ['dong-ho-chrono-matte-black', 'day-nit-y2k-khoa-kim-loai'],
          },
        ],
      },
    },
    pdp: {
      reviewsWord: 'đánh giá',
      soldWord: 'Đã bán',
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
      namePlaceholder: 'VD: Tuấn Kiệt • TP.HCM',
      chooseStars: 'Chọn số sao',
      yourComment: 'Cảm nhận về sản phẩm',
      commentPlaceholder: 'Chia sẻ trải nghiệm phối đồ, chất liệu...',
      submitReview: 'GỬI ĐÁNH GIÁ',
      relatedHeading: 'SẢN PHẨM LIÊN QUAN',
      variantLabel: 'Phân loại:',
      defaultVariant: 'Mặc định',
      decreaseQty: 'Giảm số lượng',
      increaseQty: 'Tăng số lượng',
      selectColor: 'Chọn màu',
      imageWord: 'ảnh',
      reviewError: 'Vui lòng nhập tên và nội dung đánh giá!',
      reviewSuccess: 'Cảm ơn bạn đã gửi đánh giá sản phẩm!',
      defaultReviews: [
        {
          id: 'rev-1',
          author: 'Minh Anh • TP.HCM',
          rating: 5,
          date: '14/03/2026',
          variant: 'Đen Bạc • Freesize',
          comment:
            'Form đẹp xỉu, chất liệu dày dặn hơn mong đợi. Mix với quần jeans ống rộng cực kỳ hợp vibe Y2K!',
        },
        {
          id: 'rev-2',
          author: 'Gia Bảo • Hà Nội',
          rating: 5,
          date: '10/03/2026',
          variant: 'Xám Chì • Freesize',
          comment:
            'Giao hàng nhanh, đóng gói hộp VELO chỉn chu. Áp mã GENZ20 giảm thêm 20% quá hời.',
        },
        {
          id: 'rev-3',
          author: 'Khánh Vy • Đà Nẵng',
          rating: 4,
          date: '05/03/2026',
          variant: 'Mặc định',
          comment:
            'Màu bên ngoài giống hệt ảnh, đeo/mặc rất thoải mái. Sẽ ủng hộ thêm phụ kiện đợt sale tới.',
        },
      ],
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
      promoAppliedText: 'GENZ20  (Đã áp dụng -20%)',
      defaultAddress: '123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
      paymentOptions: [
        'COD (Thanh toán khi nhận hàng)',
        'Chuyển khoản VietQR',
        'Ví MoMo / VNPay',
      ],
      emptyCartToast: 'Giỏ hàng của bạn đang trống!',
      missingInfoToast: 'Vui lòng điền đầy đủ thông tin nhận hàng!',
      receiverPrefix: 'Người nhận:',
      addressPrefix: 'Địa chỉ:',
      paymentPrefix: 'Thanh toán:',
      totalPrefix: 'Tổng tiền:',
      decreaseQty: 'Giảm số lượng',
      increaseQty: 'Tăng số lượng',
      removeItemPrefix: 'Xóa',
      checkoutModalAria: 'Thông tin giao hàng và thanh toán',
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
      invalidEmailToast: 'Vui lòng nhập email hợp lệ!',
      subscribedToastPrefix: 'Đã đăng ký nhận ưu đãi VELO qua',
      copyrightAddress: '© 2026 VELO Streetwear Accessories • 123 Nguyễn Huệ, Q.1, TP.HCM',
    },
    chat: {
      launcherTitle: 'AI Tư Vấn Phụ Kiện',
      launcherPill: 'Hỏi đáp nhanh',
      headerTitle: 'Stylist AI Tư Vấn',
      placeholder: 'Nhập tin nhắn...',
      trackOrderBtn: '📦 Tra cứu đơn hàng',
      trackTitle: 'Tra cứu đơn hàng',
      orderCodeLabel: 'Mã đơn hàng:',
      phoneOpt: 'Số điện thoại',
      emailOpt: 'Email',
      submit: 'Gửi',
      openChatAria: 'Mở chat VELO',
      closeChatAria: 'Thu gọn chat',
      sendAria: 'Gửi tin nhắn',
      quickPromoTitle: 'Gợi ý nhanh mã giảm giá',
      quickPromoPrompt: 'Có mã giảm giá nào không?',
      welcomeMsg:
        'Chào bạn! Bạn đang tìm dây nịt, nón, khăn choàng, đồng hồ hay găng tay? Mình sẽ giúp bạn chọn phụ kiện chuẩn gu Gen Z 2026.',
      replyBelt:
        'Gợi ý hot nhất là Dây Nịt Y2K Khóa Kim Loại (320.000 đ, đang Flash Sale -24%). Mix cùng quần jeans ống rộng cực kỳ hợp vibe streetwear!',
      replyCap:
        'Nón Lưỡi Trai Washed Star (250.000 đ) đang được săn nhiều nhất — chất kaki wash bụi bặm, dễ phối mọi outfit hàng ngày.',
      replyScarf:
        'Bạn xem thử Khăn Choàng Len Caro Tím (290.000 đ) hoặc Khăn Bandana & Len Mỏng (180.000 đ) nhé, chất mềm mịn không ngứa.',
      replyWatch:
        'VELO có Đồng Hồ Chrono Matte Black 40mm (1.290.000 đ) và Digital Retro Y2K 38mm (890.000 đ). Bạn thích phong cách thể thao hay retro?',
      replyPromo:
        'Đơn từ 499K được MIỄN PHÍ vận chuyển toàn quốc! Bạn nhớ nhập mã GENZ20 ở giỏ hàng để giảm thêm 20% nhé.',
      replyFallback:
        'Cảm ơn bạn đã nhắn VELO AI! Bạn có thể chọn nhanh danh mục Nón, Thắt Lưng Y2K, Khăn Choàng, Đồng Hồ hoặc bấm "Tra cứu đơn hàng" bên dưới để kiểm tra vận đơn.',
      orderLabel: 'Đơn',
      productsLabel: 'Sản phẩm:',
      orderProcessingSuffix:
        'đang được xử lý tại kho VELO TP.HCM và sẽ bàn giao đơn vị vận chuyển trong ngày hôm nay.',
    },
    toast: {
      addedToCartPrefix: 'Đã thêm "',
      addedToCartSuffix: '" vào giỏ hàng',
      orderPlacedPrefix: 'Đặt hàng thành công (',
      orderPlacedMid: ')! +',
      orderPlacedSuffix: 'điểm thưởng',
      notEnoughPoints: 'Bạn chưa đủ điểm tích lũy để đổi ưu đãi này!',
      redeemSuccessPrefix: 'Đổi thành công ',
      redeemSuccessMid: ' điểm! Mã ',
      redeemSuccessSuffix: ' đã sẵn sàng.',
      promoApplied: 'Áp dụng mã GENZ20 (-20%) thành công!',
      promoInvalid: 'Mã giảm giá không hợp lệ. Thử mã GENZ20 nhé!',
      loginSuccessPrefix: 'Đăng nhập thành công (',
      loginSuccessSuffix: ')',
      loggedOut: 'Đã đăng xuất',
      defaultColor: 'Mặc định',
      confirmedStatus: 'Đã xác nhận • Đang chuẩn bị hàng tại kho TP.HCM',
      confirmedEta: 'Dự kiến giao trong 1–2 ngày làm việc',
    },
    member: {
      breadcrumb: 'Khách hàng thân thiết',
      greetingPrefix: 'Xin chào,',
      title: 'Chương trình Thành viên VELO',
      desc: 'Tích điểm cho mỗi đơn hàng (10.000 đ = 1 điểm) để đổi mã giảm giá và nhận ưu đãi Gen Z Drop sớm nhất.',
      pointsLabel: 'Điểm tích lũy hiện có',
      pointsUnit: 'điểm',
      redeemBtn: 'Đổi 200 điểm (-20%)',
      loginPhoneBtn: 'Đăng nhập SĐT',
      logoutBtn: 'Đăng xuất',
      orderHistoryTitle: 'Lịch sử đơn hàng của bạn',
      noOrders: 'Bạn chưa có đơn hàng nào.',
    },
    info: {
      breadcrumbHome: 'Trang chủ',
      tabs: {
        about: 'Về VELO',
        warranty: 'Bảo hành',
        return: 'Đổi trả 30 ngày',
        faq: 'FAQ',
        guide: 'Hướng dẫn mua',
      },
      pages: {
        about: {
          title: 'Về VELO — Phụ Kiện Streetwear Gen Z',
          subtitle:
            'Thương hiệu phụ kiện thời trang trẻ trung dành cho thế hệ 18–25 tuổi tại Việt Nam.',
          sections: [
            {
              heading: 'Tầm nhìn & Sứ mệnh (Vision & Mission)',
              items: [
                'Tầm nhìn: Trở thành thương hiệu phụ kiện streetwear được yêu thích hàng đầu của giới trẻ Việt Nam với trải nghiệm mua sắm tối giản và cá nhân hóa bằng AI.',
                'Sứ mệnh: Mang đến các mẫu dây nịt Y2K, nón washed, khăn choàng, đồng hồ và găng tay chất lượng cao, dễ phối đồ và giá hợp lý.',
              ],
            },
            {
              heading: 'Hệ thống cửa hàng & Liên hệ',
              items: [
                'Flagship TP.HCM: 123 Nguyễn Huệ, P. Bến Nghé, Quận 1, TP. Hồ Chí Minh',
                'Chi nhánh Hà Nội: 48 Phố Huế, Q. Hai Bà Trưng, Hà Nội',
                'Chi nhánh Đà Nẵng: 210 Lê Duẩn, Q. Hải Châu, Đà Nẵng',
                'Hotline CSKH: 1900 636 888 (08:30 – 22:00 hàng ngày) • Email: cskh@velo.vn',
              ],
            },
          ],
        },
        warranty: {
          title: 'Chính sách bảo hành sản phẩm VELO',
          subtitle:
            'Cam kết chất lượng và đồng hành cùng khách hàng trong suốt quá trình sử dụng.',
          sections: [
            {
              heading: 'Thời gian & Phạm vi bảo hành',
              items: [
                'Đồng hồ Chrono & Digital Retro: Bảo hành máy và pin 12 tháng chính hãng VELO.',
                'Dây nịt Y2K & Canvas: Bảo hành khóa kim loại, đường may và đinh tán trong 6 tháng.',
                'Nón, khăn choàng, găng tay: Hỗ trợ sửa chữa đường chỉ miễn phí trong 90 ngày.',
              ],
            },
          ],
        },
        return: {
          title: 'Chính sách đổi trả 30 ngày miễn phí',
          subtitle: 'Mua sắm online an tâm tuyệt đối với quy trình đổi trả linh hoạt.',
          sections: [
            {
              heading: 'Điều kiện áp dụng',
              items: [
                'Đổi size, đổi màu hoặc đổi mẫu trong vòng 30 ngày kể từ ngày nhận hàng.',
                'Sản phẩm còn nguyên tem mác, chưa qua giặt ủi hoặc sử dụng ngoài trời.',
                'Miễn phí 100% phí vận chuyển 2 chiều nếu sản phẩm bị lỗi từ nhà sản xuất hoặc giao sai mẫu.',
              ],
            },
          ],
        },
        faq: {
          title: 'Câu hỏi thường gặp (FAQ)',
          subtitle: 'Giải đáp nhanh các thắc mắc về đặt hàng, vận chuyển và ưu đãi.',
          sections: [
            {
              heading: 'Đơn hàng & Vận chuyển',
              items: [
                'Bao lâu thì nhận được hàng? Nội thành TP.HCM & Hà Nội nhận trong 1–2 ngày; các tỉnh thành khác từ 2–4 ngày làm việc.',
                'Làm sao để được miễn phí vận chuyển? Mọi đơn hàng từ 499.000 đ đều được Freeship toàn quốc.',
                'Làm sao áp mã giảm giá? Nhập mã GENZ20 tại trang Giỏ hàng để được giảm ngay 20% toàn bộ phụ kiện.',
              ],
            },
          ],
        },
        guide: {
          title: 'Hướng dẫn mua hàng Online tại VELO',
          subtitle: '4 bước đơn giản để sở hữu phụ kiện streetwear chuẩn gu.',
          sections: [
            {
              heading: 'Các bước đặt hàng',
              items: [
                'Bước 1: Chọn sản phẩm yêu thích, chọn màu sắc và kích thước phù hợp.',
                'Bước 2: Bấm "THÊM VÀO GIỎ HÀNG" hoặc "MUA NGAY" để chuyển tới Giỏ hàng.',
                'Bước 3: Nhập mã ưu đãi GENZ20 (nếu có) và bấm "THANH TOÁN NGAY".',
                'Bước 4: Điền địa chỉ nhận hàng, chọn COD / VietQR / MoMo và nhận mã đơn #PK-xxxx để theo dõi trên Stylist AI Chatbot.',
              ],
            },
          ],
        },
      },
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
      prevAnnouncement: 'Previous announcement',
      nextAnnouncement: 'Next announcement',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      mainNavLabel: 'Main navigation',
      mobileNavLabel: 'Mobile menu',
      langToggleAria: 'Switch language Vietnamese / English',
      langToggleTitle: 'Chuyển sang Tiếng Việt',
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
      'Nón - Băng Đô': 'Caps & Headwear',
      'Thắt Lưng Y2K': 'Leather & Y2K Belts',
      'Khăn Choàng': 'Cashmere & Knit Scarves',
      'Đồng Hồ': 'Timepieces',
      'Găng Tay': 'Tactile Gloves',
      'Combo Streetwear': 'Curated Sets',
      'Balo & Túi': 'Bags & Backpacks',
      'Kính Mát': 'Eyewear',
      'Phụ Kiện Thể Thao': 'Active Essentials',
      'Tất Thể Thao': 'Performance Socks',
    } as Record<string, string>,
    home: {
      productsCountDefault: '23 Curated Creations',
      productsCountSuffix: 'Creations',
      home: 'Home',
      accessories: 'Accessories',
      cols4: '⊞ 4 cols',
      cols2: '⊟ 2 cols',
      filtering: 'Filtering:',
      sortBy: 'Sort by',
      filter: 'Filter',
      soldLabel: 'Sold',
      categoriesEyebrow: 'MAISON VELO • CATEGORIES',
      categoriesTitle: 'Explore by Accessory Line',
      privilegeBadge: 'PRIVILEGE',
      sortOptions: {
        featured: 'Featured',
        'best-selling': 'Best Selling',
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
      prevSlide: 'Previous slide',
      nextSlide: 'Next slide',
      selectSlide: 'Select slide',
      clearFilter: 'Clear filter',
      colorPrefix: 'Color',
      paginationLabel: 'Pagination',
      prevPage: 'Previous page',
      nextPage: 'Next page',
      editorial: {
        eyebrow: 'MAISON VELO  •  2026 CAMPAIGN FILM',
        watchFilmBtn: 'Watch Full Film & Download .MP4',
        pauseVideo: 'Pause motion',
        playVideo: 'Play motion',
        closeModal: 'Close film player',
        downloadMp4: 'Download .MP4 Video (1080p 60fps)',
        chapters: [
          {
            numeral: 'I',
            tag: 'L’ATELIER',
            title: 'The Art of Quiet Detail',
            subtitle:
              'Woven plaid cashmere, the Matte Black Chronograph, and sculpted leather bathed in afternoon light.',
            cta: 'Explore the collection',
            filterCategory: null,
          },
          {
            numeral: 'II',
            tag: 'LE MOUVEMENT',
            title: 'Softness in Motion',
            subtitle:
              'Delicate cashmere fringes catching the breeze alongside tactile tech-knit gloves.',
            cta: 'Discover Scarves & Gloves',
            filterCategory: 'Khăn Choàng',
          },
          {
            numeral: 'III',
            tag: 'LA MATIÈRE',
            title: 'Precision & Architecture',
            subtitle:
              'A 40mm matte PVD steel case poised beside smooth leather and satin-brushed hardware.',
            cta: 'Discover Watches & Belts',
            filterCategory: 'Đồng Hồ',
          },
          {
            numeral: 'IV',
            tag: 'LA SILHOUETTE',
            title: 'Effortless Horizon',
            subtitle:
              'Vintage washed cotton caps and cobalt ribbed knits crafted for unhurried movement.',
            cta: 'Discover Caps & Hats',
            filterCategory: 'Nón - Băng Đô',
          },
        ],
        marquee: [
          'L’ART DU DÉTAIL',
          'VELO ÉDITION 2026',
          'WOVEN CASHMERE',
          '40MM CHRONOGRAPH',
          'SCULPTED LEATHER & BRUSHED METAL',
        ],
        storyEyebrow: 'THE SEASONAL NARRATIVE',
        storyTitle: 'Poised in Motion, Distinct in Character',
        storyLead:
          'Inspired by French luxury editorial direction, each VELO piece celebrates tactile raw materials, architectural daylight, and effortless grace.',
        storyCtaAll: 'Browse the full catalog below ↓',
        curatedLabel: 'CURATED OBJECTS',
        discoverItem: 'Discover →',
        cards: [
          {
            chapter: '01 / SOFT TEXTILES',
            title: 'Cashmere Weaves & Washed Cotton',
            caption: 'Where fluid knit drape meets timeless everyday silhouettes.',
            image: '/assets/editorial-cashmere.jpg',
            category: 'Khăn Choàng',
            featuredProductIds: ['khan-choang-len-caro-tim', 'non-luoi-trai-washed-star'],
          },
          {
            chapter: '02 / SCULPTED HARDWARE',
            title: 'Matte Horology & Brushed Leather',
            caption: 'Deep PVD matte black contrasted against satin-brushed metallic buckles.',
            image: '/assets/editorial-horology.jpg',
            category: 'Đồng Hồ',
            featuredProductIds: ['dong-ho-chrono-matte-black', 'day-nit-y2k-khoa-kim-loai'],
          },
        ],
      },
    },
    pdp: {
      reviewsWord: 'reviews',
      soldWord: 'Sold',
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
      namePlaceholder: 'e.g. Alex Nguyen • HCMC',
      chooseStars: 'Rating',
      yourComment: 'Your review',
      commentPlaceholder: 'Share your styling experience, material feel...',
      submitReview: 'SUBMIT REVIEW',
      relatedHeading: 'RELATED PRODUCTS',
      variantLabel: 'Variant:',
      defaultVariant: 'Default',
      decreaseQty: 'Decrease quantity',
      increaseQty: 'Increase quantity',
      selectColor: 'Select color',
      imageWord: 'image',
      reviewError: 'Please enter your name and review comment!',
      reviewSuccess: 'Thank you for submitting your product review!',
      defaultReviews: [
        {
          id: 'rev-1',
          author: 'Minh Anh • HCMC',
          rating: 5,
          date: '14/03/2026',
          variant: 'Black Silver • Freesize',
          comment:
            'Awesome silhouette and thicker material than expected. Pairs effortlessly with baggy jeans for a clean Y2K vibe!',
        },
        {
          id: 'rev-2',
          author: 'Gia Bao • Hanoi',
          rating: 5,
          date: '10/03/2026',
          variant: 'Charcoal • Freesize',
          comment:
            'Fast delivery and neat VELO box packaging. Applied GENZ20 for an extra 20% off — total steal.',
        },
        {
          id: 'rev-3',
          author: 'Khanh Vy • Da Nang',
          rating: 4,
          date: '05/03/2026',
          variant: 'Default',
          comment:
            'Color matches the photos accurately and super comfortable to wear. Will definitely grab more accessories next sale.',
        },
      ],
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
      promoAppliedText: 'GENZ20  (Applied -20%)',
      defaultAddress: '123 Nguyen Hue, Dist. 1, Ho Chi Minh City',
      paymentOptions: [
        'COD (Cash on Delivery)',
        'VietQR Bank Transfer',
        'MoMo / VNPay Wallet',
      ],
      emptyCartToast: 'Your shopping cart is empty!',
      missingInfoToast: 'Please fill in all shipping details!',
      receiverPrefix: 'Recipient:',
      addressPrefix: 'Address:',
      paymentPrefix: 'Payment:',
      totalPrefix: 'Total:',
      decreaseQty: 'Decrease quantity',
      increaseQty: 'Increase quantity',
      removeItemPrefix: 'Remove',
      checkoutModalAria: 'Shipping and payment details',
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
      invalidEmailToast: 'Please enter a valid email address!',
      subscribedToastPrefix: 'Subscribed to VELO drops via',
      copyrightAddress: '© 2026 VELO Streetwear Accessories • 123 Nguyen Hue, Dist. 1, HCMC',
    },
    chat: {
      launcherTitle: 'AI Style Assistant',
      launcherPill: 'Quick Chat',
      headerTitle: 'AI Style Advisor',
      placeholder: 'Send a message...',
      trackOrderBtn: '📦 Track Order',
      trackTitle: 'Track Order',
      orderCodeLabel: 'Order ID:',
      phoneOpt: 'Phone',
      emailOpt: 'Email',
      submit: 'Submit',
      openChatAria: 'Open VELO chat',
      closeChatAria: 'Minimize chat',
      sendAria: 'Send message',
      quickPromoTitle: 'Quick promo code tip',
      quickPromoPrompt: 'Any promo codes available?',
      welcomeMsg:
        'Hi there! Looking for Y2K belts, washed caps, scarves, watches, or gloves? I can help you pick the freshest Gen Z 2026 accessories.',
      replyBelt:
        'Our #1 pick is the Y2K Metal Buckle Belt (320,000 đ, Flash Sale -24%). Looks super clean with baggy jeans!',
      replyCap:
        'The Washed Star Baseball Cap (250,000 đ) is trending right now — vintage washed cotton twill that goes with any daily outfit.',
      replyScarf:
        'Check out the Purple Plaid Knit Scarf (290,000 đ) or Lightweight Knit Bandana (180,000 đ) — ultra-soft and itch-free.',
      replyWatch:
        'VELO offers the Chrono Matte Black 40mm Watch (1,290,000 đ) and Digital Retro Y2K 38mm (890,000 đ). Do you prefer sporty or retro?',
      replyPromo:
        'Orders from 499K get FREE nationwide shipping! Don’t forget code GENZ20 in your cart for an extra 20% off.',
      replyFallback:
        'Thanks for messaging VELO AI! Ask me about Caps, Y2K Belts, Scarves, Watches, or click "Track Order" below to check your shipment.',
      orderLabel: 'Order',
      productsLabel: 'Items:',
      orderProcessingSuffix:
        'is being processed at our HCMC warehouse and will be handed over to the courier today.',
    },
    toast: {
      addedToCartPrefix: 'Added "',
      addedToCartSuffix: '" to your cart',
      orderPlacedPrefix: 'Order placed (',
      orderPlacedMid: ')! +',
      orderPlacedSuffix: 'reward points',
      notEnoughPoints: 'You do not have enough points to redeem this reward!',
      redeemSuccessPrefix: 'Redeemed ',
      redeemSuccessMid: ' points! Code ',
      redeemSuccessSuffix: ' is ready.',
      promoApplied: 'Promo code GENZ20 (-20%) applied!',
      promoInvalid: 'Invalid promo code. Try GENZ20!',
      loginSuccessPrefix: 'Signed in successfully (',
      loginSuccessSuffix: ')',
      loggedOut: 'Signed out',
      defaultColor: 'Default',
      confirmedStatus: 'Confirmed • Preparing at HCMC warehouse',
      confirmedEta: 'Estimated delivery in 1–2 business days',
    },
    member: {
      breadcrumb: 'Loyalty Program',
      greetingPrefix: 'Hello,',
      title: 'VELO Member Program',
      desc: 'Earn points on every order (10,000 đ = 1 point) to redeem discount codes and unlock early Gen Z Drop perks.',
      pointsLabel: 'Available reward points',
      pointsUnit: 'pts',
      redeemBtn: 'Redeem 200 pts (-20%)',
      loginPhoneBtn: 'Sign in with Phone',
      logoutBtn: 'Sign out',
      orderHistoryTitle: 'Your Order History',
      noOrders: 'You have no orders yet.',
    },
    info: {
      breadcrumbHome: 'Home',
      tabs: {
        about: 'About VELO',
        warranty: 'Warranty',
        return: '30-Day Returns',
        faq: 'FAQ',
        guide: 'Shopping Guide',
      },
      pages: {
        about: {
          title: 'About VELO — Gen Z Streetwear Accessories',
          subtitle:
            'A youth-driven streetwear accessories brand crafted for ages 18–25 in Vietnam.',
          sections: [
            {
              heading: 'Vision & Mission',
              items: [
                'Vision: To become Vietnam’s most loved streetwear accessories brand for Gen Z with a minimalist storefront and AI-personalized styling.',
                'Mission: Delivering high-quality Y2K belts, washed caps, knit scarves, watches, and gloves that are easy to style at fair prices.',
              ],
            },
            {
              heading: 'Store Locations & Contact',
              items: [
                'HCMC Flagship: 123 Nguyen Hue, Ben Nghe Ward, District 1, Ho Chi Minh City',
                'Hanoi Branch: 48 Pho Hue, Hai Ba Trung District, Hanoi',
                'Da Nang Branch: 210 Le Duan, Hai Chau District, Da Nang',
                'Customer Care: 1900 636 888 (08:30 – 22:00 daily) • Email: cskh@velo.vn',
              ],
            },
          ],
        },
        warranty: {
          title: 'VELO Product Warranty Policy',
          subtitle:
            'Our quality commitment and support throughout your ownership.',
          sections: [
            {
              heading: 'Warranty Coverage & Duration',
              items: [
                'Chrono & Digital Retro Watches: 12-month official VELO movement and battery warranty.',
                'Y2K & Canvas Belts: 6-month warranty on metal buckles, stitching, and rivets.',
                'Caps, Scarves & Gloves: Free seam and stitching repair within 90 days.',
              ],
            },
          ],
        },
        return: {
          title: '30-Day Free Return Policy',
          subtitle: 'Shop online with total peace of mind and flexible exchanges.',
          sections: [
            {
              heading: 'Eligibility',
              items: [
                'Exchange size, color, or item within 30 days of delivery.',
                'Items must have original tags intact, unwashed, and unused outdoors.',
                '100% free two-way shipping for manufacturing defects or wrong items shipped.',
              ],
            },
          ],
        },
        faq: {
          title: 'Frequently Asked Questions (FAQ)',
          subtitle: 'Quick answers about orders, shipping, and promotions.',
          sections: [
            {
              heading: 'Orders & Shipping',
              items: [
                'How long does delivery take? 1–2 days in HCMC & Hanoi; 2–4 business days for other provinces.',
                'How do I get free shipping? All orders from 499,000 đ qualify for free nationwide shipping.',
                'How do I apply a promo code? Enter GENZ20 on the Cart page for an instant 20% off all accessories.',
              ],
            },
          ],
        },
        guide: {
          title: 'How to Shop Online at VELO',
          subtitle: '4 simple steps to upgrade your streetwear fit.',
          sections: [
            {
              heading: 'Ordering Steps',
              items: [
                'Step 1: Pick your favorite accessory, color, and size.',
                'Step 2: Click "ADD TO CART" or "BUY NOW" to go to your Cart.',
                'Step 3: Enter promo code GENZ20 (if available) and click "CHECKOUT NOW".',
                'Step 4: Fill in your shipping address, select COD / VietQR / MoMo, and receive order ID #PK-xxxx to track in the AI Stylist Chatbot.',
              ],
            },
          ],
        },
      },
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
  'balo-tennis-pickleball-100-bp': {
    name: 'Minimalist Court Backpack 100 BP.Black',
    promoText: 'PRIVILEGE  |  40% Seasonal Offer',
    colorNames: ['Charcoal Black', 'Midnight Navy'],
    description: [
      'Streamlined sporty backpack with structured silhouette and cushioned shoulder straps.',
      'Spacious main compartment tailored for court gear, daily attire, and essentials.',
      'Water-repellent 600D woven polyester built for durability.',
    ],
    careInstructions: [
      'Wipe gently with a damp cloth; do not machine wash.',
      'Air dry naturally in a shaded space.',
    ],
  },
  'balo-19l-s-team-xanh-den': {
    name: '19L Urban Sport Backpack.Midnight',
    colorNames: ['Midnight Blue', 'Ash Grey'],
    description: [
      'Generous 19L structured capacity with organized interior dividers.',
      'Ergonomic padded straps designed for effortless daily movement.',
    ],
    careInstructions: ['Wipe clean with a damp cloth and air dry.'],
  },
  'mu-luoi-trai-sport-tc100': {
    name: 'Featherweight Technical Cap TC 100.Black',
    promoText: 'PRIVILEGE  |  Buy 2 Get 10% Off • Buy 3 Get 15% Off',
    colorNames: ['Charcoal Black', 'Ivory White', 'Deep Navy'],
    description: [
      'Ultra-light breathable technical fabric with UPF sun protection.',
      'Moisture-wicking Dry-Fit lining with discreet rear adjustment.',
    ],
    careInstructions: ['Hand wash in cool water and dry in shade.'],
  },
  'dai-chay-bo-kiprun-basic': {
    name: 'Sleek Active Waist Pouch Kiprun.Black',
    promoText: 'PRIVILEGE  |  30% Seasonal Offer',
    colorNames: ['Charcoal Black'],
    description: [
      'Featherlight 50g contoured waist pouch accommodating smartphones up to 6.5 inches.',
      'Water-resistant zip pocket secures cards, keys, and essentials without bounce.',
    ],
    careInstructions: ['Gentle wash below 30°C and air dry.'],
  },
  'bang-tran-the-thao-tb100': {
    name: 'Plush Cotton Terry Headband TB 100.Black',
    promoText: 'PRIVILEGE  |  Buy 2 Get 10% Off • Buy 3 Get 15% Off',
    colorNames: ['Jet Black', 'Ivory White'],
    description: [
      'Soft combed cotton terry knit offering gentle stretch and moisture absorption.',
    ],
    careInstructions: ['Gentle wash below 40°C.'],
  },
  'tat-chay-bo-run-100-den': {
    name: 'Trio Breathable Quarter Socks Run 100.Black',
    promoText: 'PRIVILEGE  |  Buy 2 Get 10% Off • Buy 3 Get 15% Off',
    colorNames: ['Jet Black', 'Ivory White', 'Stone Grey'],
    description: [
      'Fine-mesh combed cotton quarter socks with cushioned heel and toe zones.',
    ],
    careInstructions: ['Wash below 40°C; air dry naturally.'],
  },
  'kinh-mat-the-thao-mh100': {
    name: 'Sculpted UV400 Sunglasses MH100.Black',
    promoText: 'PRIVILEGE  |  23% Seasonal Offer',
    colorNames: ['Matte Charcoal', 'Midnight Slate'],
    description: [
      'Category-3 polarized-tint lenses offering 100% UV protection in a 26g frame.',
    ],
    careInstructions: ['Clean lenses with the included microfiber pouch.'],
  },
  'gang-tay-lot-ni-mt100': {
    name: 'Brushed Fleece Thermal Gloves MT100.Black',
    promoText: 'PRIVILEGE  |  Buy 2 Get 10% Off • Buy 3 Get 15% Off',
    colorNames: ['Charcoal Black', 'Slate Grey'],
    description: [
      'Ultra-soft brushed fleece gloves offering lightweight warmth and tailored fit.',
    ],
    careInstructions: ['Gentle wash below 30°C; do not tumble dry.'],
  },
  'day-nhay-cao-su-500': {
    name: 'Ergonomic Precision Jump Rope 3m.Midnight',
    promoText: 'PRIVILEGE  |  30% Seasonal Offer',
    colorNames: ['Deep Navy', 'Crimson'],
    description: [
      'Non-slip tactile rubber handles paired with a smooth 3m adjustable cord.',
    ],
    careInstructions: ['Wipe handles clean after training.'],
  },
  'tui-the-thao-chong-nuoc': {
    name: 'Water-Resistant Dry Pouch 3L.Coral',
    colorNames: ['Soft Coral', 'Mint Sage', 'Jet Black'],
    description: [
      'Compact 3L roll-top water-resistant pouch for travel and active essentials.',
    ],
    careInstructions: ['Rinse with fresh water and air dry.'],
  },
  'khan-tam-microfiber-sport': {
    name: 'Compact Microfiber Travel Towel L.Cobalt',
    colorNames: ['Cobalt Blue', 'Blush Rose', 'Emerald'],
    description: [
      'Ultra-absorbent compact microfiber towel (80x130cm) that dries rapidly.',
    ],
    careInstructions: ['Wash below 30°C without fabric softener.'],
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
