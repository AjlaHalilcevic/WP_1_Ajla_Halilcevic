# Web programiranje - Projekat 1

## Student Fun Zone - IPI Akademija Tuzla

## 1. Opis projekta

Cilj ovog projekta je praktična primjena znanja iz oblasti razvoja interaktivnih web stranica korištenjem HTML-a, CSS-a i JavaScripta.

Kao osnova projekta korištena je postojeća stranica IPI Akademije sa laboratorijskih vježbi, koja je dodatno prilagođena i proširena novim sadržajima.
Posebna pažnja posvećena je dizajnu korisničkog interfejsa, jednostavnosti korištenja, organizaciji programskog koda i implementaciji interaktivnih funkcionalnosti.
U okviru menija Student Fun Yone integrisano je šest interaktivnih stranica:
- Bingo
- Kviz
- Whiteboard
- Visual Board
- Kanban Board
- Akvarijum

Sve stranice koriste zajedničku navigaciju, zaglavlje, podnožje i vizuelni stil postojeće web stranice.

## 2. Pristup projektu

Projekat je dostupan putem GitHub repoyitorija i GitHub Pages usluge.
- GitHub repozitorij: https://github.com/AjlaHalilcevic/WP_1_Ajla_Halilcevic
- Objavljena web stranica: https://ajlahalilcevic.github.io/WP_1_Ajla_Halilcevic/

## 3. Korištene tehnologije

Tehnologija i namjene:
- HTML5 - Kreiranje strukture i sadržaja web stranica;
- CSS3 - Stilizovanje, raspored elemenata i animacije;
- JavaScript - Implementacija interaktivnih funkcionalnosti;
- DOM API - Dinamičko kreiranje i izmjena HTML elemenata;
- Canvas API - Implementacija funkcionalnosti crtanja;
- Pointer Events - Interaktivno premještanje elemenata;
- Local Storage - Lokalno čuvanje podataka akvarijuma;
- html2canvas - Pretvaranje HTML sadržaja u sliku;
- jsPDF - Kreiranje i preuzimanje PDF dokumenata;
- Mailto - Otvaranje aplikacije za elektronsku poštu;
- Visual Studio Code - Razvojno okruženje. 

## 4. Pokretanje projekta (Setup)

Za pokretanje projekta nije potrebna instalacija dodatnih paketa niti konfiguracija baze podataka.

### 4.1. Pokretanje putem GitHub Pages

Najjednostavniji način korištenja jeste pristup objavljenoj web stranici, čiji je link naveden prethodno u "Pristup projektu".

### 4.2. Lokalno pokretanje projekta

1. Preuzeti ili klonirati GitHub repozitorij, čiji je link naveden prethodno u "Pristup projektu";
2. Otvoriti preuzeti folder u Visual Studio Codeu;
3. Pokrenuti projekat putem lokalnog web servera;
4. Otvoriti početnu stranicu index.html u web pregledniku.

Tokom razvoja pokretanja korištena je lokaln adresa: http://localhost/WP_1_Ajla_Halilcevic/
Za učitavanje biblioteka html2canvas i jsPDF putem CDN-a potrebna je internetska konekcija.

## 5. Organizacija projekta

Glavne HTML stranice projekta:
- index.html - početna stranica;
- popis.html - popis kurseva;
- raspored.html - raspored kurseva;
- kontakt.html - kontakt stranica;
- StudentFunZone.html - početna stranica zabavne zone;
- bingo.html - Bingo igra;
- kviz.html - interaktivni kviz;
- whiteboard.html - digitalna tabela za crtanje;
- visualboard.html - vizuelna tabela;
- kanban.html - tabela za organizaciju zadataka;
- akvarijum.html - interaktivni akvarijum.

Dodatni folderi i datoteke:
- css/ - CSS stilovi projekta;
- js/ - JavaScript funkcionalnosti;
- slike/ - slike i grafički resursi;
- favicon.ico - ikonica web stranice;
- README.md - dokumentacija projekta

## 6. Dizajn koriusničkog interfejsa

Originalni izgled web stranice sa laboratorijskih vježbi dodatno je prilagođen vlastitim dizajnerskim rješenjem.
Korištena je plava paleta boja, uz svijetle pozadine, zaobljene elemente, stilizovana dugmad i pregledan raspored sadržaja.
Sve interaktivne stranice usklađene su sa zajedničkim CSS stilovima kako bi korisnik imao dosljedno iskustvo prilikom prelaza između različitih sadržaja.

