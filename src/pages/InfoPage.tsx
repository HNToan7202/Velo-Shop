import React from 'react';
import { Link, useParams } from 'react-router-dom';

interface InfoSection {
  title: string;
  subtitle: string;
  blocks: { heading: string; points: string[] }[];
}

const INFO_CONTENT: Record<string, InfoSection> = {
  about: {
    title: 'Về VELO — Phụ Kiện Streetwear Gen Z',
    subtitle:
      'Thương hiệu phụ kiện thời trang trẻ trung dành cho thế hệ 18–25 tuổi tại Việt Nam.',
    blocks: [
      {
        heading: 'Tầm nhìn & Sứ mệnh (Vision & Mission)',
        points: [
          'Tầm nhìn: Trở thành thương hiệu phụ kiện streetwear được yêu thích hàng đầu của giới trẻ Việt Nam với trải nghiệm mua sắm trực tuyến thông minh.',
          'Sứ mệnh: Mang đến các mẫu dây nịt Y2K, nón washed, khăn choàng, đồng hồ và găng tay chất lượng cao, dễ phối đồ với mức giá hợp lý.',
        ],
      },
      {
        heading: 'Hệ thống cửa hàng & Liên hệ',
        points: [
          'Flagship TP.HCM: 123 Nguyễn Huệ, P. Bến Nghé, Quận 1, TP. Hồ Chí Minh',
          'Chi nhánh Hà Nội: 48 Phố Huế, Q. Hai Bà Trưng, Hà Nội',
          'Chi nhánh Đà Nẵng: 210 Lê Duẩn, Q. Hải Châu, Đà Nẵng',
          'Hotline CSKH: 1900 636 888 (08:30 – 22:00 hàng ngày) • Email: cskh@velo.vn',
        ],
      },
    ],
  },
  'bao-hanh': {
    title: 'Chính sách bảo hành sản phẩm VELO',
    subtitle: 'Cam kết chất lượng và đồng hành cùng khách hàng trong suốt quá trình sử dụng.',
    blocks: [
      {
        heading: 'Thời gian & Phạm vi bảo hành',
        points: [
          'Đồng hồ Chrono & Digital Retro: Bảo hành máy và pin 12 tháng chính hãng VELO.',
          'Dây nịt Y2K & Canvas: Bảo hành khóa kim loại, đường may và đinh tán trong 6 tháng.',
          'Nón, khăn choàng, găng tay: Hỗ trợ sửa chữa đường chỉ miễn phí trong 90 ngày.',
        ],
      },
    ],
  },
  'doi-tra': {
    title: 'Chính sách đổi trả 30 ngày miễn phí',
    subtitle: 'Mua sắm online an tâm tuyệt đối với quy trình đổi trả linh hoạt.',
    blocks: [
      {
        heading: 'Điều kiện áp dụng',
        points: [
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
    blocks: [
      {
        heading: 'Đơn hàng & Vận chuyển',
        points: [
          'Bao lâu thì nhận được hàng? Nội thành TP.HCM & Hà Nội nhận trong 1–2 ngày; các tỉnh thành khác từ 2–4 ngày làm việc.',
          'Làm sao để được miễn phí vận chuyển? Mọi đơn hàng từ 499.000 đ đều được Freeship toàn quốc.',
          'Làm sao áp mã giảm giá? Nhập mã GENZ20 tại trang Giỏ hàng để được giảm ngay 20% toàn bộ phụ kiện.',
        ],
      },
    ],
  },
  'huong-dan-mua': {
    title: 'Hướng dẫn mua hàng Online tại VELO',
    subtitle: '4 bước đơn giản để sở hữu phụ kiện streetwear chuẩn gu.',
    blocks: [
      {
        heading: 'Các bước đặt hàng',
        points: [
          'Bước 1: Chọn sản phẩm yêu thích, chọn màu sắc và kích thước phù hợp.',
          'Bước 2: Bấm "THÊM VÀO GIỎ HÀNG" hoặc "MUA NGAY" để chuyển tới Giỏ hàng.',
          'Bước 3: Nhập mã ưu đãi GENZ20 (nếu có) và bấm "THANH TOÁN NGAY".',
          'Bước 4: Điền địa chỉ nhận hàng, chọn COD / VietQR / MoMo và nhận mã đơn #PK-xxxx để theo dõi trên Stylist AI Chatbot.',
        ],
      },
    ],
  },
};

export const InfoPage: React.FC<{ defaultSlug?: string }> = ({ defaultSlug }) => {
  const { slug } = useParams<{ slug: string }>();
  const key = defaultSlug || slug || 'about';
  const content = INFO_CONTENT[key] || INFO_CONTENT.about;

  return (
    <main>
      <div className="breadcrumb-bar">
        <div className="breadcrumb-left">
          <span className="breadcrumb-trail">
            <Link to="/">Trang chủ</Link> &nbsp;&gt;&nbsp; {content.title}
          </span>
        </div>
      </div>

      <section className="info-page-body">
        <div className="info-hero-card">
          <h1 className="info-title">{content.title}</h1>
          <p className="info-subtitle">{content.subtitle}</p>
        </div>

        <div className="info-blocks">
          {content.blocks.map((block) => (
            <article key={block.heading} className="info-block-card">
              <h2>{block.heading}</h2>
              <ul>
                {block.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="info-quick-links">
          <Link to="/about" className="outline-btn">
            Về VELO
          </Link>
          <Link to="/policy/bao-hanh" className="outline-btn">
            Bảo hành
          </Link>
          <Link to="/policy/doi-tra" className="outline-btn">
            Đổi trả 30 ngày
          </Link>
          <Link to="/policy/faq" className="outline-btn">
            FAQ
          </Link>
          <Link to="/policy/huong-dan-mua" className="outline-btn">
            Hướng dẫn mua
          </Link>
          <Link to="/" className="btn-primary-black" style={{ flex: 'none', padding: '10px 20px' }}>
            QUAY LẠI CỬA HÀNG →
          </Link>
        </div>
      </section>
    </main>
  );
};
