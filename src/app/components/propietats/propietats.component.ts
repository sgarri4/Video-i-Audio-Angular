import { Component, signal, computed, input, output } from '@angular/core';

@Component({
    selector: 'app-propietats',
    standalone: true,
    imports: [],
    templateUrl: './propietats.component.html',
    styleUrl: './propietats.component.css'
})
export class PropietatsComponent {
    estat = signal('Carregant metadades...');

    // duration i paused són propietats de només lectura.
    consultar(video: HTMLVideoElement) {
        this.estat.set(`Durada: ${video.duration} s · Pausat: ${video.paused} · Volum: ${video.volume} · Silenci: ${video.muted} · Velocitat: ${video.playbackRate}`);
    }
}
