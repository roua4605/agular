import { Routes } from '@angular/router';
import { FaceSnapG1 } from './face-snap-g1/face-snap-g1';

export const routes: Routes = [
    { path: 'facesnap1', component: FaceSnapG1 },
  { path: '', redirectTo: 'facesnap1', pathMatch: 'full' }
];
