"use strict";


// Determining the Earth's position for solstices, equinoxes, etc.
function createSpecialDaysList()
{
  let l_ts = new Date();
  let l_tsTmp = null;
  let l_date = null;
  let l_firstDayOfYear = null;
  let l_lastDayOfYear = null;
  let l_nbrOfDaysInYear = 0;
  let l_phiFirstDayOfYearHelioDeg = 0.0;
  let l_phiFirstDayOfYearGeoDeg = 0.0;
  let l_seasonsInfo = null;
  let l_apsisInfo = null;
  let l_specialDayListItem = null;
  let l_astroTime = null;
  let l_longitude = 0.0;    // Earth's polar angle at a given point in time
  let l_diffInSeconds = 0.0
  let l_secondsPerDay = 60 * 60 * 24;
  let l_nbrOfDays = 0;
  let l_phiDegHelio = 0.0;
  let l_phiDegGeo = 0.0;
  let l_htmlStr = "";

  try
  {
    m_specialDayList = new Array();

    l_htmlStr = '<p class="planetPosSpecialDaysHead">Sonnenpositionen zu den Sonnenwenden und Tag/Nachgleichen</p>';
    l_htmlStr += '<table class="planetPosSpecialDays">';

    l_seasonsInfo = Astronomy.Seasons(m_localTimeStamp.getFullYear());

    if (isNullOrUndefined(l_seasonsInfo))
    {
      myDebugPrint("createSpecialDaysList", "l_seasonsInfo in null or undefined");
      return;
    }
    else
    {
      // Summer solstice
      l_specialDayListItem = new SpecialDayListItem();

      l_astroTime   = l_seasonsInfo.jun_solstice.date;
      l_longitude   = Astronomy.EclipticLongitude('Earth', l_astroTime);

      l_specialDayListItem.ItemType          = SpecialDayListItem.SpecialDayType.SOLSTICE_JUNE;
      l_specialDayListItem.ItemIsSeasonDay   = true;
      l_specialDayListItem.ItemTooltip       = "Sommersonnenwende " + l_astroTime.toLocaleString('de-DE');
      l_specialDayListItem.ItemLettering     = "SSW";
      l_specialDayListItem.ItemPolarDegEarth = l_longitude;
      l_specialDayListItem.ItemPolarDegSun   = getSunPolarAngleForSpecialDay(l_astroTime);

      m_specialDayList.push(l_specialDayListItem);

      // data for the html table
      l_htmlStr += getHtmlStringForSpecialDay(l_specialDayListItem, l_astroTime);


      // Winter solstice
      l_specialDayListItem = new SpecialDayListItem();

      l_astroTime = l_seasonsInfo.dec_solstice.date;
      l_longitude = Astronomy.EclipticLongitude('Earth', l_astroTime);

      l_specialDayListItem.ItemType          = SpecialDayListItem.SpecialDayType.SOLSTICE_DECEMBER;
      l_specialDayListItem.ItemIsSeasonDay   = true;
      l_specialDayListItem.ItemTooltip       = "Wintersonnenwende " + l_astroTime.toLocaleString('de-DE');
      l_specialDayListItem.ItemLettering     = "WSW";
      l_specialDayListItem.ItemPolarDegEarth = l_longitude;
      l_specialDayListItem.ItemPolarDegSun   = getSunPolarAngleForSpecialDay(l_astroTime);

      m_specialDayList.push(l_specialDayListItem);

      // data for the html table
      l_htmlStr += getHtmlStringForSpecialDay(l_specialDayListItem, l_astroTime);


      // Vernal equinox (spring point)
      l_specialDayListItem = new SpecialDayListItem();

      l_astroTime = l_seasonsInfo.mar_equinox.date;
      l_longitude = Astronomy.EclipticLongitude('Earth', l_astroTime);

      l_specialDayListItem.ItemType          = SpecialDayListItem.SpecialDayType.EQUINOX_MARCH;
      l_specialDayListItem.ItemIsSeasonDay   = true;
      l_specialDayListItem.ItemTooltip       = "Frühlingspunkt " + l_astroTime.toLocaleString('de-DE');
      l_specialDayListItem.ItemLettering     = "FP";
      l_specialDayListItem.ItemPolarDegEarth = l_longitude;
      l_specialDayListItem.ItemPolarDegSun   = getSunPolarAngleForSpecialDay(l_astroTime);

      m_specialDayList.push(l_specialDayListItem);

      // data for the html table
      l_htmlStr += getHtmlStringForSpecialDay(l_specialDayListItem, l_astroTime);


      // Autumnal equinox (September)
      l_specialDayListItem = new SpecialDayListItem();

      l_astroTime = l_seasonsInfo.sep_equinox.date;
      l_longitude = Astronomy.EclipticLongitude('Earth', l_astroTime);

      l_specialDayListItem.ItemType          = SpecialDayListItem.SpecialDayType.EQUINOX_SEPTEMBER;
      l_specialDayListItem.ItemIsSeasonDay   = true;
      l_specialDayListItem.ItemTooltip       = "TagNachtgleiche Sep " + l_astroTime.toLocaleString('de-DE');
      l_specialDayListItem.ItemLettering     = "TNG";
      l_specialDayListItem.ItemPolarDegEarth = l_longitude;
      l_specialDayListItem.ItemPolarDegSun   = getSunPolarAngleForSpecialDay(l_astroTime);

      m_specialDayList.push(l_specialDayListItem);

      // data for the html table
      l_htmlStr += getHtmlStringForSpecialDay(l_specialDayListItem, l_astroTime);


      // Add the first of the month
      l_firstDayOfYear  = new Date(m_localTimeStamp.getFullYear(), 0, 1);  // Year, month, day
      l_lastDayOfYear   = new Date(m_localTimeStamp.getFullYear(), 11, 31);  // Year, month, day
      l_diffInSeconds   = (l_lastDayOfYear.getTime() - l_firstDayOfYear.getTime()) / 1000;
      l_nbrOfDaysInYear = (l_diffInSeconds / l_secondsPerDay) + 1.0;

      l_phiFirstDayOfYearHelioDeg = Astronomy.EclipticLongitude('Earth', l_firstDayOfYear);
      l_phiFirstDayOfYearGeoDeg   = getSunPolarAngleForSpecialDay(l_firstDayOfYear);

      for (let ll_monthCount = 0; ll_monthCount < 12; ll_monthCount++)
      {
        l_tsTmp = new Date(l_ts.getFullYear(), ll_monthCount, 1);

        // Angle of the day within the circle
        l_nbrOfDays = (l_tsTmp.getTime() - l_firstDayOfYear.getTime()) / 1000 / l_secondsPerDay;

        l_phiDegHelio = (l_nbrOfDays > 0) ? (360.0 / l_nbrOfDaysInYear * l_nbrOfDays) : 0.0;
        l_phiDegGeo = l_phiDegHelio;

        // Polar angle in orbit, relative to the angle for the first day of the year
        l_phiDegHelio += l_phiFirstDayOfYearHelioDeg;
        l_phiDegGeo   += l_phiFirstDayOfYearGeoDeg;

        // Normalize if the angle is > 360 or < 0 degrees
        l_phiDegHelio = Point3D.NormalizeAngleDeg(l_phiDegHelio);
        l_phiDegGeo   = Point3D.NormalizeAngleDeg(l_phiDegGeo);

        l_specialDayListItem = new SpecialDayListItem();

        if (ll_monthCount === 0)
        {
            l_specialDayListItem.ItemType    = SpecialDayListItem.SpecialDayType.EARTH_POS_FIRST_DAY_OF_YEAR;
            l_specialDayListItem.ItemTooltip = "Erster Tag des aktuellen Jahres";
        }
        else
        {
            l_specialDayListItem.ItemType    =  SpecialDayListItem.SpecialDayType.EARTH_POS_FIRST_DAY_OF_MONTH;
            l_specialDayListItem.ItemTooltip = l_tsTmp.toLocaleDateString();
        }

        l_specialDayListItem.ItemIsSeasonDay   = false;
        l_specialDayListItem.ItemLettering     = "";
        l_specialDayListItem.ItemPolarDegEarth = l_phiDegHelio;
        l_specialDayListItem.ItemPolarDegSun   = l_phiDegGeo;

        m_specialDayList.push(l_specialDayListItem);
      }

      // for the table with the data of the sun at the special days
      l_htmlStr += '</table>';
      m_bodyPosSpecialDays = l_htmlStr;


      // Perihelion and aphelion
      l_apsisInfo = Astronomy.SearchPlanetApsis('Earth', l_firstDayOfYear);

      if (isNullOrUndefined(l_apsisInfo))
      {
        myDebugPrint("createSpecialDaysList: ", "l_apsisInfo ist null oder undefined");
        return;
      }

      // myDebugPrint("GetEarthPositionForSpecialDays", "Earth, Kind: " + l_apsisInfo.kind + ", date: " + l_apsisInfo.time.date);

      l_specialDayListItem = new SpecialDayListItem();

      l_longitude = Astronomy.EclipticLongitude('Earth', l_apsisInfo.time.date);

      l_specialDayListItem.ItemType        = (l_apsisInfo.kind === Astronomy.ApsisKind.Pericenter) ? SpecialDayListItem.SpecialDayType.EARTH_POS_PERIHEL : SpecialDayListItem.SpecialDayType.EARTH_POS_APHEL;
      l_specialDayListItem.ItemIsSeasonDay = false;
      l_specialDayListItem.ItemTooltip     = ((l_apsisInfo.kind === Astronomy.ApsisKind.Pericenter) ? "Perigäum, Sonnennächster Punkt " : "Apogäum, Sonnenfernster Punkt ") + l_apsisInfo.time.date.toLocaleString('de-DE');
      l_specialDayListItem.ItemLettering   = "";
      l_specialDayListItem.ItemPolarDegEarth = l_longitude;

      m_specialDayList.push(l_specialDayListItem);

      // Next point
      l_apsisInfo = Astronomy.NextPlanetApsis('Earth', l_apsisInfo);

      if (isNullOrUndefined(l_apsisInfo))
      {
        myDebugPrint("createSpecialDaysList: ", "l_apsisInfo ist null oder undefined");
        return;
      }


      l_specialDayListItem = new SpecialDayListItem();

      l_longitude = Astronomy.EclipticLongitude('Earth', l_apsisInfo.time.date);

      l_specialDayListItem.ItemType          = (l_apsisInfo.kind === Astronomy.ApsisKind.Pericenter) ? SpecialDayListItem.SpecialDayType.EARTH_POS_PERIHEL : SpecialDayListItem.SpecialDayType.EARTH_POS_APHEL;
      l_specialDayListItem.ItemIsSeasonDay   = false;
      l_specialDayListItem.ItemTooltip       = ((l_apsisInfo.kind === Astronomy.ApsisKind.Pericenter) ? "Perigäum, Sonnennächster Punkt " : "Apogäum, Sonnenfernster Punkt ") + l_apsisInfo.time.date.toLocaleString('de-DE');
      l_specialDayListItem.ItemLettering     = "";
      l_specialDayListItem.ItemPolarDegEarth = l_longitude;

      m_specialDayList.push(l_specialDayListItem);

      // myDebugPrint("createSpecialDaysList", ": nbr of items: " + m_specialDayList.length);
    }
  }
  catch (exc)
  {
    myDebugPrint("createSpecialDaysList", exc.message);
  }

} // end of createSpecialDaysList


