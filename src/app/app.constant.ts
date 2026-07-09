import {InjectionToken} from '@angular/core';

//токены для запросов
export const AUTH_URL_TOKEN = new InjectionToken<string>('url');
export const LOGIN_URL_TOKEN = new InjectionToken<string>('login url');
export const BIENIE_NAME_URL_TOKEN = new InjectionToken<string>('url');
export const BIENIE_DATA_URL_TOKEN = new InjectionToken<string>('url');
export const BIENIE_IZDELIE_URL_TOKEN = new InjectionToken<string>('url');
export const CALC_URL_TOKEN = new InjectionToken<string>('url');
export const REPORT_URL_TOKEN = new InjectionToken<string>('url');

//наименования куков (Cookie Values)
export const COOKIE_APP = 'bienie';
export const CV_LANGUAGE = 'language';
export const CV_ROLE = 'role';
export const CV_APP_VERSION = 'version';

//константы
export const DEFAULT_APP_VERSION = 'v.2.0.0';

export const DELAY_TIME = 300;

export const DEFAULT_PAGE_NUMBER = 0;
export const DEFAULT_PAGE_SIZE = 10;
export const DEFAULT_SORT_COLUMN = 'id';
export const DEFAULT_SORT_DIRECTION = 'desc';

export const DEFAULT_ATTENTION_LOGO_SIZE = 36;
export const DEFAULT_FOOTER_LOGO_SIZE = 16;

export const DEFAULT_LANGUAGE = 'ru';
export const LANGUAGE_LIST = [
  {name: 'ru', viewName: 'Русский'},
  {name: 'eng', viewName: 'English'}];

export const FIELD_NAME_BIENIE_IZDELIE = ['id','name', 'shifr'];
export const FIELD_NAME_BIENIE_NAME = ['id','engineNumber', 'izdeliename', 'izdelieshifr', 'date', 'username'];

export const A1 = 'a1';
export const C = 'c';

//перечисления
export enum UserRoleAuth {//поле user.role
  ADMIN = 'BIENIE_ADMIN',
  USER = 'BIENIE_USER',
  VIEW = 'BIENIE_VIEW',
}
export enum DialogMode {
  CREATE = 1,
  EDIT,
  DELETE,
  VIEW
}
export enum DialogResult {
  ACCEPT,
  CANCEL,
  EXIT,
  CONFIRM
}

export enum RadarColor {
  A1 = 'rgba(54, 162, 235)',
  C = 'rgba(90, 50, 200)',
  RESULT = 'rgba(50, 200, 90)'
}






