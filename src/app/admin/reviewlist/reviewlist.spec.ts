import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Reviewlist } from './reviewlist';

describe('Reviewlist', () => {
  let component: Reviewlist;
  let fixture: ComponentFixture<Reviewlist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reviewlist]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Reviewlist);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
