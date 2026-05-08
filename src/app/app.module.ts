import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';

import { ColorBoxComponent } from './components/color-box/color-box.component';
import { ColorButtonComponent } from './components/color-button/color-button.component';

@NgModule({
  declarations: [
    AppComponent,
    ColorBoxComponent,
    ColorButtonComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})

export class AppModule { }