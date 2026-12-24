import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Footer } from '../footer/footer';
import {
  faHouse,
  faUsers,
  faUserPlus,
  faUsersBetweenLines,
  faAddressBook,
  IconDefinition
} from '@fortawesome/free-solid-svg-icons';
import { CommonModule, } from '@angular/common';
import { RouterLink, RouterLinkActive, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-side-navbar',
  imports: [FontAwesomeModule, RouterLink, CommonModule, Footer, RouterLinkActive],
  templateUrl: './side-navbar.html',
  styleUrl: './side-navbar.css',
})
export class SideNavbar {
  @Input() collapsed = false;
  linkDropDown: string | null = null
  linksDropDownWidth = false
  route = inject(ActivatedRoute)
  role: string = ''

  ngOnInit(): void {
    this.role = this.route.snapshot.paramMap.get('role') ?? ''
  }

  get links(): { link: string, icon: IconDefinition, path?: string, subLink?: { link: string, icon: IconDefinition, path: string }[] }[] {
    const basePath = `/${this.role}`;

    return [
      {
        link: 'Dashboard',
        icon: faHouse,
        path: `${basePath}/dashboard`
      },
      {
        link: 'Employee',
        icon: faUsers,
        subLink: [
          ...(this.role === 'admin' || this.role === 'hr'
            ? [{
              link: 'Add Employee',
              icon: faUserPlus,
              path: `${basePath}/add/employee`
            }]
            : []),
          {
            link: 'View Employee',
            icon: faUsersBetweenLines,
            path: `${basePath}/view/employee`
          }
        ]
      }
    ]
  }

}
