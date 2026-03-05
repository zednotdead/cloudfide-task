# Cloudfide task

## Instalacja

```bash
npm install && npm run dev
```

## Testowanie

Wszystko: 

```bash
npm run test
```

Tylko testy jednostkowe: 

```bash
npm run test:unit
```

Tylko testy end-to-end: 

```bash
npm run test:e2e
```

## Opis podjętych decyzji architektonicznych

### Kompilator

Jako kompilator w połączeniu z Vite, wybrałam SWC ze względu na ogromne zwiększenie prędkości w porównaniu do standardowej biblioteki Babel.
Vite rekomenduje stosowanie tej biblioteki, jeżeli projekt jest mały i nie wymaga niestandardowych rozszerzeń w React.js.
Co więcej, SWC ma także bogatą bibliotekę pluginów, które mogą przyspieszyć używanie innych bibliotek, jak Jest.

### Wersjonowanie dependencji

Dependencje w `package.json` są przypięte do danej wersji, wymagając manualną interwencję przy aktualizacji.
To zapewnia zwiększone bezpieczeństwo przy aktualizacjach bibliotek, upewniając się, że osoba odpowiedzialna za dany task nie zaktualizuje pliku lockfile, powodując nagłą zmianę w zachowaniu.
Aktualizacja dependencji powinna być świadomą decyzją.

### Testing

Ze względu na postęp w ekosystemie Vite, zdecydowałam się na Vitest, który komplementuje Vite. Vitest posiada także Vitest Browser Mode, pozwala na component testing w prawdziwej przeglądarce, zamiast w symulowanej, eliminując problemy z bibliotekami symulującymi zachowanie DOMu, jednak podczas eksploatacji, odkryłam, że nie jest wystarczająco stabilny. Wróciłam do React Testing Library, a do testów end-to-end wykorzystałam Playwright.

### Walidacja

Ponieważ wchodzimy w interakcję z danymi dostarczonymi przez użytkownika, musimy na wejściu sprawdzić, czy dane są poprawne i nie zawierają nieodpowiednich danych. Do tego dołączyłam bibliotekę Zod, której używamy do parsowania wysłanych danych.

### Zarządzanie stanem

Cały stan jest zarządzany przez atom z biblioteki Jotai, która zapewnia prosty sposób na przechowywanie stanu. Najważniejszy atom to ten, który przechowuje wysłane dane. Te dane są też zapisywane w `localStorage`.

Następnie mamy atom, który polega na poprzednim, i parsuje drzewo przy każdej jego zmianie i zapisuje je w pamięci, oraz mapę złożoną z wszystkich węzłów z ich pełną ścieżką jako klucze.

Kolejne dwa atomy są odpowiedzialne za wyszukiwarkę: jeden przechowuje zapytanie użytkownika w `localStorage`, i drugi jest odpowiedzialny za filtrowanie węzłów. Dzięki temu, że przechowujemy zapytanie w `localStorage`, wyniki wyszukiwań są odporne na odświeżanie.

### Formatowanie rozmiaru

Jeżeli rozmiar pliku to więcej niż połowa jednostki wyższej, zostanie zformatowana jako ułamek tej jednostki, tzn. 512 KB zostanie zformatowane jako 0.5 MB, natomiast 511 KB zostanie zformatowane jako 511 KB.

Rozmiary powyżej jednostki MB są renderowane jako MB (tzn. 1024 MB zamiast 1 GB), ale można bardzo łatwo dodać nowe jednostki do funkcji formatującej. Wystarczy dodać je do tablicy `UNITS` w `src/utils/formatBytes.ts`, i formatowanie będzie działać tak jak powinno.

## Znane ograniczenia

- Obecna architektura nie zezwala na edycję danych bez uprzedniego wyczyszczenia wgranego pliku JSON
- Preprocessing JSONa może zająć długo przy dużych plikach
    - Poprawieniem tego byłoby przechowywanie całej struktury po preprocessingu w 
- Podwójne przejście po drzewie, raz przy walidacji, dwa przy kalkulacji ścieżek i rozmiarów folderów.
- Implementacja linków symbolicznych byłoby bardzo trudne w tej strukturze, ponieważ robimy jedynie jedno przejście przez drzewo, i obliczanie rozmiaru danego folderu może być trudne
    - To można bez problemu ominąć, jeśli uznamy, że linki nie mają rozmiaru, lub mają rozmiar opisany w strukturze, podobnie do plików
- Teoretycznie, jeżeli węzeł na pierwszym poziomie ma nazwę "tree", ścieżka odpowiedzialna za wyświetlanie widoku drzewa ma priorytet, uniemożliwiając dostęp do szczegółów danego węzła.
    - Bardzo prostym rozwiązaniem byłoby przeniesienie szczegółów węzła na inną ścieżkę, np. `/details/*`
- Wyszukiwanie może nie być stabilne, ponieważ nie ma żadnego sortowania
- Wyszukiwanie nie jest tak szybkie jak powinno, głównie przez iterację przez wszystkie klucze, a także brak cache'owania, co powoduje tworzenie nowej listy za każdym razem gdy zmienia się wyszukiwane hasło

## Co zostałoby zrobione przy większej ilości czasu

- refactoring, więcej podzielonych komponentów
- przeniesienie przechowywania zapytania do query parameter w adresie
- ranking wyszukiwań plików
- wyszukiwanie fuzzy i odporne na literówki
- dokładniejsze wiadomości o błędach
- strona do wgrywania pliku JSON nie posiada poprawnej nawigacji po klikaniu tab
- wklejanie JSON do `<textarea>`
- testy odpowiedzialne za wklejanie - utknęłam tam przez bardzo długi czas, i nie udało mi się tego zaimplementować.
- losowe generowanie pliku `payload.json` przy użyciu np. FakerJS
- w pełnych ścieżkach, klikanie na segmentach ścieżki powinno nawigować do odpowiednich węzłów
