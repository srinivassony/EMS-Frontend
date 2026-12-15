import { Component } from '@angular/core';
import { SideNavbar } from '../side-navbar/side-navbar';
import { Navbar } from '../navbar/navbar';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterOutlet, SideNavbar, Navbar],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  // navbarToggle = viewChild(Navbar);

  sidebarCollapsed = false;

  toggleSidebar() {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  selectedLink: string = '/dashboard';

  receiveLinkData(data: any) {
    this.selectedLink = data;
  }
}
