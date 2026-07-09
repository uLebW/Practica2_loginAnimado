import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {


  registrar : boolean = true;

  correoFocus: boolean = false;
  passFocus: boolean = false;
  nombreFocus: boolean = false;
  constructor(private alertController: AlertController) {}


  onLogin() {
  this.registrar = false;
}
onRegister() {

  if (this.registrar == false) {
  this.registrar = true;
  }else{
    this.Alert();
  }
}

  async Alert() {
    const alert = await this.alertController.create({
      header: 'Exito',
      message: 'Te has registrado correctamente',
      buttons: ['OK']
    });
    await alert.present();
  }

}
