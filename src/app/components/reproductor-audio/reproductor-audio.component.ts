import { Component, signal, computed, input, output } from '@angular/core';

@Component({
    selector: 'app-reproductor-audio',
    standalone: true,
    imports: [],
    templateUrl: './reproductor-audio.component.html',
    styleUrl: './reproductor-audio.component.css'
})
export class ReproductorAudioComponent {
    pistes = ['pista1.mp3', 'pista2.mp3', 'pista3.mp3'];
    indexPista = signal(0);
    pistaActual = computed(() => this.pistes[this.indexPista()]);
    avis = signal('');
    private reproduccioPendent = false;

    seleccionar(audio: HTMLAudioElement, index: number) {
        if (index === this.indexPista()) {
            void audio.play().catch(() => this.avis.set('Prem Reproduir.'));
            return;
        }
        audio.pause();
        this.reproduccioPendent = true;
        this.indexPista.set(index);
    }

    anterior(audio: HTMLAudioElement) {
        this.seleccionar(audio, (this.indexPista() + this.pistes.length - 1) % this.pistes.length);
    }

    seguent(audio: HTMLAudioElement) {
        this.seleccionar(audio, (this.indexPista() + 1) % this.pistes.length);
    }

    // Esperem que el nou src estigui disponible abans de cridar play().
    reproduirPendent(audio: HTMLAudioElement) {
        if (this.reproduccioPendent) {
            this.reproduccioPendent = false;
            void audio.play().catch(() => this.avis.set('Prem Reproduir.'));
        }
    }
}