function getHtmlStringForSpecialDay(p_specialDayListItem, p_date)
{
  let l_returnObj = undefined;
  let l_htmlStr = "";

  try
  {
    // data for the html table
    l_returnObj = m_astronomyData.getSunRiseAndSetInfo(p_date);

    if (isNullOrUndefined(l_returnObj) === false)
    {
      l_htmlStr += '<tr>';
      l_htmlStr += '<td class="specialDaysTd specialDaysBoldBlue">';
      l_htmlStr += p_specialDayListItem.ItemTooltip
      l_htmlStr += '</td>';
      l_htmlStr += '</tr>';

      l_htmlStr += '<tr>';
      l_htmlStr += '<td class="specialDaysTd specialDaysTdIndent">';
      l_htmlStr += l_returnObj.TextFieldSunRise;
      l_htmlStr += '</td>';
      l_htmlStr += '</tr>';

      l_htmlStr += '<tr>';
      l_htmlStr += '<td class="specialDaysTd specialDaysTdIndent">';
      l_htmlStr += l_returnObj.TextFieldSunNoon;
      l_htmlStr += '</td>';
      l_htmlStr += '</tr>';

      l_htmlStr += '<tr>';
      l_htmlStr += '<td class="specialDaysTd specialDaysTdIndent">';
      l_htmlStr += l_returnObj.TextFieldSunSet;
      l_htmlStr += '</td>';
      l_htmlStr += '</tr>';
    }
}
catch (exc)
{
  myDebugPrint("getHtmlStringForSpecialDay", exc.message);
}

return l_htmlStr;

} // end of getHtmlStringForSpecialDay


