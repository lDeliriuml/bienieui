import {NgModule} from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import localeRu from '@angular/common/locales/ru'
import { AppComponent } from './app.component';
import { MainComponent } from './buisenes/view/page/main/main.component';
import { HeaderComponent } from './buisenes/view/page/header/header.component';
import { FooterComponent } from './buisenes/view/page/footer/footer.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import {TranslateLoader, TranslateModule} from "@ngx-translate/core";
import {HTTP_INTERCEPTORS, HttpBackend, HttpClientModule} from "@angular/common/http";
import {registerLocaleData} from "@angular/common";
import {MultiTranslateHttpLoader} from "ngx-translate-multi-http-loader";
import {environment} from 'src/environments/environment';
import { BodyComponent } from './buisenes/view/page/body/body.component';
import {AUTH_URL_TOKEN, LOGIN_URL_TOKEN} from "./auth/service/auth.service";
import { InformationDialogComponent } from './buisenes/view/dialog/information-dialog/information-dialog.component';
import { SettingsDialogComponent } from './buisenes/view/dialog/settings-dialog/settings-dialog.component';
import { TableComponent } from './buisenes/view/page/table/table.component';
import {BIENIE_IZDELIE_URL_TOKEN, BIENIE_NAME_URL_TOKEN, CALC_URL_TOKEN, REPORT_URL_TOKEN} from "./app.constant";
import { BienieIzdelieDialogComponent } from './buisenes/view/dialog/bienie-izdelie-dialog/bienie-izdelie-dialog.component';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {NgApexchartsModule} from "ng-apexcharts";
import {MatDatepickerModule} from "@angular/material/datepicker";
import {MatNativeDateModule} from "@angular/material/core";
import { StatementDatePipe } from './util/statement-date.pipe';
import {AppRoutingModule} from './app-routing.module';
import {SpinnerComponent} from './auth/page/spinner/spinner.component';
import {RequestInterceptorService} from './auth/interceptor/request-interceptor.service';
import {SpinnerInterceptorService} from './auth/interceptor/spinner-interceptor.service';
import { TablePaginatorComponent } from './buisenes/view/page/table-paginator/table-paginator.component';
import { CalculateHistoryComponent } from './buisenes/view/page/calculate-history/calculate-history.component';
import { ViewBienieResultComponent } from './buisenes/view/page/view-bienie-result/view-bienie-result.component';
import { RoundPipe } from './util/Round.pipe';
import { CalculateComponent } from './buisenes/view/page/calculate/calculate.component';
import { SquareInputComponent } from './buisenes/view/page/square-input/square-input.component';
import { RadarChartResultComponent } from './buisenes/view/page/radar-chart-result/radar-chart-result.component';
import { RadarChartComponent } from './buisenes/view/page/radar-chart/radar-chart.component';
import {NgChartsModule} from 'ng2-charts';
import { NewsDialogComponent } from './buisenes/view/dialog/news-dialog/news-dialog.component';
import {AccessDeniedComponent} from './auth/page/access-denied/access-denied.component';

registerLocaleData(localeRu)
function HttpLoaderFactory(httpClient: HttpBackend): MultiTranslateHttpLoader {
  return new MultiTranslateHttpLoader(httpClient, [
    {prefix: environment.frontendURL + '/assets/i18n/', suffix: '.json'}
  ]);
}


@NgModule({
  declarations: [
    AppComponent,
    SpinnerComponent,
    MainComponent,
    HeaderComponent,
    FooterComponent,
    BodyComponent,
    CalculateHistoryComponent,
    CalculateComponent,
    SquareInputComponent,
    ViewBienieResultComponent,
    TableComponent,
    TablePaginatorComponent,
    RadarChartResultComponent,
    RadarChartComponent,
    AccessDeniedComponent,

    InformationDialogComponent,
    SettingsDialogComponent,
    BienieIzdelieDialogComponent,

    RoundPipe,



    StatementDatePipe,
          NewsDialogComponent
  ],
  imports: [
    AppRoutingModule, // модуль маршрутизации, созданный нами
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpBackend]
      }
    }),
    NgbModule,
    NgApexchartsModule,
    NgChartsModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  providers: [
    {provide: AUTH_URL_TOKEN, useValue: environment.authURL + '/auth'},
    {provide: LOGIN_URL_TOKEN, useValue: environment.loginUrl},
    {provide: BIENIE_NAME_URL_TOKEN, useValue: environment.backendURL + '/name'},
    {provide: BIENIE_IZDELIE_URL_TOKEN, useValue: environment.backendURL + '/izdelie'},
    {provide: CALC_URL_TOKEN, useValue: environment.backendURL + '/calc'},
    {provide: REPORT_URL_TOKEN, useValue: environment.backendURL + '/report'},

    {provide: HTTP_INTERCEPTORS, useClass: SpinnerInterceptorService, multi: true},
    {provide: HTTP_INTERCEPTORS, useClass: RequestInterceptorService, multi: true},
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
