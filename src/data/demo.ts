export type DemoMessage = {
  id: string;
  author: string;
  text: string;
  time: string;
  mine?: boolean;
};

export type DemoChat = {
  id: string;
  name: string;
  kind: 'group' | 'direct';
  initials: string;
  color: string;
  preview: string;
  time: string;
  unread?: number;
  online?: boolean;
  messages: DemoMessage[];
};

export const demoChats: DemoChat[] = [
  {
    id: 'community', name: 'Наше сообщество', kind: 'group', initials: 'НС', color: 'violet',
    preview: 'Завтра встречаемся в 18:00', time: '18:42', unread: 3,
    messages: [
      { id: 'm1', author: 'Алекс', text: 'Всем привет! Создал общий чат для нашего сообщества.', time: '18:31' },
      { id: 'm2', author: 'Мария', text: 'Отлично! Здесь будет удобно обсуждать планы и делиться новостями.', time: '18:35' },
      { id: 'm3', author: 'Вы', text: 'Завтра встречаемся в 18:00', time: '18:42', mine: true }
    ]
  },
  {
    id: 'alex', name: 'Александр', kind: 'direct', initials: 'А', color: 'blue',
    preview: 'Отправлю материалы вечером', time: '17:56', online: true,
    messages: [
      { id: 'a1', author: 'Александр', text: 'Привет! Как продвигается проект?', time: '17:50' },
      { id: 'a2', author: 'Вы', text: 'Подготовил основу интерфейса. Скоро покажу!', time: '17:53', mine: true },
      { id: 'a3', author: 'Александр', text: 'Отправлю материалы вечером', time: '17:56' }
    ]
  },
  {
    id: 'design', name: 'Дизайн и идеи', kind: 'group', initials: 'DI', color: 'pink',
    preview: 'Нравится новый вариант оформления', time: '16:20',
    messages: [
      { id: 'd1', author: 'Ирина', text: 'Нравится новый вариант оформления', time: '16:20' }
    ]
  },
  {
    id: 'team', name: 'Команда', kind: 'group', initials: 'К', color: 'green',
    preview: 'Созвонимся на этой неделе?', time: 'Вчера',
    messages: [
      { id: 't1', author: 'Денис', text: 'Созвонимся на этой неделе?', time: 'Вчера' }
    ]
  }
];
