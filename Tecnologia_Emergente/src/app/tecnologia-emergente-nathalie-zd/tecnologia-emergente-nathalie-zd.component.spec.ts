import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TecnologiaEmergenteNathalieZDComponent } from './tecnologia-emergente-nathalie-zd.component';

describe('TecnologiaEmergenteNathalieZDComponent', () => {
  let component: TecnologiaEmergenteNathalieZDComponent;
  let fixture: ComponentFixture<TecnologiaEmergenteNathalieZDComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TecnologiaEmergenteNathalieZDComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TecnologiaEmergenteNathalieZDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
