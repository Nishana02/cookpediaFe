import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Downloadlist } from './downloadlist';

describe('Downloadlist', () => {
  let component: Downloadlist;
  let fixture: ComponentFixture<Downloadlist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Downloadlist]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Downloadlist);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
