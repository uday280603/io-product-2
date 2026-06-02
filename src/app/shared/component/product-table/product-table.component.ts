import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Iproduct } from '../../model/Iproduct';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-product-table',
  templateUrl: './product-table.component.html',
  styleUrls: ['./product-table.component.scss'],
})
export class ProductTableComponent implements OnInit {
  @Input() getAllProducts!: Iproduct[];
  @Output() emitEditObj: EventEmitter<Iproduct> = new EventEmitter<Iproduct>();
  @Output() emitRemoveId: EventEmitter<number> = new EventEmitter<number>();

  constructor(private _matDialog: MatDialog) {}

  ngOnInit(): void {}

  onEdit(editObj: Iproduct) {
    this.emitEditObj.emit(editObj);
  }

  onRemoveProduct(removeId: number) {
    let config = new MatDialogConfig();
    config.width = '400px';
    config.disableClose = true;
    config.data = `Are you sure to remove the product with id ${removeId}..?`;
    let _matRef = this._matDialog.open(GetConfirmComponent, config);
    _matRef.afterClosed().subscribe((getConfirm) => {
      if (getConfirm) {
        this.emitRemoveId.emit(removeId);
      }
    });
  }

  trackByfun(index: number, item: Iproduct) {
    return item.productId;
  }
}
