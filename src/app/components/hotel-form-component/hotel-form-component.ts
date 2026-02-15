import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HotelService } from '../../service/hotel-service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hotel-form-component',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule, ],
  templateUrl: './hotel-form-component.html',
  styleUrls: ['./hotel-form-component.css'],
})
export class HotelFormComponent implements OnInit {

  HotelForm!: FormGroup;
  guestId: number | null = null;  // ID from URL
  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    private ht: HotelService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Create form
    this.HotelForm = this.fb.group({
      guestName: ['', [Validators.required, Validators.minLength(3)]],
      mobileNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      totalGuests: [1, [Validators.required, Validators.min(1)]],
      checkInDate: ['', Validators.required],
      checkOutDate: ['', Validators.required],
      roomType: ['', Validators.required]
    });

    // Check if URL has an ID for edit
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.guestId = +id;
      this.isEditMode = true;
      this.loadGuestData(this.guestId);
    }
  }

  // Load guest data from backend to pre-fill the form
  loadGuestData(id: number) {
    this.ht.getGuestById(id).subscribe({
      next: (data) => {
        this.HotelForm.patchValue({
          guestName: data.guestName,
          mobileNumber: data.mobileNumber,
          totalGuests:  Number(data.totalGuests),
          checkInDate: data.checkInDate.split('T')[0],
          checkOutDate: data.checkOutDate.split('T')[0],
          roomType: data.roomType
        });
      },
      error: () => alert('Error loading guest data!')
    });
  }

  // Submit method
  onSubmit() {
    if (this.HotelForm.invalid) {
      alert('Please fill all required fields correctly!');
      return;
    }

    const guestData = this.HotelForm.value;

    if (this.isEditMode && this.guestId) {
      // PUT request
      this.ht.UpdateGuest(this.guestId, guestData).subscribe({
        next: (data: any) => {
          alert(data.message);
          this.ht.setEditMode(false);   // reset mode
      this.ht.editGuestId = null;  
          this.router.navigate(['/hotel/list']); // redirect after update
        },
        error: () => alert('Error updating guest!')
      });
    } else {
      // POST request
      this.ht.AddNewGuest(guestData).subscribe({
        next: (data: any) => {
          alert(data.message);
          this.HotelForm.reset();
          this.router.navigate(['/hotel/list']); // redirect after add
        },
        error: () => alert('Error adding guest!')
      });
    }
  }
}