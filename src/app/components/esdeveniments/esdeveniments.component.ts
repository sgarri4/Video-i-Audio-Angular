import { Component, signal, computed, input, output } from "@angular/core";

@Component({
  selector: "app-esdeveniments",
  standalone: true,
  imports: [],
  templateUrl: "./esdeveniments.component.html",
  styleUrl: "./esdeveniments.component.css",
})
export class EsdevenimentsComponent {

  // Signal que emmagatzema el temps actual del vídeo en segons.
  tempsActual = signal(0);

  // Signal que emmagatzema una llista de noms d'esdeveniments.
  // Inicialment, la llista està buida.
  registre = signal<string[]>([]);

  // Mètode que s'executa quan es produeix l'esdeveniment timeupdate.
  actualitzarTemps(video: HTMLVideoElement) {

    // Actualitzem el signal amb la posició actual del vídeo.
    this.tempsActual.set(video.currentTime);
  }

  // Mètode que rep el nom de l'esdeveniment que s'ha produït.
  registrar(nom: string) {

    // Afegim el nou esdeveniment al principi de la llista
    // i conservem únicament els 8 esdeveniments més recents.
    this.registre.update((llista) => [nom, ...llista].slice(0, 8));
  }
}