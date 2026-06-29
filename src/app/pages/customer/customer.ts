import { Component, AfterViewInit, ElementRef, ViewChild, OnInit, PLATFORM_ID,
   Inject, inject, AfterViewChecked, 
   NgZone,
   ChangeDetectorRef,
   OnDestroy} from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { CustomerService } from '../../service/customer_service';
import { Customer } from '../../models/Customer';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup } from '@angular/forms';

import { ReactiveFormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { title } from 'process';
import { text } from 'stream/consumers';
import { AuthService } from '../../service/auth_service';
// declare const simpleDatatables: any;
@Component({
  selector: 'app-customer',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './customer.html',
  // styleUrl: './customer.css',
  standalone: true
})
export class CustomerComponent implements OnInit, AfterViewInit, OnDestroy{
  @ViewChild('datatablesSimple') tableRef !: ElementRef;

  private dataTableInstance: any;
//kelola tampilan 
  view : 'list' | 'create' | 'edit' = 'list';
  customers: Customer[] = [];
  isLoading: boolean = true;
  isSaving: boolean = false;
  errorMsg : string = '';
  successMsg: string = '';
  // isAdmin = false;

  // private needsTableInit: boolean = false;

  createForm: FormGroup;
  editForm: FormGroup; //form edit 
  selectedtCustomerId: number | null = null;

  constructor(
    private customerService: CustomerService,
    private router : Router,
    private fb : FormBuilder,
    private ngZone: NgZone,
    private cdr: ChangeDetectorRef,
    //  private authService: AuthService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.createForm = this.fb.group({
      name : [''],
      email: [''],
      phone: [''],
      company: [''],
      status: ['Active'],
      // created_by : [1],
    });
    //edit form
     this.editForm = this.fb.group({
      name : [''],
      email: [''],
      phone: [''],
      company: [''],
      status: ['Active'],
      // created_by : [1],
     });
  }

  ngOnInit(): void {
    // this.loadCustomers();
    if(isPlatformBrowser(this.platformId)){
      this.loadCustomers(); 
    } else {
      this.isLoading = false;
    }
  }

//  async ngAfterViewInit(): Promise<void>{
//   if(isPlatformBrowser(this.platformId)){
//     const {DataTable} = await import('simple-datatables');
//     const table = this.tableRef?.nativeElement;
//     if(table) new DataTable(table);
//   }
// }

  async ngAfterViewInit(): Promise<void> {
  // await this.iniDataTable();
  
}
  ngOnDestroy(): void {
    if (this.dataTableInstance) {
      try { this.dataTableInstance.destroy(); } catch {}
    }
  }

// async ngAfterViewChecked(): Promise<void> {
//   if (this.needsTableInit && this.tableRef){
//     this.needsTableInit = false;
//     await this.iniDataTable();
//   }
// }
// private async iniDataTable(): Promise<void>{
//   if(!isPlatformBrowser(this.platformId)) return;
//   if(!this.tableRef?.nativeElement) return;
//     const {DataTable} = await import('simple-datatables');
//   new DataTable(this.tableRef.nativeElement);
// }
//mengambil attach listener yang sudah dibuat 
//menggganti tampilan jika sudah berganti secara tombol

