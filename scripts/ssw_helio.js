"use strict";


// Entry point, called, for example, from ssw_main.js
function recalculateAndRedrawHelio(p_recalculatePositions, p_redraw)
{
    try
    {
      let l_element = document.getElementById("SelectedPlanet");

      if (isNullOrUndefined(l_element) === false)
      {
        l_element.value = m_cfgHelio.LastPlanetShown;
      }

      if (p_recalculatePositions)
      {
        // Position of the planets relative to the Sun, for displaying the solar system
        getBodyPositionsHeliocentric(m_localTimeStamp);

        // Recalculation of non-scale-accurate planetary distances
        calculateNonScaleDistances();
      }

      if (p_redraw)
      {
        // Recalculation of space requirements
        calculateDrawingDimension();

        // Redraw the solar system
        drawSolarSystemHeliocentric();
      }
    }
    catch (exc)
    {
      myDebugPrint("recalculateAndRedrawHelio", exc.message);
    }

}   // end of recalculateAndRedrawHelio



function getBodyPositionsHeliocentric(p_ts)
{
  let l_bodyListItem = null;
  let l_astroVector  = null;
  let l_phiDeg       = 0.0;
  let l_tmpBuf       = "";

  try
  {
    m_helioBodyDict.clear();

    for (let ll_body of BodyList)
    {
      if (ll_body !== 'Sun')
      {
        l_astroVector = Astronomy.HelioVector(ll_body, p_ts);
        l_astroVector = Astronomy.RotateVector(Astronomy.Rotation_EQJ_ECL(), l_astroVector);


        if (isNullOrUndefined(l_astroVector) === false)
        {
          l_bodyListItem = new CelestialBodyListItem(ll_body);

          l_bodyListItem.ItemBodyName       = BodyListNames[BodyList.indexOf(ll_body)];
          l_bodyListItem.ItemXinAU          = l_astroVector.x;
          l_bodyListItem.ItemYinAU          = l_astroVector.y;
          l_bodyListItem.ItemZinAU          = l_astroVector.z;
          l_bodyListItem.ItemVectorLengthAU = l_astroVector.Length();
          l_bodyListItem.ItemAstroTime      = l_astroVector.t.date;

          l_phiDeg = Astronomy.EclipticLongitude(ll_body, l_astroVector.t);
          l_bodyListItem.ItemPolarAngleDeg = l_phiDeg;

          m_helioBodyDict.set(ll_body, l_bodyListItem);

          if (ll_body === 'Earth')
          {
            //for outputting the info fields
            if (m_earthDistanceLast === 0)
            {
                m_earthDistanceLast = l_bodyListItem.ItemVectorLengthAU * Astronomy.KM_PER_AU;
            }
          }
          if (ll_body === 'Mars')
          {
              m_bodyListItemMars = l_bodyListItem;
          }

          if (ll_body === 'Jupiter' || ll_body === 'Saturn' || ll_body === 'Uranus' || ll_body === 'Neptune' || ll_body === 'Pluto')
          {
              l_bodyListItem.ItemBodyIsOuterPlanet = true;
          }

          // l_tmpBuf = "body: " + ll_body + ", x: " + l_astroVector.x.toFixed(m_dp);
          // myDebugPrint(l_tmpBuf, "");
        }
      }
    }

    myDebugPrint("GetBodyPositionsHeliocentric", ": nbr of items: " + m_helioBodyDict.size);

    // Create html table
    createBodyPositionTableHelio();
  }
  catch (exc)
  {
    myDebugPrint("GetBodyPositionsHeliocentric", exc.message);
  }

} // end of GetBodyPositionsHeliocentric


function resetPoint3DStaticValues(p_resetTransformCount)
{
  // Reset static variables to the default values
  Point3D.PhiDegRotAxisX        = m_phiDegRotAxisX;
  Point3D.PhiDegRotAxisY        = m_phiDegRotAxisY;
  Point3D.PhiDegRotAxisZ        = m_phiDegRotAxisZ;
  Point3D.TranslationHorizontal = 0;  // the displacement is not handled within Point3D, but rather applied to the entire drawing (using the same set of static values for helio and geo)
  Point3D.TranslationVertical   = 0;  // the displacement is not handled within Point3D, but rather applied to the entire drawing (using the same set of static values for helio and geo)
  Point3D.NbrOfDecimalsFixStr   = 2;  // number of decimal places for TX/TY/TZ output; '0' means no limit
  Point3D.PerspectiveDistance   = 0.0;  // not used in this application
  Point3D.PerspectiveStrength   = 0.0;  // not used in this application

  if (p_resetTransformCount)
  {
    Point3D.TransformCount        = 0;
  }
}



