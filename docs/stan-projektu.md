# Stan projektu TwojeTuby

Aktualizowany przez Claude po każdym ważnym kroku. Czytaj na początku każdej rozmowy.

## Zasada pamięci (użytkownik 12.11)
- Okno rozmowy jest ograniczone i stare wiadomości są automatycznie streszczane. Dlatego **po każdym kroku i zawsze, gdy rozmowa robi się długa, aktualizuję „Gdzie skończyliśmy”**: co zrobione, co w toku, następny krok, dokładne ścieżki plików, linki do dokumentów i otwarte decyzje.

## Kanały
- **Psychorożek** (YouTube UCXE_IcDOXYhqRzqAPzFj0DQ): **od 21.11: manipulacje w codziennym życiu** (sklep, prośby, negocjacje, zakupy online), zawsze z perspektywą „jak to rozpoznać”. Bez porad o zdrowiu psychicznym. Styl: animacja szkicowa.
- **Szczęście Pieniędzy Nie Daje** (YouTube UC-8U2_BwNjsxBNMnrPVo1IA): historie firm, wzloty i upadki. Styl: animacja płaska, **stonowana i „dorosła”**, z dynamiką TED-Ed.
- Docelowo 5 kanałów (w przyszłości m.in. kanał dla dzieci).

## Ustalenia od początku (użytkownik 12.11)
- Poziom TED-Ed, nigdy pokaz slajdów. Postacie się ruszają i przemieniają. Dużo efektów dźwiękowych i graficznych, coś się dzieje co 3–5 s.
- Filmy zaczynają się mocnym stwierdzeniem. Fakty, po których widz czuje się mądrzejszy.
- **Cały ekran pracuje:** shorty na pełnym 1080×1920, napisy ok. 1150–1450 px, wolne dolne ok. 380 px, prawe ok. 180 px. Film 16:9: ostatnie 20 s na ekran końcowy.
- Render zawsze 1080p. Napisy w shortach; dynamiczne przejścia.
- **28.11–28.12: „robimy filmy, nie pytaj się o nic”** – tematy wybieram sam (mają być ciekawe), bez akceptacji scenorysu; oddaję gotowe pliki.

## Głos i dźwięk
- **Psychorożek (28.12, po uwagach „krzykliwie, robotycznie, słowa nachodzą na siebie, usuń szumy i skrzeczenie, bardzo miękkie odczucie”):** lektor **Jakub** (E6jdvTOlqOQAmcfZzwVz, zatwierdzony przez użytkownika), model **eleven_multilingual_v2** (v4 skrzypiał 5–10 razy częściej), stability 0,55, speed 1,04, bez speaker boost i bez znacznika stylu. Nigdy nie rozciągam ani nie przyspieszam nagrania.
  - Pauzy: co najmniej 0,5 s po zdaniu, 0,2 s po przecinku. Kontrola: tools/pauzy.py.
  - Obróbka „velvet” w voice_chain.py: odszumianie DeepFilterNet, silny de-esser, miękka góra. **tools/bin/deep-filter nie jest w repo** (pobrać: github.com/Rikorose/DeepFilterNet, wydanie v0.5.6, plik linux-musl).
  - Pomiar jakości: tools/vq.py (low < 1%, b25 ok. −22, b58 ok. −28, b8 ok. −37). Gdy low > 1%, generuję fragment ponownie.
  - Miks: −19 LUFS, efekty −13 dB i bez pasma powyżej 2,8 kHz, podkład −25 dB.
- **Szczęście:** lektor Alex, eleven_v4, stability 0,4, znacznik stylu, PSOLA ×1,15, −18 LUFS. Przy następnym filmie zastosować tę samą miękką obróbkę i pauzy, bez PSOLA.
- Dźwięku nie słyszę, sprawdzam go pomiarami; ostateczna ocena należy do użytkownika.

## Obraz: standard
- `beat` = szybkie zbliżenie na każde zdanie + ciągły dojazd; przejścia między pokojami ok. 13 klatek; plansze 30 (Psychorożek) i 36 klatek (Szczęście).
- **Żadnych pustych kadrów:** pierwszy element jest na ekranie od początku sceny. Kontrola: tools/qa2.py (arkusz klatek + lista prawie pustych).
- **Napisy (28.12, „nieczytelnie”):** cała fraza widoczna od razu na 30%, wypowiadane słowo w pełnym kolorze, większe odstępy, bez obrotu i podskoku; pion: rozmiar 102.
- Każdy ruch startuje na słowie, które go nazywa. Etykiety nigdy pod linią podłogi. Dymki i karty nie zasłaniają głów.

## Tygodniowy rytm i publikacja
- Film: poniedziałek, Psychorożek 13:00, Szczęście 18:00. Shorty po jednym dziennie od poniedziałku; w dniu filmu short o 18:00; piątkowy short na sobotę 18:00 (skill publikacja-youtube).

