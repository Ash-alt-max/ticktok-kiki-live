import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { OverlayComponent } from './pages/overlay/overlay';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'overlay', component: OverlayComponent },
  { path: '**', redirectTo: '' },
];
