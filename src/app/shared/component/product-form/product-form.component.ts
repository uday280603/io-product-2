import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { Iproduct } from '../../model/Iproduct';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss'],
})
export class ProductFormComponent implements OnInit, OnChanges {
  isInEditMode: boolean = false;
  @ViewChild('prodForm') prodForm!: NgForm;
  @Output() emitNewObj: EventEmitter<Iproduct> = new EventEmitter<Iproduct>();
  @Input() getEditObj!: Iproduct;
  @Output() emitUpdatedObj: EventEmitter<Iproduct> =
    new EventEmitter<Iproduct>();

  constructor() {}
  ngOnChanges(changes: SimpleChanges): void {
    if (!!changes['getEditObj'].currentValue) {
      this.prodForm.form.patchValue(this.getEditObj);
      this.isInEditMode = true;
    }
  }

  ngOnInit(): void {}

  onAdd() {
    if (this.prodForm.valid) {
      let NEW_OBJ: Iproduct = {
        ...this.prodForm.value,
        productId: Date.now(),
      };
      this.emitNewObj.emit(NEW_OBJ);
      this.prodForm.reset();
    }
  }

  onUpadte() {
    if (this.prodForm.valid) {
      let UPDATED_OBJ: Iproduct = {
        ...this.prodForm.value,
        productId: this.getEditObj.productId,
      };
      this.emitUpdatedObj.emit(UPDATED_OBJ);
      this.prodForm.reset();
      this.isInEditMode = false
    }
  }
}
