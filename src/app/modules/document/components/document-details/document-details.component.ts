import { Component, OnChanges } from '@angular/core'
import PermissionLoaderComponent from 'src/app/shared/extends/permission-loader'
import { NzModalService } from 'ng-zorro-antd/modal'

@Component({
  selector: 'app-document-details',
  templateUrl: './document-details.component.html',
  styleUrl: './document-details.component.less',
})
export class DocumentDetailsComponent extends PermissionLoaderComponent {
  loading: { [key: string]: boolean } = {}

  constructor(
    private modalService: NzModalService
  ) {
    super()
  }

  async loadData() {
  }

}
