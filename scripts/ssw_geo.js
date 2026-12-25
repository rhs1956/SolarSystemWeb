"use strict";


// Entry point, called, for example, from ssw_main.js
function recalculateAndRedrawGeo(p_recalculatePositions, p_redraw)
{
    try
    {
      if (p_recalculatePositions)
      {
        // Position of the planets relative to Earth
        getBodyPositionsGeo(m_localTimeStamp);

        // Recalculate non-scale-accurate planetary distances and required space
        calculateNonScaleDistancesGeo();
      }

      if (p_redraw)
      {
        // Recalculate required space
        calculateDrawingDimensionGeo();

        // redraw the solar system
        drawSolarSystemGeo();
      }
    }
    catch (exc)
    {
      myDebugPrint("recalculateAndRedrawGeo", exc.message);
    }

}   // end of recalculateAndRedrawGeo



function getBodyPositionsGeo(p_ts)
{
  let l_bodyListItem = null;
  let l_astroVector  = null;
  let l_shperical    = null;
  let l_phiDeg                = 0.0;
  let l_phiArc                = 0.0;
  let l_tmpBuf                = "";

  try
  {
    m_geoBodyDict.clear();
    m_geoBodyArray = new Array();

    // p_ts = new Date(1956, 3, 20, 0, 30, 0);

    for (let ll_body of BodyList)
    {
      if (ll_body !== 'Earth')
      {
        l_astroVector = Astronomy.GeoVector(ll_body, p_ts, false);
        l_astroVector = Astronomy.RotateVector(Astronomy.Rotation_EQJ_ECT(p_ts), l_astroVector);


        if (isNullOrUndefined(l_astroVector) === false)
        {
          l_bodyListItem = new CelestialBodyListItem(ll_body);

          l_bodyListItem.ItemBodyName       = BodyListNames[BodyList.indexOf(ll_body)];
          l_bodyListItem.ItemXinAU          = l_astroVector.x;
          l_bodyListItem.ItemYinAU          = l_astroVector.y;
          l_bodyListItem.ItemZinAU          = l_astroVector.z;
          l_bodyListItem.ItemVectorLengthAU = l_astroVector.Length();
          l_bodyListItem.ItemAstroTime      = l_astroVector.t.date;

          // l_shperical = Astronomy.HorizonFromVector(l_astroVector, "normal");
          // l_celestialBodyListItem.ItemPolarAngleDeg = l_shperical.lon;

          l_shperical = Astronomy.SphereFromVector(l_astroVector);
          l_bodyListItem.ItemPolarAngleDeg = l_shperical.lon;

          if (ll_body === 'Jupiter' || ll_body === 'Saturn' || ll_body === 'Uranus' || ll_body === 'Neptune' || ll_body === 'Pluto')
          {
              l_bodyListItem.ItemBodyIsOuterPlanet = true;
          }

          m_geoBodyDict.set(ll_body, l_bodyListItem);
          m_geoBodyArray.push(l_bodyListItem);

          // l_tmpBuf = "body: " + ll_body + ", phi: " + l_bodyListItem.ItemPolarAngleDeg.toFixed(m_dp);
          // myDebugPrint(l_tmpBuf, "");
        }
      }
    }

    myDebugPrint("GetBodyPositionsGeo", ": nbr of items: " + m_geoBodyDict.size);

    // let l_nodeEventInfo = undefined;
    // l_nodeEventInfo = Astronomy.SearchMoonNode(m_localTimeStamp);
    // myDebugPrint("GetBodyPositionsGeo", "l_nodeEventInfo1, : kind: " + l_nodeEventInfo.kind + ", time: " + l_nodeEventInfo.time);
    // l_nodeEventInfo = Astronomy.NextMoonNode(l_nodeEventInfo);
    // myDebugPrint("GetBodyPositionsGeo", "l_nodeEventInfo2, : kind: " + l_nodeEventInfo.kind + ", time: " + l_nodeEventInfo.time);
    // // NodeEventKind[NodeEventKind["Invalid"] = 0] = "Invalid";
    // // NodeEventKind[NodeEventKind["Ascending"] = 1] = "Ascending";
    // // NodeEventKind[NodeEventKind["Descending"] = -1] = "Descending";

    // Create html tables
    createBodyPositionTableGeo();
    CreateBodyPositionInnerTableGeo();
  }
  catch (exc)
  {
    myDebugPrint("GetBodyPositionsGeo", exc.message);
  }

} // end of GetBodyPositionsGeo


