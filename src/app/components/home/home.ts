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
export class Home implements OnInit, OnDestroy {

  images: string[] = [
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbOYCoUjxZ2GQ6t454z_zJXPt33OQ41N1IvA&s',
    'https://img.freepik.com/free-photo/aerial-shot-aria-hotel-las-vegas_181624-42881.jpg',
    'https://img.freepik.com/free-photo/luxury-poolside-experience-where-guests-bask-opulence-cabanas_1268-31113.jpg'
  ];

  currentIndex = 0;
  intervalId: any;

  constructor(
    private router: Router,
    private cdr: ChangeDetectorRef
    ,
    private ht:HotelService
  ) {}

  ngOnInit(): void {
    this.startCarousel();
    this.ht.setEditMode(false);   // reset mode
      this.ht.editGuestId = null; 
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }

  startCarousel() {
    this.intervalId = setInterval(() => {
      this.currentIndex =
        (this.currentIndex + 1) % this.images.length;

      this.cdr.detectChanges(); // 🔥 FORCE UI UPDATE
    }, 1000);
  }

  goToForm() {
    this.router.navigate(['/hotelform']);
  }
}