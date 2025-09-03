import { Component, OnInit } from '@angular/core';
import { Usuario, UsuariosServicesService } from '../../core/usuarios-services.service';

@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.scss']
})
export class UsuariosComponent implements OnInit{
  usuarios: Usuario[] = [];
  cargando = true;

  constructor(private UsuariosServicesService: UsuariosServicesService) {}

  ngOnInit(): void {
    this.UsuariosServicesService.obtenerUsuarios().subscribe(data => {
      // Simulamos un retardo de 5 segundos
      setTimeout(() => {
        this.usuarios = data;
        this.cargando = false;
      }, 5000);
    });
  }
}
