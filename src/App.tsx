import { useMemo, useState } from 'react';
import {
  Bell, ChevronDown, CircleHelp, FilePlus2, Hash, ImagePlus, LockKeyhole,
  MessageCircle, Mic, MoreHorizontal, Paperclip, Phone, Plus, Search,
  Send, Settings2, ShieldCheck, Smile, Users, Video, Wifi, WifiOff
} from 'lucide-react';
import { demoChats } from './data/demo';

export default function App() {
  const [activeId, setActiveId] = useState(demoChats[0].id);
  const [query, setQuery] = useState('');
  const [section, setSection] = useState<'all' | 'groups' | 'direct'>('all');
  const activeChat = demoChats.find((chat) => chat.id === activeId) ?? demoChats[0];
  const visibleChats = useMemo(() => demoChats.filter((chat) => {
    const matchesQuery = chat.name.toLowerCase().includes(query.toLowerCase());
    const matchesSection = section === 'all' || (section === 'groups' ? chat.kind === 'group' : chat.kind === 'direct');
    return matchesQuery && matchesSection;
  }), [query, section]);

  return (
    <main className="app-shell">
      <aside className="rail">
        <div className="brand-mark">c<span>.</span></div>
        <button className="rail-button active" aria-label="Сообщения"><MessageCircle /></button>
        <button className="rail-button" aria-label="Сообщества"><Users /></button>
        <button className="rail-button" aria-label="Уведомления"><Bell /></button>
        <div className="rail-spacer" />
        <button className="rail-button" aria-label="Настройки"><Settings2 /></button>
        <div className="profile-mini">Y</div>
      </aside>

      <section className="chat-sidebar">
        <header className="sidebar-header">
          <div>
            <div className="eyebrow">ТВОЁ ПРОСТРАНСТВО</div>
            <h1>Сообщения <ChevronDown size={17} /></h1>
          </div>
          <button className="icon-button create-button" aria-label="Создать чат"><Plus /></button>
        </header>

        <label className="search-box">
          <Search size={17} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Поиск чатов" />
          <kbd>⌘ K</kbd>
        </label>

        <div className="filter-tabs" role="tablist" aria-label="Фильтр чатов">
          <button className={section === 'all' ? 'selected' : ''} onClick={() => setSection('all')}>Все</button>
          <button className={section === 'groups' ? 'selected' : ''} onClick={() => setSection('groups')}>Группы</button>
          <button className={section === 'direct' ? 'selected' : ''} onClick={() => setSection('direct')}>Личные</button>
        </div>

        <div className="chat-list">
          <div className="list-label">НЕДАВНИЕ</div>
          {visibleChats.map((chat) => (
            <button key={chat.id} className={`chat-item ${activeId === chat.id ? 'chosen' : ''}`} onClick={() => setActiveId(chat.id)}>
              <div className={`avatar ${chat.color}`}>{chat.initials}{chat.online && <i />}</div>
              <div className="chat-item-copy">
                <div className="chat-item-top"><strong>{chat.name}</strong><time>{chat.time}</time></div>
                <div className="chat-preview">{chat.preview}</div>
              </div>
              {chat.unread && <span className="unread-count">{chat.unread}</span>}
            </button>
          ))}
          {visibleChats.length === 0 && <div className="empty-search">Ничего не найдено</div>}
        </div>

        <div className="sidebar-bottom">
          <div className="encryption-note"><ShieldCheck size={16} /><span>Личные переписки будут защищены E2EE</span></div>
          <div className="server-status"><span className="status-dot" /> Демо-режим · сервер не подключён</div>
        </div>
      </section>

      <section className="conversation">
        <header className="conversation-header">
          <div className={`avatar header-avatar ${activeChat.color}`}>{activeChat.initials}</div>
          <div className="conversation-title">
            <strong>{activeChat.name}</strong>
            <span>{activeChat.kind === 'group' ? 'Групповой чат · демонстрация' : activeChat.online ? 'В сети · демонстрация' : 'Личный чат · демонстрация'}</span>
          </div>
          <div className="header-actions">
            <button className="icon-button" aria-label="Голосовой звонок" title="Звонки подключим на следующем этапе"><Phone /></button>
            <button className="icon-button" aria-label="Видеозвонок" title="Звонки подключим на следующем этапе"><Video /></button>
            <button className="icon-button" aria-label="Информация о чате"><MoreHorizontal /></button>
          </div>
        </header>

        <div className="encryption-banner"><LockKeyhole size={14} /> Сквозное шифрование будет включено после подключения Matrix Crypto</div>

        <div className="messages-area">
          <div className="day-divider"><span>СЕГОДНЯ</span></div>
          {activeChat.messages.map((message) => (
            <div key={message.id} className={`message-row ${message.mine ? 'mine' : ''}`}>
              {!message.mine && <div className={`avatar message-avatar ${activeChat.color}`}>{message.author.slice(0, 1)}</div>}
              <div className="message-content">
                {!message.mine && <span className="message-author">{message.author}</span>}
                <div className="message-bubble">{message.text}</div>
                <time className="message-time">{message.time}</time>
              </div>
            </div>
          ))}
        </div>

        <div className="composer-wrap">
          <div className="composer-disabled-note"><WifiOff size={14} /> Отправка сообщений станет доступна после подключения сервера</div>
          <div className="composer">
            <button className="composer-icon" aria-label="Прикрепить файл" disabled><Paperclip /></button>
            <button className="composer-icon" aria-label="Добавить изображение" disabled><ImagePlus /></button>
            <input disabled placeholder="Написать сообщение…" />
            <button className="composer-icon" aria-label="Записать голосовое" disabled><Mic /></button>
            <button className="composer-icon" aria-label="Эмодзи" disabled><Smile /></button>
            <button className="send-button" aria-label="Отправить" disabled><Send size={17} /></button>
          </div>
          <div className="composer-hint"><span><Paperclip size={12} /> Файлы</span><span><Mic size={12} /> Голосовые</span><span><LockKeyhole size={12} /> Защищённое соединение</span></div>
        </div>
      </section>

      <aside className="details-panel">
        <div className="details-top"><span>ПРОСТРАНСТВО</span><button className="icon-button" aria-label="Помощь"><CircleHelp size={18} /></button></div>
        <div className={`details-avatar avatar ${activeChat.color}`}>{activeChat.initials}</div>
        <h2>{activeChat.name}</h2>
        <p className="details-subtitle">{activeChat.kind === 'group' ? 'Место для общения и совместных идей' : 'Личная переписка'}</p>
        <div className="detail-stats">
          <div><strong>{activeChat.kind === 'group' ? '24' : '2'}</strong><span>участника</span></div>
          <div><strong>12</strong><span>медиа</span></div>
        </div>
        <div className="detail-section">
          <div className="detail-section-title">БЫСТРЫЕ ДЕЙСТВИЯ</div>
          <button className="detail-action"><Users size={17} /> Участники <span>24</span></button>
          <button className="detail-action"><FilePlus2 size={17} /> Общие файлы <span>0</span></button>
          <button className="detail-action"><Hash size={17} /> Закреплённое <span>0</span></button>
        </div>
        <div className="privacy-card"><div><ShieldCheck size={18} /><strong>Приватность в приоритете</strong></div><p>Архитектура проекта предусматривает шифрование сообщений на устройствах участников.</p></div>
        <div className="prototype-label"><Wifi size={13} /> UI PROTOTYPE 0.1</div>
      </aside>
    </main>
  );
}
