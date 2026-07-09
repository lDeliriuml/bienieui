import { NgModule } from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {MainComponent} from './buisenes/view/page/main/main.component';
import {AccessDeniedComponent} from "./auth/page/access-denied/access-denied.component";

const routes: Routes = [
  // {path: '', component: MainComponent, canActivate: [RolesGuard],
  //   data: {
  //     allowedRoles: [UserRoleAuth.ADMIN,
  //                    UserRoleAuth.USER,
  //                    UserRoleAuth.VIEW] // для открытия этой страницы - у пользователя должна быть одна из этих ролей
  //   }},
  {path: '', component: MainComponent},
  {path: 'index', redirectTo: '', pathMatch: 'full'},
  {path: 'access-denied', component: AccessDeniedComponent},
  {path: '**', redirectTo: '/'}
]

@NgModule({
  declarations: [],
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
