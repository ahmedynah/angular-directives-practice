import { Directive, effect, inject, input, TemplateRef, ViewContainerRef } from '@angular/core';
import { AuthService } from './auth.service';

@Directive({
  selector: '[appAuth]',
  standalone: true
})
export class AuthDirective {

  userType = input.required<string>({ alias: 'appAuth' })
  authService = inject(AuthService)
  template = inject(TemplateRef)
  viewContainer = inject(ViewContainerRef)
  constructor() {
    effect(() => {
      if (this.authService.activePermission() === this.userType()) {
        this.viewContainer.createEmbeddedView(this.template)
      } else {
        this.viewContainer.clear()
      }
    })
  }
}
