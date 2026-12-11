import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MovieDetailsComponent } from './pages/movie-details/movie-details.component';



const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/login/login.component').then(a => a.LoginComponent) },
  { path: 'home', loadComponent: () => import('./pages/home/home.component').then(a => a.HomeComponent) },
  { path: 'search', loadComponent: () => import('./pages/search/search.component').then(a => a.SearchComponent)},
 { path: 'register', loadComponent: () => import('./pages/register/register.component').then(c => c.RegisterComponent) },
  { path: 'movie/:id', component: MovieDetailsComponent},
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
