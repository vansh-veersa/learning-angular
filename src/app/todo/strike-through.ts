import { Directive, inject, input, ElementRef, effect } from '@angular/core';

@Directive({
  selector: '[appStrikeThrough]',
  standalone: false
})
export class StrikeThrough {
  appStrikeThrough = input(false);
  el = inject<ElementRef<HTMLElement>>(ElementRef);
  constructor() {
    effect(()=>{
      if(this.appStrikeThrough()){
        this.el.nativeElement.style.textDecoration = 'line-through';
      }else{
        this.el.nativeElement.style.textDecoration = 'none';
      }
    })
  }
}
