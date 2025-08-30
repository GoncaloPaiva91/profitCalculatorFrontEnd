import { Component, Input, NO_ERRORS_SCHEMA } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProfitDTO } from '../../models/profit.model';
import { ProfitService } from '../../services/profit-calculator.service'
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { ShipmentListComponent } from '../shipment-list/shipment-list.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { concatMap, finalize } from 'rxjs/operators';

interface Shipment {
  id: string;
}

@Component({
  selector: 'app-profit-form',
  standalone: true,
  templateUrl: './profit-form.component.html',
  imports: [CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    ShipmentListComponent,
    MatProgressSpinnerModule],
  styleUrl: './profit-form.component.scss',
  schemas: [NO_ERRORS_SCHEMA], // Permite ignorar erros de template (por exemplo: ngModel)
})
export class ProfitFormComponent {
  // Guarda o resultado do cálculo de lucro recebido do backend
  profitData: ProfitDTO | null = null;

  // Mensagem de erro (usada para mostrar no UI)
  error: string | null = null;

  // Lista de envios (shipments)
  shipments: any = [];

    // Valores introduzidos no formulário
  additionalCost: number = 0;
  cost: number = 0;
  income: number = 0;

  // Id do envio selecionado
  selectedShipmentId: number = 0;

  // Flags para mostrar loading no UI
  loadingOnChangedShipmentId: boolean = false;
  loadingOnAddShipmentValues: boolean = false;

  shipmentsId: Shipment[] = [ // TODO: get service for returning shipments id's;
    { id: '1' },
    { id: '2' },
    { id: '3' },
  ];

  constructor(private profitService: ProfitService) { }

   /**
   * Método chamado quando o utilizador muda o envio selecionado no dropdown.
   */

  onChanged(event: any) {
    this.selectedShipmentId = event.value; // aqui o attr selectedShipmentId vai ficar com o valor armazenado e usar para toda a aplicação
    this.getProfit(); 
  }

   /**
   * Envia novos valores (income e custos) para o backend
   * e, após sucesso, recalcula o lucro.
   */

  addShipmentValues(): void {
    if (!this.selectedShipmentId) {
      return;
    }

    // validações extras
    if (this.income < 0 || this.cost < 0 || this.additionalCost < 0) {
      window.alert('Valores não podem ser negativos');
      return;
    }

    const totalCost = [this.cost, this.additionalCost];
    this.loadingOnAddShipmentValues = true; // ativa loading de chama do serviço de cálculo e guarda
    this.profitService.calculateAndSave(this.selectedShipmentId, this.income, totalCost) // chamada do serviço de calculo com os parametros requeridos;
      .pipe(
        concatMap(() => this.profitService.getProfit(this.selectedShipmentId)), // uso do concat para calculo e chamada do get após sucesso do post !;
        finalize(() => this.loadingOnAddShipmentValues = false) // desativação do loading após fecho do obs
      ).subscribe({
        next: (data: ProfitDTO) => {
          this.profitData = data; // insere resposta vinda do serve para o attr data para posteriormente enviar para a tabela
          this.resetValues(); // func que reset valores do income/cost/additionalCost após seleçao e chamada do serviço;
        },
        error: () => {
          window.alert('Erro ao calcular');// ativa mensagem de erro NA UI
          this.resetValues(); // func que reset valores do income/cost/additionalCost após seleçao e chamada do serviço;
        }
      });
  }

    /**
   * Obtém o lucro do envio selecionado a partir do backend.
   */

  getProfit(): void {
    this.loadingOnChangedShipmentId = true; // ativa loading de chama do serviço do get de dados
    this.profitService.getProfit(this.selectedShipmentId)
      .pipe(
        finalize(() => this.loadingOnChangedShipmentId = false)  // desativa loading de chama do serviço de cálculo
      ).subscribe({
        next: (data: any) => {
          if (data) {
            this.profitData = data; // insere resposta vinda do serve para o attr data para posteriormente enviar para a tabela
          }
        },
        error: () => {
          this.profitData = null;
          this.error = 'Erro ao obter dados do lucro.'; // ativa mensagem de erro NA UI
          window.alert(this.error); // ativa mensagem de erro NA UI
          this.loadingOnChangedShipmentId = false; // desativa loading
        },
      });
  }

  /**
 * Reset dos campos do formulário para valores iniciais, após seleção!
 */

  resetValues(): void {
    this.additionalCost = 0;
    this.cost = 0;
    this.income = 0;
  }
}

