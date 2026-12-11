import { Component, Input } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import {
  faHouse,
  faUsers,
} from '@fortawesome/free-solid-svg-icons';
@Component({
  selector: 'app-side-navbar',
  imports: [FontAwesomeModule],
  templateUrl: './side-navbar.html',
  styleUrl: './side-navbar.css',
})
export class SideNavbar {
  faHouse=faHouse;
  faUsers=faUsers;
 @Input() collapsed = false;

}
