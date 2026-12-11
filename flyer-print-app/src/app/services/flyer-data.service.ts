import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map, shareReplay } from 'rxjs';
import { MenuCategory, Product, Shop } from '../models/flyer.model';

@Injectable({ providedIn: 'root' })
export class FlyerDataService {
  private readonly http = inject(HttpClient);

  private readonly shop$: Observable<Shop> = this.http
    .get<Shop>('data/milano.json')
    .pipe(shareReplay(1));

  getShop(): Observable<Shop> {
    return this.shop$;
  }

  /** Flat lookup of every product across all categories, keyed by its menu code (e.g. "01", "35a"). */
  getProductsByCode(): Observable<Map<string, Product>> {
    return this.shop$.pipe(
      map((shop) => {
        const map = new Map<string, Product>();
        for (const category of shop.categories) {
          for (const product of category.products) {
            map.set(product.code, product);
          }
        }
        return map;
      }),
    );
  }

  getCategory(uniqueName: string): Observable<MenuCategory | undefined> {
    return this.shop$.pipe(
      map((shop) => shop.categories.find((c) => c.unique_name === uniqueName)),
    );
  }
}
