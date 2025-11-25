import { Routes } from '@angular/router';
import{connexion} from './connexion/connexion';
import{inscription} from './inscription/inscription';
import{acceuil} from './acceuil/acceuil';

export const routes: Routes = [
    {path:'connexion',component:connexion},
    {path:'inscription',component:Inscription},
    {path:'Acceuil',component:Acceuil},
    { path: '', redirectTo: 'connexion', pathMatch: 'full' }
];
