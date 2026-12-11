import { Component } from '@angular/core';

@Component({
  selector: 'app-success-modal',
  templateUrl: './success-modal.component.html',
  styleUrls: ['./success-modal.component.css']
})
export class SuccessModalComponent {
  isVisible: boolean = false;

  show() {
    this.isVisible = true;
  }

  close() {
    this.isVisible = false;
  }
}