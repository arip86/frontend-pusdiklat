// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-deals',
//   imports: [],
//   templateUrl: './deals.html',
//   styleUrl: './deals.css',
// })
// export class Deals {}
import { Component, OnInit, ChangeDetectorRef,
  ChangeDetectionStrategy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { DealService } from '../../service/deal_service';
import { Deal } from '../../models/Deals';

@Component({
  selector: 'app-deals',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './deals.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DealsComponent implements OnInit {

  deals: Deal[] = [];
  filteredDeals: Deal[] = [];
  isLoading = false;
  errorMsg = '';
  selectedStage = '';

  readonly stages = ['Proposal', 'Negotiation', 'Won', 'Lost'];

  readonly stageBadge: Record<string, string> = {
    'Proposal': 'bg-primary',
    'Negotiation': 'bg-warning text-dark',
    'Won': 'bg-success',
    'Lost': 'bg-danger',
  };

  readonly stageHeader: Record<string, string> = {
    'Proposal': 'bg-primary text-white',
    'Negotiation': 'bg-warning text-dark',
    'Won': 'bg-success text-white',
    'Lost': 'bg-danger text-white',
  };

  constructor(
    private dealService: DealService,
    private cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    // Guard SSR: hanya load di browser supaya token (localStorage) ikut terkirim
    if (isPlatformBrowser(this.platformId)) {
      this.loadDeals();
    } else {
      this.isLoading = false;
    }
  }

  loadDeals(): void {
    this.isLoading = true;
    this.errorMsg = '';                          // [ reset error tiap kali load ulang
    this.dealService.getAll().subscribe({
      next: (res) => {
        const rows = res?.data ?? [];            //  cegah crash kalau data kosong/undefined
        this.deals = rows.map((d: Deal) => ({
          ...d,
          value: typeof d.value === 'number' ? d.value : parseFloat(String(d.value || 0))
        }));
        this.applyFilter();
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {                          //  tangkap err supaya bisa di-log
        this.errorMsg = 'Gagal memuat data deals';
        this.isLoading = false;
        console.error('LOAD DEALS ERROR:', err); //  lihat penyebab asli di console
        this.cdr.markForCheck();
      }
    });
  }

  applyFilter(): void {
    this.filteredDeals = this.selectedStage
      ? this.deals.filter(d => d.stage === this.selectedStage)
      : [...this.deals];
    this.cdr.markForCheck();
  }

  filterByStage(stage: string): void {
    this.selectedStage = stage;
    this.applyFilter();
  }

  // ── Helpers ──────────────────────────────────────────────
  getDealsByStage(stage: string): Deal[] {
    return this.filteredDeals.filter(d => d.stage === stage);
  }

  getTotalByStage(stage: string): number {
    return this.getDealsByStage(stage).reduce((sum, d) => sum + (d.value || 0), 0);
  }

  getBadgeClass(stage: string): string { return this.stageBadge[stage] ?? 'bg-secondary'; }
  getHeaderClass(stage: string): string { return this.stageHeader[stage] ?? 'bg-secondary text-white'; }
}