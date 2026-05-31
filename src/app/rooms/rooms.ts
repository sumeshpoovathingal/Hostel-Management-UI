import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RoomService } from '../services/room';
import { FormsModule } from '@angular/forms'; 
import { TenantComponent } from '../tenant/tenant';

@Component({
  selector: 'app-rooms',
  standalone: true,
  imports: [CommonModule, FormsModule, TenantComponent],
  templateUrl: './rooms.html',
  styleUrl: './rooms.css'
})
export class Rooms {

  rooms: any[] = [];

  showModal = false;
  showDeleteModal = false;
  showTenantComponent = false;

  newRoom = {
    roomNumber: '',
    capacity: 1
  };

  deleteId: number | null = null;

  selectedRoomId: number = 0;
  selectedRoomNum: number = 0;
  showToast = false;
  toastMessage = '';
  isLoading = false;
  showTenantList = false;
  tenantList: any[] = [];
  selectedTenant: any = null;
  deleteType: 'room' | 'tenant' = 'room';
  constructor(private service: RoomService) {}

  ngOnInit() {
    this.loadRooms();
  }

  // ✅ Load Rooms
  loadRooms() {
    this.service.getRooms().subscribe(res => {
      this.rooms = res;
    });
  }

  // ✅ Common Toast Method
  showToastMessage(message: string) {
    this.toastMessage = message;
    this.showToast = true;

    setTimeout(() => {
      this.showToast = false;
    }, 3000);
  }

  // ---------------- ROOM ----------------

  openModal() {
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  addRoom() {
    if (!this.newRoom.roomNumber) {
      this.showToastMessage('Please enter room number');
      return;
    }

    this.isLoading = true;

    this.service.addRoom(this.newRoom).subscribe({
      next: () => {
        this.closeModal();
        this.loadRooms();
        this.newRoom = { roomNumber: '', capacity: 1 };
        this.isLoading = false;
        this.showToastMessage('Room added successfully');
      },
      error: () => {
        this.isLoading = false;
        this.showToastMessage('Failed to add room');
      }
    });
  }

  // ---------------- DELETE ----------------

  openDeleteModal(id: number) {
  
    this.deleteId = id;
    this.showDeleteModal = true;
    this.deleteType = 'room';
  }
  openTenantDelete(id: number) {
    debugger;
    this.showTenantList=false;
    this.deleteId = id;
    this.deleteType = 'tenant';
    this.showDeleteModal = true;
  }
  closeDeleteModal() {
    this.showDeleteModal = false;
    this.deleteId = null;
  }

  confirmDelete() {
    debugger;
  if (!this.deleteId) return;

  let deleteCall: any;

  if (this.deleteType === 'room') {
    deleteCall = this.service.deleteRoom([this.deleteId]);
  }
   else if (this.deleteType === 'tenant') {
    deleteCall = this.service.deleteTenant([this.deleteId]);
  }

  deleteCall.subscribe({
    next: () => {

      if (this.deleteType === 'room') {
        this.loadRooms();
        this.showToastMessage('Room deleted successfully');
      } else {
        this.viewTenants(this.selectedRoomId, this.selectedRoomNum);
        this.loadRooms();
        this.showToastMessage('Tenant deleted successfully');
      }

      this.closeDeleteModal();
    },
    error: () => {
      this.closeDeleteModal();
      this.showToastMessage('Delete failed');
    }
  });
}
  // ---------------- TENANT ----------------

  openTenant(roomId: number, roomNum: number) {
    console.log('Clicked Room:', roomId);

    this.selectedRoomId = roomId;
    this.selectedRoomNum = roomNum;
    this.showTenantComponent = true;
  }
  viewTenants(roomId: number, roomNum: number) {
    this.selectedRoomId = roomId;
    this.selectedRoomNum = roomNum;

    this.service.getTenantsByRoom(roomId).subscribe({
      next: (res: any) => {
        this.tenantList = res;
        this.showTenantList = true;
      },
      error: () => {
        this.tenantList = [];
        this.showTenantList = true;
      }
    });
  }

  closeTenant() {
    this.showTenantComponent = false;
  }

  onTenantAdded() {
    this.showTenantComponent = false;
    this.loadRooms();

    // ✅ Toast for tenant
    this.showToastMessage('Tenant added successfully');
  }
closeTenantList() {
  this.showTenantList = false;
}

editTenant(tenant: any) {
  this.showTenantList = false;
  this.selectedTenant = tenant;
  this.showTenantComponent = true; // reuse modal
}
}