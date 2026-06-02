import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../../model/Iproduct';
import { SnackbarService } from '../../service/snackbar.service';


@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss'],
})
export class ProductDashboardComponent implements OnInit {
  constructor(private _snackbar : SnackbarService) {}
  editObjToPatch !: Iproduct;

  productArr : Iproduct[] = [
    {
      productId: 1,
      productName: 'BagPacks',
      category: 'Sky-Bags',
      price: 999,
      inStock: true,
    },
    {
      productId: 2,
      productName: 'Pencil',
      category: 'Doms',
      price: 30,
      inStock: true,
    },
  ];

  ngOnInit(): void {}

  getNewObj(newObj : Iproduct){
    this.productArr.unshift(newObj);
    this._snackbar.openSnackBar(`New product with id ${newObj.productId} is Added successfully..!`);

  }

  getEditObj(editObj : Iproduct){
    this.editObjToPatch= editObj;

  }

  getupdated(updatedObj  : Iproduct){
    let GETINDEX = this.productArr.findIndex(p => p.productId === updatedObj.productId);
    this.productArr[GETINDEX] = updatedObj;
    this._snackbar.openSnackBar(`The product with id ${updatedObj.productId} is updated successfull...!`);
  }

  getRemoveObj(removeId : number){
    let GETINDEX = this.productArr.findIndex(p =>  p.productId === removeId);
    this.productArr.splice(GETINDEX,1);
   this._snackbar.openSnackBar(`The product with id ${removeId} is Removed successfull...!`);

  }
}
