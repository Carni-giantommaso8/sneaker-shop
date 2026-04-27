# 👟 SneakerVault — E-Commerce Sneaker Shop

Progetto Angular per l'esame scolastico — **Voto 8-10 (Pro)**

## 🏗️ Struttura del Progetto

```
src/app/
├── models/
│   └── sneaker.model.ts          ← Interfaccia Sneaker
└── components/
    ├── sneaker-list/             ← Componente padre (lista card)
    │   ├── sneaker-list.component.ts
    │   ├── sneaker-list.component.html
    │   └── sneaker-list.component.css
    └── sneaker-detail/           ← Componente figlio (dettaglio PRO)
        ├── sneaker-detail.component.ts
        ├── sneaker-detail.component.html
        └── sneaker-detail.component.css
```

## ✅ Requisiti soddisfatti

### Interfaccia (`sneaker.model.ts`)
- `modello` — nome del modello
- `brand` — marca
- `prezzo` — prezzo numerico
- `taglieDisponibili` — stringa taglie separate da virgola
- `nuovoArrivo` — boolean
- `fotoUrl` — URL immagine
- `descrizioneMateriare?` — materiali (opzionale)

### Base (6-7)
- ✅ Lista card con Modello, Brand e Prezzo
- ✅ Badge **"NEW"** visibile se `nuovoArrivo === true`

### Pro (8-10)
- ✅ `@Input() sneaker` nel componente `app-sneaker-detail`
- ✅ `selectedSneaker` nel padre + funzione `select(sneaker)`
- ✅ `@if (selectedSneaker)` nel template padre
- ✅ Dettaglio mostra: taglie disponibili + descrizione materiali
- ✅ Overlay con animazione, chiusura al click fuori

## 🚀 Come avviare

```bash
npm install
ng serve
```

Apri il browser su `http://localhost:4200`
