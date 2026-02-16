import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HotelService {
  
apiUrl='https://localhost:44363/api/Hotel'
 isEditMode = false;
 editGuestId: number | null = null;
 private editModeSubject = new BehaviorSubject<boolean>(false);
  editMode$: Observable<boolean> = this.editModeSubject.asObservable();
constructor(private http:HttpClient){}

getAllReservedUsers():Observable<any[]>{

  return this.http.get<any[]>(this.apiUrl);
}
getGuestById(id: number): Observable<any> {
  return this.http.get<any>(`${this.apiUrl}/${id}`);
}
deletetheReservedUser(id:number){

  return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`)
}

AddNewGuest(user:any){

  return this.http.post<{message:string}>(`${this.apiUrl}`,user)
}

UpdateGuest(id:number,user:any){

  return this.http.put<{message:string}>(`${this.apiUrl}/${id}`,user)

}
 setEditMode(isEdit: boolean) {
    this.editModeSubject.next(isEdit);
  }

}
