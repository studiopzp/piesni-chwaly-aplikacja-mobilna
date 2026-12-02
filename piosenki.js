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
    audio: "",
    pdf: "",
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
    id: 2,
    numer: 2,
    tytul: "Chociaż przychodzą dni",
    kategoria: "glowny",
    audio: "",
    pdf: "",
    tekst: `
[C#m]Chociaż przychodzą dni, [E]
[H]kiedy uciska nas świat [A]
[C#m]Kiedy zniszczyć nas chce, [E]
[H]kiedy cierpimy do łez [A]
[C#m]Kiedy bezradność w nas aż [E]gdzieś do dna [H]przygnieść nas chce [A]
[C#m]Kiedy wciąż nowy cios pozba[E]wia sił i [H]budzi w nas żal [A]
otwórzmy oczy [H]na to że:

Ref. Chrystus to [C#m]skarb w naczyniach [E]glinianych u[H]kryty
By na nas się dziś obja[A]wiło, że nic z nas
Ale [E]Bóg przeogromną ma [H]moc
Mamy ten [C#m]skarb, więc nie dajmy [E]zwątpieniu w nas [H]żyć
Bo choć człowiek zewnętrzny nisz[A]czeje
To nasz [E]duch w każdym dniu odna[H]wia się
Mamy ten [C#m]skarb!

[C#m]Trochę udręki tej, [E]
[H]do której dopuszcza Pan [A]
[C#m]Wkrótce zakończy On [E]
[H]i chwały zobaczę blask [A]
[C#m]Jeśli nie zajmie nam [E]widzialny świat [H]otwartych serc [A]
[C#m]Razem więc patrzmy tam gdzie [E]wieczność jest [H]choć nie widać jej [A]
[A]Otwórzmy oczy [H]na to, że:
`
  },
  {
    id: 3,
    numer: 3,
    tytul: "Przewyższa rozum",
    kategoria: "glowny",
    audio: "",
    pdf: "",
    tekst: `
1. Prze[C]wyższa rozum [F]wielka [G]miłość [C]Twa,
Mój Zba[F]wicielu, jed[C]nak [G]pragnę [C]ja
Mi[G]łości Twej głę[Dm]biny [Am]wielkie [C]znać
I z [G]nich do życia si[Dm]ły [Am]zdrój [F]i pokój w ser[G]ce [C]brać.

2. Prze[C]wyższa słowa [F]wielka [G]miłość [C]Twa,
Lecz ży[F]wych słów po[C]żąda [G]dusza [C]ma,
Słów, któ[G]re wieść rados[Dm]ną [Am]niosą [C]tu,
Że [G]Ty wyrywasz z nę[Dm]dzy, [Am]budzisz [F]z grzechowe[G]go [C]snu.

3. [C]Przewyższa chwa[F]łę ziem[G]ską miłość [C]Twa,
Lecz śpie[F]wać chwałę [C]pragnę [G]Tobie [C]ja,
[G]Za miłość, która wzesz[Dm]ła w [Am]sercu [C]mym
I [G]w nocy grzechu [Dm]mnie ol[Am]śniła jas[F]nym blas[G]kiem [C]swym.

4. [C]Lecz jeśli nawet [F]na to [G]mnie nie [C]stać,
Bym [F]cześć należną mógł [C]Ci [G]godnie [C]dać,
Naczy[G]nie puste do [Dm]stóp [Am]niosę [C]Ci,
[G]Strumieniem żywym, Panie, [Dm]pro[Am]szę, na[F]pełń ser[G]ce [C]mi!

5. Mi[C]łości płomień za[F]pal w [G]piersi [C]mej,
Bo źród[F]łem jesteś Ty [C]jedy[G]nie [C]jej;
Prag[G]nienie wiarą [Dm]zaspo[Am]kajać [C]chcę,
Od wszel[G]kich źródeł ziem[Dm]skich cał[Am]kiem od[F]wróć, Pa[G]nie [C]mię.

6. Gdy Cie[C]bie kiedyś uj[F]rzę twa[G]rzą w [C]twarz,
Mój Zba[F]wicielu, któ[C]ry ser[G]ce [C]znasz,
To w pie[G]niach chcę mi[Dm]łości [Am]chwałę [C]wznieść
I głę[G]bię jej [Dm]opiewać [Am]wciąż i [F]nieprzeb[G]raną [C]treść.
`
  },
  // UWAGA: pieśń grana z kapodasterem 2. Akordy zapisane w oryginalnej tonacji
  // (po transpozycji +2 półtony) – w widoku Akordy wybierz K2, aby zobaczyć chwyty.
  {
    id: 4,
    numer: 4,
    tytul: "Daj serce mi",
    kategoria: "glowny",
    audio: "",
    pdf: "",
    tekst: `
1. Daj serce [F#m]mi dla chwały Twej,
Co tchnie miłoś[Hm]cią tą, co tchnie mi[C#m]łością tą
Bym pew[F#m]ny był tu łaski tej,
Żem jest dzie[Hm]ciną Twą, żem jest dzie[C#m]ciną Twą.

Ref. Daj serce [Hm]mi, jak Twe, daj serce mi [E]jak Twe,
Serce [A]daj czyste, nowe, w wie[Hm]rze, miłości żywe,
[E]daj serce [C#m]mi, jak [F#m]Twe!

2. Daj serce [F#m]wierne, prawe mi,
Co wie[Hm]rzyć, ufać chce , co wierzyć, u[C#m]fać chce
Niech w nim [F#m]dla bliźnich miłość lśni,
Co w służbę kła[Hm]dzie się, co w służbę kła[C#m]dzie się.

3. Więc na wskroś od[F#m]nów serce me
I mowę, [Hm]czyn i zmysł, i  mowę, [C#m]czyn i zmysł
Daj, [F#m]Jezu, serce, jako Twe,
By [Hm]życia zdrój zeń trysł, by [C#m]życia zdrój zeń trysł.

4. Daj serce [F#m]mi, jak serce Twe,
O, daj dla Twoich [Hm]chwał, o daj dla [C#m]Twoich chwał,
Co zaw[F#m]sze z Tobą jedno jest,
A [Hm]dosyć będę miał, a do[C#m]syć będę miał.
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
