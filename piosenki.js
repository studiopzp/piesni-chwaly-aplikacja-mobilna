/*
  BAZA PIEŚNI – "Pieśni Chwały"
  --------------------------------------------------------------
  Pola:
    id        – unikalny identyfikator: liczba (1) lub tekst bez spacji (np. "moja-piesn")
    numer     – liczba całkowita (lista sortuje się rosnąco po tym polu)
    tytul     – tytuł pieśni
    kategoria – "glowny" (Pieśni Chwały) albo "mlodziez" (Róża Sarońska)
    werset    – (opcjonalnie) werset z Biblii wyświetlany nad tekstem, w formacie:
                "Treść wersetu (Odnośnik)", np. "… nie może (2 Tm 2,13)". Bez wersetu wpisz "".
                Cudzysłowy ustawia aplikacja – nie wpisuj ich w treści.
    audio     – ścieżka do MP3 (np. "audio/1.mp3"). PUSTE ("") = odtwarzacz się nie wyświetla.
    pdf       – ścieżka do PDF z nutami (np. "pdf/1.pdf") lub "" gdy brak
    tekst     – treść w formacie ChordPro (akordy w nawiasach kwadratowych)

  Kolejność w widoku pieśni: werset → zwrotka 1 → refren → pozostałe zwrotki
  (tak jak ułożone są bloki w polu "tekst").

  Format pola "tekst":
    • Bloki oddzielaj PUSTĄ LINIĄ. Numer na początku bloku ("1. ", "2. ") jest numerem zwrotki.
    • Refren: blok zaczynający się od "Ref." (np. "Ref. [C]Jam dzieckiem…").
    • Akordy wpisuj tuż przed sylabą: [G]Cudowna [C]Boża [G]łaska
    • Polska notacja: H zamiast B-dur, małe litery = moll, akordy łamane: G/H, krzyżyki: F#.
    • Pieśni grane z kapodasterem zapisuj w ORYGINALNEJ tonacji; w widoku Akordy
      przyciski K1–K7 pokażą chwyty z kapodasterem.
    • Pole "tekst" zapisuj w odwrotnych apostrofach (`...`), co pozwala na wiele linii.
*/
const PIESNI = [
  // muz. B. E Warren | sł. B.E. Warren (A Child of God)
  {
    id: 1,
    numer: 1,
    tytul: "Pieśń chwały w sercu mym rozbrzmiewa",
    kategoria: "glowny",
    werset: "Ten to Duch świadczy wespół z duchem naszym, że dziećmi Bożymi jesteśmy (Rz 8,16)",
    audio: "",
    pdf: "pdf/1.pdf",
    tekst: `
1. [C]Pieśń chwały w sercu [F]mym roz[C]brzmiewa, Jam dzieckiem [G]Bożym [C]jest.
Strumienie łask płyną [F]mi z bram [C]nieba, [C]jam dzieckiem [G]Bożym [C]jest.

Ref. [C]Jam dzieckiem [F]Bożym [C]jest,
[Am]jam dzieckiem Bożym [G]jest,
[C]Jam swe winy zmył u [F]życia [C]zdroju,
[Am]Jam dzieckiem [G]Bożym [C]jest.

2. [C]Radość Bożych dzieci, duch mój w [F]niebo [C]wzlata, Jam dzieckiem [G]Bożym [C]jest.
Niech rozniesie się wieść [F]ta i wśród [C]świata, [C]jam dzieckiem [G]Bożym [C]jest.

3. [C]Niechaj święte życie [F]będzie [C]świadkiem, Jam dzieckiem [G]Bożym [C]jest.
Jego łaska góruje nad wszel[F]kim mym [C]brakiem, [C]jam dzieckiem [G]Bożym [C]jest.

4. [C]Grzechy me już zmyte pękły [F]więzy [C]piekła, Jam dzieckiem [G]Bożym [C]jest.
W próbach życia On daje po[F]kój z [C]nieba, [C]jam dzieckiem [G]Bożym [C]jest.
`
  },
  {
    id: 2,
    numer: 2,
    tytul: "Chociaż przychodzą dni",
    kategoria: "glowny",
    werset: "Mamy zaś ten skarb w naczyniach glinianych, aby się okazało, że moc (...) jest z Boga, a nie z nas (2 Kor 4,7)",
    audio: "",
    pdf: "pdf/2.pdf",
    tekst: `
1. [C#m]Chociaż przychodzą [E]dni, [H]kiedy uciska nas [A]świat.
[C#m]Kiedy zniszczyć nas [E]chce, [H]kiedy cierpimy do [A]łez.
[C#m]Kiedy bezradność w [E]nas aż gdzieś do [H]dna przygnieść nas [A]chce.
[C#m]Kiedy wciąż nowy [E]cios pozbawia [H]sił i budzi w nas [A]żal.
Otwórzmy oczy [H]na to że:

Ref. Chrystus to [C#m]skarb w na[E]czyniach glinianych uk[H]ryty,
by na nas się dziś ob[A]jawiło, że nic z nas
ale [E]Bóg przeogromną ma [H]moc.
Mamy ten [C#m]skarb, więc nie [E]dajmy zwątpieniom w nas [H]żyć,
bo choć człowiek zewnętrzny nisz[A]czeje,
to nasz [E]duch w każdym dniu odnawia [H]się!
Mamy ten [C#m]skarb!

2. [C#m]Trochę udręki [E]tej, [H]do której dopuszcza [A]Pan.
[C#m]Wkrótce zakończy [E]On [H]i chwały zobaczę [A]blask.
[C#m]Jeśli nie zajmie [E]nam widzialny [H]świat otwartych [A]serc.
[C#m]Razem więc patrzmy [E]tam gdzie wieczność [H]jest choć nie widać [A]jej.
Otwórzmy oczy [H]na to że:
`
  },
  // Ś.P 98 | muz. Rafał Gonek
  {
    id: 3,
    numer: 3,
    tytul: "Przewyższa rozum",
    kategoria: "glowny",
    werset: "(...) I mogli poznać miłość Chrystusową, która przewyższa wszelkie poznanie (Ef 3,19a)",
    audio: "",
    pdf: "pdf/3.pdf",
    tekst: `
1. Prze[C]wyższa rozum [F]wielka [G]miłość [C]Twa,
Mój [F]Zbawicielu, [C]jednak [G]pragnę [C]ja.
Mi[G]łości Twej głę[Dm]biny [Am]wielkie [C]znać
i z [G]nich do życia, [Dm]siły [Am]zdrój i [F]pokój w ser[G]ce [C]brać.

2. Prze[C]wyższa słowa [F]wielka [G]miłość [C]Twa,
lecz [F]żywych słów po[C]żąda [G]dusza [C]ma.
Słów, [G]które wieść ra[Dm]dosną [Am]niosą [C]tu,
że [G]Ty wyrywasz z [Dm]nędzy, [Am]budzisz z [F]grzechowe[G]go [C]snu.

3. Prze[C]wyższa chwałę [F]ziemską [G]miłość [C]Twa,
lecz [F]śpiewać chwałę [C]pragnę [G]Tobie [C]ja.
Za [G]miłość, która [Dm]wzeszła w [Am]sercu [C]mym
i w [G]nocy grzechu [Dm]mnie ol[Am]śniła [F]jasnym blas[G]kiem [C]swym.

4. Lecz [C]jeśli nawet [F]na to [G]mnie nie [C]stać,
bym [F]cześć należną [C]mógł Ci [G]godnie [C]dać,
na[G]czynie puste [Dm]do stóp [Am]niosę [C]Ci,
stru[G]mieniem żywym [Dm]Panie, [Am]proszę, [F]napełń ser[G]ce [C]mi!

5. Mi[C]łości płomień [F]zapal w [G]piersi [C]mej,
bo [F]źródłem jesteś [C]Ty je[G]dynie [C]jej;
Prag[G]nienie wiarą [Dm]zaspo[Am]kajać [C]chcę,
od [G]wszelkich źródeł [Dm]ziemskich [Am]całkiem [F]odwróć, Pa[G]nie [C]mnie.

6. Gdy [C]Ciebie kiedyś [F]ujrzę [G]twarzą w [C]twarz,
mój [F]Zbawicielu, [C]który [G]serce [C]znasz,
to w [G]pieniach chcę mi[Dm]łości [Am]chwałę [C]wznieść,
i [G]głębię jej o[Dm]piewać [Am]wciąż i [F]nieprzebra[G]ną [C]treść.
`
  },
  // Ś.P 257 | muz. Rafał Gonek
  {
    id: 4,
    numer: 4,
    tytul: "Daj serce mi",
    kategoria: "glowny",
    werset: "I dam wam serce nowe, i ducha nowego dam do waszego wnętrza, i usunę z waszego ciała serce kamienne, a dam wam serce mięsiste (Ez 36:26)",
    audio: "",
    pdf: "pdf/4.pdf",
    tekst: `
1. [F#m]Daj serce mi dla chwały Twej.
Co tchnie [Hm]miłością tą, co tchnie mi[E]łością tą.
Bym [F#m]pewny był tu łaski tej,
żem jest [Hm]dzieciną Twą, żem jest [E]dzieciną Twą.

Ref. Daj serce [Hm]mi jak Twe,
daj serce [E]mi jak Twe!
Serce [A]daj czyste nowe,
[Hm]w wierze, miłości żywe.
[E]Daj serce [C#m]mi jak [F#m]Twe!

2. [F#m]Daj serce wierne, prawe mi,
Co wie[Hm]rzyć, ufać chce, co wierzyć, [E]ufać chce.
Niech w [F#m]nim dla bliźnich miłość lśni,
co w służ[Hm]bę kładzie się, co w służ[E]bę kładzie się.

3. [F#m]Więc na wskroś odnów serce me,
I mo[Hm]wę, czyn i zmysł, i mowę, [E]czyn i zmysł.
Daj, [F#m]Jezu, serce jako Twe,
by ży[Hm]cia zdrój zeń trysł, by ży[E]cia zdrój zeń trysł.

4. [F#m]Daj serce mi, jak serce Twe,
o, daj [Hm]dla Twoich chwał, o, daj dla [E]Twoich chwał.
Co [F#m]zawsze z Tobą jedno jest,
a do[Hm]syć będę miał, a do[E]syć będę miał.
`
  },
  // Ś.P 387 | muz. Rafał Gonek
  {
    id: 5,
    numer: 5,
    tytul: "Jezus zawieść mnie nie może",
    kategoria: "glowny",
    werset: "Jeśli my nie dochowujemy wiary, On pozostaje wierny, albowiem samego siebie zaprzeć się nie może (2 Tm 2,13)",
    audio: "",
    pdf: "pdf/5.pdf",
    tekst: `
1. [Em]Je[G]zus [Am]zawieść mnie nie może, bo On dla [Dm]mnie skarbem [Em]jest
droż[G]szym [Am]niźli myśleć mogłem, bo któż jak [Dm]On wiernym [Em]jest?
Im po[C]znaję lepiej Je[G]go tym wier[Dm]niejszym zda się [Am]być
i tym [Dm]większy zapał [Am]czuję, innych [C]też [Dm]do [Em]Nie[G]go [Am]wieść.
I tym [Am]większy zapał [C]czuję, innych [Dm]też do [Em]Nie[G]go [Am]wieść.

2. [Em]Je[G]zus [Am]zawieść mnie nie może, On co śmier[Dm]ci wydarł [Em]mnie.
On, [G]co [Am]grzechu dług mój spłacił, dług co drę[Dm]czy serce [Em]me.
On też [C]swoją świętą, ci[G]chą, obec[Dm]nością pełną [Am]łask,
odkrył w [Dm]pełni sercu [Am]memu swej mi[C]łoś[Dm]ci [Em]ja[G]sny [Am]blask.
Odkrył w [Am]pełni sercu [C]memu swej mi[Dm]łości [Em]ja[G]sny [Am]blask.

3. [Em]Je[G]zus [Am]zawieść mnie nie może, On znów przyj[Dm]dzie, On mój [Em]Pan.
W głę[G]bi [Am]serca mego czuję, że się zbli[Dm]ża błogi [Em]stan.
Niech tam [C]świat się z tego śmie[G]je, nie zna [Dm]on radości [Am]mej,
lecz ja [Dm]wiem mój Król jest [Am]blisko wkrótce [C]przyj[Dm]dzie w [Em]chwa[G]le [Am]Swej.
Lecz ja [Am]wiem mój Król jest [C]blisko wkrótce [Dm]przyjdzie w [Em]chwa[G]le [Am]Swej.

4. [Em]Je[G]zus [Am]zawieść mnie nie może, On jest wszy[Dm]stkim w życiu [Em]mym;
Pa[G]nem, [Am]Wodzem, Przyjacielem, Zbawicie[Dm]lem w świecie [Em]tym.
On za[C]garnął serce mo[G]je, zawsze [Dm]o mnie troszczy [Am]się.
Nie, On [Dm]zawieść mnie nie [Am]może, dosko[C]na[Dm]le [Em]zba[G]wił [Am]mnie.
Nie, On [Am]zawieść mnie nie [C]może, dosko[Dm]nale [Em]zba[G]wił [Am]mnie.
`
  },
  // Ś.P 378 | muz. R. Harkness | sł. A.R. Habershon (He will hold me fast)
  {
    id: 6,
    numer: 6,
    tytul: "Gdy się wiara moja chwieje",
    kategoria: "glowny",
    werset: "Bo Ja, Pan, jestem twoim Bogiem, który cię ująłem za twoją prawicę i który mówię do ciebie: Nie bój się, Ja cię wspomogę! (Iz 41:13)",
    audio: "",
    pdf: "pdf/6.pdf",
    tekst: `
1. [C]Gdy się [G]wiara moja chwieje, [Am]Jezus [E7]trzyma [Am]mnie,
w [Dm]Nim je[A]dyną [Dm]mam na[D]dzieję, [G]mocno [D]trzyma [G]mnie.

Ref. [C]Jezus [G]trzyma [C]mnie.
[Am]Mocno [E7]trzyma [F]mnie.
[C]On, co mnie wy[F]kupił [C]krwią, [Am]jest o[G7]stoją [C]mą.

2. [C]Nigdy [G]bym się sam nie ostał, [Am]Jezus [E7]trzyma [Am]mnie.
[Dm]Sam po[A]kusom [Dm]bym nie [D]sprostał, [G]Jezus [D]trzyma [G]mnie.

3. [C]Jak źre[G]nicy oka swego [Am]Jezus [E7]strzeże [Am]mnie.
[Dm]Miłość [A]Zbawcy [Dm]łaska[D]wego [G]wiecznie [D]trzyma [G]mnie.

4. [C]Duszę [G]moją on zachowa [Am]Jezus [E7]trzyma [Am]mnie.
[Dm]I wier[A]ności [Dm]mi do[D]chowa [G]nie o[D]puści [G]mnie.
`
  },
  // muz. A. Pietrakowski | sł. A. Pietrakowski
  {
    id: 7,
    numer: 7,
    tytul: "Jest gdzieś dom",
    kategoria: "glowny",
    werset: "I otrze wszelką łzę z oczu ich (...).(Obj 21:4)",
    audio: "",
    pdf: "",
    tekst: `
1. [G]Jest gdzieś dom za [C]którym tęskni serce [G]me.
Piękny [G7]kraj, gdzie [D]wiosna wiecznie trwa.
Jest gdzieś [G]dom,
gdzie [C]Bóg obetrze wszelką [G]łzę.
W domu tym już na [D]wieki będę [G]żył.

Ref. Wnet na[C]dejdzie taki dzień,
gdy o[G]dejdę w Ojca dom.
W wiecznej [C]chwale z moim Panem będę [D]żył.

2. [G]W domu tym pieśń [C]smutku już nie będzie [G]brzmieć.
Jezus [G7]sam przy[D]garnie na pierś Swą Białą [G]szatę i ko[C]ronę Zbawca wiernym [G]da w domu tym,
gdzie na [D]wieki pokój [G]trwa.

3. [G]Spieszę stąd, do [C]kraju gdzie ojczyzna [G]ma.
Wznoszę [G7]wzrok,
by [D]ujrzeć Ojca dom.
Boży [G]Syn za [C]rękę mocno trzyma [G]mnie.
Wprowadzi mnie w ten piękny [D]dom,
gdzie ma swój [G]tron.
`
  },
  // muz. Kompozytor nieznany | sł. B.H. Shadduck
  {
    id: 8,
    numer: 8,
    tytul: "Przedziwny mi sen",
    kategoria: "glowny",
    werset: "A anioł, którego zobaczyłem (...) podniósł swoją rękę ku niebu i przysiągł na żyjącego na wieki wieków (...) że czasu już nie będzie. (Obj 10,5-6)",
    audio: "",
    pdf: "",
    tekst: `
1. [F#m]Przedziwny mi sen raz się [E]przyśnił że [Hm]trąby zagrały na [F#m]Sąd.
[A]Narody ze wszystkich stron [E]przyszły do [Hm]Sędzi Wielkiego przed [F#m]tron.
I [A]anioł zszedł z nieba i [E]stanął na [Hm]ziemi i wpośród fal [F#m]mórz.
I [A]przysiągł przez Boga [E]Żywego.
Że [Hm]czasu nie będzie tu [F#m]już

Ref. Bła[E]gania i łzy,
krzyk roz[F#m]paczy gdy [A]straszny po[E]znali swój [D]los.
Za [A]życia Bóg chciał im prze[E]baczyć lecz [Hm]teraz spóźniony ich [A]głos [E][D]

2. [F#m]I bogacz tam stał ale [E]tutaj pie[Hm]niądze straciły swą [F#m]moc.
[A]I skąpiec nic zabrać nie [E]zdołał by [Hm]złotem okupić swój [F#m]los.
I [A]sławni i wielcy tam [E]stali ich [Hm]wielkość podziwiał ten [F#m]świat.
Lecz [A]próżno anieli [E]szukali W swych [Hm]księgach wielkości ich [F#m]ślad.

3. [F#m]I stały sieroty i [E]wdowy.
Bóg [Hm]sobie przypomniał ich [F#m]krzyk [A]Im o smutku nie będzie już [E]mowy wszelką [Hm]łzę otrze on z oczu [F#m]ich.
I [A]stanął na sądzie też [E]pijak i [Hm]ten,
który sprzedał mu [F#m]jad I [A]ten,
co udzielił [E]licencji Wszystkich [Hm]ich koniec czeka ten [F#m]sam.

4. [F#m]I człek sprawiedliwy tu [E]przyszedł tak [Hm]myślał o sobie on [F#m]sam.
[A]Lecz tych, co Chrystusa za[E]bili ten [Hm]świat za uczciwych też [F#m]miał.
I [A]ci, co z dnia na dzień zwle[E]kali, mó[Hm]wili:
„Przecież jeszcze jest [F#m]czas”.
Śmierć [A]przyszła i czasu [E]zabrakło O [Hm]duszy pomyśleć ten [F#m]raz.
`
  },
  // Ś.P 145 | muz. D.Kucharczyk | sł. K.Roy (Až zdvihne smrti vlna hlas žalostný)
  {
    id: 9,
    numer: 9,
    tytul: "Kiedy usłyszysz",
    kategoria: "glowny",
    werset: "I widziałem umarłych, wielkich i małych, stojących przed tronem; i księgi zastały otwarte (Obj 20,12)",
    audio: "",
    pdf: "",
    tekst: `
1. [B]Kiedy [F]usłyszysz [F7]śmierci [Gm]głos,
[B]gdy twój [F]nadejdzie [B]zgon,
iść będziesz [F]musiał [F7]chcesz czy [Gm]nie,
[B]przed [F]Boży [B]tron.
[B]Jaki [F]rachunek [D#]człe[F]ku [B]zdasz za twe [D#]upadki, [B]wi[F][B]ny?
Jako [F]w Sędziego [F7]spojrzysz [Gm]twarz,
co [B]zna twe [F]wszystkie [B]czyny.

2. [B]Chwila [F]ostatnia [F7]pełna [Gm]mąk,
[B]serca [F]ostatni [B]jęk, przebrzmi,
a [F]twoje [F7]dzieła [Gm]tu,
[B]wy[F]padną [B]z rąk.
[B]Czym ty [F]się potem [D#]cie[F]szyć [B]chcesz,
gdy wszy[D#]stko, wszystko [B]stra[F][B]cisz?
A ni[F]gdy więcej,
[F7]nigdy [Gm]już, na [B]ten świat [F]nie po[B]wrócisz!

3. [B]Gdy Sę[F]dzia siądzie [F7]na swój [Gm]tron [B]i zabrz[F]mi trąby [B]ton,
Księgi Ży[F]wota [F7]wszystkie [Gm]tam,
[B]ot[F]worzy [B]On.
[B]Tam wszy[F]stko ma spi[D#]sa[F]ne [B]Bóg,
co by[D#]ło uczy[B]nio[F][B]ne na ja[F]wie lub co [F7]okrył [Gm]mrok,
to [B]będzie [F]obja[B]wione.

4. [B]Wiernie [F]wyjawi [F7]Księga [Gm]czas,
[B]gdyś ty [F]niejeden [B]raz Ducha Bo[F]żego [F7]stłumił [Gm]głos,
[B]gdy [F]karcił [B]nas.
[B]Żeś nie[F]raz deptał [D#]ła[F]skę [B]tę i świę[D#]tą krwią po[B]gar[F][B]dził,
co ciek[F]ła tam za [F7]duszę [Gm]twą,
gdy [B]Pan swe [F]życie [B]stracił.

5. [B]Kiedy [F]Sędziego [F7]święty [Gm]głos [B]smutno [F]wypowie [B]raz:
Idźcie o[F]de mnie [F7]grzeszni [Gm]precz,
[B]ja [F]nie znam [B]was!
[B]Pójdziesz, [F]a już nie [D#]znaj[F]dziesz [B]tam.
Ulgi [D#]nadziei [B]zmia[F][B]ny,
bo nie [F]ma więcej [F7]łaski [Gm]nam,
gdy [B]wyrok [F]już wy[B]dany
`
  },
  // Ś.P 6
  {
    id: 10,
    numer: 10,
    tytul: "Barankowi cześć",
    kategoria: "glowny",
    werset: "I mówili (...) : Godzien jest ten Baranek zabity wziąć (...) cześć, i chwałę (...) (Obj 5:12)",
    audio: "",
    pdf: "",
    tekst: `
1. [G]Barankowi cześć,
[C]Barankowi [G]cześć,
Barankowi cześć,
chwała [D]Mu!
[G]Barankowi cześć,
[C]Barankowi [G]cześć,
Barankowi [G]cześć,
[D7]chwała [G]Mu!
[G]Al[D7]lelu[G]ja, [C]Allelu[G]ja,
Barankowi cześć,
chwała [D]Mu!
[B7]Allelu[Em]ja, [C]Allelu[G]ja,
Barankowi cześć,
[D7]chwała [G]Mu!

2. [G]Jezus z Judy Lew,
[C]On zwycięzcą [G]jest,
bo zwyciężył już diabła [D]moc!
[G]Jezus z Judy Lew,
[C]On zwycięzcą [G]jest,
bo zwyciężył [G]już [D7]diabła [G]moc!
[G]Al[D7]lelu[G]ja, [C]Allelu[G]ja,
Pan zwyciężył już diabła [D]moc!
[B7]Allelu[Em]ja, [C]Allelu[G]ja,
Pan zwyciężył już [D7]diabła [G]moc!
`
  },
  // Ś.P 11
  {
    id: 11,
    numer: 11,
    tytul: "Dajcie Panu chwałę",
    kategoria: "glowny",
    werset: "Oddajcie Panu chwałę należną imieniu jego! (Ps 29,2)",
    audio: "",
    pdf: "",
    tekst: `
1. [B]Dajcie [F]Panu [B]chwałę,
[Gm]dajcie Panu [F]chwałę,
bo nas wy[B]kupił świętą [D#]krwią, o,
dajcie [B]Panu [F]chwa[B]łę.

2. [B]Dajcie [F]Panu [B]chwałę,
[Gm]dajcie Panu [F]chwałę!
Duchem nas [B]chrzci i ogniem [D#]Swym o,
dajcie [B]Panu [F]chwa[B]łę.

3. [B]O, daj [F]Panu [B]chwałę, [Gm]o,
daj Panu [F]chwałę!
Wysoko [B]ceń, gdy cierpisz [D#]Zań!
O, oddaj [B]Panu [F]chwa[B]łę.

4. [B]O, daj [F]Panu [B]chwałę, [Gm]o,
daj Panu [F]chwałę!
Przez ciemną [B]noc,
ty wiarą [D#]idź!
O, oddaj [B]Panu [F]chwa[B]łę.
`
  },
  // Ś.P 13 | muz. G. Nylander
  {
    id: 12,
    numer: 12,
    tytul: "Jezusowi chcę śpiewać",
    kategoria: "glowny",
    werset: "Temu, który nas umiłował i obmył nas z naszych grzechów swoją krwią (...) jemu chwała i moc na wieki wieków. Amen. (Obj 1,5-6)",
    audio: "",
    pdf: "",
    tekst: `
1. Jezu[G]sowi [C]chcę śpie[G]wać ku chwale, bo On [C]jest siłą mą, życiem [D]mym.
On ra[G]tował mnie z nę[G7]dzy i śmier[C]ci bez na[G]dziei, gdym szedł [C]świa[D7]tem [G]tym.

Ref. Tyś Swą [Em]krwią mnie wyku[D]pił mój Jezu. Tyś mnie [Em]wyrwał i [D]wiódł z drogi [G]złej.
Chcę Ci [G]śpiewać, wysła[G7]wiać Cię sta[C]le, [Am]niech Twa [G]cześć płynie wciąż [C]z du[D7]szy [G]mej.

2. Jezu[G]sowi [C]chcę śpie[G]wać ku chwale, On ra[C]dością co dnia syci [D]mnie.
Ja nie [G]mogę Go za[G7]przeć milcze[C]niem, Jego [G]sławić me ser[C]ce [D7]się [G]rwie.

3. Jezu[G]sowi [C]chcę śpie[G]wać ku chwale, pośród [C]gwaru i trosk szarych [D]dni.
Choć i [G]boleść lub bój [G7]sercem mio[C]ta, w Jego [G]głębi niech chwa[C]ła [D7]wciąż [G]brzmi.

4. Jezu[G]sowi [C]chcę śpie[G]wać ku chwale, w drodze [C]wzwyż wielbić Go z wszystkich [D]sił.
Potem [G]stać wiecznie przed [G7]Jego tro[C]nem, gdzie zba[G]wionych Go chór [C]bę[D7]dzie [G]czcił.
`
  },
  // Ś.P 25 | sł. M. Brasch
  {
    id: 13,
    numer: 13,
    tytul: "Z żądnością czekałem",
    kategoria: "glowny",
    werset: "I wzywaj mnie w dniu utrapienia; wtedy cię wybawię, a ty mnie uwielbisz (Ps 50,15)",
    audio: "",
    pdf: "",
    tekst: `
1. Z żą[C]dnością czekałem na [G]Pana w zły [C]los,
On [F]skłonił się [C]ku mnie,
wy[Dm]słuchał mój [G]głos.
Wy[C]ciągnął mnie z dołu szu[F]miącego [D7]Pan i z [C]błota lgnącego obmył [G]krwią swych [C]ran.

Ref. [C]Ty mnie ra[F]tujesz ze [C]wszelkich trwóg.
[Am]Tyś mój najwyższy Wszech[D7]mocny [G7]Bóg.
[C]Z chwałą wyznawać chcę [F]imię [D7]Twe,
bądź [C]Tobie cześć Alle[G]lu[C]ja.
Alle[F]luja, Alle[C]lu[Am]ja,
Jezu[G]sową drogą [G7]krew czci [C]serca mego śpiew.
Alle[F]luja, Alle[C]lu[Am]ja,
Jezus [C]wieczną chlubą mą, Alle[G7]lu[C]ja.

2. Na [C]skale postawił mój [G]Pan nogi [C]me, ut[F]wierdził,
po[C]silił On [Dm]sam kroki [G]mdłe A [C]w usta me włożył pieśń [F]nową dla [D7]chwał:
Zo[C]baczcie wy wszyscy co mi [G]Jezus [C]dał.

3. Do [C]tchu ostatniego tę [G]pieśń śpiewać [C]chcę,
o [F]ziemio, o [C]niebo,
słu[Dm]chajcie wy [G]mnie.
Niech [C]leci wiadomość ta [F]na wszystek [D7]świat że [C]Jezus przyjmuje grzesznych,
[G]zbawia [C]rad.

4. I [C]jam był zgubiony lecz [G]znalazł mnie [C]Pan,
przez [F]Niego ko[C]rona i [Dm]pierścień mi [G]dan.
Więc [C]odtąd uwielbiam,
wy[F]sławiam go [D7]już,
a [C]potem Go w górze będę [G]wielbił [C]wciąż.
`
  },
  // Ś.P 26
  {
    id: 14,
    numer: 14,
    tytul: "Wielbijmy Ojca",
    kategoria: "glowny",
    werset: "„W tym objawiła się miłość Boga ku nam, że zesłał Syna swego Jednorodzonego na świat, abyśmy życie mieli dzięki Niemu.” (1 J 4, 9)",
    audio: "",
    pdf: "",
    tekst: `
1. Wiel[G]bimy Ojca [C]pieniem chwał, Że [D]na świat Syna [G]Swe[D]go [G]dał,
A [G]On wśród krwawych [D]krzyża mąk Wy[G]chylił kielich [D]z Ojca [G]rąk.

Ref. O, tylko [G]moc Chrystusa krwi Otwiera [D]nam do raju [G]drzwi; Tak cudny [G]dar w Nim Bóg nam dał; Wielbijmy [D7]go swym pieniem [G]chwał!

2. Mi[G]łości świętej [C]tryska zdrój; W niej [D]znajdą grzeszni [G]po[D]kój [G]swój;
Zba[G]wiciel z serc ich [D]spędził strach, Pro[G]wadzi ich w nie[D]bieskich [G]gmach.

3. Z zgrze[G]chowych pęt nas [C]w wolność wwiodł, O[D]sładza nam piel[G]grzym[D]ki [G]trud,
On [G]też co dnia w pu[D]styni tej Nas [G]manną karmi [D]z łaski [G]Swej.
`
  },
  // Ś.P. 91 | muz. C. H. Morris | sł. C.H. Morris (Of Jesus’ love that sought me)
  {
    id: 15,
    numer: 15,
    tytul: "Chcę śpiewać o miłości",
    kategoria: "glowny",
    werset: "(Abyście) mogli pojąć (...) jaka jest (...)głębokość (...) i poznać miłość Chrystusa (...) (Ef 3,18-19)",
    audio: "",
    pdf: "",
    tekst: `
1. Chcę [G]śpiewać o miłości Jezusa w każdy [C]czas,
On z grzechów i u[G]padków wy[A7]rywa co dzień [D7]nas.
Prze[G]dziwna Jego [D]łaska nad niebo wyższą [G]jest I [C]głębsza niżli [G]morze [C]ta [D]przeradosna [G]wieść

Ref. [G]Słodszą jest mi z dnia na [C]dzień,
[D]Słodszą jest mi z dnia na [G]dzień:
Głębsza i bogatsza [C]miłość Jezusowa [G]Słodszą jest mi [D]z dnia na [G]dzień.

2. Gdy [G]Pan po ziemi chodził,
rozsiewał światła [C]blask,
Spieszyły za Nim [G]rzesze,
by [A7]czerpać z Jego [D7]łask Stru[G]dzonych zwał do [D]Siebie,
przywracał ślepym [G]wzrok,
I [C]dotąd w Swej mi[G]łości [C]mój [D]każdy śledzi [G]krok.

3. W mi[G]łości Swej niezmiernej położył życie [C]Swe Na krzyżu bez szem[G]rania,
bo [A7]tak ukochał [D7]mnie,
W mi[G]łości niezgłę[D]bionej niósł krzyż na barkach [G]Swych I [C]cicho znosił [G]męki,
[C]zdjął [D]ciężar grzechów [G]mych.
`
  },
  // Ś.P. 96 | muz. T. J Wiliams | sł. S.T Francis (O, deep, deep the love of Jesus)
  {
    id: 16,
    numer: 16,
    tytul: "O, ta miłość",
    kategoria: "glowny",
    werset: "I mogli poznać miłość Chrystusową, która przewyższa wszelkie poznanie, abyście zostali wypełnieni całkowicie pełnią Bożą (Ef 3:19)",
    audio: "",
    pdf: "",
    tekst: `
1. [Em]O, ta [B]mi[Em]łość [B]Twoja, [Em]Panie, [G]Nie[D]po[B]ję[Em]ta [B7]w cudzie [Em]swym,
Jest jak [B]mor[Em]skie [B]fale [Em]w stanie [G]Roz[D]lać [B]się [Em]tu [B]w sercu [Em]mym.
[G]Już na[D]pełnia [Em]serce [B]moje [Em]Twej mi[D]łości [Em]sil[D]ny [G]prąd,
[Em]Darzy [B]szczę[Em]ściem [B]i po[Em]kojem, [G]W nie[D]bios [B]wło[Em]ści [B7]wiedzie [Em]stąd.

2. [Em]O, ta [B]mi[Em]łość [B]Twoja, [Em]Panie, [G]Pły[D]nie [B]cią[Em]gle [B7]w szerz i [Em]wzdłuż,
Nigdy [B]pły[Em]nąć [B]nie prze[Em]stanie, [G]O[D]gar[B]nia[Em]jąc [B]rzesze [Em]dusz;
[G]Tę naj[D]głębiej [Em]oka[B]załeś, [Em]Gdyś na [D]krzyżu [Em]za [D]mnie [G]zmarł;
[Em]Tam mnie [B]z Bo[Em]giem [B]poje[Em]dnałeś, [G]Boś [D]me [B]grze[Em]chy [B7]wszystkie [Em]starł.

3. [Em]O, ta [B]mi[Em]łość [B]Twoja, [Em]Panie, [G]Nikt [D]nie [B]ko[Em]cha [B7]tak, jak [Em]Ty!
Wielkie [B]jest [Em]Twe [B]zmiło[Em]wanie, [G]Tyś [D]przy[B]sta[Em]nią [B]mocną [Em]wżdy.
[G]O, ta [D]miłość [Em]Twoja, [B]Panie, [Em]Ta jest [D]niebem [Em]w ży[D]ciu [G]mi,
[Em]Da mi [B]wiecz[Em]ne [B]królo[Em]wanie, [G]Gdzie [D]Twa [B]chwa[Em]ła [B7]cudnie [Em]lśni.
`
  },
  // ZPCh 1200 | muz. G. Pawlas-Kaletova | sł. Na podstawie Jer 13,17
  {
    id: 17,
    numer: 17,
    tytul: "Wysłuchajcie mego głosu",
    kategoria: "glowny",
    werset: "A jeśli tego nie usłuchacie, moja dusza będzie płakać w skrytości (...) bo trzoda PANA zostanie pojmana (Jer 13,17)",
    audio: "",
    pdf: "",
    tekst: `
1. [Dm]Wysłuchajcie mego głosu,
czyńcie [F]to, co nakazuję,
a bę[C]dziecie ludem [A7]moim przez cały [Dm]czas.
Gdy na moje zawołanie nie od[F]powie żaden z was wtedy [C]swoją twarz od[A7]wrócę na długi [Dm]czas.

Ref. Jeśli [F]nie usłu[C]chacie mnie w u[Gm]kryciu płakać [Dm]będę do [F]niewoli poślę was [Am]trzodo [Dm]ma

2. [Dm]Dziś odrzućcie wasze złości obrzy[F]dliwość w sercach waszych zawróć [C]do mnie Izra[A7]elu mówi [Dm]Pan.
Twoje złe postępowanie,
brak bo[F]jaźni i pokuty ugo[C]dziły w serce [A7]moje ludu [Dm]mój

3. [Dm]Słowa me poczytujecie jako [F]przedmiot drwiny waszej brak wam [C]w nim upodo[A7]bania,
brak też [Dm]czci.
Jeśli szczerze naprawicie swoje [F]drogi czyny złe,
sprawię [C]że znów powró[A7]cicie na ziemie [Dm]swe.
`
  },
  // Ch. P. K 123 | muz. A. J. Hodge | sł. A. J. Hodge (There’s a line that is drawn)
  {
    id: 18,
    numer: 18,
    tytul: "Niebezpieczny to stan",
    kategoria: "glowny",
    werset: "I nie zasmucajcie Bożego Ducha Świętego, którym jesteście zapieczętowani na dzień odkupienia (Ef 4,30)",
    audio: "",
    pdf: "",
    tekst: `
1. [G]Niebezpieczny to stan,
gdy o[C]puści cię [G]Pan i gdy Boży nie wzrusza już [D]głos.
Nowych [G]wrażeń wciąż chcesz,
z pustym [C]tłumem w mrok [G]mkniesz.
Czy to [C]warto, czy to [D]warto tak [G]żyć?

Ref. Czyś obliczył już koszt?
Ach, o[C]kropny twój [G]los!
Choćbyś zdobył na własność ten [D]świat.
Co u[G]zyskasz ty co?
Gubiąc [C]duszę tu [G]swą?
Czy to [C]warto, czy to [D]warto tak [G]żyć?

2. [G]Ty nie wahasz się nie,
wieczne [C]szczęście dać [G]swe,
za marności nietrwałe jak [D]nić!
Grzechu [G]błysk wabi cię,
w złudną [C]toń rzucasz [G]się,
czy to [C]warto, czy to [D]warto tak [G]żyć?

3. [G]Póki Boży głos brzmi i ot[C]warte są [G]drzwi,
pośpiesz w jego miłości się [D]skryć!
Zlicz stra[G]cone swe dni,
potem [C]powiesz i [G]ty:
O, nie [C]warto, nie,
nie [D]warto tak [G]żyć!
`
  },
  // Ś.P 192 | muz. Tradycyjna melodia irlandzka | sł. I. Watts (Alas, and did my Saviour bleed)
  {
    id: 19,
    numer: 19,
    tytul: "O mów, czy krew Swą",
    kategoria: "glowny",
    werset: "On sam w swoim ciele poniósł nasze grzechy na drzewo, abyśmy przestali żyć dla grzechów, a żyli dla sprawiedliwości. Jego rany was uzdrowiły (1 P 2,24)",
    audio: "",
    pdf: "",
    tekst: `
1. [D#]O [Cm]mów, czy [Cm7]krew swą [G#]wylał [D#]Pan,
czy [Fm]tak[D#]że [G#]za [B]mnie [Cm]zmarł?
[Cm]Że [G#]skłonił [D#]głowę [Fm]pełną [B]ran,
[G#]czy [D#]dla [Fm]mnie [G#]jest ten [Cm]dar?

Ref. [B]Je[D#][G#]zus za [B]mnie [D#]zmarł On [D#]za [Cm]Cie[D#]bie [G#]zmarł!
[D#]O [Cm]za nas [Cm]wszystkich [G#]poniósł [D#]Pan cię[Fm]ża[D#]ry [G#]wiecz[B]nych [Cm]kar!

2. [D#]Czy [Cm]zaniósł [Cm7]On na [G#]krzyża [D#]pień o[Fm]wo[D#]ce [G#]mo[B]ich [Cm]win?
[Cm]Czy [G#]kochał [D#]do os[Fm]tatnich [B]tchnień [G#]nę[D#]dzni[Fm]ka [G#]Boży [Cm]Syn?

3. [D#]Za[Cm]kryło [Cm7]słońce [G#]blasku [D#]wdzięk,
za[Fm]kry[D#]ło [G#]gru[B]bą [Cm]ćmą,
[Cm]gdy [G#]Pan os[D#]tatni [Fm]wydał [B]jęk,
[G#]od[D#]da[Fm]jąc [G#]duszę [Cm]Swą.

4. [D#]Ze [Cm]wstydu [Cm7]twarz mą [G#]muszę [D#]skryć i w [Fm]pro[D#]chu [G#]ko[B]rzyć [Cm]się.
[Cm]I [G#]łzami [D#]Jego [Fm]nogi [B]zmyć [G#]z wdzię[D#]czno[Fm]ścią [G#]w sercu [Cm]mym.

5. [D#]Nie [Cm]wyrwę [Cm7]się z mych [G#]grzechów [D#]sam,
tu [Fm]nie [D#]po[G#]mo[B]gą [Cm]łzy.
[Cm]Moc [G#]grzechu [D#]we mnie [Fm]zniszcz i [B]złam [G#]i [D#]przyjm [Fm]me [G#]serce [Cm]Ty!
`
  },

  // ---- Róża Sarońska: wzór wpisu (odkomentuj i uzupełnij) ----
  // {
  //   id: "roza-1",
  //   numer: 1,
  //   tytul: "Tytuł pieśni",
  //   kategoria: "mlodziez",
  //   werset: "",
  //   audio: "",
  //   pdf: "",
  //   tekst: `
  // 1. [C]Pierwsza [G]linia
  // `
  // },
];
