import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { Sidebar } from '../sidebar/sidebar';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-main',
  imports: [Header, Footer, Sidebar, RouterOutlet],
  // templateUrl: './main.html',
  styleUrl: './main.css',
  standalone: true,
  template: `
  
<app-header></app-header>
  <div id="layoutSidenav">
    <div id="layoutSidenav_nav">
  <app-sidebar></app-sidebar>
  </div>
 <div id="layoutSidenav_content">
            <main>
        <router-outlet></router-outlet>
<app-footer></app-footer>
 </main>
</div>
</div>
  `
})
export class Main {}
