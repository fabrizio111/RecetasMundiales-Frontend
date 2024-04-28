/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { CulturaService } from './cultura.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('Service: Cultura', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CulturaService]
    });
  });

  it('should ...', inject([CulturaService], (service: CulturaService) => {
    expect(service).toBeTruthy();
  }));
});
