// Luis David Morillo - 2024-0004
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonMenuButton, IonItem, IonLabel, IonInput, IonButton, IonList } from '@ionic/angular/standalone';

@Component({
  selector: 'app-multiplicacion',
  templateUrl: './multiplicacion.page.html',
  styleUrls: ['./multiplicacion.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonMenuButton, IonItem, IonLabel, IonInput, IonButton, IonList]
})
export class MultiplicacionPage implements OnInit {
  numero: number = 0;
  tabla: string[] = [];

  constructor() { }

  ngOnInit() {
  }

  generarTabla() {
    this.tabla = [];
    for (let i = 1; i <= 14; i++) {
      this.tabla.push(`${this.numero} x ${i} = ${this.numero * i}`);
    }
  }

}
