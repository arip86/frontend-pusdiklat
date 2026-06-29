import {
  Component, OnInit, OnDestroy,                   
  ElementRef, ViewChild, PLATFORM_ID, Inject, NgZone,
  ChangeDetectorRef
} from '@angular/core';
import { isPlatformBrowser, CommonModule }          from '@angular/common';
import { ReactiveFormsModule, FormBuilder,
         FormGroup, Validators }                    from '@angular/forms';
import { LeadService }                              from '../../service/leads_service';
import { CustomerService }                          from '../../service/customer_service';
import { Lead }                                     from '../../models/Leads';
import { Customer }                                 from '../../models/Customer';
import { Router }                                   from '@angular/router';
import Swal                                         from 'sweetalert2';

@Component({
  selector   : 'app-leads',
  standalone : true,
  imports    : [CommonModule, ReactiveFormsModule],
  templateUrl: './leads.html',
})
export class LeadsComponent implements OnInit, OnDestroy {   

  @ViewChild('leadsTable') tableRef!: ElementRef;
  private dataTableInstance: any;

  view      : 'list' | 'create' | 'edit' = 'list';
  leads     : Lead[]     = [];
  customers : Customer[] = [];
  isLoading : boolean    = false;
  isSaving  : boolean    = false;
  errorMsg  : string     = '';
  successMsg: string     = '';
  selectedLeadId: number | null = null;
  private selectedLeadAssignedTo: number | null = null;

  createForm: FormGroup;
  editForm  : FormGroup;

  constructor(
    private leadService    : LeadService,
    private customerService: CustomerService,
    private router         : Router,
    private fb             : FormBuilder,
    private ngZone         : NgZone,
    private cdr            : ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.createForm = this.fb.group({
      customer_id: ['', Validators.required],
      title      : ['', Validators.required],
      source     : [''],
      notes      : [''],
      status     : ['New'],
      deal_value : [null],
    });

    this.editForm = this.fb.group({
      customer_id: ['', Validators.required],
      title      : ['', Validators.required],
      source     : [''],
      notes      : [''],
      status     : ['New'],
      deal_value : [null],
    });
  }

  ngOnInit(): void {

    if (isPlatformBrowser(this.platformId)) {
      this.loadLeads();
      this.loadCustomers();
    } else {
      this.isLoading = false;
    }
  }



  ngOnDestroy(): void {
    if (this.dataTableInstance) {
      try { this.dataTableInstance.destroy(); } catch {}
    }
  }

  private async initDataTable(): Promise<void> {
    if (!isPlatformBrowser(this.platformId) || !this.tableRef?.nativeElement) return;

    if (this.dataTableInstance) {
      try { this.dataTableInstance.destroy(); } catch {}
      this.dataTableInstance = null;
    }

    const { DataTable } = await import('simple-datatables');
    this.dataTableInstance = new DataTable(this.tableRef.nativeElement);
    this.attachActionListener();
  }

  private attachActionListener(): void {
    const el = this.tableRef.nativeElement as HTMLElement;
    if ((el as any).__actionBound) return;
    (el as any).__actionBound = true;

    el.addEventListener('click', (event: Event) => {
      const target = event.target as HTMLElement;
      const btn    = target.closest('button[data-action]') as HTMLElement | null;
      if (!btn) return;

      const action = btn.getAttribute('data-action');
      const id     = Number(btn.getAttribute('data-id'));
      if (!id) return;

      this.ngZone.run(() => {
        if (action === 'edit')   this.showEditById(id);
       
      });
    });
  }

  loadLeads(): void {
    this.isLoading = true;
    this.errorMsg  = '';                         
    this.leadService.getAll().subscribe({
      next: (res) => {
        this.leads     = res?.data ?? [];        
        this.isLoading = false;
        this.cdr.detectChanges();                 
        setTimeout(() => this.initDataTable(), 0); 
      },
      error: (err) => {                           
        this.errorMsg  = 'Gagal memuat data leads';
        this.isLoading = false;
        console.error('LOAD LEADS ERROR:', err);  
        this.cdr.detectChanges();
      }
    });
  }

  loadCustomers(): void {
    this.customerService.getAll().subscribe({
      next : (res) => { this.customers = res?.data ?? []; this.cdr.detectChanges(); },  
      error: (err) => { console.error('LOAD CUSTOMERS (dropdown) ERROR:', err); } 
    });
  }


  showEditById(id: number): void {
    const lead = this.leads.find(l => l.id === id);
    if (!lead) { this.errorMsg = 'Data lead tidak ditemukan'; return; }

    this.selectedLeadId = lead.id;
    this.selectedLeadAssignedTo = lead.assigned_to ?? null;
    this.editForm.reset();
    this.editForm.patchValue({
      customer_id: lead.customer_id,
      title      : lead.title,
      source     : lead.source,
      notes      : lead.notes,
      status     : lead.status,
      deal_value : lead.deal_value ?? null,
    });
    this.errorMsg   = '';
    this.successMsg = '';
    this.view       = 'edit';
  }

  submitUpdate(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (this.editForm.invalid || !this.selectedLeadId) {
      this.editForm.markAllAsTouched();
      this.errorMsg = 'Mohon lengkapi form dengan benar';
      return;
    }

    const formValue = this.editForm.value;
    
    // Gunakan objek literal yang benar-benar bersih dari undefined
    const payload: any = {
      customer_id: Number(formValue.customer_id),
      title: formValue.title,
      source: formValue.source || null,
      notes: formValue.notes || null,
      status: formValue.status,
      deal_value: Number(formValue.deal_value || 0)
    };

    // Hanya tambahkan assigned_to jika ada nilainya
    if (this.selectedLeadAssignedTo !== null && this.selectedLeadAssignedTo !== undefined) {
      payload.assigned_to = this.selectedLeadAssignedTo;
    }

    this.isSaving = true;
    this.errorMsg = '';

    this.leadService.update(this.selectedLeadId, payload).subscribe({
      next: () => {
        this.isSaving = false;
        Swal.fire({
          title: 'Berhasil!',
          text: 'Data lead berhasil diperbarui.',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false,
        }).then(() => {
          window.location.href = '/leads';
        });
      },
      error: (err) => {
        this.isSaving = false;
        // Tampilkan pesan error spesifik dari backend untuk debugging
        this.errorMsg = err.error?.message || 'Gagal memperbarui lead (Server Error 500)';
        console.error('Payload yang dikirim:', payload);
        console.error('Detail Error:', err);
      }
    });
  }


  backToList(): void {
    this.view     = 'list';
    this.errorMsg = '';
  }
}