function getSunPolarAngleForSpecialDay(p_astroTime)
{
  let l_astroVector  = null;
  let l_shperical = null;

  try
  {
    l_astroVector = Astronomy.GeoVector('Sun', p_astroTime, false);
    l_astroVector = Astronomy.RotateVector(Astronomy.Rotation_EQJ_ECT(p_astroTime), l_astroVector);
    l_shperical   = Astronomy.SphereFromVector(l_astroVector);
  }
  catch (exc)
  {
    myDebugPrint("getSunPolarAngleForSpecialDay", exc.message);
  }

  return l_shperical.lon;

} // end of getSunPolarAngleForSpecialDay



// Determining the angle of the line connecting the Earth and the Sun at the time of the
// Sun's highest position at noon. At this time, the observer's longitude is directly
// opposite the Sun—meaning it is to the south. This provides a directional vector
// representing the observer's line of sight toward the Sun. By rotating this vector
// in sync with the Earth's rotation, we can track the direction in which the observer
// is looking. In approximately 24 hours, the vector will once again point toward the Sun.
function calculatePolarAngleAtNoonTime()
{
  let l_date = null;
  let l_astroTimeSunNoon = null;
  let l_observer = undefined;
  let l_hourAngleInfo = undefined;
  let l_astroVectorHelio = undefined;
  let l_astroVectorGeo = undefined;
  let l_shperical    = null;
  let l_tmpBuf = "";
  let l_phiDeg = 0.0;

  try
  {
    // Start of the day
    l_date = new Date(m_localTimeStamp.getFullYear(), m_localTimeStamp.getMonth(), m_localTimeStamp.getDate());

    l_observer = m_astronomyData.getObserver("calculatePolarAngleAtNoonTime");

    if (isNullOrUndefined(l_observer))
    {
      myDebugPrint("calculatePolarAngleAtNoonTime", ", Keine Ortseinträge mit ObserverLatitude und/oder ObserverLongitude vorhanden");
      return;
    }

    l_hourAngleInfo    = Astronomy.SearchHourAngle('Sun', l_observer, 0, l_date, 1);
    l_astroTimeSunNoon = l_hourAngleInfo.time.date;

    l_astroVectorHelio = Astronomy.HelioVector('Earth', l_astroTimeSunNoon);
    l_astroVectorHelio = Astronomy.RotateVector(Astronomy.Rotation_EQJ_ECL(), l_astroVectorHelio);

    // The angle is measured from the vernal equinox
    l_phiDeg = Astronomy.EclipticLongitude('Earth', l_astroTimeSunNoon);

    m_bodyEarthAtNoon = new CelestialBodyListItem('Earth');

    m_bodyEarthAtNoon.ItemBodyName       = BodyListNames[BodyList.indexOf('Earth')];
    m_bodyEarthAtNoon.ItemXinAU          = l_astroVectorHelio.x;
    m_bodyEarthAtNoon.ItemYinAU          = l_astroVectorHelio.y;
    m_bodyEarthAtNoon.ItemZinAU          = l_astroVectorHelio.z;
    m_bodyEarthAtNoon.ItemVectorLengthAU = l_astroVectorHelio.Length();
    m_bodyEarthAtNoon.ItemAstroTime      = l_astroVectorHelio.t.date;
    m_bodyEarthAtNoon.ItemPolarAngleDeg  = l_phiDeg;


    l_astroVectorGeo = Astronomy.GeoVector('Sun', l_astroTimeSunNoon, false);
    l_astroVectorGeo = Astronomy.RotateVector(Astronomy.Rotation_EQJ_ECT(l_astroTimeSunNoon), l_astroVectorGeo);

    l_shperical = Astronomy.SphereFromVector(l_astroVectorGeo);

    m_bodySunAtNoon = new CelestialBodyListItem('Sun');

    m_bodySunAtNoon.ItemBodyName       = BodyListNames[BodyList.indexOf('Sun')];
    m_bodySunAtNoon.ItemXinAU          = l_astroVectorGeo.x;
    m_bodySunAtNoon.ItemYinAU          = l_astroVectorGeo.y;
    m_bodySunAtNoon.ItemZinAU          = l_astroVectorGeo.z;
    m_bodySunAtNoon.ItemVectorLengthAU = l_astroVectorGeo.Length();
    m_bodySunAtNoon.ItemAstroTime      = l_astroVectorGeo.t.date;
    m_bodySunAtNoon.ItemPolarAngleDeg  = l_shperical.lon;

    myDebugPrint("calculatePolarAngleAtNoonTime", ",Zeit: " + l_astroTimeSunNoon.toLocaleString('de-DE') + ", Latitude: " + m_cfgGeneric.ObserverLatitude + ", Longitude" + m_cfgGeneric.ObserverLongitude + ", phiDegEarth: " + m_bodyEarthAtNoon.ItemPolarAngleDeg.toFixed(m_dp) + ", phiDegSun: " + m_bodySunAtNoon.ItemPolarAngleDeg.toFixed(m_dp));
  }
  catch (exc)
  {
    myDebugPrint("calculatePolarAngleAtNoonTime", exc.message);
  }

} // end of calculatePolarAngleAtNoonTime


