import { Component, inject } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faCircleQuestion,
  faUsers,
  IconDefinition,
  faCalendarCheck,
  faPlane,
  faFileInvoice,
  faUser,
  faCalendarDays,
  faBullhorn,
  faArrowRightLong,
  faCoins,
  faAddressCard,
  faGear,
  faUserShield,
  faBuilding,
  faUserLock,
  faChartLine,
  faClipboardList
} from '@fortawesome/free-solid-svg-icons';
import { CommonModule, } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-select-role',
  imports: [FontAwesomeModule, CommonModule],
  templateUrl: './select-role.html',
  styleUrl: './select-role.css',
})
export class SelectRole {
  faCircleQuestion: IconDefinition = faCircleQuestion
  faUsers: IconDefinition = faUsers
  caption: string = "employee management system"
  subCaption: string = "select your portal to continue"
  router = inject(Router)

  cardParams: {
    image: string,
    mainIcon: IconDefinition,
    text: string,
    subText: string,
    features: { icon: IconDefinition, name: string }[][],
    buttonName: string,
    buttonIcon: IconDefinition,
    buttonBgColor: string,
    iconColor: string,
    iconBgColor: string,
    role: string,
  }[] = [{
    image: "images/employee-cardImage.png",
    mainIcon: faUsers,
    text: "Employee portal",
    subText: `Access your personal employment information and
                        manage day-to-day activities.`,
    features: [
      [
        { icon: faCalendarCheck, name: 'My Attendance' },
        { icon: faPlane, name: 'My Leave' },
        { icon: faFileInvoice, name: 'My Payslips' },
      ],
      [
        { icon: faUser, name: 'My Profile' },
        { icon: faCalendarDays, name: 'Holiday Calendar' },
        { icon: faBullhorn, name: 'Announcements' },
      ]
    ],
    buttonName: "Continue as Employee",
    buttonIcon: faArrowRightLong,
    buttonBgColor: 'bg-blue-600',
    iconColor: "text-blue-500",
    iconBgColor: "text-blue-500 bg-sky-200",
    role: 'emp'
  },
  {
    image: "images/hr-cardImage.png",
    mainIcon: faUsers,
    text: "hr portal",
    subText: `Manage employees, approvals, payroll and organization operations`,
    features: [
      [
        { icon: faUsers, name: 'Employee management' },
        { icon: faCoins, name: 'payroll & compensation' },
        { icon: faChartLine, name: 'Reports & Analytics' },
      ],
      [
        { icon: faCalendarDays, name: 'Leave approvals' },
        { icon: faAddressCard, name: 'Onboardling & offboarding' },
        { icon: faGear, name: 'System settings' },
      ]
    ],
    buttonName: "Continue as HR",
    buttonIcon: faArrowRightLong,
    buttonBgColor: 'bg-green-600',
    iconColor: "text-green-500",
    iconBgColor: "text-green-500 bg-green-200",
    role: 'hr'
  },
  {
    image: "images/admin-cardImage.png",
    mainIcon: faUserShield,
    text: "Admin Portal",
    subText: `Manage users, roles, permissions and overall system configurations`,
    features: [
      [
        { icon: faUsers, name: 'User management' },
        { icon: faBuilding, name: 'Department management' },
        { icon: faUserLock, name: 'Roles & permissions' },
      ],
      [
        { icon: faChartLine, name: 'Reports & Analytics' },
        { icon: faClipboardList, name: 'Audit logs' },
        { icon: faGear, name: 'System settings' },
      ]
    ],
    buttonName: "Continue as Admin",
    buttonIcon: faArrowRightLong,
    buttonBgColor: 'bg-purple-600',
    iconColor: "text-purple-500",
    iconBgColor: "text-purple-500 bg-purple-200",
    role: 'admin'
  }]

  redirectPage(role: string): void {

    const allowedRoles = ['admin', 'emp', 'hr'];

    if (!allowedRoles.includes(role)) {
      return;
    }

    this.router.navigate([`/${role}/sign-in`]);
  }
}
