import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Socket } from 'ngx-socket-io';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class NotifyService {
  route = 'http://localhost:3000/notificacao';

  constructor(private http: HttpClient, private socket: Socket) {
    this.getData();
  }

  send(counteudoMensagem: any) {
    return this.http.post(this.route, { counteudoMensagem }).toPromise();
  }

  getAsyncData(): Observable<string> {
    return this.socket.fromEvent('mensagem');
  }

  getData(): Promise<any> {
    return this.http.get(this.route).toPromise();
  }
}
