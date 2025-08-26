// shell-rimac/src/app/app.component.ts
import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'Rimac Seguros';
  menuOpen = false;
  isScrolled = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  ngOnInit(): void {
    this.applyRimacTheme();
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  private applyRimacTheme(): void {
    const root = document.documentElement;
    root.style.setProperty('--primary-color', '#EF3340');
    root.style.setProperty('--secondary-color', '#B71C1C');
  }
}