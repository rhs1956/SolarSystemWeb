"use strict";


let cfgParameter = {

  "Generic": {

    "TraceLogBufferLength": 500,
    "DebugTextBoxLength":   35,

    // Coordinates for the current location
    "ObserverLettering":  "Stuttgart",
    "ObserverLatitude":   48.7758459,
    "ObserverLongitude": 9.1829321,

    // Global background color for the HTML page
    "ColorGlobalBackground":   "#c8c8c8",

    // Color values ​​for the navigation buttons
    "ColorNavButtonForegroundIdle":   "black",
    "ColorNavButtonForegroundActive": "white",
    "ColorNavButtonBackgroundIdle":   "lightgray",
    "ColorNavButtonBackgroundActive": "gray",

    // Color values for the dialogs
    "ColorBackgroundYesNo":      "teal",
    "ColorBackgroundMsgDefault": "teal",
    "ColorBackgroundMsgWarning": "navajowhite",
    "ColorBackgroundMsgError":   "indianred",

    // List of days
    "NbrOfDaysBeforeToday": 8,
    "NbrOfDaysAfterToday": 21,

    "SettingsFilename": "SolarSystemWebSettings.json"
  },

  "Helio": {

    // Fixed scale; all values are in millions of km
    "Scale": 1000000,

    // Uniform page margin in millions of km
    "DrawingMarginX":             20,
    "DrawingMarginY":             20,

    // Determines whether polar lines to the planets are displayed
    "ShowPolarAngleLines":        true,

    // Determines whether specific days—such as the summer solstice—are displayed
    "ShowSpecialDays":            true,

    // Determines, among other things, whether the zodiac is displayed
    "ShowZodiac":                 true,
    "IsZodiacTropical":           true,
    "ShowZodiacScaleOfDegree":    false,
    "ShowOneDegreeTickMarksToo":  false,
    "Ayanamsha":                  22.85,  // angle offset for the siderial zodiac

    // Length of the line indicating the direction of view
    "ViewDirectionLineLength":       35,  // in million km

    // System values
    "SysJupiterOrbitOffset":         40.0,
    "SysZodiacBandWidth":            25.0,   // Width of the zodiac in million km
    "SysZodiacSymbolMargin":         27.0,   // Distance of the zodiac sign symbol from the zodiac line (as a percentage of the zodiac width)
    "SysZodiacSymbolHeigt":          25.0,   // Height of the zodiac sign symbols in all SVG files
    "SysPlanetOrbitSegmentAngle":    11.0,   // Angle (in degrees) used to represent the short arc indicating a planet's orbit
    "SysLineWidthZodiac":             1.5,
    "SysLineWidthOrbit":              1.0,
    "SysLineWidthPolarAngle":         1.0,
    "SysLineWidthAuxiliary":          1.0,
    "SysLineWidthPlanetPosLine":      1.5,
    "SysPlanetFontSize":           "12px",
    "SysSpecialDaysFontSize":      "11px",
    "SysSpecialDaysCircleDiameter":   5.0,  // Diameter of the circles used for the first of the month, etc.
    "SysConsideringZCoordinate":    false,  // If true, the Z-coordinate is taken into account for planet positions (excluding Earth and the Moon)
    "SysAdditionalDistForZodiac":    35.0,

    "MoonOrbitScaleFactorXY":             70,  // Moon X/Y-coordinates are scaled by a factor of `m_moonScaleFactorXY` relative to Earth's coordinates; otherwise, the distance between Earth and the Moon would not be discernible
    "MoonOrbitScaleFactorZ":              1,   // Moon Z-coordinates are scaled by a factor of up to `m_moonScaleFactorZ`

    // Color values
    "ColorDrawingBackground":   "#c8c8c8",
    "ColorPolarAngleLine":      "#bbbbbb",
    "ColorPlanetOrbit":         "darkGray",
    "ColorCelestialBodyStroke": "gray",
    "ColorAuxilliaryLines":     "lavender",
    "ColorZodiac":              "yellow",
    "ColorZodiacPlanetPosLine": "red",
    "ColorMaxOrbit":            "purple",    // For representing the calculated maximum orbit
    "ColorViewDirectionLine":   "red",
    "ColorPlanetLettering":     "blue",
    "ColorSpecialDayLine":      "red",
    "ColorSpecialDayFPLine":    "limegreen",
    "ColorSpecialDayLettering": "purple",
    "ColorFirstDayOfYear":      "red",
    "ColorFirstDayOfMonth":     "dodgerblue",
    "ColorPerihelAndAphel":     "green",
    "ColorDateLabelManual":     "mediumvioletred",
    "ColorDateLabelDefault":    "blue",
    "ColorSvgEarthSea":         "royalblue",
    "ColorSvgEarthLand":        "limegreen",

    "ColorMoonIlluminated":     "yellow",
    "ColorMoonShadow":          "#686868",
    "ColorMoonBorder":          "dimgray",
    "ColorMoonOrbit":           "lavender",

    "LastPlanetShownHelio":     "Pluto"
  },

  "Topo": {

    "MinX":    0, // The total space required is determined based on the coordinate values
    "MaxX": 1000,
    "MinY": -230,
    "MaxY":  230,

    "FlagDebug1":            false,   // Displays additional information within the `onTopoBody_Click()` function
    "FlagDebug2":            false,   // Debug info from the `CalculateSpaceForBodyLettering()` function
    "FlagTestTextPlacement": false,   // For testing planet text placement using predefined coordinates for 3 planets

    "OffsetYvScale":            35,   //Y-coordinates for the start of the vertical scale
    "OffsetXLettering":         10,   // Starting point for horizontal labeling
    "OffsetYLettering":          5,   // Approximately half the height of the font
    "OffsetXHorTickLines":      36,   // Starting point for horizontal scale marks
    "OffsetXHorLines":          60,   // Starting point for horizontal auxiliary lines and the horizon line
    "OffsetXTextHorizont":       8,   // Distance from the last tick mark on the horizon to the text "Horizon"

    "DrawingMarginLeft":        10,
    "DrawingMarginRight":       10,
    "DrawingMarginTop":          5,
    "DrawingMarginBottom":      10,

    "MarginRightHorizonLine":   30,  // Empty space on the right margin for the text "Horizon" and the Moon symbol
    "SpaceHorizontalLettering": 15,  // Space required for the labels on the horizontal scale

    "TickMarkHLongLength":     8.0,
    "TickMarkVShortLength":    3.0,
    "TickMarkVLongLength":     6.0,

    "ColorDrawingBackground":   "#c8c8c8",
    "ColorHorizonLine":         "blue",
    "ColorScaleLettering":      "black",
    "ColorAuxilliaryLines":     "gray",
    "ColorFillCelestialBody":   "white",
    "ColorStrokeCelestialBody": "black",
    "ColorBodyLettering":       "blue",
    "ColorMoonLettering":       "black",
    "ColorStraightDownLine":    "forestgreen",

    // Colors for celestial bodies (represented as filled circles)
    "ColorBodySun":             "yellow",
    "ColorBodyMoon":            "gray",
    "ColorBodyMercury":         "lightgray",
    "ColorBodyVenus":           "peachpuff",
    "ColorBodyMars":            "#D69563",
    "ColorBodyJupiter":         "tan",
    "ColorBodySaturn":          "tan",
    "ColorBodyUranus":          "lightskyblue",
    "ColorBodyNeptune":         "dodgerblue",
    "ColorBodyPluto":           "white",

    "SysBodyCircleDiameter":       10.0,
    "SysSunCircleDiameter":        14.0,
    "SysLineWidthVScale":           1.0,
    "SysLineWidthHScale":           1.0,
    "SysLineWidthHorizon":          1.5,
    "SysLineWidthAuxilliaryLines":  1.0,
    "SysLineWidthStraightDownLine": 1.5,
    "SysLineWidthCelestialBody":    1.0,
    "SysFontSizeTitle":          "16px",
    "SysFontSizeScaleLettering": "13px",
    "SysFontSizeBodyLettering":  "14px",
    "SysFontSizeHorizont":       "15px",
    "SysFontSizeMoonLettering":  "11px",
    "SysDegreeOnHorizon":           3.0          // Distance range (+/- degrees) from the horizon

    // "SysDegreeNearNeighbourX": 5.0,     // Distance range (+/- degrees) to the nearest neighbor in the X-direction
    // "SysDegreeNearNeighbourY": 5.0      // Distance range (+/- degrees) to the nearest neighbor in the Y-direction

  },


  "Geo": {
    // Einheitlicher Seitenrand in Millionen km
    "DrawingMarginX":                   25,
    "DrawingMarginY":                   25,

    "SysNonScaleEquiDistanceOuter":   18.0,
    "SysAdditionalDistForJupiter":    40.0,  // additional gap between Mars and Jupiter
    "SysAdditionalDistForZodiac":     35.0,
    "SysPlanetOrbitSegmentAngle":     11.0,  // angle (in degrees) for representing the short arc that indicates the planet's orbit
    "SysZodiacBandWidth":             20.0,  // width of the zodiac in millions of km

    "LastPlanetShownGeo":             "Pluto"
},


  "ToScale": {
    "ColorDrawingBackground":   "aliceblue"
  }

};  // end of cfgParameter



