import { Component, EventEmitter, Input, NgZone, OnInit, Output } from '@angular/core'
import { LoginType } from 'src/app/shared/interfaces/auth/login'
import { NzSpinComponent } from 'ng-zorro-antd/spin'
import { EnvVars } from 'src/app/shared/utils/env-vars'
import { environment } from 'src/environments/environment'

declare let google: any

@Component({
  selector: 'app-google-auth',
  templateUrl: './google-auth.component.html',
  styleUrls: ['./google-auth.component.less'],
  imports: [NzSpinComponent],
  standalone: true,
})
export class GoogleAuthComponent implements OnInit {
  mode = EnvVars.get<LoginType>('mode')
  checked_user: any = {}

  loading: { [key: string]: boolean } = {}
  @Input() text: 'signin_with' | 'signup_with' | 'continue_with'
  @Output() handleCredentialResponse = new EventEmitter<any>()

  constructor(
    private ngzone: NgZone,
  ) {}

  ngOnInit(): void {
    setTimeout(() => {
      google.accounts.id.initialize({
        client_id: environment.google_client_id,
        callback: (response: any) => this.ngzone.run(() => this.handleCredentialResponse.emit(response)),
      })
      google.accounts.id.renderButton(document.getElementById('google-btn'), {
        theme: 'outline',
        size: 'medium',
        shape: 'rectangular',
        text: this.text,
      })
    }, 1000)
  }
}
