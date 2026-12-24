import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { EmployeeService } from '../../service/employee-service';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faAngleDown
} from '@fortawesome/free-solid-svg-icons';
import { departments, designations, statuses } from '../../utils/const'
@Component({
  selector: 'app-employee-form',
  imports: [CommonModule, FontAwesomeModule],
  // providers: [EmployeeService],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})

export class EmployeeForm {

  // private employeeService = inject(EmployeeService);

  faAngleDown = faAngleDown

  employeeForm: { label: string, type: string, placeholder?: string, list?: string[] }[] = [
    {
      label: "Employee Name",
      type: "text",
      placeholder: "Enter the employee name"
    },
    {
      label: "Email",
      type: "email",
      placeholder: "xyz@gmail.com"
    },
    {
      label: "Department",
      type: "select",
      list: departments,
    },
    {
      label: "Designation",
      type: "select",
      list: designations
    },
    {
      label: "Joining Date",
      type: "date"
    },
    {
      label: "Status",
      type: "select",
      list: statuses
    }
  ]
}