## Zasady filmów i shortów
- **Długi film: ok. 9–11 min poziomo + 5 shortów pionowych** z tych samych scen; short = segment bez zdań [tylko film] (CutShort) + ok. 5 s zaproszenia do filmu. Głosem Jakuba 10 min to ok. 1230 słów.
- **Każdą liczbę z badania sprawdzam w samej publikacji.**
- Opis: haczyk w 1. linii, liczby w liście, rozdziały, pytanie do widza, źródła, stopka, hashtagi, tagi; lint polish-style. **Tytuły nadaje użytkownik** (proponuję 3).
- Przy aferach tylko wyroki i oficjalne ustalenia (ugoda ≠ wyrok). Prawdziwe marki tylko jako napisy, bez logo; prawdziwe osoby bez podobizny.

## Ustalony styl
- **Język: bez kolokwializmów.**
- Psychorożek: papier #F4EEDF, tusz #1E1B18, żółty #FFC93C, czerwony #E4572E, niebieski #3A86FF, Caveat, rough.js. Kolor na sztuczkę, metamorfoza „Jak to rozpoznać?”. Kity: mkit + skit + placisz/pkit + zdania/zkit + lubie/lbkit.
- Szczęście: paleta P, postacie Adult, Baloo 2 (800). Kity: gkit + cdkit + nokia/nkit + lego/lkit. Pion: kamera V z zoomem 1,15–1,25, treść w pasie y 430–1100 świata, x 130–950.
- Miniatury rysowane w kodzie (1280×720), 0–4 słowa, 3 warianty do Test & Compare.

## Produkcja (narzędzia)
- **Repo: https://github.com/Tymek5654334575757/TwojeTuby** (main). Nowa rozmowa: add_repo z prawem zapisu → klon → `npm install`; po pracy commit i push. Duże mp4 nie są w repo.
- ElevenLabs: **klucz tylko w .env, nie jest w repo — po wymianie kontenera trzeba go podać ponownie**. Limit: 5 równoległych zapytań TTS.
- Audio: tools/tts.py (psy|biz) → words.py → tools/mkcfg.py → voice_post.py → voice_chain.py.
- Miks: tools/mix_auto.py placisz|nokia|zdania|lego|lubie [film|shorts].
- Render: tools/rq_lb.sh (najnowszy wzór kolejki: jeden film z shortami ok. 50 min), tools/rq_all.sh (para). Kompozycje <Id>V = pion bez cięć do kontroli.

## Gotowe
- Shorty #1–#3, „5 sztuczek polityków”, Belfort, Amber Gold, „5 firm z garażu”, „5 manipulacji”, „5 sztuczek w sklepie”, „Historia CD Projektu” (29.11), „5 sztuczek, przez które płacisz więcej” i „Historia Nokii” (13.12), „5 zdań, po których trudno odmówić” (7:28, jeszcze stary głos) i „Historia LEGO” (6:55) – wersja 3 z 28.12, opisy: claude/opisy-zdania-i-lego.md.
- **28.12: Psychorożek „5 sztuczek, po których lubisz obcego” (10:20)**: out/lubie_film.mp4, shorty out/lubie_s1–s5_final.mp4 (53–63 s), miniatury out/thumbs/BThumbA–C.jpg, opisy: claude/opisy-lubie.md. Ekran końcowy prowadzi do „5 zdań”.
- Tematy Psychorożka nie do powtórzenia: martwy kot, dziel i rządź, framing, powtarzanie, stopa w drzwiach, wzajemność, drzwi przed nosem, kotwica, niedobór, niska piłka, dziewiątka, wabik, efekt zera, muzyka w sklepie, efekt posiadania, opcje domyślne, dowód społeczny, ukryte opłaty, płacenie kartą, pułapka subskrypcji, „bo” (Langer), „ale nie musisz”, „nawet grosz”, „zakłóć i przeformułuj”, „to nie wszystko”, podobieństwo („ja też”), imię, echo i efekt kameleona, komplement, „jak się pan czuje?”. Szczęście: Belfort, Amber Gold, garaże, CD Projekt, Nokia, LEGO.

## Gdzie skończyliśmy (2026-12-28, ok. 17:30)
- Nowy film Psychorożka z miękkim głosem Jakuba, 5 shortów, 3 miniatury i opisy – wysłane; kod w repo.
- Czeka na ocenę użytkownika: brzmienie głosu po odszumieniu i wybór tytułu.
- Otwarte: czy przerobić „5 zdań” na nowy głos (zaproponowane); Amber Gold głosem Alexa; publikacja na YouTube (wymaga przeglądarki użytkownika).
- Dalej: następny film Szczęścia w nowej rozmowie, z miękką obróbką głosu.
