import { Component, OnInit } from '@angular/core';
import { NotifyService } from 'src/services/notify.service';

@Component({
  selector: 'app-notificacao',
  templateUrl: './notificacao.component.html',
  styleUrls: ['./notificacao.component.scss'],
})
export class NotificacaoComponent implements OnInit {
  counteudoMensagem: string;
  data: any[] = [];
  constructor(private nf: NotifyService) {
    this.getDataInitialValue();
    this.getMessage();
  }

  ngOnInit(): void {}

  send() {
    this.nf.send(this.counteudoMensagem).then((res) => {});
  }

  getMessage() {
    this.nf.getAsyncData().subscribe((s) => {
      this.data = JSON.parse(s);
    });
  }

  getDataInitialValue() {
    this.nf.getData().then((res) => {
      this.data = res;
    });
  }
}
