# SolarSystemWeb

<img src="./Ansicht-Heliozentrisch.png" width="640">

### Übersicht

***SolarSystemWeb*** ist eine Applikation zur Darstellung unseres Sonnensystems im Browser. 

> Sämtliche astronomischen Berechnungen, wie z.B. Planetenpositionen, Sonnenauf- und Untergangszeiten, 
Mondphasen usw. werden über die Bibliothek ***Astronomy Engine for javascript*** von [***Don Cross***](http://cosinekitty.com) ausgeführt. 
Siehe [GitHub](https://github.com/cosinekitty/astronomy) unter der MIT-Lizenz. Die Bibliothek ist hervorragend und unterstüzt eine ganze 
Reihe von Programmiersprachen ist sehr gut dokumentiert.

Der Schwerpunkt liegt auf einer möglichst anschaulichen Ansicht und der Bedienung auf dem Handy/Tablet. 
Die Abstände der inneren Planeten sind maßstabsgerecht, die der äußeren haben einen nicht maßstabsgerechten, 
festen Abstand, um alle Planeten gemeinsam darstellen zu können. 

Die Applikation ist vollständig in *HTML5* und *JavaScript* geschrieben, die Zeichnungen werden im *SVG-Format* erstellt.
Als Browser habe ich den Firefox, Opera und den Chrome (Windows-Desktop, Windows 10) sowie den Chrome (Samsung-Handy GALAXY A26 und Xiaomi-Tablet REDMI Pad 2, 
beide Android) verwendet.

### Version
3.1.1 vom 25.12.2026


### Programmaufruf
[Von hier starten](https://rhs1956.github.io/SolarSystemWeb/)
oder das Repository herunterladen und die Datei *SolarSystemWeb.html* im Browser öffnen. 


### Hinweise zu externen Resourcen
- ***Astronomy Engine for javascript*** von [***Don Cross***](http://cosinekitty.com)

- Die Vorlagen zu den von mir erstellten SVG-Zeichnungen der Planeten Erde, Jupiter und Saturn stammen von Satellitenbildern der NASA 
  (Raumsonde Cassini-Huygens und NASA World Wind)

- Siderischer Tierkreis, Aktueller Wert für den Verdrehwinkel gegenüber dem Frühlingspunkt (AyanamshaJ2000), https://www.astrologie-zentrum.net/index.php/de/?view=article&id=5:umrechnung&catid=8

- Die Tierkreissymbole stammen aus dem **Google Font** *NotoSansSymbols-Medium* und sind im SVG-Format gespeichert.

### Funktionen

- Darstellung unseres Sonnensystems in helio-, geo- und topozentrischer Ansicht mit Aktualisierung der
  Planetenpositionen jede Minute.

- Drehung der helio- und geozentrischen Darstellung um die X-, Y- und Z-Achse. 

- Info-Tab mit
  - kurzer Bedienungsanleitung in Deutsch und Englisch.
  
  - Copyright Informationen.

  - einer Zeichnung mit den maßstabsgerechten Planetengrößen und Planetenabständen zur Sonne.

  - den kommenden drei Sonnenfinsternissen, falls ermittelbar.
  
  - der Sonnenposition an den Sonnenwenden und Tag- und Nachgleichen.

  - tabellarischer Darstellung der aktuellen Planetenkoordinaten für die helio-, geo- und topozentrischer Ansicht.

  - tabellarischer Darstellung der wichtigsten Kennzahlen je Planet.

- Tagesliste der vergangenen Woche und den folgenden drei Wochen mit den Sonnenauf- und Untergangszeiten, 
  der jeweiligen Mondphase sowie den Mondauf- und Untergangszeiten.

- Einstellungen für den eigenen Standort und ein paar Schriftgrößen, sowie dem Exportieren und Importieren der Einstellungen.

- Im Log-Tab gibt es die Möglichkeit die Darstellungen im SVG-Format in die Zwischenablage zu kopieren.

- Eine Tabelle unterhalb der Sonnensystemdarstellung mit aktuellen Werten für die Sonne, der Erde und den Mond. Felder mit
  zeitlich veränderlichen Werten werden jede Minute aktualisiert.


### Heliozentrische Ansicht

In der heliozentrischen Darstellung befindet sich die Sonne im Mittelpunkt. Die Abstände der inneren Planeten sind 
maßstabsgerecht, die der äußeren haben einen festen Abstand. Der Orbit des Mondes ist deutlich vergrößert dargestellt, 
weil er sonst kaum sichtbar wäre. 

Auf der Linie des Erdorbits befinden sich die Positionen des Frühlingspunktes, der Tag- und Nachgleichen, der Sonnenwenden
und des Apogäums/Perigäums. Außerdem wird jeder erste Tag des Monats als blauer Punkt und der erste Januar in Rot  dargestellt.
Kurze, rote Linien am Tierkreis markieren die jeweilige Plantenpositon im Tierkreiszeichen.

Befindet sich der Planet aus Sicht des eigenen Standorts unterhalb des Horizonts, wird ein kleiner Punkt dem Planetennamen
vorangestellt.


### Geozentrische Ansicht

In der geozentrischen Darstellung befindet sich die Erde im Mittelpunkt. 

  <img src="./Ansicht-Geozentrisch.png" width="450">

<br>Die Entfernungen der Himmelskörper Sonne, Merkur, Venus und Mars zur Erde sind maßstabsgerecht, die der äußeren Planeten 
werden in einem festen Abstand gezeichnet.
Auf der Linie des "Sonnenorbits" befinden sich die Positionen des Frühlingspunktes, der Tag- und Nachgleichen und der Sonnenwenden.
Außerdem wird jeder erste Tag des Monats als blauer Punkt und der erste Januar in Rot  dargestellt.
Kurze, rote Linien am Tierkreis markieren die jeweilige Plantenpositon im Tierkreiszeichen.

Befindet sich der Planet aus Sicht des eigenen Standorts unterhalb des Horizonts, wird ein kleiner Punkt dem Planetennamen
vorangestellt.

Am linken Rad befindet sich eine kleine Tabelle mit den Himmelskörperpositionen in ihrem jeweiligen Tierkreiszeichen.


### Topozentrische Ansicht
Die topozentrische Ansicht zeigt die Planetenpositionen bezogen auf den eigenen Standort: 

  <img src="./Ansicht-Topozentrisch.png" width="450">

<br>Dargestellt wird die Horzontline mit den entsprechenden Himmelsrichtungen. Planeten oberhalb der Horizontline wären, nach dem
Sonnenuntergang, potentiell sichtbar. Planeten unterhalb der Horizontline sind vom eigenen Standort aus nicht sichtbar.

Blickt man zur Mittagszeit, wenn die Sonne am höchsten steht (Die Zeit wird in den Textfeldern am unteren Bildrand angezeigt) in
Richtung Sonne, dann erhält man die Südrichtung. Osten liegt dann links und Westen rechts vom Standpunkt beim Blick Richtung Süden.
In der Darstellung wird für jeden Himmelskörper die Richtung (Azimut) in Grad, die Himmelsrichtung sowie die Altitude (Höhenwinkel:
0 Grad = auf dem Horizont, 90 Grad = senkrecht über dem Beobachter) in Grad angezeigt.

Beim Klick auf einen Planetennamen werden dessen genaue Werte für Azimut und Altitude im Infofeld oben rechts im Bild angezeigt.


### Tagesliste

Die Tagesliste zeigt die Kalenderwoche, die Sonnenauf- und Untergangszeiten, die Sonnenstundendauer, die Mondauf- und Untergangszeiten 
sowie die jeweilige Mondphase der vergangenen Woche und den folgenden drei Wochen an. Der aktuelle Tag ist magentafarben umrahmt.
Die jeweiligen Sonntage sind, zur besseren Übersichtlichkeit, mit einem dunkleren Grau hinterlegt.

  <img src="./Ansicht-Tagesliste.png" width="450">


### Ordnerstruktur

Für die SolarSystemWeb-Applikation werden folgende Dateien benötigt:

- *SolarSystemWeb.html*, enthält die HTML-Daten
- *SolarSystemWeb.css*, enthält die CSS-Anweisungen
- Ordner *scripts*, enthält die JavaScript-Dateien

Zusätzlich gibt es noch:
- *SolarSystemWeb-v3.1.1.html*, ist die zusammengefasste Datei mit css und allen JavaScript-Dateien (und der aktuellen Version im Namen)
- *index.html*, hat den gleichen Inhalt wie die Datei *SolarSystemWeb-v3.1.1.html* und wird von GitHub zum Aufruf über eine URL verwendet


### Sonstiges

Mit dem Programm **HtmlDocumentMergeScripts.exe** lassen sich die Dateien *SolarSystemWeb.html*, *SolarSystemWeb.css* und alle 
referenzierten *javascript-Dateien* in eine einzige html-Datei zusammenfassen. Diese Einzeldatei lässt sich dann z.B. auf das Handy
und/oder Tablet kopieren und über den dortigen Dateiexplorer im (Chrome)Browser anzeigen (mir ist es nicht gelungen, die 
*SolarSystemWeb.html* Datei mit ihren einzelenen *javascript-Dateien* im Handy/Tablet aufzurufen).

Das zugehörige c#-Projekt liegt als zip-Datei im etc-Ordner.
