import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InsertProducts } from './insert-products';

describe('InsertProducts', () => {
  let component: InsertProducts;
  let fixture: ComponentFixture<InsertProducts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InsertProducts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InsertProducts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
