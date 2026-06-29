import { TestBed } from '@angular/core/testing';

import { RelatoriosFinanceirosService } from './relatorios-financeiros.service';

describe('RelatoriosFinanceirosService', () => {
  let service: RelatoriosFinanceirosService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RelatoriosFinanceirosService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
