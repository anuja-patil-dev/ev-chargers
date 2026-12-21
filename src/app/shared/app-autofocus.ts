import { ElementIdentifier } from '@angular/compiler';
import { AfterViewInit, Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appAppAutofocus]',
})
export class AppAutofocus implements AfterViewInit {
  constructor(private el:ElementRef){}
  ngAfterViewInit(): void {
    this.el.nativeElement.focus()
  }
}
