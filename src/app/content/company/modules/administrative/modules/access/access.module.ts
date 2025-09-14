// src/app/content/company/modules/admin/modules/access/access.module.ts
import { NgModule } from '@angular/core';
import { IndexComponent } from './pages/index/index.component';
import { CoreModule } from 'src/app/core/core.module';
import { AccessRoutes } from './access.routing';
import { UsersComponent } from './pages/users/users.component';
import { GroupsComponent } from './pages/groups/groups.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { UserEditorComponent } from './components/user-editor/user-editor.component';
import { GroupEditorComponent } from './components/group-editor/group-editor.component';
// NG-ZORRO MODULES
import { NzTabsModule } from 'ng-zorro-antd/tabs';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzCollapseModule } from 'ng-zorro-antd/collapse';
import { NzSwitchModule } from 'ng-zorro-antd/switch';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';

@NgModule({
  declarations: [
    IndexComponent,
    UsersComponent,
    GroupsComponent,
    UserEditorComponent,
    GroupEditorComponent,
  ],
  imports: [
    CoreModule,
    AccessRoutes,
    SharedModule,
    NzCheckboxModule,
    NzCollapseModule,
    NzMenuModule,
    NzRadioModule,
    NzSwitchModule,
    NzTagModule,
    NzTabsModule,
    NzSpinModule,
    NzSelectModule,
    NzFormModule,
    NzInputModule,
    NzButtonModule,
    NzIconModule,
  ],
})
export class AccessModule {}
