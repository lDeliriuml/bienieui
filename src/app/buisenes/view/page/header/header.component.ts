import {Component, Input, OnInit} from '@angular/core';
import {DEFAULT_APP_VERSION, DEFAULT_ATTENTION_LOGO_SIZE} from "../../../../app.constant";
import {OpenDialogService} from "../../../data/service/Optionalservice/open-dialog.service";
import {EventsService} from "../../../data/service/Optionalservice/events.service";
import {Role, User} from "../../../../auth/service/auth.service";
import {FileAction} from '../../../../util/FileAction';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  readonly attentionLogoSize: number = DEFAULT_ATTENTION_LOGO_SIZE;
  readonly defaultAppVersion = DEFAULT_APP_VERSION;
  currentUser: User;
  currentLanguage: string;
  currentRole: Role;
  showNewsAttention: boolean;

  @Input()
  currentAppRoleList: Role[];

  constructor(private openDialogService: OpenDialogService,
              private eventsService: EventsService) {
  }

  ngOnInit(): void {
    this._getCurrentUser();
    this._changeLanguage();
    this._changeRole();
    this._changeAppVersion();
  }

  //подписка на получение пользователя
  _getCurrentUser() {
    this.eventsService.currentUser$.subscribe(currentUser => {
      if (currentUser) this.currentUser = currentUser;
    });
  }

  //подписка на смену языка
  _changeLanguage() {
    this.eventsService.currentLanguage$.subscribe(currentLanguage => {
      if (currentLanguage) this.currentLanguage = currentLanguage;
    });
  }

  //подписка на смену роли
  _changeRole() {
    this.eventsService.currentRole$.subscribe(currentRole => {
      if (currentRole) this.currentRole = currentRole;
    });
  }

  //подписка на версию приложения
  _changeAppVersion() {
    this.eventsService.currentAppVersion$.subscribe(currentVersion => {
      if (currentVersion) this.showNewsAttention = currentVersion != this.defaultAppVersion;
    });
  }

  //получение названия роли
  getRoleViewName(role: Role): string {
    return role.viewName.split(':').pop();
  }

  //выбор роли из списка
  onClickSelectRole(event: any): void {
    this.eventsService.changeRole(this.currentAppRoleList.find(role => role.name === event.target.value));
  }

  //смена пользователя
  onClickChangeUser() {
    this.eventsService.logout();
  }

  //новости
  onClickNews(): void {
    this.openDialogService.openNewsDialog().closed.subscribe(resultNewsDialog => {
      this.eventsService.changeAppVersion(DEFAULT_APP_VERSION);
    });
  }

  //настройки
  onClickSettings(): void {
    this.openDialogService.openSettingsDialog();
  }

  //справочной информации
  onClickInstruction(): void {
    FileAction.openPdfFileOnNewTabFromAssets('assets/instruction bienie.pdf');
  }

  //информация о приложении
  onClickAbout(): void {
    this.openDialogService.openInformationDialog('О приложении',
      'Будет информация об изпользованных, при разработке приложении, сайтов и технологиях')
    // this.openDialogService.openAboutDialog();
  }

  //закрыть приложение
  onClickLogout(): void {
    this.eventsService.logout();
  }
}
