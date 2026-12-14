# RA4 — Exemples per diapositiva

Angular 19 standalone. Node 22 recomanat. Executa `npm install` i `npm start`. Obre http://localhost:4200.

Cada exemple té HTML, TypeScript i CSS propis. `main.ts` només arrenca Angular. El component principal selecciona l’exemple amb un signal i @switch; no cal routing.

## Guió docent

| Diapositiva | Component | Prova a classe |
|---|---|---|
| 1 | Introducció | Presenta el menú i els objectius |
| 2 | controls-natius | Compara els dos vídeos |
| 3 | control-basic | Mostra #videoPlayer i play/pause |
| 4 | propietats | Salta a 30 s, modifica volum, silenci i velocitat; consulta duration i paused |
| 5 | esdeveniments | Reprodueix, pausa, canvia volum; observa el comptador i registre |
| 6 | reproductor | Explica loadedmetadata, timeupdate i els dos ranges |
| 7 | sincronitzacio | Salta a 10, 25 i 30 s; retrocedeix i observa els missatges |
| 8 | video-interactiu + pregunta | Reprodueix fins a 15 s, respon Sí, salta a 45 s, reinicia; explica input/output |
| 9 | reproductor-audio | Espera 8 s perquè canviï la pista; explica computed i canplay |
| 10 | verificacio | Provoca un error i recupera el vídeo |

## Fitxers multimèdia
El vídeo espacial anterior es repeteix tres vegades (72 s) per permetre els salts de 30 i 45 s del PDF. Inclou un to suau per provar el volum. Les tres pistes són tons de prova de 8 s. Tot és local.

## Notes tècniques
Els exemples són independents: en canviar de pestanya es destrueix el component anterior. El vídeo interactiu mostra una pregunta una vegada fins que es reinicia; si se salta més enllà de 15 s també apareix. La llista d’àudio torna a la primera pista en acabar l’última. Els navegadors poden bloquejar play() automàtic; en aquest cas cal prémer Reproduir. No és la solució completa de la pràctica: els alumnes han d’adaptar els exemples i ampliar-los.
