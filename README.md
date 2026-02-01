# Prognoza Pogody - Aplikacja Prognozy Pogody

Reaktywna aplikacja do wyświetlania prognozy pogody zbudowana przy użyciu Vite, Redux i React Router.


## Instalacja

1. Upewnij się, że Node.js i npm są zainstalowane
2. Zainstaluj zależności:
```bash
npm install
```

## Deweloperski serwer

Uruchom deweloperski serwer:
```bash
npm run dev
```

Aplikacja będzie dostępna pod adresem `http://localhost:5173`

## Build

Zbuduj do produkcji:
```bash
npm run build
```

## Użytkowanie

1. **Strona Główna**: Wyświetl listę 5 miast z bieżącą pogodą
2. **Wyszukiwanie**: Użyj pola wyszukiwania do filtrowania miast po nazwie
3. **Jednostki Temperatury**: Przełączaj się między Celsjuszem (C), Fahrenheitem (F) i Kelwinem (K)
4. **Szczegóły**: Kliknij na kartę miasta, aby wyświetlić prognozę na 5 dni
5. **Ulubione**: Kliknij ikonę gwiazdy, aby dodać/usunąć miasta z ulubionych
6. **Strona Ulubionych**: Przejdź do `/favorites`, aby zobaczyć swoje ulubione miasta

## Konwersja Temperatury

- **Celsjusz na Fahrenheit**: (C × 9/5) + 32
- **Celsjusz na Kelwin**: C + 273.15

## localStorage

Aplikacja zapisuje trwale następujące dane:
- Wybraną jednostkę temperatury
- Listę ulubionych miast

Dane są automatycznie zapisywane i ładowane przy odświeżeniu strony.

## Wykorzystane Technologie

- **React 18**: Biblioteka UI
- **Vite**: Narzędzie do budowania i serwer deweloperski
- **Redux**: Zarządzanie stanem
- **React Router**: Routing po stronie klienta
- **CSS**: Stylowanie
- **Axios**: (Przygotowany do integracji z API)


