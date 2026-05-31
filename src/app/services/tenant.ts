import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TenantService {

  private baseUrl = 'http://localhost:5047/api/tenant';

  constructor(private http: HttpClient) {}

  addTenant(data: FormData) {
    return this.http.post(this.baseUrl, data);
  }
  updateTenant(data: FormData) {
  return this.http.post(`${this.baseUrl}/update`, data);
}
}
