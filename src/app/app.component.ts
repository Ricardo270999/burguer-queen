import { Component } from '@angular/core';
import { addIcons } from 'ionicons';
import {
  addCircleOutline,
  arrowBack,
  bagCheckOutline,
  cartOutline,
  checkmarkCircle,
  fastFoodOutline,
  homeOutline,
  logInOutline,
  logOutOutline,
  mailOutline,
  locationOutline,
  lockClosedOutline,
  removeCircleOutline,
  trashOutline,
  cloudOfflineOutline,
  searchOutline,
  add,
  remove,
  timeOutline,
  receiptOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  template: `<ion-app><ion-router-outlet></ion-router-outlet></ion-app>`,
})
export class AppComponent {
  constructor() {
    addIcons({
      addCircleOutline,
      arrowBack,
      bagCheckOutline,
      cartOutline,
      checkmarkCircle,
      fastFoodOutline,
      homeOutline,
      logInOutline,
      logOutOutline,
      mailOutline,
      locationOutline,
      lockClosedOutline,
      removeCircleOutline,
      trashOutline,
      cloudOfflineOutline,
      searchOutline,
      add,
      remove,
      timeOutline,
      receiptOutline,
    });
  }
}
