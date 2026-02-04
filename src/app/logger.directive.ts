import { Directive, ElementRef, HostListener, inject, input } from '@angular/core';

@Directive({
  selector: '[appLogger]',
  standalone: true
})
export class LoggerDirective {

  el = inject<ElementRef<HTMLElement>>(ElementRef<HTMLElement>)

  @HostListener('click') onClick() {
    console.log("Clicked!")
    console.log(this.el.nativeElement)
  }

  constructor() {
  }

}
