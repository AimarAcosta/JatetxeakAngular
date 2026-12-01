import { Routes } from '@angular/router';
import { JatetxeZerrenda } from './jatetxe-zerrenda/jatetxe-zerrenda';
import { JatetxeXehetasuna } from './jatetxe-xehetasuna/jatetxe-xehetasuna';

export const routes: Routes = [
  { path: '', component: JatetxeZerrenda },
  { path: 'xehetasuna/:id', component: JatetxeXehetasuna },
  { path: '**', redirectTo: '' },
];