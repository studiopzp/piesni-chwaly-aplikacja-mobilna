/*
  BAZA PIEŚNI – "Pieśni Chwały"
  --------------------------------------------------------------
  Pola:
    id        – unikalny identyfikator: liczba (1) lub tekst bez spacji (np. "moja-piesn")
    numer     – liczba całkowita (lista sortuje się rosnąco po tym polu)
    numerLabel – (opcjonalnie) numer wyświetlany zamiast liczby, np. "19 (2)" dla drugiej wersji pieśni
    tytul     – tytuł pieśni
    kategoria – "glowny" (Pieśni Chwały) albo "mlodziez" (Róża Sarońska)
    werset    – (opcjonalnie) werset z Biblii wyświetlany nad tekstem, w formacie:
                "Treść wersetu (Odnośnik)", np. "… nie może (2 Tm 2,13)". Bez wersetu wpisz "".
                Kilka wersetów: tablica ["Werset 1 (Odn.)", "Werset 2 (Odn.)"].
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
1. Jezu[G]sowi [C]chcę śpie[G]wać ku chwale,
bo On [C]jest siłą mą,
życiem [D]mym.
On ra[G]tował mnie z nę[G7]dzy i śmier[C]ci bez na[G]dziei,
gdym szedł [C]świa[D7]tem [G]tym.

Ref. Tyś Swą [Em]krwią mnie wyku[D]pił mój Jezu.
Tyś mnie [Em]wyrwał i [D]wiódł z drogi [G]złej.
Chcę Ci [G]śpiewać,
wysła[G7]wiać Cię sta[C]le,
[Am]niech Twa [G]cześć płynie wciąż [C]z du[D7]szy [G]mej.

2. Jezu[G]sowi [C]chcę śpie[G]wać ku chwale,
On ra[C]dością co dnia syci [D]mnie.
Ja nie [G]mogę Go za[G7]przeć milcze[C]niem,
Jego [G]sławić me ser[C]ce [D7]się [G]rwie.

3. Jezu[G]sowi [C]chcę śpie[G]wać ku chwale,
pośród [C]gwaru i trosk szarych [D]dni.
Choć i [G]boleść lub bój [G7]sercem mio[C]ta,
w Jego [G]głębi niech chwa[C]ła [D7]wciąż [G]brzmi.

4. Jezu[G]sowi [C]chcę śpie[G]wać ku chwale,
w drodze [C]wzwyż wielbić Go z wszystkich [D]sił.
Potem [G]stać wiecznie przed [G7]Jego tro[C]nem,
gdzie zba[G]wionych Go chór [C]bę[D7]dzie [G]czcił.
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

3. Z [G]grzechowych pęt nas [C]w wolność wwiodł, O[D]sładza nam piel[G]grzym[D]ki [G]trud,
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
    numerLabel: "19 (1)",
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
  // Ś.P 192 | muz. Tradycyjna melodia irlandzka | sł. I. Watts (Alas, and did my Saviour bleed)
  {
    id: "19-2",
    numer: 19,
    numerLabel: "19 (2)",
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
[B]Czy [D#]zaniósł On [G#]na krzy[B]ża [D#]pień owo[D#]ce [Cm]mo[D#]ich [G#]win?
[D#]Czy [Cm]kochał [Cm]do o[G#]statnich [D#]tchnień nędz[Fm]ni[D#]ka [G#]Bo[B]ży [Cm]Syn?

2. [D#]Za[Cm]kryło [Cm7]słońce [G#]blasku [D#]wdzięk,
za[Fm]kry[D#]ło [G#]gru[B]bą [Cm]ćmą,
[Cm]gdy [G#]Pan o[D#]statni [Fm]wydał [B]jęk,
[G#]od[D#]da[Fm]jąc [G#]duszę [Cm]Swą.
[B]Ze [D#]wstydu twarz [G#]mą mu[B]szę [D#]skryć i w pro[D#]chu [Cm]ko[D#]rzyć [G#]się,
[D#]I [Cm]łzami [Cm]Jego [G#]nogi [D#]zmyć z wdzię[Fm]czno[D#]ścią [G#]w ser[B]cu [Cm]mym.

3. [D#]Nie [Cm]wyrwę [Cm7]się z mych [G#]grzechów [D#]sam,
tu [Fm]nie [D#]po[G#]mo[B]gą [Cm]łzy.
[Cm]Moc [G#]grzechu [D#]we mnie [Fm]zniszcz i [B]złam [G#]i [D#]przyjm [Fm]me [G#]serce [Cm]Ty!
[B]O [D#]mów, czy krew [G#]Swą wy[B]lał [D#]Pan,
czy tak[D#]że [Cm]za [D#]mnie [G#]zmarł?
[D#]Że [Cm]skłonił [Cm]głowę [G#]pełną [D#]ran,
czy [Fm]dla [D#]mnie [G#]jest [B]ten [Cm]dar?
`
  },
  // muz. W. S. Hays | sł. C.W. Fry (Lily of the Valley)
  {
    id: 20,
    numer: 20,
    tytul: "Mym przyjacielem",
    kategoria: "glowny",
    werset: ["Jestem różą Saronu i lilią dolin (PnP 2:1)", "Mój umiłowany jest (...) najznakomitszy spośród dziesięciu tysięcy (PnP 5:10)"],
    audio: "",
    pdf: "",
    tekst: `
1. [F]Mym przyjacielem Jezus,
On [B]wszystkim dla mnie [F]jest,
najpiękniejszym wśród tysięcy w świecie [C7]tym.
On [F]jest mą lilią dolin i [B]widzę tylko [F]w Nim oczyszczenia [C7]z win i wszelkiej siły [F]zdrój.
Gdym [B]smutny mam pociechę,
o[F]parcie w doli złej.
Na [C#m]Niego mogę złożyć ciężar [C7]swój.
On [F]jest mą lilią dolin,
mym [B]światłem w ciemną [F]noc.
Najpiękniejszym [C7]wśród tysięcy w świecie [F]tym.

2. [F]Ilekroć tutaj cierpię,
On [B]zawsze przy mnie [F]jest,
pośród pokus on warownym grodem [C7]mi.
Jam [F]wszystko Dlań porzucił,
a [B]wszelkie bożki [F]me z mego serca [C7]wyrwał,
Ducha Swego [F]wlał.
I [B]choćby wróg mnie kusił,
po[F]rzuciłby mnie świat,
w moim [C#m]Zbawcy wiary mej osiągnę [C7]cel.
On [F]jest mą lilią dolin,
mym [B]światłem w ciemną [F]noc.
Najpiękniejszym [C7]wśród tysięcy w świecie [F]tym.

3. [F]On nigdy nie porzuci, nie,
[B]nie opuści [F]mnie póki pełnię Jego wolę w życiu [C7]tym.
Nie [F]lękam się niczego,
mur [B]ognia wokół [F]mnie,
Swoją manną [C7]z nieba nasyci mój [F]głód.
Aż [B]weźmie mnie do siebie i [F]wiecznie będę z nim i [C#m]ujrzę te oblicze pełne [C7]łask.
On [F]jest mą lilią dolin,
mym [B]światłem w ciemną [F]noc.
Najpiękniejszym [C7]wśród tysięcy w świecie [F]tym.
`
  },
  // Ch. P. K 92 | muz. F.M. Davis | sł. M.A. Kidder (Lord i care not for riches)
  {
    id: 21,
    numer: 21,
    tytul: "Ja nie pragnę",
    kategoria: "glowny",
    werset: "(...) cieszcie się raczej, że wasze imiona są zapisane w niebie (Łk 10:20)",
    audio: "",
    pdf: "",
    tekst: `
1. [G#]Ja nie pragnę tu skarbów,
ani [C#]złota tu [G#]chcę,
tylko pragnąłbym wiedzieć czy Pan kocha i [D#]mnie?
Moja [G#]dusza jest smutna,
w niepe[C#]wności aż [G#]drżę:
Czy w tej Księdze Ży[C#]wota znajdę [G#]imię [D#]też [G#]swe?

Ref. Tego tylko ja chcę i o jednym wciąż [D#]śnię,
aby [G#]w Księdze Ży[C#]wota znaleźć [G#]imię [D#]też [G#]swe.

2. [G#]Moich grzechów jest wiele,
tak czer[C#]wonych jak [G#]krew,
ale Jezus powiedział:
„Będą bielsze nad [D#]śnieg!”
Swoją [G#]krwią On mnie omył,
przeto [C#]spytać też [G#]śmiem:
Czy w tej Księdze Ży[C#]wota znajdę [G#]imię [D#]też [G#]swe?

3. [G#]Wiem, że Jezus wybawił,
na się [C#]winy wziął [G#]me,
przeto będę mu wierny,
zawsze kochać go [D#]chcę!
Wiem, że [G#]Zbawca już czeka u nie[C#]bieskich Swych [G#]bram,
całym sercem w to [C#]wierzę:
Moje [G#]imię [D#]jest [G#]tam!
`
  },
  // Ch. P. K 77 | muz. E.A Hoffman | sł. E.A. Hoffman (Are you washed in the blood)
  {
    id: 22,
    numer: 22,
    tytul: "Czy Twój grzech",
    kategoria: "glowny",
    werset: "(...) a krew Jezusa Chrystusa, jego Syna, oczyszcza nas z wszelkiego grzechu (1 J 1,7)",
    audio: "",
    pdf: "",
    tekst: `
1. Czy twój [G]grzech jest zmyty czyś ty [C]czysty [G]już?
Czy cię [G]Jezus już [A7]obmył Swą [D7]krwią?
Czy masz [G]w sercu [G7]pokój czy się [C]lękasz burz?
Czy cię [G/D]Jezus już [D7]obmył Swą [G]krwią?

Ref. Czyś ty [G]już świętą [C]krwią z wszystkich [G]grzechów ob[A7]myty i [D7]win?
Czy Twa [G]szata czysta,
biała [C]jako śnieg?
Czy ją [G]obmył Swą [D7]krwią Boży [G]Syn?

2. Czy ty [G]chodzisz z Panem tutaj [C]w każdy [G]dzień?
Czy cię [G]Jezus już [A7]obmył Swą [D7]krwią?
I do [G]życia [G7]siły czerpiesz [C]tylko Zeń?
Czy cię [G/D]Jezus już [D7]obmył Swą [G]krwią?

3. A gdy [G]Pan nasz przyjdzie czy po[C]witasz [G]Go?
Czy cię [G]Jezus już [A7]obmył Swą [D7]krwią?
Czyś Go [G]przyjąć [G7]gotów i z Nim [C]w chwałę wnijść?
Czy cię [G/D]Jezus już [D7]obmył Swą [G]krwią?

4. A więc [G]porzuć grzech swój porzuć [C]ziemskie [G]zło,
Jezus [G]Ciebie ob[A7]myje Swą [D7]krwią!
On Ci [G]pomóc [G7]pragnie nie od[C]rzucaj Go,
Jezus [G/D]Ciebie ob[D7]myje Swą [G]krwią!
`
  },
  // Ch.P.K. 64 | muz. W.L.Thompson | sł. W.L.Thompson (Softly and tenderly)
  {
    id: 23,
    numer: 23,
    tytul: "Cicho, łagodnie",
    kategoria: "glowny",
    werset: "Pójdźcie do mnie wszyscy, którzy jesteście spracowani i obciążeni, a Ja wam dam ukojenie (Mt 11:28)",
    audio: "",
    pdf: "",
    tekst: `
1. [G]Cicho, łagodnie nasz [C]Pan nawo[G]łuje,
[Em]woła On [A7]ciebie i [D]mnie.
[D7][G]Spójrz, tam na progu jak [C]On ocze[G]kuje,
czeka [C]On [G]ciebie [D7]i [G][C]mnie.

Ref. [G]O, [D]pójdź, [D7]O, [G]pójdź [D][G][D]śpiesznie do [E7]domu [A7]ty [D]pójdź!
[D7][G]Cicho, poważnie nasz [C]Pan nawo[G]łuje,
[Em]biedny [C]grzesz[G]niku [D7]o, [G][C]pójdź!
[G]

2. [G]Czemu chcesz zwlekać,
gdy [C]Jezus tak [G]prosi?
[Em]Prosi On [A7]ciebie i [D]mnie.
[D7][G]Czas tak ucieka,
śmierć [C]plon swój wciąż [G]kosi,
skosi [C]też [G]ciebie [D7]i [G][C]mnie.

3. [G]Łaskę i miłość nam [C]Bóg obie[G]cuje,
[Em]łaskę dla [A7]ciebie i [D]mnie.
[D7][G]Grzechy i winy też [C]wszystkie da[G]ruje,
Zbawi [C]On [G]ciebie [D7]i [G][C]mnie.
`
  },
  // muz. C.H, Gabriel | sł. C.H. Gabriel (Send the light)
  {
    id: 24,
    numer: 24,
    tytul: "Dziś wołanie słychać",
    kategoria: "glowny",
    werset: "Wy jesteście światłem świata (Mt 5:14)",
    audio: "",
    pdf: "",
    tekst: `
1. Dziś wo[G]łanie słychać znad wzburzonych fal:
„Światło [D]nieś!”
„Światło [G]nieś!”
Wciąż są dusze chore chce je zbawić Pan,
Światło [D]nieś!
Światło [G]nieś!

Ref. Światło [G]nieś!
Nieś Ewangelii blask,
niech roz[D]proszy ciemne [G]mgły!
Światło nieś, niech święte życie lśni,
bądźmy [D]światłem w świecie [G]złym!

2. Słychać [G]jeszcze dzisiaj macedoński zew:
„Światło [D]nieś!”,
„Światło [G]nieś!”.
Wszystko oddaj Zbawcy wszak On przelał krew.
Światło [D]nieś!
Światło [G]nieś!

3. Niechże [G]pierzchnie pycha z serca wszelkie zło,
Światło [D]nieś, Światło [G]nieś!
Żeby Pan nas mógł obdarzyć łaską Swą,
Światło [D]nieś!
Światło [G]nieś!

4. Nie u[G]legaj światu,
mocy jego złud,
Światło [D]nieś, Światło [G]nieś!
Zbawca w niebie nas nagrodzi za nasz trud,
Światło [D]nieś!
Światło [G]nieś!
`
  },
  // muz. W.H. Doane | sł. F.J. Crosby (Rescue the perishing)
  {
    id: 25,
    numer: 25,
    tytul: "Nieś pomoc ginącym",
    kategoria: "glowny",
    werset: "A innych w bojaźni ratujcie, wyrywając ich od ognia (Jud 1:23)",
    audio: "",
    pdf: "",
    tekst: `
1. [B]Nieś pomoc ginącym,
[D#]wyrwij z rąk [B]śmierci,
[F]nieś światło [B]tym,
których [C7]spowiła [F7]noc.
[B]Błądzącym drogę wskaż,
[D#]podnieś u[B]padłych,
[F]mów o Je[B]zusie,
co [D#]zba[F]wić ma [B]moc.

Ref. [F]Nieś pomoc [B]ginącym,
[F]wyrwij z rąk [B]śmierci,
[D#]Jezus przez łaskę [B]Swą,
[D#]zba[F]wić ich [B]chce.

2. [B]Choć się wzbraniają wciąż,
[D#]on jeszcze [B]czeka,
[F]gdy w łzach po[B]kuty mu [C7]padną do [F7]nóg.
[B]Jezus każdego chce [D#]przyjąć czło[B]wieka,
[F]jeśli ten [B]z wiarą po[D#]wie[F]rzy się [B]Mu.

3. [B]Wszelakie serca co [D#]kusiciel [B]zranił,
[F]On chce uz[B]drowić dać [C7]im pokój [F7]Swój.
[B]To, co złamane jest,
[D#]On znów pod[B]niesie,
[F]by struny [B]co pękły [D#]za[F]brzmiały [B]znów.

4. [B]Nieś pomoc ginącym,
[D#]rozkaz to [B]Pana,
[F]On da ci [B]siłę,
byś [C7]sprostać mu [F7]mógł.
[B]Gdy dokończymy bój [D#]ziemskiej piel[B]grzymki,
[F]Pan nas przy[B]wita u [D#]nie[F]bieskich [B]wrót
`
  },
  // Ś.P 213 | muz. W. H. Bradbury | sł. Ch. Elliot (Just as I am)
  {
    id: 26,
    numer: 26,
    tytul: "Tak jakim jest",
    kategoria: "glowny",
    werset: "tego, który przychodzi do mnie, nie wyrzucę precz (Ew. Jana 6,37)",
    audio: "",
    pdf: "",
    tekst: `
1. [C]Tak, jakim jest nic [G]nie mam, [C]nie,
Prócz [G]tego, że mnie [F]głos Twój [C]zwie,
Że krew Twa lała się [F]za mnie;
Ba[C]ranku Boży, [G]idę [C]już!

2. [C]Tak, jaki jestem,
[G]pełen [C]wad, Ob[G]darty z niewin[F]ności [C]szat,
By w serce promyk ła[F]ski wpadł,
Tak [C]idę już, Ba[G]ranku [C]mój!

3. [C]Tak, jaki jestem,
[G]pełen [C]skruch, Od[G]waga ma roz[F]wiana [C]w puch;
W Twej łasce tylko u[F]fa duch,
Więc [C]idę już, Ba[G]ranku [C]mój!

4. [C]Tak jakim jest Tyś [G]łaskaw [C]mi,
Prze[G]baczasz i o[F]mywasz [C]z win,
Dla Twych obietnic wie[F]rzę Ci Ba[C]ranku Boży,
[G]idę [C]już!

5. [C]Tak, jaki jestem,
[G]Panie [C]mój, Mi[G]łością Swoją [F]serce [C]zgój,
Bym wiecznie już pozo[F]stał Twój,
Ba[C]ranku Boży, [G]idę [C]już!
`
  },
  // Ś.P 253 | muz. C. H. Morris | sł. C. H. Morris (Nearer, still Nearer)
  {
    id: 27,
    numer: 27,
    tytul: "Bliżej, o bliżej",
    kategoria: "glowny",
    werset: "Przybliżcie się do Boga, a On przybliży się do was (Jk 4,8)",
    audio: "",
    pdf: "",
    tekst: `
1. [C]Bliżej o, [G]bliżej [Am]wznieś [F]mię i [C]tul [F]Do Siebie, [C]Chryste,
przez [D]radość i [G]ból!
[C]Trzymaj mię [G]za[C]wsze [F]na sercu [G]swym,
[C]Sy[F]nu czło[C]wieczy,
i [G]nocą, i [C]dniem,
[F]Synu czło[C]wie[D7]czy,
i [G7]nocą i [C]dniem!

2. [C]Bliżej, o, [G]bliżej!
[Am]Tu [F]mnie nie [C]stać [F]Na nic,
co [C]bym Ci, mój [D]Panie,
mógł [G]dać.
[C]Ach, tylko [G]ser[C]ce [F]skażone [G]mam;
[C]Weź [F]je, mój [C]Królu,
i [G]oczyść je [C]Sam,
[F]Weź je, mój [C]Kró[D7]lu,
i [G7]oczyść je [C]Sam!

3. [C]Bliżej, o, [G]bliżej!
[Am]Po[F]rzucić [C]chcę [F]Wszystko,
co [C]jeszcze do [D]świata mię [G]rwie,
[C]Co mi od[G]ry[C]wa [F]łaski Twej [G]dar;
[C]Świe[F]ckie roz[C]kosze i [G]złudny ich [C]czar,
[F]Świeckie roz[C]ko[D7]sze i [G7]złudny ich [C]czar.

4. [C]Bliżej, o, [G]bliżej!
[Am]Me [F]więzy [C]skrusz;
[F]Niech w nich nie [C]muszę sza[D]motać się [G]już;
[C]By się Twe [G]ży[C]cie [F]w mym mogło [G]lśnić,
[C]Bym [F]w Tobie, [C]Jezu,
praw[G]dziwie mógł [C]żyć,
[F]Bym w Tobie, [C]Je[D7]zu,
praw[G7]dziwie mógł [C]żyć!
`
  },
  // Ś.P 285 | muz. L. E. Jones | sł. L. E. Jones (Power in the blood)
  {
    id: 28,
    numer: 28,
    tytul: "Pragniesz-li przekleństw",
    kategoria: "glowny",
    werset: "W Nim mamy odkupienie przez Jego krew, odpuszczenie grzechów (Ef 1,7)",
    audio: "",
    pdf: "",
    tekst: `
1. [G]Pragniesz-li przekleństw swych [C]grzechów się [G]zbyć,
Jest [D]moc w świętej krwi,
[G]moc w świętej krwi.
[G]O, pójdź, byś zawsze po[C]kojem mógł [G]żyć Gdyż [D]nas święta oczyszcza [G]krew.

Ref. O, jest moc, moc,
[C]o przecudna [G]moc W świętej [D]krwi,
w świętej [G]krwi!
O, jest moc, moc,
[C]zwycięstw pełna [G]moc W świętej [D]Zbawicie[D7]lowej [G]krwi!

2. [G]Czy chciałbyś żądz swego [C]ciała się [G]zbyć?
Jest [D]moc w świętej krwi,
[G]moc w świętej krwi.
[G]Z Golgoty krew wszelki [C]brud może [G]zmyć;
Zwy[D]ciężysz przez moc świętej [G]krwi.

3. [G]Czy chciałbyś bielszym być,
[C]bielszym niż [G]śnieg?
Jest [D]moc w świętej krwi,
[G]moc w świętej krwi.
[G]Dla serc zbolałych naj[C]lepszy w niej [G]lek;
O[D]czyszczenie jest w świętej [G]krwi.

4. [G]Czy chcesz z Chrystusem swe [C]życie tu [G]wieść?
Jest [D]moc w świętej krwi,
[G]moc w świętej krwi.
[G]Chcesz-li żyć Panu i [C]chwałę Mu [G]nieść?
Co[D]dziennie masz siłę w tej [G]krwi.
`
  },
  // Ś.P 297 | muz. P. P. Bliss | sł. H. G. Spafford (When peace like a river)
  {
    id: 29,
    numer: 29,
    tytul: "Gdy pokój niebieski",
    kategoria: "glowny",
    werset: "PAN jest moim działem – mówi moja dusza – dlatego mam w nim nadzieję (Tr 2,34)",
    audio: "",
    pdf: "",
    tekst: `
1. Gdy [C]pokój niebieski Bóg [G]w duszę mi [C]tchnie,
Choć [Am]burzy za[D]graża mi [G]szał,
To [C]jednak we [F]wierze pieśń [D]chwały Mu [G]ślę:
Błogo [C]mi, w Panu [F][G]mam wiecz[C]ny dział!

Ref. Błogo mi, [G]błogo mi,
[C]błogo [F]mi, W Panu [G]mam wieczny [C]dział!

2. Gdy [C]trwogą śmiertelną przej[G]muje mnie [C]wróg I [Am]grozi mi [D]wciąż jego [G]strzał,
To [C]wiem, że zło[F]śnika Zba[D]wiciel już [G]zmógł,
Że zu[C]pełne zwy[F][G]cięstwo [C]mi dał.

3. Ba[C]ranek już zgładził grze[G]chowy dług [C]mój,
Gdy [Am]za mnie prze[D]kleństwem się [G]stał I [C]za mnie na [F]krzyżu On [D]żywot dał [G]Swój.
Moja [C]duszo, nie [F][G]żałuj [C]Mu chwał!

4. Już [C]żyję w Chrystusie,
On [G]gwiazdą jest [C]mą,
W ciem[Am]nościach nie [D]będę się [G]bał;
Ni [C]męki ni [F]burze za[D]szkodzić mi [G]śmią,
W Nim po[C]koju wiecz[F][G]nego [C]mam dział.
`
  },
  // Ś.P 448 | muz. L. Mason | sł. S. F. Adams (Nearer my God to Thee)
  {
    id: 30,
    numer: 30,
    tytul: "Ku Tobie, Boże mój",
    kategoria: "glowny",
    werset: "Nawet kiedy będę szedł doliną cienia śmierci, nie będę bał się złego, bo Ty jesteś ze mną (Ps 23,4)",
    audio: "",
    pdf: "",
    tekst: `
1. [C]Ku Tobie, [F]Boże mój,
[C]Ku Tobie [G]wzwyż!
[C]Przez ciężki [F]życia znój,
[C]Przez [G]trud i [C]krzyż.
Choć [F]mi wśród [C]życia dróg Zagładą [F]grozi [G]wróg,

Ref. [C]Ku Tobie, [F]Boże mój,
[C]Ku [G]Tobie [C]wzwyż!

2. [C]Choć mi w piel[F]grzymki czas [C]I w ciemną [G]noc [C]Za łoże [F]twardy głaż [C]Da [G]złości [C]moc,
Spocz[F]nę tam [C]błogim snem,
Wszak zawsze [F]hasłem [G]mym:

3. [C]Choć stromą [F]drogą Bóg [C]Do raju [G]wrót [C]Prowadzi [F]pośród trwóg [C]Swój [G]wierny [C]lud,
Lecz [F]w górze [C]pieśń tam brzmi Ku Twojej, [F]Zbawco, [G]czci;

4. [C]Nastanie [F]wkrótce dzień [C]Radości, [G]łask;
[C]Rozproszy [F]nocy cień [C]Wnet [G]słońca [C]blask.
I [F]ujrzę [C]smutku łez Już osta[F]teczny [G]kres;

5. [C]Choć drogę [F]kryje mrok,
[C]Choć ciężki [G]skon,
[C]Kieruję [F]duszy wzrok [C]Przed [G]Ojca [C]tron.
Zwy[F]cięstwa [C]nucę psalm I niosę [F]pęki [G]palm
`
  },
  // Ś.P 262 | muz. K. Hławiczka | sł. K. Hławiczka
  {
    id: 31,
    numer: 31,
    tytul: "Królu mój, Królu chwały",
    kategoria: "glowny",
    werset: "(...) wszystko uznaję za szkodę wobec doniosłości, jaką ma poznanie Jezusa Chrystusa (Flp 3,8)",
    audio: "",
    pdf: "",
    tekst: `
1. [D]Królu mój, Królu [Em]chwały,
[A]Tyś mój cel, me pra[D]gnienie;
Jestem [Am]Twój, jestem [Em]cały,
[A]Twoim każde me [D]tchnienie!

2. [D]Tobie woń sieją [Em]róże,
[A]Ptasząt wielbią Cię [D]pienia,
Niech i [Am]ja Tobie [Em]służę [A]Każdą chwilą i[D]stnienia.

3. [D]Chcę się słowem Twym [Em]żywić,
[A]Tobą żyć dniem i [D]nocą;
Aż do [Am]krwi się sprze[Em]ciwić,
[A]Walcząc z grzechem prze[D]mocą.

4. [D]Chcę się wyrzec wszyst[Em]kiego,
[A]Co do Ciebie nie [D]zbliża,
Chcę wśród [Am]ludu mo[Em]jego [A]Głosić moc Twego [D]krzyża!

5. [D]Oto jestem, mój [Em]Królu,
[A]Na Twe czekam roz[D]kazy,
Nie znam [Am]ofiar,
ni [Em]bólu, [A]Chcę je pełnić bez [D]zmazy!
`
  },
  // Ś.P 321 | muz. C. Stebbins | sł. A. A. Pollard (Have Thine own way Lord)
  {
    id: 32,
    numer: 32,
    tytul: "Bądź wola Twoja",
    kategoria: "glowny",
    werset: "Nie moja wola, lecz Twoja niech się stanie (Łk 22,42)",
    audio: "",
    pdf: "",
    tekst: `
1. [D]Bądź wola [G]Two[D]ja,
o Panie [A]mój, Skrusz i przekształtuj w obraz mnie [D]Swój!
Tyś jest garn[G]ca[D]rzem,
jam gliną [G]Twą,
Chętnie się [D]poddam,
[A]byś rządził [D]mną.

2. [D]Bądź wola [G]Two[D]ja,
o Panie [A]mój, Doświadcz mnie Mistrzu,
jam uczeń [D]Twój!
Pragnę w o[G]fie[D]rze złożyć Ci [G]się,
Ty nad śnieg [D]bielszym [A]Sam uczyń [D]mię!

3. [D]Bądź wola [G]Two[D]ja,
o Panie [A]mój, Zabierz me troski,
rany me [D]zgój!
Słabym, lecz [G]Ty [D]masz dla mnie sił [G]dość;
Dotknij mnie, [D]ulecz,
[A]w sercu mym [D]gość!

4. [D]Bądź wola [G]Two[D]ja,
o Panie [A]mój, Wodą żywota serce me [D]pój!
Niech mię na[G]peł[D]ni Duch Święty [G]Twój,
By życia [D]Twego [A]trysł ze mnie [D]zdrój!
`
  },
  // muz. G.M Elridge | sł. G.M. Elridge
  {
    id: 33,
    numer: 33,
    tytul: "O jakże są szczęśliwi ci",
    kategoria: "glowny",
    werset: "I wojska w niebie podążały za Nim na białych koniach, obleczone w cienki len, biały i czysty (Obj 19:14)",
    audio: "",
    pdf: "",
    tekst: `
1. [D#]O, jakże [Cm]są szczęśliwi ci,
co [G#]zwyciężyli [D#]świat [B][Cm]W pokorze wiedli [G#]dobry [D#]bój i [G#]wieniec [D#]im o[G#]biecał [D#]Pan.
Co [Fm]znieśli [B]życia [D#]znój.

2. [D#]Od bólów, [Cm]trosk odpoczną tam,
gdzie [G#]już nie będzie [D#]łez.
[B][Cm]W wieczności ujrzą [G#]Zbawcy [D#]twarz,
o [G#]śmierci [D#]żądła [G#]twego [D#]kres!
Pod [Fm]Pana [B]skrzydłem [D#]są.

3. [D#]Ubrani [Cm]w czysty,
biały len, Ba[G#]ranek wiedzie [D#]ich.
[B][Cm]Z owoców życia [G#]będą [D#]jeść,
ze [G#]źródła [D#]życia [G#]będą [D#]pić.
Zwy[Fm]cięstwa [B]śpiewać [D#]pieśń.
`
  },
  // Ś.P. 546 | muz. J. M. Black | sł. J. M. Black
  {
    id: 34,
    numer: 34,
    tytul: "Kiedy wieczny dzień zaświta",
    kategoria: "glowny",
    werset: "",
    audio: "",
    pdf: "",
    tekst: `
1. [C]Kiedy wieczny dzień zaświta,
a czas już [F]zakończy [C]się,
Kiedy z grobów Pan zawoła wszystkich [G]Sam,
Mi[C]liony muszą stanąć przed tron [F]Boga z wszystkich [C]ziem;
A gdy Swoich Pan [G]zawoła,
będę [C]tam.

Ref. Gdy Swych wiernych Pan zawoła,
Gdy Swych [Dm]wiernych Pan za[G]woła,
Gdy Swych [C]wiernych Pan za[F]woła,
Przez za[C]sługę mego [G]Zbawcy będę [C]tam.

2. [C]Gdy zapłonie świat płomieniem sądów w strasz[F]nym Pańskim [C]dniu,
Wrogom Swoim:
Idźcie precz!
Pan powie [G]Sam,
Lecz [C]się mile do tych skłoni,
co są [F]po prawicy [C]Mu;
Kiedy ich zawo[G]ła,
będę także [C]tam.

3. [C]Więc z powagą i pilnością myślmy o [F]dniu Pańskim [C]tym,
Wypełniajmy to,
co Pismo mówi [G]nam,
By[C]śmy mogli prosić:
„Przyjdź wnet,
jam go[F]towym sługą [C]Twym!”
A gdy Swoich Pan [G]zawoła,
będę [C]tam.
`
  },
  // muz. W. H. Doane | sł. F. J. Crosby
  {
    id: 35,
    numer: 35,
    tytul: "Nie omijaj mnie",
    kategoria: "glowny",
    werset: "Mój Panie, jeśli znalazłem teraz łaskę w Twoich oczach, nie omijaj, proszę swego sługi (Rdz 18:3)",
    audio: "",
    pdf: "",
    tekst: `
1. [D]Nie omijaj [G]mnie o [D]Zbawco [A]z serca proszę [D]Cię.
[D]Kiedy innych [G]zwiesz do [D]Siebie,
[A]nie omijaj [D]mnie!

Ref. Zbawco, [G]Zbawco [D]z serca proszę [A]Cię,
[A7][D]Kiedy innych [G]zwiesz do [D]Siebie,
[A]nie omijaj [D]mnie!

2. [D]W Tobie szukam [G]odpocz[D]nienia,
[A]gdy przed tronem [D]Twym,
[D]na kolanach [G]błagam [D]proszę,
[A]wiarą ożyw [D]mnie!

3. [D]Ufam tylko [G]Twym za[D]sługom,
[A]szukam tylko [D]Cię,
[D]ulecz duszę [G]mą zła[D]maną,
[A]łaską ocal [D]mnie!

4. [D]Ty krynico [G]mej po[D]ciechy,
[A]ponad życie [D]me,
[D]któż na ziemi [G]obok [D]Ciebie,
[A]w niebie jak nie [D]Ty!
`
  },
  // ZPCh 905
  {
    id: 36,
    numer: 36,
    tytul: "W siną dal",
    kategoria: "glowny",
    werset: "Prosimy was też, bracia, (...) pocieszajcie bojaźliwych, podtrzymujcie słabych (1 Tes 5:14)",
    audio: "",
    pdf: "",
    tekst: `
1. [Dm]W siną dal, w siną dal,
w siną dal poleciały żu[A]rawie,
za polany i las,
tam gdzie wichry buszują po [Dm]stawie.
Ale [D]lecieć już im,
ale lecieć już [D7]im brakło [Gm]siły,
wszystkie [Dm]przystały więc,
w środku [A]nocy gdzie mokradła [Dm]były.

2. [Dm]Rano zerwał się szum,
wszystkie w dal poleciały o[A]chotnie.
Został jeden już sam,
na polanie tam brodził sa[Dm]motnie.
Krzyczał [D]ile miał tchu:
„O, pomóżcie mi [D7]bracia ja [Gm]proszę,
nie mam [Dm]w ogóle sił i do [A]nieba się sam już nie [Dm]wznoszę.

3. [Dm]Zawróciły więc znów,
aby pomóc i łzy brata [A]otrzeć,
choć wiedziały i to,
że do celu niełatwo jest [Dm]dotrzeć.
W niebo [D]wzbiły się znów,
nad obłoki się [D7]wszystkie u[Gm]niosły.
One [Dm]na skrzydłach swych,
brata [A]w podróż daleką po[Dm]niosły.

4. [Dm]Bywa w życiu i tak,
że odlecisz gdzieś na drogi [A]kręte,
chociaż dobrze wiesz,
że przykazania miłości są [Dm]święte.
No, a [D]los ciężki twój wciąż żartuje i z [D7]ciebie się [Gm]śmieje,
nie po[Dm]może ci nikt,
kiedy [A]życie się twoje zach[Dm]wieje.

5. [Dm]O, popatrzcie już dziś,
ile w świecie tym braci zra[A]nionych,
oszukanych przez grzech i przez życie bez Boga zmę[Dm]czonych.
O, po[D]móżcie im dziś i na drogę ży[D7]wota za[Gm]proście,
do Je[Dm]zusa wy ich w swych mo[A]dlitwach codziennie za[Dm]noście
`
  },
  // Ś.P 416 | muz. C. C. Converse | sł. J. Scriven
  {
    id: 37,
    numer: 37,
    tytul: "Przyjacielem naszym",
    kategoria: "glowny",
    werset: "Nie troszczcie się o nic, ale we wszystkim w modlitwie i błaganiach (...) powierzcie prośby wasze Bogu (Flp 4:6)",
    audio: "",
    pdf: "",
    tekst: `
1. [C]Przyjacielem naszym [F]Jezus [C]Jak wspaniałym,
wiernym [G]On!
[C]Z Ojcem Swoim nas po[F]jednał [C]I z szatańskich [G]wyrwał [C]szpon.
[G]Któż to może wypo[C]wiedzieć,
[F]Ile łask tracimy [G]tu,
[C]Gdy modlitwę zanie[F]dbamy,
[C]Nie u[G]fając szczerze [C]Mu.

2. [C]Gdy nam wrogie moce [F]grożą,
[C]Koło nas tu burza [G]dmie,
[C]Nie musimy drzeć w bo[F]jażni,
[C]Gdy modlimy [G]z wiarą [C]się.
[G]Jezus wiernym się o[C]każe,
[F]Pomoc pewną zsyła [G]nam;
[C]On potężnym jest Wy[F]bawcą [C]I do [G]próśb się skłania [C]Sam.

3. [C]Gdy nas smutki,
troski [F]dręczą [C]Dniem i nocą w każdy [G]czas,
[C]Gdy ufamy, gdy wo[F]łamy,
[C]Jezus wyra[G]tuje [C]nas.
[G]Gdy nas zdradzą przyja[C]ciele,
[F]Wznośmy głos przed łaski [G]tron,
[C]Pan nas nigdy nie o[F]puści,
[C]Wiernym [G]był i będzie [C]On!
`
  },
  // ZPCh 890
  {
    id: 38,
    numer: 38,
    tytul: "Chóry anielskie",
    kategoria: "glowny",
    werset: "Chwalcie go, wszyscy jego aniołowie; chwalcie go, wszystkie jego zastępy (Ps 148, 2)",
    audio: "",
    pdf: "",
    tekst: `
1. [Dm]Chóry anielskie w niebie śpie[A7]wają,
Bogu od[Gm]da[A7]ją chwałę i [Dm]cześć,
chwałę i [D7]cześć.
Na wieki [Gm]chwa[C]ła,
na wieki [F]chwa[C][Dm]ła,
Bogu wiecz[Gm]nemu,
[A7]chwała i [Dm]cześć,
chwała i cześć!

Ref. Na wieki [Gm]chwa[C]ła,
na wieki [F]chwa[C][Dm]ła,
Bogu wiecz[Gm]nemu,
[A7]chwała i [Dm]cześć.

2. [Dm]Z anielskim śpiewem duch pragnie po[A7]łączyć się,
w chórze zba[Gm]wionych [A7]dusz przez Pańską [Dm]krew,
przez Pańską [D7]krew i jedy[Gm]ne[C]mu,
Bogu ży[F]we[C][Dm]mu, serce wciąż [Gm]śpiewa pieśń [A7]chwały i [Dm]czci,
chwały i czci!

3. [Dm]Tutaj na ziemi tej,
Kościół wciąż [A7]zmaga się,
do nieba [Gm]duch się [A7]rwie,
by z Oblu[Dm]bieńcem [D7]być.
Przyjdź Panie [Gm]Jezu [C]nasz,
czeka nie[F]wias[C]ta [Dm]Twa i Tobie [Gm]śpiewa psalm [A7]chwały i [Dm]czci,
chwały i czci!

4. [Dm]Godzien najwyższej czci,
Boży Kró[A7]lewski Syn,
cudny nasz [Gm]Chrystus [A7]Pan,
czeka nas [Dm]w niebie [D7]tam.
Więc jedy[Gm]ne[C]mu,
Bogu ży[F]we[C][Dm]mu, niech z serca [Gm]płynie wciąż [A7]chwała i [Dm]cześć,
chwała i cześć!
`
  },
  // © Copyright 2023 Acapelridge Autor zezwala na nieodpłatny uzytek prywatny i w zgromadzeniach | muz. G.M. Elridge | sł. G.M. Elridge
  {
    id: 39,
    numer: 39,
    tytul: "Gdy ma dusza",
    kategoria: "glowny",
    werset: "Podobnie i Duch (...) wstawia się za nami w niewysłowionych westchnieniach (Rz 8:26)",
    audio: "",
    pdf: "",
    tekst: `
1. [F#]Gdy ma dusza uciś[D#m]niona,
a me [H]oczy lśnią od [C#]łez,
kiedy [G#m]ręce w górę [D#m]wznoszę,
wołam [H]Panie wspomóż [C#]mię,

Ref. Usłysz [F#]Ojcze me [D#m]wołanie,
ty ból [H]mego serca [C#]znasz.
Cały [F#]smutek mój wi[D#m]działeś,
Usłysz [H]głos mój je[C#]szcze [F#]raz.

2. [F#]Jakże żyć mam na tej [D#m]ziemi,
gdy mi [H]nieraz braknie [C#]sił?
Jak sło[G#m]wami mam o[D#m]kreślić,
mojej [H]duszy cały [C#]żal?

3. [F#]Daj mi proszę,
Swego [D#m]Ducha, by po[H]cieszał,
wzmacniał [C#]mnie.
Aby [G#m]słyszał me west[D#m]chnienia,
bez słów [H]za mną wstawiał [C#]się.
`
  },

  // sł. i muz. G.M. Elridge
  {
    id: 40,
    numer: 40,
    tytul: "Przyjdzie kiedyś taki dzień",
    kategoria: "glowny",
    werset: "I otrze Bóg wszelką łzę z ich oczu (Obj 21:4)",
    audio: "",
    pdf: "",
    tekst: `
1. [C]Przyjdzie kiedyś taki [Em]dzień, gdy ob[F]jawi [C]się wśród [G]chwał. [C]Zniknie strachu wszelki [Em]cień, wszelki [F]ból ustanie [G]tam! I go [C]ujrzę twarzą [Em]w twarz i ja[F]kim jest [C]poznam [G]Go. On mą [C]wszelką otrze [Em]łzę, gdy o[F]dejdę [C]w dom.

2. [C]Przyjdzie kiedyś taki [Em]dzień, choć nie[F]godny [C]jestem [G]ja, [C]że zobaczę chwałę [Em]Twą, Tobie [F]śpiewał pieśni [G]chwał. Wtedy [C]całą moją [Em]cześć, złożę [F]Zbawco [C]przed Twój [G]tron. Gdy mą [C]wszelką otrzesz [Em]łzę, gdy o[F]dejdę [C]w dom.

3. [C]Jeśli przyjdzie próby [Em]dzień, i Twej [F]obec[C]ności [G]brak, [C]Zbawco nie opuszczaj [Em]mnie, Jezu, [F]proszę przy mnie [G]stań! Ufam [C]obietnicom [Em]Twym, i wiem, [F]że nie [C]jestem [G]sam. Że mą [C]wszelką otrzesz [Em]łzę i o[F]dejdę [C]w dom.
`
  },

  // mel. New Britain | sł. J. Newton | ZPCH 1040, GW 198, W 17
  {
    id: 41,
    numer: 41,
    tytul: "Cudowna Boża łaska",
    kategoria: "glowny",
    werset: "Łaską bowiem jesteście zbawieni przez wiarę, i to nie jest z was, jest to dar Boga (Ef 2:8)",
    audio: "",
    pdf: "",
    tekst: `
1. [D]Cudowna Boża [G]łaska [D]ta zba[Bm]wiła [D]z grzechów [A]mnie. Zgu[D]biony nędzny [G]byłem [D]ja, lecz [Bm]teraz [D]cieszę [A]się.[D]

2. [D]Ta łaska wlała [G]Boży [D]strach w ka[Bm]mienne [D]serce [A]me. I [D]wtedy zobaczyłem [G]w łzach, [D]żem [Bm]na przepaści [D]dnie.[A][D]

3. [D]Lecz łaska podźwignęła [G]mnie [D]i nap[Bm]rzód [D]wiedzie [A]wciąż. Przez [D]ciemne i burzliwe [G]dnie, [D]tam [Bm]gdzie Ojcowski [D]dom.[A][D]

4. [D]O, Boże dzięki, [G]dzięki [D]Ci, za [Bm]cudną [D]łaskę [A]Twą. Do [D]nóg Twych padam w kornej [G]czci, [D]nie[Bm]biosa [D]chwałą [A]brzmią.[D]
`
  },

  // muz. D. B. Towner | sł. J. H. Johnston | ŚP 109
  {
    id: 42,
    numer: 42,
    tytul: "Łaski wspaniałej",
    kategoria: "glowny",
    werset: "Jak grzech zakrólował w śmierci, tak i łaska (...) ku życiu wiecznemu przez Jezusa Chrystusa, Pana naszego (Rz 5:21)",
    audio: "",
    pdf: "",
    tekst: `
1. [G]Łaski wspania[D]łej się [G]stru[D]mień [G]zlał, [D]Większej nad [D7]grzech nasz, [G]nad Boży gniew, Z wzgórza Gol[D]goty, gdzie [G]Ksią[D]żę [Em]chwał [Am]Jako Baranek Swą [D]przelał [G]krew.

Ref. [G]Łaska, [C]ła[G]ska [D]Podnieść, oczyścić i [G]dzi[C]siaj [G]chce. Łaska, [C]ła[G]ska [Am]Większa niż wszystkie prze[D7]stępstwa [G]me!

2. [G]Głębia rozpa[D]czy i [G]grze[D]chów [G]chłód [D]Duszy bez[D7]miarem [G]grożą tu strat. Łaska ta, [D]głębsza od [G]mo[D]rza [Em]wód, [Am]W krzyżu wskazuje ra[D]tunku [G]ślad.

3. [G]Nie da się u[D]kryć tych [G]ciem[D]nych [G]plam; [D]Któż może [D7]pomóc, [G]z duszy je zmyć? Patrz! Purpu[D]rowy trysł [G]stru[D]mień [Em]tam, [Am]Możesz dziś bielszym niż [D]śnieg już [G]być!

4. [G]Łaski tej cud[D]nej wciąż [G]pło[D]nie [G]żar [D]Wszystkim, co [D7]wierzą; [G]Dziś łaski czas! Przyjmij więc [D]wiarą ten [G]Pań[D]ski [Em]dar, [Am]Byś się mógł z Panem po[D]łączyć [G]raz!
`
  },

  // Ś.P. 737
  {
    id: "roza-1",
    numer: 1,
    tytul: "Kwiat przepiękny",
    kategoria: "mlodziez",
    werset: "Ja jestem różą Szaronu, lilią dolin (PnP 2:1)",
    audio: "",
    pdf: "",
    tekst: `
1. Kwiat prze[G]piękny znalazłem w mło[D7]dości, Gdy zabłysnął radosny ów [G]dzień, I poznałem wspaniałej pięk[C]ności Różę [G]Sarońską, [Am]znikł [D7]smutku [G]cień!

Ref. Róża [G]Sarońska jest skarbem [D7]moim, Róża Sarońska jest skarbem [G]mym, Więc gorąco uwielbiać, po[C]dziwiać Różę [G]Sarońską [Am]chcę [D7]w życiu [G]swym.

2. Paweł [G]też jej docenić nie [D7]umiał, Prześladował ją na drodze [G]swej, Lecz niebawem swe życie od[C]mienił, Całko[G]wicie po[Am]świę[D7]cił się [G]jej.

3. Różą [G]tą jest Pan Jezus Zba[D7]wiciel, I dla Niego poświęcam się [G]sam, On pokojem, nadzieją, ra[C]dością, Tak, w Chry[G]stusie mym [Am]wszyst[D7]ko już [G]mam!
`
  },
  // Ś.P. 410 | mel. hebrajska
  {
    id: "roza-2",
    numer: 2,
    tytul: "Pasterzem mym Pan",
    kategoria: "mlodziez",
    werset: "Pan jest moim Pasterzem (Ps 23,1)",
    audio: "",
    pdf: "",
    tekst: `
1. Pa[Dm]sterzem mym Pan! O, [C]słodki to [F]ton, Bo bardziej mnie [F7][B]nikt Nie [F]ko[C7]cha, jak [F]On. O[Dm]wieczkom, co [A7]w Jego Od[Dm]dały się [A]dłoń, Po[Dm]karmu słod[Gm]kiego Kwie[Dm]ci[A7]stą da [Dm]błoń.

2. On [Dm]będzie mię pasł Wśród [C]żyznych Swych [F]pól I mocą Swych [F7][B]słów U[F]ko[C7]i mój [F]ból! On [Dm]zdjął ze mnie [A7]grzechy I [Dm]wskazał mi [A]zdrój O[Dm]żywczy po[Gm]ciechy, Bo [Dm]Pa[A7]sterz to [Dm]mój!

3. Pil[Dm]nuje mnie wciąż I [C]wszystkich Swych [F]rzesz, Nie może już [F7][B]tknąć Dra[F]pie[C7]żny mnie [F]zwierz. Swą [Dm]laską o[A7]brończą Wy[Dm]płoszy go [A]w las, Cier[Dm]pienie się [Gm]skończy On [Dm]bę[A7]dzie mię [Dm]pasł.
`
  },
  // P.K.S 4
  {
    id: "roza-3",
    numer: 3,
    tytul: "Panu cześć",
    kategoria: "mlodziez",
    werset: "Będę cię chwalił, Panie, mój Boże, z całego serca i będę wielbił twoje imię na wieki (Ps 86:12)",
    audio: "",
    pdf: "",
    tekst: `
1. Panu [G]cześć, Panu cześć, Panu [Am]cześć, Panu cześć [G]Al[D7]lelu[G]ja! [G]Al[D7]lelu[G]ja! Pieśń chwały [D7]ciągle śpiewajmy, z serc naszych [G]hołd mu oddajmy i Alle[D7]luja wołajmy, Panu bądź [G]cześć!!
`
  },
  // muz. i sł. A.W.Dicus (Our God He is alive)
  {
    id: "roza-4",
    numer: 4,
    tytul: "Tam na niebiosach",
    kategoria: "mlodziez",
    werset: "Pan (...) jest prawdziwym Bogiem, jest Bogiem żywym i Królem wiecznym (Jer 10,10)",
    audio: "",
    pdf: "",
    tekst: `
1. [C]Tam na niebiosach mieszka [G]Bóg, przed ludzkim wzrokiem skryty [C]jest. Uczynił światy mocą [F]Swą On Słowo [C]rzekł i [G]stało [C]się.

Ref. Jest żywy [F]Bóg On działa [C]wciąż On daje [G]życie wszystkim [C]nam. Stworzył człowieka z prochu [F]ziem. Jest żywy [C]Bóg, „Jam [G]jest” się [C]zwie!

2. [C]Minęło wiele, wiele [G]lat, gdy do proroków mówił [C]Bóg. On mówi dziś przez Słowo [F]Swe, byś również [C]ty go [G]poznać [C]mógł.

3. [C]Ten Bóg swojego Syna [G]dał za ciebie i za mnie na [C]krzyż. Odkupić winy nasze [F]chciał, byśmy z Nim [C]mogli [G]wiecznie [C]żyć.
`
  },
  // Ś.P. 776 | muz. E. S. Lorenz | sł. I. E. Rankin
  {
    id: "roza-5",
    numer: 5,
    tytul: "Kiedy chmury ciemne",
    kategoria: "mlodziez",
    werset: "Przerzuć swój ciężar na PANA, a on cię podtrzyma; nie dopuści nigdy, by miał się zachwiać sprawiedliwy (Ps 55:22)",
    audio: "",
    pdf: "",
    tekst: `
1. [C]Kiedy chmury [F]ciemne cię [C]zatrwożą, [G]Powiedz to Zbawcy, [C]powiedz to Zbawcy, [C]Gdy zasłonią [F]tobie miłość Bożą, [G]Wszystko to Zbawcy wnet [C]mów!

Ref. [G]Powiedz to Zbawcy, [C]powiedz [F]to [C]Zbawcy! On Przyjacielem jest [G]twym, [C]Kiedy serce [F]nagle coś za[C]trwoży, [G]wszystko to Zbawcy wnet [C]mów!

2. [C]Gdy twym sercem [F]pragnie wróg [C]zawładnąć, [G]Powiedz to Zbawcy, [C]powiedz to Zbawcy, [C]Kiedy siły [F]twoje zaczną słabnąć, [G]Wszystko to Zbawcy wnet [C]mów!

3. [C]Gdy w twym sercu [F]czasem smu[C]tek gości, [G]Powiedz to Zbawcy, [C]powiedz to Zbawcy, [C]Lub gdy znowu [F]pełne jest radości, [G]Wszystko to Zbawcy wnet [C]mów.
`
  },
  // P.K.S 99, ZPCh 1985 | muz. R. Mcoy McIntosh | sł. M.B.C Slade
  {
    id: "roza-6",
    numer: 6,
    tytul: "Chłopiec cygański",
    kategoria: "mlodziez",
    werset: "Idź do swojego domu, do swoich, i oznajmij im, jak wiele Pan dla ciebie uczynił (Mk 5:19)",
    audio: "",
    pdf: "",
    tekst: `
1. [G]Chłopiec cygański u[C]mierał już [G]gasł, blask słońca padał na [D]namiot i las. [G]I o Jezusie gdym [C]mówił we wsi, [G]rzekł: „Nigdy nikt o tym [D7]nie mówił [G]mi!”

Ref. [D7]Mów o tym wciąż, [G]mów o tym wciąż! [Em]Wieść o Jezusie pow[A7]tarzaj i [D7]służ! [G]Aby się nikt nie wy[C]mawiał już [G]tu, że nigdy nikt o tym [D7]nie mówił [G]mu!

2. [G]Że mnie tak kocha bied[C]nego to [G]cud, Słowem Swym zbawić chce [D]także mój lud. [G]Że zginąć nie muszę, że [C]niebo mi lśni [G]O, nigdy nikt o tym [D7]nie mówił [G]mi!

3. [G]Słowa ostatnie do[C]chodzą mnie [G]z warg. Chłopca, co schodził ze [D]świata bez skarg: „[G]Panu się składam i [C]spocząć w Nim śmiem. [G]Bóg mnie ukochał grze[D7]sznego to [G]wiem!”

4. [G]Chłopiec z uśmiechem te [C]słowa mi [G]śle: „Jakże się cieszę, że [D]bierze już mnie! [G]Wierzę, więc dalej roz[C]głaszaj tę wieść, [G]nie przestawając jej [D7]ludziom wciąż [G]nieść!”
`
  },
  // ZPCh 1927
  {
    id: "roza-7",
    numer: 7,
    tytul: "Nad potężnym Rzymem",
    kategoria: "mlodziez",
    werset: "Nic się nie bój tego, co masz cierpieć (...) bądź wierny aż do śmierci, a dam ci koronę życia (Obj 2,10)",
    audio: "",
    pdf: "",
    tekst: `
1. [C#m]Nad potężnym Rzymem [G#]pada ciemność [C#m]w dal. Ptaszek śpiewa cicho [H]wśród więziennych [E]sal. [A]W ucierpieniu ciała, [E]ktoś do Boga woła: [F#m]„Wytrwać mi do [G#]końca [C#m]daj!”

2. [C#m]Padam na kolana, [G#]gdzie więzienny [C#m]znój. Z serca Ciebie wzywam [H]Zbawicielu [E]mój. [A]Przyjmij duszę moją, [E]weź w Królestwo swoje, [F#m]Przecież jam na [G#]wieki [C#m]Twój!

3. [C#m]Dwóch złych ludzi przyszło [G#]dnia Pańskiego [C#m]raz. Wiedli mnie młodego [H]przed sędziego [E]twarz. [A]Kajdanami skuli, bluźniąc wyśmiewali, [F#m]bo mym Zbawi[G#]cielem [C#m]Pan.

4. [C#m]Przed sędziami świata [G#]postawiono [C#m]mnie. Oni zawołali: [H]„Wyrzecz Pana [E]się! [A]Jeśli nie porzucisz [E]wiary w Swego Boga, [F#m]między lwy rzu[G#]cimy [C#m]cię!”

5. [C#m]O, nie straszna dla mnie [G#]wasza groźba [C#m]nie! Wiary w mego Boga [H]nie wyrzeknę [E]się! [A]Między lwy popadnę, [E]życie swe zakończę, [F#m]Bóg do raju [G#]przyjmie [C#m]mnie!

6. [C#m]O, jak wielu ludzi [G#]mi mówiło [C#m]tam, że ja młody jeszcze [H]żyć na ziemi [E]mam. [A]Lwy się nasrożyły, paszcze otworzyły, [F#m]śmierć niestraszna [G#]moim [C#m]Pan!

7. [C#m]Mego ojca, matkę [G#]krzyżowaliście, w taki sposób życie [H]zakończyli [E]swe [A]i ja nie ulegnę, [E]między lwami zginę, [F#m]Bóg do raju [G#]przyjmie [C#m]mnie!
`
  },
];
