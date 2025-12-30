import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TicketService } from '../historial.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-ticket-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './historial.component.html',
  styleUrls: ['./historial.component.css']
})
export class TicketHistoryComponent implements OnInit {

  tickets: any[] = [];
  cargando = true;

  constructor(private ticketService: TicketService) {}

  ngOnInit(): void {
    const usuarioId = 1; // luego lo sacas del token

    this.ticketService.obtenerTicketsPorUsuario(usuarioId).subscribe({
      next: (resp) => {
        this.tickets = resp;
        this.cargando = false;
      },
      error: () => {
        this.cargando = false;
        Swal.fire('Error', 'No se pudo cargar el historial de tickets', 'error');
      }
    });
  }

  usarTicket(idTicket: number) {
    Swal.fire({
      title: '¿Usar ticket?',
      text: 'Este ticket quedará como usado',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, usar',
      cancelButtonText: 'Cancelar'
    }).then(result => {
      if (result.isConfirmed) {
        this.ticketService.usarTicket(idTicket).subscribe({
          next: () => {
            Swal.fire('Listo', 'Ticket usado correctamente', 'success');
            this.actualizarEstado(idTicket, 'usado');
          },
          error: () => {
            Swal.fire('Error', 'No se pudo usar el ticket', 'error');
          }
        });
      }
    });
  }

  cancelarTicket(idTicket: number) {
    Swal.fire({
      title: '¿Cancelar ticket?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Sí, cancelar'
    }).then(result => {
      if (result.isConfirmed) {
        this.ticketService.cancelarTicket(idTicket).subscribe({
          next: () => {
            Swal.fire('Cancelado', 'Ticket cancelado', 'success');
            this.actualizarEstado(idTicket, 'cancelado');
          },
          error: () => {
            Swal.fire('Error', 'No se pudo cancelar el ticket', 'error');
          }
        });
      }
    });
  }

  private actualizarEstado(id: number, estado: string) {
    const ticket = this.tickets.find(t => t.idTicket === id);
    if (ticket) ticket.statusTicket = estado;
  }
}
