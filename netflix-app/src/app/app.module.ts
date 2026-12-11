import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MovieDetailsComponent } from './pages/movie-details/movie-details.component';
import {HttpClientModule} from '@angular/common/http';
import { MovieApiServiceService } from './service/movie-api-service.service';
import {ReactiveFormsModule} from '@angular/forms';
import { SearchComponent } from "./pages/search/search.component";
import { SuccessModalComponent } from './success-modal/success-modal.component';

@NgModule({
  declarations: [
    AppComponent,
    MovieDetailsComponent,
    SuccessModalComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    SearchComponent,
    RouterModule
],
  providers: [MovieApiServiceService],
  bootstrap: [AppComponent]
})
export class AppModule { }