function createDayList()
{
  let l_htmlStr = "";
  let l_retObjDrawMoon = undefined;
  let l_returnObj = undefined;
  let l_returnObjFormatDate = undefined;
  let l_sunRise = "";
  let l_sunNoon = "";
  let l_sunSet = "";
  let l_moonRiseAndSet = "";
  let l_lettering = "";
  let l_key = "";
  let l_quarter = -1;
  let l_dateToday = undefined;
  let l_dateEnd = undefined;
  let l_date = undefined;

  try
  {
    l_dateToday = new Date(m_localTimeStamp.getFullYear(), m_localTimeStamp.getMonth(), m_localTimeStamp.getDate(), 9, 0, 0);

    l_date = new Date(l_dateToday.getTime() - (m_cfgGeneric.NbrOfDaysBeforeToday * 24 * 60 * 60 * 1000));
    l_dateEnd   = new Date(l_dateToday.getTime() + (21 * 24 * 60 * 60 * 1000));

    // myDebugPrint("createDayList", "DateBase: " + l_dateBase.toLocaleString('de-DE') + ", DateStart: " + l_date.toLocaleString('de-DE') + ", DateEnd: " + l_dateEnd.toLocaleString('de-DE'));


    // Create html table
    l_htmlStr = '<table class="tableDayList">';

    for (let ll_dayCount = 0; ll_dayCount < (m_cfgGeneric.NbrOfDaysBeforeToday + m_cfgGeneric.NbrOfDaysAfterToday); ll_dayCount++)
    {
      l_date = new Date(l_date.getTime() + (24 * 60 * 60 * 1000));
      // myDebugPrint("Date: ", l_date.toLocaleString('de-DE'));

      // Sunrise and sunset times
      l_returnObj = m_astronomyData.getSunRiseAndSetInfo(l_date);

      if (isNullOrUndefined(l_returnObj))
      {
        myDebugPrint("createDayList", "Der Aufruf 'm_astronomyData.GetSunRiseAndSetInfo' ist fehlgeschlagen");
      }
      else
      {
        l_sunRise = l_returnObj.TextFieldSunRise;
        l_sunNoon = l_returnObj.TextFieldSunNoon;
        l_sunSet  = l_returnObj.TextFieldSunSet;
      }


      // Moonrise and moonset times
      l_returnObj = m_astronomyData.getMoonRiseAndSetInfo(l_date);

      if (isNullOrUndefined(l_returnObj))
      {
        myDebugPrint("createDayList", "Der Aufruf 'm_astronomyData.GetMoonRiseAndSetInfo' ist fehlgeschlagen");
      }
      else
      {
        l_moonRiseAndSet = l_returnObj.TextFieldMoonRiseAndSet;
      }


      // Draw and label the Moon symbol
      l_retObjDrawMoon = m_moonPhaseHelio.DrawMoonSymbol(13, 13, 22, l_date);

      if (isNullOrUndefined(l_retObjDrawMoon.SvgString))
      {
        myDebugPrint("createDayList", "DrawMoonSymbol hat keinen Svg-String zurückgegben");
      }
      else
      {
        // Default labeling is the illumination
        l_lettering = l_retObjDrawMoon.Illumination.toFixed(1) + "%";
      }

      // Display new moon or full moon
      if (isNullOrUndefined(m_astronomyData.m_moonPhaseList) === false)
      {
        l_key = l_date.toLocaleDateString('de-DE');

        if (m_astronomyData.m_moonPhaseList.has(l_key))
        {
          l_quarter = m_astronomyData.m_moonPhaseList.get(l_key).Quarter;

          l_lettering  = (l_quarter === 0) ? "Neumond" : "Vollmond";
        }
      }

      // Formatted date
      l_returnObjFormatDate = getFormatedDate(l_date, false, false);


      // Table content
      if (ll_dayCount === (m_cfgGeneric.NbrOfDaysBeforeToday - 1))
      {
        if (l_returnObjFormatDate.WeekDayName === "So")
        {
          l_htmlStr += '<tr class="rowBackground2 rowTopActualDay">';
        }
        else
        {
          l_htmlStr += '<tr class="rowBackground1 rowTopActualDay">';
        }
      }
      else if (l_returnObjFormatDate.WeekDayName === "So")
      {
        l_htmlStr += '<tr class="rowBackground2 rowTopOtherDay">';
      }
      else
      {
        l_htmlStr += '<tr class="rowBackground1 rowTopOtherDay">';
      }
      l_htmlStr += '<td class="DayListR1C1">';
      l_htmlStr += l_returnObjFormatDate.Lettering;
      l_htmlStr += '</td>';

      l_htmlStr += '<td rowspan="2" class="DayListMoonImageCell">';
      l_htmlStr += '<svg class="DayListMoonImage" viewBox="0, 0, 26, 26" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">';
      l_htmlStr += l_retObjDrawMoon.SvgString;
      l_htmlStr += '</svg>';
      l_htmlStr += '</td>';

      l_htmlStr += '<td class="DayListR1C3">';
      l_htmlStr += '&#9728;&#160;';
      l_htmlStr += l_sunRise;
      l_htmlStr += '&#160;&#160;';
      l_htmlStr += l_sunSet;
      l_htmlStr += '</td>';
      l_htmlStr += '</tr>';

      if (ll_dayCount === (m_cfgGeneric.NbrOfDaysBeforeToday - 1))
      {
        if (l_returnObjFormatDate.WeekDayName === "So")
        {
          l_htmlStr += '<tr class="rowBackground2 rowCenterActualDay">';
        }
        else
        {
          l_htmlStr += '<tr class="rowBackground1 rowCenterActualDay">';
        }
      }
      else if (l_returnObjFormatDate.WeekDayName === "So")
      {
        l_htmlStr += '<tr class="rowBackground2 rowCenterOtherDay">';
      }
      else
      {
        l_htmlStr += '<tr class="rowBackground1 rowCenterOtherDay">';
      }
      l_htmlStr += '<td class="DayListR2C1">';
      l_htmlStr += "KW" + l_returnObjFormatDate.IsoWeekNbr;
      l_htmlStr += '</td> ';
      l_htmlStr += '<td>';
      l_htmlStr += '&#9728;&#160;';
      l_htmlStr += l_sunNoon;
      l_htmlStr += '</td>';
      l_htmlStr += '</tr>';

      if (ll_dayCount === (m_cfgGeneric.NbrOfDaysBeforeToday - 1))
      {
        if (l_returnObjFormatDate.WeekDayName === "So")
        {
          l_htmlStr += '<tr class="rowBackground2 rowBottomActualDay">';
        }
        else
        {
          l_htmlStr += '<tr class="rowBackground1 rowBottomActualDay">';
        }
      }
      else if (l_returnObjFormatDate.WeekDayName === "So")
      {
        l_htmlStr += '<tr class="rowBackground2 rowBottomOtherDay">';
      }
      else
      {
        l_htmlStr += '<tr class="rowBackground1 rowBottomOtherDay">';
      }


      if (ll_dayCount === (m_cfgGeneric.NbrOfDaysBeforeToday - 4))
      {
        l_htmlStr += '<td class="DayListR3C1"><a href="#" id="idElementToday"></a></td>';
      }
      else
      {
        l_htmlStr += '<td class="DayListR3C1"></td>';
      }

      l_htmlStr += '<td class="DayListR3C2">';
      l_htmlStr += l_lettering;
      l_htmlStr += '</td>';
      l_htmlStr += '<td>&#x263E;&#160;';
      l_htmlStr += l_moonRiseAndSet;
      l_htmlStr += '</td>';
      l_htmlStr += '</tr>';

      // Row acting as a separator between days
      l_htmlStr += '<tr>';
      l_htmlStr += '<td class="rowSpace"></td>';
      l_htmlStr += '<td></td>';
      l_htmlStr += '<td></td>';
      l_htmlStr += '</tr>';

    } // End of for-loop iterating through the days


    // closing table tag
    l_htmlStr += '</table>';

    m_tableDayList = l_htmlStr;

    // myDebugPrint("createDayList", m_tableDayList);

    m_containerDayList.innerHTML = m_tableDayList;
  }
  catch (exc)
  {
    myDebugPrint("createDayList", exc.message);
  }

} // end of createDayList



