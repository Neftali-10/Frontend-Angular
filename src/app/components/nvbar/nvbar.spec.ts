import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nvbar } from './nvbar';

describe('Nvbar', () => {
  let component: Nvbar;
  let fixture: ComponentFixture<Nvbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nvbar],
    }).compileComponents();

    fixture = TestBed.createComponent(Nvbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
