import { Injectable, signal } from '@angular/core';

export interface ChatMessage {
  id: number;
  username: string;
  message: string;
  color: string;
  avatar: string;
}

export interface GiftEvent {
  id: number;
  username: string;
  giftName: string;
  giftEmoji: string;
  count: number;
}

export interface Heart {
  id: number;
  x: number;
  color: string;
  size: number;
}

export type Theme = 'tiktok' | 'neon' | 'pastel' | 'cyberpunk';
export type FontSize = 'small' | 'medium' | 'large';
export type ChatPosition = 'left' | 'right';

export interface LiveSettings {
  streamerName: string;
  welcomeMessage: string;
  theme: Theme;
  showChat: boolean;
  showGifts: boolean;
  showStats: boolean;
  showHearts: boolean;
  showLiveBadge: boolean;
  chatPosition: ChatPosition;
  fontSize: FontSize;
}

@Injectable({ providedIn: 'root' })
export class LiveService {
  readonly settings = signal<LiveSettings>({
    streamerName: 'TikToker',
    welcomeMessage: '🎉 ยินดีต้อนรับสู่ Live!',
    theme: 'tiktok',
    showChat: true,
    showGifts: true,
    showStats: true,
    showHearts: true,
    showLiveBadge: true,
    chatPosition: 'left',
    fontSize: 'medium',
  });

  readonly chatMessages = signal<ChatMessage[]>([]);
  readonly giftEvents = signal<GiftEvent[]>([]);
  readonly hearts = signal<Heart[]>([]);
  readonly viewerCount = signal(0);
  readonly likeCount = signal(0);
  readonly isLive = signal(false);

  private msgId = 0;
  private giftId = 0;
  private heartId = 0;
  private chatTimer?: ReturnType<typeof setInterval>;
  private giftTimer?: ReturnType<typeof setInterval>;
  private statsTimer?: ReturnType<typeof setInterval>;
  private heartTimer?: ReturnType<typeof setInterval>;

  updateSettings(patch: Partial<LiveSettings>): void {
    this.settings.update(s => ({ ...s, ...patch }));
  }

  startDemo(): void {
    if (this.isLive()) return;
    this.isLive.set(true);
    this.viewerCount.set(Math.floor(Math.random() * 500) + 200);
    this.likeCount.set(Math.floor(Math.random() * 5000) + 1000);
    this.chatTimer = setInterval(() => this.addRandomChat(), 2000);
    this.giftTimer = setInterval(() => {
      if (Math.random() > 0.5) this.addRandomGift();
    }, 3500);
    this.statsTimer = setInterval(() => {
      this.viewerCount.update(v => Math.max(1, v + Math.floor(Math.random() * 15) - 5));
      this.likeCount.update(v => v + Math.floor(Math.random() * 100));
    }, 2500);
    this.heartTimer = setInterval(() => {
      if (Math.random() > 0.4) this.addHeart();
    }, 900);
  }

  stopDemo(): void {
    this.isLive.set(false);
    clearInterval(this.chatTimer);
    clearInterval(this.giftTimer);
    clearInterval(this.statsTimer);
    clearInterval(this.heartTimer);
  }

  addChat(username: string, message: string): void {
    const colors = ['#FE2C55', '#25F4EE', '#FF9500', '#00FF87', '#FF6B9D', '#C9B8FF', '#FFD700'];
    const avatars = ['😀', '🦊', '🐱', '🦁', '🐼', '🦄', '🐸', '🦋', '🐯', '🐺', '🐻'];
    const msg: ChatMessage = {
      id: ++this.msgId,
      username,
      message,
      color: colors[Math.floor(Math.random() * colors.length)],
      avatar: avatars[Math.floor(Math.random() * avatars.length)],
    };
    this.chatMessages.update(msgs => {
      const updated = [...msgs, msg];
      return updated.length > 50 ? updated.slice(-50) : updated;
    });
  }

  addGift(username: string, giftName: string, giftEmoji: string, count: number): void {
    const gift: GiftEvent = { id: ++this.giftId, username, giftName, giftEmoji, count };
    this.giftEvents.update(g => [...g, gift]);
    setTimeout(() => {
      this.giftEvents.update(g => g.filter(x => x.id !== gift.id));
    }, 4500);
  }

  addHeart(): void {
    const colors = ['#FE2C55', '#FF69B4', '#FF1493', '#FF6B9D', '#FF0066', '#E91E8C'];
    const heart: Heart = {
      id: ++this.heartId,
      x: Math.random() * 60 + 20,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.floor(Math.random() * 20) + 16,
    };
    this.hearts.update(h => [...h, heart]);
    setTimeout(() => {
      this.hearts.update(h => h.filter(x => x.id !== heart.id));
    }, 3200);
  }

  private addRandomChat(): void {
    const users = [
      'user_123', 'tiktokfan', 'live_viewer', 'superfan99', 'happywatcher',
      'นักชม01', 'แฟนคลับ🎵', 'คนดู_TH', 'fan_thailand', 'pk_lover', 'LifeIsGood',
    ];
    const messages = [
      'สวัสดีครับ! 👋', 'ไลฟ์สนุกมาก!', 'เยี่ยมเลย 🔥', 'เราชอบมาก ❤️',
      'Hello! 😊', 'Amazing live!', 'Keep going! 💪', 'Love it ❤️',
      'ขอให้โชคดีนะ', 'ดูทุกวันเลย', 'ส่งความรักมา 🥰', 'เจ๋งมากๆ',
      'Follow แล้วนะ!', 'มาจาก FYP 🎵', 'ฝากกด like ด้วย', '555+ มากค่ะ',
      'แจ่มมากค่ะ 🌟', 'สุดยอดเลย', 'wow so good!', 'อยู่ด้วยนะ ❤️',
    ];
    this.addChat(
      users[Math.floor(Math.random() * users.length)],
      messages[Math.floor(Math.random() * messages.length)],
    );
  }

  private addRandomGift(): void {
    const users = ['bigfan88', 'giftgiver', 'superfan', 'ผู้ให้ของขวัญ', 'fan_no1', 'topdonor'];
    const gifts = [
      { name: 'กุหลาบ', emoji: '🌹', count: 1 },
      { name: 'โบว์', emoji: '🎀', count: 5 },
      { name: 'ดาว', emoji: '⭐', count: 10 },
      { name: 'มงกุฎ', emoji: '👑', count: 1 },
      { name: 'จรวด', emoji: '🚀', count: 3 },
      { name: 'เพชร', emoji: '💎', count: 2 },
      { name: 'Lion', emoji: '🦁', count: 1 },
      { name: 'Universe', emoji: '🌌', count: 1 },
      { name: 'หัวใจ', emoji: '💖', count: 20 },
      { name: 'แพนด้า', emoji: '🐼', count: 5 },
    ];
    const user = users[Math.floor(Math.random() * users.length)];
    const gift = gifts[Math.floor(Math.random() * gifts.length)];
    this.addGift(user, gift.name, gift.emoji, gift.count);
  }
}
