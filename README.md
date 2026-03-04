# Cloudfide task

## TODO

- [ ] Throw out Jotai, use a normal context

## Opis podjętych decyzji architektonicznych

### Kompilator

Jako kompilator w połączeniu z Vite, wybrałam SWC ze względu na ogromne zwiększenie prędkości w porównaniu do standardowej biblioteki Babel.
Vite rekomenduje stosowanie tej biblioteki, jeżeli projekt jest mały i nie wymaga niestandardowych rozszerzeń w React.js.
Co więcej, SWC ma także bogatą bibliotekę pluginów, które mogą przyspieszyć używanie innych bibliotek, jak Jest.

### Wersjonowanie dependencji

Dependencje w `package.json` są przypięte do danej wersji, wymagając manualną interwencję przy aktualizacji.
To zapewnia zwiększone bezpieczeństwo przy aktualizacjach bibliotek, upewniając się, że osoba odpowiedzialna za dany task nie zaktualizuje pliku lockfile, powodując nagłą zmianę w zachowaniu.
Aktualizacja dependencji powinna być świadomą decyzją.

### Stylowanie

Tailwind

### Testing

### React Router

picked createBrowserRouter because loaders, actions and fetchers, didn't end up using them, 

### Validation

validation important, used zod because industry standard and easy to use, simple parsing

## Znane ograniczenia

- Obecna architektura nie zezwala na edycję danych bez uprzedniego wyczyszczenia wgranego pliku JSON
- Preprocessing JSONa może zająć długo przy dużych plikach
- Podwójne przejście po drzewie, raz przy walidacji, dwa przy kalkulacji ścieżek i rozmiarów folderów.
