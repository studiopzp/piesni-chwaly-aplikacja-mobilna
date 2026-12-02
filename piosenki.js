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
    id: 1,
    numer: 1,
    tytul: "Pieśń chwały w sercu mym rozbrzmiewa",
    kategoria: "glowny",
    audio: "",
    pdf: "",
    tekst: `1. [C]Pieśń chwały w sercu [F]mym rozbrzmie[C]wa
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
[C]Jam dzieckiem [G]Bożym [C]jest.`
  },
  {
    id: 2,
    numer: 1,
    tytul: "Jesteśmy jednym ciałem",
    kategoria: "mlodziez",
    audio: "",
    pdf: "",
    tekst: `1. [D]Jesteśmy [A]jednym cia[h]łem,
[G]Jesteśmy [D]jedną ro[A]dziną,
[D]Kochamy [A]się nawza[h]jem,
[G]Bo Jezus [A]łączy [D]nas!`
  }
];
