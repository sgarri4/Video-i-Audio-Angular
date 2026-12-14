import { Component, signal, computed, input, output } from '@angular/core';

@Component({
    selector: 'app-reproductor',
    standalone: true,
    imports: [],
    templateUrl: './reproductor.component.html',
    styleUrl: './reproductor.component.css'
})
export class ReproductorComponent {
    tempsActual = signal(0);
    durada = signal(0);

    // Les metadades ens donen el màxim de la barra.
    carregarDurada(video: HTMLVideoElement) {
        this.durada.set(video.duration);
    }

    actualitzarTemps(video: HTMLVideoElement) {
        this.tempsActual.set(video.currentTime);
    }

    canviarTemps(video: HTMLVideoElement, valor: string) {
        video.currentTime = Number(valor);
    }

    canviarVolum(video: HTMLVideoElement, valor: string) {
        video.volume = Number(valor);
    }
}
