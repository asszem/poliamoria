# Féltékenység – weboldal-megvalósítási terv

A V1 egy magyar nyelvű, egyoldalas, horgonyokkal navigálható útmutató lesz a GitHub Pages-en. A kezdőlap két azonos hangsúlyú útvonalat kínál annak, aki féltékenységet él át, és annak, akinek a partnere féltékenységet él át a másokkal való kapcsolatai miatt. Mindkét útvonalról közvetlenül elérhetők a kapcsolódó gyakorlatok és a további segítség.

- [Strukturális terv](feltekenyseg-weboldal-strukturaterv.md) – oldaltérkép, navigáció, reszponzív elrendezés és technikai irány.
- [Tartalmi specifikáció](feltekenyseg-weboldal-tartalmi-specifikacio.md) – megjelenítendő szövegek, példák, gyakorlatok, kérdések, forráskártyák és szerkesztési alapelvek.
- [Projektutasítások](../../AGENTS.md) – fájlszerkezet, kódolási szabályok és ellenőrzési feltételek.

A megjelenítendő szövegeket a tartalmi specifikációból kell átvenni. Az eltérő szerkezeti szövegváltozatok helyett a tartalmi specifikáció főcíme, hosszabb alcíme, kiemelt gondolata, „A partnerem féltékeny” gombfelirata és „Felfedezni” kártyacíme kerüljön a kezdőlapra. Az eredeti szövegek módosítását és a hiányzó publikus szövegek pótlását szerkesztői jóváhagyásra kell előkészíteni.

## 1. Oldaltérkép és tartalmi átültetés

| Szekció és horgony | Tartalmi forrás és megjelenítés |
| --- | --- |
| Kezdőlap – `#home` | 0.5 és 1.1–1.5. Főcím, alcím, két elsődleges hivatkozás, kiemelt gondolat, négy eligazító kártya, a készítő nézőpontja és az öt alapelv. A három szerkezeti gyorsajánló rövid linkként vezessen a gyors kapaszkodóhoz, a partneri útmutatóhoz és az önismereti kérdésekhez. |
| A féltékenység megértése – `#understanding` | 2.1–2.6. Hat témablokk a specifikáció magyarázataival, példáival, kérdéseivel és kiemeléseivel. A kapcsolódó gyakorlatokhoz vezessenek hivatkozások, például a jelzésektől „A jéghegy alatt”, az irigységtől az „Irigységből vágy” gyakorlathoz. Az érzés és reakció válogatófeladat, valamint a „Mit szeretnék én is?” mini gyakorlat itt kapjon helyet. |
| Ha én vagyok féltékeny – `#when-i-am-jealous` | 3.1–3.4. Bevezető, hét számozott lépés, öt gyakori helyzet és a [hétlépéses érzelmi elsősegély](erzelmi-elsosegely-implementacios-terv.md). Utóbbi kapjon közvetlen `#quick-support` horgonyt és jól látható linket az útmutató elején. Kapcsolódó gyakorlatok a „Tények és történetek” és az „Érzelmi elsősegély”. |
| Amikor a partnerem féltékeny – `#when-partner-is-jealous` | 4.1–4.5. Bevezető, hat lépés, kommunikációs példák és két lista a vállalásokról. A kontroll figyelmeztető jelei külön, alapból látható blokkban jelenjenek meg, közvetlen linkkel a segítségkéréshez és a megadott forrásokhoz. |
| Gyakorlatok – `#exercises` | 0.5 és 5.1–5.11. A keretező szöveg után tíz lenyitható gyakorlatkártya, kategóriaszűrővel és az űrlapos feladatoknál másolással. A V1 a megadott tíz gyakorlatot tartalmazza, így minden kategóriához és mindkét útvonalhoz jut feladat. |
| Önismereti kérdések – `#reflection` | 6.1–6.7. Mind a 27 kérdés hét lenyitható témában, az eredeti csoportosításban. A kérdések önállóan olvashatók. |
| Közös kapcsolati rituálék és beszélgetések – `#together` | 7.1–7.4. Heti check-in, visszakapcsolódási rituálék, a biztonság és szabadság közös térképe, megállapodások felülvizsgálata. Az önkéntesség és a felülvizsgálhatóság legyen látható. A két részletes feladathoz a gyakorlattárban szereplő 8. és 9. kártya vezessen. |
| Tudástár – `#resources` | 8.1–8.3. A tíz induló rekordból álló magyar nyelvű gyűjtemény. A kártyákon szerepeljen szerző vagy szervezet, típus, ismert év vagy dátum, ismertető, témacímkék, szöveges besorolás és külső link. A megadott szekciókapcsolatok alapján a releváns szakmai állítások mellé is kerüljenek hivatkozások. |
| További segítség – `#support` | 9.1–9.3. A teljes bevezető és biztonsági üzenet, az ellenőrzött segítségkérési lehetőségek és az azonnali veszélyhelyzetre vonatkozó információ. A fő navigációból, a kontrollról szóló blokkból és a láblécből is közvetlenül elérhető. |
| A készítőről, impresszum és lábléc – `#about`, `#imprint`, `#privacy` | 10.1–10.2 és 11.3. A megadott bemutatkozás, rövid navigáció, az oldal szemléletére mutató link, források, segítségkérés, impresszum, adatvédelmi szöveg és az utolsó tényleges forrásellenőrzés dátuma. A kapcsolati és impresszumadatokhoz a készítő jóváhagyott adatai szükségesek. |

