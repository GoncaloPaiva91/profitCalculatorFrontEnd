import { Component, Input, NO_ERRORS_SCHEMA } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { CommonModule, CurrencyPipe } from '@angular/common';


@Component({
  selector: 'app-shipment-list',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, MatTableModule],
  templateUrl: './shipment-list.component.html',
  styleUrl: './shipment-list.component.scss',
  schemas: [NO_ERRORS_SCHEMA],
})
export class ShipmentListComponent {

  Columns: string[] = ['Income', 'Total Costs', 'Profit or Loss'];
  tableData: any[] = [];
  @Input() data: any;

}
