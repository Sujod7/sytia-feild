import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MinefieldEdit } from './minefield-edit';

describe('MinefieldEdit', () => {
  let component: MinefieldEdit;
  let fixture: ComponentFixture<MinefieldEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MinefieldEdit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MinefieldEdit);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