function getFormatedDate(p_date, p_withTime, p_withIsoWeek)
{
  let l_text         = "";
  let l_tmp          = "";
  let l_dateArray    = undefined;
  let l_datePart     = "";
  let l_weekDayNames = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
  let l_monthNames   = ["Jan", "Feb", "Mrz", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];
  let l_weekDayName  = "";
  let l_monthName    = "";
  let l_timeZoneName = "";
  let l_isoWeekNbr   = 0;

  try
  {
    l_isoWeekNbr   = undefined;
    l_datePart     = p_date.toLocaleDateString('de-DE');
    // l_datePart     = p_date.toLocaleDateString('en-EN');
    l_weekDayName  = l_weekDayNames[p_date.getDay()];
    l_monthName    = l_monthNames[p_date.getMonth()];
    l_timeZoneName = (new Intl.DateTimeFormat('de-DE', { timeZoneName: 'shortOffset' })).formatToParts(p_date).find(part => part.type === "timeZoneName").value;
    // l_timeZoneName = (new Intl.DateTimeFormat('en-EN', { timeZoneName: 'shortOffset' })).formatToParts(p_date).find(part => part.type === "timeZoneName").value;
    l_isoWeekNbr = getISOWeek(p_date);

    l_dateArray = l_datePart.split(".");

    l_text = l_weekDayName;
    l_text += " ";
    l_text += l_dateArray[0].toString().padStart(2, '0');
    l_text += ". ";
    l_text += l_monthName;
    l_text += " ";
    l_text += l_dateArray[2];
    l_text += ", ";

    if (p_withTime === true)
    {
      l_tmp = p_date.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZoneName: 'shortOffset' });
      l_text += l_tmp.replace("GMT", "");
    }
    else
    {
      l_text += l_timeZoneName;
    }

    if (p_withIsoWeek === true)
    {
      l_text += ", W";
      l_text += l_isoWeekNbr;
    }


    // switch (m_localTimeStamp.getDay())
    // {
    //     case 0:
    //         l_text += " (☼ Sonne)";
    //         break;
    //     case 1:
    //         l_text += " (☾ Mond)";
    //         break;
    //     case 2:
    //         l_text += " (♂ Mars)";
    //         break;
    //     case 3:
    //         l_text += " (☿ Merkur)";
    //         break;
    //     case 4:
    //         l_text += " (♃ Jupiter)";
    //         break;
    //     case 5:
    //         l_text += " (♀ Venus)";
    //         break;
    //     case 6:
    //         l_text += " (♄ Saturn)";
    //         break;
    //     default:
    //         break;
    // }
  }
  catch (exc)
  {
    myDebugPrint("getFormatedDate", exc.message);
  }

  return {
    "Lettering"  :  l_text,
    "WeekDayName":  l_weekDayName,
    "MonthName":    l_monthName,
    "TimeZoneName": l_timeZoneName,
    "IsoWeekNbr":   l_isoWeekNbr
  };

} // end of getFormatedDate


// AI generated function: model=gpt-5
function getISOWeek(p_date)
{
  let l_date = undefined;
  let l_dayNum = undefined;
  let l_yearStart = undefined;

  try
  {
    l_date = new Date(Date.UTC(p_date.getFullYear(), p_date.getMonth(), p_date.getDate()));

    // Set to Thursday: current day + 4 - day of the week (Sunday = 7)
    l_dayNum = l_date.getUTCDay() || 7;

    l_date.setUTCDate(l_date.getUTCDate() + 4 - l_dayNum);

    // Beginning of the year
    l_yearStart = new Date(Date.UTC(l_date.getUTCFullYear(), 0, 1));
  }
  catch (exc)
  {
    myDebugPrint("getISOWeek", exc.message);
  }

  // Calculate the difference in weeks
  return Math.ceil((((l_date - l_yearStart) / 86400000) + 1) / 7);

} // end of getISOWeek



