import { Component } from '@angular/core'
import { NzModalService } from 'ng-zorro-antd/modal'
import { ErrorService } from 'src/app/core/services/utils/error.service'


@Component({
  selector: 'app-document-form',
  templateUrl: './document-form.component.html',
  styleUrl: './document-form.component.less',
  providers: [],
})
export class DocumentFormComponent {
  
  loading: { [key: string]: boolean } = {}

  constructor(
    private modalService: NzModalService,
    public errorService: ErrorService
  ) {
    
  }



  async loadData() {
    
  }
  
}
