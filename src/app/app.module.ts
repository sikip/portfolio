import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SidbareComponent } from './sidbare/sidbare.component';
import { SidminiComponent } from './sidmini/sidmini.component';
import { HomeComponent } from './home/home.component';
import { AboutemeComponent } from './abouteme/abouteme.component';
import { ResumeComponent } from './resume/resume.component';
import { ContactComponent } from './contact/contact.component';
import { LoaderComponent } from './loader/loader.component';
import { ButtonComponent } from './button/button.component';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { PortfolioComponent } from './portfolio/portfolio.component';


@NgModule({
  declarations: [
    AppComponent,
    SidbareComponent,
    SidminiComponent,
    HomeComponent,
    AboutemeComponent,
    ResumeComponent,
    ContactComponent,
    LoaderComponent,
    ButtonComponent,
    PortfolioComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    BrowserModule.withServerTransition({ appId: 'portfolio' }),
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
