/*
  BAZA PIEŚNI – "Pieśni Chwały"
  --------------------------------------------------------------
  Pola:
    id        – unikalny identyfikator: liczba (1) lub tekst bez spacji (np. "moja-piesn")
    numer     – liczba całkowita (lista sortuje się rosnąco po tym polu)
    tytul     – tytuł pieśni
    kategoria – "glowny" (Pieśni Chwały) albo "mlodziez" (Róża Sarońska)
    audio     – ścieżka do MP3 (np. "audio/plik.mp3") lub "" gdy brak
    pdf       – ścieżka do PDF z nutami (np. "pdf/plik.pdf") lub "" gdy brak
    tekst     – treść w formacie ChordPro (akordy w nawiasach kwadratowych)

  Format pola "tekst":
    • Zwrotki oddzielaj PUSTĄ LINIĄ. Numer na początku bloku ("1. ", "2. ") jest
      używany jako numer zwrotki; bez numeru zwrotki numerują się automatycznie.
    • Refren: blok zaczynający się od "Ref.", "Ref:" lub "Ref" (samo w linii albo
      przed pierwszą linią tekstu, np. "Ref. [C]Jam dzieckiem…").
    • Akordy wpisuj tuż przed sylabą: [G]Cudowna [C]Boża [G]łaska
    • Polska notacja: H zamiast B-dur, małe litery = moll (a, d, e, h),
      akordy łamane: G/H, krzyżyki: F#, C#m / fis (zapis "is" też działa).
    • Pole "tekst" zapisuj w odwrotnych apostrofach (`...`), co pozwala na wiele linii.
*/
const PIESNI = [
  {
    id: 1,
    numer: 1,
    tytul: "Pieśń chwały w sercu mym rozbrzmiewa",
    kategoria: "glowny",
    audio: "audio/1.mp3",
    pdf: "pdf/1.pdf",
    tekst: `
1. [C]Pieśń chwały w sercu [F]mym rozbrzmie[C]wa
Jam dzieckiem [G]Bożym [C]jest
Strumienie łask płyną [F]mi z bram nie[C]ba
[C]Jam dzieckiem [G]Bożym [C]jest.

Ref. [C]Jam dzieckiem [F]Bożym [C]jest
[a]Jam dzieckiem Bożym [G]jest
[C]Jam Swe winy zmył u [F]życia zdro[C]ju
[C]Jam dzieckiem [G]Bożym [C]jest.

2. [C]Radość Bożych dzieci, Duch mój [F]w niebo wzla[C]ta
Jam dzieckiem [G]Bożym [C]jest
Niech rozniesie się wieść [F]ta i wśród świa[C]ta
[C]Jam dzieckiem [G]Bożym [C]jest.

3. [C]Niechaj święte życie [F]będzie świad[C]kiem
[C]Jam dzieckiem [G]Bożym [C]jest
[C]Jego łaska góruje nad [F]wszelkim mym bra[C]kiem
[C]Jam dzieckiem [G]Bożym [C]jest.

4. [C]Grzechy me już zmyte, pękły [F]więzy pie[C]kła.
[C]Jam dzieckiem [G]Bożym [C]jest
W próbach życia On da[F]je pokój z nie[C]ba
[C]Jam dzieckiem [G]Bożym [C]jest.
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