function createBodyPositionTableGeo()
{
  let l_htmlStr = "";
  let l_phiDeg = 0.0;
  let l_signNumber = 0;
  let l_angle = 0.0;
  let l_symbolKey = "";
  let l_symbolName = "";
  let l_svgStrSymbols = "";
  let l_bodyListItem       = undefined;
  let l_sortedBodyItemList = undefined;

  try
  {
    l_htmlStr = '<table class="planetPosTable">';
    l_htmlStr += ' <tr>';
    l_htmlStr += ' <th class="planetPosTableHead">Planet</th>';
    l_htmlStr += ' <th class="planetPosTableHead">Polarwinkel</th>';
    l_htmlStr += ' <th class="planetPosTableHead">Entfernung [km]</th>';
    l_htmlStr += ' <th class="planetPosTableHead">Grad im Sternz.</th>';
    l_htmlStr += ' <th class="planetPosTableHead">Sternzeichen</th>';
    l_htmlStr += ' <th class="planetPosTableHead">Symbol</th>';
    l_htmlStr += '  </tr>';

    l_sortedBodyItemList = m_geoBodyArray.sort(function (a, b) { return a.ItemPlanetDistanceKM - b.ItemPlanetDistanceKM; });

    for (let ll_index = 0; ll_index < l_sortedBodyItemList.length; ll_index++)
    {
      l_bodyListItem = l_sortedBodyItemList[ll_index];

      l_svgStrSymbols = '<svg width="40" height="20" viewBox="0, 0, 40, 20" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">';

      if (l_bodyListItem.ItemBody !== 'Earth')
      {
        if (m_cfgHelio.IsZodiacTropical)
        {
            l_phiDeg = l_bodyListItem.ItemPolarAngleDeg;
        }
        else  // Sidereal
        {
            l_phiDeg = l_bodyListItem.ItemPolarAngleDeg + m_cfgHelio.Ayanamsha;
        }

        // Normalize if the angle is > 360 or < 0 degrees
        l_phiDeg = Point3D.NormalizeAngleDeg(l_phiDeg);

        // Determine the zodiac sign using the "reference zodiac" (fixed 30-degree segments starting from the zero-point angle of Aries (Widder))
        l_signNumber = Math.trunc(l_phiDeg / 30.0);  // Convert to an integer

        // The remaining angle within the next zodiac sign
        l_angle = l_phiDeg - (30.0 * l_signNumber);

        l_symbolKey  = zodiacSymbolNames[l_signNumber].Key;
        l_symbolName = zodiacSymbolNames[l_signNumber].Name;

        // myDebugPrint("SetBodyInfoTextFields", "body: " + l_body + ", sign: " + l_symbolName + ", index: " + l_signNumber + ", phi: " + l_phiDeg.toFixed(2) + ", phiInSign: " + (new SexagesimalAngle(l_angle)).ToStringDegMin(false));


        l_svgStrSymbols += '<g transform="translate(10 8) ';
        l_svgStrSymbols += 'scale(0.5) ';

        l_svgStrSymbols += '"><path ';
        l_svgStrSymbols += zodiacSymbolData[l_symbolKey].SvgPath;
        l_svgStrSymbols += '></path>';
        l_svgStrSymbols += '</g> ';
        l_svgStrSymbols += '</svg> ';

        // myDebugPrint("CreateBodyPositionTableGeo", l_svgStrSymbols);

        l_htmlStr += ' <tr class="planetPosTableRow">';
        l_htmlStr += '  <td class="planetPosTableData planetPosTableAlignLeft">';
        l_htmlStr += l_bodyListItem.ItemBodyName;
        l_htmlStr += '  </td >';

        l_htmlStr += '  <td class="planetPosTableData">';
        l_htmlStr += (new SexagesimalAngle(l_phiDeg)).ToStringDegMin(false);
        l_htmlStr += '  </td >';

        l_htmlStr += '  <td class="planetPosTableData">';
        l_htmlStr += new Intl.NumberFormat("de", { maximumFractionDigits: 1, }).format(l_bodyListItem.ItemPlanetDistanceKM);
        l_htmlStr += '  </td >';

        l_htmlStr += '  <td class="planetPosTableData">';
        l_htmlStr += (new SexagesimalAngle(l_angle)).ToStringDegMin(false);
        l_htmlStr += '  </td >';

        l_htmlStr += '  <td class="planetPosTableData">';
        l_htmlStr += l_symbolName;
        l_htmlStr += '  </td >';

        l_htmlStr += '  <td class="planetPosTableData">';
        l_htmlStr += l_svgStrSymbols;
        l_htmlStr += '  </td >';
      }
    }

    l_htmlStr += '</table>';

    m_bodyPosTableGeo = l_htmlStr;
  }
  catch (exc)
  {
    myDebugPrint("CreateBodyPositionTableGeo", exc.message);
  }

} // end of CreateBodyPositionTableGeo



