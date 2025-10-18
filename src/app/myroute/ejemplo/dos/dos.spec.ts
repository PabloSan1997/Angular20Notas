import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dos } from './dos';

describe('Dos', () => {
  let component: Dos;
  let fixture: ComponentFixture<Dos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Dos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
