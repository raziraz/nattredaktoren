# Nattredaktören v1.3.3

En kompakt lokal skrivmiljö för Markdown- och TXT-filer, med ett gränssnitt inspirerat av utvecklingsverktyg. Ingen backend, inget konto, ingen uppladdning av manus. Version 1.3 behåller redigerings- och sparlogiken från v1.0. Appen är öppen källkod under [MIT-licensen](LICENSE).

## ChromeOS: lokalt test

1. Spara och stäng den gamla appen. Packa upp samtliga filer i appmappen, inte manusmappen. Behåll mappstrukturen.
2. Starta den befintliga lokala servern på samma adress och port som tidigare (eller kör `python3 -m http.server 8000 --bind 127.0.0.1` i appmappen och öppna `http://localhost:8000/`).
3. Öppna appen i Chrome. Vänta tills sidopanelen visar ”Appen är redo offline”.
4. Installera via Chrome-menyn **Casta, spara och dela → Installera sidan som app** (menynamn kan variera) eller installationsikonen i adressfältet.
5. Stäng appfönstren, stoppa servern och starta appen från ChromeOS appstartare. Testa först med en kopia av en manusmapp. Ge filåtkomst om Chrome ber om det.

Samma protokoll, värd och port krävs för att behålla gamla webbläsarinställningar. Chrome kan rensa offlinecachen; starta i så fall servern igen.

## Alternativ: GitHub Pages

Publicera endast appfilerna via Settings → Pages → Deploy from a branch → ui-v1.1 → /(root). Öppna den adress som GitHub visar, installera från Chrome, ge åtkomst till lokal manusmapp. HTTPS-adressen har separat webbläsarlagring; välj mapp och typografi på nytt. Manusfilerna skickas inte till GitHub av appen. Publicera aldrig manus, privata nycklar eller andra privata filer här.

## Uppdatering

Höj versionsnumret i HTML och cacheversionen i sw.js vid varje release. Öppna med nätåtkomst eller lokal server för att hämta uppdateringen. Spara och stäng alla appfönster före ny start. Ingen framtvingad omladdning. Manusfiler lagras inte i service worker-cachen. Appens cache ersätter inte säkerhetskopior av manus.

## Svensk stavningskontroll

Båda redigeringslägena anger svenska (sv-SE). Under Aa kan stavningskontrollen slås av och på. Chrome/ChromeOS måste ha svensk ordlista och stavningskontroll aktiverad. Välj grundläggande, inte förbättrad stavningskontroll, för att hålla texten lokal. Appen utför ingen egen automatisk textkorrigering och använder ingen extern stavningstjänst. Högerklicka på ett markerat ord för webbläsarens förslag.

## Appikoner

Runda standardikoner och maskbara ikoner med säkerhetsmarginal. Vid ikonbyte: skapa nya versionsmärkta filnamn, uppdatera manifestets ikonadresser, manifestlänken i HTML och service workerns cachelista. Behåll appens id, scope och start_url. Chrome kan kräva godkännande av ikonändringen. ChromeOS-installation och offlinefunktion behöver funktionstestas på enheten.

Vid långsam eller blockerad återställning: välj mapp i stället. Återställning av sparad behörighet och filträd har tidsgränser; sena resultat får inte ta över ett manuellt mappval. Inga sparade manus eller inställningar raderas. ChromeOS och offline måste funktionstestas på enheten.

Stavfel får korallröd vågig understrykning och mörkt rödtonad bakgrund via CSS `::spelling-error` där Chrome stöder detta. I övriga webbläsare används deras standardmarkering. Ingen ändring av text eller rättstavningsmotor. Visuell kontroll i ChromeOS och offlinefunktion återstår.
