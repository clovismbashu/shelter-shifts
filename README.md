# Shelter Shifts

A prototype mobile app for planning volunteer shifts at a cat shelter. Volunteers find and sign up for shifts they are trained for, swap shifts without a group chat, and see notes about each cat. Drivers get everything they need for a vet trip in one place. The coordinator sees gaps in the week early.

Built with Expo (SDK 58) and Expo Router. All data is hard-coded: there is no backend or login.

## Run the app

Requirements: Node.js 22.13 or newer.

```bash
npm install
npx expo start
```

Then:

- press **`w`** to open it in a web browser, or
- scan the QR code with **Expo Go** on an Android phone (same Wi-Fi network as the computer), or
- press **`a`** to open it in an Android emulator.

Data is kept in memory only. Reload the app (press `r` in the terminal, or refresh the browser) to return to the starting data.

## Screens

| Screen | File | What it does |
|---|---|---|
| Week overview | `src/app/index.tsx` | Shifts grouped by day with staffing status (empty / needs people / full). Coordinator: banner with the number of shifts that need people. Volunteers: filter to tasks they are trained for. |
| Shift detail | `src/app/shift/[id].tsx` | Sign up (blocked with an explanation when the shift is full or the volunteer is not trained), offer a swap, notes about each cat on the shift, vet trip details with maps and call buttons. Coordinator: trained people who are not on the shift, with a call button. |
| My shifts & swap board | `src/app/my-shifts.tsx` | The volunteer's own shifts and open swap offers they can take. A person offering a swap stays on the shift until someone takes it. |

## Trying it as different people

There is no login. Use the **"Viewing as"** buttons at the top of the week overview to switch between the demo personas:

| Name | Role | Trained for |
|---|---|---|
| Sanna | Coordinator | Overview only (does not sign up) |
| Aino | New volunteer | Feeding, cleaning |
| Mikko | Experienced volunteer | Feeding, cleaning, medication |
| Leena | Experienced volunteer | Feeding, cleaning, medication |
| Jari | Driver | Vet driving |

Useful starting data (week of 14–18 December):

| Shift | Start state | Shows |
|---|---|---|
| Tue 15 Dec, evening medication | 0/1 | Aino is blocked (not trained); Mikko can sign up |
| Wed 16 Dec, morning feeding | 2/2 | A full shift; Leena has offered a swap |
| Wed 16 Dec, vet trip: Miro | 1/1 (Jari) | Vet trip card and Miro's bite warning |
| Fri 18 Dec, evening medication | 1/1 (Mikko) | Mikko's swap offer; Leena can take it |

## Project structure

```
src/
  app/            Screens (Expo Router: every file is a route)
  components/     Shared UI: shift card, persona switcher, buttons, badges
  constants/      Colours, spacing, touch target size
  data/           Hard-coded people, cats, shifts and swap offers, plus rule helpers
  state/          In-memory app state (React context)
```

## Accessibility

- Staffing status is shown as text as well as colour.
- Touch targets are at least 48 px high.
- Text and control colours meet WCAG 2.2 AA contrast (4.5:1 for text, 3:1 for controls).

## Checks

```bash
npx expo lint
npx tsc --noEmit
```
