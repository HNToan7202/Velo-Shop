import React, { useState } from 'react';
import { MOCK_ORDERS, formatVND } from '../data/products';
import { TRANSLATIONS, Lang } from '../data/i18n';
import { useStore } from '../context/StoreContext';
import { ChatMessage } from '../types/store';

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'ai',
    text: '',
    time: '21:47:00',
  },
];

function buildStylistReply(input: string, lang: Lang): string {
  const lower = input.toLowerCase();
  const c = TRANSLATIONS[lang].chat;
  if (
    lower.includes('dây nịt') ||
    lower.includes('thắt lưng') ||
    lower.includes('y2k') ||
    lower.includes('belt')
  ) {
    return c.replyBelt;
  }
  if (lower.includes('nón') || lower.includes('mũ') || lower.includes('cap') || lower.includes('hat')) {
    return c.replyCap;
  }
  if (lower.includes('khăn') || lower.includes('len') || lower.includes('scarf') || lower.includes('bandana')) {
    return c.replyScarf;
  }
  if (lower.includes('đồng hồ') || lower.includes('watch') || lower.includes('chrono')) {
    return c.replyWatch;
  }
  if (
    lower.includes('mã') ||
    lower.includes('giảm giá') ||
    lower.includes('ship') ||
    lower.includes('promo') ||
    lower.includes('code') ||
    lower.includes('discount')
  ) {
    return c.replyPromo;
  }
  return c.replyFallback;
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
      text: buildStylistReply(trimmed, lang),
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
        `${t.chat.orderLabel} ${liveOrder.orderId}: ${liveOrder.status}. ${liveOrder.eta}. ${t.chat.productsLabel} ${itemsText} (${formatVND(liveOrder.total)}).`,
      );
      return;
    }
    const found = MOCK_ORDERS[key];
    if (found) {
      setTrackResult(
        `${t.chat.orderLabel} ${found.orderId}: ${found.status}. ${found.eta}. ${t.chat.productsLabel} ${found.items} (${found.total}).`,
      );
    } else {
      setTrackResult(
        `${t.chat.orderLabel} ${orderCode.trim() || '#PK-6545'} ${t.chat.orderProcessingSuffix}`,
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
              aria-label={t.chat.openChatAria}
            >
              VELO
            </button>
            <span className="chatbot-badge">1</span>
          </div>
        </>
      ) : (
        <div className="chatbot-window" role="dialog" aria-label={t.chat.headerTitle}>
          <div className="chatbot-header">
            <div className="chatbot-header-left">
              <div className="chatbot-avatar">VELO</div>
              <h3 className="chatbot-header-title">{t.chat.headerTitle}</h3>
            </div>
            <button
              type="button"
              className="chatbot-collapse-btn"
              aria-label={t.chat.closeChatAria}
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
                    <div className="chat-bubble-ai">
                      {m.id === 'msg-1' ? t.chat.welcomeMsg : m.text}
                    </div>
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
                  placeholder={t.chat.placeholder}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSend();
                  }}
                />
                <button
                  type="button"
                  className="chatbot-send-btn"
                  aria-label={t.chat.sendAria}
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
                  title={t.chat.quickPromoTitle}
                  onClick={() => setInputText(t.chat.quickPromoPrompt)}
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
                  <h4>{t.chat.trackTitle}</h4>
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
                    {t.chat.orderCodeLabel}
                  </label>
                  <input
                    id="track-order-id"
                    type="text"
                    className="track-input"
                    placeholder="e.g. #PK-6545"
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
                      {t.chat.phoneOpt}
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
                      {t.chat.emailOpt}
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
                  {t.chat.submit}
                </button>
              </form>
            </>
          )}
        </div>
      )}
    </div>
  );
};
