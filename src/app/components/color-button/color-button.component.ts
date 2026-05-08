import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-color-button',
  templateUrl: './color-button.component.html',
  styleUrls: ['./color-button.component.scss']
})

export class ColorButtonComponent {

  @Input() text = '';

  @Output() colorClick = new EventEmitter<string>();

  onClick() {
    this.colorClick.emit(this.text);
  }

}