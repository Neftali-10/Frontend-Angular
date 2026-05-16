import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Contacto } from './pages/contacto/contacto';
import { Destinos } from './pages/destinos/destinos';
import { Paquetes } from './pages/paquetes/paquetes';
import { Nosotros } from './pages/nosotros/nosotros';

export const routes: Routes = [
    {path:"",component:Home},
    {path:"destinos",component:Destinos},
    {path:"paquetes",component:Paquetes},
    {path:"nosotros",component:Nosotros},
    {path:"contacto",component:Contacto}
];