function CreateBodyPositionInnerTableGeo()
{
  let l_htmlStr = "";
  let l_phiDeg = 0.0;
  let l_signNumber = 0;
  let l_angle = 0.0;
  let l_symbolKey = "";
  let l_svgStrSymbols = "";
  let l_bodyListItem       = undefined;
  let l_sortedBodyItemList = undefined;

  try
  {
    l_htmlStr = '<table class="innerPlanetPosTable">';

    l_sortedBodyItemList = m_geoBodyArray.sort(function (a, b) { return a.ItemPlanetDistanceKM - b.ItemPlanetDistanceKM; });

    for (let ll_index = 0; ll_index < l_sortedBodyItemList.length; ll_index++)
    {
      l_bodyListItem = l_sortedBodyItemList[ll_index];

      l_svgStrSymbols = '<svg width="14" height="13" viewBox="0, 0, 14, 13" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">';

      if (l_bodyListItem.ItemBody !== 'Earth')
      {
        if (m_cfgHelio.IsZodiacTropical)
        {
            l_phiDeg = l_bodyListItem.ItemPolarAngleDeg;
        }
        else  // Sidereal
        {
            l_phiDeg = l_bodyListItem.ItemPolarAngleDeg + m_cfgHelio.Ayanamsha;
        }

        // Normalize if the angle is > 360 or < 0 degrees
        l_phiDeg = Point3D.NormalizeAngleDeg(l_phiDeg);

        // Determine the zodiac sign using the "reference zodiac" (fixed 30-degree segments starting from the zero-point angle of Aries (Widder))
        l_signNumber = Math.trunc(l_phiDeg / 30.0);  // Convert to an integer

        // The remaining angle within the next zodiac sign
        l_angle = l_phiDeg - (30.0 * l_signNumber);
        l_symbolKey  = zodiacSymbolNames[l_signNumber].Key;

        l_svgStrSymbols += '<g transform="translate(4 5) ';
        l_svgStrSymbols += 'scale(0.35) ';

        l_svgStrSymbols += '"><path ';
        l_svgStrSymbols += zodiacSymbolData[l_symbolKey].SvgPath;
        l_svgStrSymbols += '></path>';
        l_svgStrSymbols += '</g> ';
        l_svgStrSymbols += '</svg> ';

        l_htmlStr += ' <tr>';
        l_htmlStr += '  <td class="innerPlanetPosTableDataNoRightBorder">';
        l_htmlStr += (isBodyBelowHorizon(l_bodyListItem.ItemBody)) ? '&#8226;' : '';
        l_htmlStr += '  </td >';

        l_htmlStr += '  <td class="innerPlanetPosTableData">';
        l_htmlStr += l_bodyListItem.ItemBodyName;
        l_htmlStr += '  </td >';

        l_htmlStr += '  <td class="innerPlanetPosTableData">';
        l_htmlStr += (new SexagesimalAngle(l_angle)).ToStringDegMin(false);
        l_htmlStr += '  </td >';

        l_htmlStr += '  <td class="innerPlanetPosTableData">';
        l_htmlStr += l_svgStrSymbols;
        l_htmlStr += '  </td >';
      }
    }

    l_htmlStr += '</table>';

    m_bodyPosInnerTableGeo = l_htmlStr;
  }
  catch (exc)
  {
    myDebugPrint("CreateBodyPositionInnerTableGeo", exc.message);
  }

} // end of CreateBodyPositionInnerTableGeo


