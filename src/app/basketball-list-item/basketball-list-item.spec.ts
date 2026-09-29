import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BasketballListItem } from './basketball-list-item';

describe('BasketballListItem', () => {
  let component: BasketballListItem;
  let fixture: ComponentFixture<BasketballListItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BasketballListItem],
    }).compileComponents();

    fixture = TestBed.createComponent(BasketballListItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
