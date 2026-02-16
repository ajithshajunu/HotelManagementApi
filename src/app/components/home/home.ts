import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectorRef
} from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HotelService } from '../../service/hotel-service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit {

 

  constructor(
     private router: Router,

     private ht:HotelService
  ) {}

  ngOnInit(): void {
   
    this.ht.setEditMode(false);   // reset mode
      this.ht.editGuestId = null; 
  }

 

  goToForm() {
    this.router.navigate(['/hotelform']);
  }
}