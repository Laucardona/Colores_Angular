import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})

export class AppComponent {

  colorCaja = 'white';

  cambiarColor(color: string) {
    this.colorCaja = color;
  }

}