// --- helio textfield functions ----------------------------------------------

function setTextfieldsSun()
{
  let l_returnObj = undefined;
  let l_element = undefined;

  try
  {
    l_returnObj = m_astronomyData.getSunRiseAndSetInfo(m_localTimeStamp);

    if (isNullOrUndefined(l_returnObj))
    {
      myDebugPrint("setTextfieldsSun", "Der Aufruf 'm_astronomyData.GetSunRiseAndSetInfo' ist fehlgeschlagen");
    }
    else
    {
      l_element = document.getElementById("idLabelRow1Col1");

      if (isNullOrUndefined(l_element) === false)
      {
        l_element.innerHTML = l_returnObj.TextFieldSunRise;
      }


      l_element = document.getElementById("idLabelRow1Col2");

      if (isNullOrUndefined(l_element) === false)
      {
        l_element.innerHTML = l_returnObj.TextFieldSunNoon;
      }

      l_element = document.getElementById("idLabelRow1Col3");

      if (isNullOrUndefined(l_element) === false)
      {
        l_element.innerHTML = l_returnObj.TextFieldSunSet;
      }
    }
  }
  catch (exc)
  {
    myDebugPrint("setTextfieldsSun", exc.message);
  }

} // end of setTextfieldsSun


function setTextFieldsEarth()
{
  let l_bodyListItem = undefined;
  let l_element = undefined;
  let l_actualDistance = 0;
  let l_distance = "-";
  let l_distanceInOrDecreaseIndikator = "";

  try
  {
    l_bodyListItem = m_helioBodyDict.get('Earth');

    l_element = document.getElementById("idLabelRow2Col1");

    if (isNullOrUndefined(l_element) === false)
    {
      l_element.innerHTML = "Standort zur Sonne: " + (new SexagesimalAngle(m_deltaPhiDegAtNoon)).ToStringDegMin(false);
    }

    l_element = document.getElementById("idLabelRow2Col2");

    if (isNullOrUndefined(l_element) === false)
    {
      l_element.innerHTML = "Polarwinkel: " + (new SexagesimalAngle(l_bodyListItem.ItemPolarAngleDeg)).ToStringDegMin(false);
    }


    // Distance from Earth

    l_actualDistance = l_bodyListItem.ItemVectorLengthKM;

    if (l_actualDistance < m_earthDistanceLast)
    {
        l_distanceInOrDecreaseIndikator = "↓";
    }
    else if (l_actualDistance > m_earthDistanceLast)
    {
        l_distanceInOrDecreaseIndikator = "↑";
    }

    m_earthDistanceLast = l_actualDistance;

    l_element = document.getElementById("idLabelRow2Col3");

    if (isNullOrUndefined(l_element) === false)
    {
      l_element.innerHTML = "Entfernung: " + l_distanceInOrDecreaseIndikator + l_bodyListItem.ItemVectorLengthKM.toFixed(0) + " km";
    }

  }
  catch (exc)
  {
    myDebugPrint("setTextfieldsMoon", exc.message);
  }

} // end of setTextfieldsMoon


function setTextfieldsMoon(p_setField1, p_setField2, p_setField3)
{
  let l_returnObj = undefined;
  let l_element = undefined;

  try
  {
    l_returnObj = m_astronomyData.getMoonIlluminationAndAngle(m_localTimeStamp, "Beleuchtung");

    if (isNullOrUndefined(l_returnObj))
    {
      myDebugPrint("setTextfieldsMoon", "Der Aufruf 'm_astronomyData.GetMoonIlluminationAndAngle' ist fehlgeschlagen");
    }
    else
    {
      if (p_setField1)
      {
        l_element = document.getElementById("idLabelRow3Col1");

        if (isNullOrUndefined(l_element) === false)
        {
          l_element.innerHTML = l_returnObj.TextFieldMoonIllumination;
        }
      }

      if (p_setField2)
      {
        l_element = document.getElementById("idLabelRow3Col2");

        if (isNullOrUndefined(l_element) === false)
        {
          l_element.innerHTML = l_returnObj.TextFieldMoonPosition;
        }
      }
    }


    if (p_setField3)
    {
      l_returnObj = m_astronomyData.getMoonRiseAndSetInfo(m_localTimeStamp);

      if (isNullOrUndefined(l_returnObj))
      {
        myDebugPrint("setTextfieldsMoon", "Der Aufruf 'm_astronomyData.GetMoonRiseAndSetInfo' ist fehlgeschlagen");
      }
      else
      {
        l_element = document.getElementById("idLabelRow3Col3");

        if (isNullOrUndefined(l_element) === false)
        {
          l_element.innerHTML = l_returnObj.TextFieldMoonRiseAndSet;
        }
      }
    }
  }
  catch (exc)
  {
    myDebugPrint("setTextfieldsMoon", exc.message);
  }

} // end of setTextfieldsMoon




// --- planet info functions --------------------------------------------------

