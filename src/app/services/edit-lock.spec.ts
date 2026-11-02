import { TestBed } from '@angular/core/testing';
import { EditLock } from './edit-lock';

describe('EditLock', () => {
  let service: EditLock;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EditLock);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
