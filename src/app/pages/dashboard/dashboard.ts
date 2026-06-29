import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ChangeDetectorRef, Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { DashboardService } from '../../service/dashboard_service';
import { AuthService } from '../../service/auth_service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit{
  stats: any=null;
  isLoading: boolean = true;
  errorMsg: string = '';
isAdmin = false;
  constructor(
    private dashboardService: DashboardService,
    private cdr: ChangeDetectorRef,
    private authService: AuthService,
    @Inject(PLATFORM_ID) private platformId: Object
  ){}

  ngOnInit(): void {
    this.isAdmin = this.authService.isAdmin();
    if(isPlatformBrowser(this.platformId)){
      this.loadDashboardData();
    } else {
      this.isLoading = false;
    }
  
  }
  loadDashboardData(): void{
    this.isLoading = true;
    this.errorMsg = '';
    this.dashboardService.getSummary().subscribe({
      next:(res)=>{
        this.stats = res?.data ??res ?? null;
        this.isLoading = false;
        this.cdr.detectChanges();
      }, 
      error: (err)=>{
        this.errorMsg = err?.error?.message || 'Gagal memuat data dashboard';
        this.isLoading = false;
        this.cdr.detectChanges();
        console.error(err);
      }
    })
  }
}