function getPlanetProperties(p_body)
{
  let l_htmlStr = "";
  let l_element = undefined;
  let l_data = new Array();

  try
  {
    if (p_body === "Sun")
    {
      l_data = bodyPropertiesSun;
    }
    else if (p_body === "Mercury")
    {
      l_data = bodyPropertiesMercury;
    }
    else if (p_body === "Venus")
    {
      l_data = bodyPropertiesVenus;
    }
    else if (p_body === "Earth")
    {
      l_data = bodyPropertiesEarth;
    }
    else if (p_body === "Moon")
    {
      l_data = bodyPropertiesMoon;
    }
    else if (p_body === "Mars")
    {
      l_data = bodyPropertiesMars;
    }
    else if (p_body === "Jupiter")
    {
      l_data = bodyPropertiesJupiter;
    }
    else if (p_body === "Saturn")
    {
      l_data = bodyPropertiesSaturn;
    }
    else if (p_body === "Uranus")
    {
      l_data = bodyPropertiesUranus;
    }
    else if (p_body === "Neptune")
    {
      l_data = bodyPropertiesNeptune;
    }
    else if (p_body === "Pluto")
    {
      l_data = bodyPropertiesPluto;
    }

    if (l_data.length > 0)
    {
      l_htmlStr = '<table class="planetPosTable">';

      for (let ll_count = 0; ll_count < l_data.length; ll_count++)
      {
        l_htmlStr += ' <tr  class="planetPosTableRow">';
        l_htmlStr += '  <td class="planetPosTableData planetPosTableAlignLeft">';
        l_htmlStr += l_data[ll_count][0];
        l_htmlStr += '</td>';
        l_htmlStr += ' <td class="planetPosTableData">';
        l_htmlStr += l_data[ll_count][1];
        l_htmlStr += '</td>';
        l_htmlStr += ' </tr>';
      }

      l_htmlStr += '</table>';
    }
    else
    {
      l_htmlStr = '<p class="planetPosTableErrorMsg">Es sind keine Daten für den Himmelskörper vorhanden</p>';
    }

    m_infoDiv.innerHTML = l_htmlStr;
  }
  catch (exc)
  {
    myDebugPrint("getPlanetProperties", exc.message);
  }

} // end of getPlanetProperties


// function is currently not used
// The update function is called by the main timer every minute; it updates the positions
// of the innermost planets, the position of the Moon, and the line representing the line of sight.
// Changes in the positions of the outer planets are not taken into account, as they would be
// too small to be perceptible.
// Every hour, the function RecalculateAndRedraw() is called instead of UpdatePlanetPositions()
// in order to redraw everything.
function updatePlanetPositions()
{
  let l_bodies = [ 'Mercury', 'Venus', 'Moon' ];
  let l_pointPlanet  = null;
  let l_bodyListItem = null;
  let l_body         = "";
  let l_distance     = 0.0;
  let l_element      = null;

  try
  {
    if ((isNullOrUndefined(m_helioBodyDict) || m_helioBodyDict.size === 0) || (isNullOrUndefined(m_geoBodyDict) || m_geoBodyDict.size === 0))
    {
      m_dialogMsg.style.backgroundColor = m_cfgGeneric.ColorBackgroundMsgError;
      m_dialogMsgLettering1.innerHTML = "updatePlanetPositions m_celestialBodyDict ist leer";
      m_dialogMsgLettering2.innerHTML = "";
      m_dialogMsg.showModal();

      return;
    }

    myDebugPrint("\nUpdatePlanetPositions", "");

    for (let ll_count = 0; ll_count < l_bodies.length; ll_count += 1)
    {
      if (m_svgContent === SvgContent.SVG_HELIO)
      {
        l_bodyListItem = m_helioBodyDict.get(l_bodies[ll_count]);
      }
      else if (m_svgContent === SvgContent.SVG_GEO)
      {
        l_bodyListItem = m_geoBodyDict.get(l_bodies[ll_count]);
      }

      l_body     = l_bodyListItem.ItemBody;
      l_distance = l_bodyListItem.ItemNonScaleDistance;

      l_pointPlanet = new Point3D("PlanetCenter");
      l_pointPlanet.initPointFromPolar(Point3D.PolarAngleType.DEGREE, l_bodyListItem.ItemPolarAngleDeg, l_distance, 0);
      l_pointPlanet.Transform();

      myDebugPrint("   ", "body: " + l_body + ", distance: " + l_distance);


      l_element = document.getElementById(celestialBodyData[l_body].IdBody);

      if (isNullOrUndefined(l_element) === false)
      {
        if (l_body === 'Moon')
        {
          getDrawingMoon(true, (m_svgContent === SvgContent.SVG_HELIO));
        }
        else
        {
          if (l_element.hasAttribute('x'))
          {
            l_element.setAttribute("x", l_pointPlanet.TXfixStr);
            l_element.setAttribute("y", l_pointPlanet.TYfixStr);
            myDebugPrint("   ", "x: " + l_pointPlanet.TXfixStr + ", y: " + l_pointPlanet.TYfixStr);
          }
          else if (l_element.hasAttribute('cx'))
          {
            l_element.setAttribute("cx", l_pointPlanet.TXfixStr);
            l_element.setAttribute("cy", l_pointPlanet.TYfixStr);
            myDebugPrint("   ", "cx: " + l_pointPlanet.TXfixStr + ", cy: " + l_pointPlanet.TYfixStr);
          }
        }
      }

    } // end of loop

    // Updating the line representing the observer's line of sight toward the Sun
    getDrawingObserverViewDirectionLine(true, (m_svgContent === SvgContent.SVG_HELIO));
  }
  catch (exc)
  {
    myDebugPrint("UpdatePlanetPositions", exc.message);
  }

} // end of UpdatePlanetPositions


