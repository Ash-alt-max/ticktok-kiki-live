import { Component, computed, inject, OnDestroy, OnInit } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { LiveService } from '../../services/live.service';

@Component({
  selector: 'app-overlay',
  imports: [DecimalPipe],
  templateUrl: './overlay.html',
  styleUrl: './overlay.css',
})
export class OverlayComponent implements OnInit, OnDestroy {
  readonly liveService = inject(LiveService);
  readonly settings = this.liveService.settings;

  readonly visibleChatMessages = computed(() => this.liveService.chatMessages().slice(-8));

  readonly chatFontSize = computed(() => {
    const sizes: Record<string, string> = { small: '12px', medium: '14px', large: '16px' };
    return sizes[this.settings().fontSize];
  });

  ngOnInit(): void {
    document.body.style.background = 'transparent';
    document.documentElement.style.background = 'transparent';
  }

  ngOnDestroy(): void {
    document.body.style.background = '';
    document.documentElement.style.background = '';
  }
}
