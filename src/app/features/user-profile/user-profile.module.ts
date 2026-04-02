import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { ProfileViewComponent } from './components/profile-view/profile-view.component';
import { ProfileEditComponent } from './components/profile-edit/profile-edit.component';
import { UserService } from './services/user.service';

const routes: Routes = [
  { path: '', component: ProfileViewComponent },
  { path: 'edit', component: ProfileEditComponent }
];

@NgModule({
  declarations: [ProfileViewComponent, ProfileEditComponent],
  imports: [SharedModule, RouterModule.forChild(routes)],
  providers: [UserService]
})
export class UserProfileModule { }
