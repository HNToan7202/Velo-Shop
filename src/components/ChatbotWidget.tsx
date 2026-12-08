import React, { useState } from 'react';
import { MOCK_ORDERS, formatVND } from '../data/products';
import { TRANSLATIONS } from '../data/i18n';
import { useStore } from '../context/StoreContext';
import { ChatMessage } from '../types/store';

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'ai',
    text: 'Chào bạn! Bạn đang tìm dây nịt, nón, khăn choàng, đồng hồ hay găng tay? Mình sẽ giúp bạn chọn phụ kiện & phối đồ cực chất nhé!',
    time: '21:47:00',
  },
];

function buildStylistReply(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('dây nịt') || lower.includes('thắt lưng') || lower.includes('y2k')) {
    return 'Gợi ý hot nhất là Dây Nịt Y2K Khóa Kim Loại (320.000 đ, đang Flash Sale -24%). Mix cùng quần jeans ống rộng hoặc cargo pants cực kỳ nổi bật!';
  }
  if (lower.includes('nón') || lower.includes('mũ')) {
    return 'Nón Lưỡi Trai Washed Star (250.000 đ) đang được săn nhiều nhất — chất kaki wash bụi bặm, dễ phối mọi outfit streetwear.';
  }
  if (lower.includes('khăn') || lower.includes('len')) {
    return 'Bạn xem thử Khăn Choàng Len Caro Tím (290.000 đ) hoặc Khăn Bandana & Len Mỏng (180.000 đ) nhé, chất mềm mịn và rất ăn ảnh!';
  }
  if (lower.includes('đồng hồ')) {
    return 'VELO có Đồng Hồ Chrono Matte Black 40mm (1.290.000 đ) và Digital Retro Y2K 38mm (890.000 đ). Bạn thích kiểu thể thao hay retro?';
  }
  if (lower.includes('mã') || lower.includes('giảm giá') || lower.includes('ship')) {
    return 'Đơn từ 499K được MIỄN PHÍ vận chuyển toàn quốc! Bạn nhớ nhập mã GENZ20 ở giỏ hàng để giảm thêm 20% nhé.';
  }
  return 'Cảm ơn bạn đã nhắn VELO AI! Bạn có thể chọn nhanh danh mục Nón, Thắt Lưng Y2K, Khăn Choàng, Đồng Hồ hoặc bấm "📦 Tra cứu đơn hàng" bên dưới để kiểm tra vận đơn.';
}

