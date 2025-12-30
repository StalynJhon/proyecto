import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TicketService {

  private apiUrl = 'http://localhost:5000/tickets'; // ✅ puerto correcto

  constructor(private http: HttpClient) {}

  // 🔹 Historial por usuario
  obtenerTicketsPorUsuario(usuarioId: number): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.apiUrl}/usuario/${usuarioId}`
    );
  }

  // 🔹 Usar ticket
  usarTicket(idTicket: number): Observable<any> {
    return this.http.put(
      `${this.apiUrl}/usar/${idTicket}`,
      {}
    );
  }

  // 🔹 Cancelar ticket
  cancelarTicket(idTicket: number): Observable<any> {
    return this.http.put(
      `${this.apiUrl}/cancelar/${idTicket}`,
      {}
    );
  }

  // 🔹 Crear ticket (por si lo usas después)
  crearTicket(data: any): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/crear`,
      data
    );
  }
}