function calculateNonScaleDistancesGeo()
{
  let l_bodyListItem       = undefined;
  let l_sortedBodyItemList = undefined;
  let l_distance   = 0;
  let l_nonScaleDistance   = 0;
  let l_lastPlanetDistance = 0;

  try
  {
    l_sortedBodyItemList = m_geoBodyArray.sort(function(a, b) { return a.ItemPlanetDistanceKM - b.ItemPlanetDistanceKM; });

    if (isNullOrUndefined(l_sortedBodyItemList) == false)
    {
      for (let ll_index = 0; ll_index < l_sortedBodyItemList.length; ll_index++)
      {
        l_bodyListItem = l_sortedBodyItemList[ll_index];

        // myDebugPrint("Body", l_bodyListItem.ItemBodyName + ", distance: " + l_bodyListItem.ItemPlanetDistanceKM.toFixed(2));

        if ((l_bodyListItem.ItemBody !== 'Earth') && (l_bodyListItem.ItemBody !== 'Moon'))  // Earth and Moon can be excluded
        {
          l_nonScaleDistance = (l_bodyListItem.ItemBodyIsOuterPlanet) ? (l_lastPlanetDistance + m_cfgGeo.SysNonScaleEquiDistanceOuter) : l_bodyListItem.ItemPlanetDistanceKM / m_cfgHelio.Scale;

          if (l_bodyListItem.ItemBody === 'Jupiter')
          {
            l_nonScaleDistance += m_outerPlanetDistGeo;  // Additional spacing
          }

          l_bodyListItem.ItemNonScaleDistance = l_nonScaleDistance;
          l_lastPlanetDistance = l_nonScaleDistance;

          // Calculate x and y coordinates based on the defined distance (planet to Earth) and the polar angle
          l_bodyListItem.ItemNonScaleX = Math.cos(l_bodyListItem.ItemPolarAngleArc) * l_nonScaleDistance;
          l_bodyListItem.ItemNonScaleY = Math.sin(l_bodyListItem.ItemPolarAngleArc) * l_nonScaleDistance;

          // myDebugPrint("Body", l_bodyListItem.ItemBodyName + ", Dist: " + l_bodyListItem.ItemPlanetDistanceKM.toFixed(2) + ", NonScaleDist: " + l_bodyListItem.ItemNonScaleDistance.toFixed(2));
        }
      }

      // Define the arc angle for visualization, including an indicated orbit
      for (let ll_index = 0; ll_index < l_sortedBodyItemList.length; ll_index++)
      {
        l_bodyListItem = l_sortedBodyItemList[ll_index];

        if ((l_bodyListItem.ItemBody !== 'Earth') && (l_bodyListItem.ItemBody !== 'Moon'))  // Erde und Mond können unberücksichtigt bleiben
        {

          l_bodyListItem.ItemOrbitSegmentAngleDeg = m_cfgGeo.SysPlanetOrbitSegmentAngle + ((1 - (l_bodyListItem.ItemNonScaleDistance / l_lastPlanetDistance)) * 30);
          // myDebugPrint("CalculateNonScaleDistancesGeo", l_bodyListItem.ItemBodyName + ", " + l_bodyListItem.ItemOrbitSegmentAngleDeg);
        }
      }
    }
  }
  catch (exc)
  {
    myDebugPrint("CalculateNonScaleDistancesGeo", exc.message);
  }

} // end of CalculateNonScaleDistancesGeo



