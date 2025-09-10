import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MinefieldsList } from './minefields-list';

describe('MinefieldsList', () => {
  let component: MinefieldsList;
  let fixture: ComponentFixture<MinefieldsList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MinefieldsList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MinefieldsList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
