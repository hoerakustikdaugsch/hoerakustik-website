/**
 * HÄUFIGE FRAGEN (FAQ)
 * Neue Frage = neuer Eintrag. Diese Liste wird später auch als Wissensbasis
 * für den KI-Chat genutzt.
 * ⚠ Bitte fachlich prüfen, bevor die Website live geht.
 */
export type Faq = { q: string; a: string; topic: string };

export const faqTopics = ['Hören & Hörverlust', 'Hörsysteme', 'Kosten', 'Service', 'Gehörschutz & Manufaktur'];

export const faqs: Faq[] = [
  { topic: 'Hören & Hörverlust', q: 'Woran erkenne ich, dass ich schlechter höre?', a: 'Typische Anzeichen sind häufiges Nachfragen, ein lauter gestellter Fernseher oder Mühe, Gesprächen in Gesellschaft zu folgen. Oft bemerken Angehörige die Veränderung zuerst. Eine Höranalyse schafft Klarheit.' },
  { topic: 'Hören & Hörverlust', q: 'Wie lange dauert eine Höranalyse?', a: 'Für eine ausführliche Höranalyse inklusive Gespräch und Erklärung der Ergebnisse planen wir etwa 60 Minuten ein.' },
  { topic: 'Hören & Hörverlust', q: 'Was kostet eine Höranalyse?', a: 'Die Höranalyse ist bei mir kostenlos und unverbindlich. Sie besteht aus einem Tontest, einem Sprachtest und einem Hörleistungstest, dessen Ergebnis ich Ihnen in Prozent angebe.' },
  { topic: 'Hörsysteme', q: 'Kann ich Hörsysteme vor dem Kauf ausprobieren?', a: 'Ja. Sie testen Hörsysteme kostenlos und unverbindlich in Ihrem gewohnten Alltag – in der Regel vier bis sechs Wochen. Entscheiden Sie sich dagegen, fallen keinerlei Kosten an.' },
  { topic: 'Hörsysteme', q: 'Sind Sie an bestimmte Hersteller gebunden?', a: 'Nein. Ich berate herstellerunabhängig und arbeite nur mit Herstellern, deren Hörsysteme ich mit gutem Gewissen anpassen kann – darunter Oticon, Sonic, Starkey, Signia und Audio Service.' },
  { topic: 'Hörsysteme', q: 'Wie läuft eine Hörgeräte-Anpassung ab?', a: 'Nach der ersten Anpassung testen Sie die Hörsysteme in Ihrem Alltag. In wöchentlichen Terminen folgt die Feinanpassung. Mit Lautheitsmessung (Revoloud) und Matrix-Test (Sprachverstehen im Störgeräusch) überprüfe ich die Einstellung messbar.' },
  { topic: 'Kosten', q: 'Gibt es Hörgeräte ohne Zuzahlung?', a: 'Ja. Versorgungen ohne private Zuzahlung spreche ich in jeder Beratung an und teste sie auf Wunsch gern mit Ihnen.' },
  { topic: 'Kosten', q: 'Was kostet ein Hörgerät?', a: 'Das hängt von Ihrem Hörverlust und Ihren Ansprüchen ab. Mit ohrenärztlicher Verordnung übernimmt die gesetzliche Krankenkasse für eine beidohrige Versorgung in der Regel rund 1.600 € (je nach Kasse und Vertrag abweichend), dazu kommen 10 € Zuzahlung pro Hörsystem. Es gibt auch Versorgungen ohne private Mehrkosten. Bei privater Versicherung und Beihilfe hängt die Erstattung vom Tarif ab. Ich erkläre Ihnen alle Möglichkeiten transparent.' },
  { topic: 'Kosten', q: 'Brauche ich ein Rezept vom HNO-Arzt?', a: 'Für eine Kostenbeteiligung der Krankenkasse benötigen Sie eine ohrenärztliche Verordnung. Eine Höranalyse bei mir ist auch ohne Verordnung möglich.' },
  { topic: 'Service', q: 'Reparieren Sie auch Hörgeräte, die ich nicht bei Ihnen gekauft habe?', a: 'Ja, gern – auch wenn Sie Ihre Hörsysteme woanders gekauft haben. Kleinere Reparaturen erledige ich direkt vor Ort, bei größeren Defekten schicke ich Ihr Hörsystem zum Hersteller ein. Was zu tun ist und welche Kosten entstehen, bespreche ich vorher mit Ihnen.' },
  { topic: 'Service', q: 'Was kostet eine Hörgeräte-Reinigung?', a: 'Für Hörsysteme, die bei mir gekauft wurden, ist sie im Rahmen der Servicepauschale der Krankenkasse kostenfrei. Für Fremdgeräte berechne ich 16 € pro Hörsystem (inkl. MwSt.) – inklusive professioneller Reinigung, Filter- und Schlauchwechsel bei Bedarf, akustischer Kontrolle und Beratung.' },
  { topic: 'Service', q: 'Kann ich ohne Termin zur Reinigung kommen?', a: 'Ja, mit etwas Wartezeit. Da ich oft im Kundentermin bin, ist ein Termin oder ein kurzer Anruf am Morgen ideal.' },
  { topic: 'Kosten', q: 'Kann ich mein Hörgerät gegen Reparaturen absichern?', a: 'Ja, mit dem 6 Jahre Rundum-Schutz: 250 € pro Hörsystem (inkl. MwSt.) für sechs Jahre. Abschluss bei einer Neu- oder Folgeversorgung – beim Kauf oder bis vier Wochen danach. Abgedeckt sind alle anfallenden Reparaturen, z. B. Gehäusedefekt, Austausch des externen Hörers oder Akkutausch. Bei Verlust gibt es einen Bonus von 40 % auf den Eigenanteil des neuen Hörsystems (mit ohrenärztlicher Verordnung und Festbetrag der Krankenkasse). Optional: Passstück-Schutz für 49 € pro Seite (inkl. MwSt.).' },
  { topic: 'Kosten', q: 'Kann ich mein Hörgerät finanzieren?', a: 'Ja, auf Wunsch ist eine Finanzierung in Raten möglich. Sprechen Sie mich einfach im Beratungstermin darauf an.' },
  { topic: 'Kosten', q: 'Rechnen Sie direkt mit der Krankenkasse ab?', a: 'Ja, ich rechne direkt mit Ihrer Krankenkasse ab.' },
  { topic: 'Service', q: 'Machen Sie Hausbesuche?', a: 'Ja. Im Umkreis von etwa 15 km – u. a. Osthofen, Worms, Mettenheim, Gimbsheim, Guntersblum, Bechtheim und Westhofen – komme ich zu Ihnen nach Hause oder in die Pflegeeinrichtung. Die Höranalyse mache ich mit mobiler Technik vor Ort. Im Rahmen einer Neu- oder Folgeversorgung und für Bestandskunden ist der Hausbesuch kostenfrei.' },
  { topic: 'Gehörschutz & Manufaktur', q: 'Was ist eine Otoplastik?', a: 'Eine Otoplastik ist ein individuell nach Ihrem Ohrabdruck gefertigtes Ohrstück – zum Beispiel für Hörsysteme, In-Ear-Monitore oder Schlafschutz. Otoplastiken aus Hartmaterial und Silikon fertige ich in meiner eigenen Manufaktur; Titan und thermoplastische Materialien werden bei einem Partner gefertigt. In der Regel dauert die Fertigung etwa sieben Tage.' },
  { topic: 'Gehörschutz & Manufaktur', q: 'Was kostet individueller Gehörschutz?', a: 'Der Preis hängt von der Ausführung ab. Die genauen Kosten nenne ich Ihnen gern in der Beratung. Für Musik gibt es lineare Dämmfilter, für die Arbeit zertifizierten Gehörschutz der Firma Hörluchs. Die Fertigung im Partnerlabor dauert 5–7 Tage zzgl. Versand.' },
  { topic: 'Gehörschutz & Manufaktur', q: 'Was kostet ein Schlafschutz nach Maß?', a: '120 € pro Paar (inkl. MwSt.). Der Schlafschutz besteht aus weichem Silikon, ist in etwa sieben Tagen fertig und hält mehrere Jahre.' },
  { topic: 'Gehörschutz & Manufaktur', q: 'Wie lange dauert die Fertigung von In-Ear-Monitoren?', a: 'Etwa 30 Tage. Ich fertige komplette In-Ears mit Balanced-Armature-Treibern von Knowles sowie individuelle Passstücke für vorhandene In-Ears. Farben und Designs sind fast keine Grenzen gesetzt.' },
];