// angles in degrees, distances in millions of km
let helioUserSettings = {
  "idHelioRotX":            { "LastSaved": 65,  "Default": 65,  "Min": 0,    "Max": 90,  "Step": 0.5, "StepSlider": 0.5, "LargeStep": 5,   "TopView": 0,  "SideView": -90 },
  "idHelioRotY":            { "LastSaved": 10,  "Default": 10,  "Min": -90,  "Max": 90,  "Step": 0.5, "StepSlider": 0.5, "LargeStep": 5,   "TopView": 0,  "SideView": 0 },
  "idHelioRotZ":            { "LastSaved": -15, "Default": -15, "Min": -180, "Max": 180, "Step": 0.5, "StepSlider": 0.5, "LargeStep": 5,   "TopView": 0,  "SideView": 0 },
  "idHelioOffsetX":         { "LastSaved": 0,   "Default": 0,   "Min": -100, "Max": 100, "Step": 1,   "StepSlider": 1,    "LargeStep": 10, "TopView": 0,  "SideView": 20 },
  "idHelioOffsetY":         { "LastSaved": 0,   "Default": 0,   "Min": -100, "Max": 100, "Step": 1,   "StepSlider": 1,    "LargeStep": 10, "TopView": 0,  "SideView": 20 },
  "idHelioMarginLR":        { "LastSaved": 0,   "Default": 10,  "Min": 0,    "Max": 50,  "Step": 1,   "StepSlider": 1,    "LargeStep": 5,  "TopView": 0,  "SideView": 20 },
  "idHelioMarginTB":        { "LastSaved": 0,   "Default": 10,  "Min": 0,    "Max": 50,  "Step": 1,   "StepSlider": 1,    "LargeStep": 5,  "TopView": 0,  "SideView": 20 },
  "idMoonOrbitFactor":      { "LastSaved": 80,  "Default": 80,  "Min": 50,   "Max": 150, "Step": 1,   "StepSlider": 1,    "LargeStep": 5,  "TopView": 80, "SideView": 80 },
  "idObserverLineLen":      { "LastSaved": 35,  "Default": 35,  "Min": 5,    "Max": 150, "Step": 1,   "StepSlider": 1,    "LargeStep": 5,  "TopView": 35, "SideView": 35 },
  "idViewportHeight":       { "LastSaved": 75,  "Default": 75,  "Min": 60,   "Max": 100, "Step": 0.5, "StepSlider": 0.2,  "LargeStep": 5,  "TopView": 0,  "SideView": 0 },
  "idOuterPlanetSpacing":   { "LastSaved": 15,  "Default": 15,  "Min": 7,    "Max": 35,  "Step": 1,   "StepSlider": 1,    "LargeStep": 2,  "TopView": 15, "SideView": 15 },
  "idOuterPlanetDistHelio": { "LastSaved": 30,  "Default": 30,  "Min": 10,   "Max": 100, "Step": 1,   "StepSlider": 1,    "LargeStep": 5,  "TopView": 30, "SideView": 30 },
  "idOuterPlanetDistGeo":   { "LastSaved": 40,  "Default": 40,  "Min": 10,   "Max": 100, "Step": 1,   "StepSlider": 1,    "LargeStep": 5,  "TopView": 30, "SideView": 30 }
};