A két fő gomb közvetlenül a két útmutatóra mutasson. A „Megérteni” kártya célja a magyarázó rész, a „Megküzdeni” célja a gyakorlattár, a „Kapcsolódni” célja a közös rituálék és beszélgetések, a „Felfedezni” célja az önismereti kérdésgyűjtemény.

### Gyakorlatok

| Tartalmi pont és cím | Szűrőkategória | Megjelenítés |
| --- | --- | --- |
| 5.2. Tények és történetek | Önismeret | Hat feliratozott szövegmező az eredeti kérdésekkel, másolás és záró gondolat. |
| 5.3. A jéghegy alatt | Önismeret | Hat lépés, választható érzelmek és két záró kérdés. |
| 5.4. Mitől félek valójában? | Önismeret | Öt opcionális mondatbefejezés és záró reflexió. |
| 5.5. Irigységből vágy | Önismeret | Négy lépés és záró kérdés, közvetlen hivatkozás a 2.4. pontból. |
| 5.6. Érzelmi elsősegély | Megnyugvás | Hat lépés és jól látható megjegyzés a gyakorlat megszakításáról. A 3.4. szerinti hétlépéses, vezetett változat külön elérhető. |
| 5.7. Együttérző belső párbeszéd | Megnyugvás, önismeret | Bevezető és négy opcionális mondatkezdés. Mindkét szűrőben jelenjen meg. |
| 5.8. Kérés vagy követelés? | Kommunikáció | Átalakítási példa, négy feliratozott mező, másolás és a nemet elfogadó záró gondolat. |
| 5.9. Kapcsolati check-in | Kapcsolati rituálék | Beszélgetési keret, hat kérdés és közös vállalás. |
| 5.10. Biztonságot adó rituálé tervezése | Kapcsolati rituálék | Ötkérdéses tervezőlap és a rituálé határait bemutató szöveg. |
| 5.11. Amikor a partnerem féltékeny | Kommunikáció | Hat mondatváz és három reflexiós kérdés, közvetlen link a partneri útmutatóból. |

A kártyák a specifikációból vegyék át az időtartamot, a használat formáját, a célt és a szükséges eszközöket, ahol ezek meg vannak adva. A szöveges válaszmezőként megjelenített mondatbefejezések és tervezőlapok ugyanazt a másolási viselkedést kapják, mint a két név szerint űrlapos feladat. Minden kártyának legyen önálló horgonya, hogy más szekcióból közvetlenül is megnyitható legyen.

## 2. Technikai felépítés

