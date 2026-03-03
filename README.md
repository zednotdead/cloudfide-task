# Cloudfide task

## Opis podjętych decyzji architektonicznych

### SWC

Jako kompilator w połączeniu z Vite, wybrałam SWC ze względu na ogromne zwiększenie prędkości w porównaniu do standardowej biblioteki Babel.
Vite rekomenduje stosowanie tej biblioteki, jeżeli projekt jest mały i nie wymaga niestandardowych rozszerzeń w React.js.
Co więcej, SWC ma także bogatą bibliotekę pluginów, które mogą przyspieszyć używanie innych bibliotek, jak Jest.

### Wersjonowanie dependencji

Dependencje nie-developerskie w `package.json` są przypięte do danej wersji, wymagając manualną interwencję przy aktualizacji.
To zapewnia zwiększone bezpieczeństwo przy aktualizacjach bibliotek, upewniając się, że osoba odpowiedzialna za dany task nie zaktualizuje pliku lockfile, umożliwiając m.in.: na atak delivery chain.

### Stylowanie

Tailwind
