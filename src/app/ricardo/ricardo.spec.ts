import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ricardo } from './ricardo';

describe('Ricardo', () => {
  let component: Ricardo;
  let fixture: ComponentFixture<Ricardo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ricardo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ricardo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