function createBodyPositionTableHelio()
{
  let l_htmlStr = "";

  try
  {
    l_htmlStr = '<table class="planetPosTable">';
    l_htmlStr += ' <tr>';
    l_htmlStr += ' <th class="planetPosTableHead">Planet</th>';
    l_htmlStr += ' <th class="planetPosTableHead">Polar</th>';
    l_htmlStr += ' <th class="planetPosTableHead">Entfernung [AE]</th>';
    l_htmlStr += ' <th class="planetPosTableHead">Entfernung [km]</th>';
    l_htmlStr += ' <th class="planetPosTableHead">z [km]</th>';
    l_htmlStr += '  </tr>';

    for (const ll_bodyListItem of m_helioBodyDict.values())
    {
      l_htmlStr += ' <tr  class="planetPosTableRow">';
      l_htmlStr += '  <td class="planetPosTableData planetPosTableAlignLeft">';
      l_htmlStr += ll_bodyListItem.ItemBodyName;
      l_htmlStr += '  </td >';

      l_htmlStr += '  <td class="planetPosTableData">';
      l_htmlStr += (new SexagesimalAngle(ll_bodyListItem.ItemPolarAngleDeg)).ToStringDegMin(false);
      l_htmlStr += '  </td >';

      l_htmlStr += '  <td class="planetPosTableData">';
      l_htmlStr += new Intl.NumberFormat("de", { maximumFractionDigits: 3, }).format(ll_bodyListItem.ItemVectorLengthAU);
      l_htmlStr += '  </td >';

      l_htmlStr += '  <td class="planetPosTableData">';
      l_htmlStr += new Intl.NumberFormat("de", { maximumFractionDigits: 1, }).format(ll_bodyListItem.ItemPlanetDistanceKM);
      l_htmlStr += '  </td >';

      l_htmlStr += '  <td class="planetPosTableData">';
      l_htmlStr += new Intl.NumberFormat("de", { maximumFractionDigits: 1, }).format(ll_bodyListItem.ItemZinKM);
      l_htmlStr += '  </td >';

      l_htmlStr += '  </tr>';
    }

    l_htmlStr += '</table>';

    m_bodyPositionTableHelio = l_htmlStr;
  }
  catch (exc)
  {
    myDebugPrint("CreateBodyPositionTableHelio", exc.message);
  }

} // end of CreateBodyPositionTableHelio



