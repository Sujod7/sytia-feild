import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MinefieldAdd } from './minefield-add';

describe('MinefieldAdd', () => {
  let component: MinefieldAdd;
  let fixture: ComponentFixture<MinefieldAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MinefieldAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MinefieldAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