function calculateDrawingDimensionGeo()
{
  let l_bodyListItem = null;
  let l_bodyListItemLast = null;
  let l_point3D = null;
  let l_orbitPoints = new Array(72);
  let l_tmpBuf = "";
  let l_svgStr = "";
  let l_xMin = 0.0;
  let l_xMax = 0.0;
  let l_yMin = 0.0;
  let l_yMax = 0.0;
  let l_index = 0;
  let l_bodyList = [ 'Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto' ];


  try
  {
    // Identify the final planet to be rendered
    if (isNullOrUndefined(m_cfgGeo.LastPlanetShownGeo))
    {
      myDebugPrint("calculateDrawingDimensionGeo: ", 'Fehlender Wert in der Konfiguration für "LastPlanetShownGeo"');
      return;
    }

    l_bodyListItemLast = m_geoBodyDict.get(m_cfgGeo.LastPlanetShownGeo);

    if (isNullOrUndefined(l_bodyListItemLast))
    {
      myDebugPrint("calculateDrawingDimensionGeo: ", `${ m_cfgGeo.LastPlanetShownGeo }` + " ist nicht in der BodyList enthalten");
      return;
    }

    // get maximum distance
    m_maxDistanceGeo = 0;

    for (let ll_body of l_bodyList)
    {
      l_bodyListItem = m_geoBodyDict.get(ll_body);

      if (l_bodyListItem.ItemNonScaleDistance > m_maxDistanceGeo)
      {
        m_maxDistanceGeo = l_bodyListItem.ItemNonScaleDistance;
      }

      if (ll_body === l_bodyListItemLast.ItemBody)
      {
        break;
      }
    }

    // Clear the SVG array
    m_svgGeo = new Array();


    if (m_cfgHelio.ShowZodiac === true)
    {
      // Enlarge the orbit size
      m_maxDistanceGeo += m_cfgGeo.SysAdditionalDistForZodiac + m_cfgGeo.SysZodiacBandWidth;
    }
    else
    {
      // Slightly enlarge the orbit to prevent the label of the outermost planet from being cut off
      m_maxDistanceGeo += 10;
    }


    for (let ll_angle = 0; ll_angle < 360; ll_angle+=10)
    {
      l_point3D = new Point3D("Orbit");
      l_point3D.initPointFromPolar(Point3D.PolarAngleType.DEGREE, ll_angle, m_maxDistanceGeo, 0);
      l_point3D.Transform();

      // myDebugPrint("Ergebniskoordinaten,", " TX: " + l_point3D.TX + ", TY: " + l_point3D.TY);

      l_orbitPoints[l_index] = l_point3D.TXfixStr;
      l_index++;

      l_orbitPoints[l_index] = l_point3D.TYfixStr;
      l_index++;

      if (l_point3D.TX < l_xMin) { l_xMin = l_point3D.TX; }
      if (l_point3D.TX > l_xMax) { l_xMax = l_point3D.TX; }

      if (l_point3D.TY < l_yMin) { l_yMin = l_point3D.TY; }
      if (l_point3D.TY > l_yMax) { l_yMax = l_point3D.TY; }
    }

    l_tmpBuf = "Min/Max-Werte, xMin: " + Math.round(l_xMin) + ", xMax: " + Math.round(l_xMax) + ", yMin: " + Math.round(l_yMin) + ", yMax: " + Math.round(l_yMax);
    myDebugPrint("calculateDrawingDimensionGeo", l_tmpBuf);

    // store dimensions
    m_geoDrawingDimenions[0] = l_xMin;
    m_geoDrawingDimenions[1] = l_xMax;
    m_geoDrawingDimenions[2] = l_yMin;
    m_geoDrawingDimenions[3] = l_yMax;

    let ll_xMin = Math.round(l_xMin) - m_drawingMarginLR;
    let ll_yMin = Math.round(l_yMin) - m_drawingMarginTB;

    // the minimum values must not be 0, otherwise nothing will be displayed
    if (ll_xMin > -30) { ll_xMin = -30; }
    if (ll_yMin > -30) { ll_yMin = -30; }

    l_svgStr = '<svg width="100%" height="100%" viewBox="';
    l_svgStr += ll_xMin;
    l_svgStr += ', ';
    l_svgStr += ll_yMin;
    l_svgStr += ', ';
    l_svgStr += Math.abs(2 * ll_xMin);
    l_svgStr += ', ';
    l_svgStr += Math.abs(2 * ll_yMin);
    l_svgStr += '"';
    // l_svgStr += ' preserveAspectRatio = "xMidYMid meet" style = "background: ';
    // l_svgStr += cssVariableGet("--global-backgroundColor");
    // l_svgStr += '" xmlns="http://www.w3.org/2000/svg" > ';
    l_svgStr += ' preserveAspectRatio = "xMidYMid meet" xmlns="http://www.w3.org/2000/svg" > ';

    // Include the SVG string for the drawing parameters in the array
    m_svgGeo.push(l_svgStr);

    myDebugPrint("calculateDrawingDimensionGeo", l_svgStr);

    // Background
    // l_svgStr = '<rect x="';
    // l_svgStr += ll_xMin;
    // l_svgStr += '" y="';
    // l_svgStr += ll_yMin;
    // l_svgStr += '" width="';
    // l_svgStr += Math.abs(2 * ll_xMin);
    // l_svgStr += '" height="';
    // l_svgStr += Math.abs(2 * ll_yMin);
    // l_svgStr += '" stroke="';
    // l_svgStr += "black";
    // l_svgStr += '" stroke-width="';
    // l_svgStr += 1.0;
    // l_svgStr += '" fill="';
    // l_svgStr += m_cfgHelio.ColorDrawingBackground;
    // l_svgStr += '"></rect>';

    // m_svgGeo.push(l_svgStr);

    // Draw the maximum required "orbit" (for debug purposes)
    l_svgStr = '<polygon id="MaxOrbit" points="';
    l_svgStr += l_orbitPoints.join();
    l_svgStr += '" fill="none" stroke="';
    l_svgStr += m_cfgHelio.ColorMaxOrbit;
    l_svgStr += '" stroke-width="';
    l_svgStr += m_cfgHelio.SysLineWidthAuxiliary;
    l_svgStr += '">';
    l_svgStr += '<title>Maximaler berechneter Orbit für den Platzbedarf</title></polygon>';

    //  Include the SVG string for the maximum orbit
    // m_svgGeo.push(l_svgStr);
  }
  catch (exc)
  {
    myDebugPrint("calculateDrawingDimensionGeo", exc.message);
  }

}   // end of calculateDrawingDimensionGeo



