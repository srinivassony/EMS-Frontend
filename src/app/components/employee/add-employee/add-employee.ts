import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeForm } from '../../../common-components/employee-form/employee-form';
import { Card } from '../../../common-components/card/card';
@Component({
  selector: 'app-add-employee',
  imports: [CommonModule, EmployeeForm, Card],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css',
})
export class AddEmployee {

  title = "Add New Employee"
  description = "Add a new employee to your organisation by entering their personal details, contact information, and professional information. Ensure all required fields are completed accurately to maintain up-to-date employee records."

  subTitle = "Fill in the employee details below to create a new employee profile."
}
