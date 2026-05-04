import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common'; 

import { 
  IonHeader, IonToolbar, IonButtons, 
  IonMenuButton, IonTitle, IonContent, 
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonList, IonItem, IonIcon, IonLabel 
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-folder',
  templateUrl: './folder.page.html',
  styleUrls: ['./folder.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonButtons, 
    IonMenuButton, IonTitle, IonContent, 
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonList, IonItem, IonIcon, IonLabel
  ],
})
/**
 * INTERPRETACIÓN TÉCNICA DEL ESTUDIANTE:
 * 
 * 1. Uso de Standalone Components: Se seleccionó esta arquitectura para eliminar la 
 *    dependencia de NgModules, optimizando la carga de la aplicación mediante 'tree-shaking'.
 * 
 * 2. Lógica de Enrutamiento Dinámico: Utilizo 'ActivatedRoute' para capturar el parámetro 
 *    de la URL. Esto me permite usar un único componente maestro para las tres secciones 
 *    (Inicio, Personal, Contacto), reduciendo la redundancia de código.
 * 
 * 3. Renderizado Condicional: Implementé directivas *ngIf junto con el método .toLowerCase() 
 *    en el HTML para validar la sección activa de forma insensible a mayúsculas, 
 *    garantizando que la UI responda correctamente a los parámetros de navegación.
 */
export class FolderPage implements OnInit {
  public folder!: string;
  private activatedRoute = inject(ActivatedRoute);

  constructor() {}

  ngOnInit() {
    this.folder = this.activatedRoute.snapshot.paramMap.get('id') as string;
  }
}