import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { MinefieldsListComponent } from './pages/minefields-list/minefields-list.component';
import { MinefieldAddComponent } from './pages/minefield-add/minefield-add.component';
import { MinefieldEditComponent } from './pages/minefield-edit/minefield-edit.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'minefields', component: MinefieldsListComponent },
  { path: 'minefield-add', component: MinefieldAddComponent },
  { path: 'minefield-edit/:id', component: MinefieldEditComponent }
];