function drawSolarSystemGeo()
{
  let l_point3D = null;
  let l_bodyListItem = null;
  let l_distance = 0;
  let l_body = "";

  try
  {
    if (isNullOrUndefined(m_geoBodyDict) || m_geoBodyDict.size === 0)
    {
      window.alert("m_geoBodyDict ist leer");
      return;
    }

    // reset static variables
    resetPoint3DStaticValues(true);

    // Define the point for the coordinate origin
    m_pointOriginGeo = new Point3D("Koordinatenursprung");
    m_pointOriginGeo.initPointFromXYZ(0.0, 0.0, 0.0);
    m_pointOriginGeo.Transform();

    // Draw the coordinate system

    if (m_cfgHelio.ShowZodiac === false)
    {
      // the coordinate axes are drawn only up to the solar orbit
      l_distance = m_helioBodyDict.get('Sun').ItemNonScaleDistance;
    }

    m_svgGeo.push(getDrawingCoordinateSystem(m_pointOriginGeo, ((m_cfgHelio.ShowZodiac) ? (m_maxDistanceGeo - m_cfgGeo.SysZodiacBandWidth - 5) : l_distance)));

    // Draw the zodiac
    if (m_cfgHelio.ShowZodiac)  // The configuration value from the heliocentric view applies here
    {
      m_svgGeo.push(getDrawingZodiac(false, m_geoBodyDict, m_maxDistanceGeo - m_cfgGeo.SysZodiacBandWidth - 5, m_cfgGeo.SysZodiacBandWidth));
    }

    // Draw polar lines
    if (m_cfgHelio.ShowPolarAngleLines)
    {
      for (const ll_bodyListItem of m_geoBodyDict.values())
      {
        l_body = ll_bodyListItem.ItemBody;

        // myDebugPrint("body", l_body);

        if ((l_body !== 'Earth') && (l_body !== 'Moon'))
        {
          m_svgGeo.push(getDrawingPolarLine(ll_bodyListItem, m_pointOriginGeo));

          // Abort if the currently rendered planet matches the one noted in the configuration (last planet to display)
          if (l_body === m_cfgGeo.LastPlanetShownGeo)
          {
              break;
          }
        }
      }
    }


    // Draw planets
    for (const ll_bodyListItem of m_geoBodyDict.values())
    {
      l_body = ll_bodyListItem.ItemBody;

      if ((l_body !== 'Earth') && (l_body !== 'Sun') && (l_body !== 'Moon'))
      {
        // Draw an indicative orbit (Sun's orbit is drawn separately)
        m_svgGeo.push(getDrawingEclipticPlanetOrbit(ll_bodyListItem, ll_bodyListItem.ItemNonScaleDistance, m_orbitMode));
      }

      if ((l_body === 'Mercury') || (l_body === 'Venus') || (l_body === 'Mars') || (l_body === 'Uranus') || (l_body === 'Neptune') || (l_body === 'Pluto'))
      {
        drawPlanetsGeo(ll_bodyListItem);
      }

      else if (l_body === 'Jupiter')
      {
        drawOtherPlanetsGeo(l_body);
      }

      else if (l_body === 'Saturn')
      {
        drawOtherPlanetsGeo(l_body);
      }

      else if (l_body === 'Sun')
      {
        // Draw "solar orbit"
        m_svgGeo.push(getDrawingEclipticPlanetOrbit(ll_bodyListItem, ll_bodyListItem.ItemNonScaleDistance, OrbitModes.OM_CIRCLE));
      }

      // Abort if the currently rendered planet matches the one noted in the configuration (last planet to display)
      if (l_body === m_cfgGeo.LastPlanetShownGeo)
      {
          break;
      }
    }

    // Draw equinoxes and solstices
    m_svgGeo.push(getDrawingSpecialDays(false));

    // Draw Sun
    l_bodyListItem = m_geoBodyDict.get('Sun');

    l_point3D = new Point3D('Sun');
    l_point3D.initPointFromPolar(Point3D.PolarAngleType.DEGREE, l_bodyListItem.ItemPolarAngleDeg, l_bodyListItem.ItemNonScaleDistance, 0);
    l_point3D.Transform();

    m_svgGeo.push(getDrawingSun(l_point3D, celestialBodyData['Sun'].WidthGeo));



    // Draw the Moon and its orbit
    m_svgGeo.push(getDrawingMoon(false, false));

    // Draw the line of sight (Blickrichtungslinie)
    m_svgGeo.push(getDrawingObserverViewDirectionLine(false, false));

    // The Earth is drawn last for covering lines that may have been drawn before
    m_svgGeo.push(getDrawingEarth(m_pointOriginGeo));


    myDebugPrint("DrawSolarSystemGeo",", Anzahl SVG-Elemente: " + m_svgGeo.length + ", Anzahl 3D-Punkte: " + Point3D.TransformCount);

    // Closing tag
    m_svgGeo.push('</svg>');
    // myDebugPrint("calculateDrawingDimensionGeo", m_svgGeo.join("\n"));

    if (m_containerSVG != undefined)
    {
      m_containerSVG.innerHTML = m_svgGeo.join("\n");
    }
  }
  catch (exc)
  {
    myDebugPrint("DrawSolarSystemGeo", exc.message);
  }

} // end of DrawSolarSystemGeo