function getSolarEclipse()
{
  let l_observer = undefined;
  let l_localSolarEclipseInfo = undefined;
  let l_eclipseEvent = undefined;
  let l_returnObjFormatDate = undefined;
  let l_lastPeakDate = undefined;
  let l_htmlStr = "";
  let l_lettering = "";
  // let l_ts = new Date(2026, 0, 1, 0, 0, 0);

  try
  {
    l_observer = m_astronomyData.getObserver("getSolarEclipse");

    if (isNullOrUndefined(l_observer))
    {
      return "Keine Ortseinträge mit Observer-Latitude und/oder Observer-Longitude vorhanden";
    }


    // Enum EclipseKind
    // 0 = None = No eclipse found
    // 1 = Penumbral = A penumbral lunar eclipse. (Never used for a solar eclipse. Refers to the outer, lighter part of a shadow where light is only partially blocked, such as a penumbral lunar eclipse or the outer fringe of a sunspot.)
    // 2 = Partial = A partial lunar/solar eclipse,
    // 3 = Annular = A solar eclipse in which the entire Moon is visible against the Sun, but the Sun appears as a ring around the Moon. (Never used for a lunar eclipse.)
    // 4 = Total = A total lunar/solar eclipse

    // list the next three solar eclipses, if any
    for (let ll_count = 1; ll_count <= 3; ll_count++)
    {
      if (ll_count === 1)
      {
        l_localSolarEclipseInfo = Astronomy.SearchLocalSolarEclipse(m_localTimeStamp, l_observer);

        if (isNullOrUndefined(l_localSolarEclipseInfo))
        {
          return "Der Aufruf Astronomy.SearchLocalSolarEclipse hat kein Ergebnis zurückgegben";
        }
      }
      else
      {
        l_localSolarEclipseInfo = Astronomy.NextLocalSolarEclipse(l_lastPeakDate, l_observer);

        if (isNullOrUndefined(l_localSolarEclipseInfo))
        {
          return "Der Aufruf Astronomy.NextLocalSolarEclipse hat kein Ergebnis zurückgegben";
        }
      }


      // myDebugPrint("getSolarEclipse", "kind: " + l_localSolarEclipseInfo.kind);

      if (l_localSolarEclipseInfo.kind === Astronomy.EclipseKind.Partial || l_localSolarEclipseInfo.kind === Astronomy.EclipseKind.Annular || l_localSolarEclipseInfo.kind === Astronomy.EclipseKind.Total)
      {
        // myDebugPrint("getSolarEclipse", "is partial, annular or total");

        l_htmlStr += '<table class="sunEclipse">';

        for (let ll_eclipseEventCount = 1; ll_eclipseEventCount <= 5; ll_eclipseEventCount++)
        {
          switch (ll_eclipseEventCount)
          {
            case 1:

              if (isNullOrUndefined(l_localSolarEclipseInfo.partial_begin))
              {
                myDebugPrint("getSolarEclipse", "partial_begin ist null oder undefined");
                continue;
              }

              l_eclipseEvent = l_localSolarEclipseInfo.partial_begin;
              l_returnObjFormatDate = getFormatedDate(l_eclipseEvent.time.date, false, false);
              l_lettering = "Beginn um";
              // myDebugPrint("", "partial_begin: " + l_returnObjFormatDate.Lettering + ", altitude: " + l_eclipseEvent.altitude);

              l_htmlStr += '<p class="sunEclipseHeading">'
              l_htmlStr += (l_localSolarEclipseInfo.kind === Astronomy.EclipseKind.Partial) ? "Partielle" : (l_localSolarEclipseInfo.kind === Astronomy.EclipseKind.Annular) ? "Ringförmige" : "Totale";
              l_htmlStr += ' Sonnenfinsternis am ';
              l_htmlStr += l_returnObjFormatDate.Lettering;
              l_htmlStr += ', max. Abdeckung ';
              l_htmlStr += (l_localSolarEclipseInfo.obscuration * 100).toFixed(1) + " %";
              l_htmlStr += '</p>';

              break;

            case 2:

              if (isNullOrUndefined(l_localSolarEclipseInfo.total_begin))
              {
                continue;
              }

              l_eclipseEvent = l_localSolarEclipseInfo.total_begin;
              l_returnObjFormatDate = getFormatedDate(l_eclipseEvent.time.date, true, false);
              l_lettering = "Beginn um";
              // myDebugPrint("", "total_begin: " + l_returnObjFormatDate.Lettering + ", altitude: " + l_eclipseEvent.altitude);

              break;

            case 3:

              if (isNullOrUndefined(l_localSolarEclipseInfo.peak))
              {
                continue;
              }

              l_eclipseEvent = l_localSolarEclipseInfo.peak;
              l_lastPeakDate = l_eclipseEvent.time.date;
              l_returnObjFormatDate = getFormatedDate(l_eclipseEvent.time.date, true, false);
              l_lettering = "Maximum um";
              // myDebugPrint("", "peak: " + l_returnObjFormatDate.Lettering + ", altitude: " + l_eclipseEvent.altitude);

              break;

            case 4:

              if (isNullOrUndefined(l_localSolarEclipseInfo.total_end))
              {
                continue;
              }

              l_eclipseEvent = l_localSolarEclipseInfo.total_end;
              l_returnObjFormatDate = getFormatedDate(l_eclipseEvent.time.date, true, false);
              l_lettering = "Ende um";
              // myDebugPrint("", "total_end: " + l_returnObjFormatDate.Lettering + ", altitude: " + l_eclipseEvent.altitude);

              break;

            case 5:

              if (isNullOrUndefined(l_localSolarEclipseInfo.partial_end))
              {
                continue;
              }

              l_eclipseEvent = l_localSolarEclipseInfo.partial_end;
              l_returnObjFormatDate = getFormatedDate(l_eclipseEvent.time.date, true, false);
              l_lettering = "Ende um";
              // myDebugPrint("", "partial_end: " + l_returnObjFormatDate.Lettering + ", altitude: " + l_eclipseEvent.altitude);

              break;

              default:
                break;
          }

          l_htmlStr += '<tr class="sunEclipseRow">';
          l_htmlStr += ' <td class="sunEclipseCol">';
          l_htmlStr += l_lettering;
          l_htmlStr += '</td> ';

          l_returnObjFormatDate = getFormatedDate(l_eclipseEvent.time.date, true, false);
          l_htmlStr += ' <td class="sunEclipseCol">';
          l_htmlStr += l_returnObjFormatDate.Lettering;
          l_htmlStr += '</td>';

          l_htmlStr += ' <td class="sunEclipseCol">';
          l_htmlStr += 'Altitude: ' + l_eclipseEvent.altitude.toFixed(1) + '°';
          l_htmlStr += '</td>';

          l_htmlStr += '</tr>';
        }

        l_htmlStr += '</table>';
      }
    }
  }
  catch (exc)
  {
    myDebugPrint("getSolarEclipse", exc.message);
  }

  return l_htmlStr;

} // end of getSolarEclipse
