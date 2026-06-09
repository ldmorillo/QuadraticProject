// Autor: Luis David Morillo
// Matrícula: 2024-0004
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonMenuButton, IonItem, IonLabel, IonInput, IonButton, IonCard, IonCardContent } from '@ionic/angular/standalone';

@Component({
  selector: 'app-cuadratica',
  templateUrl: './cuadratica.page.html',
  styleUrls: ['./cuadratica.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonMenuButton, IonItem, IonLabel, IonInput, IonButton, IonCard, IonCardContent]
})
export class CuadraticaPage implements OnInit {
  a: number = 0;
  b: number = 0;
  c: number = 0;
  resultado: string = '';

  constructor() { }

  ngOnInit() {
  }

  calcular() {
    const discriminante = (this.b * this.b) - (4 * this.a * this.c);
    if (discriminante < 0) {
      this.resultado = "No tiene solución real.";
    } else {
      const x1 = (-this.b + Math.sqrt(discriminante)) / (2 * this.a);
      const x2 = (-this.b - Math.sqrt(discriminante)) / (2 * this.a);
      this.resultado = `X1 = ${x1.toFixed(2)}, X2 = ${x2.toFixed(2)}`;
    }
  }

}
