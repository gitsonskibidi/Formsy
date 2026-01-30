# Formatki — Trzy oblicza formularza

## Opis

Aplikacja webowa prezentująca ten sam formularz „Ankieta Satysfakcji Studenta” w trzech różnych technologiach UI (Bootstrap 5, Tailwind CSS, Material UI). Umożliwia porównanie składni i wyglądu jednego zadania w różnych podejściach do stylowania i budowania interfejsu, co ułatwia wybór technologii w projekcie.

## Funkcjonalności

- Przeglądanie strony głównej z nawigacją do trzech wersji formularza
- Wypełnianie ankiety satysfakcji w wersji Bootstrap 5 (ścieżka `/bootstrap`)
- Wypełnianie ankiety satysfakcji w wersji Tailwind CSS (ścieżka `/tailwind`)
- Wypełnianie ankiety satysfakcji w wersji Material UI (ścieżka `/mui`)
- Wprowadzanie opcjonalnego imienia, wybór przedmiotu, ocena satysfakcji (1–5), zaznaczanie „co było super?” (Wykładowca, Materiały, Atmosfera), wpisanie komentarza
- Wysyłanie formularza (dane wyświetlane w konsoli przeglądarki)
- Powrót do strony głównej z każdej podstrony

## Technologie

- TypeScript
- JavaScript (React, Next.js)
- HTML / JSX
- CSS (Tailwind CSS, Bootstrap 5, Emotion dla Material UI)
- Next.js 14 (App Router)
- React 18
- Bootstrap 5
- Tailwind CSS
- Material UI (MUI)

## Instrukcja uruchomienia

1. Zainstaluj zależności:
```bash
npm install
```

2. Uruchom serwer deweloperski:
```bash
npm run dev
```

3. Otwórz w przeglądarce adres: [http://localhost:3000](http://localhost:3000).

Aby zbudować wersję produkcyjną i uruchomić ją lokalnie:
```bash
npm run build
npm start
```

## Autor

JanXYZ