## 7. Implementirane funkcionalnosti

### 7.1. Bingo

Bingo predstavlja interaktivni sadržaj zabavnog karaktera koji omogućava korisniku igranje Bingo igre unutar web stranice.
Korisničke interakcije i promjene sadržaja realizovane su pomoću JavaScripta.

### 7.2. Kviz

Kviz omogućava korisniku provjeru znanja kroz interaktivna pitanja i odgovore.
JavaScript se koristi za obradu korisničkih odgovora i prikaz rezultata.

### 7.3. Whiteboard

Whiteboard predstavlja digitalnu tablu namijenjenu slobodnom crtanju i vizuelnom predstavljanju ideja.
Implementirane su funkcionalnosti crtanja, uređivanja sadržaja i izvoza kreiranog rada.

Korisniku su dostupne opcije:
- Kreiranje sadržaja na digitalnoj tabli;
- Uređivanje sadržaja;
- Snimanje table u PNG formatu;
- Snimanje table u PDF formatu.;
- Dijeljenje kreiranog sadržaja putem elektronske pošte.

### 7.4. Visual Board

Visual Board predstavlja interaktivnu vizuelnu tablu koja omogućava organizaciju i prikaz različitih elemenata na radnoj površini.
Korisnik može uređivati sadržaj i raspoređivati elemente prema vlastitim potrebama.
Dostupne su mogućnosti izvoza kreiranog sadržaja u PNG i PDF formatu, kao i otvaranje aplikacije za slanje elektronske pošte.

### 7.5. Kanban Board

Kanban Board predstavlja alat za vizuelnu organizaciju zadataka i praćenje njihovog napretka.
Zadaci se organizuju prema odgovarajućim fazama realizacije, čime je omogućen pregledniji prikaz obaveza.
Interaktivno upravljanje zadacima realizovano je korištenjem JavaScripta.
Korisniku je omogućeno snimanje table u PNG i PDF formatu te dijeljenje sadržaja putem elektronske pošte.

### 7.6. Interaktivni akvarijum

Interaktivni akvarijum predstavlja posebno razvijenu stranicu u okviru ovog projekta.
Cilj ove funkcionalnosti jeste omogućiti korisniku kreiranje i uređivanje vlastitog virtualnog podvodnog svijeta.

Implementirane su sljedeće funkcionalnosti:
- Odabir i dodavanje osam različitih vrsta riba.
- Odabir i dodavanje tri vrste biljaka.
- Prikaz pijeska na dnu akvarijuma.
- Premještanje elemenata pomoću drag and drop funkcionalnosti.
- Pojedinačno brisanje riba i biljaka.
- Odabir između dvije različite pozadine.
- Automatsko plivanje riba.
- Promjena smjera kretanja riba.
- Pauziranje i ponovno pokretanje plivanja.
- Prikaz animiranih mjehurića.
- Uključivanje i isključivanje mjehurića.
- Podjela akvarijuma na tri zone staništa.
- Interaktivno hranjenje riba.
- Odabir između tri vrste hrane.
- Kretanje riba prema hrani.
- Dnevni i noćni režim prikaza.
- Automatsko ažuriranje statistike.
- Automatsko čuvanje sadržaja pomoću localStorage.
- Čišćenje akvarijuma uz potvrdu korisnika.
- Snimanje akvarijuma u PNG formatu.
- Snimanje akvarijuma u PDF formatu.
- Dijeljenje akvarijuma putem elektronske pošte.

Korisniku je omogućeno dodavanje sljedećih vrsta riba:
1. Rogati idol;
2. Riba klaun;
3. Plavi hirurg;
4. Zlatna ribica;
5. Kraljevska anđeoska riba;
6. Patuljasta anđeoska riba;
7. Jedrasta moli;
8. Neonka.

## 8. Funkcionalnosti

Svaka vrsta ribe ima odgovarajući grafički prikaz i dodijeljenu zonu kretanja.
 
Akvarijum je podijeljen na tri zone:
- Površina;
- Sredina;
- Dno.

Ribe se automatski raspoređuju prema dodijeljenoj zoni. Korisnik može uključiti ili isključiti vizuelni prikaz zona.

### 8.1. Animacija plivanja 

