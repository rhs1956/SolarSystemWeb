# SolarSystemWeb

<img src="./Ansicht-Heliozentrisch.png" width="640"/>

### Overview

***SolarSystemWeb*** is an application for displaying our solar system in a browser. 

> All astronomical calculations — such as planetary positions, sunrise and sunset times, moon phases, etc. — are performed 
using the ***Astronomy Engine for javascript*** library by [***Don Cross***](http://cosinekitty.com). It is available on 
[GitHub](https://github.com/cosinekitty/astronomy) under the MIT License. The library is excellent, supports a wide range 
of programming languages, and is very well documented.

The focus is on providing a clear, intuitive visual representation and ensuring ease of use on mobile phones and tablets. 
The distances of the inner planets are shown to scale, while the outer planets are placed at fixed, non-scaled intervals 
so that all the planets can be displayed together.

The application is written entirely in *HTML5* and *JavaScript*, and the drawings are created in SVG format.
As for browsers, I have used Firefox, Opera, and Chrome (on Windows desktop, Windows 10), as well as Chrome (on a Samsung phone GALAXY A26
and a Xiaomi tablet REDMI Pad 2, both running Android).

### Version
3.1.1 from 25.12.2026


### Program invocation
[Start from here](https://rhs1956.github.io/SolarSystemWeb/)
or download the repository an open the file *SolarSystemWeb.html* in your browser. 


### Notes on external resources
- ***Astronomy Engine for javascript*** library by [***Don Cross***](http://cosinekitty.com)

- The source material for the SVG drawings I created of the planets Earth, Jupiter, and Saturn comes from NASA satellite imagery 
  (from the Cassini-Huygens spacecraft and NASA World Wind).

- Sidereal Zodiac, Current value for the angle of rotation relative to the vernal equinox (AyanamshaJ2000), https://www.astrologie-zentrum.net/index.php/de/?view=article&id=5:umrechnung&catid=8

- The zodiac symbols are from the **Google font** *NotoSansSymbols-Medium* and are stored in SVG format.

### Functions

- Representation of our solar system from heliocentric, geocentric, and topocentric perspectives, with planetary positions 
  updated every minute.

- Rotation of the heliocentric and geocentric representation about the X, Y, and Z axes.

- Info-Tab with
  - a small user manual in German and Englisch
  
  - Copyright Informations

  - a drawing showing the planets scaled for both size and distance from the Sun

  - the next three solar eclipses, if any
  
  - the position of the sun at the solstices and equinoxes.

  - tabular presentation of current planetary coordinates for heliocentric, geocentric, and topocentric views

  - tabular presentation of the key metrics for each planet

- Daily schedule for the past week and the following three weeks, including sunrise and sunset times,
  the current moon phase, and moonrise and moonset times

- Settings for your own location and various font sizes, as well as the ability to export and import settings

- In the Log tab, there is an option to copy the visualizations in SVG format to the clipboard

- A table below the representation of the solar system, containing current values ​​for the Sun, the Earth, and the Moon. 
  Fields with values that change over time are updated every minute.


### Heliocentric View

In the heliocentric representation, the Sun is at the center. The distances of the inner planets are shown to scale, 
while those of the outer planets are set at a fixed distance. The Moon’s orbit is depicted as significantly enlarged, 
as it would otherwise be barely visible.. 

Along the line of the Earth's orbit, the positions of the vernal equinox, the equinoxes, the solstices, and the 
apogee/perigee are indicated. In addition, the first day of each month is marked with a blue dot, while the first of 
January is shown in red.
Short, red lines along the zodiac mark the respective position of each planet within the signs of the zodiac.

If the planet is below the horizon from the perspective of one's own location, a small dot is placed before the 
planet's name.

### Geocentric View

In the geocentric representation, the Earth is placed at the center. 

  <img src="./Ansicht-Geozentrisch.png" width="450">

<br>The distances of the celestial bodies — the Sun, Mercury, Venus, and Mars — from the Earth are shown to scale, while 
the outer planets are depicted at a fixed distance.
The positions of the vernal equinox, the equinoxes, and the solstices are marked along the line of the "solar orbit."
Additionally, the first day of each month is indicated by a blue dot, with the first of January shown in red.
Short, red lines along the zodiac mark the position of each planet within its respective zodiac sign.

If the planet is below the horizon from the perspective of one's own location, a small dot is placed before the 
planet's name.

On the left-hand wheel, there is a small table showing the positions of the celestial bodies within their respective 
zodiac signs.


### Topocentric View
The topocentric view shows the positions of the planets relative to one's own location: 

  <img src="./Ansicht-Topozentrisch.png" width="450"/>

<br>The horizon line is shown, marked with the corresponding cardinal directions. Planets above the horizon line would be 
potentially visible after sunset. Planets below the horizon line are not visible from one's own location.

If you look at midday, when the sun is at its highest point (the time is displayed in the text fields at the bottom of 
the image) towards the sun, then you get the south direction. East is then to the left and west is to the right of the 
vantage point when looking south.
In the representation, the direction (azimuth) in degrees, the cardinal direction and the altitude (elevation angle:
0 degrees = on the horizon, 90 degrees = vertically above the observer) displayed in degrees.

Clicking on a planet's name displays its precise azimuth and altitude values in the info box at the top right of the image.


### Daily List

The daily list displays the calendar week, sunrise and sunset times, the duration of daylight, moonrise and moonset times,
as well as the respective moon phase for the past week and the following three weeks. The current day is framed in magenta.
The respective Sundays are highlighted in a darker gray for better clarity.

  <img src="./Ansicht-Tagesliste.png" width="450">


### Folder structure

The following files are required for the SolarSystemWeb application:

- *SolarSystemWeb.html*, contains the HTML data
- *SolarSystemWeb.css*, contains the CSS instructions
- Ordner *scripts*, contains the JavaScript files

Zusätzlich gibt es noch:
- *SolarSystemWeb-v3.1.1.html*, is the bundled file containing CSS and all JavaScript files (with the current version included in the name)
- *index.html*, has the same content as the file *SolarSystemWeb-v3.1.1.html* and is used by GitHub to make it accessible via a URL


### Other

The program **HtmlDocumentMergeScripts.exe** allows you to combine the files *SolarSystemWeb.html*, *SolarSystemWeb.css*, and 
all referenced *JavaScript files* into a single HTML file. This consolidated file can then be copied to a mobile phone and/or 
tablet and opened in a (Chrome) browser via the device's file explorer (I was unable to successfully open the *SolarSystemWeb.html*
file along with its individual JavaScript files on a mobile phone or tablet).

The corresponding C# project can be found as a ZIP file in the "etc" folder.
