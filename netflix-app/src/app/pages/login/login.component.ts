declare var google: any;
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/auth.service';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';




@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule,FormsModule,RouterModule,HttpClientModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  email: string = '';
  password: string = '';
  authService = inject(AuthService);
  router = inject(Router);
private fb = inject(FormBuilder);
authForm: FormGroup;


  constructor() {this.authForm = this.fb.group({
    email: ['',[Validators.required, Validators.email]],
    password: ['', Validators.required]
  }); }

  ngOnInit(): void {
    google.accounts.id.initialize({
      client_id: '79063926769-oteua37ri849l532rq46l9ndr70c2jid.apps.googleusercontent.com',
      callback: (resp: any)=> this.handleLogin(resp)
    });

    google.accounts.id.renderButton(document.getElementById("google-btn"), {
      theme: 'filled_blue',
      size: 'large',
      shape: 'rectangle',
      width: 350
    })

  }
  private decodeToken(token: string){
    return JSON.parse(atob(token.split(".")[1]));
  }

  

  handleLogin(response: any){
    if(response) {

      const payLoad = this.decodeToken(response.credential);
     
      sessionStorage.setItem("loggedInUser", JSON.stringify(payLoad));
      
      this.router.navigate(['/home'])
      
    }
  }
  login(): void {
    if (this.authForm.valid) {
      const formValues = this.authForm.value;
      console.log('Form values being submitted:', formValues); // Ensure this matches your backend expectations
  
      this.authService.login(formValues.email, formValues.password).subscribe({
        next: (response) => {
          console.log('Login successful:', response);
          this.router.navigate(['home']);
        },
        error: (error) => {
          console.error('Login error:', error);
        }
      });
    } else {
      console.error('Form invalid:', this.authForm.errors);
    }
  }
  signup(): void {
    this.authService.register(this.email, this.password).subscribe(
      response => {
        // Handle successful signup
        console.log('Signup successful:', response);
      },
      error => {
        // Handle signup error
        console.error('Signup error:', error);
      }
    );
  }

  goToRegister(): void {
    this.router.navigate(['/register']);
}
  
}
