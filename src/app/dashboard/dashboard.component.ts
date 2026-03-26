import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { CountryService } from '../graphql/country.service';
import type { Country } from '../graphql/country.types';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  private readonly countryService = inject(CountryService);

  readonly searchTerm = signal('');
  readonly allCountries = signal<Country[]>([]);
  readonly loading = signal(true);

  readonly filteredCountries = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    if (!term) {
      return this.allCountries();
    }
    return this.allCountries().filter(
      (c) =>
        c.name.toLowerCase().includes(term) ||
        (c.capital?.toLowerCase().includes(term) ?? false) ||
        c.code.toLowerCase().includes(term),
    );
  });

  readonly stats = computed(() => {
    const total = this.allCountries().length;
    const shown = this.filteredCountries().length;
    const withCapital = this.allCountries().filter((c) => !!c.capital?.trim()).length;
    return { total, shown, withCapital };
  });

  constructor() {
    this.countryService
      .watchCountriesQuery()
      .valueChanges.pipe(takeUntilDestroyed())
      .subscribe((result) => {
        this.loading.set(result.loading);
        if (result.data?.countries) {
          this.allCountries.set(result.data.countries as Country[]);
        }
      });
  }

  updateSearch(value: string): void {
    this.searchTerm.set(value);
  }
}
