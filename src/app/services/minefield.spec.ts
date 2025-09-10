import { TestBed } from '@angular/core/testing';

import { Minefield } from './minefield';

describe('Minefield', () => {
  let service: Minefield;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Minefield);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
