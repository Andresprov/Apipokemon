import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Ricardo } from './ricardo/ricardo';
import { Data } from './servicios/data';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
  
  protected readonly title = signal('prueba');

  personajes: Array<any> = [];

  constructor(private dataService: Data) {
    this.imprimirPersonajes();
  }
 imprimirPersonajes() {
  this.dataService.obtenerPersonajes().subscribe((data: any) => {

    data.results.forEach((pokemon: any) => {

      this.dataService.obtenerDetallePokemon(pokemon.url)
        .subscribe((detalle: any) => {

          this.personajes.push({
            name: detalle.name,
            image: detalle.sprites.front_default
          });

        });

    });

  });
}

}
  
