/**
 * LEISTUNGEN
 * ----------
 * Jede Leistung bekommt automatisch eine eigene Unterseite.
 * world: 'hoeren' → /hoeren/<slug>/   ·   world: 'manufaktur' → /manufaktur/<slug>/
 * handmade: true → Siegel „Handgefertigt in Osthofen“ (nur bei echter Eigenfertigung!)
 * image: Dateiname aus src/assets/img (ohne .jpg)
 */
import type { BookingKey } from './site';

export type Service = {
  slug: string;
  world: 'hoeren' | 'manufaktur';
  title: string;
  kicker: string;
  seoTitle: string;
  description: string;
  lead: string;
  points: string[];
  image: string;
  /** Online buchbare Leistung – weglassen, wenn kein Termin-Knopf passt */
  booking?: BookingKey;
  handmade?: boolean;
  /** Bildfokus fürs Kopfbild, z. B. 'center 30%' */
  focus?: string;
  /** true = Ansprache in Du-Form (jüngere Zielgruppe: Gehörschutz, In-Ears, Schlafschutz) */
  du?: boolean;
  /** Ausführlicher Text unter der Liste (wichtig für Google): Zwischenüberschrift + Absatz */
  body?: { h: string; p: string }[];
  /** Paketkarte statt Bild rechts (z. B. 6 Jahre Rundum-Schutz) */
  pkg?: { title: string; price: string; checks: string[]; hint: string; extra?: string };
};

