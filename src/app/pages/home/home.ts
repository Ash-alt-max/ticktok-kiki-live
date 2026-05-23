import { Component, computed, inject } from '@angular/core';
import { DecimalPipe, DOCUMENT } from '@angular/common';
import { LiveService } from '../../services/live.service';
import type { Theme, FontSize, ChatPosition } from '../../services/live.service';

type WidgetKey = 'showChat' | 'showGifts' | 'showStats' | 'showHearts' | 'showLiveBadge';

@Component({
  selector: 'app-home',
  imports: [DecimalPipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {
  readonly liveService = inject(LiveService);
  readonly settings = this.liveService.settings;

  private readonly doc = inject(DOCUMENT);
  readonly overlayUrl = `${this.doc.defaultView?.location.origin ?? ''}/overlay`;
  copied = false;

  readonly themes = [
    { id: 'tiktok' as Theme,     label: 'TikTok',    icon: '🎵', bgColor: '#1a0010', primary: '#FE2C55', secondary: '#25F4EE', textColor: '#FE2C55' },
    { id: 'neon' as Theme,       label: 'Neon',       icon: '💜', bgColor: '#0a001e', primary: '#FF00FF', secondary: '#00FFFF', textColor: '#FF00FF' },
    { id: 'pastel' as Theme,     label: 'Pastel',     icon: '🌸', bgColor: '#fff0f5', primary: '#FF6B9D', secondary: '#C9B8FF', textColor: '#FF6B9D' },
    { id: 'cyberpunk' as Theme,  label: 'Cyber',      icon: '⚡', bgColor: '#000514', primary: '#F7FF00', secondary: '#FF003C', textColor: '#F7FF00' },
  ] as const;

  readonly widgets: Array<{ key: WidgetKey; icon: string; label: string }> = [
    { key: 'showChat',      icon: '💬', label: 'Chat' },
    { key: 'showGifts',     icon: '🎁', label: 'Gifts' },
    { key: 'showStats',     icon: '📊', label: 'สถิติ' },
    { key: 'showHearts',    icon: '❤️', label: 'Hearts' },
    { key: 'showLiveBadge', icon: '🔴', label: 'LIVE Badge' },
  ];

  readonly fontSizes: Array<{ value: FontSize; label: string }> = [
    { value: 'small',  label: 'S' },
    { value: 'medium', label: 'M' },
    { value: 'large',  label: 'L' },
  ];

  readonly recentMessages = computed(() => this.liveService.chatMessages().slice(-5).reverse());

  getWidgetValue(key: WidgetKey): boolean {
    return this.settings()[key];
  }

  selectTheme(theme: Theme): void {
    this.liveService.updateSettings({ theme });
  }

  toggleWidget(key: WidgetKey): void {
    this.liveService.updateSettings({ [key]: !this.settings()[key] } as Partial<ReturnType<typeof this.settings>>);
  }

  setChatPosition(pos: ChatPosition): void {
    this.liveService.updateSettings({ chatPosition: pos });
  }

  setFontSize(size: FontSize): void {
    this.liveService.updateSettings({ fontSize: size });
  }

  onStreamerNameChange(event: Event): void {
    this.liveService.updateSettings({ streamerName: (event.target as HTMLInputElement).value });
  }

  onWelcomeMessageChange(event: Event): void {
    this.liveService.updateSettings({ welcomeMessage: (event.target as HTMLInputElement).value });
  }

  startDemo(): void {
    this.liveService.startDemo();
  }

  stopDemo(): void {
    this.liveService.stopDemo();
  }

  sendTestMessage(value: string, input: HTMLInputElement): void {
    if (value.trim()) {
      this.liveService.addChat('ทดสอบ 🧪', value.trim());
      input.value = '';
    }
  }

  sendTestGift(): void {
    const gifts = [
      { name: 'เพชร',    emoji: '💎', count: 1 },
      { name: 'มงกุฎ',   emoji: '👑', count: 3 },
      { name: 'กุหลาบ',  emoji: '🌹', count: 10 },
      { name: 'Universe', emoji: '🌌', count: 1 },
    ];
    const gift = gifts[Math.floor(Math.random() * gifts.length)];
    this.liveService.addGift('ผู้ทดสอบ', gift.name, gift.emoji, gift.count);
  }

  sendTestHeart(): void {
    for (let i = 0; i < 6; i++) {
      setTimeout(() => this.liveService.addHeart(), i * 150);
    }
  }

  copyOverlayUrl(): void {
    navigator.clipboard.writeText(this.overlayUrl).then(() => {
      this.copied = true;
      setTimeout(() => (this.copied = false), 2500);
    });
  }

  openOverlay(): void {
    this.doc.defaultView?.open(this.overlayUrl, '_blank');
  }
}
