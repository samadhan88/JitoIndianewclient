
// broadcast.service.ts
import { Injectable } from '@angular/core';
import { Subject, Observable, filter, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BroadcastService {
  private eventSubject = new Subject<any>();

  broadcast(event: string, data: any) {
    this.eventSubject.next({ event, data });
  }

  on(event: string): Observable<any> {
    return this.eventSubject.asObservable().pipe(
      filter((e) => e.event === event),
      map((e) => e.data)
    );
  }
}
