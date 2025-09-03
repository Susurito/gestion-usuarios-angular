import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  @ViewChild('topNav') topNav!: ElementRef;

  closeMenu(): void {
    const nav = this.topNav.nativeElement;
    if (nav.classList.contains('show')) {
      nav.classList.remove('show');
    }
  }
}
