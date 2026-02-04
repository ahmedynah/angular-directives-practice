import { Directive, ElementRef, inject, input } from '@angular/core';

@Directive({
  selector: 'a[appSafeLink]',
  standalone: true,
  host: {
    '(click)': 'onConfirmClick($event)'
  }
})
export class SafeLinkDirective {
  ele = inject(ElementRef);
  from = input.required<string>();
  constructor() { }
  onConfirmClick(event: Event) {
    const wantToNavigate = confirm('Are you sure you want to leave this page?');
    if (!wantToNavigate) {
      event.preventDefault();
      return;
    }

    const address = this.ele.nativeElement.href;
    this.ele.nativeElement.href =
      address + (address.includes('?') ? '&' : '?') + 'from=' + this.from();
  }
}