// For drawing Mercury, Venus, and Mars etc
function drawPlanetsGeo(p_bodyListItem)
{
  let l_pointPlanet = null;
  let l_svgStr = "";
  let l_z = 0;

  try
  {
    if (isNullOrUndefined(p_bodyListItem))
    {
      myDebugPrint("DrawPlanetsGeo:", " Der Übergabeparameter enthält keinen Planeten");
      return;
    }

    // The z-coordinate for the outer planets is scaled down proportionally, as it relates to the actual distance
    // rather than the "NonScaleDistance"
    l_z = 0.0;

    if (m_cfgHelio.SysConsideringZCoordinate)
    {
      if (p_bodyListItem.ItemBodyIsOuterPlanet)
      {
        l_z = p_bodyListItem.ItemZinKM * (p_bodyListItem.ItemNonScaleDistance / p_bodyListItem.ItemVectorLengthKM);
      }
      else
      {
        l_z = p_bodyListItem.ItemZinKM;
      }
    }

    l_pointPlanet = new Point3D(p_bodyListItem.ItemBody);

    l_pointPlanet.initPointFromPolar(Point3D.PolarAngleType.DEGREE, p_bodyListItem.ItemPolarAngleDeg, p_bodyListItem.ItemNonScaleDistance, l_z / m_cfgHelio.Scale);
    l_pointPlanet.Transform();

    l_svgStr = getDrawingPlanet(p_bodyListItem.ItemBody, l_pointPlanet, false);

    if (isNullOrUndefined(l_svgStr) === false)
    {
      m_svgGeo.push(l_svgStr);
    }
    else
    {
      myDebugPrint("DrawPlanetGeo", "Der Returnstring von getDrawingPlanet() ist leer oder undefined");
    }

    // lettering the planet
    l_svgStr = getDrawingPlanetLettering(p_bodyListItem.ItemBody, l_pointPlanet);

    if (isNullOrUndefined(l_svgStr) === false)
    {
      m_svgGeo.push(l_svgStr);
    }
    else
    {
      myDebugPrint("DrawPlanetsGeo", "Der Returnstring von getDrawingPlanet() ist leer oder undefined");
    }
  }
  catch (exc)
  {
    myDebugPrint("DrawPlanetsGeo", exc.message);
  }

} // end of DrawPlanetsGeo



