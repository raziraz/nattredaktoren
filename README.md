# Nattredaktören v1.0 (PWA-test)

Lokal redigering av TXT/MD-filer. Ingen backend, inget konto, ingen uppladdning av manus. PWA-versionen behåller redigerings- och sparlogiken från v0.9.3.

## ChromeOS: lokalt test

1. Spara och stäng den gamla appen. Packa upp samtliga filer i appmappen, inte manusmappen. Behåll mappstrukturen.
2. Starta den befintliga lokala servern på samma adress och port som tidigare (eller kör `python3 -m http.server 8000 --bind 127.0.0.1` i appmappen och öppna `http://localhost:8000/`).
3. Öppna appen i Chrome. Vänta tills sidopanelen visar ”Appen är redo offline”.
4. Installera via Chrome-menyn **Casta, spara och dela → Installera sidan som app** (menynamn kan variera) eller installationsikonen i adressfältet.
5. Stäng appfönstren, stoppa servern och starta appen från ChromeOS appstartare. Testa först med en kopia av en manusmapp. Ge filåtkomst om Chrome ber om det.

Samma protokoll, värd och port krävs för att behålla gamla webbläsarinställningar. Chrome kan rensa offlinecachen; starta i så fall servern igen.

## Alternativ: GitHub Pages

Publicera endast appfilerna via Settings → Pages → Deploy from a branch → pwa-v1.0 → /(root). Öppna den adress som GitHub visar, installera från Chrome, ge åtkomst till lokal manusmapp. HTTPS-adressen har separat webbläsarlagring; välj mapp och typografi på nytt. Manusfilerna skickas inte till GitHub av appen. Publicera aldrig manus, privata nycklar eller andra privata filer här.

## Uppdatering

Höj versionsnumret i HTML och cacheversionen i sw.js vid varje release. Öppna med nätåtkomst eller lokal server för att hämta uppdateringen. Spara och stäng alla appfönster före ny start. Ingen framtvingad omladdning. Manusfiler lagras inte i service worker-cachen. Appens cache ersätter inte säkerhetskopior av manus.
