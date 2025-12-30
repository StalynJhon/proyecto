import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-crud',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './crud.component.html',
  styleUrl: './crud.component.css'
})
export class CrudComponent {

  usuarios: any[] = [];

  usuario = {
    id: 0,
    nombre: '',
    email: '',
    rol: ''
  };

  editando: boolean = false;

  guardar() {
    if (this.editando) {
      const index = this.usuarios.findIndex(u => u.id === this.usuario.id);
      this.usuarios[index] = { ...this.usuario };
      this.editando = false;
    } else {
      this.usuario.id = Date.now();
      this.usuarios.push({ ...this.usuario });
    }
    this.limpiar();
  }

  editar(usuario: any) {
    this.usuario = { ...usuario };
    this.editando = true;
  }

  eliminar(id: number) {
    this.usuarios = this.usuarios.filter(u => u.id !== id);
  }

  limpiar() {
    this.usuario = {
      id: 0,
      nombre: '',
      email: '',
      rol: ''
    };
  }
}
