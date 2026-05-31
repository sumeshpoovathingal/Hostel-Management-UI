import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';  
import { FormsModule } from '@angular/forms';     
import { HttpClient } from '@angular/common/http';
import { TenantService } from '../services/tenant'; 
import { ViewChild, ElementRef } from '@angular/core';
@Component({
  selector: 'app-tenant',
  standalone: true, // ✅ IMPORTANT
  imports: [CommonModule, FormsModule], // ✅ FIX HERE
  templateUrl: './tenant.html',
  styleUrls: ['./tenant.css']
})
export class TenantComponent {
  @ViewChild('fileInput') fileInput!: ElementRef;
  @Input() roomId!: number;
  @Input() roomnumber!: number;
  @Output() close = new EventEmitter();
  @Output() tenantAdded = new EventEmitter();
  @Input() tenantData: any;
  isEditMode = false;
  constructor(private http: HttpClient,private tenantService: TenantService) {}

  isLoading = false;

imageFile: File | null = null;
imagePreview: string | ArrayBuffer | null = null;

tenant = {
  name: '',
  phone: '',
  address: ''
};
ngOnInit() {
  if (this.tenantData) {
    this.isEditMode = true;

    this.tenant = {
      name: this.tenantData.name,
      phone: this.tenantData.phone,
      address: this.tenantData.address
    };

    this.imagePreview = this.tenantData.imagePath
      ? 'http://localhost:5047' + this.tenantData.imagePath
      : null;
  }
}
  saveTenant() {
    debugger;
  if (!this.tenant.name || !this.tenant.phone) return;

  this.isLoading = true;

  const formData = new FormData();

  formData.append('name', this.tenant.name);
  formData.append('phone', this.tenant.phone);
  formData.append('roomId', this.roomId.toString());
  formData.append('address', this.tenant.address || '');

  if (this.imageFile) {
    formData.append('image', this.imageFile);
  }

  if (this.isEditMode) {
    formData.append('id', this.tenantData.id);

    this.tenantService.updateTenant(formData).subscribe({
      next: () => {
        this.isLoading = false;
        this.tenantAdded.emit();
      },
      error: () => this.isLoading = false
    });

  } else {
    this.tenantService.addTenant(formData).subscribe({
      next: () => {
        this.isLoading = false;
        this.tenantAdded.emit();
      },
      error: () => this.isLoading = false
    });
  }
}

  closeModal() {
    this.close.emit();
  }

 onFileSelected(event: any) {
  const file = event.target.files[0];

  if (!file) {
    this.imageFile = null;
    this.imagePreview = null;
    return;
  }

  this.imageFile = file;

  const reader = new FileReader();
  reader.onload = () => {
    this.imagePreview = reader.result;
  };
  reader.readAsDataURL(file);
}

removeImage() {
  this.imageFile = null;
  this.imagePreview = null;

  if (this.fileInput) {
    this.fileInput.nativeElement.value = '';
  }
}
phoneError: string = '';

validatePhone(event: any) {
  let value = event.target.value;
  value = value.replace(/[^0-9]/g, '');

  this.tenant.phone = value;
  if (value.length === 0) {
    this.phoneError = '';
  } else if (value.length < 10) {
    this.phoneError = 'Phone number must be 10 digits';
  } else if (!/^[6-9]/.test(value)) {
    this.phoneError = 'Phone must start with 6,7,8 or 9';
  } else {
    this.phoneError = '';
  }
}
}