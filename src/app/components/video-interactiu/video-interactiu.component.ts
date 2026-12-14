import { Component, signal, computed, input, output } from "@angular/core";
import { PreguntaComponent } from "../pregunta/pregunta.component";
@Component({
  selector: "app-video-interactiu",
  standalone: true,
  imports: [PreguntaComponent],
  templateUrl: "./video-interactiu.component.html",
  styleUrl: "./video-interactiu.component.css",
})
export class VideoInteractiuComponent {
  preguntaMostrada = false;
  preguntaVisible = signal(false);
  darreraResposta = signal("");

  actualitzarTemps(video: HTMLVideoElement) {
    // Comprovem si el vídeo està entre els segons 15 i 16
    // i si encara no hem mostrat la pregunta.
    if (
      video.currentTime >= 15 &&
      video.currentTime < 16 &&
      !this.preguntaMostrada
    ) {
      // Marquem la pregunta com a mostrada.
      this.preguntaMostrada = true;

      // Pausem la reproducció del vídeo.
      video.pause();

      // Mostrem la pregunta a l'usuari.
      this.preguntaVisible.set(true);
    }
  }

  respondre(video: HTMLVideoElement, resposta: string) {
    // Comprovem si la resposta és correcta.
    if (resposta === "Pera") {
      this.darreraResposta.set("Resposta correcta!");
    } else {
      this.darreraResposta.set(
        "Resposta incorrecta. La resposta correcta era Pera.",
      );
    }

    // Amaguem la pregunta.
    this.preguntaVisible.set(false);

    // Continuem la reproducció del vídeo.
    video.play();
  }

  anarA(video: HTMLVideoElement, segons: number) {
    video.currentTime = segons;
  }

  reiniciar(video: HTMLVideoElement) {
    video.pause();
    video.currentTime = 0;
    this.preguntaMostrada = false;
    this.preguntaVisible.set(false);
    this.darreraResposta.set("");
  }
}