export const services: Service[] = [
  /* -------- Hören & Hörsysteme -------- */
  {
    slug: 'hoeranalyse', world: 'hoeren', title: 'Höranalyse', kicker: 'Der erste Schritt',
    seoTitle: 'Kostenlose Höranalyse & Hörtest in Osthofen',
    description: 'Kostenlose Höranalyse beim Hörakustikmeister in Osthofen: Tonaudiometrie, Sprachtest und Hörleistung in Prozent – verständlich erklärt, ohne Verkaufsdruck.',
    lead: 'Bevor wir über Hörsysteme sprechen, schauen wir genau hin: Die Höranalyse zeigt, was Ihr Gehör leistet – verständlich erklärt, ohne Fachchinesisch.',
    points: ['Kostenlos und unverbindlich', 'Ausführliches Gespräch über Ihren Hör-Alltag', 'Ton- und Sprachtest im schallisolierten Raum', 'Ihre Hörleistung in Prozent – mit klarer Empfehlung, ohne Verkaufsdruck'],
    body: [
      { h: 'Wie läuft die Höranalyse ab?', p: 'Zuerst sprechen wir über Ihren Alltag: In welchen Situationen fällt Ihnen das Hören schwer? Danach spiele ich Ihnen in meinem schallisolierten Messraum über Kopfhörer verschiedene Töne vor – so stören keine Umgebungsgeräusche das Ergebnis. Sie geben mir ein Zeichen, sobald Sie einen Ton ganz leise hören. So entsteht Ihr persönliches Hörprofil.' },
      { h: 'Der Sprachtest', p: 'Im Sprachtest schauen wir, ab welcher Lautstärke Sie Sprache verstehen – und ab wann es unangenehm laut wird. Am Ende erhalten Sie Ihre Hörleistung in Prozent und wissen genau, wo Sie stehen.' },
      { h: 'Was kostet die Höranalyse?', p: 'Nichts. Die Höranalyse ist bei mir kostenlos und unverbindlich. Planen Sie etwa 60 Minuten ein – Zeit für Ihre Fragen inklusive.' },
    ],
    image: 'hoeranalyse-kopfhoerer', focus: 'center 60%', booking: 'hoeranalyse',
  },
  {
    slug: 'hoersysteme', world: 'hoeren', title: 'Hörsysteme', kicker: 'Neu- & Folgeversorgung',
    seoTitle: 'Hörgeräte in Osthofen – Oticon, Signia, Starkey, Sonic & mehr',
    description: 'Herstellerunabhängige Hörgeräte-Beratung in Osthofen mit Oticon, Sonic, Starkey, Signia und Audio Service. Präzise Anpassung mit Lautheitsmessung und Matrix-Test, auch Versorgungen ohne Zuzahlung.',
    lead: 'Ob erstes Hörsystem oder Nachfolger: Ich nehme mir Zeit, höre zu und finde mit Ihnen die Lösung, die zu Ihrem Alltag passt.',
    points: ['Herstellerunabhängige Beratung', 'Moderne Technik: Bluetooth, Akku, App-Steuerung', 'Präzise Anpassung in mehreren Schritten', 'Individuelle Ohrstücke aus eigener Manufaktur'],
    body: [
      { h: 'Herstellerunabhängig – mit gutem Gewissen', p: 'Ich arbeite nur mit Herstellern, deren Hörsysteme ich mit gutem Gewissen anpassen kann. Dazu gehören namhafte Marken wie Oticon, Sonic, Starkey, Signia und Audio Service. So finden wir gemeinsam die Lösung, die wirklich zu Ihnen passt – nicht zu einer Marke.' },
      { h: 'So läuft die Anpassung ab', p: 'Im ersten Termin passe ich Ihre Hörsysteme an. Danach testen Sie sie in Ihrem gewohnten Umfeld. In wöchentlichen Terminen nehmen wir die Feinanpassung vor – und vergleichen bei Bedarf auch verschiedene Hörsysteme miteinander.' },
      { h: 'Messbar gut eingestellt', p: 'Mit Audiosus stimme ich die Hörsysteme auf Ihr persönliches Hörempfinden ab. Anschließend messe ich mit revoloud Ihre Lautheitswahrnehmung: Sie hören verschiedene Alltagsgeräusche und bewerten, wie laut sie sich für Sie anfühlen. So sehe ich genau, wann es zu laut oder zu leise ist – das Ergebnis ist eine nahezu perfekte Einstellung. Zum Schluss überprüfe ich alles mit dem Matrix-Test: Er misst Ihr Satzverstehen im Störgeräusch und zeigt Ihre Hörleistung in Prozent.' },
      { h: 'Auch ohne Zuzahlung', p: 'Versorgungen ohne private Zuzahlung spreche ich in jeder Beratung an – und teste sie auf Wunsch gern mit Ihnen.' },
    ],
    image: 'tablett', booking: 'neuversorgung',
  },
  {
    slug: 'kostenlose-ausprobe', world: 'hoeren', title: 'Kostenlose Ausprobe', kicker: 'Kostenlos & unverbindlich',
    seoTitle: 'Hörgeräte kostenlos ausprobieren in Osthofen',
    description: 'Hörgeräte kostenlos und unverbindlich testen: 4–6 Wochen im eigenen Alltag, wöchentliche Feinanpassung, Vergleich verschiedener Hörsysteme – auch ohne Zuzahlung. Hörakustik Daugsch, Osthofen.',
    lead: 'Wie gut ein Hörsystem ist, zeigt sich nicht im Geschäft, sondern in Ihrem Alltag: beim Familienessen, im Gespräch, beim Fernsehen. Genau dort testen Sie es – kostenlos.',
    points: ['Ausprobe zu Hause und im Alltag', 'Wöchentliche Feinanpassung während der Testphase', 'Vergleich verschiedener Hörsysteme – auch ohne Zuzahlung', 'Entscheidung ohne Druck'],
    body: [
      { h: 'Wie lange dauert die Ausprobe?', p: 'Das ist ganz unterschiedlich – in der Regel vier bis sechs Wochen. Wir nehmen uns so viel Zeit, wie Sie brauchen, um sich sicher zu fühlen.' },
      { h: 'So läuft die Testphase ab', p: 'Nach der ersten Anpassung tragen Sie Ihr Hörsystem im Alltag. In wöchentlichen Terminen besprechen wir Ihre Erfahrungen und stimmen die Einstellung fein ab. Auf Wunsch vergleichen wir verschiedene Hörsysteme direkt miteinander – auch Versorgungen ohne Zuzahlung.' },
      { h: 'Was kostet die Ausprobe?', p: 'Nichts. Die Ausprobe ist kostenlos und unverbindlich. Entscheiden Sie sich gegen ein Hörsystem, fallen keinerlei Kosten an.' },
    ],
    image: 'ausprobe', focus: 'center 50%', booking: 'kennenlernen',
  },
  {
    slug: 'service-reparatur', world: 'hoeren', title: 'Service & Reparatur', kicker: 'Auch wenn Sie nicht bei mir gekauft haben',
    seoTitle: 'Hörgeräte-Service & Reparatur in Osthofen – auch Fremdgeräte',
    description: 'Hörgeräte-Reinigung, Kontrolle und Reparatur in Osthofen – auch für Fremdgeräte: professionelle Reinigung inkl. Filter- und Schlauchwechsel für 16 € pro Hörsystem (inkl. MwSt.).',
    lead: 'Ihr Hörgerät pfeift, klingt dumpf oder geht nicht mehr richtig? Kommen Sie vorbei – ich helfe auch bei Hörsystemen, die nicht bei mir gekauft wurden.',
    points: ['Regelmäßige Kontrolle und Reinigung', 'Prüfung und Reparatur – auch von Fremdgeräten', 'Zweitmeinung bei unzufriedener Versorgung', 'Pflegeprodukte, Batterien und Zubehör vor Ort'],
    body: [
      { h: 'Reinigung & Kontrolle', p: 'Haben Sie Ihre Hörsysteme bei mir gekauft, sind Reinigung und Kontrolle für Sie kostenfrei – im Rahmen der Servicepauschale Ihrer Krankenkasse. Für Hörsysteme, die woanders gekauft wurden, berechne ich 16 € pro Hörsystem (inkl. MwSt.). Darin enthalten: professionelle Reinigung, bei Bedarf Filter- und Schlauchwechsel, eine akustische Kontrolle und Beratung.' },
      { h: 'Mit oder ohne Termin?', p: 'Eine schnelle Reinigung ist auch ohne Termin möglich – mit etwas Wartezeit. Da ich oft im Kundentermin bin, buchen Sie am besten online einen Termin oder rufen morgens kurz an. So kann ich mir Zeit für Sie nehmen.' },
      { h: 'Reparatur', p: 'Kleinere Reparaturen erledige ich direkt selbst. Ist ein Bauteil defekt oder eine Reparatur vor Ort nicht möglich, schicke ich Ihr Hörsystem zum Hersteller ein. Was zu tun ist und welche Kosten entstehen, bespreche ich vorher mit Ihnen.' },
    ],
    image: 'labor-geraet', booking: 'service',
  },
  {
    slug: 'hausbesuche', world: 'hoeren', title: 'Hausbesuche', kicker: 'Mobiler Service',
    seoTitle: 'Hörakustiker Hausbesuch – Osthofen, Worms, Westhofen & Umgebung',
    description: 'Hörakustik-Hausbesuche in Osthofen, Worms, Mettenheim, Gimbsheim, Guntersblum, Bechtheim und Westhofen: Höranalyse, Anpassung und Service zu Hause oder in der Pflegeeinrichtung.',
    lead: 'Mein Koffer ist immer gepackt: Höranalyse, Anpassung und Service mache ich auch bei Ihnen zu Hause – in Ruhe und in vertrauter Umgebung.',
    points: ['Besuch zu Hause oder in der Pflegeeinrichtung', 'Höranalyse, Anpassung und Service vor Ort', 'Angehörige sind herzlich willkommen', 'Termin einfach telefonisch vereinbaren'],
    body: [
      { h: 'Wo ich unterwegs bin', p: 'Ich komme im Umkreis von etwa 15 Kilometern zu Ihnen – unter anderem nach Osthofen, Worms, Mettenheim, Gimbsheim, Guntersblum, Bechtheim und Westhofen.' },
      { h: 'Alles vor Ort möglich', p: 'Mit mobiler Messtechnik führe ich die Höranalyse direkt bei Ihnen durch. Auch Anpassung, Feinanpassung und Service erledige ich vor Ort – Sie müssen dafür nicht aus dem Haus.' },
      { h: 'Auch in Pflegeeinrichtungen', p: 'Selbstverständlich besuche ich auch Pflegeeinrichtungen. In Einrichtungen in Osthofen und Westhofen betreue ich bereits Bewohnerinnen und Bewohner.' },
      { h: 'Was kostet ein Hausbesuch?', p: 'Im Rahmen einer Neu- oder Folgeversorgung sowie für meine Bestandskunden sind Hausbesuche kostenfrei.' },
    ],
    image: 'hausbesuch', focus: 'center 40%', booking: 'kennenlernen',
  },
  {
    slug: 'finanzierung-versicherung', world: 'hoeren', title: 'Finanzierung & Versicherung', kicker: 'Flexibel & transparent',
    seoTitle: 'Hörgeräte finanzieren & versichern – Osthofen',
    description: 'Hörgeräte bequem in Raten finanzieren, klassisch versichern und direkt mit der Krankenkasse abrechnen – transparent und ohne Papierkram bei Hörakustik Daugsch in Osthofen.',
    lead: 'Ein hochwertiges Hörsystem ist eine Investition in Lebensqualität. Damit sie bezahlbar bleibt und gut geschützt ist, biete ich Ihnen Finanzierung und Versicherung aus einer Hand – transparent und ohne Papierkram.',
    points: ['Bequeme Ratenzahlung', 'Klassische Hörgeräteversicherung', 'Transparente Kostenübersicht', 'Abrechnung direkt mit Ihrer Krankenkasse'],
    body: [
      { h: 'Finanzierung', p: 'Sie möchten die Kosten lieber verteilen? Auf Wunsch finanzieren Sie Ihr Hörsystem bequem in Raten. Sprechen Sie mich einfach an – ich erkläre Ihnen die Möglichkeiten in Ruhe.' },
      { h: 'Abrechnung mit der Krankenkasse', p: 'Ich rechne direkt mit Ihrer Krankenkasse ab. Um den Papierkram müssen Sie sich nicht kümmern.' },
      { h: 'Hörgeräteversicherung', p: 'Für eine umfassende Absicherung biete ich Ihnen zusätzlich eine klassische Hörgeräteversicherung meines Partners Alteos an. Sie geht über einen reinen Reparaturschutz hinaus. Welche Leistungen enthalten sind und was sie kostet, bespreche ich gern persönlich mit Ihnen.' },
      { h: 'Oder: 6 Jahre Rundum-Schutz', p: 'Als günstige Alternative sind mit meinem 6 Jahre Rundum-Schutz alle Reparaturen sechs Jahre lang abgedeckt. Gern stelle ich Ihnen beide Möglichkeiten in Ruhe gegenüber, damit Sie die passende Absicherung für sich wählen.' },
    ],
    image: 'pflege', booking: 'kennenlernen',
  },
  {
    slug: 'rundum-schutz', world: 'hoeren', title: '6 Jahre Rundum-Schutz', kicker: 'Sicher hören, ohne Überraschungen',
    seoTitle: 'Hörgeräte absichern: 6 Jahre Rundum-Schutz für 250 €',
    description: '6 Jahre Rundum-Schutz für Ihr Hörsystem: alle Reparaturen inklusive, 40 % Verlustbonus und optionaler Passstück-Schutz – 250 € pro Hörsystem bei Hörakustik Daugsch in Osthofen.',
    lead: 'Reparaturen kommen immer dann, wenn man sie nicht braucht. Mit dem 6 Jahre Rundum-Schutz sind Sie sechs Jahre lang abgesichert – zu einem festen Preis, ohne Kleingedrucktes.',
    points: ['Alle Reparaturen für 6 Jahre inklusive', '40 % Verlustbonus', 'Optional: Passstück-Schutz', 'Abschluss beim Kauf oder bis 4 Wochen danach'],
    body: [
      { h: 'Was abgedeckt ist', p: 'Alle Reparaturen, die in sechs Jahren anfallen können – zum Beispiel ein Gehäusedefekt, der Austausch des externen Hörers oder ein Akkutausch. Sie zahlen dafür nichts extra.' },
      { h: 'Verlustbonus', p: 'Geht ein Hörsystem verloren, erhalten Sie 40 % Bonus auf den Eigenanteil Ihres neuen Hörsystems. Voraussetzung: ohrenärztliche Verordnung und Festbetrag der Krankenkasse. Mit dem Verlust endet der Schutz für das verlorene Gerät.' },
      { h: 'Passstück-Schutz (optional)', p: 'Ihre individuellen Ohrpassstücke sichern Sie auf Wunsch zusätzlich ab – für 49 € pro Seite (inkl. MwSt.), ebenfalls sechs Jahre.' },
      { h: 'Wann abschließen?', p: 'Den 6 Jahre Rundum-Schutz schließen Sie zusammen mit einer Neu- oder Folgeversorgung ab – direkt beim Kauf oder innerhalb von vier Wochen danach. So haben Sie in Ruhe Zeit, sich zu entscheiden.' },
    ],
    pkg: {
      title: 'Ihr Schutz für 6 Jahre',
      price: '250 € einmalig pro Hörsystem – für 6 Jahre',
      checks: ['Keine Reparaturkosten', 'Kein Papierkram', 'Bonus bei Verlust'],
      hint: 'Abschluss beim Kauf Ihres Hörsystems oder bis 4 Wochen danach',
      extra: 'Optional: Passstück-Schutz 49 € / Seite',
    },
    image: 'pflege',
  },
  /* -------- Manufaktur & Gehörschutz -------- */
  {
    slug: 'otoplastiken', world: 'manufaktur', title: 'Otoplastiken für Hörsysteme', kicker: 'Eigene Fertigung',
    seoTitle: 'Otoplastiken aus eigener Manufaktur – Osthofen',
    description: 'Individuelle Otoplastiken für Hörsysteme, gefertigt in der eigenen Manufaktur von Hörakustik Daugsch in Osthofen – für perfekten Sitz und besten Klang.',
    lead: 'Ein Hörsystem ist nur so gut wie sein Sitz im Ohr. Deshalb fertige ich Otoplastiken in meiner eigenen Manufaktur – vom Abdruck bis zum fertigen Ohrstück.',
    points: ['Präziser Ohrabdruck', 'Digitale Modellation und 3D-Druck im eigenen Labor', 'Von Hand ausgearbeitet und angepasst', 'Schnelle Anpassung, kurze Wege'],
    body: [
      { h: 'Vom Abdruck zum Ohrstück', p: 'Zuerst nehme ich eine präzise Abformung Ihres Ohrs. Diese scanne ich digital, modelliere die Otoplastik am Rechner und fertige sie anschließend im 3D-Druck in meinem Labor. Zum Schluss wird jedes Stück von Hand ausgearbeitet und an Ihrem Ohr angepasst.' },
      { h: 'Materialien', p: 'Otoplastiken aus Hartmaterial und Silikon fertige ich selbst in meiner Manufaktur. Titan und thermoplastische Materialien lasse ich bei einem spezialisierten Partner fertigen.' },
      { h: 'Wie lange dauert die Fertigung?', p: 'In der Regel ist Ihre Otoplastik nach etwa sieben Tagen fertig. Sind Änderungen nötig, erledige ich sie direkt vor Ort – ohne lange Wege.' },
    ],
    image: 'haende-otoplastik', booking: 'anpassung', handmade: true,
  },
  {
    slug: 'in-ear-monitoring', world: 'manufaktur', title: 'In-Ear-Monitoring', kicker: 'Vom Drummer für Musiker',
    seoTitle: 'Custom In-Ear-Monitore nach Maß – Manufaktur in Osthofen',
    description: 'Maßgefertigte In-Ear-Monitore mit Knowles Balanced-Armature-Treibern und individuelle Passstücke für deine In-Ears – aus der eigenen Manufaktur in Osthofen. Farben und Designs nach Wunsch.',
    lead: 'Ich stehe selbst hinterm Drumset – und weiß, wie wichtig ein In-Ear ist, das perfekt sitzt und klingt. Genau das fertige ich für dich: maßgeschneidert in meiner Manufaktur.',
    points: ['Maßgefertigt nach deinem Ohrabdruck', 'Sicherer Sitz auch bei Bewegung', 'Leiserer Bühnenpegel = gesündere Ohren', 'Beratung von Musiker zu Musiker'],
    body: [
      { h: 'Komplette In-Ears oder Passstücke', p: 'Ich fertige beides: komplette In-Ear-Monitore aus meiner Manufaktur – und individuelle Passstücke für deine vorhandenen In-Ears.' },
      { h: 'Technik, auf die du dich verlassen kannst', p: 'In meinen In-Ears arbeiten bewährte Balanced-Armature-Treiber von Knowles – für einen klaren, detailreichen Sound, Gig für Gig.' },
      { h: 'Dein Design', p: 'Farben und Designs sind fast keine Grenzen gesetzt. Am besten besprechen wir deine Wünsche direkt bei mir im Laden – kein Wunsch bleibt offen.' },
      { h: 'Fertigung & Preis', p: 'Die Fertigung dauert etwa 30 Tage. Der Preis richtet sich nach deinen Wünschen und deinem Bedarf – ich berate dich gern persönlich. 2027 präsentiere ich meine In-Ears unter einer eigenen Marke – sei gespannt.' },
    ],
    image: 'guido-drums', focus: 'center 32%', booking: 'in-ear', handmade: true, du: true,
  },
  {
    slug: 'schlafschutz', world: 'manufaktur', title: 'Schlafschutz', kicker: 'Maßgefertigt für deine Nacht',
    seoTitle: 'Schlafschutz nach Maß aus Silikon – Osthofen',
    description: 'Maßgefertigter Schlafschutz aus weichem Silikon – bequem auch für Seitenschläfer, wiederverwendbar, gefertigt in Osthofen. 120 € pro Paar inkl. Abdruck und MwSt.',
    lead: 'Schaumstöpsel, die drücken oder rausfallen? Muss nicht sein. Dein Schlafschutz aus meiner Manufaktur ist weich, passgenau und so bequem, dass du ihn kaum spürst.',
    points: ['Angenehm weich und passgenau für dein Ohr', 'Bequem auch für Seitenschläfer', 'Wiederverwendbar statt Wegwerf-Stöpsel', 'Gefertigt in Osthofen'],
    body: [
      { h: 'Weiches Silikon, perfekt geformt', p: 'Dein Schlafschutz entsteht aus weichem Silikon – geformt nach einem Abdruck deines Ohrs. So sitzt er sicher, drückt nicht und bleibt die ganze Nacht, wo er hingehört.' },
      { h: 'Fertigung & Haltbarkeit', p: 'Nach dem Abdruck ist dein Schlafschutz in etwa sieben Tagen fertig. Bei guter Pflege begleitet er dich mehrere Jahre.' },
      { h: 'Was kostet der Schlafschutz?', p: 'Dein maßgefertigter Schlafschutz kostet 120 € pro Paar – inklusive Abdruck (inkl. MwSt.).' },
    ],
    image: 'schlafschutz', focus: 'center 50%', booking: 'gehoerschutz', handmade: true, du: true,
  },
  {
    slug: 'gehoerschutz', world: 'manufaktur', title: 'Gehörschutz', kicker: 'Für jeden Einsatz',
    seoTitle: 'Individueller Gehörschutz in Osthofen – Musik, Arbeit, Motorrad',
    description: 'Individueller Gehörschutz in Osthofen: Musiker-Gehörschutz mit linearen Filtern, zertifizierter Arbeitsschutz von Hörluchs, Motorrad- und Schwimmschutz – maßgefertigt für deinen Einsatz.',
    lead: 'Dein Gehör hast du nur einmal. Ob Festival, Baustelle oder Motorrad – ich finde mit dir den Gehörschutz, der zu deinem Alltag passt. Abdruck, Beratung und Anpassung bekommst du bei mir.',
    points: ['Musiker- und Festival-Gehörschutz mit klarem Klang', 'Gehörschutz für Arbeit und Handwerk', 'Schwimm- und Motorrad-Gehörschutz', 'Ohrabdruck, Beratung und Anpassung im Haus'],
    body: [
      { h: 'Für Musik: lineare Filter', p: 'Mit sogenannten linearen Dämmfiltern wird alles gleichmäßig leiser – Musik klingt natürlich, nur eben gehörschonend. Ideal für Konzerte, Festivals, Proberaum und Bühne.' },
      { h: 'Für die Arbeit: zertifizierter Gehörschutz', p: 'Für Handwerk, Industrie und Betriebe biete ich zertifizierten Gehörschutz der Firma Hörluchs an – angepasst an dein Ohr und deinen Arbeitsplatz.' },
      { h: 'Fertigung & Preis', p: 'Dein Gehörschutz wird bei meinem Partnerlabor gefertigt und ist in 5–7 Tagen zzgl. Versand fertig. Der Preis hängt von der Ausführung ab – ich berate dich gern persönlich und nenne dir vorab die genauen Kosten.' },
    ],
    image: 'werkzeug', booking: 'gehoerschutz', du: true,
  },
];

export const servicesByWorld = (world: Service['world']) => services.filter((s) => s.world === world);

/** Erster Satz eines Textes (für Vorschaukarten). */
export const firstSentence = (t: string) => (t.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? t);
