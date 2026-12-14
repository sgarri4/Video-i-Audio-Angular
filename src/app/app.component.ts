import { Component, signal } from '@angular/core';
import { ControlsNatiusComponent } from './components/controls-natius/controls-natius.component';
import { ControlBasicComponent } from './components/control-basic/control-basic.component';
import { PropietatsComponent } from './components/propietats/propietats.component';
import { EsdevenimentsComponent } from './components/esdeveniments/esdeveniments.component';
import { ReproductorComponent } from './components/reproductor/reproductor.component';
import { SincronitzacioComponent } from './components/sincronitzacio/sincronitzacio.component';
import { VideoInteractiuComponent } from './components/video-interactiu/video-interactiu.component';
import { ReproductorAudioComponent } from './components/reproductor-audio/reproductor-audio.component';
import { VerificacioComponent } from './components/verificacio/verificacio.component';
@Component({
    selector: 'app-root',
    standalone: true,
    imports: [ControlsNatiusComponent, ControlBasicComponent, PropietatsComponent, EsdevenimentsComponent, ReproductorComponent, SincronitzacioComponent, VideoInteractiuComponent, ReproductorAudioComponent, VerificacioComponent],
    templateUrl: './app.component.html',
    styleUrl: './app.component.css'
})
export class AppComponent {
    exemple = signal(2);
    exemples = [
        { id: 2, titol: '2 · Controls natius i personalitzats' },
        { id: 3, titol: '3 · Referència de plantilla' },
        { id: 4, titol: '4 · Propietats' },
        { id: 5, titol: '5 · Esdeveniments' },
        { id: 6, titol: '6 · Reproductor personalitzat' },
        { id: 7, titol: '7 · Sincronització' },
        { id: 8, titol: '8 · Vídeo interactiu i capítols' },
        { id: 9, titol: '9 · Àudio i llistes' },
        { id: 10, titol: '10 · Verificació' },
    ];
}
