import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MovieApiServiceService } from 'src/app/service/movie-api-service.service';
import { Title, Meta } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http'; 
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule, RouterLink], 
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {
  searchResult: any[] = [];
  isLoading = false;
  noResults = false;

  searchForm = new FormGroup({
    movieName: new FormControl('', [Validators.required, Validators.minLength(2)])
  });

  constructor(
    private service: MovieApiServiceService,
    private title: Title,
    private meta: Meta,
    private router: Router
  ) {
    this.title.setTitle('Search movies');
    this.meta.updateTag({ name: 'description', content: 'Search here for movies like Avatar, War, etc.' });
  }

  ngOnInit(): void {}

  submitForm() {
    // Mark the form as touched to show validation errors
    this.searchForm.markAllAsTouched();

    // Check if the form is valid
    if (this.searchForm.valid) {
      const movieName = this.searchForm.value.movieName;

      // Reset previous search state
      this.searchResult = [];
      this.isLoading = true;
      this.noResults = false;

      // Perform search
      this.service.getSearchMovie({ movieName }).subscribe({
        next: (result) => {
          this.isLoading = false;
          this.searchResult = result.results;
          this.noResults = this.searchResult.length === 0;

          // Navigate to search results page with query params
          this.router.navigate(['/search'], { 
            queryParams: { query: movieName } 
          });
        },
        error: (error) => {
          console.error('Search error:', error);
          this.isLoading = false;
          this.noResults = true;
        }
      });
    }
  }

  // Getter for easy access to form controls in template
  get movieName() {
    return this.searchForm.get('movieName');
  }
}