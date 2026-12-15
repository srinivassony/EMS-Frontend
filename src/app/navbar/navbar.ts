import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Output,
  signal,
  inject,
  OnInit,
  DestroyRef,
  Input
} from '@angular/core';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import {
  faBars,
  faBell,
  faCircleUser
} from '@fortawesome/free-solid-svg-icons';

import { interval, startWith } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TimeFormatPipe } from '../pipes/time-format/time-format-pipe';
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule, TimeFormatPipe],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit {

  faBars = faBars;
  faCircleUser = faCircleUser;
  faBell = faBell;

  name = 'kuntukulangara srinivas';

  showName = this.name.trim().length > 0;

  profileList = ['My Profile', 'Settings', 'Logout'];

  profileDropDownWidth = this.profileList.length > 0;

  titlePage = 'Dashboard';
  subTitlePage = 'Welcome back, ';

  // Angular Signal
  time = signal<Date>(new Date());

  dropdownOpen = false;

  @Output() toggleSidebar = new EventEmitter<void>();

  @Input() selectedLink: any;
  // sideNavBarToggle: boolean = false;

  // funSideNavBarToggle() {
  //   this.sideNavBarToggle = !this.sideNavBarToggle;
  // }

  private destroyRef = inject(DestroyRef);

  ngOnInit(): void {

    interval(1000)
      .pipe(
        startWith(0),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        this.time.set(new Date());
      });

  }
}