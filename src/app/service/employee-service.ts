import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  departments: string[] = [
    'Engineering',
    'Product',
    'Quality Assurance (QA)',
    'Human Resources (HR)',
    'Finance',
    'Operations',
    'Marketing',
    'Sales',
    'Information Technology (IT)',
    'Customer Support',
    'Administration'
  ];

  designations: string[] = [
    'Software Engineer',
    'Senior Software Engineer',
    'Technical Lead',
    'Engineering Manager',
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'QA Engineer',
    'HR Executive',
    'Project Manager',
    'Business Analyst',
    'Product Manager',
    'UI/UX Designer'
  ];

  statuses: string[] = [
    'Active',
    'Inactive',
    'On Leave',
    'Probation',
    'Notice Period'
  ];
}
