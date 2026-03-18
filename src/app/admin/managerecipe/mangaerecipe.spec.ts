import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mangaerecipe } from './mangaerecipe';

describe('Mangaerecipe', () => {
  let component: Mangaerecipe;
  let fixture: ComponentFixture<Mangaerecipe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mangaerecipe]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Mangaerecipe);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
