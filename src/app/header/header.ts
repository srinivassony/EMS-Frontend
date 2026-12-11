import { Component } from '@angular/core';
import { SideNavbar } from '../side-navbar/side-navbar';
import { Navbar } from '../navbar/navbar';

@Component({
  selector: 'app-header',
  imports: [SideNavbar,Navbar],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  sidebarCollapsed = false;

  toggleSidebar() {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }
}
