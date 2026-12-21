import { Component, DestroyRef, OnInit, signal } from '@angular/core';
import { ChargersService } from '../chargers-service';
import { Chargerstore } from '../../../ChargersStore';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Charger } from '../charger.model';
import { catchError, combineLatest, debounceTime, distinctUntilChanged, finalize, interval, map, of, startWith, switchMap, tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { AppAvailableBadge } from '../../shared/app-available-badge';

@Component({
  imports: [ReactiveFormsModule,RouterLink,AppAvailableBadge],
  selector: 'app-list',
  styleUrl: './list.scss',
  templateUrl: './list.html',
})
export class List implements OnInit {
   searchControl!: FormControl<string>;
  connectorControl!: FormControl<string>;
   chargers=signal<Charger[]>([])
  loading=signal(false)
  error=signal('')
  constructor(private service:ChargersService,private store:Chargerstore,private destroyRef:DestroyRef){}
  ngOnInit(): void {
    this.searchControl=new FormControl('',{nonNullable:true})
  this.connectorControl=new FormControl(this.store.preferredConnector(),{nonNullable:true})
  const search$=this.searchControl.valueChanges.pipe(
    map(value=>value.trim()),
    debounceTime(300),
    distinctUntilChanged(),
    startWith(this.searchControl.value.trim())
  )
  const connect$ = this.connectorControl.valueChanges.pipe(
  startWith(this.connectorControl.value),
  distinctUntilChanged()
);
   combineLatest([search$, connect$]).pipe(
    switchMap(([term, connector]) =>
      interval(30000).pipe(
        startWith(0),
        switchMap(() => {
          this.loading.set(true);
          this.error.set('');

          return this.service.search$(term, connector).pipe(
            catchError(() => {
              this.error.set('Search failed. Is the server running?');
              return of([]);
            }),
            finalize(() => this.loading.set(false))
          );
        })
      )
    ),
    takeUntilDestroyed(this.destroyRef)
  ).subscribe(result => {
    this.chargers.set(result);
  });
}
  
}
