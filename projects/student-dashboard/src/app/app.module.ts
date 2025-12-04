import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppComponent } from './app.component';

// Auth
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';

// Student
import { StudentDashboardComponent } from './features/student/dashboard/student-dashboard.component';
import { ProfileViewComponent } from './features/student/profile-view/profile-view.component';
import { StudentProfileEditComponent } from './features/student/profile-edit/profile-edit.component';
import { NotificationComponent } from './features/student/notification/notification.component';
import { RapportUploadComponent } from './features/student/rapport-upload/rapport-upload.component';
import { RapportViewComponent } from './features/student/rapport-view/rapport-view.component';

import { AuthInterceptor } from './core/interceptors/auth.interceptor';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: StudentDashboardComponent },
  { path: '**', redirectTo: 'login' },
];

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    StudentDashboardComponent,
    // new student feature components
    ProfileViewComponent,
    StudentProfileEditComponent,
    NotificationComponent,
    RapportUploadComponent,
    RapportViewComponent,
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,          // for ngModel etc. if needed
    ReactiveFormsModule,  // for [formGroup]
    RouterModule.forRoot(routes),
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true,
    },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
