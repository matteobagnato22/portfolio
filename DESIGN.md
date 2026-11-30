# Design del portfolio di Matteo Bagnato

## Contesto

Il sito presenta il lavoro di Matteo Bagnato, sviluppatore software a Roma. Si rivolge soprattutto a potenziali clienti e offre dettagli anche a chi valuta le scelte tecniche. Il contatto principale è l’email.

## Gerarchia

- La home apre con nome, attività e link di contatto. Seguono FinanceFlow, esperienza in Dedagroup, altri progetti e contatti.
- FinanceFlow è il progetto in evidenza. La pagina dedicata racconta l’origine del progetto e le scelte su interfaccia, architettura e dati. La demo è la sua azione principale.
- Gli altri progetti sono voci brevi. Lo stato compare quando aiuta a capire il grado di avanzamento.
- I testi sono disponibili in italiano e inglese. Descrivono il lavoro e il contributo personale con esempi concreti.

## Sistema visivo

- Direzione Blackframe: nero, bianco e grigi, con linee sottili che scandiscono le sezioni. FinanceFlow occupa una riga editoriale aperta. Le pagine React condividono le variabili CSS.
- D-DIN Regular e Bold sono serviti localmente. Titoli, navigazione e azioni usano il maiuscolo tipografico. Le azioni principali di contatto e demo recuperano il profilo a pillola. I paragrafi lunghi hanno una larghezza di lettura dedicata.
- La composizione parte da una colonna. Su schermi più larghi, esperienza e lista progetti affiancano titolo e descrizione. L’altezza delle sezioni segue il contenuto.
- Il movimento è limitato al riscontro sui controlli e rispetta la preferenza di movimento ridotto.

## Accessibilità e verifica

Il riferimento è WCAG 2.2 AA. La navigazione usa link e pulsanti nativi, con ordine coerente, focus visibile e collegamento per saltare al contenuto. Verificare entrambe le lingue, le ancore pubbliche, il cambio lingua, la demo e le risposte 404. Usare `npm test` e `npm run build` insieme alla verifica in browser.

In produzione la risposta 404 è HTML autonomo con stato HTTP 404. La pagina React locale condivide con il Worker i testi essenziali della 404.
