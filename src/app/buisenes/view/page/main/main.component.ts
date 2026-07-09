import {Component, OnInit} from '@angular/core';
import {TranslateService} from "@ngx-translate/core";
import {AuthService, Role, User} from "../../../../auth/service/auth.service";
import {
  COOKIE_APP, CV_APP_VERSION, CV_LANGUAGE, CV_ROLE,
  DEFAULT_LANGUAGE,
  UserRoleAuth
} from "../../../../app.constant";
import {EventsService} from "../../../data/service/Optionalservice/events.service";
import {CookieConfig} from '../../../../util/CookieConfig';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.css'],
  host: {'class': "d-flex h-100 w-100 flex-column overflow-hidden", '(contextmenu)': "$event.preventDefault()"}
})
export class MainComponent implements OnInit {
  userCookieName: string;
  user: User;

  constructor(private authService: AuthService,
              private eventsService: EventsService,
              private translateService: TranslateService) {
  }

  ngOnInit(): void {
    this.authService.currentUser.subscribe(user => {
      //создаем юзверя и кидаем ему захардкоденый тип прав, для проверки работы
      this.user = new User();
      this.user.id = 1;
      this.user.firstName = 'нЕктО';
      this.user.lastName = 'нЕктОвич';
      this.user.username = 'нЕктО нЕктОвич';
      this.user.roleSet = [];
      this.user.roleSet.push(new Role(1, UserRoleAuth.ADMIN, 'Биение: Администратор'));
      this.user.roleSet.push(new Role(2, UserRoleAuth.USER, 'Биение: Пользователь'));
      this.user.roleSet.push(new Role(3, UserRoleAuth.VIEW, 'Биение: Просмотр'));

      // this.user = user;
      this.userCookieName = COOKIE_APP + ':' + this.user.id + this.user.firstName.toLowerCase() + this.user.lastName.toLowerCase()

      this._changeLanguage();
      this._changeRole();
      this._changeAppVersion();
      this._resetCookie();
      this._logout();

      this.eventsService.setCurrentUser(this.user);//передаем для рассылки во все места текущего пользователя

      this.initCookieValues();//инициализируем значения переменных из куков
    });
  }

  //инициализация переменных из куков
  initCookieValues(): void {
    let userCookieValuesParse = JSON.parse(CookieConfig.getCookie(this.userCookieName));
    if (!userCookieValuesParse) userCookieValuesParse = {};

    //инициализация начального языка приложения
    const languageCookie = userCookieValuesParse[CV_LANGUAGE];
    if (languageCookie) {
      this.eventsService.changeLanguage(languageCookie);
    } else {
      this.eventsService.changeLanguage(DEFAULT_LANGUAGE);
    }

    //инициализация начальной роли пользователя приложения
    const userRoleCookie = userCookieValuesParse[CV_ROLE];
    let userRole = null;
    if (userRoleCookie) userRole = this.getRoleList().find(role => {
      return role.name === userRoleCookie
    });
    if (userRole) {
      this.eventsService.changeRole(userRole);
    } else {
      this.eventsService.changeRole(this.getRoleList()[0]);
    }

    //инициализация версии приложения для отображения колокольчика уведомлений
    const versionCookie = userCookieValuesParse[CV_APP_VERSION];
    if (versionCookie) {
      this.eventsService.changeAppVersion(versionCookie);
    } else {
      this.eventsService.changeAppVersion('v.0.0.0');
    }
  }

  //подписка на смену языка
  _changeLanguage() {
    this.eventsService.currentLanguage$.subscribe(currentLanguage => {
      if (currentLanguage) {
        this.translateService.use(currentLanguage);
        CookieConfig.addValueCookie(this.userCookieName, JSON.stringify({[CV_LANGUAGE]: currentLanguage}));
      }
    });
  }

  //подписка на смену роли
  _changeRole() {
    this.eventsService.currentRole$.subscribe(currentRole => {
      if (currentRole)
        CookieConfig.addValueCookie(this.userCookieName, JSON.stringify({[CV_ROLE]: currentRole.name}));
    });
  }

  //подписка на версию приложения
  _changeAppVersion() {
    this.eventsService.currentAppVersion$.subscribe(currentVersion => {
      if (currentVersion)
        CookieConfig.addValueCookie(this.userCookieName, JSON.stringify({[CV_APP_VERSION]: currentVersion}));
    })
  }

  //подписка на сброс куков
  _resetCookie() {
    this.eventsService.resetCookie$.subscribe(resetCookie => {
      if (resetCookie) {
        CookieConfig.deleteCookie(this.userCookieName);
        this.initCookieValues();
      }
    })
  }

  //подписка на выход из приложения
  _logout() {
    this.eventsService.changeUser$.subscribe(changeUser => {
      if (changeUser) this.authService.logout();
    });
  }

  //получение списка доступных ролей пользователя для данного приложения
  getRoleList(): Role[] {
    let currentAppRoleList = [];
    Object.keys(UserRoleAuth).forEach(key => {
      this.user.roleSet.forEach(role => {
        if (UserRoleAuth[key] === role.name) currentAppRoleList.push(role);
      });
    });
    return currentAppRoleList;
  }


  //todo очень странное поведение округления, иногда при отображении результата в карточе значение у
  // расчетов 33 и 555 в суммарном грузе округляется либо до 1 либо до 2 (831.6062)

  //todo разобраться с округлением пришедших значений в квадратики, вместо 0,02 бывает 0.019999999
}
