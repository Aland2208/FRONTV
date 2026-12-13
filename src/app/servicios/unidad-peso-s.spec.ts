import { TestBed } from '@angular/core/testing';

import { UnidadPesoS } from './unidad-peso-s';

describe('UnidadPesoS', () => {
  let service: UnidadPesoS;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UnidadPesoS);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
