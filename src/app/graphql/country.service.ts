import { Injectable, inject } from '@angular/core';
import { Apollo, gql } from 'apollo-angular';

import type { Country } from './country.types';

export const COUNTRIES_QUERY = gql`
  query GetCountries {
    countries {
      name
      code
      capital
      currency
      emoji
    }
  }
`;

@Injectable({ providedIn: 'root' })
export class CountryService {
  private readonly apollo = inject(Apollo);

  watchCountriesQuery() {
    return this.apollo.watchQuery<{ countries: Country[] }>({
      query: COUNTRIES_QUERY,
    });
  }
}