- A közzétett belépési pont az `index.html`. A teljes magyar szöveg már a kiszolgált HTML-ben legyen elérhető `lang="hu"` beállítással. A fejléc, a navigáció, a tartalmi szekciók és a lábléc szemantikus HTML-elemekből álljanak. Egy főcím és következetes címsorhierarchia vezesse az olvasót.
- A karbantartható forrásokhoz szekciónkénti HTML-részleteket és külön JSON-állományokat használjunk a gyakorlatokhoz, kérdésekhez és forrásokhoz. Egy csomagfüggőség nélküli Node.js összeállító szkript generálja a statikus oldalt a kiadási könyvtárba, és másolja mellé az eszközfájlokat. A generált HTML kiadási termék, a 500 soros szabályt a szerkesztett forrásfájlokon tartjuk be. A hosszabb JSON-forrásokat szükség szerint témánként bontjuk.
- A közös stílusok helye az `assets/css/reset.css`, `assets/css/variables.css` és `assets/css/main.css`. A meglévő változók és segédosztályok áttekintése után használjunk `:root` változókat, folyékony tipográfiát, Gridet és Flexboxot. A kötelező szöveges tartalomhoz elegendő a rendszerbetűkészlet.
- A böngészőoldali interakciók külön, halasztott vanilla JavaScript-modulokba kerüljenek az `assets/js/` alatt. A kiadási oldal és az eszközök relatív útvonalat használjanak, hogy a GitHub Pages projektalútvonala és a közvetlen horgonyos megnyitás is működjön.
- Mobilon egymás alatti blokkok és egyoszlopos kártyák jelenjenek meg. A nagyobb nézeten korlátozott olvasási szélesség, valamint ahol átlátható, két- vagy háromoszlopos kártyarács használható. Az alap törzsszöveg legalább 16 px. A példatáblák és összehasonlítások keskeny képernyőn tördelhetők maradjanak.
- Az esetleg szükséges képek optimalizált fájlokként az `assets/images/` könyvtárba kerüljenek, megfelelő alternatív szöveggel és a képernyőn kívüli képeknél késleltetett betöltéssel. CDN, külső betűkészlet és új npm-csomag hozzáadása előzetes engedélyhez kötött.

## 3. Interakciók és adatvédelem

| Funkció | V1-viselkedés és ellenőrzés |
| --- | --- |
| Navigáció | A horgonyok normál hivatkozások. A mobilmenü natív lenyitható vezérlővel működjön, a desktop navigáció legyen közvetlenül látható. Legyen tartalomra ugró link. A célcímek maradjanak láthatók az esetleges rögzített fejléc alatt. Tesztelendő a billentyűzetes használat, a közvetlen horgonyos URL és a böngésző vissza gombja. |
| Lenyitható tartalom | A gyakorlatok és a kérdéscsoportok `details` és `summary` elemekkel nyíljanak. A gyakorlat horgonya a látható kártyára vezessen. JavaScript esetén a célkártya nyíljon meg, és a kategóriaszűrő igazodjon hozzá, ha egyébként elrejtené. |
| Gyakorlatszűrés | „Összes” és a négy kategória natív vezérlőkkel, látható kiválasztási állapottal. A szűrés ne törölje a kitöltött mezőket. Az aktuális találatszám képernyőolvasóval is érzékelhető legyen. JavaScript nélkül minden gyakorlat elérhető. A forráskategória-szűrés opcionális. |
| Érzés és reakció | A 2.3. pont négy példapárjának mondatai billentyűzettel is használható natív választómezőkkel sorolhatók be. Az eredeti példatáblázat lenyitható összevetésként elérhető. Automatikus pontozás és diagnosztikai visszajelzés nincs. |
| Reflexiós mezők és másolás | Opcionális, látható címkéjű mezők. A „Válaszaim másolása” csak a megnyomott gombhoz tartozó gyakorlat kitöltött válaszait másolja, a kérdéscímkékkel együtt. Siker, üres mezők és sikertelen másolás esetén külön magyar visszajelzés jelenjen meg. Ha a böngésző nem engedi a vágólap elérését, a szöveg kézzel kijelölhető és másolható legyen. |
| Adatkezelés | Nincs regisztráció, adatküldés, követőkód vagy automatikus helyi mentés. A válaszmezők ne rendelkezzenek beküldési útvonallal, és ne kerüljenek URL-be vagy naplóba. A gyakorlatok előtt rövid magyar tájékoztatás jelezze az oldal bezárásakor lehetséges adatvesztést. A hálózati és tárhely-ellenőrzést próbaválaszokkal kell elvégezni. |

## 4. Megvalósítási sorrend