Automatsko kretanje riba implementirano je korištenjem JavaScript funkcije requestAnimationFrame().
Ribe imaju različite brzine kretanja i automatski mijenjaju smjer kada dođu do granice akvarijuma.
Korisnik može pauzirati i ponovo pokrenuti animaciju.

### 8.2. Animirani mjehurići 

Mjehurići su kreirani kombinacijom JavaScripta i CSS animacija.
Različite veličine, pozicije i brzine kretanja mjehurića doprinose dinamičnijem izgledu podvodnog okruženja.

### 8.3. Interaktivno hranjenje riba

Korisnik može odabrati jednu od tri vrste hrane.
Nakon dodavanja, čestice hrane postepeno padaju kroz akvarijum. Ribe prepoznaju najbližu dostupnu česticu hrane i mijenjaju smjer kretanja prema njoj.
Kada riba dođe dovoljno blizu hrane, odgovarajuća čestica se uklanja.
Na ovaj način ostvarena je dodatna interakcija između elemenata akvarijuma.

### 8.4. Automatsko čuvanje podataka

Za čuvanje sadržaja akvarijuma korišten je localStorage.
Podaci se pretvaraju u JSON format i čuvaju unutar web preglednika.

### 8.5. Dnevni i noćni režim 

Promjenom režima mijenja se osvjetljenje podvodnog okruženja bez uklanjanja postojećih elemenata.

### 8.6. Statistika akvarijuma 

Implementirani su dinamički brojači koji prikazuju:
- Trenutni broj riba.
- Trenutni broj biljaka.
- Ukupan broj hranjenja.

Vrijednosti se automatski ažuriraju prilikom korisničkih interakcija.

### 8.7. Izvoz sadržaja

1. PNG format - Za snimanje HTML sadržaja korištena je biblioteka html2canvas. Korisnik može preuzeti grafički prikaz kreiranog sadržaja u PNG formatu.
2. PDF format - Za kreiranje PDF dokumenata korištena je biblioteka jsPDF. 
3. Slanje elektronskom poštom - Na stranicama Whiteboard, Visual Board, Kanban Board i Akvarijum implementirana je funkcionalnost slanja putem elektronske pošte korištenjem mailto metode. Klikom na dugme za slanje otvara se pop-up prozor u kojem korisnik može unijeti potrebne podatke. Kreirani PDF dokument potrebno je preuzeti i ručno priložiti poruci.

## 9. Način korištenja akvarijuma

1. Otvoriti meni Student Fun Zone;
2. Odabrati stranicu Akvarijum;
3. Kliknuti na dugme Dodaj ribu;
4. Odabrati željenu vrstu ribe;
5. Dodati biljke i urediti njihov raspored;
6. Premještati elemente pomoću miša;
7. Odabrati željenu pozadinu;
8. Po potrebi uključiti prikaz zona ili noćni režim;
9. Odabrati hranu i nahraniti ribe;
10. Snimiti kreirani akvarijum u PNG ili PDF formatu;
11. Po želji podijeliti sadržaj putem elektronske pošte.

Sadržaj akvarijuma automatski se čuva u web pregledniku.

## 10. Izvori i korišteni resrusi

- Materijali sa predavanja i laboratorijskih vježbi iz predmeta Web programiranje.
- Izvori korištenih grafičkih resursa:
1. [Vecteezy – Bag of Fish Food on White Background](https://www.vecteezy.com/vector-art/1445086-bag-of-fish-food-on-white-background)
2. [Creative Market – Coral Reef & Seashell Collection](https://creativemarket.com/ygstudio/6931813-Coral-Reef-Seashell-Collection)
3. [Pinterest – Grafički resurs 1](https://pin.it/AIl2Wl2uz)
4. [Pinterest – Grafički resurs 2](https://pin.it/5Q0Oj4eSJ)
5. [Pinterest – Grafički resurs 3](https://pin.it/1YdjO47Dy)
6. [Pinterest – Grafički resurs 4](https://pin.it/3c4IXQLkQ)
7. [Pinterest – Grafički resurs 5](https://pin.it/4Pdp1u8ta)

## Autor
Ime i prezime: Ajla Halilčević

Predmet: Web programiranje

Fakultet/smijer/godina: Internacionalna poslovno-informaciona akademija Tuzla / Informatika i računarstvo / četvrta godina studija.