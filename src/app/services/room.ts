import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class RoomService {

  private baseUrl = 'http://localhost:5047/api/rooms';
  private baseUrlT = 'http://localhost:5047/api/tenant';

  constructor(private http: HttpClient) {}

  getRooms() {
    debugger;
    return this.http.get<any[]>(this.baseUrl);
  }

  addRoom(data: any) {
    return this.http.post(this.baseUrl, data);
  }

deleteRoom(ids: number[]) {
  return this.http.request('delete', this.baseUrl, {
    body: ids
  });
}

getTenantsByRoom(roomId: number) {
  return this.http.get<any[]>(
    `${this.baseUrl}/GetTenantByRoomId?roomId=${roomId}`
  );
}

deleteTenant(ids: number[]) {
  debugger;
  return this.http.request('delete', this.baseUrlT, {
    body: ids
  });
}

}