1. **Oldalváz és navigáció.** Hozzuk létre az oldal szekcióit a fenti azonosítókkal, a két kezdőlapi útvonalat, a gyors kapaszkodót és a segítséghez vezető linkeket. Készítsük el az összeállítást és próbáljuk ki a kiadási oldalt projektalútvonalon.
2. **Szövegek és források beépítése.** Emeljük át a magyar szövegeket, a négy eligazító kártyát, a hat magyarázó blokkot, mindkét útmutatót, a tíz gyakorlatot, a hét kérdéscsoportot és a négy közös rituálét. A tíz induló forrást a megadott ismertetőkkel és szekciókapcsolatokkal vegyük fel. A hiányzó példákat, kártyamezőket és impresszumadatokat jelöljük szerkesztői döntésre a munkaanyagban.
3. **Reszponzív felület és interakciók.** Készítsük el a kártyákat, a szűrőt, a reflexiós mezőket és a másolást. A mobil nézetben ellenőrizzük először a két útvonalat, a gyors kapaszkodó olvashatóságát és a segítség megtalálását.
4. **Tartalmi és technikai kiadás előtti ellenőrzés.** Ellenőrizzük az állítások forráspárjait, a külső linkeket és a segítő szervezetek aktuális elérhetőségét, célcsoportját és szolgáltatási idejét a hivatalos oldalakon. A PATENT jóváhagyott hivatkozását a szervezet oldaláról vegyük át. A lábléc dátuma a tényleges ellenőrzést tükrözze. A kiadást a jóváhagyott impresszum- és kapcsolati adatok birtokában készítsük elő. Git-írási művelethez előzetes engedély szükséges.

A V1-ben a megadott példák egyikét sem kell új szöveggel kiváltani. Ahol a szerkezeti terv témánként példát és kérdést kér, de a tartalmi specifikáció csak részben ad ilyen anyagot, elsőként a meglévő kapcsolódó gyakorlatra mutató hivatkozást használjuk. Az esetleges új szöveg külön szerkesztői döntés.

A V2-be kerül a véletlenszerű kérdés, a kedvencek helyi mentése törlési lehetőséggel, a nyomtatható munkalapok, a kereső, a további gyakorlatok és a magyar nyelvű poliamoria- és konszenzuális nemmonogámia-források bővítése. A tartalmi specifikáció nyomtatási ellenőrzőpontját a dedikált nyomtatási funkció kiadásakor kell teljesíteni. A V1 válaszkiviteli funkciója a másolás.

## 5. V1 elfogadási feltételei

- [ ] A kezdőlap és mindkét útmutató, mind a tíz gyakorlat, a teljes kérdésgyűjtemény, a négy közös téma és az ellenőrzött induló források elérhetők. A két fő útvonal egy kattintással megnyitható.
- [ ] A magyar szövegek, példák és kérdések a tartalmi specifikációt követik. A személyes tapasztalat, a szakmai háttér és a segítségkérés jelölése egyértelmű. A kontrollról szóló figyelmeztetés és a segítségkérés linkje alapból látszik.
- [ ] A HTML érvényes, a böngészőkonzol hibamentes. Minden belső horgony, eszközfájl és külső link működik a GitHub Pages projektalútvonalán is.
- [ ] 320, 375, 768 és legalább 1440 px széles nézetben nincs vízszintes görgetés. Nagyított nézetben olvashatók maradnak az űrlapok, példák és navigációs elemek.
- [ ] Billentyűzettel végigjárható az oldal. A fókusz jól látható, a mezők címkét kapnak, a másolási állapot felolvasható, a szín mellett szöveg is jelöl, a kontraszt eléri a WCAG AA szintet, a mozgás követi a `prefers-reduced-motion` beállítást.
- [ ] JavaScript nélkül olvasható és navigálható a teljes tartalom. JavaScripttel ellenőrzött a kategóriaváltás, a közvetlen kártyamegnyitás és a másolás sikeres, üres és tiltott vágólapos esete.
- [ ] A próbaválaszok nem jelennek meg hálózati kérésben vagy böngészőtárhelyen. A jóváhagyott impresszum, az adatvédelmi megjegyzés és az utolsó forrásellenőrzés dátuma látható.
