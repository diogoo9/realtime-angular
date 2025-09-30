import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificacaoComponent } from './notificacao/notificacao.component';

import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { SocketIoModule } from 'ngx-socket-io';

@NgModule({
  declarations: [NotificacaoComponent],
  imports: [
    CommonModule,
    MatInputModule,
    MatButtonModule,
    FormsModule,
    MatCardModule,
    SocketIoModule.forRoot({ url: 'http://localhost:3000', options: {} }),
  ],
})
export class NotificaçãoModule {}
