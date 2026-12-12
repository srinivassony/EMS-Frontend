import { Component, Input } from '@angular/core';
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
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-side-navbar',
  imports: [FontAwesomeModule, CommonModule, Footer],
  templateUrl: './side-navbar.html',
  styleUrl: './side-navbar.css',
})
export class SideNavbar {
  @Input() collapsed = false;
  linkDropDown: string | null = null
  linksDropDownWidth = false

  links: { link: string, icon: IconDefinition, subLink?: { link: string, icon: IconDefinition }[] }[] = [
    {
      link: "Dashboard",
      icon: faHouse
    },
    {
      link: "Employee",
      icon: faUsers,
      subLink: [
        {
          link: 'add employee',
          icon: faUserPlus
        },
        {
          link: 'view employee',
          icon: faUsersBetweenLines
        },
      ]
    },
    {
      link: "Department",
      icon: faAddressBook,
      subLink: [
        {
          link: 'add department',
          icon: faUserPlus
        },
        {
          link: 'view department',
          icon: faUsersBetweenLines
        },
      ]
    }
  ]

}
