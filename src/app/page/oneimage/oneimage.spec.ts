import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Oneimage } from './oneimage';

describe('Oneimage', () => {
  let component: Oneimage;
  let fixture: ComponentFixture<Oneimage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Oneimage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Oneimage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
