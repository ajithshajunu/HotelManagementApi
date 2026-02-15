import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HotelService } from './../../service/hotel-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-hotel-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hotel-dashboard.html',
  styleUrls: ['./hotel-dashboard.css'],
})
export class HotelDashboard implements OnInit {

  ReservationInfo: any[] = [];

  constructor(private ht: HotelService,private cdr:ChangeDetectorRef,private routes:Router) {}

  ngOnInit(): void {
    this.getReservations();
    this.ht.setEditMode(false);   // reset mode
      this.ht.editGuestId = null; 
  }

  getReservations() {
    this.ht.getAllReservedUsers().subscribe({
      next: (data) => {
        console.log(data);
        this.ReservationInfo = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error(err),
    });
  }

  OnDelete(id:number){
     
   // Show confirmation popup
  const confirmDelete = confirm("Are you sure you want to delete this reservation?");
  
  if (!confirmDelete) {
    // User clicked Cancel → stop the deletion
    return;
  }


    this.ht.deletetheReservedUser(id).subscribe({
      next:(data)=>{
        console.log(data)
        alert(data.message);
         this.ReservationInfo = this.ReservationInfo.filter(r => r.id !== id);
        this.cdr.detectChanges();
      },
      error: (err) => {
      console.error('Delete failed', err);
      alert('Failed to delete reservation');
    }
    })
     

   




  }


  OnEdit(id:number){
    this.ht.isEditMode=true
     this.ht.setEditMode(true);
    this.routes.navigate(['hotelform', id]);

   }







}