export const ChatbotWidget: React.FC = () => {
  const { lang, isChatOpen, setIsChatOpen, orders } = useStore();
  const t = TRANSLATIONS[lang];
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [showTrackOrder, setShowTrackOrder] = useState(false);
  const [orderCode, setOrderCode] = useState('');
  const [contactType, setContactType] = useState<'phone' | 'email'>('phone');
  const [contactValue, setContactValue] = useState('0903 456 789');
  const [trackResult, setTrackResult] = useState<string | null>(null);

  const handleSend = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;
    const now = new Date().toLocaleTimeString('vi-VN', { hour12: false });
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      time: now,
    };
    const aiMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      sender: 'ai',
      text: buildStylistReply(trimmed),
      time: now,
    };
    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setInputText('');
  };

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = orderCode.trim().toUpperCase();
    const key = normalized.startsWith('#') ? normalized : `#${normalized}`;
    const liveOrder = orders.find((o) => o.orderId.toUpperCase() === key);
    if (liveOrder) {
      const itemsText = liveOrder.items
        .map((i) => `${i.name} x${i.quantity}`)
        .join(', ');
      setTrackResult(
        `Đơn ${liveOrder.orderId}: ${liveOrder.status}. ${liveOrder.eta}. Sản phẩm: ${itemsText} (${formatVND(liveOrder.total)}).`,
      );
      return;
    }
    const found = MOCK_ORDERS[key];
    if (found) {
      setTrackResult(
        `Đơn ${found.orderId}: ${found.status}. ${found.eta}. Sản phẩm: ${found.items} (${found.total}).`,
      );
    } else {
      setTrackResult(
        `Đơn ${orderCode.trim() || '#PK-6545'} đang được xử lý tại kho VELO TP.HCM và sẽ bàn giao đơn vị vận chuyển trong hôm nay.`,
      );
    }
  };

  return (
    <div className="chatbot-container" data-name="CustomerCareChatbot">
      {!isChatOpen ? (
        <>
          <div
            className="chatbot-launcher-card"
            onClick={() => setIsChatOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setIsChatOpen(true);
            }}
          >
            <p className="chatbot-launcher-title">{t.chat.launcherTitle}</p>
            <span className="chatbot-launcher-pill">{t.chat.launcherPill}</span>
          </div>
          <div className="chatbot-fab-wrap">
            <button
              type="button"
              className="chatbot-fab"
              onClick={() => setIsChatOpen(true)}
              aria-label="Mở chat VELO"
            >
              VELO
            </button>
            <span className="chatbot-badge">1</span>
          </div>
        </>
      ) : (
        <div className="chatbot-window" role="dialog" aria-label="Stylist AI Tư Vấn">
          <div className="chatbot-header">
            <div className="chatbot-header-left">
              <div className="chatbot-avatar">VELO</div>
              <h3 className="chatbot-header-title">{t.chat.headerTitle}</h3>
            </div>
            <button
              type="button"
              className="chatbot-collapse-btn"
              aria-label="Thu gọn chat"
              onClick={() => {
                setShowTrackOrder(false);
                setIsChatOpen(false);
              }}
            >
              ⌄
            </button>
          </div>

          <div className="chatbot-body">
            <div className="chatbot-messages">
              {messages.map((m) =>
                m.sender === 'ai' ? (
                  <div key={m.id}>
                    <p className="chat-msg-meta">VELO AI &nbsp; {m.time}</p>
                    <div className="chat-bubble-ai">{m.text}</div>
                  </div>
                ) : (
                  <div key={m.id} className="chat-bubble-user">
                    {m.text}
                  </div>
                ),
              )}
            </div>

            <div className="chatbot-composer">
              <div className="chatbot-input-row">
                <input
                  type="text"
                  className="chatbot-input"
                  placeholder="Send a message"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSend();
                  }}
                />
                <button
                  type="button"
                  className="chatbot-send-btn"
                  aria-label="Gửi tin nhắn"
                  onClick={handleSend}
                >
                  ➤
                </button>
              </div>
              <div className="chatbot-footer-actions">
                <button
                  type="button"
                  className="chatbot-footer-btn"
                  style={{ fontSize: '18px' }}
                  title="Gợi ý nhanh mã giảm giá"
                  onClick={() => setInputText('Có mã giảm giá nào không?')}
                >
                  ☺
                </button>
                <button
                  type="button"
                  className="chatbot-footer-btn"
                  onClick={() => {
                    setTrackResult(null);
                    setShowTrackOrder(true);
                  }}
                >
                  {t.chat.trackOrderBtn}
                </button>
              </div>
            </div>
          </div>

          {showTrackOrder && (
            <>
              <div
                className="track-overlay"
                onClick={() => setShowTrackOrder(false)}
              />
              <form className="track-sheet" onSubmit={handleTrackSubmit}>
                <div className="track-sheet-head">
                  <h4>Tra cứu đơn hàng</h4>
                  <button
                    type="button"
                    className="track-close-btn"
                    onClick={() => setShowTrackOrder(false)}
                  >
                    ✕
                  </button>
                </div>

                <div className="track-field">
                  <label className="track-label" htmlFor="track-order-id">
                    Mã đơn hàng:
                  </label>
                  <input
                    id="track-order-id"
                    type="text"
                    className="track-input"
                    placeholder="VD: #PK-6545"
                    value={orderCode}
                    onChange={(e) => setOrderCode(e.target.value)}
                  />
                </div>

                <div className="track-field">
                  <div className="track-radio-row">
                    <label>
                      <input
                        type="radio"
                        name="trackContactType"
                        checked={contactType === 'phone'}
                        onChange={() => {
                          setContactType('phone');
                          setContactValue('0903 456 789');
                        }}
                      />
                      Số điện thoại
                    </label>
                    <label>
                      <input
                        type="radio"
                        name="trackContactType"
                        checked={contactType === 'email'}
                        onChange={() => {
                          setContactType('email');
                          setContactValue('');
                        }}
                      />
                      Email
                    </label>
                  </div>
                  <input
                    type="text"
                    className="track-input"
                    placeholder={
                      contactType === 'phone'
                        ? '0903 456 789'
                        : 'email@example.com'
                    }
                    value={contactValue}
                    onChange={(e) => setContactValue(e.target.value)}
                  />
                </div>

                {trackResult && (
                  <div className="track-result-box">{trackResult}</div>
                )}

                <button type="submit" className="track-submit-btn">
                  Gửi
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </div>
  );
};
