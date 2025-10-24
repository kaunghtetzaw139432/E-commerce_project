import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ChangeService {
  private productCountSubject = new BehaviorSubject<number>(0);
  get productCount$(): Observable<number> {
    return this.productCountSubject.asObservable();
  }
  updateProductcount(count: number): void {
    this.productCountSubject.next(count);
  }
}
