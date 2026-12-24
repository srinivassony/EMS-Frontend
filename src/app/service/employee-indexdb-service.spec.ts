import { TestBed } from '@angular/core/testing';

import { EmployeeIndexdbService } from '../service/employee-indexdb-service';

describe('EmployeeIndexdbService', () => {
  let service: EmployeeIndexdbService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EmployeeIndexdbService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
