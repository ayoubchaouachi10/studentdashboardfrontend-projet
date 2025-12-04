import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AdminLayoutComponent } from './features/layout/admin-layout/admin-layout.component';
import { StudentsListComponent } from './features/students/students-list/students-list.component';

@NgModule({
  declarations: [
    AppComponent,
    AdminLayoutComponent,
    StudentsListComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
