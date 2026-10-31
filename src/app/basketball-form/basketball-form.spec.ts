import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BasketballForm } from './basketball-form';

describe('BasketballForm', () => {
  let component: BasketballForm;
  let fixture: ComponentFixture<BasketballForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BasketballForm],
    }).compileComponents();

    fixture = TestBed.createComponent(BasketballForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
