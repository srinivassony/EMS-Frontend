import { Component, EventEmitter, Output } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import {
  faBars,
  faUser,
  faCircleUser
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-navbar',
  imports: [FontAwesomeModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  faBars = faBars;
  faCircleUser = faCircleUser;


  @Output() toggleSidebar = new EventEmitter<void>();

  dropdownOpen = false;

}
