"use strict";

// Classes and Objects


// --- class CelestialBodyListItem --------------------------------------------

class CelestialBodyListItem
{
  #itemBody = "";
  #itemBodyName = "";
  #itemXinAU = 0.0;
  #itemYinAU = 0.0;
  #itemZinAU = 0.0;
  #temVectorLengthAU = 0.0;        // actual distance via x/y/z
  #itemNonScaleDistance = 0.0;
  #itemNonScaleX = 0.0;
  #itemNonScaleY = 0.0;
  #itemPolarAngleDeg = 0.0;
  #itemAstroTime = null;
  #itemBodyIsOuterPlanet = false;
  #itemRightAscension = 0.0;
  #temDeclinationDeg = 0.0;
  #itemOrbitSegmentAngleDeg = 0.0;

  get ItemBody() { return this.#itemBody; }
  get ItemBodyName() { return this.#itemBodyName; }
  set ItemBodyName(value) { this.#itemBodyName = value; }

  get ItemXinAU() { return this.#itemXinAU; }
  set ItemXinAU(value) { this.#itemXinAU = value; }
  get ItemXinKM() { return this.#itemXinAU * Astronomy.KM_PER_AU; }

  get ItemYinAU() { return this.#itemYinAU; }
  set ItemYinAU(value) { this.#itemYinAU = value; }
  get ItemYinKM() { return this.#itemYinAU * Astronomy.KM_PER_AU; }

  get ItemZinAU() { return this.#itemZinAU; }
  set ItemZinAU(value) { this.#itemZinAU = value; }
  get ItemZinKM() { return this.#itemZinAU * Astronomy.KM_PER_AU; }

  get ItemVectorLengthAU() { return this.#temVectorLengthAU; }
  set ItemVectorLengthAU(value) { this.#temVectorLengthAU = value; }
  get ItemVectorLengthKM() { return this.#temVectorLengthAU * Astronomy.KM_PER_AU; }

  get ItemPlanetDistanceKM() { return (Astronomy.KM_PER_AU * Math.sqrt(Math.pow(this.#itemXinAU, 2) + Math.pow(this.#itemYinAU, 2))); }  // Distance WITHOUT taking the z-coordinate into account
  get ItemAstroTime() { return this.#itemAstroTime; }
  set ItemAstroTime(value) { this.#itemAstroTime = value; }

  get ItemNonScaleDistance() { return this.#itemNonScaleDistance; }
  set ItemNonScaleDistance(value) { this.#itemNonScaleDistance = value; }

  get ItemNonScaleX() { return this.#itemNonScaleX; }
  set ItemNonScaleX(value) { this.#itemNonScaleX = value; }

  get ItemNonScaleY() { return this.#itemNonScaleY; }
  set ItemNonScaleY(value) { this.#itemNonScaleY = value; }

  get ItemPolarAngleDeg() { return this.#itemPolarAngleDeg; }
  set ItemPolarAngleDeg(value) { this.#itemPolarAngleDeg = value; }

  get ItemPolarAngleArc() { return this.#itemPolarAngleDeg * Math.PI / 180.0; }

  get ItemBodyIsOuterPlanet() { return this.#itemBodyIsOuterPlanet; }
  set ItemBodyIsOuterPlanet(value) { this.#itemBodyIsOuterPlanet = value; }

  get ItemRightAscension() { return this.#itemRightAscension; }
  set ItemRightAscension(value) { this.#itemRightAscension = value; }

  get ItemDeclinationDeg() { return this.#temDeclinationDeg; }
  set ItemDeclinationDeg(value) { this.#temDeclinationDeg = value; }

  get ItemOrbitSegmentAngleDeg() { return this.#itemOrbitSegmentAngleDeg; }
  set ItemOrbitSegmentAngleDeg(value) { this.#itemOrbitSegmentAngleDeg = value; }


  constructor(p_body)
  {
    this.#itemBody = p_body;
  }

} // end of CelestialBodyListItem



// --- class SpecialDayListItem -----------------------------------------------

class SpecialDayListItem
{
  static SpecialDayType =
    {
      SOLSTICE_JUNE:                "SolsticeJune",
      SOLSTICE_DECEMBER:            "SolsticeDecember",
      EQUINOX_MARCH:                "EquinoxMarch",
      EQUINOX_SEPTEMBER:            "EquinoxSeptember",
      EARTH_POS_FIRST_DAY_OF_YEAR:  "EarthPosFirstDayOfYear",
      EARTH_POS_FIRST_DAY_OF_MONTH: "EarthPosFirstDayOfMonth",
      EARTH_POS_PERIHEL:            "EarthPosNearest",   // Point closest to the Sun (perihelion)
      EARTH_POS_APHEL:              "EarthPosFarest",    // Point farthest from the Sun (aphelion)
    };

  ItemType          = undefined;
  ItemIsSeasonDay   = false;
  ItemPolarDegEarth = 0.0; // for heliocentric System
  ItemPolarDegSun   = 0.0; // for geocentric System
  ItemTooltip       = "";
  ItemLettering     = "";
  ItemOffsetX       = 0.0;
  ItemOffsetY       = 0.0;

  constructor()
  {
  }

} // end of SpecialDayListItem



// --- class AstronomyData ----------------------------------------------------

class AstronomyData
{
  // static SunPhases =
  // {
  //     Solar_Noon              : 1,    // The sun-time for the solar noon (sun is in the highest position)
  //     Nadir                   : 2,    // The sun-time for nadir (darkest moment of the night, sun is in the lowest position)
  //     Sunrise_Start           : 3,    // The sun-time for sunrise starts (top edge of the sun appears on the horizon)
  //     Sunrise_End             : 4,    // The sun-time for sunrise ends (bottom edge of the sun touches the horizon)
  //     Sunset_Start            : 5,    // The sun-time for sunset starts (bottom edge of the sun touches the horizon)
  //     Sunset_End              : 6,    // The sun-time for sunset ends (sun disappears below the horizon, evening civil twilight starts)
  //     Blue_Hour_Dawn_Start    : 7,    // The sun-time for blue Hour start (time for special photography photos starts)
  //     Blue_Hour_Dawn_End      : 8,    // The sun-time for blue Hour end (time for special photography photos starts)
  //     Blue_Hour_Dusk_Start    : 9,    // The sun-time for blue Hour start (time for special photography photos starts)
  //     Blue_Hour_Dusk_End      : 10,   // The sun-time for blue Hour end (time for special photography photos starts)
  //     Civil_Dawn              : 11,   // The sun-time for dawn (morning nautical twilight ends, morning civil twilight starts)
  //     Civil_Dusk              : 12,   // The sun-time for dusk (evening nautical twilight starts)
  //     Nautical_Dawn           : 13,   // The sun-time for nautical dawn (morning nautical twilight starts)
  //     Nautical_Dusk           : 14,   // The sun-time for nautical dusk end (evening astronomical twilight starts)
  //     Amateur_Dawn            : 15,   // The sun-time for amateur astronomical dawn (sun at 12° before sunrise)
  //     Amateur_Dusk            : 16,   // The sun-time for amateur astronomical dusk (sun at 12° after sunrise)
  //     Astronomical_Dawn       : 17,   // The sun-time for night ends (morning astronomical twilight starts)
  //     Astronomical_Dusk       : 18,   // The sun-time for night starts (dark enough for astronomical observations)
  //     Golden_Hour_Dawn_Start  : 19,   // The sun-time for morning golden hour (soft light, best time for photography)
  //     Golden_Hour_Dawn_End    : 20,   // The sun-time for morning golden hour (soft light, best time for photography)
  //     Golden_Hour_Dusk_Start  : 21,   // The sun-time for evening golden hour starts
  //     Golden_Hour_Dusk_End    : 22    // The sun-time for evening golden hour ends
  //   };

  static Direction =
    {
      Rise: 1,
      Set: -1
    };

  static SPA_GoldenHourDawnEnd_GoldenHourDuskStart = 6.0;
  static SPA_SunriseEnd_SunsetStart                = -0.3;
  static SPA_SunriseStart_SunsetEnd                = -0.833;
  static SPA_GoldenHourDawnStart_GoldenHourDuskEnd = -1.0;
  static SPA_BlueHourDawnEnd_BlueHourDuskStart     = -4.0;
  static SPA_CivilDawn_CivilDusk                   = -6.0;
  static SPA_BlueHourDawnStart_BlueHourDuskEnd     = -8.0;
  static SPA_NauticalDawn_NauticalDusk             = -12.0;
  static SPA_AmateurDawn_AmateurDusk               = -15.0;
  static SPA_AstronomicalDawn_AstronomicalDusk     = -18.0;

  m_moonPhaseList     = new Map();

  constructor()
  {
  }


  getSunRiseAndSetInfo(p_date)
  {
    let l_thisMorning = undefined;
    let l_observer = undefined;
    let l_dateSunRise = undefined;
    let l_dateSunRiseDawn = undefined;
    let l_dateSunNoon = undefined;
    let l_dateSunSet = undefined;
    let l_dateSunSetDusk = undefined;
    let l_equatorSunRise = undefined;
    let l_equatorSunSet = undefined;
    let l_horizonSunRise = undefined;
    let l_horizonSunSet = undefined;
    let l_hourAngleNoon = undefined;
    let l_textFieldSunRise = "";
    let l_textFieldSunNoon = "";
    let l_textFieldSunSet = "";
    let l_diffInSeconds = 0;
    let l_diffInHours = 0;
    let l_hours = 0;
    let l_minutes = 0;

    try
    {
      l_observer = this.getObserver("GetSunRiseAndSetInfo");

      if (isNullOrUndefined(l_observer))
      {
        return;
      }

      // The start time is 00:00 (midnight) of the given day
      l_thisMorning = new Date(p_date.getFullYear(), p_date.getMonth(), p_date.getDate());

      // Determine sunrise and morning twilight
      l_dateSunRiseDawn = Astronomy.SearchAltitude('Sun', l_observer, AstronomyData.Direction.Rise, l_thisMorning, 1.0, AstronomyData.SPA_CivilDawn_CivilDusk);
      l_dateSunRise     = Astronomy.SearchRiseSet('Sun', l_observer, AstronomyData.Direction.Rise, l_thisMorning, 1.0);

      if (l_dateSunRise === null)
      {
        // myDebugPrint("GetSunRiseAndSetInfo", ", no sunrise found");
      }
      else
      {
        l_dateSunRiseDawn = l_dateSunRiseDawn.date;
        l_dateSunRise = l_dateSunRise.date;

        // Determine azimuth and altitude
        l_equatorSunRise = Astronomy.Equator('Sun', l_dateSunRise, l_observer, true, true);
        l_horizonSunRise = Astronomy.Horizon(l_dateSunRise, l_observer, l_equatorSunRise.ra, l_equatorSunRise.dec, "normal");

        // myDebugPrint("SunRise", "ts: " + l_dateSunRise.toLocaleTimeString('de-DE') + ", azimuth: " + l_horizonSunRise.azimuth + ",  " + AstronomyData.DegreesToCardinalDetailed(l_horizonSunRise.azimuth));
      }


      // Determine solar zenith
      l_hourAngleNoon = Astronomy.SearchHourAngle('Sun', l_observer, 0, (isNullOrUndefined(l_dateSunRise) ? l_thisMorning : l_dateSunRise), 1);
      l_dateSunNoon   = l_hourAngleNoon.time.date;
      // myDebugPrint("Sun-Zenit", "ts: " + l_dateSunNoon.toLocaleTimeString('de-DE') + ", Altitude: " + l_hourAngleNoon.hor.altitude + ",  " + AstronomyData.DegreesToCardinalDetailed(l_hourAngleNoon.hor.azimuth));


      // Determine sunset and evening twilight
      l_dateSunSet     = Astronomy.SearchRiseSet('Sun', l_observer, AstronomyData.Direction.Set, (isNullOrUndefined(l_dateSunNoon) ? l_thisMorning : l_dateSunNoon), 1.0);
      l_dateSunSetDusk = Astronomy.SearchAltitude('Sun', l_observer, AstronomyData.Direction.Set, (isNullOrUndefined(l_dateSunSet) ? l_thisMorning : l_dateSunSet), 1.0, AstronomyData.SPA_CivilDawn_CivilDusk);

      if (l_dateSunSet === null)
      {
        // myDebugPrint("GetSunRiseAndSetInfo", ", no sunset found");
      }
      else
      {
        l_dateSunSet = l_dateSunSet.date;
        l_dateSunSetDusk = l_dateSunSetDusk.date;

        // Determining azimuth and altitude
        l_equatorSunSet = Astronomy.Equator('Sun', l_dateSunSet, l_observer, true, true);
        l_horizonSunSet = Astronomy.Horizon(l_dateSunSet, l_observer, l_equatorSunSet.ra, l_equatorSunSet.dec, "normal");

        // myDebugPrint("SunSet", "ts: " + l_dateSunSet.toLocaleTimeString('de-DE') + ", azimuth: " + l_horizonSunSet.azimuth + ",  " + AstronomyData.DegreesToCardinalDetailed(l_horizonSunSet.azimuth));
      }


      // Determining hours of sunshine
      if ((isNullOrUndefined(l_dateSunRise) === false) && (isNullOrUndefined(l_dateSunSet) == false))
      {
        l_diffInSeconds = (l_dateSunSet.getTime() - l_dateSunRise.getTime()) / 1000;
        l_diffInHours   = l_diffInSeconds / 3600;

        l_hours   = Math.floor(l_diffInHours);
        l_minutes = Math.floor((l_diffInHours - l_hours) * 60);
        // Beispiel:  am 22.08.2026 sind die Stunden 13,9975, bei Math.round ergeben sich dann 60 Minuten und bei Math.floor 59 Minuten
        // Example: on August 22, 2026, the duration is 13.9975 hours; using Math.round results in 60 minutes, while Math.floor results in 59 minutes

        // myDebugPrint("Hours of sunshine: ", l_hours + ":" + l_minutes);
      }
      else if ((l_dateSunRise === null) && (l_dateSunSet === null) && (l_hourAngleNoon.hor.altitude > 0))
      {
        // 24 hours of daylight (above the Arctic/Antarctic Circle)
        l_hours = 24;
        l_minutes = 0;
      }

      // Creating the content for the three text fields for solar data
      l_textFieldSunRise = "↑";
      l_textFieldSunRise += (isNullOrUndefined(l_dateSunRise)) ? "-" : l_dateSunRise.toLocaleTimeString('de-DE').substring(0, 5);
      l_textFieldSunRise += " (";
      l_textFieldSunRise += (isNullOrUndefined(l_dateSunRiseDawn)) ? "-" :l_dateSunRiseDawn.toLocaleTimeString('de-DE').substring(0, 5);
      l_textFieldSunRise += ") Az: ";
      l_textFieldSunRise += (isNullOrUndefined(l_horizonSunRise)) ? "-" : l_horizonSunRise.azimuth.toFixed(0);
      l_textFieldSunRise += "° ";
      l_textFieldSunRise += (isNullOrUndefined(l_horizonSunRise)) ? "-" : AstronomyData.degreesToCardinalDetailed(l_horizonSunRise.azimuth);

      l_textFieldSunNoon = "Zenit ";
      l_textFieldSunNoon += (isNullOrUndefined(l_dateSunNoon)) ? "-" : l_dateSunNoon.toLocaleTimeString('de-DE').substring(0, 5);
      l_textFieldSunNoon += " Alt: ";
      l_textFieldSunNoon += (isNullOrUndefined(l_hourAngleNoon)) ? "-" :  l_hourAngleNoon.hor.altitude.toFixed(0);
      l_textFieldSunNoon += "°, ☼ ";
      l_textFieldSunNoon += l_hours;
      l_textFieldSunNoon += ":";
      l_textFieldSunNoon += l_minutes;
      l_textFieldSunNoon += "h";

      l_textFieldSunSet = "↓";
      l_textFieldSunSet += (isNullOrUndefined(l_dateSunSet)) ? "-" : l_dateSunSet.toLocaleTimeString('de-DE').substring(0, 5);
      l_textFieldSunSet += " (";
      l_textFieldSunSet += (isNullOrUndefined(l_dateSunSetDusk)) ? "-" : l_dateSunSetDusk.toLocaleTimeString('de-DE').substring(0, 5);
      l_textFieldSunSet += ") Az: ";
      l_textFieldSunSet += (isNullOrUndefined(l_horizonSunSet)) ? "-" : l_horizonSunSet.azimuth.toFixed(0);
      l_textFieldSunSet += "° ";
      l_textFieldSunSet += (isNullOrUndefined(l_horizonSunSet)) ? "-" : AstronomyData.degreesToCardinalDetailed(l_horizonSunSet.azimuth);
    }
    catch (exc)
    {
      myDebugPrint("GetSunRiseAndSetInfo", exc.message);
    }

    return {
      SunRiseDawnTs:    (isNullOrUndefined(l_dateSunRiseDawn) ? undefined : l_dateSunRiseDawn),
      SunRiseTs:        (isNullOrUndefined(l_dateSunRise) ?     undefined : l_dateSunRise),
      SunRiseAzimuth:   (isNullOrUndefined(l_horizonSunRise) ?  undefined : l_horizonSunRise.azimuth),
      SunRiseCompass:   (isNullOrUndefined(l_horizonSunRise) ?  undefined : AstronomyData.degreesToCardinalDetailed(l_horizonSunRise.azimuth)),
      SunNoonTs:        (isNullOrUndefined(l_dateSunNoon) ?     undefined : l_dateSunNoon),
      SunNoonAltitude:  (isNullOrUndefined(l_hourAngleNoon) ?   undefined : l_hourAngleNoon.hor.altitude),
      SunSetTs:         (isNullOrUndefined(l_dateSunSet) ?      undefined : l_dateSunSet),
      SunSetAzimuth:    (isNullOrUndefined(l_horizonSunSet) ?   undefined : l_horizonSunSet.azimuth),
      SunSetCompass:    (isNullOrUndefined(l_horizonSunSet) ?   undefined : AstronomyData.degreesToCardinalDetailed(l_horizonSunSet.azimuth)),
      SunSetDuskTs:     (isNullOrUndefined(l_dateSunSetDusk) ?  undefined : l_dateSunSetDusk),
      SunHours:         l_hours + ":" + l_minutes,
      TextFieldSunRise: l_textFieldSunRise,
      TextFieldSunNoon: l_textFieldSunNoon,
      TextFieldSunSet:  l_textFieldSunSet
    };

  } // end of GetSunRiseAndSetInfo


  getMoonRiseAndSetInfo(p_date)
  {
    let l_thisMorning = undefined;
    let l_observer = undefined;
    let l_dateMoonRise = undefined;
    let l_dateMoonSet = undefined;
    let l_equatorMoonRise = undefined;
    let l_equatorMoonSet = undefined;
    let l_horizonMoonRise = undefined;
    let l_horizonMoonSet = undefined;
    let l_textFieldMoonRiseAndSet = "";

    try
    {
      l_observer = this.getObserver("GetMoonRiseAndSetInfo");

      if (isNullOrUndefined(l_observer))
      {
        return;
      }

      // Startzeitpunkt ist 0 Uhr des übergebenen Tags
      l_thisMorning = new Date(p_date.getFullYear(), p_date.getMonth(), p_date.getDate());

      // Mondaufgang bestimmen
      l_dateMoonRise = Astronomy.SearchRiseSet('Moon', l_observer, AstronomyData.Direction.Rise, l_thisMorning, 1.0);

      if (isNullOrUndefined(l_dateMoonRise) == false)
      {
        // für den aktuellen Tag wurde eine Mondaufgangszeit ermittelt
        // Bestimmung von Azimuth und Altiude
        l_dateMoonRise = l_dateMoonRise.date;

        // Bestimmung von Azimuth und Altiude
        l_equatorMoonRise = Astronomy.Equator('Moon', l_dateMoonRise, l_observer, true, true);
        l_horizonMoonRise = Astronomy.Horizon(l_dateMoonRise, l_observer, l_equatorMoonRise.ra, l_equatorMoonRise.dec, "normal");

        // myDebugPrint("MoonRise", "ts: " + l_dateMoonRise.toLocaleTimeString('de-DE') + ", azimuth: " + l_horizonMoonRise.azimuth + ",  " + AstronomyData.DegreesToCardinalDetailed(l_horizonMoonRise.azimuth));
      }

      // Monduntergang bestimmen
      l_dateMoonSet = Astronomy.SearchRiseSet('Moon', l_observer, AstronomyData.Direction.Set, l_thisMorning, 1.0);

      if (isNullOrUndefined(l_dateMoonSet) == false)
      {
        // für den aktuellen Tag wurde eine Monduntergangszeit ermittelt
        // Bestimmung von Azimuth und Altiude
        l_dateMoonSet = l_dateMoonSet.date;

        // Bestimmung von Azimuth und Altiude
        l_equatorMoonSet = Astronomy.Equator('Moon', l_dateMoonSet, l_observer, true, true);
        l_horizonMoonSet = Astronomy.Horizon(l_dateMoonSet, l_observer, l_equatorMoonSet.ra, l_equatorMoonSet.dec, "normal");

        // myDebugPrint("MoonSet", "ts: " + l_dateMoonSet.toLocaleTimeString('de-DE') + ", azimuth: " + l_horizonMoonSet.azimuth + ",  " + AstronomyData.DegreesToCardinalDetailed(l_horizonMoonSet.azimuth));
      }


      // Textfeld 3, Mond- Auf- und Untergang
      l_textFieldMoonRiseAndSet = "↑";
      l_textFieldMoonRiseAndSet += (isNullOrUndefined(l_dateMoonRise)) ? "-" : l_dateMoonRise.toLocaleTimeString('de-DE').substring(0, 5);
      l_textFieldMoonRiseAndSet += " ";
      l_textFieldMoonRiseAndSet += (isNullOrUndefined(l_horizonMoonRise)) ? "-" : l_horizonMoonRise.azimuth.toFixed(0);
      l_textFieldMoonRiseAndSet += "° ";
      l_textFieldMoonRiseAndSet += (isNullOrUndefined(l_horizonMoonRise)) ? "-" : AstronomyData.degreesToCardinalDetailed(l_horizonMoonRise.azimuth);
      l_textFieldMoonRiseAndSet += "  ↓";
      l_textFieldMoonRiseAndSet += (isNullOrUndefined(l_dateMoonSet)) ? "-" : l_dateMoonSet.toLocaleTimeString('de-DE').substring(0, 5);
      l_textFieldMoonRiseAndSet += " ";
      l_textFieldMoonRiseAndSet += (isNullOrUndefined(l_horizonMoonSet)) ? "-" : l_horizonMoonSet.azimuth.toFixed(0);
      l_textFieldMoonRiseAndSet += "° ";
      l_textFieldMoonRiseAndSet += (isNullOrUndefined(l_horizonMoonSet)) ? "-" : AstronomyData.degreesToCardinalDetailed(l_horizonMoonSet.azimuth);
    }
    catch (exc)
    {
      myDebugPrint("GetMoonRiseAndSetInfo", exc.message);
    }

    return {
      MoonRiseTs:         (isNullOrUndefined(l_dateMoonRise) ?    undefined : l_dateMoonRise),
      MoonRiseAzimuthDeg: (isNullOrUndefined(l_horizonMoonRise) ? undefined : l_horizonMoonRise.azimuth),
      MoonRiseAzimuthHms: (isNullOrUndefined(l_horizonMoonRise) ? undefined : l_horizonMoonRise.azimuth),
      MoonRiseCompass:    (isNullOrUndefined(l_horizonMoonRise) ? undefined : AstronomyData.degreesToCardinalDetailed(l_horizonMoonRise.azimuth)),
      MoonSetTs:          (isNullOrUndefined(l_dateMoonSet) ?     undefined : l_dateMoonSet),
      MoonRiseAzimuth:    (isNullOrUndefined(l_horizonMoonSet) ?  undefined : l_horizonMoonSet.azimuth),
      MoonSetCompass:     (isNullOrUndefined(l_horizonMoonSet) ? undefined : AstronomyData.degreesToCardinalDetailed(l_horizonMoonSet.azimuth)),
      TextFieldMoonRiseAndSet: l_textFieldMoonRiseAndSet
    };

  } // end of GetMoonRiseAndSetInfo


  getMoonIlluminationAndAngle(p_date, p_lettering)
  {
    let l_observer = undefined;
    let l_illuminationInfo = null;
    let l_equatorMoon = undefined;
    let l_horizonMoon = undefined;
    let l_moonEclipticPhaseAngleDeg = 0;
    let l_moonPhaseAngle = 0;
    let l_sunToMoonAngle = 0;
    let l_moonPhaseFraction = 0;
    let l_moonPhaseIsIncreasing = false;
    let l_textFieldMoonIllum = "";
    let l_textFieldMoonPos = "";

    try
    {
      l_observer = this.getObserver("GetMoonIlluminationAndAngle");

      if (isNullOrUndefined(l_observer))
      {
        return;
      }

      l_illuminationInfo = Astronomy.Illumination('Moon', p_date);

      if (isNullOrUndefined(l_illuminationInfo)) {
        myDebugPrint("GetMoonIlluminationAndAngle", ", Aufruf 'Astronomy.Illumination' ist fehlgeschlagen");
      }
      else
      {
        l_moonEclipticPhaseAngleDeg = Astronomy.MoonPhase(p_date);
        l_moonPhaseAngle = l_illuminationInfo.phase_angle;
        l_moonPhaseFraction = l_illuminationInfo.phase_fraction;
        l_moonPhaseIsIncreasing = ((l_moonEclipticPhaseAngleDeg >= 0.0) && (l_moonEclipticPhaseAngleDeg < 180.0));

        // this.MoonEclipticPhaseAngleDeg = Astronomy.MoonPhase(p_date);
        // this.MoonPhaseAngle = l_illuminationInfo.phase_angle;
        // this.MoonPhaseFraction = l_illuminationInfo.phase_fraction;
        // this.MoonPhaseIsIncreasing = ((this.MoonEclipticPhaseAngleDeg >= 0.0) && (this.MoonEclipticPhaseAngleDeg < 180.0));



        // myDebugPrint("GetMoonIlluminationAndAngle",
        //   "  Moon's illuminated fraction: " + l_moonPhaseFraction.toFixed(m_dp) +
        //   ", phase angle: " + l_moonPhaseAngle.toFixed(m_dp) +
        //   ", ecliptic phase angle: " + l_moonEclipticPhaseAngleDeg.toFixed(m_dp) +
        //   ", l_isMoonPhaseIsIncreasing: " + l_moonPhaseIsIncreasing);

        // Bestimmung von Azimuth und Altiude
        l_equatorMoon = Astronomy.Equator('Moon', p_date, l_observer, true, true);
        l_horizonMoon = Astronomy.Horizon(p_date, l_observer, l_equatorMoon.ra, l_equatorMoon.dec, "normal");

        // myDebugPrint("Moon", "ts: " + p_date.toLocaleTimeString('de-DE') + ", azimuth: " + l_horizonMoon.azimuth + ",  " + AstronomyData.DegreesToCardinalDetailed(l_horizonMoon.azimuth) + ", Altitude: " + l_horizonMoon.altitude);

        // Bestimmung des Winkels zwischen Mond und Sonne, von der Erde aus gesehen
        l_sunToMoonAngle = Astronomy.AngleFromSun('Moon', p_date);

        // myDebugPrint("Moon", "SunToMoonAngle: " + l_sunToMoonAngle.toFixed(m_dp));
      }


      // Textfeld 1, Beleuchtung
      l_textFieldMoonIllum = "&#10138;☼ ";
      l_textFieldMoonIllum += l_sunToMoonAngle.toFixed(0);
      l_textFieldMoonIllum += "° "
      l_textFieldMoonIllum += p_lettering;
      l_textFieldMoonIllum += ": ";
      l_textFieldMoonIllum += (l_moonPhaseFraction * 100).toFixed(1);
      l_textFieldMoonIllum += "%";


      l_textFieldMoonPos = "Alt: ";
      l_textFieldMoonPos += (isNullOrUndefined(l_horizonMoon)) ? "-" :  (new SexagesimalAngle(l_horizonMoon.altitude)).ToStringDegMin();
      l_textFieldMoonPos += " Azi: ";
      l_textFieldMoonPos += (isNullOrUndefined(l_horizonMoon)) ? "-" :  (new SexagesimalAngle(l_horizonMoon.azimuth)).ToStringDegMin();
      l_textFieldMoonPos += " ";
      l_textFieldMoonPos += (isNullOrUndefined(l_horizonMoon)) ? "-" : AstronomyData.degreesToCardinalDetailed(l_horizonMoon.azimuth);

      myDebugPrint("GetMoonIlluminationAndAngle", l_textFieldMoonIllum);
    }
    catch (exc)
    {
      myDebugPrint("GetMoonIlluminationAndAngle", exc.message);
    }

    return {
      MoonEclPhaseAngleDeg:      (isNullOrUndefined(l_moonEclipticPhaseAngleDeg) ? undefined : l_moonEclipticPhaseAngleDeg),
      MoonPhaseAngle:            (isNullOrUndefined(l_illuminationInfo) ? undefined : l_moonPhaseAngle),
      MoonPhaseFraction:         (isNullOrUndefined(l_illuminationInfo) ? undefined : l_moonPhaseFraction),
      IsMoonPhaseIncreasing:     l_moonPhaseIsIncreasing,
      SunToMoonAngle:            (isNullOrUndefined(l_sunToMoonAngle) ? undefined : l_sunToMoonAngle),
      MoonAzimuth:               (isNullOrUndefined(l_horizonMoon) ? undefined : l_horizonMoon.azimuth),
      MoonCompass:               (isNullOrUndefined(l_horizonMoon) ? undefined : AstronomyData.degreesToCardinalDetailed(l_horizonMoon.azimuth)),
      MoonAltitude:              (isNullOrUndefined(l_horizonMoon) ? undefined : l_horizonMoon.altitude),
      TextFieldMoonIllumination: l_textFieldMoonIllum,
      TextFieldMoonPosition:     l_textFieldMoonPos
    }

  } // end of GetMoonIlluminationAndAngle


  createMoonPhaseList(p_startDate, p_endDate)
  {
    let l_moonQuarterInfo = undefined;

    try
    {
      myDebugPrint("CreateMoonPhaseList: ", p_startDate.toLocaleString('de-DE'));
      myDebugPrint("CreateMoonPhaseList: ", p_endDate.toLocaleString('de-DE'));

      // den ersten MoonQuarter nach dem Startdatum suchen
      l_moonQuarterInfo = Astronomy.SearchMoonQuarter(p_startDate);

      if (isNullOrUndefined(l_moonQuarterInfo) == false)
      {
        myDebugPrint("l_moonQuarterInfo: ", " quarter; " + l_moonQuarterInfo.quarter + ", date: " +  l_moonQuarterInfo.time.date.toLocaleString('de-DE'));

        while (l_moonQuarterInfo.time.date < p_endDate)
        {
          l_moonQuarterInfo = Astronomy.NextMoonQuarter(l_moonQuarterInfo);

          if (isNullOrUndefined(l_moonQuarterInfo))
          {
            break;
          }
          else
          {

            if ((l_moonQuarterInfo.quarter === 0) || (l_moonQuarterInfo.quarter === 2))
            {
              this.m_moonPhaseList.set(l_moonQuarterInfo.time.date.toLocaleDateString('de-DE'), { Date: l_moonQuarterInfo.time.date, Quarter: l_moonQuarterInfo.quarter });
              // myDebugPrint("l_moonQuarterInfo: ", " quarter; " + l_moonQuarterInfo.quarter + ", date: " + l_moonQuarterInfo.time.date.toLocaleString('de-DE'));
            }
          }
        }

        // if (isNullOrUndefined(this.m_moonPhaseList) === false)
        // {
        //   this.m_moonPhaseList.forEach(this.printMoonPhaseList);
        // }
      }
    }
    catch (exc)
    {
      myDebugPrint("CreateMoonPhaseList", exc.message);
    }

  } // end of CreateMoonPhaseList


  printMoonPhaseList(value, key, map)
  {
    myDebugPrint("printMoonPhaseList: ", "key; " + key + ", value Date: " + map.get(key).Date.toLocaleString('de-DE') + ", value Quarter: " + map.get(key).Quarter);
  }

  getObserver(p_caller)
  {
    let l_observer = undefined;

    try
    {
      if (isNullOrUndefined(p_caller))
      {
        p_caller = "getObserver";
      }

      if (AstronomyData.isLatitudeValid(p_caller, m_cfgGeneric.ObserverLatitude) && AstronomyData.isLongitudeValid(p_caller, m_cfgGeneric.ObserverLongitude))
      {
        l_observer = new Astronomy.Observer(m_cfgGeneric.ObserverLatitude, m_cfgGeneric.ObserverLongitude, 0.0);

        if (isNullOrUndefined(l_observer))
        {
          myDebugPrint(p_caller, ", Aufruf von Astronomy.Observer ist fehlgeschlagen");
        }
      }
    }
    catch (exc)
    {
      myDebugPrint("getObserver", exc.message);
    }

    return l_observer;

  } // end of getObserver


  getObserverDisplayLine(p_caller)
  {
    let l_observer = undefined;
    let l_lettering = "";

    try
    {
      if (isNullOrUndefined(p_caller))
      {
        p_caller = "getObserver";
      }

      if (AstronomyData.isLatitudeValid(p_caller, m_cfgGeneric.ObserverLatitude) && AstronomyData.isLongitudeValid(p_caller, m_cfgGeneric.ObserverLongitude))
      {
        l_observer = new Astronomy.Observer(m_cfgGeneric.ObserverLatitude, m_cfgGeneric.ObserverLongitude, 0.0);

        if (isNullOrUndefined(l_observer))
        {
          myDebugPrint(p_caller, ", Aufruf von Astronomy.Observer ist fehlgeschlagen");
          l_lettering = "Aufruf von Astronomy.Observer ist fehlgeschlagen";
        }
        else
        {
          l_lettering = m_cfgGeneric.ObserverLettering;
          l_lettering += ",&#160;&#160;";

          if ((isNullOrUndefined(m_cfgGeneric.ObserverLatitude) == false) && (m_cfgGeneric.ObserverLatitude <= 90.0) && (m_cfgGeneric.ObserverLatitude >= -90.0))
          {
            l_lettering += (new SexagesimalAngle(m_cfgGeneric.ObserverLatitude)).ToStringDegMinSec();
            l_lettering += (m_cfgGeneric.ObserverLatitude >= 0.0) ? "&#160;N" : "&#160;S";
            l_lettering += "&#160;(";
            l_lettering += m_cfgGeneric.ObserverLatitude.toFixed(2);
            l_lettering += "°),&#160;&#160;";
          }
          else
          {
            l_buffer.Append("&#160;ungültig&#160;");
          }

          if ((isNullOrUndefined(m_cfgGeneric.ObserverLongitude) == false) && (m_cfgGeneric.ObserverLongitude <= 180.0) && (m_cfgGeneric.ObserverLongitude >= -180.0))
          {
            l_lettering += (new SexagesimalAngle(m_cfgGeneric.ObserverLongitude)).ToStringDegMinSec();
            l_lettering += (m_cfgGeneric.ObserverLongitude >= 0.0) ? "&#160;O" : "&#160;W";
            l_lettering += "&#160;(";
            l_lettering += m_cfgGeneric.ObserverLongitude.toFixed(2);
            l_lettering += "°)";
          }
          else
          {
            l_buffer.Append("&#160;ungültig");
          }
        }
      }
    }
    catch (exc)
    {
      myDebugPrint("getObserverDisplayLine", exc.message);
    }

    return l_lettering;

  } // end of getObserverDisplayLine


  static isLatitudeValid(p_caller, p_latitude)
  {
    let l_isValid = false;

    try
    {
      if (isNullOrUndefined(p_caller))
      {
        p_caller = "isLatitudeValid";
      }

      if (isNullOrUndefined(p_latitude) === false)
      {
        if (isFinite(p_latitude))
        {
          if ((Number(p_latitude) <= 90.0) && (Number(p_latitude) >= -90.0))
          {
            l_isValid = true;
          }
        }
      }

      if (l_isValid === false)
      {
        myDebugPrint(p_caller, "Latitude (Breitengrad) ungültig: " + p_latitude);
      }
    }
    catch (exc)
    {
      myDebugPrint(p_caller, exc.message);
    }

    return l_isValid;

  } // end of isLatitudeValid


  static isLongitudeValid(p_caller, p_longitude)
  {
    let l_isValid = false;

    try
    {
      if (isNullOrUndefined(p_caller))
      {
        p_caller = "isLongitudeValid";
      }

      if (isNullOrUndefined(p_longitude) === false)
      {
        if (isFinite(p_longitude))
        {
          if ((Number(p_longitude) <= 180.0) && (Number(p_longitude) >= -180.0))
          {
            l_isValid = true;
          }
        }
      }

      if (l_isValid === false)
      {
        myDebugPrint(p_caller, " Longitude (Längengrad) ungültig: " + p_longitude);
      }
    }
    catch (exc)
    {
      myDebugPrint(p_caller, exc.message);
    }

    return l_isValid;

  } // end of isLongitudeValid


  static degreesToCardinal(p_degrees)
  {
      const caridnals = [ "N", "NO", "O", "SO", "S", "SW", "W", "NW", "N" ];
      return caridnals[Math.round((Number(p_degrees) % 360) / 45)];
  }

  static degreesToCardinalDetailed(p_degrees)
  {
      p_degrees *= 10;

      const caridnals = [ "N", "NNO", "NO", "ONO", "O", "OSO", "SO", "SSO", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW", "N" ];
      return caridnals[Math.round((Number(p_degrees) % 3600) / 225)];
  }


  formatLatitudeLongToDMS(lat, lng)
  {
    try
    {
      const convert = (val) =>
      {
        const absVal = Math.abs(val);
        const d = Math.floor(absVal);
        const mNotTruncated = (absVal - d) * 60;
        const m = Math.floor(mNotTruncated);
        const s = Number(((mNotTruncated - m) * 60).toFixed(2));
        return `${d}°${m}'${s}"`;
      };

        // Determine compass directions
        const latDirection = lat >= 0 ? 'N' : 'S';
        const lngDirection = lng >= 0 ? 'E' : 'W';
    }
    catch (exc)
    {
      myDebugPrint("formatLatitudeLongToDMS", exc.message);
    }

        return {
            latitudeDMS: `${convert(lat)} ${latDirection}`,
            longitudeDMS: `${convert(lng)} ${lngDirection}`
        };

  } // end of formatLatitudeLongToDMS



} // end of class AstronomyData



// --- class SexagesimalAngle -------------------------------------------------

class SexagesimalAngle
{
  #m_value    = 0.0;
  #m_negative = false;
  #m_degrees  = 0.0;
  #m_minutes  = 0.0;
  #m_seconds  = 0.0;


  constructor(p_dezimalDegrees)
  {
    let l_precision = 3;
    let l_degrees = 0.0;

    this.#m_value = p_dezimalDegrees;

    this.#m_negative = p_dezimalDegrees < 0;
    l_degrees = Math.abs(p_dezimalDegrees);
    this.#m_degrees = Number(Math.floor(l_degrees).toFixed(0));

    l_degrees -= this.#m_degrees;
    l_degrees *= 60.0;

    this.#m_minutes = Number(Math.floor(l_degrees).toFixed(0));

    l_degrees -= this.#m_minutes;
    l_degrees *= 60.0;

    this.#m_seconds = Number(l_degrees.toFixed(l_precision));

    // myDebugPrint("SexagesimalAngle", "Deg: " + this.#m_degrees + " Min: " + this.#m_minutes + " Sec: " + this.#m_seconds);
  }


  ToStringDegMinSec(p_formatted = true)
  {
    let l_sign   = this.#m_negative ? "-" : "";
    let l_result = "";

    try
    {
      if (p_formatted)
      {
        l_result = l_sign + this.#m_degrees.toString().padStart(3, ' ') + "°" + this.#m_minutes.toString().padStart(2, '0') + "'" + this.#m_seconds.toFixed(0).padStart(2, '0') + "''";
      }
      else
      {
        l_result = l_sign + this.#m_degrees.toString() + "°" + this.#m_minutes.toString() + "'" + this.#m_seconds.toString() + "''";
      }
    }
    catch (exc)
    {
      myDebugPrint("ToStringDegMinSec", exc.message);
    }

    return l_result;

  } // end of ToStringDegMinSec


  ToStringDegMin(p_formatted = true)
  {
    let l_sign   = this.#m_negative ? "-" : "";
    let l_result = "";

    try
    {
      if (p_formatted)
      {
        l_result = l_sign + this.#m_degrees.toString().padStart(3, ' ') + "°" + this.#m_minutes.toString().padStart(2, '0') + "'";
      }
      else
      {
        l_result = l_sign + this.#m_degrees.toString() + "°" + this.#m_minutes.toString() + "'";
      }
    }
    catch (exc)
    {
      myDebugPrint("ToStringDegMin", exc.message);
    }

    return l_result;

  } // end of ToStringDegMin

} // end of class SexagesimalAngle



// --- class MyMoonSymbol -----------------------------------------------------

class MyMoonSymbol
{
  static ARC_DIRECTION_UNDEFINED  = 0;
  static ARC_DIRECTION_LEFT       = 1;
  static ARC_DIRECTION_RIGHT      = 2;

  static MIN_MOON_SYMBOL_DIAMETER = 6.0;     // smallest representable moon diameter

  static MOON_PHASE_ANGLE_MIN     = 0.0;
  static MOON_PHASE_ANGLE_NINETY  = 90.0;
  static MOON_PHASE_ANGLE_MAX     = 180.0;

  static #m_svgIdCount            = 1                 // used in the constructor to create a unique SVG ID
  static #m_svgIdPrefix           = "IdMoonSymbol";   // SVG-Id Prefix


  #m_svgId                      = "";
  #m_svgString                  = "";
  #m_moonCenterX                = 0.0;
  #m_moonCenterY                = 0.0;
  #m_moonDiameter               = 0.0;
  #m_fillColorEllipsePhase      = "white"; // Elliptical arc for the phase itself
  #m_fillColorBgHalfCircleLeft  = "white"; // Fill color for the left background semicircle of the moon
  #m_fillColorBgHalfCircleRight = "white"; // Fill color for the right background semicircle of the moon
  #m_scaleFactorEllipseRadiusX  = 0.0;     // Radius of the elliptical arc in the x-direction
  #m_moonPhaseIsIncreasing      = false;
  #m_arcDirection               = MyMoonSymbol.ARC_DIRECTION_UNDEFINED;

  get CurrentSvgId() { return this.#m_svgId; }
  get CurrentSvgString() { return this.#m_svgString; }
  get ScaleFactorEllipseRadiusX() { return this.#m_scaleFactorEllipseRadiusX; }


  constructor()
  {
  }


  // This function determines the x-radius of the elliptical arc used to represent the moon phase.
  // The calculation is performed based on a unit circle (i.e., moon radius = 1.0). The resulting value,
  // #m_ellipseScaleFactorRadiusX serves as the scaling factor for the moon radius to be drawn.
  // See the corresponding line of code in the DrawMoonSymbol function.
  #CalculateArcForMoonPhase(p_moonPhaseAngle, p_moonPhaseIsIncreasing)
  {
    let l_tmpBuf         = "";
    let l_moonPhaseAngle = 0.0;
    let l_phaseFraction  = 0.0;
    let l_fraction       = 0.0;
    let l_area           = 0.0;
    let l_b              = 0.0;   //Semi-minor axis (kleine Halbachse) of the ellipse
    let l_diamPhaseElip  = 8.0;   // Phase ellipse
    let l_moonArea       = 0.0;


    try
    {
      // Console.WriteLine("m_moonPhaseAngle: {0}", m_moonPhaseAngle);

      // reset
      this.#m_arcDirection = MyMoonSymbol.ARC_DIRECTION_UNDEFINED;

      // The moon phase angle ranges from 0 degrees (full moon) to 180 degrees (new moon).
      // The width of the elliptical arc used to represent the phase (l_b) must be calculated accordingly.
      // At a width of 0, the elliptical arc becomes a straight line; at a width of MAX_RADIUS_X_ELLIPSE2,
      // the elliptical arc becomes a semicircle (Halbkreis).

      // The calculation is always performed for a semicircle—that is, within a range of 0 to 90 degrees.
      // The second semicircle is a reflection of the first.

      l_diamPhaseElip = 2.0;  // Unit circle with a radius of 1

      // Calculate area
      // l_moonArea = Math.PI * Math.pow(l_diamPhaseElip / 2.0, 2);
      l_moonArea = Math.PI; // Based on a unit circle

      // Percentage of illuminated area (0.0 - 1.0)
      l_phaseFraction = (1.0 + Math.cos(Math.PI / 180.0 * p_moonPhaseAngle)) / 2.0;

      // Keep the fraction between 0.0 and 0.5, as only a semicircle is needed for the calculation
      l_fraction = (l_phaseFraction >= 0 && l_phaseFraction <= 0.5) ? l_phaseFraction : (l_phaseFraction - 0.5);

      // If the illuminated portion is reflected across the vertical axis of the moon, the remaining unilluminated
      // portion forms an ellipse. In other words, twice the illuminated area is subtracted from the total area of the moon:
      l_area = l_moonArea - (2.0 * l_moonArea * l_fraction);

      // The unilluminated portion then corresponds to the area of ​​this ellipse.
      // Calculate the semi-minor axis of the ellipse that covers the unilluminated portion within the semicircle.
      // The area of ​​an ellipse is A = a * b * Pi, where a and b are the lengths of the semi-axes.
      // For l_fraction values ​​of 0 and 0.5, the values ​​are assigned directly; otherwise, they are calculated.
      l_b = (l_fraction === 0) ? (l_diamPhaseElip / 2.0) : ((l_fraction === 0.5) ?  0.0 : (l_area / (l_diamPhaseElip / 2.0) / Math.PI));

      // In the left semicircle, the width of the ellipse is mirrored.
      if (l_phaseFraction > 0.5)
      {
          l_b = (l_diamPhaseElip / 2.0) - l_b;
      }

      // Check for negative values.
      l_b = (l_b < 0.0) ? 0.0 : l_b;

      // The representation of the moon phase always begins on the right side.
      // During the waxing (zunehmende) phase, the phase angle goes from 180 degrees to 0 degrees (with new moon as the starting point).
      // During the waning (abnehmende) phase, the phase angle goes from 0 degrees to 180 degrees. However, since the process
      // starts from the right side, the direction is reversed—effectively going from 180 degrees back to 0 degrees.
      l_moonPhaseAngle = (p_moonPhaseIsIncreasing) ? p_moonPhaseAngle : (MyMoonSymbol.MOON_PHASE_ANGLE_MAX - p_moonPhaseAngle);


      // Calculate the elliptical arc for the left half of the moon.
      if ((l_moonPhaseAngle >= MyMoonSymbol.MOON_PHASE_ANGLE_MIN) && (l_moonPhaseAngle <= MyMoonSymbol.MOON_PHASE_ANGLE_NINETY))
      {
          if (this.#m_arcDirection === MyMoonSymbol.ARC_DIRECTION_UNDEFINED || this.#m_arcDirection === MyMoonSymbol.ARC_DIRECTION_RIGHT)
          {
              this.#m_arcDirection = MyMoonSymbol.ARC_DIRECTION_LEFT;

              if (p_moonPhaseIsIncreasing)
              {
                  this.#m_fillColorEllipsePhase      = m_cfgHelio.ColorMoonIlluminated;
                  this.#m_fillColorBgHalfCircleRight = m_cfgHelio.ColorMoonIlluminated;
                  this.#m_fillColorBgHalfCircleLeft  = m_cfgHelio.ColorMoonShadow;
                  // myDebugPrint("CalculateArcForMoonPhase", " ARC_DIRECTION_LEFT increasing, E2-Illuminated: " + this.#m_fillColorEllipsePhase + ", E-Right: " + this.#m_fillColorBgHalfCircleRight + ", E-Left: " + this.#m_fillColorBgHalfCircleLeft);
              }
              else
              {
                  this.#m_fillColorEllipsePhase      = m_cfgHelio.ColorMoonShadow;
                  this.#m_fillColorBgHalfCircleRight = m_cfgHelio.ColorMoonShadow;
                  this.#m_fillColorBgHalfCircleLeft  = m_cfgHelio.ColorMoonIlluminated;
                  // myDebugPrint("CalculateArcForMoonPhase", " ARC_DIRECTION_LEFT decreasing, E2-Illuminated: " + this.#m_fillColorEllipsePhase + ", E-Right: " + this.#m_fillColorBgHalfCircleRight + ", E-Left: " + this.#m_fillColorBgHalfCircleLeft);
              }
          }

          this.#m_scaleFactorEllipseRadiusX = l_b;
          // myDebugPrint("CalculateArcForMoonPhase, links ", l_b.toFixed(3));
      }


      // Calculate the elliptical arc for the right half of the moon.
      if ((l_moonPhaseAngle > MyMoonSymbol.MOON_PHASE_ANGLE_NINETY) && (l_moonPhaseAngle <= MyMoonSymbol.MOON_PHASE_ANGLE_MAX))
      {
          // In the right half of the moon, the elliptical arc points toward the right.
          if (this.#m_arcDirection === MyMoonSymbol.ARC_DIRECTION_UNDEFINED || this.#m_arcDirection === MyMoonSymbol.ARC_DIRECTION_LEFT)
          {
              this.#m_arcDirection = MyMoonSymbol.ARC_DIRECTION_RIGHT;

              if (p_moonPhaseIsIncreasing)
              {
                  this.#m_fillColorEllipsePhase      = m_cfgHelio.ColorMoonShadow;
                  this.#m_fillColorBgHalfCircleRight = m_cfgHelio.ColorMoonIlluminated;
                  this.#m_fillColorBgHalfCircleLeft  = m_cfgHelio.ColorMoonShadow;
                  // myDebugPrint("CalculateArcForMoonPhase", " ARC_DIRECTION_RIGHT increasing, E2-Illuminated: " + this.#m_fillColorEllipsePhase + ", E-Right: " + this.#m_fillColorBgHalfCircleRight + ", E-Left: " + this.#m_fillColorBgHalfCircleLeft);
              }
              else
              {
                  this.#m_fillColorEllipsePhase      = m_cfgHelio.ColorMoonIlluminated;
                  this.#m_fillColorBgHalfCircleRight = m_cfgHelio.ColorMoonShadow;
                  this.#m_fillColorBgHalfCircleLeft  = m_cfgHelio.ColorMoonIlluminated;
                  // myDebugPrint("CalculateArcForMoonPhase", " ARC_DIRECTION_RIGHT decreasing, E2-Illuminated: " + this.#m_fillColorEllipsePhase + ", E-Right: " + this.#m_fillColorBgHalfCircleRight + ", E-Left: " + this.#m_fillColorBgHalfCircleLeft);
              }
          }

          this.#m_scaleFactorEllipseRadiusX = l_b;
          // myDebugPrint("CalculateArcForMoonPhase, rechts ", l_b.toFixed(3));
        }
      }
      catch (exc)
      {
        l_tmpBuf = "F - " + DateTime.Now.ToLongTimeString() + ", CalculateArcForMoonPhase - Fehler: " + exc.ToString();
        myDebugPrint("DrawEclipticPlanetOrbit", exc.message);
      }

  }   // end of CalculateArcForMoonPhase



  // Draws the moon symbol as an SVG
  DrawMoonSymbol(p_moonCenterX, p_moonCenterY, p_moonDiameter, p_dateForIllumination)
  {
    let l_rotationX             = 0;
    let l_largeArcFlag          = 0;
    let l_svgStr                = "";
    let l_illuminationInfo      = null;
    let l_eclipticPhaseAngleDeg = 0.0;

    try
    {
      this.#m_moonCenterX  = p_moonCenterX;
      this.#m_moonCenterY  = p_moonCenterY;
      this.#m_moonDiameter = p_moonDiameter;

      if (this.#m_moonDiameter < MyMoonSymbol.MIN_MOON_SYMBOL_DIAMETER)
      {
        this.#m_moonDiameter = MyMoonSymbol.MIN_MOON_SYMBOL_DIAMETER;
        myDebugPrint("class MyMoonPhase",  "the moon diameter is too small to be viewed and is resetted to " + MyMoonSymbol.MIN_MOON_SYMBOL_DIAMETER);
      }

      // Define an SVG ID. A new ID is created and returned with every call to DrawMoon().
      // The returned ID can be used to locate the corresponding element within the DOM—for example,
      // to set specific properties retroactively or to change the moon's position.
      this.#m_svgId = MyMoonSymbol.#m_svgIdPrefix + MyMoonSymbol.#m_svgIdCount;
      // myDebugPrint("class MyMoonPhase", "constructor, svgid: " + this.#m_svgId );

      MyMoonSymbol.#m_svgIdCount++;
      // myDebugPrint("class MyMoonPhase", "constructor, svgid-count: " + MyMoonSymbol.#m_svgIdCount );

      //Determine the moon phase
      // m_localTimeStamp = new Date(m_localTimeStamp.getFullYear(), m_localTimeStamp.getMonth(), m_localTimeStamp.getDate() + 8);

      l_illuminationInfo = Astronomy.Illumination('Moon', p_dateForIllumination);
      l_eclipticPhaseAngleDeg = Astronomy.MoonPhase(p_dateForIllumination);

      // Calculate the width of the elliptical arc for the moon phase
      this.#m_moonPhaseIsIncreasing = ((l_eclipticPhaseAngleDeg >= 0.0) && (l_eclipticPhaseAngleDeg < 180.0));
      this.#CalculateArcForMoonPhase(l_illuminationInfo.phase_angle, this.#m_moonPhaseIsIncreasing);


      // Create a group
      l_svgStr = '<g Id="';
      l_svgStr += this.#m_svgId;
      l_svgStr += '" transform="translate(';
      l_svgStr += this.#m_moonCenterX.toFixed(2);
      l_svgStr += ' ';
      l_svgStr += this.#m_moonCenterY.toFixed(2);
      l_svgStr += ')"> ';

      // Background semicircle on the left
      l_svgStr += '<path d="M 0 ';
      l_svgStr += -this.#m_moonDiameter / 2.0;
      l_svgStr += ' A ';
      l_svgStr += this.#m_moonDiameter / 2.0;
      l_svgStr += ' ';
      l_svgStr += this.#m_moonDiameter / 2.0;
      l_svgStr += ' ';
      l_svgStr += l_rotationX;
      l_svgStr += ' ';
      l_svgStr += l_largeArcFlag;
      l_svgStr += ' ';
      l_svgStr += 0;                            // Sweep Flag, 1=clockwise (right), 0=counter-clockwise (left)
      l_svgStr += ' ';
      l_svgStr += 0;                            // End coordinate X
      l_svgStr += ' ';
      l_svgStr += this.#m_moonDiameter / 2.0;   // End coordinate Y
      l_svgStr += '" fill="';
      l_svgStr += this.#m_fillColorBgHalfCircleLeft;
      l_svgStr += '"></path>';

      // Background semicircle on the right
      l_svgStr += '<path d="M 0 ';
      l_svgStr += -this.#m_moonDiameter / 2.0;
      l_svgStr += ' A ';
      l_svgStr += this.#m_moonDiameter / 2.0;
      l_svgStr += ' ';
      l_svgStr += this.#m_moonDiameter / 2.0;
      l_svgStr += ' ';
      l_svgStr += l_rotationX;
      l_svgStr += ' ';
      l_svgStr += l_largeArcFlag;
      l_svgStr += ' ';
      l_svgStr += 1;                            // Sweep Flag, 1=clockwise (right), 0=counter-clockwise (left)
      l_svgStr += ' ';
      l_svgStr += 0;                            // End coordinate X
      l_svgStr += ' ';
      l_svgStr += this.#m_moonDiameter / 2.0;   // End coordinate Y
      l_svgStr += '" fill="';
      l_svgStr += this.#m_fillColorBgHalfCircleRight;
      l_svgStr += '"></path>';

      //Elliptical arc for the moon phase
      l_svgStr += '<path d="M ';
      l_svgStr += (this.#m_arcDirection === MyMoonSymbol.ARC_DIRECTION_RIGHT) ? -1 : 1; // Shift x slightly; otherwise, a thin strip in the background color may appear
      l_svgStr += ' ';
      l_svgStr += -this.#m_moonDiameter / 2.0;
      l_svgStr += ' A ';
      l_svgStr += this.#m_moonDiameter / 2.0 * this.#m_scaleFactorEllipseRadiusX; // The factor is based on a radius of 1, so it must be scaled by the current moon radius
      l_svgStr += ' ';
      l_svgStr += this.#m_moonDiameter / 2.0;
      l_svgStr += ' ';
      l_svgStr += l_rotationX;
      l_svgStr += ' ';
      l_svgStr += l_largeArcFlag;
      l_svgStr += ' ';
      l_svgStr += (this.#m_arcDirection === MyMoonSymbol.ARC_DIRECTION_RIGHT) ? 1 : 0;
      l_svgStr += ' ';
      l_svgStr += (this.#m_arcDirection === MyMoonSymbol.ARC_DIRECTION_RIGHT) ? -1 : 1; // x slightly; otherwise, a thin area in the background color will appear
      l_svgStr += ' ';
      l_svgStr += this.#m_moonDiameter / 2.0;
      l_svgStr += '" fill="';
      l_svgStr += this.#m_fillColorEllipsePhase;
      l_svgStr += '"></path>';

      // Umrandung  <circle cx="0" cy="-50" r="5"
      l_svgStr += '  <circle cx="0" cy="0" r="';
      l_svgStr += this.#m_moonDiameter / 2.0;
      l_svgStr += '" fill="none" stroke="';
      l_svgStr += m_cfgHelio.ColorMoonBorder;
      l_svgStr += '" stroke-width="0.5">';
      l_svgStr += '</circle>';
      l_svgStr += '</g>';

      // save svg as string
      this.#m_svgString = l_svgStr;


      // <path d="M 0 -50 A 35 50 0 0 1 0 50"
      //       fill="navajowhite"
      //       stroke="black"
      //       stroke-width="1" />
      //
      // M 0 -50: Der Startpunkt.
      // Radien rx=35 und ry=50.0:
      // Die Rotation der X-Achse beträgt 0 Grad.0:
      // Das large-arc-flag. Da der Bogen exakt eine Hälfte der Ellipse beschreibt (180 Grad), ist es mathematisch egal,
      // ob 0 oder 1 gewählt wird. 0 ist hier der Standard.1:
      // Das sweep-flag=1 ist entscheidend. Es zeichnet den Bogen im Uhrzeigersinn (nach rechts). Ein sweep-flag=0
      // würde den Bogen nach links (gegen den Uhrzeigersinn) biegen
      // Der Endpunkt (0, 50).
    }
    catch (exc)
    {
        myDebugPrint("DrawMoonSymbol", exc.message);
    }

    return {
      SvgId:     this.#m_svgId,
      SvgString: this.#m_svgString,
      Illumination: l_illuminationInfo.phase_fraction * 100
    };

  }   // end of DrawMoonSymbol


  UpdateMoonPosition(p_moonCenterX, p_moonCenterY, p_svgId=this.#m_svgId)
  {
    let l_element = null;

    try
    {
      this.#m_moonCenterX = p_moonCenterX;
      this.#m_moonCenterY = p_moonCenterY;

      l_element = document.getElementById(p_svgId);

      if (isNullOrUndefined(l_element) == false)
      {
        if (l_element.hasAttribute('transform'))
        {
          l_element.setAttribute("transform", "translate(" + p_moonCenterX + " " + p_moonCenterY + ")");
        }
      }
      else
      {
        myDebugPrint("UpdateMoonPosition", "Das Element: '" + p_svgId + "' wurde nicht im DOM gefunden");
      }
    }
    catch (exc)
    {
      myDebugPrint("UpdateMoonPosition", exc.message);
    }

  } // end of UpdateMoonPosition

} // end of class MoonPhase



// --- class TraceBuffer ------------------------------------------------------

class TraceBuffer
{
    // Adding an item is done by storing its value in the array on the current
    // index which is addressed by a  pointer. The pointer is then increased
    // to point to the next position in the array. If the pointer exceeds the
    // length of the array its resetted to the first index of the array.
    //
    m_capacity = 20;
    m_pointer  = 0;
    m_buffer   = new Array();

    constructor(p_capacity)
    {
      try
      {
        if ((p_capacity === undefined) || (p_capacity === null))
   	    {
   	        this.m_capacity = 20;
   	    }
   	    else if (p_capacity <= 0)
   	    {
   	        this.m_capacity = 20;
   	    }
   	    else
   	    {
   	        this.m_capacity = p_capacity;
   	    }

          this.m_pointer = 0;
          this.m_buffer = new Array();
    }
    catch (exc)
    {
        myDebugPrint("constructor", exc.message);
    }
   }

  GetBufferLenght()
  {
    return this.m_buffer.length;
  }


	AddItem(p_item)
  {
    try
    {
      if ((p_item === undefined) || (p_item === null))
      {
          myDebugPrint("MyTraceBuffer", "p_item is undefined or null");
      }
      else
      {
        // save the item in the array on the current pointer position
        this.m_buffer[this.m_pointer] = p_item;

        // Advance the pointer to the next position in the array. If the position
        // exceeds the length of the array we reset the position to the first
        // index of the array (modulo operator)
        this.m_pointer = (this.m_capacity + this.m_pointer + 1) % this.m_capacity;
      }
    }
    catch (exc)
    {
        myDebugPrint("AddItem", exc.message);
    }
  }


  GetContentAsArray()
  {
      try
      {
        let l_array = new Array();

        if (this.m_pointer === 0 || this.m_buffer.length < this.m_capacity)
        {
          // if the pointer addresses the first index of the array or the number
          // of current entries is less than the capacity we can return a copy
          // of the buffer as is
          l_array = this.m_buffer.slice(0);
        }
        else
        {
          // the pointer addresses an index somewhere in the array, so we have
          // to take the part right from the pointer first, which are the older
          // entries and then the part left from the pointer which are the newer
          // entries. The returned array is a copy and shows the oldest entry
          // first and the newest value last.
          l_array = this.m_buffer.slice(this.m_pointer).concat(this.m_buffer.slice(0, this.m_pointer));
        }
      }
      catch (exc)
      {
          myDebugPrint("GetContentAsArray", exc.message);
      }

      return l_array;
  }


  GetContentAsString(p_separator)
  {
    let l_result = "";

    try
    {

      if ((p_separator === undefined) || (p_separator === null))
      {
        p_separator = ",";
      }

      if (this.m_pointer === 0 || this.m_buffer.length < this.m_capacity)
      {
        l_result = this.m_buffer.join(p_separator);
      }
      else
      {
        l_result = this.m_buffer.slice(this.m_pointer).join(p_separator) + p_separator + this.m_buffer.slice(0, this.m_pointer).join(p_separator);
      }
    }
    catch (exc)
    {
      myDebugPrint("GetContentAsString", exc.message);
    }

    return l_result;
  }


  ClearContent()
  {
      try
      {
            this.m_pointer = 0;
            this.m_buffer = new Array();
      }
      catch (exc)
      {
          myDebugPrint("ClearContent", exc.message);
      }
  }

	ClearContentAndChangeCapacity(p_capacity)
  {
      try
      {
          if ((p_capacity === undefined) || (p_capacity === null))
     	    {
     	        this.m_capacity = 20;
     	    }
     	    else if (p_capacity <= 0)
     	    {
     	        this.m_capacity = 20;
     	    }
     	    else
     	    {
     	        this.m_capacity = p_capacity;
     	    }

            this.m_pointer = 0;
            this.m_buffer = new Array();
      }
      catch (exc)
      {
          myDebugPrint("ClearContentAndChangeCapacity", exc.message);
      }
  }

}   // end of class TraceBuffer




// --- Objects ----------------------------------------------------------------


// Object for storung the settings in the local storage
let userSettings = {
  "idHelioRotX":               0,
  "idHelioRotY":               0,
  "idHelioRotZ":               0,
  "idHelioOffsetX":            0,
  "idHelioOffsetY":            0,
  "idHelioMarginLR":           0,
  "idHelioMarginTB":           0,
  "idMoonOrbitFactor":         0,
  "idOuterPlanetSpacing":      0,
  "idOuterPlanetDistHelio":    0,
  "idOuterPlanetDistGeo":      0,
  "idObserverLineLen":         0,
  "ObserverLettering":         "",
  "ObserverLatitude":          0,
  "ObserverLongitude":         0,
  "FontSizeLabels":            "",
  "FontSizeTextfields":        "",
  "FontSizeDayList":           "",
  "LastPlanetShownHelio":      "",
  "LastPlanetShownGeo":        "",
  "ZodiacIsTropical":          true,
  "ShowZodiac":                true,
  "ShowPolarLines":            true,
  "ViewportHeightSVG":         0,
  "GlobalBackColor":           "",
  "HelioBackColor":            "",
  "HelioZodiacColor":          "",
  "HelioPolarLineColor":       "",
  "HelioPlanetOrbitColor":     "",
  "TopoBackColor":             "",
  "TopoStraightDownLineColor": "",
  "RedrawInterval":             0,
  "UsedEditControl":            0
};



let bodyPropsTopo = {
  "Sun":     { Body: "Sun"    , BodyName: "", BodyX: 0, BodyY: 0, DeltaX: 0, DeltaY: 0, Altitude: 0, Azimuth: 0, TextWidth: 0, TextHeight: 0, TextPos: 0, IfBranch: 0, LastPos: 0 },
  "Mercury": { Body: "Mercury", BodyName: "", BodyX: 0, BodyY: 0, DeltaX: 0, DeltaY: 0, Altitude: 0, Azimuth: 0, TextWidth: 0, TextHeight: 0, TextPos: 0, IfBranch: 0, LastPos: 0 },
  "Venus":   { Body: "Venus"  , BodyName: "", BodyX: 0, BodyY: 0, DeltaX: 0, DeltaY: 0, Altitude: 0, Azimuth: 0, TextWidth: 0, TextHeight: 0, TextPos: 0, IfBranch: 0, LastPos: 0 },
  "Moon":    { Body: "Moon"   , BodyName: "", BodyX: 0, BodyY: 0, DeltaX: 0, DeltaY: 0, Altitude: 0, Azimuth: 0, TextWidth: 0, TextHeight: 0, TextPos: 0, IfBranch: 0, LastPos: 0 },
  "Mars":    { Body: "Mars"   , BodyName: "", BodyX: 0, BodyY: 0, DeltaX: 0, DeltaY: 0, Altitude: 0, Azimuth: 0, TextWidth: 0, TextHeight: 0, TextPos: 0, IfBranch: 0, LastPos: 0 },
  "Jupiter": { Body: "Jupiter", BodyName: "", BodyX: 0, BodyY: 0, DeltaX: 0, DeltaY: 0, Altitude: 0, Azimuth: 0, TextWidth: 0, TextHeight: 0, TextPos: 0, IfBranch: 0, LastPos: 0 },
  "Saturn":  { Body: "Saturn" , BodyName: "", BodyX: 0, BodyY: 0, DeltaX: 0, DeltaY: 0, Altitude: 0, Azimuth: 0, TextWidth: 0, TextHeight: 0, TextPos: 0, IfBranch: 0, LastPos: 0 },
  "Uranus":  { Body: "Uranus" , BodyName: "", BodyX: 0, BodyY: 0, DeltaX: 0, DeltaY: 0, Altitude: 0, Azimuth: 0, TextWidth: 0, TextHeight: 0, TextPos: 0, IfBranch: 0, LastPos: 0 },
  "Neptune": { Body: "Neptune", BodyName: "", BodyX: 0, BodyY: 0, DeltaX: 0, DeltaY: 0, Altitude: 0, Azimuth: 0, TextWidth: 0, TextHeight: 0, TextPos: 0, IfBranch: 0, LastPos: 0 }
};



let bodyPropertiesSun = [
  [ "Durchmesser", "1392000 km" ],
  [ "Durchnittliche Dichte", "1,408 g/cm³" ],
  [ "Gravitationskonstante", "274 m/s²" ],
  [ "Rotationsdauer", "25,38 Tage" ],
  [ "Achsneigung", "7,25°" ],
  [ "Oberflächentemperatur", "5772 °K" ],
  [ "Scheinbarer Sonnendurchm.", "ca 3,2°" ]
];

let bodyPropertiesMercury = [
  [ "Durchmesser", "4879 km" ],
  [ "Umlaufzeit", "88 Tage" ],
  [ "Rotationsdauer", "59 Tage" ],
  [ "Achsneigung", "0,01°" ],
  [ "Bahngeschwindigkeit", "47,4 km/s" ],
  [ "Relative Masse", "0,055" ],
  [ "Durchnittliche Dichte", "5,43 g/cm³" ],
  [ "Licht von Sonne", "3,22 min" ],
  [ "Gravitationskonstante", "3,7 m/s²" ],
  [ "Temperatur (min / max)", "- 173 °C / 427 °C" ],
  [ "Scheinbarer Sonnendurchm.", "1,38°" ]
];

let bodyPropertiesVenus = [
  [ "Durchmesser", "12103 km" ],
  [ "Umlaufzeit", "224,7 Tage" ],
  [ "Rotationsdauer", "243 Tage" ],
  [ "Achsneigung", "177,4°" ],
  [ "Bahngeschwindigkeit", "35 km/s" ],
  [ "Relative Masse", "0,815" ],
  [ "Durchnittliche Dichte", "5,24 g/cm³" ],
  [ "Licht von Sonne", "6,0 min" ],
  [ "Gravitationskonstante", "8,9 m/s²" ],
  [ "Temperatur (min/max)", "437 °C/497 °C" ],
  ["Scheinbarer Sonnendurchm.", "0,74°"]
];

let bodyPropertiesEarth = [
  [ "Durchmesser", "12735 km" ],
  [ "Umlaufzeit", "1 Jahr" ],
  [ "Achsneigung", "23,4°" ],
  [ "Bahngeschwindigkeit", "29,8 km/s" ],
  [ "Durchnittliche Dichte", "5,5 g/cm³" ],
  [ "Licht von Sonne", "8,34 min" ],
  [ "Gravitationskonstante", "9,81 m/s²" ],
  [ "Scheinbarer Sonnendurchm.", "0,53°"]
];

let bodyPropertiesMoon = [
  [ "Durchmesser", "3476 km" ],
  [ "Umlaufzeit", "29,5 Tage" ],
  [ "Siderische Rotation", "27,322 Tage" ],
  [ "Bahngeschwindigkeit", "1 km/s" ],
  [ "Bahnneigung", "5,145°" ],
  [ "Achsneigung", "6,68°" ],
  [ "Durchnittliche Dichte", "3,344 g/cm³" ],
  [ "Gravitationskonstante", "1,62 m/s²" ]
];

let bodyPropertiesMars = [
  [ "Durchmesser", "6772 km" ],
  [ "Umlaufzeit", "1 Jahr 321,7 Tage" ],
  [ "Rotationsdauer", "1,03 Tage" ],
  [ "Achsneigung", "25,2°" ],
  [ "Bahngeschwindigkeit", "24,1 km/s" ],
  [ "Relative Masse", "0,107" ],
  [ "Durchnittliche Dichte", "3,93 g/cm³" ],
  [ "Licht von Sonne", "12,68 min" ],
  [ "Gravitationskonstante", "3,69 m/s²" ],
  [ "Temperatur (min/max)", "-133 °C/27 °C" ],
  [ "Scheinbarer Sonnendurchm.", "0,35°" ]
];

let bodyPropertiesJupiter = [
  [ "Durchmesser", "138346 km" ],
  [ "Umlaufzeit", "11 Jahre 314,9 Tage" ],
  [ "Rotationsdauer", "0,41 Tage" ],
  [ "Achsneigung", "3,13°" ],
  [ "Bahngeschwindigkeit", "13,1 km/s" ],
  [ "Relative Masse", "318" ],
  [ "Durchnittliche. Dichte", "1,33 g/cm³" ],
  [ "Licht von Sonne", "43,25 min" ],
  [ "Gravitationskonstante", "24,8 m/s²" ],
  [ "Temperatur", "-108 °C" ],
  [ "Scheinbarer Sonnendurchm.", "0,10°" ]
];

let bodyPropertiesSaturn = [
  [ "Durchmesser", "114632 km" ],
  [ "Umlaufzeit", "29 Jahre 167,2 Tage" ],
  [ "Rotationsdauer", "0,44 Tage" ],
  [ "Achsneigung", "26,73°" ],
  [ "Bahngeschwindigkeit", "9,7 km/s" ],
  [ "Relative Masse", "95" ],
  [ "Durchnittliche Dichte", "0,69 g/cm³" ],
  [ "Licht von Sonne", "1h 19,67 min" ],
  [ "Gravitationskonstante", "10,44 m/s²" ],
  [ "Temperatur", "-139 °C" ],
  ["Scheinbarer Sonnendurchm.", "3,35'"]
];

let bodyPropertiesUranus = [
  [ "Durchmesser", "50532 km" ],
  [ "Umlaufzeit", "84 Jahre 5,1 Tage" ],
  [ "Rotationsdauer", "0,72 Tage" ],
  [ "Achsneigung", "97,77°" ],
  [ "Bahngeschwindigkeit", "6,8 km/s" ],
  [ "Relative Masse", "14,5" ],
  [ "Durchnittliche Dichte", "1,27 g/cm³" ],
  [ "Licht von Sonne", "2h 39,55 min" ],
  [ "Gravitationskonstante", "8,87 m/s²" ],
  [ "Temperatur", "-197 °C" ],
  [ "Scheinbarer Sonnendurchm.", "1,65'" ]
];

let bodyPropertiesNeptune = [
  [ "Durchmesser", "49105 km" ],
  [ "Umlaufzeit", "164 Jahre 289,3 Tage" ],
  [ "Rotationsdauer", "0,65 Tage" ],
  [ "Achsneigung", "28,32°" ],
  [ "Bahngeschwindigkeit", "5,5 km/s" ],
  [ "Relative Masse", "17,15" ],
  [ "Durchnittliche Dichte", "1,64 g/cm³" ],
  [ "Licht von Sonne", "4h 10m" ],
  [ "Gravitationskonstante", "11,15 m/s²" ],
  [ "Temperatur", "-201 °C" ],
  [ "Scheinbarer Sonnendurchm.", "1,06'" ]
];

let bodyPropertiesPluto = [
  [ "Durchmesser", "2375 km" ],
  [ "Umlaufzeit", "247 Jahre 345,2 Tage" ],
  [ "Rotationsdauer", "6 d 9h 43m" ],
  [ "Achsneigung", "17,14°" ],
  [ "Bahngeschwindigkeit", "4,7 km/s" ],
  [ "Relative Masse", "0,0022" ],
  [ "Durchnittliche Dichte", "1,85 g/cm³" ],
  [ "Gravitationskonstante", "0,62 m/s²" ],
  [ "Temperatur (min/max)", "−249 °C/−235 °C" ],
  [ "Scheinbarer Sonnendurchm.", "0,81'" ]
];



// let zodiacSymbolNames = ["Widder", "Stier", "Zwillinge", "Krebs", "Loewe", "Jungfrau", "Waage", "Skorpion", "Schuetze", "Steinbock", "Wassermann", "Fische"];
//
let zodiacSymbolNames = [
  { "Key": "Widder",    "Name": "Widder",     "Symbol": "&#9800;" },
  { "Key": "Stier",     "Name": "Stier",      "Symbol": "&#9801;" },
  { "Key": "Zwillinge", "Name": "Zwillinge",  "Symbol": "&#9802;" },
  { "Key": "Krebs",     "Name": "Krebs",      "Symbol": "&#9803;" },
  { "Key": "Loewe",     "Name": "Löwe",       "Symbol": "&#9804;" },
  { "Key": "Jungfrau",  "Name": "Jungfrau",   "Symbol": "&#9805;" },
  { "Key": "Waage",     "Name": "Waage",      "Symbol": "&#9806;" },
  { "Key": "Skorpion",  "Name": "Skorpion",   "Symbol": "&#9807;" },
  { "Key": "Schuetze",  "Name": "Schütze",    "Symbol": "&#9808;" },
  { "Key": "Steinbock", "Name": "Steinbock",  "Symbol": "&#9809;" },
  { "Key": "Wassermann","Name": "Wassermann", "Symbol": "&#9810;" },
  { "Key": "Fische",    "Name": "Fische",     "Symbol": "&#9811;" }
];


let zodiacSymbolData = {

  "Widder": {
    "Width": 28.483,
    "SymbolLetter": "♈",
    "SvgPath": 'd="M2.828 25V8.241q0-2.724-1.31-4.224t-3.69-1.5q-1.414 0-2.552.69t-1.793 1.88-.655 2.706q0 1.414.655 2.517.655 1.104 1.758 1.759 1.104.655 2.449.655v2.448q-2.242 0-3.983-.948t-2.724-2.603T-10 7.793q0-2.31.983-4.052T-6.26 1t4.087-1Q.276 0 1.845 1.086T4.24 4.517q.828-2.345 2.414-3.43Q8.241 0 10.655 0q2.31 0 4.07 1 1.758 1 2.758 2.741t1 4.052q0 2.173-.983 3.828t-2.707 2.603-4 .948v-2.448q1.38 0 2.483-.655t1.741-1.759.638-2.517q0-1.517-.655-2.724t-1.776-1.88-2.569-.672q-2.38 0-3.69 1.517-1.31 1.518-1.31 4.207V25Z" id="idWidder"',
    "LetteringTropical": "Widder, 21. März–20. April",
    "LetteringSiderial": "Widder (Aries), 13. April–13. Mai"
  },

  "Stier": {
    "Width": 25.331,
    "SvgPath": 'd="M2.665 25q-1.752 0-3.323-.678t-2.761-1.868-1.869-2.762-.678-3.323q0-1.521.496-2.877t1.406-2.497 2.166-1.901Q-2.923 8.399-3.7 7.54t-1.307-1.918q-.727-1.39-1.339-2.084t-1.438-.926q-.827-.231-2.216-.231V0q1.554 0 2.927.165 1.372.166 2.33 1.158.497.463.894 1.008.397.546.727 1.207.629 1.224 1.422 2.282.794 1.058 1.885 1.488 1.158.43 2.48.43 1.29 0 2.464-.529 1.174-.53 1.968-1.521.396-.53.744-1.075.347-.546.644-1.108.596-1.19 1.62-2.199Q11.132.298 12.488.166q.661-.067 1.372-.116Q14.57 0 15.331 0v2.381q-1.356 0-2.183.231-.827.232-1.438.91-.612.678-1.34 2.067-.529 1.025-1.322 1.901-.794.876-1.852 1.604 1.29.76 2.199 1.901.91 1.141 1.405 2.497.496 1.356.496 2.877 0 1.786-.678 3.357-.678 1.57-1.868 2.744t-2.761 1.852T2.665 25m0-2.844q1.588 0 2.91-.777t2.1-2.116.777-2.894q0-1.587-.777-2.91t-2.1-2.1-2.91-.777q-1.554 0-2.893.777-1.34.777-2.117 2.1t-.777 2.91q0 1.554.777 2.894.778 1.339 2.117 2.116 1.34.777 2.893.777" id="idStier"',
    "LetteringTropical": "Stier, 21. April–21. Mai",
    "LetteringSiderial": "Stier (Taurus), 14. Mai–12. Juni"
  },

  "Zwillinge": {
    "Width": 22.395,
    "SvgPath": 'd="M-10 25v-2.246q1.018-.389 2.006-.688.988-.3 2.006-.51V3.444q-1.198-.27-2.2-.584-1.004-.314-1.812-.643V0q2.515 1.018 5.314 1.527t5.884.509q6.197 0 11.197-2.036v2.216q-1.766.778-4.012 1.227v18.114q1.018.21 2.006.509t2.006.688V25q-2.814-1.078-5.494-1.557t-5.703-.479q-2.964 0-5.66.48Q-7.155 23.921-10 25m6.437-3.892q1.138-.18 2.335-.27t2.426-.09 2.425.09 2.335.27V3.892q-1.168.18-2.365.255t-2.395.075-2.396-.075-2.365-.255z" id="idZwillinge"',
    "LetteringTropical": "Zwillinge, 22. Mai–21. Juni",
    "LetteringSiderial": "Zwillinge (Gemini), 13. Juni–13. Juli"
  },

  "Krebs": {
    "Width": 29.092,
    "SvgPath": 'd="M-2.718 13.904q-3.33 0-5.306-1.733T-10 7.594q0-1.838.902-3.312.901-1.473 2.67-2.41Q-4.66.971-1.835.485.992 0 4.91 0q2.323 0 4.872.381 2.548.382 4.975 1.058t4.335 1.543V5.86q-3.156-1.526-6.918-2.323-3.762-.798-7.264-.798-1.075 0-1.89.052t-1.404.191q1.248.347 2.08 1.578.832 1.23.832 3.034 0 2.843-1.959 4.577t-5.287 1.733M4.182 25q-1.838 0-3.832-.277-1.994-.278-3.918-.694t-3.589-.953T-10 21.983v-2.878q3.155 1.457 6.83 2.289t7.352.832q1.144 0 1.976-.07.832-.069 1.318-.173-1.214-.277-2.063-1.525-.85-1.249-.85-3.086 0-1.907.884-3.312T7.98 11.86t3.831-.798q3.329 0 5.305 1.734 1.977 1.733 1.977 4.577 0 1.837-.885 3.276-.884 1.44-2.652 2.41-1.7.936-4.543 1.44Q8.17 25 4.182 25m-6.9-13.696q1.907 0 3.05-1.006 1.145-1.005 1.145-2.704T.333 4.889t-3.051-1.006q-1.977 0-3.104 1.006t-1.127 2.705 1.162 2.704q1.161 1.006 3.069 1.006m14.528 9.778q1.976 0 3.103-1.023t1.127-2.687-1.11-2.688-3.12-1.022q-1.976 0-3.086 1.022t-1.11 2.688 1.127 2.687 3.069 1.023" id="idKrebs"',
    "LetteringTropical": "Krebs, 22. Juni–22. Juli",
    "LetteringSiderial": "Krebs (Cancer), 14. Juli–12. August"
  },

  "Loewe": {
    "Width": 17.892,
    "StartAngleDeg": 0,
    "EndAngleDeg": 30,
    "SvgPath": 'd="M5.236 25q-1.824 0-2.884-1.153t-1.06-3.192q0-1.234.403-2.737.403-1.502 1.18-3.299.778-1.77 1.167-3.474.39-1.703.39-3.366 0-1.744-.59-3.004T2.231 2.83t-2.334-.684q-1.904 0-3.071 1.26T-4.34 6.895q0 .536.067 1.033t.201.952q1.234.188 2.2.925.965.738 1.515 1.797.55 1.06.55 2.294 0 1.395-.697 2.548-.698 1.154-1.838 1.851t-2.561.697q-1.395 0-2.549-.697t-1.85-1.85-.698-2.55q0-1.126.443-2.091.442-.966 1.247-1.704.805-.737 1.878-1.06-.135-.509-.202-1.032T-6.7 6.921q0-2.012.832-3.568.831-1.556 2.36-2.454Q-1.979 0 .032 0 2.071 0 3.6.952q1.529.953 2.36 2.683.832 1.73.832 4.063 0 1.18-.148 2.388-.147 1.207-.576 2.655-.43 1.449-1.207 3.353-.59 1.422-.886 2.562-.295 1.14-.295 1.972 0 .992.51 1.529t1.341.536q.402 0 .818-.12.416-.121.792-.336l.75 2.039q-.643.375-1.3.55Q5.933 25 5.236 25m-10.14-8.289q.752 0 1.395-.375.644-.376 1.033-1.02.39-.643.39-1.421 0-.751-.39-1.408-.389-.658-1.033-1.033-.643-.376-1.394-.376-.752 0-1.395.39-.644.388-1.033 1.032t-.389 1.395q0 .778.376 1.408.375.63 1.019 1.02.644.388 1.422.388" id="idLoewe"',
    "LetteringTropical": "Löwe, 23. Juli–22. August",
    "LetteringSiderial": "Löwe (Leo), 13. August–12. September"
  },

  "Jungfrau": {
    "Width": 21.212,
    "SvgPath": 'd="M5.476 25q-.514-.433-.933-1.19-.42-.758-.663-1.813-1.001.514-2.03.866-1.027.351-2.083.54v-2.056q1.001-.162 1.948-.5t1.84-.825l-.054-.826q-.027-.419-.027-.879V5.005q0-.865-.216-1.731-.217-.866-.623-1.407-.27.243-.663.744-.392.5-.784 1.11-.393.608-.744 1.217-.352.609-.582 1.123t-.284.811v12.446h-2.192V5.411q0-.893-.189-1.785-.19-.893-.65-1.76-.297.271-.676.758t-.77 1.096q-.393.609-.745 1.218t-.582 1.123-.284.811v12.446h-2.218V5.195q0-.622-.136-1.394-.135-.77-.419-1.731Q-9.567 1.11-10 0h1.759q.378.595.744 1.461.365.866.717 2.03.243-.46.717-1.11.473-.65.987-1.299.514-.65.974-1.082h1.732q.514.676.974 1.677.46 1.002.65 1.813.27-.487.743-1.123.474-.635 1.042-1.271T2.067 0h1.705q1 1.272 1.447 2.49.447 1.217.447 2.57v1.893q.378-.622.987-1.339t1.15-1.123h1.623q.812.947 1.3 2.625.486 1.677.486 3.707 0 1.975-.609 3.8-.608 1.827-1.785 3.396-1.177 1.57-2.936 2.814.216 1.137.676 2.151Q7.018 24 7.911 25Zm.217-6.548q1.082-.974 1.826-2.164t1.123-2.584.379-2.881q0-1.434-.19-2.544t-.595-1.92q-.298.324-.69.824-.392.501-.758 1.056-.365.554-.662 1.055t-.433.852Z" id="idJungfrau"',
    "LetteringTropical": "Jungfrau, 23. August–22. September",
    "LetteringSiderial": "Jungfrau (Virgo), 13. September–12. Oktober"
  },

  "Waage": {
    "Width": 29.957,
    "SvgPath": 'd="M-10 16.774v-2.91h9.231q-1.257-1.04-1.993-2.585T-3.5 8.226q0-2.3 1.132-4.15Q-1.236 2.228.704 1.115T4.978 0Q7.35 0 9.271 1.114q1.922 1.113 3.053 2.963t1.131 4.149q0 1.508-.7 3.017t-2.03 2.622h9.232v2.91H6.523v-3.09q1.185-.395 2.083-1.22.898-.827 1.42-1.905.52-1.077.52-2.263 0-1.58-.736-2.837-.737-1.257-1.994-1.994Q6.56 2.73 4.978 2.73q-1.58 0-2.837.754Q.884 4.24.147 5.496q-.736 1.257-.736 2.801 0 1.186.539 2.281t1.436 1.904 2.048 1.203v3.09zM-10 25v-2.91h29.921V25Z" id="idWaage"',
    "LetteringTropical": "Waage, 23. September–22. Oktober",
    "LetteringSiderial": "Waage (Libra), 13. Oktober–11. November"
  },

  "Skorpion": {
    "Width": 23.766,
    "SvgPath": 'd="m9.545 25 .576-2.248H9.079q-2.001 0-3.194-.836-1.192-.836-1.713-2.604-.52-1.768-.52-4.646V5.07q0-.877-.22-1.754t-.63-1.426q-.275.247-.672.754-.398.507-.795 1.124T.581 5.003t-.59 1.137-.287.823v12.61h-2.22V5.482q0-.905-.192-1.81-.192-.904-.658-1.782-.384.357-.877 1.028-.494.672-.987 1.467-.494.795-.836 1.494-.343.699-.398 1.083v12.61h-2.248V5.262q0-.63-.137-1.412-.137-.78-.425-1.754Q-9.56 1.124-10 0h1.782q.384.603.754 1.48t.726 2.056q.247-.466.726-1.124.48-.658 1.001-1.316.52-.657.987-1.096h1.754q.521.685.987 1.7t.658 1.836q.274-.493.754-1.137.48-.645 1.055-1.289Q1.76.466 2.226 0h1.727q1.014 1.288 1.466 2.522.453 1.233.453 2.604v9.54q0 2.302.315 3.632t1.028 1.877q.713.549 1.891.549h1.015l-.576-2.22 4.221 3.234z" id="idSkorpion"',
    "LetteringTropical": "Skorpion, 23. Oktober–22. November",
    "LetteringSiderial": "Skorpion (Scorpio), 12. November-12. Dezember"
  },

  "Schuetze": {
    "Width": 25.109,
    "SvgPath": 'd="M-8.04 25-10 23.04l7.801-7.8-4.717-4.645 1.923-1.923 4.681 4.644L10.21 2.721H-1.038V0h15.276l.87.798v15.24h-2.793V4.536L1.647 15.276l4.754 4.717-1.923 1.923-4.754-4.717Z" id="idSchuetze"',
    "LetteringTropical": "Schütze, 23. November–20. Dezember",
    "LetteringSiderial": "Schütze (Sagittarius), 13. Dezember-11. Januar"
  },

  "Steinbock": {
    "Width": 23.865,
    "SvgPath": 'd="M-2.525 25v-1.855q1.218 0 2.256-.47 1.039-.471 1.938-1.482.9-1.01 1.703-2.644-.692-1.107-.941-2.464-.25-1.356-.25-2.99V5.537q0-1.19-.262-1.966-.263-.775-.872-1.688-.388.415-.9 1.287t-1.08 2.007-1.107 2.409-.983 2.492-.706 2.228-.263 1.62v5.841h-2.243V9.717q0-1.688-.083-2.906t-.304-1.966q-.388-1.467-1.219-2.104-.83-.637-2.159-.637V0q1.938 0 3.198.803t1.924 2.52.747 4.457v.083q.277-.97.803-2.187.526-1.219 1.163-2.41.637-1.19 1.218-2.076Q-.365.305-.033 0h2.547q.498.61.941 1.495t.72 1.813.277 1.73v7.919q0 1.163.097 2.007t.346 1.37q1.107-1.495 2.2-2.062 1.094-.568 2.396-.568 1.993 0 3.183 1.01t1.19 2.783q0 1.966-1.314 3.073-1.315 1.108-3.585 1.108-1.163 0-2.09-.332-.928-.333-2.008-1.163-.72 1.522-1.855 2.588T.465 24.42t-2.99.581m11.49-5.371q1.3 0 2.048-.581.748-.582.748-1.55 0-.748-.61-1.274-.608-.526-1.633-.526-.636 0-1.26.249-.622.249-1.204.817-.581.567-1.163 1.48.471.554 1.357.97t1.717.415" id="idSteinbock"',
    "LetteringTropical": "Steinbock, 21. Dezember–19. Januar",
    "LetteringSiderial": "Steinbock (Capricornus), 12. Januar-11. Februar"
  },

  "Wassermann": {
    "Width": 35.6,
    "Height": 25.0,
    "SvgPath": 'd="m-9.323 11.924-.984-2.705L.273.24l2.434 6.645L10.474 0l2.645 6.885L20.885 0l4.114 10.895-2.105 1.653-3.136-7.933-7.506 6.686-2.766-6.893-7.67 6.686-2.499-6.34Zm.294 12.453-.984-2.706 10.58-8.98L3 19.338l7.766-6.884 2.645 6.884 7.767-6.884 4.114 10.896L23.189 25l-3.137-7.931-7.506 6.686-2.767-6.894-7.669 6.686-2.499-6.34Z" id="idWassermann"',
    "LetteringTropical": "Wassermann, 20. Januar–18. Februar",
    "LetteringSiderial": "Wassermann (Aquarius), 12. Februar-13. März"
  },

  "Fische": {
    "Width": 23.735,
    "SvgPath": 'd="M-8.901 25q2.163-2.896 3.345-5.692t1.382-5.46H-10v-2.496h5.826q-.233-2.797-1.415-5.626T-8.935 0h2.93q2.163 2.563 3.329 5.393 1.165 2.83 1.364 5.959h6.359Q5.28 8.156 6.428 5.36 7.577 2.563 9.74 0h2.93q-2.164 2.896-3.362 5.742-1.199 2.847-1.399 5.61h5.826v2.496H7.909q.2 2.663 1.399 5.46 1.198 2.796 3.328 5.692H9.74q-2.163-2.53-3.329-5.326-1.165-2.797-1.364-5.826h-6.359q-.2 3.096-1.364 5.892-1.166 2.797-3.33 5.26Z" id="idFische"',
    "LetteringTropical": "Fische, 19. Februar–20. März",
    "LetteringSiderial": "Fische (Pisces), 14. März-12. April"
  }

};
