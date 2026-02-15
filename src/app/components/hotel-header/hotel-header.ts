import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HotelService } from '../../service/hotel-service';

@Component({
  selector: 'app-hotel-header',
  imports: [RouterModule],
  templateUrl: './hotel-header.html',
  styleUrl: './hotel-header.css',
})
export class HotelHeader {

  editmode: boolean = false;

  constructor(private ht:HotelService){
    this.ht.editMode$.subscribe((mode) => {
      this.editmode = mode;
  })


};
}