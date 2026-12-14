import { Component, signal, computed, input, output } from '@angular/core';

@Component({
    selector: 'app-sincronitzacio',
    standalone: true,
    imports: [],
    templateUrl: './sincronitzacio.component.html',
    styleUrl: './sincronitzacio.component.css'
})
export class SincronitzacioComponent {
    tempsActual = signal(0);
    missatge = signal('');

    actualitzarTemps(video: HTMLVideoElement) {
        const temps = video.currentTime;
        this.tempsActual.set(temps);
        // No cal una bandera: el missatge depèn del temps actual.
        if (temps >= 10 && temps < 20) {
            this.missatge.set('Concepte clau');
        } else if (temps >= 30 && temps < 40) {
            this.missatge.set('Exemple');
        } else {
            this.missatge.set('');
        }
    }
}
