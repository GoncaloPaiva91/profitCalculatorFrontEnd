import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProfitDTO } from '../models/profit.model';

@Injectable({ providedIn: 'root' })

export class ProfitService {
  private apiUrl = 'http://localhost:8080/api/profit';

  constructor(private http: HttpClient) { }

     /**
   * Método AO SERVIÇO GET para obtenção dos dados profit ( calculo ), totalCost e Income
   */

  getProfit(shipmentId: number): Observable<ProfitDTO> { // 
    return this.http.get<ProfitDTO>(`${this.apiUrl}/history/${shipmentId}`);
  }

  /**
   * Método AO SERVIÇO POST para envio dos dados profit, totalCost e Income , para calculo posterior
   */
  calculateAndSave(shipmentId: number, income: number, totalCost: number[]) {
    return this.http.post(`${this.apiUrl}/${shipmentId}/calculate`, { income, totalCost });
  }
}