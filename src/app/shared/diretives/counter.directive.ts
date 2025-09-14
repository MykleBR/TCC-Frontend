import { Directive, OnChanges, OnDestroy, Input, Output, EventEmitter, OnInit } from '@angular/core'
import { Subject, Subscription, timer, Observable } from 'rxjs'
import { switchMap, take, tap } from 'rxjs/operators'

@Directive({
  selector: '[counter]',
})
export class CounterDirective implements OnInit, OnChanges, OnDestroy {
  private _counterSource$ = new Subject<any>()
  private _subscription = Subscription.EMPTY

  @Input() counter: number
  @Input() interval = 1000
  @Input() reinit: Observable<any>
  @Output() value = new EventEmitter<number>()
  @Output() done = new EventEmitter<number>()

  ngOnInit() {
    if (this.reinit) this.reinit.subscribe(() => this.ngOnChanges())
  }

  ngOnChanges() {
    this.reload()
    this._counterSource$.next({ count: this.counter, interval: this.interval })
  }

  reload() {
    this._subscription.unsubscribe()
    this._subscription = this._counterSource$
      .pipe(
        switchMap(({ interval, count }) =>
          timer(0, interval).pipe(
            take(count),
            tap(() => this.value.emit(--count)),
            tap(() => (!count ? this.done.emit() : null))
          )
        )
      )
      .subscribe()
  }

  ngOnDestroy() {
    this._subscription.unsubscribe()
  }
}