private async iniDataTable(): Promise<void>{
  if(!isPlatformBrowser(this.platformId) || !this.tableRef.nativeElement) return;
  if(this.dataTableInstance) {
    try{
      this.dataTableInstance.destroy(); 
    } catch{}
    this.dataTableInstance = null;
  }
  const {DataTable} = await import('simple-datatables');
  this.dataTableInstance = new DataTable(this.tableRef.nativeElement);
  this.attachActionListener();
}
 //memastikan tampilan atau listener tidak double atau tampilan tidak tabrakan
  private attachActionListener(): void{
    const el = this.tableRef.nativeElement as HTMLElement;
    if((el as any).__actionBound) return; //mencegah listener double
    (el as any).__actionBound = true;

    el.addEventListener('click', (event: Event)=>{
      const target = event.target as HTMLElement;
      const btn = target.closest('button[data-action]') as HTMLElement | null;
      if(!btn) return;

      const action = btn.getAttribute('data-action');
      const id = Number(btn.getAttribute('data-id')); //ini akan dideklarasikan dibagian html
      if(!id) return;
      this.ngZone.run(()=>{
        if(action === 'edit') this.showEditById(id);
        else if(action === 'delete') this.deleteCustomer(id);
      });
    });
  }
  
  loadCustomers(): void {
    this.isLoading = true;
    this.customerService.getAll().subscribe({
      next : (res) => {
        this.customers = res.data;
        this.isLoading = false;
        this.cdr.detectChanges();
        setTimeout(()=> this.iniDataTable(), 0);
      },
      error: (err)=>{
        this.errorMsg = "Gagal Memuat data";
        this.isLoading = false;
        // console.log(err);
        this.cdr.detectChanges();
      }
    });
  }
  
  //mengarahkan ke tampilan form create 
  // showCreate(): void{
  //   this.createForm.reset({ status: 'Active', create_by: 1});
  //   this.errorMsg = '';
  //   this.successMsg = '';
  //   this.view = 'create';
  // }
    showCreate(): void{
    this.createForm.reset({ status: 'Active'});
    this.errorMsg = '';
    this.successMsg = '';
    this.view = 'create';
  }


  //mengarahkan ke bagian showEdit
  showEditById(id: number | undefined): void{
    const customer = this.customers.find(c => c.id === id);
    //jika id tidak ditemukan 
    if(!customer){
      this.errorMsg = 'Data customer tidak ditemukan';
      return;
    }
    //jika ditemukan maka jalankan perintah berikut 
    this.selectedtCustomerId = customer.id!;
    this.editForm.reset();
    this.editForm.patchValue(customer);
    this.errorMsg = '';
    this.successMsg = '';
    this.view = 'edit';
  }

  submitCreate(): void{
    if(!isPlatformBrowser(this.platformId))return;
    if(this.createForm.invalid){
      this.errorMsg = 'Mohon lengkapi form dengan benar';
      return;
    }
    const rawValue = this.createForm.value;
    const payload = Object.keys(rawValue).reduce((acc, key) => {
      acc[key] = rawValue[key] === '' ? null: rawValue[key];
      return acc;
    }, {} as any);
    this.isSaving = true;
    this.errorMsg = '';
    this.customerService.create(payload).subscribe({
      next: () => {
        this.isSaving = false;
        window.location.href = '/customers'; //redirect
      },
      error: (err)=> {
        this.isSaving = false;
        this.errorMsg = err.error?.message || 'Gagal menambahkan customers';
        console.error(err);
      }
    })
  }
//form submit
  submitUpdate(): void{
    if(!isPlatformBrowser(this.platformId)) return;
    if(this.editForm.invalid || !this.selectedtCustomerId){
      this.errorMsg = "mohon lengkapi form ";
      return;
    }
   const rawValue = this.editForm.value;
    const payload = Object.keys(rawValue).reduce((acc, key) => {
      acc[key] = rawValue[key] === '' ? null: rawValue[key];
      return acc;
    }, {} as any);
    this.isSaving = true;
    this.errorMsg = '';
    this.customerService.update(this.selectedtCustomerId, payload).subscribe({
      next: () => {
        this.isSaving = false;
        Swal.fire({
            title: 'Berhasil!',
          text: 'Customer Berhasil diupdate',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false,
        }).then(()=> {
        window.location.href = '/customers'; //redirect
        });
      },
      error: (err)=> {
        this.isSaving = false;
        this.errorMsg = err.error?.message || 'Gagal menambahkan customers';
        console.error(err);
      }
    })
  }
  deleteCustomer(id:number): void{
    if(!isPlatformBrowser(this.platformId)) return;
    Swal.fire({
      title: 'Yakin ingin dihapus',
      text: 'Data Customer akan dihapus permanen',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Ya, Hapus',
      cancelButtonText: 'Batal'
    }).then((result) => {
      if(!result.isConfirmed) return;
    // })
    // const oke = confirm('Apakah yakin ingin dihapus');
    // if(!oke) return;
    this.customerService.delete(id).subscribe({
       next: () => {
        Swal.fire({
          title: 'Terhapus!',
          text: 'Customer berhasil dihapus',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false,
        }).then(()=> {
        window.location.href = '/customers'; //redirect
        });
      },
        error: (err)=> {
        this.errorMsg = err.error?.message || 'Gagal menghapus';
        console.error(err);
      }
    });
    });
  }
}

