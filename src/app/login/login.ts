import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  nombre: string = 'Gina';
  contrasenia: string = 'Gs123456789';

  login() {
    if (this.nombre === 'Gina' && this.contrasenia === 'Gs123456789') {
      console.log('Bienvenida' + this.nombre);
    }
    console.log('El usuario no existe')
  }
}
