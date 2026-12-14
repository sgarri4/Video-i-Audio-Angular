import { Component, input, output } from "@angular/core";

@Component({
  selector: "app-pregunta",
  standalone: true,
  imports: [],
  templateUrl: "./pregunta.component.html",
  styleUrl: "./pregunta.component.css",
})
export class PreguntaComponent {

  // Rebrem la pregunta del component pare.
  pregunta = input.required<string>();

  // Enviem la resposta seleccionada al component pare.
  respostaSeleccionada = output<string>();

  respondre(resposta: string) {
    this.respostaSeleccionada.emit(resposta);
  }
}