function calculateNonScaleDistances()
{
    let l_body                = "";
    let l_tmpBuf              = "";
    let l_nonScaleDistance    = 0;
    let l_lastDistance        = 0;

    try
    {
      // For the display of planets using non-scale-accurate—i.e., uniform—spacing, the
      // corresponding x and y coordinates are calculated.
      // This non-scale-accurate representation allows all planets to be viewed in a compact
      // layout; otherwise, the inner planetary system would be barely discernible if
      // the outer planets were shown to scale.

      // Method: Up to and including Mars, the distances correspond to the actual values.
      //         From Jupiter onwards, a constant spacing is applied, defined by the value
      //         m_outerPlanetSpacing.

      for (const ll_bodyListItem of m_helioBodyDict.values())
      {
        l_body = ll_bodyListItem.ItemBody;

        if ((l_body !== 'Sun') && (l_body !== 'Moon'))  // The Sun and Moon can be excluded
        {
          l_nonScaleDistance = (ll_bodyListItem.ItemBodyIsOuterPlanet) ? m_outerPlanetSpacing : ll_bodyListItem.ItemPlanetDistanceKM / m_cfgHelio.Scale;

          if (l_body === 'Jupiter')
          {
            l_nonScaleDistance += m_outerPlanetDistHelio;  // additional spacing
          }


          if (BodyList.indexOf(l_body) > BodyList.indexOf('Mars'))
          {
              // all distances from Mars onwards are relative to the previous orbit
              l_nonScaleDistance = l_lastDistance + l_nonScaleDistance;
          }

          // Add value to the object
          ll_bodyListItem.ItemNonScaleDistance = l_nonScaleDistance;

          l_lastDistance = l_nonScaleDistance;

          // x and y coordinates derived from the specified distance (planet to Sun) and the polar angle
          ll_bodyListItem.ItemNonScaleX = Math.cos(ll_bodyListItem.ItemPolarAngleArc) * l_nonScaleDistance;
          ll_bodyListItem.ItemNonScaleY = Math.sin(ll_bodyListItem.ItemPolarAngleArc) * l_nonScaleDistance;

          // #if (DEBUG)
          //                 Console.WriteLine("Body: {0,10}, PlaneDistance: {1}, NonScaleDistance: {2}",
          //                     ll_celestialBodyListItem.ItemBody,
          //                     Math.Round(ll_celestialBodyListItem.ItemPlanetDistanceKM / 1000000, 2),
          //                     Math.Round(ll_celestialBodyListItem.ItemNonScaleDistance / 1000000, 2)
          //                     );
          // #endif
          }
      }


      // Determine the arc angle for the visualization, including an indicated orbit
      for (const ll_bodyListItem of m_helioBodyDict.values())
      {
        if ((ll_bodyListItem.ItemBody !== 'Sun') && (ll_bodyListItem.ItemBody !== 'Moon'))  // The Sun and Moon can be excluded
        {
          ll_bodyListItem.ItemOrbitSegmentAngleDeg = m_cfgHelio.SysPlanetOrbitSegmentAngle + ((1 - (ll_bodyListItem.ItemNonScaleDistance / l_lastDistance)) * 20);
          // myDebugPrint("CalculateNonScaleDistances", ll_bodyListItem.ItemBodyName + ", " + ll_bodyListItem.ItemOrbitSegmentAngleDeg);
        }
      }
    }
    catch (exc)
    {
      myDebugPrint("CalculateNonScaleDistances", exc.message);
    }

}   // end of CalculateNonScaleDistances



