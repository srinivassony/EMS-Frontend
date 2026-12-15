import { Component, Input, Output, EventEmitter } from '@angular/core';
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
import { RouterLink, RouterLinkActive } from '@angular/router';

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

  links: { link: string, icon: IconDefinition, path?: string, subLink?: { link: string, icon: IconDefinition, path: string }[] }[] = [
    {
      link: "Dashboard",
      icon: faHouse,
      path: "/dashboard"
    },
    {
      link: "Employee",
      icon: faUsers,
      subLink: [
        {
          link: 'add employee',
          icon: faUserPlus,
          path: "/add/employee"
        },
        {
          link: 'view employee',
          icon: faUsersBetweenLines,
          path: "/view/employee"
        },
      ]
    },
    {
      link: "Department",
      icon: faAddressBook,
      subLink: [
        {
          link: 'add department',
          icon: faUserPlus,
          path: "/dashboard"
        },
        {
          link: 'view department',
          icon: faUsersBetweenLines,
          path: "/dashboard"
        },
      ]
    }
  ]

  @Output() linkSelected = new EventEmitter<any>();

  sendLinkData(value: any) {
    this.linkSelected.emit(value.path);
  }

}
