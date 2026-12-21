import { Directive, ElementRef, HostBinding, Input, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[AppAvailableBadge]',
})
export class AppAvailableBadge implements OnChanges {
 
  constructor(private el:ElementRef){}
  @Input('AppAvailableBadge') isAvailable  =false;
   @HostBinding('class') classes = ''; 

   ngOnChanges(changes: SimpleChanges): void {
      this.classes = this.isAvailable ? 'badge text-bg-success' : 'badge text-bg-secondary';
   }
}