function calculateDrawingDimension()
{
  let l_bodyListItem = null;
  let l_point3D = null;
  let l_orbitPoints = new Array(72);
  let l_tmpBuf = "";
  let l_svgStr = "";
  let l_xMin = 0.0;
  let l_xMax = 0.0;
  let l_yMin = 0.0;
  let l_yMax = 0.0;
  let l_index = 0;

  try
  {
    // determine the last planet to be displayed
    if (isNullOrUndefined(m_cfgHelio.LastPlanetShownHelio))
    {
      myDebugPrint("calculateDrawingDimension: ", 'Fehlender Wert in der Konfiguration für "LastPlanetShownHelio"');
      return;
    }

    l_bodyListItem = m_helioBodyDict.get(m_cfgHelio.LastPlanetShownHelio);

    if (isNullOrUndefined(l_bodyListItem))
    {
      myDebugPrint("calculateDrawingDimension: ", `${ m_cfgHelio.LastPlanetShownHelio }` + " ist nicht in der BodyList enthalten");
      return;
    }

    // last planet to be displayed
    m_maxDistanceHelio = l_bodyListItem.ItemNonScaleDistance;

    if (m_cfgHelio.ShowZodiac === true)
    {
      // enlarge the orbit
      m_maxDistanceHelio += m_cfgHelio.SysAdditionalDistForZodiac + m_cfgHelio.SysZodiacBandWidth;
    }
    else
    {
      // enlarge the orbit slightly, otherwise the label for the outermost planet might get cut off
      m_maxDistanceHelio += 10;
    }


    // clear the SVG array
    m_svgHelio = new Array();


    // reset static variables
    resetPoint3DStaticValues(true);


    for (let ll_angle = 0; ll_angle < 360; ll_angle+=10)
    {
      l_point3D = new Point3D("Orbit");
      l_point3D.initPointFromPolar(Point3D.PolarAngleType.DEGREE, ll_angle, m_maxDistanceHelio, 0);
      l_point3D.Transform();

      // myDebugPrint("Resulting coordinates,", " TX: " + l_point3D.TX + ", TY: " + l_point3D.TY);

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
    myDebugPrint("CalculateDrawingDimension", l_tmpBuf);

    // store dimensions
    m_helioDrawingDimenions[0] = l_xMin;
    m_helioDrawingDimenions[1] = l_xMax;
    m_helioDrawingDimenions[2] = l_yMin;
    m_helioDrawingDimenions[3] = l_yMax;

    let ll_xMin = Math.round(l_xMin) - m_drawingMarginLR;
    let ll_yMin = Math.round(l_yMin) - m_drawingMarginTB;

    // the minimum values ​​must not be 0, otherwise nothing will be displayed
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
    l_svgStr += ' preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">';

    // shift the entire drawing using 'transform'
    l_svgStr += '<g transform="';
    l_svgStr += 'translate(';
    l_svgStr += m_translationHorizontal;
    l_svgStr += ' '
    l_svgStr += m_translationVertical;
    l_svgStr += ')">';


    // add the SVG string for the drawing parameters to the array
    m_svgHelio.push(l_svgStr);

    myDebugPrint("CalculateDrawingDimension", l_svgStr);



    // background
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

    // m_svgHelio.push(l_svgStr);

    // draw the maximum required "orbit"
    l_svgStr = '<polygon id="MaxOrbit" points="';
    l_svgStr += l_orbitPoints.join();
    l_svgStr += '" fill="none" stroke="';
    l_svgStr += m_cfgHelio.ColorMaxOrbit;
    l_svgStr += '" stroke-width="';
    l_svgStr += m_cfgHelio.SysLineWidthAuxiliary;
    l_svgStr += '">';
    l_svgStr += '<title>Maximaler berechneter Orbit für den Platzbedarf</title></polygon>';

    // add the SVG string for the maximum orbit to the array (only needed for debugging purposes, to check if the calculation was right)
    // m_svgHelio.push(l_svgStr);
  }
  catch (exc)
  {
    myDebugPrint("CalculateDrawingDimension", exc.message);
  }

}   // end of CalculateDrawingDimension




// --- drawing functions ------------------------------------------------------

function drawSolarSystemHeliocentric()
{
  let l_bodyListItem = undefined;
  let l_svgStr = "";
  let l_body = "";
  // let l_maxDistance = 0.0;

  try
  {
    if (isNullOrUndefined(m_helioBodyDict) || m_helioBodyDict.size === 0)
    {
      window.alert("m_celestialBodyDict ist leer");
      return;
    }

    // reset static variables
    resetPoint3DStaticValues(true);

    // Define the point for the coordinate origin
    m_pointOriginHelio = new Point3D("Koordinatenursprung");
    m_pointOriginHelio.initPointFromXYZ(0.0, 0.0, 0.0);
    m_pointOriginHelio.Transform();

    // Draw the coordinate system
    drawCoordinateSystem();

    // Draw the zodiac signs first so they are minimally obscured
    if (m_cfgHelio.ShowZodiac)
    {
      drawZodiac();
    }

    // Draw line segments for the summer/winter solstices and the equinoxes
    if (m_cfgHelio.ShowSpecialDays)
    {
      m_svgHelio.push(getDrawingSpecialDays(true));
    }

    // Draw polar lines
    if (m_cfgHelio.ShowPolarAngleLines)
    {
      for (const ll_bodyListItem of m_helioBodyDict.values())
      {
        l_body = ll_bodyListItem.ItemBody;

        // myDebugPrint("body", l_body);

        if ((l_body !== 'Sun') && (l_body !== 'Moon'))
        {
          m_svgHelio.push(getDrawingPolarLine(ll_bodyListItem, m_pointOriginHelio));

          //  if the currently rendered planet matches the one notedAbort in the configuration (last planet to display)
          if (l_body === m_cfgHelio.LastPlanetShownHelio)
          {
              break;
          }
        }
      }
    }


    for (const ll_bodyListItem of m_helioBodyDict.values())
    {
      l_body = ll_bodyListItem.ItemBody;

      if ((l_body !== 'Sun') && (l_body !== 'Moon'))  // Sun and Moon can be ignored (they will be drawn later)
      {

        if (l_body !== 'Earth')
        {
          // Draw an indicative orbit (Earth's orbit is drawn separately)
          m_svgHelio.push(getDrawingEclipticPlanetOrbit(ll_bodyListItem, ll_bodyListItem.ItemNonScaleDistance, m_orbitMode));
        }


        if ((l_body === 'Mercury') || (l_body === 'Venus') || (l_body === 'Mars') || (l_body === 'Uranus') || (l_body === 'Neptune') || (l_body === 'Pluto'))
        {
          drawPlanets(ll_bodyListItem)
        }

        else if (l_body === 'Jupiter')
        {
          drawJupiter();
        }
        else if (l_body === 'Saturn')
        {
          drawSaturn();
        }
      }

      // Abort if the currently rendered planet matches the one noted in the configuration (last planet to display)
      if (l_body === m_cfgHelio.LastPlanetShownHelio)
      {
          break;
      }
    }


    l_bodyListItem = m_helioBodyDict.get('Earth');

    // Draw Earth's orbit
    m_svgHelio.push(getDrawingEclipticPlanetOrbit(l_bodyListItem, l_bodyListItem.ItemNonScaleDistance, ((l_bodyListItem.ItemNonScaleDistance) ? OrbitModes.OM_CIRCLE : m_orbitMode)));

    // Draw the Moon
    m_svgHelio.push(getDrawingMoon(false, true));

    // Draw the line representing the observer's line of sight toward the Sun
    m_svgHelio.push(getDrawingObserverViewDirectionLine(false, true));

    // Draw the earth here so that it covers the lines underneath (e.g. Polarline)
    drawEarth();

    // The Sun is drawn last
    m_svgHelio.push(getDrawingSun(m_pointOriginHelio, celestialBodyData['Sun'].Width));


    // Clickable graphic (for test only)
    // l_svgStr = '<g>';
    // l_svgStr += '<circle r="30" cx="34" cy="34" style="fill: red; stroke: blue; stroke-width: 2" onclick="onCircleClick()"></circle';
    // l_svgStr += '</g>';
    // m_svgData.push(l_svgStr);

    // l_svgStr = '<path d="M 100 -50 A 30 50 0 0 1 100 50" fill="yellow" stroke="dimgray" stroke-width="1"></path>';
    // m_svgData.push(l_svgStr);
    // myDebugPrint("DrawMoon", l_svgStr);

    myDebugPrint("DrawSolarSystemHeliocentric",", Anzahl SVG-Elemente: " + m_svgHelio.length + ", Anzahl 3D-Punkte: " + Point3D.TransformCount);

    // myDebugPrint("DrawSolarSystemHeliocentric", m_svgData.join("\n"));

    // Closing tag
    l_svgStr += '</g>';
    l_svgStr += '</svg>';
    m_svgHelio.push(l_svgStr);

    setDateLabelText();

    if (m_containerSVG != undefined)
    {
      m_containerSVG.innerHTML = m_svgHelio.join("\n");
    }
  }
  catch (exc)
  {
    myDebugPrint("DrawSolarSystemHeliocentric", exc.message);
  }

} // end of DrawSolarSystemHeliocentric


function drawCoordinateSystem()
{
  let l_point3D = null;
  let l_bodyListItem = null;
  let l_tmpBuf = "";
  let l_distance = 0.0;
  let l_svgStr = "";

  try
  {
    if (isNullOrUndefined(m_helioBodyDict) || m_helioBodyDict.size === 0)
    {
      window.alert("m_celestialBodyDict ist leer");
      return;
    }

    if (m_cfgHelio.ShowZodiac === false)
    {
      // Coordinate axes are drawn only up to Earth's orbit
      l_distance = m_helioBodyDict.get('Earth').ItemNonScaleDistance;
    }

    m_svgHelio.push(getDrawingCoordinateSystem(m_pointOriginHelio, ((m_cfgHelio.ShowZodiac) ? (m_maxDistanceHelio - m_cfgHelio.SysZodiacBandWidth) : l_distance)));
  }
  catch (exc)
  {
    myDebugPrint("DrawCoordinateSystem", exc.message);
  }

} // end of DrawCoordinateSystem



function drawEarth()
{
  let l_pointEarth = new Point3D("Erdmittelpunkt");
  let l_bodyListItem = undefined;
  let l_distance = 0.0;
  let l_svgStr = "";

  try
  {
    l_bodyListItem = m_helioBodyDict.get('Earth');

    if (isNullOrUndefined(l_bodyListItem))
    {
      myDebugPrint("DrawEarth: Earth ist nicht in der BodyList enthalten");
      return;
    }

    l_distance = l_bodyListItem.ItemNonScaleDistance;

    l_pointEarth.initPointFromPolar(Point3D.PolarAngleType.DEGREE, l_bodyListItem.ItemPolarAngleDeg, l_distance, 0);
    l_pointEarth.Transform();

    // Draw Earth
    l_svgStr = getDrawingEarth(l_pointEarth);

    if (isNullOrUndefined(l_svgStr) === false)
    {
      m_svgHelio.push(l_svgStr);
    }
    else
    {
      myDebugPrint("DrawEarth", "Der Returnstring von getEarthDrawing() ist leer oder undefined");
    }
  }
  catch (exc)
  {
    myDebugPrint("DrawEarth", exc.message);
  }

} // end of DrawEarth



function drawJupiter()
{
  let l_pointJupiter = new Point3D("Jupiter");
  let l_svgStr = "";
  let l_celestialBodyListItem = null;

  try
  {
    l_celestialBodyListItem = m_helioBodyDict.get('Jupiter');

    if (isNullOrUndefined(l_celestialBodyListItem))
    {
      myDebugPrint("DrawJupiter: Jupiter ist nicht in der BodyList enthalten");
      return;
    }

    l_pointJupiter.initPointFromPolar(Point3D.PolarAngleType.DEGREE, l_celestialBodyListItem.ItemPolarAngleDeg, l_celestialBodyListItem.ItemNonScaleDistance, 0);
    l_pointJupiter.Transform();

    l_svgStr = getDrawingJupiter(l_pointJupiter, true);

    if (isNullOrUndefined(l_svgStr) === false)
    {
      m_svgHelio.push(l_svgStr);
    }
    else
    {
      myDebugPrint("DrawJupiter", "Der Returnstring von getJupiterDrawing() ist leer oder undefined");
    }

    // Label the planet
    m_svgHelio.push(getDrawingPlanetLettering('Jupiter', l_pointJupiter));
  }
  catch (exc)
  {
    myDebugPrint("DrawJupiter", exc.message);
  }

} // end of DrawJupiter



function drawSaturn()
{
  let l_pointSaturn   = new Point3D("Saturn");
  let l_svgStr        = "";
  let l_bodyListItem  = null;


  try
  {
    l_bodyListItem = m_helioBodyDict.get('Saturn');

    if (isNullOrUndefined(l_bodyListItem))
    {
      myDebugPrint("DrawSaturn: Saturn ist nicht in der BodyList enthalten");
      return;
    }


    l_pointSaturn.initPointFromPolar(Point3D.PolarAngleType.DEGREE, l_bodyListItem.ItemPolarAngleDeg, l_bodyListItem.ItemNonScaleDistance, 0);
    l_pointSaturn.Transform();

    l_svgStr = getDrawingSaturn(l_pointSaturn);

    if (isNullOrUndefined(l_svgStr) === false)
    {
      m_svgHelio.push(l_svgStr);
    }
    else
    {
      myDebugPrint("DrawSaturn", "Der Returnstring von getSaturnDrawing() ist leer oder undefined");
    }

    // Label the planet
    m_svgHelio.push(getDrawingPlanetLettering('Saturn', l_pointSaturn));
  }
  catch (exc)
  {
    myDebugPrint("DrawSaturn", exc.message);
  }

} // end of DrawSaturn



// For drawing eg. Mercury, Venus, and Mars
function drawPlanets(p_bodyListItem)
{
  let l_pointPlanet = new Point3D("Uranus");
  let l_svgStr = "";
  let l_z = 0;

  try
  {
    if (isNullOrUndefined(p_bodyListItem))
    {
      myDebugPrint("DrawPlanet:", " Der Übergabeparameter enthält keinen Planeten");
      return;
    }

    // The z-coordinate for the outer planets is scaled down proportionally, as it relates to the actual distance
    // rather than the 'NonScaleDistance'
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

    l_svgStr = getDrawingPlanet(p_bodyListItem.ItemBody, l_pointPlanet, true);

    if (isNullOrUndefined(l_svgStr) === false)
    {
      m_svgHelio.push(l_svgStr);
    }
    else
    {
      myDebugPrint("DrawPlanet", "Der Returnstring von getPlanetDrawing() ist leer oder undefined");
    }

    // Label the planet
    l_svgStr = getDrawingPlanetLettering(p_bodyListItem.ItemBody, l_pointPlanet);

    if (isNullOrUndefined(l_svgStr) === false)
    {
      m_svgHelio.push(l_svgStr);
    }
    else
    {
      myDebugPrint("DrawPlanetHelio", "Der Returnstring von getDrawingPlanet() ist leer oder undefined");
    }
  }
  catch (exc)
  {
    myDebugPrint("DrawPlanet", exc.message);
  }

} // end of DrawPlanet



function drawZodiac()
{
  try
  {
    if (isNullOrUndefined(m_helioBodyDict) || m_helioBodyDict.size === 0)
    {
      window.alert("m_celestialBodyDict ist leer");
      return;
    }

    if (isNullOrUndefined(m_helioBodyDict.get('Mars')))
    {
      myDebugPrint("DrawZodiacHelio:", " Mars ist nicht in der BodyList enthalten");
      return;
    }

    m_svgHelio.push(getDrawingZodiac(true, m_helioBodyDict, m_maxDistanceHelio - m_cfgHelio.SysZodiacBandWidth - 5, m_cfgHelio.SysZodiacBandWidth));
  }
  catch (exc)
  {
    myDebugPrint("DrawZodiac", exc.message);
  }

} // end of DrawZodiac


function drawDrawingBoundaries(p_xMin, p_xMax, p_yMin, p_yMax)
{
  let l_svgStr = "";

  try
  {
    // Maximum range
    l_svgStr = '<rect x="';
    l_svgStr += p_xMin;
    l_svgStr += '" y="';
    l_svgStr += p_yMin;
    l_svgStr += '" width="';
    l_svgStr += p_xMax - p_xMin;
    l_svgStr += '" height="';
    l_svgStr += p_yMax - p_yMin;
    l_svgStr += '" stroke="';
    l_svgStr += "red";
    l_svgStr += '" stroke-width="';
    l_svgStr += 1.0;
    l_svgStr += '" fill="none">';
    l_svgStr += '</rect>';

    m_svgToScale.push(l_svgStr);
  }
  catch (exc)
  {
    myDebugPrint("DrawDrawingBoundaries", exc.message);
  }

} // end of DrawDrawingBoundaries



function hasPointNaN(p_point3D)
{
  let l_hasNaN = false;

  try
  {
    if (isNaN(p_point3D.TX) || isNaN(p_point3D.TY) || isNaN(p_point3D.TZ))
    {
      myDebugPrint("hasPointNaN", "Der Punkt '" + p_point3D.PointName + "' hat NaN-Werte");
      l_hasNaN = true;
    }
  }
  catch (exc)
  {
    myDebugPrint("hasPointNaN", exc.message);
  }

   return l_hasNaN;

} // end of hasPointNaN



function testMoonPhase()
{

  // m_moonPhaseHelio = new MyMoonSymbol(20, 200, 0, 0.1);

  // m_astronomyData.GetMoonIlluminationAndAngle(m_localTimeStamp);

  // m_moonPhaseHelio.CalculateArcForMoonPhase(m_astronomyData.MoonPhaseAngle, m_astronomyData.MoonPhaseIsIncreasing);
  // m_moonPhaseHelio.DrawMoonSymbol();

  // CalculateArcForMoonPhase(m_astronomyData.MoonPhaseAngle, m_astronomyData.MoonPhaseIsIncreasing);
  // CalculateArcForMoonPhase(10, m_astronomyData.MoonPhaseIsIncreasing);

}