let celestialBodyData = {
  "Sun":      { "IdBody": "IdSun",     "IdPolar": "IdPolarSun",     "Width": 38, "WidthGeo": 25, "Lettering": "",        "LetteringOffsetY": 0.0, "Diameter": 1392000 },
  "Mercury":  { "IdBody": "IdMercury", "IdPolar": "IdPolarMercury", "Width": 9,  "WidthGeo": 9,  "Lettering": "Merkur",  "LetteringOffsetY": 4.0, "Diameter": 4879 },
  "Venus":    { "IdBody": "IdVenus",   "IdPolar": "IdPolarVenus",   "Width": 16, "WidthGeo": 16, "Lettering": "Venus",   "LetteringOffsetY": 4.0, "Diameter": 12103 },
  "Earth":    { "IdBody": "IdEarth",   "IdPolar": "IdPolarEarth",   "Width": 17, "WidthGeo": 18, "Lettering": "",        "LetteringOffsetY": 0.0, "Diameter": 12735 },
  "Mars":     { "IdBody": "IdMars",    "IdPolar": "IdPolarMars",    "Width": 13, "WidthGeo": 13, "Lettering": "Mars",    "LetteringOffsetY": 4.0, "Diameter": 6772 },
  "Jupiter":  { "IdBody": "IdJupiter", "IdPolar": "IdPolarJupiter", "Width": 28, "WidthGeo": 23, "Lettering": "Jupiter", "LetteringOffsetY": 4.0, "Diameter": 138346 },
  "Saturn":   { "IdBody": "IdSaturn",  "IdPolar": "IdPolarSaturn",  "Width": 22, "WidthGeo": 18, "Lettering": "Saturn",  "LetteringOffsetY": 4.0, "Diameter": 114632 },
  "Uranus":   { "IdBody": "IdUranus",  "IdPolar": "IdPolarUranus",  "Width": 17, "WidthGeo": 17, "Lettering": "Uranus",  "LetteringOffsetY": 4.0, "Diameter": 50532 },
  "Neptune":  { "IdBody": "IdNeptune", "IdPolar": "IdPolaNeptune",  "Width": 18, "WidthGeo": 18, "Lettering": "Neptun",  "LetteringOffsetY": 4.0, "Diameter": 49105 },
  "Pluto":    { "IdBody": "IdPluto",   "IdPolar": "IdPolarPluto",   "Width": 9,  "WidthGeo": 9,  "Lettering": "Pluto",   "LetteringOffsetY": 4.0, "Diameter": 2375 },
  "Moon":     { "IdBody": "IdMoon",    "IdPolar": "IdPolarMoon",    "Width": 8,  "WidthGeo": 8,  "Lettering": "",        "LetteringOffsetY": 2.0, "Diameter": 3476 }
};
