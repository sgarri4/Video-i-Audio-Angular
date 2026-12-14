import { Component, signal, computed, input, output } from '@angular/core';

@Component({
    selector: 'app-verificacio',
    standalone: true,
    imports: [],
    templateUrl: './verificacio.component.html',
    styleUrl: './verificacio.component.css'
})
export class VerificacioComponent {
    ruta = signal('classe.mp4');
    avis = signal('Carregant...');
    proves = ['Reproducció, pausa i reinici', 'Avanç i retrocés: missatges coherents', 'Capítols correctes', 'Pregunta sense repeticions', 'Avís de fitxer no disponible'];

    gestionarError() {
        this.avis.set('No s’ha pogut carregar el fitxer multimèdia.');
    }
}
