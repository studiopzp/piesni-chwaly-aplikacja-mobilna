/*
  BAZA PIEŚNI – "Pieśni Chwały"
  --------------------------------------------------------------
  Pola:
    id        – unikalny identyfikator (bez spacji i polskich znaków, np. "cudowna-boza-laska")
    numer     – liczba całkowita (lista sortuje się rosnąco po tym polu)
    tytul     – tytuł pieśni
    kategoria – "glowny" (Pieśni Chwały) albo "mlodziez" (Dla dzieci i młodzieży)
    audio     – ścieżka do MP3 (np. "audio/plik.mp3") lub "" gdy brak
    pdf       – ścieżka do PDF z nutami (np. "pdf/plik.pdf") lub "" gdy brak
    tekst     – treść w formacie ChordPro (akordy w nawiasach kwadratowych)

  Format pola "tekst":
    • Zwrotki oddzielaj PUSTĄ LINIĄ – numerują się automatycznie (1., 2., 3. …).
    • Refren: pierwsza linia bloku to samo "Ref:" (lub "Ref: pierwsza linia tekstu").
    • Akordy wpisuj tuż przed sylabą: [G]Cudowna [C]Boża [G]łaska
    • Polska notacja: H zamiast B-dur, małe litery = moll (a, d, e, h),
      akordy łamane: G/H, krzyżyki: F#, C#m / fis (zapis "is" też działa).
    • Pole "tekst" zapisuj w odwrotnych apostrofach (`...`), co pozwala na wiele linii.
*/
const PIESNI = [
  {
    id: "cudowna-boza-laska",
    numer: 1,
    tytul: "Cudowna Boża łaska",
    kategoria: "glowny",
    audio: "audio/cudowna-boza-laska.mp3",
    pdf: "pdf/cudowna-boza-laska.pdf",
    tekst: `
[G]Cudowna Boża [C]łaska, [G]jak słodki jest jej [G/H]głos,
[G]ocaliła [C]mnie, grzesz[G]nika, [D]wyrwała [G]z ciemnych dróg.
[G]Byłem zgu[C]biony, dziś [G]znalazłem [Em]dom,
[G]byłem ślepy, [C]dziś widzę [D]Twój [G]blask.

[G]Ta łaska uczy [C]serce [G]bać się i ufać [G/H]Ci,
[G]ona mnie ukoi, [C]gdy [G]wątpię [D]w mroku [G]dni.
[G]Gdy trwoga mnie [C]ogarnia, [G]ona [Em]jest przy mnie,
[G]Pan prowadzi [C]mnie [D]przez [G]noc.

Ref:
[C]Chwała Ci, [G]Panie, za [Em]łaskę Twą,
[C]co mnie [D]prowadzi [G]wciąż.
`
  },
  {
    id: "radujcie-sie-w-panu",
    numer: 1,
    tytul: "Radujcie się w Panu",
    kategoria: "mlodziez",
    audio: "audio/radujcie-sie-w-panu.mp3",
    pdf: "pdf/radujcie-sie-w-panu.pdf",
    tekst: `
[C]Radujcie się w [G]Panu, [a]śpiewajcie [e]dziś,
[F]Jezus jest [C]z nami, [d]On [G]daje nam [C]żyć!

[C]Bóg dał nam słońce, [G]dał nam radość [a]swą,
[F]w Jego ręku [C]jesteśmy [d]bez[G]piecz[C]ni.

Ref:
[C]Alleluja, [G/H]alleluja, [a]klaszczmy w dłonie [e]wraz,
[F]Jezus [G]kocha [C]nas!
`
  }
];
