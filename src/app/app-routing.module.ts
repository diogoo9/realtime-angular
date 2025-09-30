import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { NotificacaoComponent } from './modules/notificacao/notificacao.component';

const routes: Routes = [
  {
    path: '',
    component: NotificacaoComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