function drawOtherPlanetsGeo(p_body)
{
  let l_point3D   = new Point3D(p_body);
  let l_svgStr        = "";
  let l_bodyListItem  = null;


  try
  {
    l_bodyListItem = m_geoBodyDict.get(p_body);

    if (isNullOrUndefined(l_bodyListItem))
    {
      myDebugPrint("DrawOtherPlanetsGeo:" + p_body + "  ist nicht in der BodyList enthalten");
      return;
    }

    l_point3D.initPointFromPolar(Point3D.PolarAngleType.DEGREE, l_bodyListItem.ItemPolarAngleDeg, l_bodyListItem.ItemNonScaleDistance, 0);
    l_point3D.Transform();

    if (p_body === 'Jupiter')
    {
      l_svgStr = getDrawingJupiter(l_point3D, false);
    }
    else if (p_body === 'Saturn')
    {
      l_svgStr = getDrawingSaturn(l_point3D);
    }

    if (isNullOrUndefined(l_svgStr) === false)
    {
      m_svgGeo.push(l_svgStr);
    }
    else
    {
      myDebugPrint("DrawOtherPlanetsGeo", "Der Returnstring von getDrawing...() ist leer oder undefined");
    }

    //  lettering the planet
    m_svgGeo.push(getDrawingPlanetLettering(p_body, l_point3D));
  }
  catch (exc)
  {
    myDebugPrint("DrawOtherPlanetsGeo", exc.message);
  }

} // end of DrawOtherPlanetsGeo
