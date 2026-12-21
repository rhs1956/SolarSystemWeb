"use strict";


// Entry point, called, for example, from ssw_main
function recalculateAndRedrawTopo(p_recalculatePositions, p_redraw)
{
    let l_ts     = new Date();
    let l_tmpBuf = "";

    try
    {
      if (p_recalculatePositions)
      {
        // Position of the planets relative to the observer's location
        getBodyPositionsTopocentric(m_localTimeStamp);
      }

      if (p_redraw)
      {
        // Clear the SVG array
        m_svgTopo = new Array();

        drawSolarSystemTopo();
      }
    }
    catch (exc)
    {
      myDebugPrint("RecalculateAndRedrawTopo", exc.message);
    }

}   // end of RecalculateAndRedrawTopo



function getBodyPositionsTopocentric(p_ts)
{
  let l_celestialBodyListItem = null;
  let l_astroVector           = null;
  let l_equator               = undefined;
  let l_horizon               = undefined;
  let l_observer              = undefined;
  let l_phiDeg                = 0.0;
  let l_tmpBuf                = "";

  try
  {
    l_observer = m_astronomyData.getObserver("GetBodyPositionsTopocentric");

    if (isNullOrUndefined(l_observer))
    {
      myDebugPrint("GetBodyPositionsTopocentric", ", Keine Ortseinträge mit ObserverLatitude und/oder ObserverLongitude vorhanden");
      return;
    }

    m_topoBodyDict.clear();

    for (let ll_body of BodyList)
    {
      if (ll_body === 'Earth')
      {
        continue;
      }

      l_equator = Astronomy.Equator(ll_body, p_ts, l_observer, true, true);
      l_horizon = Astronomy.Horizon(p_ts, l_observer, l_equator.ra, l_equator.dec, "normal");

      // myDebugPrint("Body", ll_body + ", azimuth: " + l_horizon.azimuth + ",  " + AstronomyData.DegreesToCardinalDetailed(l_horizon.azimuth) + ", altitude: " + l_horizon.altitude.toFixed(2));

      l_celestialBodyListItem = new CelestialBodyListItem(ll_body);

      l_celestialBodyListItem.ItemBodyName            = BodyListNames[BodyList.indexOf(ll_body)];
      l_celestialBodyListItem.ItemXinAU               = l_equator.vec.x;        // im equatorialen System
      l_celestialBodyListItem.ItemYinAU               = l_equator.vec.y;        // im equatorialen System
      l_celestialBodyListItem.ItemZinAU               = l_equator.vec.z;        // im equatorialen System
      l_celestialBodyListItem.ItemRightAscension      = l_equator.ra;           // Stundenwinkel im equatorialen System
      l_celestialBodyListItem.ItemDeclinationDeg      = l_equator.dec;          // Deklination in Grad im equatorialen System
      l_celestialBodyListItem.ItemDistanceFromEarthAU = l_equator.dist;         // Entfernung des Himmelskörpers von der Erde im equatorialen System
      l_celestialBodyListItem.ItemAzimuthDeg          = l_horizon.azimuth;      // Horizontalwinkel im horizontalen System
      l_celestialBodyListItem.ItemAltitudeDeg         = l_horizon.altitude;     // Höhenwinkel im horizontalen System
      l_celestialBodyListItem.ItemAstroTime           = p_ts;

      m_topoBodyDict.set(ll_body, l_celestialBodyListItem);
    }

    // Determine maximum altitude
    m_minAltitude = Math.min(...m_topoBodyDict.values().map(item => item.ItemAltitudeDeg));
    m_maxAltitude = Math.max(...m_topoBodyDict.values().map(item => item.ItemAltitudeDeg));

    myDebugPrint("GetBodyPositionsTopocentric", ": nbr of items: " + m_topoBodyDict.size + ", 1 m_minAltitude: " + m_minAltitude.toFixed(2) + ", m_maxAltitude: " + m_maxAltitude.toFixed(2));

    // Create html table
    createBodyPositionTableTopo();
  }
  catch (exc)
  {
    myDebugPrint("GetBodyPositionsTopocentric", exc.message);
  }

} // end of GetBodyPositionsTopocentric


function createBodyPositionTableTopo()
{
  let l_htmlStr = "";

  try
  {
    l_htmlStr = '<table class="planetPosTable">';
    l_htmlStr += ' <tr>';
    l_htmlStr += ' <th class="planetPosTableHead">Planet</th>';
    l_htmlStr += ' <th class="planetPosTableHead">Stundenwinkel</th>';
    l_htmlStr += ' <th class="planetPosTableHead">Deklination</th>';
    l_htmlStr += ' <th class="planetPosTableHead">Altitude</th>';
    l_htmlStr += ' <th class="planetPosTableHead">Azimut</th>';
    l_htmlStr += '  </tr>';

    for (const ll_bodyListItem of m_topoBodyDict.values())
    {
      l_htmlStr += ' <tr class="planetPosTableRow">';
      l_htmlStr += '  <td class="planetPosTableData planetPosTableAlignLeft">';
      l_htmlStr += ll_bodyListItem.ItemBodyName;
      l_htmlStr += '  </td >';

      l_htmlStr += '  <td class="planetPosTableData">';
      l_htmlStr += ll_bodyListItem.ItemRightAscension.toFixed(1);
      l_htmlStr += '  </td >';

      l_htmlStr += '  <td class="planetPosTableData">';
      l_htmlStr += (new SexagesimalAngle(ll_bodyListItem.ItemDeclinationDeg)).ToStringDegMin(false);
      l_htmlStr += '  </td >';

      l_htmlStr += '  <td class="planetPosTableData">';
      l_htmlStr += (new SexagesimalAngle(ll_bodyListItem.ItemAltitudeDeg)).ToStringDegMin(false);
      l_htmlStr += '  </td >';

      l_htmlStr += '  <td class="planetPosTableData">';
      l_htmlStr += (new SexagesimalAngle(ll_bodyListItem.ItemAzimuthDeg)).ToStringDegMin(false);
      l_htmlStr += '  </td >';

      l_htmlStr += '  </tr>';
    }

    l_htmlStr += '</table>';

    m_bodyPositionTableTopo = l_htmlStr;
  }
  catch (exc)
  {
    myDebugPrint("CreateBodyPositionTableTopo", exc.message);
  }

} // end of CreateBodyPositionTableTopo



function drawSolarSystemTopo()
{
  let l_bodyListItem = null;
  let l_retObjBodyPos = undefined;
  let l_sortedBodyProps = undefined;
  let l_svgStr = "";
  let l_textWidth = 0.0;
  let l_textHeight = 0.0;
  let l_color = m_cfgTopo.ColorFillCelestialBody;

  try
  {
    if (isNullOrUndefined(m_topoBodyDict) || isBodyBelowHorizon === 0)
    {
      window.alert("m_topoBodyDict ist leer");
      return;
    }

    l_svgStr = '<svg width="100%" height="100%" viewBox="';
    l_svgStr += m_cfgTopo.MinX;
    l_svgStr += ', ';
    l_svgStr += m_cfgTopo.MinY;
    l_svgStr += ', ';
    l_svgStr += Math.abs(m_cfgTopo.MinX) + m_cfgTopo.MaxX;
    l_svgStr += ', ';
    l_svgStr += Math.abs(2 * m_cfgTopo.MinY);
    l_svgStr += '"';
    l_svgStr += ' preserveAspectRatio = "xMidYMid meet" xmlns="http://www.w3.org/2000/svg"> ';

    // Add SVG string for drawing parameters to the array
    m_svgTopo.push(l_svgStr);

    // Background
    // l_svgStr = '<rect x="';
    // l_svgStr += m_cfgTopo.MinX;
    // l_svgStr += '" y="';
    // l_svgStr += m_cfgTopo.MinY;
    // l_svgStr += '" width="';
    // l_svgStr += Math.abs(m_cfgTopo.MinX) + m_cfgTopo.MaxX;
    // l_svgStr += '" height="';
    // l_svgStr += Math.abs(2 * m_cfgTopo.MinY);
    // l_svgStr += '" stroke="';
    // l_svgStr += "black";
    // l_svgStr += '" stroke-width="';
    // l_svgStr += 1.0;
    // l_svgStr += '" fill="';
    // l_svgStr += m_cfgTopo.ColorDrawingBackground;
    // l_svgStr += '"></rect>';

    // m_svgTopo.push(l_svgStr);

    // Start and end coordinates for the vertical tick marks
    m_xFirstHTickmark = m_cfgTopo.MinX + m_cfgTopo.DrawingMarginLeft + m_cfgTopo.OffsetXHorLines;
    m_xLastHTickmark  = m_cfgTopo.MaxX - m_cfgTopo.DrawingMarginRight - m_cfgTopo.MarginRightHorizonLine - m_cfgTopo.OffsetXHorLines;

    drawVerticalScale();
    drawHorizontalScale();

    // Title row
    l_textHeight = Number(m_cfgTopo.SysFontSizeTitle.substring(0, m_cfgTopo.SysFontSizeTitle.length - 2));

    l_svgStr = '<text fill="';
    l_svgStr += m_cfgTopo.ColorHorizonLine;
    l_svgStr += '" font-weight="bold" font-size="';
    l_svgStr += m_cfgTopo.SysFontSizeTitle;
    l_svgStr += '" x="';
    l_svgStr += m_cfgTopo.MinX + m_cfgTopo.DrawingMarginLeft + m_cfgTopo.OffsetXLettering - 5;
    l_svgStr += '" y="';
    l_svgStr += (m_cfgTopo.MinY + m_cfgTopo.DrawingMarginTop + l_textHeight).toFixed(2);
    l_svgStr += '">';
    l_svgStr += m_astronomyData.getObserverDisplayLine("DrawVerticalScale");
    l_svgStr += '</text>';

    m_svgTopo.push(l_svgStr);


    // Determine positions of the celestial bodies
    m_drawingAreaXDir        = m_xLastHTickmark - m_xFirstHTickmark; // Size of the drawing area in the x-direction
    m_positivDrawingAreaYDir = m_yHorizonLine - m_yFirstVTickMark;   // Size of the drawing area in the positive y-direction
    m_negativDrawingAreaYDir = m_yLastVTickMark - m_yHorizonLine;    // Size of the drawing area in the negative y-direction

    // Create a body properties object for all celestial bodies (excluding Earth)
    for (let ll_body of BodyList)
    {
      if ((ll_body === "Earth") || (ll_body === "Pluto"))
      {
        continue;
      }

      l_bodyListItem  = m_topoBodyDict.get(ll_body);
      l_retObjBodyPos = getBodyPos(l_bodyListItem);

      // Determine available space for letteringing the celestial bodies
      l_textWidth  = getTextWidth(l_bodyListItem.ItemBodyName, (m_cfgTopo.SysFontSizeBodyLettering + " system-ui"));
      l_textHeight = Number(m_cfgTopo.SysFontSizeBodyLettering.substring(0, m_cfgTopo.SysFontSizeBodyLettering.length - 2));
      // myDebugPrint("PlanetLettering", "width: " + l_textWidth.toFixed(2) + ", text: " + p_bodyListItem.ItemBodyName);

      bodyPropsTopo[ll_body].Body       = l_bodyListItem.ItemBody;
      bodyPropsTopo[ll_body].BodyName   = l_bodyListItem.ItemBodyName;
      bodyPropsTopo[ll_body].BodyX      = l_retObjBodyPos.BodyX;
      bodyPropsTopo[ll_body].BodyY      = l_retObjBodyPos.BodyY;
      bodyPropsTopo[ll_body].DeltaX     = l_retObjBodyPos.DeltaX;
      bodyPropsTopo[ll_body].DeltaY     = l_retObjBodyPos.DeltaY;
      bodyPropsTopo[ll_body].Altitude   = l_bodyListItem.ItemAltitudeDeg;
      bodyPropsTopo[ll_body].Azimuth    = l_bodyListItem.ItemAzimuthDeg;
      bodyPropsTopo[ll_body].TextWidth  = l_textWidth;
      bodyPropsTopo[ll_body].TextHeight = l_textHeight;
      // bodyPropsTopo[ll_body].TextPos    = 0;  // Identify whether the calculated text position is to the left, right, etc.
      bodyPropsTopo[ll_body].IfBranch   = 0;  // is the number of the 'if' branch that determined the text position
    }

    // console.log(bodyPropsTopo);

    // for testing purposes, set a fixed planetary position
    if (m_cfgTopo.FlagTestTextPlacement === true)
    {
      createBodyPropsTableForTest();
    }

    // sort the list of body properties by ascending X-coordinate
    l_sortedBodyProps = Object.entries(bodyPropsTopo).sort(function([, a], [, b]) { return a.BodyX - b.BodyX; });

    // console.log(l_sortedBodyProps);


    // draw bodies and vertical lines (plumb lines, Loglinien)
    for (let ll_body of BodyList)
    {
      if ((ll_body === "Earth") || (ll_body === "Pluto"))
      {
        continue;
      }

      if (ll_body === 'Sun')
      {
        l_color = m_cfgTopo.ColorBodySun;
      }
      else if (ll_body === 'Moon')
      {
        l_color = m_cfgTopo.ColorBodyMoon;
      }
      else if (ll_body === 'Mercury')
      {
        l_color = m_cfgTopo.ColorBodyMercury;
      }
      else if (ll_body === 'Venus')
      {
        l_color = m_cfgTopo.ColorBodyVenus;
      }
      else if (ll_body === 'Mars')
      {
        l_color = m_cfgTopo.ColorBodyMars;
      }
      else if (ll_body === 'Jupiter')
      {
        l_color = m_cfgTopo.ColorBodyJupiter;
      }
      else if (ll_body === 'Saturn')
      {
        l_color = m_cfgTopo.ColorBodySaturn;
      }
      else if (ll_body === 'Uranus')
      {
        l_color = m_cfgTopo.ColorBodyUranus;
      }
      else if (ll_body === 'Neptune')
      {
        l_color = m_cfgTopo.ColorBodyNeptune;
      }
      // else if (ll_body === 'Pluto')
      // {
      //   l_color = m_cfgTopo.ColorBodyPluto;
      // }
      else
      {
        l_color = m_cfgTopo.ColorFillCelestialBody;
      }


      // represent celestial bodies as circles
      l_svgStr = '<circle r="';
      l_svgStr += (ll_body === 'Sun') ? (m_cfgTopo.SysSunCircleDiameter / 2.0) : (m_cfgTopo.SysBodyCircleDiameter / 2.0);
      l_svgStr += '" cx="';
      l_svgStr += bodyPropsTopo[ll_body].BodyX.toFixed(2);
      l_svgStr += '" cy="';
      l_svgStr += bodyPropsTopo[ll_body].BodyY.toFixed(2);
      l_svgStr += '" fill="';
      l_svgStr += l_color;
      l_svgStr += '" stroke="';
      l_svgStr += m_cfgTopo.ColorStrokeCelestialBody;
      l_svgStr += '" stroke-width="';
      l_svgStr += m_cfgTopo.SysLineWidthCelestialBody;
      l_svgStr += '" data-id="';
      l_svgStr += ll_body;
      l_svgStr += '" onclick="onTopoBody_Click(this)"';
      l_svgStr += '>';
      l_svgStr += '</circle>';

      m_svgTopo.push(l_svgStr);


      // vertical line from the body to the horizon
      l_svgStr = '<line x1="';
      l_svgStr += bodyPropsTopo[ll_body].BodyX.toFixed(2);
      l_svgStr += '" y1="';
      l_svgStr += m_yHorizonLine.toFixed(2);
      l_svgStr += '" x2="';
      l_svgStr += bodyPropsTopo[ll_body].BodyX.toFixed(2);
      l_svgStr += '" y2="';
      l_svgStr += bodyPropsTopo[ll_body].BodyY.toFixed(2);
      l_svgStr += '" stroke="';
      l_svgStr += m_cfgTopo.ColorStraightDownLine;
      l_svgStr += '" stroke-width="';
      l_svgStr +=  m_cfgTopo.SysLineWidthStraightDownLine;
      l_svgStr += '">';
      l_svgStr += '</line>';

      m_svgTopo.push(l_svgStr);

      // for testing purposes
      // DrawBodyLetteringBoxes(m_topoBodyDict.get(ll_body), bodyPropsTopo[ll_body]);


      // determine lettering positions and add letterings (analogous to MayaTzolkin-Topo)
      calculateSpaceForBodyLettering(l_sortedBodyProps.find(item => item[0] === ll_body)[1], l_sortedBodyProps);
    }


    // test for lettering positions, analogous to MayaTzolkin-Topo
    // console.log("m_drawingAreaXDir: " + m_drawingAreaXDir);
    // console.log("m_positivDrawingAreaYDir: " + m_positivDrawingAreaYDir);
    // console.log("m_negativDrawingAreaYDir: " + m_negativDrawingAreaYDir);
    // CalculateSpaceForBodyLettering(l_sortedBodyProps.find(item => item[0] === "Venus")[1], l_sortedBodyProps);


    // determine lettering positions
    // if (ll_body === 'Sun') || (ll_body === 'Mercury'))
    // {
    // }
    // CalculateBodyLetteringPosition(l_sortedBodyProps);


    // place a settings button in the top-right corner
    drawSettingsButton();

    // draw an additional, larger moon symbol
    drawMoonAdditional();


    myDebugPrint("DrawSolarSystemTopocentric",", Anzahl SVG-Elemente: " + m_svgTopo.length);

    // closing tag
    l_svgStr = '</svg>';
    m_svgTopo.push(l_svgStr);

    // myDebugPrint("DrawSolarSystemTopocentric", m_svgTopo.join("\n"));

    if (m_containerSVG != undefined)
    {
      m_containerSVG.innerHTML = m_svgTopo.join("\n");
    }
  }
  catch (exc)
  {
    myDebugPrint("DrawSolarSystemTopocentric", exc.message);
  }

} // end of DrawSolarSystemTopocentric


function getBodyPos(p_bodyListItem)
{
  let l_deltaX = 0.0;
  let l_deltaY = 0.0;
  let l_bodyX  = 0.0;
  let l_bodyY  = 0.0;

  try
  {
    // determine the X-coordinate position based on the azimuth
    l_deltaX = m_drawingAreaXDir / 360.0 * p_bodyListItem.ItemAzimuthDeg;

    // determine the Y-coordinate position based on the altitude (elevation angle)
    if (p_bodyListItem.ItemAltitudeDeg === 0.0)
    {
      l_deltaY = 0.0;
    }
    else if (p_bodyListItem.ItemAltitudeDeg > 0.0)
    {
      l_deltaY = m_positivDrawingAreaYDir / m_vScaleMaxValue * p_bodyListItem.ItemAltitudeDeg;
    }
    else
    {
      l_deltaY = m_negativDrawingAreaYDir / Math.abs(m_vScaleMinValue) * p_bodyListItem.ItemAltitudeDeg;
    }

    l_bodyX = m_xFirstHTickmark + l_deltaX;
    l_bodyY = m_yHorizonLine - l_deltaY;
  }
  catch (exc)
  {
    myDebugPrint("getBodyPos", exc.message);
  }

  return {
    BodyX: l_bodyX,
    BodyY: l_bodyY,
    DeltaX: l_deltaX,
    DeltaY: l_deltaY
  };

} // end of getBodyPos



// function CalculateBodyLetteringPosition(p_sortedBodyProps)
// {
//   let l_postion = { Unknown: 0, Top: 1, Bottom: 2, Left: 3, Right: 4 };
//   let l_isOnHorizon = false;
//   let l_bodyPosActual = undefined;
//   let l_bodyPosLeft = undefined;
//   let l_bodyPosRight = undefined;
//   let l_isLeft = false;
//   let l_isRight = false;
//   let l_isTop = false;
//   let l_isBtm = false;
//   let l_offsetX = 0.0;
//   let l_offsetY = 0.0;
//   let l_placementDone = false;
//   let l_dxNeighbourL = 0.0;
//   let l_dxNeighbourR = 0.0;
//   let l_dyNeighbourL = 0.0;
//   let l_dyNeighbourR = 0.0;
//   let l_dx = 0.0;
//   let l_dy = 0.0;
//   let l_lastPosition = l_postion.Unknown;


//   // gute Konstellation zum Test ist der 9.3.1926, da sind bis zu 6 Planeten sehr eng beieinagner

//   try
//   {
//     for (let ll_index = 0; ll_index < p_sortedBodyProps.length; ll_index++)
//     {
//       l_bodyPosActual = p_sortedBodyProps[ll_index][1];
//       l_bodyPosLeft = (ll_index === 0) ? undefined : p_sortedBodyProps[ll_index - 1][1];
//       l_bodyPosRight  = (ll_index < p_sortedBodyProps.length - 1) ? p_sortedBodyProps[ll_index + 1][1] : undefined;

//       // myDebugPrint("Body", l_bodyPosActual.Body.padStart(7, ' ') +
//       //   ",  N: "   + l_bodyPosActual.BodyName.padStart(7, ' ') +
//       //   ",  L: "   + ((isNullOrUndefined(l_bodyPosLeft) ? "      -" : l_bodyPosLeft.Body.padStart(7, ' '))) +
//       //   ",  R: "   + ((isNullOrUndefined(l_bodyPosRight) ? "      -" : l_bodyPosRight.Body.padStart(7, ' '))) +
//       //   ",  X: "   + (l_bodyPosActual.BodyX).toFixed(2).padStart(6, ' ') +
//       //   ",  Y: "   + (l_bodyPosActual.BodyY).toFixed(2).padStart(7, ' ') +
//       //   ",  dX: "  + (l_bodyPosActual.DeltaX).toFixed(2).padStart(6, ' ') +
//       //   ",  dY: "  + (l_bodyPosActual.DeltaY).toFixed(2).padStart(7, ' ') +
//       //   ",  Alt: " + (l_bodyPosActual.Altitude).toFixed(2).padStart(6, ' ') +
//       //   ",  tw: "  + (l_bodyPosActual.TextWidth).toFixed(2).padStart(5, ' ') +
//       //   ",  th: "  + l_bodyPosActual.TextHeight
//       // );

//       l_placementDone = false;
//       l_isOnHorizon = (l_bodyPosActual.Altitude >= -m_cfgTopo.SysDegreeOnHorizon) && (l_bodyPosActual.Altitude <= m_cfgTopo.SysDegreeOnHorizon);

//       l_dxNeighbourL = (l_bodyPosLeft === undefined) ? ((ll_index === 0) ? l_bodyPosActual.DeltaX : 9999) : l_bodyPosLeft.BodyX - l_bodyPosActual.BodyX;
//       l_dxNeighbourR = (l_bodyPosRight === undefined) ? ((ll_index === p_sortedBodyProps.length - 1) ? m_xLastHTickmark - l_bodyPosActual.DeltaX : 9999) : l_bodyPosRight.BodyX - l_bodyPosActual.BodyX;
//       l_dyNeighbourL = (l_bodyPosLeft === undefined) ? 9999 : l_bodyPosLeft.DeltaY - l_bodyPosActual.DeltaY;
//       l_dyNeighbourR = (l_bodyPosRight === undefined) ? 9999 : l_bodyPosRight.DeltaY - l_bodyPosActual.DeltaY;

//       // myDebugPrint("Body:", l_bodyPosActual.Body + ", l_dxNeighbourL: " + l_dxNeighbourL.toFixed(2) + ", l_dxNeighbourR: " + l_dxNeighbourR.toFixed(2) + ", l_dyNeighbourL: " + l_dyNeighbourL.toFixed(2) + ", l_dyNeighbourR: " + l_dyNeighbourR.toFixed(2));


//       if (l_placementDone === false)
//       {
//         if ((Math.abs(l_dxNeighbourR) > l_bodyPosActual.TextWidth + 10))
//         {
//           // ausreichend Platz auf rechter Seite, Textposition rechts
//           l_bodyPosActual.TextPos = l_postion.Right;
//           l_bodyPosActual.IfBranch = 10;
//           l_placementDone = true;
//           l_isLeft = false, l_isRight = true, l_isTop = false, l_isBtm = false, l_offsetX = 0.0, l_offsetY = 0.0;
//         }

//         else if ((Math.abs(l_dxNeighbourL) > l_bodyPosActual.TextWidth + 10))
//         {
//           // Textposition links (default, Einschränkungen in nachfolgender Abfrage)
//           l_bodyPosActual.TextPos = l_postion.Left;
//           l_bodyPosActual.IfBranch = 20;
//           l_placementDone = true;
//           l_isLeft = true, l_isRight = false, l_isTop = false, l_isBtm = false, l_offsetX = 0.0, l_offsetY = 0.0;

//           if ((Math.abs(l_dxNeighbourL) < (l_bodyPosActual.TextWidth * 2)) && (Math.abs(l_dyNeighbourL) < l_bodyPosActual.TextHeight))
//           {
//             // der linke Nachbar liegt auf gleicher Höhe UND der horizontale Abstand könnte zu Textüberlappungen führen
//             // console.log("links gleiche Höhe (pos links), dx: " + Math.abs(l_dxNeighbourL).toFixed(1) + ", dy: " + Math.abs(l_dyNeighbourL).toFixed(1) + ", tw: " + (l_bodyPosActual.TextWidth * 2).toFixed(1) + ", th: " + l_bodyPosActual.TextHeight + ", " + l_bodyPosActual.BodyName + " - " + ((l_bodyPosLeft === undefined) ? "-" : l_bodyPosLeft.BodyName) + ", last: " + l_lastPosition);

//             if (l_lastPosition === l_postion.Right)
//             {
//               // beim linken Nachbar geht die Beschriftung nach rechts.
//               // Textposition links mit Offset
//               l_bodyPosActual.TextPos = l_postion.Left;
//               l_bodyPosActual.IfBranch = 21;
//               l_placementDone = true;
//              l_isLeft = true, l_isRight = false, l_isTop = false, l_isBtm = false, l_offsetX = -10.0, l_offsetY = (l_bodyPosActual.Altitude > 0) ? (Math.abs(l_dyNeighbourL) + l_bodyPosActual.TextHeight) : -(Math.abs(l_dyNeighbourL) + l_bodyPosActual.TextHeight);
//             }
//           }
//         }
//       }


//       if (l_placementDone === false)
//       {
//         if ((Math.abs(l_dxNeighbourR) < l_bodyPosActual.TextWidth) && (Math.abs(l_dyNeighbourR) > (l_bodyPosActual.TextHeight * 1)))
//         {
//           // Rechter Nachbar liegt eng aber ist nicht auf gleicher Höhe
//           // console.log("rechts eng, ungleiche Höhe (pos rechts), dx: " + Math.abs(l_dxNeighbourR).toFixed(1) + ", dy: " + Math.abs(l_dyNeighbourR).toFixed(1) + ", tw: " + l_bodyPosActual.TextWidth.toFixed(1) + ", th: " + l_bodyPosActual.TextHeight + ", " + l_bodyPosActual.BodyName + " - " + ((l_bodyPosLeft === undefined) ? "-" : l_bodyPosLeft.BodyName) + ", last: " + l_lastPosition);
//           // Textposition rechts
//           l_bodyPosActual.TextPos = l_postion.Right;
//           l_bodyPosActual.IfBranch = 11;
//           l_placementDone = true;
//           l_isLeft = false, l_isRight = true, l_isTop = false, l_isBtm = false, l_offsetX = 0.0, l_offsetY = 0.0;
//         }

//         else if ((Math.abs(l_dxNeighbourL) < l_bodyPosActual.TextWidth) && (Math.abs(l_dyNeighbourL) > (l_bodyPosActual.TextHeight * 1)))
//         {
//           // Linker Nachbar liegt eng aber ist nicht auf gleicher Höhe
//           // console.log("links eng, ungleiche Höhe (pos links), dx: " + Math.abs(l_dxNeighbourL).toFixed(1) + ", dy: " + Math.abs(l_dyNeighbourL).toFixed(1) + ", tw: " + l_bodyPosActual.TextWidth.toFixed(1) + ", th: " + l_bodyPosActual.TextHeight + ", " +  l_bodyPosActual.BodyName + " - " + ((l_bodyPosLeft === undefined) ? "-" : l_bodyPosLeft.BodyName)  + ", last: " + l_lastPosition);
//           if (ll_index > 0)
//           {
//             // Textposition links, nur wenn es nicht die erste Position ist (Skala)
//             l_bodyPosActual.TextPos = l_postion.Left;
//             l_bodyPosActual.IfBranch = 22;
//             l_placementDone = true;
//             l_isLeft = true, l_isRight = false, l_isTop = false, l_isBtm = false, l_offsetX = 0.0;
//           }
//         }
//       }


//       if (l_placementDone === false)
//       {
//         if ((Math.abs(l_dxNeighbourR) < l_bodyPosActual.TextWidth) && (Math.abs(l_dyNeighbourR) < (l_bodyPosActual.TextHeight / 2)))
//         {
//           // der rechte Nachbar liegt auf gleicher Höhe
//           // console.log("rechts gleiche Höhe (pos rechts), dx: " + Math.abs(l_dxNeighbourR).toFixed(1) + ", dy: " + Math.abs(l_dyNeighbourR).toFixed(1) + ", tw: " + l_bodyPosActual.TextWidth.toFixed(1) + ", th: " + l_bodyPosActual.TextHeight + ", " +  l_bodyPosActual.BodyName + " - " + ((l_bodyPosRight === undefined) ? "-" : l_bodyPosRight.BodyName) + ", last: " + l_lastPosition);
//           // Textposition rechts mit Offset
//           l_bodyPosActual.TextPos = l_postion.Right;
//           l_bodyPosActual.IfBranch = 12;
//           l_placementDone = true;
//           l_isLeft = false, l_isRight = true, l_isTop = false, l_isBtm = false, l_offsetX = 10.0, l_offsetY =  l_offsetY = (l_bodyPosActual.Altitude > 0) ? (Math.abs(l_dyNeighbourR) + l_bodyPosActual.TextHeight) : -(Math.abs(l_dyNeighbourR) + l_bodyPosActual.TextHeight);
//         }

//         else if ((Math.abs(l_dxNeighbourL) < l_bodyPosActual.TextWidth) && (Math.abs(l_dyNeighbourL) < (l_bodyPosActual.TextHeight / 2)))
//         {
//           // der linke Nachbar liegt auf gleicher Höhe
//           // console.log("links gleiche Höhe (pos links):, dx: " + Math.abs(l_dxNeighbourL).toFixed(1) + ", dy: " + Math.abs(l_dyNeighbourL).toFixed(1) + ", tw: " + l_bodyPosActual.TextWidth.toFixed(1) + ", th: " + l_bodyPosActual.TextHeight + ", " +  l_bodyPosActual.BodyName + " - " + ((l_bodyPosLeft === undefined) ? "-" : l_bodyPosLeft.BodyName)  + ", last: " + l_lastPosition);
//           // Textposition links mit Offset
//           l_bodyPosActual.TextPos = l_postion.Left;
//           l_bodyPosActual.IfBranch = 23;
//           l_placementDone = true;
//           l_isLeft = true, l_isRight = false, l_isTop = false, l_isBtm = false, l_offsetX = -10.0,  l_offsetY = (l_bodyPosActual.Altitude > 0) ? (Math.abs(l_dyNeighbourL) + l_bodyPosActual.TextHeight) : -(Math.abs(l_dyNeighbourL) + l_bodyPosActual.TextHeight);
//         }
//       }


//       // keine der vorherigen Bedingungen hat gegriffen; Beschriftung fest rechts
//       if (l_placementDone === false)
//       {
//         // Textposition rechts
//           l_bodyPosActual.TextPos = l_postion.Right;
//           l_bodyPosActual.IfBranch = 30;
//           l_placementDone = true;
//           l_isLeft = false, l_isRight = true, l_isTop = false, l_isBtm = false, l_offsetX = 0.0, l_offsetY = 0.0;
//       }

//       if (l_placementDone)
//       {
//         DrawBodyLettering(l_isLeft, l_isRight, l_isTop, l_isBtm, l_offsetX, l_offsetY, l_isOnHorizon, l_bodyPosActual);

//         if (l_isTop) {
//           l_lastPosition = l_postion.Top;
//         }
//         else if (l_isBtm) {
//           l_lastPosition = l_postion.Bottom;
//         }
//         else if (l_isLeft) {
//           l_lastPosition = l_postion.Left;
//         }
//         else if (l_isRight) {
//           l_lastPosition = l_postion.Right;
//         }
//         else {
//           l_lastPosition = l_postion.Unknown;
//         }

//         // myDebugPrint("", "Body: " + l_bodyPosActual.BodyName + ", lastPos: " + l_lastPosition);
//       }
//     }
//   }
//   catch (exc)
//   {
//     myDebugPrint("CalculateBodyLetteringPosition", exc.message);
//   }

// } // end of CalculateBodyLetteringPosition



function drawBodyLettering(p_isLeft, p_isRight, p_isTop, p_isBtm, p_offsetX, p_offsetY, p_isHorizon, p_actualBodyProps)
{
  let l_textX = 0.0;
  let l_textY = 0.0;
  let l_svgStr = "";
  let l_bodyRadius = 0;
  let l_gap = 4.0;  // distance between the body and the text

  try
  {
    l_bodyRadius = (p_actualBodyProps.Body === "Sun") ? m_cfgTopo.SysSunCircleDiameter / 2.0 : m_cfgTopo.SysBodyCircleDiameter / 2.0;

    if (p_isLeft)
    {
      l_textX = p_actualBodyProps.BodyX - l_bodyRadius - l_gap - p_actualBodyProps.TextWidth + p_offsetX;
      l_textY = p_actualBodyProps.BodyY + (p_actualBodyProps.TextHeight / 3.5) + p_offsetY;
    }

    if (p_isRight)
    {
      l_textX = p_actualBodyProps.BodyX + l_bodyRadius + l_gap + p_offsetX;
      l_textY = p_actualBodyProps.BodyY + (p_actualBodyProps.TextHeight / 3.5) + p_offsetY;
    }

    if (p_isTop)
    {
      l_textX = p_actualBodyProps.BodyX - (p_actualBodyProps.TextWidth / 2.0) + p_offsetX;;
      l_textY = p_actualBodyProps.BodyY - l_bodyRadius - (p_actualBodyProps.TextHeight / 2) - p_offsetY;
    }

    if (p_isBtm)
    {
      l_textX = p_actualBodyProps.BodyX - (p_actualBodyProps.TextWidth / 2.0) + p_offsetX;;
      l_textY = p_actualBodyProps.BodyY + l_bodyRadius + p_actualBodyProps.TextHeight + p_offsetY;
    }

    if (p_isHorizon)
    {
      drawTextBoxUnderlay(l_textX, l_textY - p_actualBodyProps.TextHeight + 4, p_actualBodyProps.TextWidth + 2, p_actualBodyProps.TextHeight - 3);
    }

    l_svgStr = '<text id="idText'
    l_svgStr += p_actualBodyProps.Body;
    l_svgStr += '" class="svgText" fill = "';
    l_svgStr += m_cfgTopo.ColorBodyLettering;
    l_svgStr += '" font-weight="bold" font-size="';
    l_svgStr += m_cfgTopo.SysFontSizeBodyLettering;
    l_svgStr += '" x="';
    l_svgStr += l_textX.toFixed(2);
    l_svgStr += '" y="';
    l_svgStr += l_textY.toFixed(2);
    l_svgStr += '" data-id="';
    l_svgStr += p_actualBodyProps.Body;
    l_svgStr += '" onclick="onTopoBody_Click(this)"';
    l_svgStr += '>';
    l_svgStr += p_actualBodyProps.BodyName;
    l_svgStr += '</text>';

    m_svgTopo.push(l_svgStr);
  }
  catch (exc)
  {
    myDebugPrint("DrawBodyLettering", exc.message);
  }

} // end of DrawBodyLettering


function drawBodyLetteringBoxes(p_bodyListItem, p_dataBodyPropteries)
{
  let l_returnObjFreeSides = undefined;
  let l_textX = 0.0;
  let l_textY = 0.0;
  let l_svgStr = "";
  let l_textPlacementDone = false;

  try
  {
    // l_dataRect contains the coordinates of the rectangles for the four possible lettering positions
    let l_dataRect = {
      "RightX": p_dataBodyPropteries.BodyX + 8,
      "RightY": p_dataBodyPropteries.BodyY - (p_dataBodyPropteries.TextHeight / 2),
      "LeftX":  p_dataBodyPropteries.BodyX - p_dataBodyPropteries.TextWidth - 8,
      "LeftY":  p_dataBodyPropteries.BodyY - (p_dataBodyPropteries.TextHeight / 2),
      "TopX":   p_dataBodyPropteries.BodyX - (p_dataBodyPropteries.TextWidth / 2),
      "TopY":   p_dataBodyPropteries.BodyY - p_dataBodyPropteries.TextHeight - 8,
      "BtmX":   p_dataBodyPropteries.BodyX - (p_dataBodyPropteries.TextWidth / 2),
      "BtmY":   p_dataBodyPropteries.BodyY + (p_dataBodyPropteries.TextHeight / 2),
      "Width":  p_dataBodyPropteries.TextWidth,
      "Height": p_dataBodyPropteries.TextHeight
    };

    drawTextBoxOutline(l_dataRect.RightX, l_dataRect.RightY, l_dataRect.Width, l_dataRect.Height);
    drawTextBoxOutline(l_dataRect.LeftX, l_dataRect.LeftY, l_dataRect.Width, l_dataRect.Height);
    drawTextBoxOutline(l_dataRect.TopX, l_dataRect.TopY, l_dataRect.Width, l_dataRect.Height);
    drawTextBoxOutline(l_dataRect.BtmX, l_dataRect.BtmY, l_dataRect.Width, l_dataRect.Height);
  }
  catch (exc)
  {
    myDebugPrint("DrawBodyLetteringBoxes", exc.message);
  }

} // end of DrawBodyLetteringBoxes


function drawTextBoxOutline(p_x, p_y, p_width, p_height)
{
  let l_svgStr = "";

  l_svgStr = '<rect x="';
  l_svgStr += p_x.toFixed(2);
  l_svgStr += '" y="';
  l_svgStr += p_y.toFixed(2);
  l_svgStr += '" width="';
  l_svgStr += p_width.toFixed(2);
  l_svgStr += '" height="';
  l_svgStr += p_height.toFixed(2);
  l_svgStr += '" stroke="';
  l_svgStr += "red";
  l_svgStr += '" stroke-width="';
  l_svgStr += 0.5;
  l_svgStr += '" fill="none">';
  l_svgStr += '</rect>';

  m_svgTopo.push(l_svgStr);
}


// draws a rectangle filled with the background color, which serves as a backdrop
// for the planetary lettering when the planet is positioned on the horizon
function drawTextBoxUnderlay(p_x, p_y, p_width, p_height)
{
  let l_svgStr = "";

  l_svgStr = '<rect x="';
  l_svgStr += p_x.toFixed(2);
  l_svgStr += '" y="';
  l_svgStr += p_y.toFixed(2);
  l_svgStr += '" width="';
  l_svgStr += p_width.toFixed(2);
  l_svgStr += '" height="';
  l_svgStr += p_height.toFixed(2);
  l_svgStr += '" fill="';
  l_svgStr += m_cfgTopo.ColorDrawingBackground;
  l_svgStr += '">';
  l_svgStr += '</rect>';

  m_svgTopo.push(l_svgStr);
}


function drawVerticalScale()
{
  let l_tickDistance = 0;
  let l_graduationCount = 0;
  let l_scaleCurrentValue = 0.0;
  let l_xPos = 0.0;
  let l_topPos = 0.0;
  let l_min = 0.0;
  let l_max = 0.0;
  let l_yActualTickMark = 0.0;
  let l_yTickMarks = m_cfgTopo.MinY;
  let l_maxWidthScaleLettering = 20;  // Text width of the scale values
  let l_svgStr = "";

  try
  {
    l_min = Math.sign(m_minAltitude) * (Math.round((Math.abs(m_minAltitude) + 5) / 10.0)) * 10;
    l_max = Math.sign(m_maxAltitude) * (Math.round((Math.abs(m_maxAltitude) + 5) / 10.0)) * 10;

    myDebugPrint("DrawVerticalScale", "2 m_minAltitude: " + l_min + ", m_maxAltitude: " + l_max);

    // If the positive/negative altitude is very close to the nearest positive/negative ten-degree division,
    // l_min is decreased or l_max is increased so that the celestial body does not overlap with the horizontal
    // scale or the heading.
    if (l_min < 0)
    {
        if ((Math.abs(l_min) - Math.abs(m_minAltitude)) < 3.0)
        {
            l_min -= 10;
        }
    }

    if (l_max > 0)
    {
        if ((Math.abs(l_max) - Math.abs(m_maxAltitude)) < 3.0)
        {
            l_max += 10;
        }
    }

    myDebugPrint("DrawVerticalScale", "3 m_minAltitude: " + l_min + ", m_maxAltitude: " + l_max);

    // The minimum scale limits are -20/20
    m_vScaleMinValue = (l_min > -20)  ? -20 : l_min;
    m_vScaleMaxValue = (l_max <  10)  ?  20 : l_max;

    l_graduationCount = 1 + ((m_vScaleMaxValue + Math.abs(m_vScaleMinValue)) / 10);

    myDebugPrint("DrawVerticalScale", "m_vScaleMinValue: " + m_vScaleMinValue + ", m_vScaleMaxValue: " + m_vScaleMaxValue + ", l_graduationCount: " + l_graduationCount);

    l_tickDistance = (Math.abs(m_cfgTopo.MinY) + Math.abs(m_cfgTopo.MaxY) - m_cfgTopo.DrawingMarginTop - m_cfgTopo.DrawingMarginBottom - m_cfgTopo.SpaceHorizontalLettering) / (l_graduationCount + 1);
    l_xPos = m_cfgTopo.DrawingMarginLeft;
    l_scaleCurrentValue = m_vScaleMaxValue;

    // Display the drawing area and margins for testing purposes
    // DrawDrawingBoundariesAndMargins();

    // Initial values
    l_yTickMarks = m_cfgTopo.MinY + m_cfgTopo.DrawingMarginTop + m_cfgTopo.OffsetYvScale;
    m_yFirstVTickMark = l_yTickMarks;

    for (let ll_count = 0; ll_count < l_graduationCount; ll_count+=1)
    {
      l_yActualTickMark = l_yTickMarks + (ll_count * l_tickDistance);

      // if (ll_count === 0) { m_yFirstVTickMark = l_yActualTickMark; }

      // Draw vertical scale marks
      l_svgStr = '<line x1="';
      l_svgStr += m_cfgTopo.DrawingMarginLeft + m_cfgTopo.OffsetXHorTickLines;
      l_svgStr += '" y1="';
      l_svgStr += l_yActualTickMark.toFixed(2);
      l_svgStr += '" x2="';
      l_svgStr += m_cfgTopo.DrawingMarginLeft + m_cfgTopo.OffsetXHorTickLines + m_cfgTopo.TickMarkHLongLength;
      l_svgStr += '" y2="';
      l_svgStr += l_yActualTickMark.toFixed(2);
      l_svgStr += '" stroke="';
      l_svgStr += m_cfgTopo.ColorScaleLettering;
      l_svgStr += '" stroke-width="';
      l_svgStr += m_cfgTopo.SysLineWidthVScale;
      l_svgStr += '">';
      l_svgStr += '</line>';

      m_svgTopo.push(l_svgStr);


      // Draw the horizon and auxiliary lines
      if (l_scaleCurrentValue != 0)
      {
        l_svgStr = '<line x1="';
        l_svgStr += m_cfgTopo.MinX + m_cfgTopo.DrawingMarginLeft + m_cfgTopo.OffsetXHorLines;
        l_svgStr += '" y1="';
        l_svgStr += l_yActualTickMark.toFixed(2);
        l_svgStr += '" x2="';
        l_svgStr += m_xLastHTickmark.toFixed(2);
        l_svgStr += '" y2="';
        l_svgStr += l_yActualTickMark.toFixed(2);
        l_svgStr += '" stroke="';
        l_svgStr += m_cfgTopo.ColorAuxilliaryLines;
        l_svgStr += '" stroke-width="';
        l_svgStr += m_cfgTopo.SysLineWidthAuxilliaryLines;
        l_svgStr += '">';
        l_svgStr += '</line>';

        m_svgTopo.push(l_svgStr);
      }

      // Draw the horizon
      if (l_scaleCurrentValue === 0)
      {
        m_yHorizonLine = l_yActualTickMark;

        l_svgStr = '<line x1="';
        l_svgStr += m_cfgTopo.MinX + m_cfgTopo.DrawingMarginLeft + m_cfgTopo.OffsetXHorLines;
        l_svgStr += '" y1="';
        l_svgStr += m_yHorizonLine.toFixed(2);
        l_svgStr += '" x2="';
        l_svgStr += m_xLastHTickmark.toFixed(2);
        l_svgStr += '" y2="';
        l_svgStr += m_yHorizonLine.toFixed(2);
        l_svgStr += '" stroke="';
        l_svgStr += m_cfgTopo.ColorHorizonLine;
        l_svgStr += '" stroke-width="';
        l_svgStr += m_cfgTopo.SysLineWidthHorizon;
        l_svgStr += '">';
        l_svgStr += '</line>';

        m_svgTopo.push(l_svgStr);

        l_svgStr = '<text fill="';
        l_svgStr += m_cfgTopo.ColorScaleLettering;
        l_svgStr += '" font-size="';
        l_svgStr += m_cfgTopo.SysFontSizeHorizont;
        l_svgStr += '" x="';
        l_svgStr += (m_xLastHTickmark + m_cfgTopo.OffsetXTextHorizont).toFixed(2);
        l_svgStr += '" y="';
        l_svgStr += (m_yHorizonLine + m_cfgTopo.OffsetYLettering - 1).toFixed(2);
        l_svgStr += '">';
        l_svgStr += "Horizont";
        l_svgStr += '</text>';

        m_svgTopo.push(l_svgStr);
      }

      // Vertical scale letterings
      l_svgStr = '<text fill="';
      l_svgStr += m_cfgTopo.ColorScaleLettering;
      l_svgStr += '" font-weight="bold" font-size="';
      l_svgStr += m_cfgTopo.SysFontSizeScaleLettering;
      l_svgStr += '" x="';
      l_svgStr += m_cfgTopo.DrawingMarginLeft + m_cfgTopo.OffsetXLettering + ((l_scaleCurrentValue >= 0) ? 3.0 : 0.0);
      l_svgStr += '" y="';
      l_svgStr += (l_yActualTickMark + m_cfgTopo.OffsetYLettering).toFixed(2);
      l_svgStr += '">';
      l_svgStr += l_scaleCurrentValue.toString() + "°";
      l_svgStr += '</text>';

      m_svgTopo.push(l_svgStr);

      l_scaleCurrentValue -= 10;
      m_yLastVTickMark = l_yActualTickMark;

    } // end of for-loop
  }
  catch (exc)
  {
    myDebugPrint("DrawVerticalScale", exc.message);
  }

} // end of DrawVerticalScale


function drawHorizontalScale()
{
  let l_listDegrees = [ "0°", "45°", "90°", "135°", "180°", "225°", "270°", "315°", "360°" ];
  let l_listCompass = ["N", "NO", "O", "SO", "S", "SW", "W", "NW", "N"];
  let l_tickDistance         = 0.0;
  let l_nbrOfMainGraduations = 5;    // Major divisions for the 0/90/180/270/360-degree tick marks
  let l_lettering1 = "";
  let l_lettering2 = "";
  let l_xOffset = 0.0;
  let l_svgStr = "";


  try
  {
    l_tickDistance = (m_xLastHTickmark - m_xFirstHTickmark) / (l_nbrOfMainGraduations - 1);


    // Draw the major and finer subdivisions for 0/90/180/270/360 degrees
    l_tickDistance = (m_xLastHTickmark - m_xFirstHTickmark) / 24.0;

    for (let ll_count = 0; ll_count <= 24; ll_count+=1)
    {
      // Draw horizontal scale marks
      l_svgStr = '<line x1="';
      l_svgStr += ((m_cfgTopo.DrawingMarginLeft + m_cfgTopo.OffsetXHorLines) + (ll_count * l_tickDistance)).toFixed(2);
      l_svgStr += '" y1="';
      l_svgStr += m_yLastVTickMark.toFixed(2); // Scale at the bottom edge
      l_svgStr += '" x2="';
      l_svgStr += ((m_cfgTopo.DrawingMarginLeft + m_cfgTopo.OffsetXHorLines) + (ll_count * l_tickDistance)).toFixed(2);
      l_svgStr += '" y2="';
      l_svgStr += (ll_count % 3 === 0) ? (m_yLastVTickMark + m_cfgTopo.TickMarkVLongLength).toFixed(2) : (m_yLastVTickMark + m_cfgTopo.TickMarkVShortLength).toFixed(2);
      l_svgStr += '" stroke="';
      l_svgStr += m_cfgTopo.ColorScaleLettering;
      l_svgStr += '" stroke-width="';
      l_svgStr += (ll_count % 3 === 0) ? (1.5 * m_cfgTopo.SysLineWidthVScale) : m_cfgTopo.SysLineWidthVScale;
      l_svgStr += '">';
      l_svgStr += '</line>';

      m_svgTopo.push(l_svgStr);


      // Repeat the tick marks along the horizon line
      l_svgStr = '<line x1="';
      l_svgStr += ((m_cfgTopo.DrawingMarginLeft + m_cfgTopo.OffsetXHorLines) + (ll_count * l_tickDistance)).toFixed(2);
      l_svgStr += '" y1="';
      l_svgStr += m_yHorizonLine + ((ll_count % 3 === 0) ? (m_cfgTopo.TickMarkVLongLength) : (m_cfgTopo.TickMarkVShortLength));
      l_svgStr += '" x2="';
      l_svgStr += ((m_cfgTopo.DrawingMarginLeft + m_cfgTopo.OffsetXHorLines) + (ll_count * l_tickDistance)).toFixed(2);
      l_svgStr += '" y2="';
      l_svgStr += m_yHorizonLine - ((ll_count % 3 === 0) ? (m_cfgTopo.TickMarkVLongLength) : (m_cfgTopo.TickMarkVShortLength));
      l_svgStr += '" stroke="';
      l_svgStr += m_cfgTopo.ColorScaleLettering;
      l_svgStr += '" stroke-width="';
      l_svgStr += (ll_count % 3 === 0) ? (1.5 * m_cfgTopo.SysLineWidthVScale) : m_cfgTopo.SysLineWidthVScale;
      l_svgStr += '">';
      l_svgStr += '</line>';

      m_svgTopo.push(l_svgStr);

      // letterings
      if (ll_count % 3 === 0)
      {
        l_lettering1 = l_listDegrees[ll_count / 3];    // .padStart(4, "_");
        l_lettering2 = l_listCompass[ll_count / 3];

        // Degree scale
        //
        // use a fixed offset
        l_xOffset = 0.0;

        if (l_lettering1.length === 2)
        {
          l_xOffset = 4.0;
        }
        else if (l_lettering1.length === 3)
        {
          l_xOffset = 6.0;
        }
        else if (l_lettering1.length === 4)
        {
          l_xOffset = 8.0;
        }

        l_svgStr = '<text fill="';
        l_svgStr += m_cfgTopo.ColorScaleLettering;
        l_svgStr += '" font-weight="bold" font-size="';
        l_svgStr += m_cfgTopo.SysFontSizeScaleLettering;
        l_svgStr += '" x="';
        l_svgStr += ((m_cfgTopo.DrawingMarginLeft + m_cfgTopo.OffsetXHorLines) + (ll_count * l_tickDistance) - l_xOffset).toFixed(2);
        l_svgStr += '" y="';
        l_svgStr +=  (m_yLastVTickMark + 16.0).toFixed(2); // Scale at the bottom edge, plus an offset for the font height
        l_svgStr += '">';
        l_svgStr += l_lettering1;
        l_svgStr += '</text>';

        m_svgTopo.push(l_svgStr);


        // Cardinal direction (Himmelsrichtung)
        //
        // use a fixed offset
        l_xOffset = 0.0;

        if (l_lettering2.length === 1)
        {
          l_xOffset = 4.0;
        }
        else if (l_lettering2.length === 2)
        {
          l_xOffset = 6.0;
        }

        l_svgStr = '<text fill="';
        l_svgStr += m_cfgTopo.ColorScaleLettering;
        l_svgStr += '" font-weight="bold" font-size="';
        l_svgStr += m_cfgTopo.SysFontSizeScaleLettering;
        l_svgStr += '" x="';
        l_svgStr += ((m_cfgTopo.DrawingMarginLeft + m_cfgTopo.OffsetXHorLines) + (ll_count * l_tickDistance) - l_xOffset).toFixed(2);
        l_svgStr += '" y="';
        l_svgStr +=  (m_yLastVTickMark + 28.0).toFixed(2); // Scale at the bottom edge, plus an offset for the font height
        l_svgStr += '">';
        l_svgStr += l_lettering2;
        l_svgStr += '</text>';

        m_svgTopo.push(l_svgStr);
      }
    }
  }
  catch (exc)
  {
    myDebugPrint("DrawHorizontalScale", exc.message);
  }

} // end of DrawHorizontalScale


function drawSettingsButton()
{
  let l_svgStr = "";
  let l_button = undefined;
  let l_btnX = 0.0;
  let l_btnY = 0.0;

  try
  {
    l_btnX = m_cfgTopo.MaxX - m_cfgTopo.DrawingMarginLeft - m_cfgTopo.MarginRightHorizonLine - 27;
    l_btnY = m_cfgTopo.MinY + m_cfgTopo.DrawingMarginTop + 5;

    l_svgStr = '<image width="24" height="24" ';
    l_svgStr += 'x="';
    l_svgStr += l_btnX;
    l_svgStr += '" y="';
    l_svgStr += l_btnY;
    l_svgStr += '" href=';
    l_svgStr += "'";
    l_svgStr += m_imgData_Settings_24x24;
    l_svgStr += "'";
    l_svgStr += ' onclick="onButtonTopoSettings_Click(this)"></image>';

    m_svgTopo.push(l_svgStr);


    // l_button = document.createElement("button");

    // l_button.style = "position: absolute; top: " + l_btnY + "px; left: " + l_btnX + "px;";
    // l_button.className = "topoSettingsButton";
    // l_button.innerHTML = '<img src="' + m_imgData_Settings + '"></img>';

    // l_button.addEventListener("click", onButtonTopoSettings_Click, true);

    // m_containerSVG.appendChild(l_button);

    // myDebugPrint("PlaceSettingsButton", "x: " + l_btnX + ", y: " + l_btnY);
  }
  catch (exc)
  {
    myDebugPrint("DrawSettingsButton", exc.message);
  }

} // end of DrawSettingsButton


function drawMoonAdditional()
{
  let l_retObjDrawMoon = undefined;
  let l_moonSymbolDiameter = 30.0;
  let l_moonX = 0.0;
  let l_moonY = 0.0;
  let l_lettering = "";
  let l_textWidth = 0.0;
  let l_textHeight = 0.0;
  let l_key = "";
  let l_quarter = -1;
  let l_svgStr = "";
  let l_illumination = 0.0;

  try
  {
    l_moonX = m_cfgTopo.MaxX - m_cfgTopo.DrawingMarginLeft - m_cfgTopo.MarginRightHorizonLine - (l_moonSymbolDiameter / 2.0);
    l_moonY = m_cfgTopo.MinY + m_cfgTopo.DrawingMarginTop + (l_moonSymbolDiameter / 2.0) + 38;  // +38 due to the settings icon above

    l_retObjDrawMoon = m_moonPhaseHelio.DrawMoonSymbol(l_moonX, l_moonY, l_moonSymbolDiameter, m_localTimeStamp);

    if (isNullOrUndefined(l_retObjDrawMoon.SvgString) === false)
    {
      m_svgTopo.push(l_retObjDrawMoon.SvgString);
      // myDebugPrint("DrawMoonAdditional", l_retObjDrawMoon.SvgString);
      // m_moonSymbolId = l_drawMoonReturnObj.SvgId;
      l_illumination = l_retObjDrawMoon.Illumination;
    }
    else
    {
      myDebugPrint("DrawMoonAdditional", "DrawMoonSymbol hat keinen Svg-String zurückgegben");
    }

    // Default lettering refers to the illumination
    l_lettering = l_illumination.toFixed(1) + "%";

    // Display of new moon or full moon
    if (isNullOrUndefined(m_astronomyData.m_moonPhaseList) === false)
    {
      l_key = m_localTimeStamp.toLocaleDateString('de-DE');

      if (m_astronomyData.m_moonPhaseList.has(l_key))
      {
        l_quarter = m_astronomyData.m_moonPhaseList.get(l_key).Quarter;

        l_lettering  = (l_quarter === 0) ? "Neumond" : "Vollmond";
      }

      l_textWidth = getTextWidth(l_lettering, (m_cfgTopo.SysFontSizeMoonLettering + " system-ui"));
      l_textHeight = Number(m_cfgTopo.SysFontSizeMoonLettering.substring(0, m_cfgTopo.SysFontSizeMoonLettering.length - 2));

      l_svgStr = '<text class="svgText" fill = "';
      l_svgStr += m_cfgTopo.ColorMoonLettering;
      l_svgStr += '" font-weight="bold" font-size="';
      l_svgStr += m_cfgTopo.SysFontSizeMoonLettering;
      l_svgStr += '" x="';
      l_svgStr += (l_moonX - (l_textWidth / 2)).toFixed(2);
      l_svgStr += '" y="';
      l_svgStr += (l_moonY + (l_moonSymbolDiameter / 2) + l_textHeight + 5).toFixed(2);
      l_svgStr += '">';
      l_svgStr += l_lettering;
      l_svgStr += '</text>';

      m_svgTopo.push(l_svgStr);
    }
  }
  catch (exc)
  {
    myDebugPrint("DrawMoonAdditional", exc.message);
  }

} // end of DrawMoonAdditional


function drawDrawingBoundariesAndMargins()
{
  let l_svgStr = "";

  try
  {
    // Maximum area
    l_svgStr = '<rect x="';
    l_svgStr += m_cfgTopo.MinX;
    l_svgStr += '" y="';
    l_svgStr += m_cfgTopo.MinY;
    l_svgStr += '" width="';
    l_svgStr += m_cfgTopo.MaxX - m_cfgTopo.MinX;
    l_svgStr += '" height="';
    l_svgStr += m_cfgTopo.MaxY - m_cfgTopo.MinY;
    l_svgStr += '" stroke="';
    l_svgStr += "red";
    l_svgStr += '" stroke-width="';
    l_svgStr += 2.0;
    l_svgStr += '" fill="none">';
    l_svgStr += '</rect>';

    m_svgTopo.push(l_svgStr);

    // Area limited by the DrawingMargins
    l_svgStr = '<rect x="';
    l_svgStr += m_cfgTopo.MinX + m_cfgTopo.DrawingMarginLeft;
    l_svgStr += '" y="';
    l_svgStr += m_cfgTopo.MinY + m_cfgTopo.DrawingMarginTop;
    l_svgStr += '" width="';
    l_svgStr += (m_cfgTopo.MaxX - m_cfgTopo.DrawingMarginRight) - (m_cfgTopo.MinX + m_cfgTopo.DrawingMarginLeft);
    l_svgStr += '" height="';
    l_svgStr += (m_cfgTopo.MaxY - m_cfgTopo.DrawingMarginBottom) - (m_cfgTopo.MinY + m_cfgTopo.DrawingMarginTop);
    l_svgStr += '" stroke="';
    l_svgStr += "green";
    l_svgStr += '" stroke-width="';
    l_svgStr += 2.0;
    l_svgStr += '" fill="none">';
    l_svgStr += '</rect>';

    m_svgTopo.push(l_svgStr);


    // Start of the horizontal lines
    l_svgStr = '<line x1="';
    l_svgStr += m_cfgTopo.MinX + m_cfgTopo.DrawingMarginLeft + m_cfgTopo.OffsetXHorLines;
    l_svgStr += '" y1="';
    l_svgStr += m_cfgTopo.MinY + m_cfgTopo.DrawingMarginTop;
    l_svgStr += '" x2="';
    l_svgStr += m_cfgTopo.MinX + m_cfgTopo.DrawingMarginLeft + m_cfgTopo.OffsetXHorLines;
    l_svgStr += '" y2="';
    l_svgStr += m_cfgTopo.MaxY - m_cfgTopo.DrawingMarginBottom;
    l_svgStr += '" stroke="';
    l_svgStr += "yellow";
    l_svgStr += '" stroke-width="';
    l_svgStr += 2.0;
    l_svgStr += '">';
    l_svgStr += '</line>';

    m_svgTopo.push(l_svgStr);


    // End of the horizontal lines
    l_svgStr = '<line x1="';
    l_svgStr += m_cfgTopo.MaxX - m_cfgTopo.DrawingMarginRight - m_cfgTopo.MarginRightHorizonLine - m_cfgTopo.OffsetXHorLines;
    l_svgStr += '" y1="';
    l_svgStr += m_cfgTopo.MinY + m_cfgTopo.DrawingMarginTop;
    l_svgStr += '" x2="';
    l_svgStr += m_cfgTopo.MaxX - m_cfgTopo.DrawingMarginRight - m_cfgTopo.MarginRightHorizonLine - m_cfgTopo.OffsetXHorLines;
    l_svgStr += '" y2="';
    l_svgStr += m_cfgTopo.MaxY - m_cfgTopo.DrawingMarginBottom;
    l_svgStr += '" stroke="';
    l_svgStr += "yellow";
    l_svgStr += '" stroke-width="';
    l_svgStr += 2.0;
    l_svgStr += '">';
    l_svgStr += '</line>';

    m_svgTopo.push(l_svgStr);
  }
  catch (exc)
  {
    myDebugPrint("DrawDrawingBoundariesAndMargins", exc.message);
  }

} // end of DrawDrawingBoundariesAndMargins


// Called via the function onTopoBody_Click() from ssw_main.js
function getBodyCoordinates(p_body)
{
  let l_bodyListItem = undefined;
  let l_text = "";

  try
  {
    if (isNullOrUndefined(m_topoBodyDict) || isBodyBelowHorizon === 0)
    {
      l_text = "m_topoBodyDict ist leer";
    }
    else
    {
      l_bodyListItem = m_topoBodyDict.get(p_body);

      if (isNullOrUndefined(l_bodyListItem))
      {
        l_text = p_body + " ist nicht in m_topoBodyDict vorhanden";
      }
      else
      {
        l_text =  l_bodyListItem.ItemBodyName;
        l_text += ": Altitude: ";
        l_text +=  (new SexagesimalAngle(l_bodyListItem.ItemAltitudeDeg)).ToStringDegMin(false);
        l_text += ", Azimuth: ";
        l_text += (new SexagesimalAngle(l_bodyListItem.ItemAzimuthDeg)).ToStringDegMin(false);
        l_text += " ";
        l_text += AstronomyData.DegreesToCardinal(l_bodyListItem.ItemAzimuthDeg);
      }
    }
  }
  catch (exc)
  {
    myDebugPrint("getBodyCoordinates", exc.message);
  }

  return l_text;

} // end of getBodyCoordinates



function calculateSpaceForBodyLettering(p_bodyItemActual, p_bodyPropsList)
{
  let l_postion = { Unknown: 0, Top: 1, Bottom: 2, Left: 3, Right: 4 };
  let l_bodyItemOther = null;
  let l_diffAzimut   = 0.0;
  let l_diffAltitude = 0.0;
  let l_leftSideDeg1     = 360.0;
  let l_rightSideDeg1    = 360.0;
  let l_leftSideDeg2     = 360.0;
  let l_rightSideDeg2    = 360.0;
  let l_topSideDeg      = 90.0;
  let l_bottomSideDeg   = 90.0;
  let l_leftSidePix1     = 0.0;
  let l_rightSidePix1    = 0.0;
  let l_leftSidePix2     = 0.0;
  let l_rightSidePix2    = 0.0;
  let l_topSidePix      = 0.0;
  let l_bottomSidePix   = 0.0;
  let l_thresholdHor        = 5.0; // horizontal azimuth difference in degrees
  let l_thresholdVer        = 3.2; // vertical altitude difference in degrees
  let l_isOnHorizon   = false;
  let l_isLeft = false;
  let l_isRight = false;
  let l_isTop = false;
  let l_isBtm = false;
  let l_offsetX = 0.0;
  let l_offsetY = 0.0;
  let l_diff = 0.0;
  let l_factorXPerDeg = m_drawingAreaXDir / 360.0;
  let l_factorYPosPegDeg = m_positivDrawingAreaYDir / m_vScaleMaxValue;
  let l_factorYNegPegDeg = m_positivDrawingAreaYDir / Math.abs(m_vScaleMinValue);
  let l_placementDone = false;
  let l_bodyCluster = new Array();
  let l_bodyIndex = -1;
  let l_neighbourL = undefined;
  let l_dxNeighbourL = 0.0;
  let l_dyNeighbourL = 0.0;
  let l_neighbourR = undefined;
  let l_dxNeighbourR = 0.0;
  let l_dyNeighbourR = 0.0;
  let l_bodyOther1 = undefined; // the first "other" body in a cluster of 3 bodies
  let l_bodyOther2 = undefined; // the second "other" body in a cluster of 3 bodies
  let l_hasTop = false;         // does one of the other two bodies have its text positioned at the top? (if so, apply Y-offset)
  let l_hasBtm = false;         // does one of the other two bodies have its text positioned at the bottom? (if so, apply Y-offset)

  try
  {
    l_isOnHorizon = (p_bodyItemActual.Altitude > -3.0) && (p_bodyItemActual.Altitude < 3.0);

    // Maximum values for the provided body
    l_leftSidePix1  = p_bodyItemActual.DeltaX;
    l_leftSidePix2  = l_leftSidePix1;
    l_rightSidePix1 = m_drawingAreaXDir - p_bodyItemActual.DeltaX + 20; // +20 leaves a bit more space along the right-hand edge
    l_rightSidePix2 = l_rightSidePix1;

    l_topSidePix    = (p_bodyItemActual.Altitude >= 0) ? m_positivDrawingAreaYDir - Math.abs(p_bodyItemActual.DeltaY) : m_positivDrawingAreaYDir + Math.abs(p_bodyItemActual.DeltaY);
    l_bottomSidePix = (p_bodyItemActual.Altitude < 0) ? m_negativDrawingAreaYDir - Math.abs(p_bodyItemActual.DeltaY) : m_negativDrawingAreaYDir + Math.abs(p_bodyItemActual.DeltaY);

    for (let ll_index = 0; ll_index < p_bodyPropsList.length; ll_index++)
    {
      l_bodyItemOther = p_bodyPropsList[ll_index][1];

      if ((l_bodyItemOther.Body === "Earth") || (l_bodyItemOther.Body === "Pluto"))
      {
        continue;
      }

      // Checkpoint for stopping in the debugger
      // if ((p_bodyItemActual.Body === "Moon") && (l_bodyItemOther.Body === "Mercury"))
      // {
      //   myDebugPrint("", "Breakpoint");
      // }

      // myDebugPrint("CalculateSpaceForBodyLettering", "Body1: " + p_bodyItemActual.BodyName + ", Body2: " + l_bodyItemOther.BodyName);

      if (p_bodyItemActual.Body != l_bodyItemOther.Body)
      {
        l_diffAzimut   = p_bodyItemActual.Azimuth - l_bodyItemOther.Azimuth;
        l_diffAltitude = p_bodyItemActual.Altitude - l_bodyItemOther.Altitude;

        // l_neighbourL   = (ll_index === 0) ? undefined : p_bodyPropsList[ll_index - 1][1];
        // l_dxNeighbourL = (l_neighbourL === undefined) ? ((ll_index === 0) ? p_bodyItemActual.DeltaX : 9999) : l_neighbourL.BodyX - p_bodyItemActual.BodyX;
        // l_dyNeighbourL = (l_neighbourL === undefined) ? 9999 : l_neighbourL.DeltaY - p_bodyItemActual.DeltaY;
        // l_neighbourR   = (ll_index < p_bodyPropsList.length - 1) ? p_bodyPropsList[ll_index + 1][1] : undefined;
        // l_dxNeighbourR = (l_neighbourR === undefined) ? ((ll_index === p_bodyPropsList.length - 1) ? m_xLastHTickmark - p_bodyItemActual.DeltaX : 9999) : l_neighbourR.BodyX - p_bodyItemActual.BodyX;
        // l_dyNeighbourR = (l_neighbourR === undefined) ? 9999 : l_neighbourR.DeltaY - p_bodyItemActual.DeltaY;

        // myDebugPrint("Body:", p_bodyItemActual.Body + ", BodyL: " + ((l_neighbourL === undefined) ? "-" : l_neighbourL.BodyName) + ", BodyR: " + ((l_neighbourR === undefined) ? "-" : l_neighbourR.BodyName) + ", dxL: " + l_dxNeighbourL.toFixed(2) + ", dxRt: " + l_dxNeighbourR.toFixed(2) + ", dyL: " + l_dyNeighbourL.toFixed(2) + ", dyR: " + l_dyNeighbourR.toFixed(2));

        // Determine the horizontal distance to the nearest celestial body located at approximately the same altitude
        if (Math.abs(l_diffAltitude) < l_thresholdVer)
        {
          if (l_diffAzimut < 0)
          {
            // The current celestial body is to the left of its neighbor
            if (Math.abs(l_diffAzimut) < l_rightSideDeg1)
            {
              l_rightSideDeg1 = Math.abs(l_diffAzimut);
              l_rightSidePix1 = l_factorXPerDeg * l_rightSideDeg1;

              // Set the '2' values, in case they are needed later as an aid for decision-making
              if (l_rightSideDeg1 < l_rightSideDeg2)
              {
                l_rightSideDeg2 = l_rightSideDeg1;
                l_rightSidePix2 = l_rightSidePix1;
              }
            }
          }
          else if (l_diffAzimut > 0)
          {
            // The current celestial body is to the right of its neighbor
            if (Math.abs(l_diffAzimut) < l_leftSideDeg1)
            {
              l_leftSideDeg1 = Math.abs(l_diffAzimut);
              l_leftSidePix1 = l_factorXPerDeg * l_leftSideDeg1;

              // Set the '2' values, in case they are needed later as an aid for decision-making
              if (l_leftSideDeg1 < l_leftSideDeg2)
              {
                l_leftSideDeg2 = l_leftSideDeg1;
                l_leftSidePix2 = l_leftSidePix1;
              }
            }
          }
        }
        else
        {
          // The celestial bodies are not at the same altitude
          if (((p_bodyItemActual.Altitude > 0) && (l_bodyItemOther.Altitude > 0)) || ((p_bodyItemActual.Altitude < 0) && (l_bodyItemOther.Altitude < 0)))
          {
            // Both celestial bodies are on the same side
            if ((l_diffAzimut < 0) && (Math.abs(p_bodyItemActual.Altitude) < Math.abs(l_bodyItemOther.Altitude)))
            {
              // The current celestial body is to the left and below its neighbor—i.e., closer to the horizon
              if (Math.abs(l_diffAzimut) < l_rightSideDeg2)
              {
                l_rightSideDeg2 = Math.abs(l_diffAzimut);
                l_rightSidePix2 = l_factorXPerDeg * l_rightSideDeg2;
                // console.log(l_rightSidePix2);
              }
            }
            else if ((l_diffAzimut > 0) && (Math.abs(p_bodyItemActual.Altitude) < Math.abs(l_bodyItemOther.Altitude)))
            {
              // The current celestial body is to the right and below its neighbor—i.e., closer to the horizon
              if (Math.abs(l_diffAzimut) < l_leftSideDeg2)
              {
                l_leftSideDeg2 = Math.abs(l_diffAzimut);
                l_leftSidePix2 = l_factorXPerDeg * l_leftSideDeg2;
              }
            }
          }
        }

        // Determine the vertical distance to the nearest celestial body located at approximately the same horizontal position (longitude/azimuth)
        if (Math.abs(l_diffAzimut) < l_thresholdHor)
        {
          if (p_bodyItemActual.Altitude >= 0) // Above or on the horizon
          {
            // There may only be space available above the celestial body
            if (p_bodyItemActual.Altitude < l_bodyItemOther.Altitude)
            {
              // The current celestial body is below its neighbor
              if (p_bodyItemActual.Altitude > 0)
              {
                if (Math.abs(l_diffAltitude) < l_topSideDeg)
                {
                  l_topSideDeg = Math.abs(l_diffAltitude);
                  l_topSidePix = l_factorYPosPegDeg * l_topSideDeg;
                }
              }
            }
            else if (p_bodyItemActual.Altitude >= l_bodyItemOther.Altitude)
            {
              // The current celestial body is above its neighbor, or at the same altitude
              if (Math.abs(l_diffAltitude) < l_bottomSideDeg)
              {
                l_bottomSideDeg = Math.abs(l_diffAltitude);
                l_bottomSidePix = l_factorYPosPegDeg * l_bottomSideDeg;
              }
            }
          }

          else if (p_bodyItemActual.Altitude < 0) // Below the horizon
          {
            if (l_bodyItemOther.Altitude > p_bodyItemActual.Altitude)
            {
              // The current celestial body is above its neighbor
              if (Math.abs(l_diffAltitude) < l_bottomSideDeg)
              {
                l_bottomSideDeg = Math.abs(l_diffAltitude);
                l_bottomSidePix = l_factorYNegPegDeg * l_bottomSideDeg;
              }
            }
            else if (l_bodyItemOther.Altitude <= p_bodyItemActual.Altitude)
            {
              // The current celestial body is below its neighbor
              if (Math.abs(l_diffAltitude) < l_topSideDeg)
              {
                l_topSideDeg = Math.abs(l_diffAltitude);
                l_topSidePix = l_factorYNegPegDeg * l_topSideDeg;
              }
            }
          }
        }


        // Check whether several planets are positioned very close to one another
        if ((Math.abs(l_diffAltitude) < l_thresholdVer) && ((Math.abs(l_diffAzimut) < l_thresholdHor)))
        {
          if (l_bodyCluster.includes(p_bodyItemActual.Body) === false)
          {
            l_bodyCluster.push(p_bodyItemActual.Body);
          }

          if (l_bodyCluster.includes(l_bodyItemOther.Body) === false)
          {
            l_bodyCluster.push(l_bodyItemOther.Body);
          }
          // myDebugPrint("Near Body1: ", p_bodyItemActual.BodyName + ", pos: " + p_bodyItemActual.TextPos + ", Body2: " + l_bodyItemOther.BodyName + ", pos: " + l_bodyItemOther.TextPos);
        }

        // myDebugPrint("", "Body1: " + p_bodyItemActual.BodyName + ", Body2: " + l_bodyItemOther.BodyName);
        // myDebugPrint("", "Deg l_left1: " + l_leftSideDeg1.toFixed(1) + ", l_right1: " + l_rightSideDeg1.toFixed(1) + ", l_left2: " + l_leftSideDeg2.toFixed(1) + ", l_right2: " + l_rightSideDeg2.toFixed(1) + ", l_btm: " + l_bottomSideDeg.toFixed(1) + ", l_top: " + l_topSideDeg.toFixed(1));
        // myDebugPrint("", "Pix l_left1: " + l_leftSidePix1.toFixed(1) + ", l_right1: " + l_rightSidePix1.toFixed(1) + ", l_left2: " + l_leftSidePix2.toFixed(1) + ", l_right2: " + l_rightSidePix2.toFixed(1) + ", l_btm: " + l_bottomSidePix.toFixed(1) + ", l_top: " + l_topSidePix.toFixed(1));
      }

    } // end of for loop through p_bodyPropsList


    if (m_cfgTopo.FlagDebug2 === true)
    {
      myDebugPrint("", "Body: " + p_bodyItemActual.BodyName + ", Deg l_left1: " + l_leftSideDeg1.toFixed(1) + ", l_right1: " + l_rightSideDeg1.toFixed(1) + ", l_left2: " + l_leftSideDeg2.toFixed(1) + ", l_right2: " + l_rightSideDeg2.toFixed(1) + ", l_btm: " + l_bottomSideDeg.toFixed(1) + ", l_top: " + l_topSideDeg.toFixed(1));
      myDebugPrint("", "Body: " + p_bodyItemActual.BodyName + ", Pix l_left1: " + l_leftSidePix1.toFixed(1) + ", l_right1: " + l_rightSidePix1.toFixed(1) + ", l_left2: " + l_leftSidePix2.toFixed(1) + ", l_right2: " + l_rightSidePix2.toFixed(1) + ", l_btm: " + l_bottomSidePix.toFixed(1) + ", l_top: " + l_topSidePix.toFixed(1) + "\n");

      if (l_bodyCluster.length > 0)
      {
        myDebugPrint("", "BodyCluster: " + l_bodyCluster.toString());
      }
    }


    // Identify the left and right neighbors
    l_neighbourL = undefined;
    l_neighbourR = undefined;

    l_bodyIndex = p_bodyPropsList.findIndex(item => item[0] === p_bodyItemActual.Body);

    if (l_bodyIndex > 0)
    {
      l_neighbourL = p_bodyPropsList[l_bodyIndex - 1][1];
    }

    if (l_bodyIndex < p_bodyPropsList.length - 1)
    {
      l_neighbourR = p_bodyPropsList[l_bodyIndex + 1][1];
    }

    if (m_cfgTopo.FlagDebug2 === true)
    {
      myDebugPrint("", "Body: " + p_bodyItemActual.BodyName + ", BodyLeft: " + ((l_neighbourL === undefined) ? "-" : l_neighbourL.BodyName) + ", BodyRight: " + ((l_neighbourR === undefined) ? "-" : l_neighbourR.BodyName));
    }


    // Determine the position for the lettering

    if ((l_rightSidePix1 >= p_bodyItemActual.TextWidth + 5) && (l_leftSidePix1 >= p_bodyItemActual.TextWidth + 5))
    {
      // There is sufficient space on both sides. The decision now depends on whether the vertical line (plumb line)
      // of the neighbor leaves enough room for the lettering, or whether the lettering should be placed
      // on the opposite side.
      if (l_rightSidePix2 > l_leftSidePix2)
      {
        // more space on the right side
        p_bodyItemActual.TextPos = l_postion.Right;
        p_bodyItemActual.IfBranch = "10, l1:" + l_leftSidePix1.toFixed(1) + ", r1:" + l_rightSidePix1.toFixed(1) + ", l2: " + l_leftSidePix2.toFixed(1) + ", r2:" + l_rightSidePix2.toFixed(1) + ", t:" + l_topSidePix.toFixed(1) + ", b:" + l_bottomSidePix.toFixed(1) + ", tw: " + p_bodyItemActual.TextWidth.toFixed(1) + ", th: " + p_bodyItemActual.TextHeight.toFixed(1);
        l_isLeft = false, l_isRight = true, l_isTop = false, l_isBtm = false, l_offsetX = 0.0, l_offsetY = 0.0;
        l_placementDone = true;
      }
      else
      {
        // more space on the left side

        // lettering on the left side
        p_bodyItemActual.TextPos = l_postion.Left;
        p_bodyItemActual.IfBranch = "20, l1:" + l_leftSidePix1.toFixed(1) + ", r1:" + l_rightSidePix1.toFixed(1) + ", l2: " + l_leftSidePix2.toFixed(1) + ", r2:" + l_rightSidePix2.toFixed(1) + ", t:" + l_topSidePix.toFixed(1) + ", b:" + l_bottomSidePix.toFixed(1) + ", tw: " + p_bodyItemActual.TextWidth.toFixed(1) + ", th: " + p_bodyItemActual.TextHeight.toFixed(1);
        l_isLeft = true, l_isRight = false, l_isTop = false, l_isBtm = false, l_offsetX = 0.0, l_offsetY = 0.0;
        l_placementDone = true;

        // adjust position if necessary
        if (l_neighbourL != undefined)
        {
          if (l_neighbourL.TextPos === l_postion.Right)
          {
            // the lettering is on the right side
            if (Math.abs(l_neighbourL.Altitude - p_bodyItemActual.Altitude) <= l_thresholdVer)
            {
              // both bodies are at the same vertical level
              l_dxNeighbourL = Math.abs(l_neighbourL.BodyX - p_bodyItemActual.BodyX);

              if (l_dxNeighbourL < 85)
              {
                // the lettering could cause text overlap
                // m_dialogMsg.style.backgroundColor = m_cfgGeneric.ColorBackgroundMsgDefault;
                // m_dialogMsgLettering1.innerHTML =  "Body: " + p_bodyItemActual.BodyName + ", BodyLeft: " + ((l_neighbourL === undefined) ? "-" : l_neighbourL.BodyName) + ", BodyRight: " + ((l_neighbourR === undefined) ? "-" : l_neighbourR.BodyName);

                // m_dialogMsgLettering2.innerHTML = "l_dx: " + l_dxNeighbourL.toFixed(1) + ", tw: " + p_bodyItemActual.TextWidth;

                // m_dialogMsg.showModal();

                // lettering on the left side with an offset
                l_offsetY = (p_bodyItemActual.Altitude > 0) ? -p_bodyItemActual.TextHeight : p_bodyItemActual.TextHeight;

                p_bodyItemActual.TextPos = l_postion.Left;
                p_bodyItemActual.IfBranch = "21, l1:" + l_leftSidePix1.toFixed(1) + ", r1:" + l_rightSidePix1.toFixed(1) + ", l2: " + l_leftSidePix2.toFixed(1) + ", r2:" + l_rightSidePix2.toFixed(1) + ", t:" + l_topSidePix.toFixed(1) + ", b:" + l_bottomSidePix.toFixed(1) + ", tw: " + p_bodyItemActual.TextWidth.toFixed(1) + ", th: " + p_bodyItemActual.TextHeight.toFixed(1);
                l_isLeft = true, l_isRight = false, l_isTop = false, l_isBtm = false, l_offsetX = 20.0;
                l_placementDone = true;
              }
            }
          }
        }

      }
    }


    if (l_placementDone === false)
    {
      // text placement is preferred on the right, then the left, and then above or below
      if (l_rightSidePix1 >= p_bodyItemActual.TextWidth + 5)  // +5 for the gap between the body and the text
      {
          // the right side is clear
          p_bodyItemActual.TextPos = l_postion.Right;
          p_bodyItemActual.IfBranch = "11, l1:" + l_leftSidePix1.toFixed(1) + ", r1:" + l_rightSidePix1.toFixed(1) + ", l2: " + l_leftSidePix2.toFixed(1) + ", r2:" + l_rightSidePix2.toFixed(1) + ", t:" + l_topSidePix.toFixed(1) + ", b:" + l_bottomSidePix.toFixed(1) + ", tw: " + p_bodyItemActual.TextWidth.toFixed(1) + ", th: " + p_bodyItemActual.TextHeight.toFixed(1);
          l_isLeft = false, l_isRight = true, l_isTop = false, l_isBtm = false, l_offsetX = 0.0, l_offsetY = 0.0;
          l_placementDone = true;
      }

      else if (l_leftSidePix1 >= p_bodyItemActual.TextWidth + 5)  // +5 for the gap between the body and the text
      {
          // the left side is clear
          p_bodyItemActual.TextPos = l_postion.Left;
          p_bodyItemActual.IfBranch = "22, l1:" + l_leftSidePix1.toFixed(1) + ", r1:" + l_rightSidePix1.toFixed(1) + ", l2: " + l_leftSidePix2.toFixed(1) + ", r2:" + l_rightSidePix2.toFixed(1) + ", t:" + l_topSidePix.toFixed(1) + ", b:" + l_bottomSidePix.toFixed(1) + ", tw: " + p_bodyItemActual.TextWidth.toFixed(1) + ", th: " + p_bodyItemActual.TextHeight.toFixed(1);
          l_isLeft = true, l_isRight = false, l_isTop = false, l_isBtm = false, l_offsetX = 0.0, l_offsetY = 0.0;
          l_placementDone = true;

          // adjust position if necessary
          if (l_neighbourL != undefined)
          {
            if (l_neighbourL.TextPos === l_postion.Right)
            {
              // the lettering is on the right side
              if (Math.abs(l_neighbourL.Altitude - p_bodyItemActual.Altitude) <= l_thresholdVer)
              {
                // both bodies are at the same vertical level
                l_dxNeighbourL = Math.abs(l_neighbourL.BodyX - p_bodyItemActual.BodyX);

                if (l_dxNeighbourL < 85)
                {
                  // the lettering could cause text overlap
                  // lettering on the left side with an offset
                  l_offsetY = (p_bodyItemActual.Altitude > 0) ? -p_bodyItemActual.TextHeight : p_bodyItemActual.TextHeight;

                  p_bodyItemActual.TextPos = l_postion.Left;
                  p_bodyItemActual.IfBranch = "23, l1:" + l_leftSidePix1.toFixed(1) + ", r1:" + l_rightSidePix1.toFixed(1) + ", l2: " + l_leftSidePix2.toFixed(1) + ", r2:" + l_rightSidePix2.toFixed(1) + ", t:" + l_topSidePix.toFixed(1) + ", b:" + l_bottomSidePix.toFixed(1) + ", tw: " + p_bodyItemActual.TextWidth.toFixed(1) + ", th: " + p_bodyItemActual.TextHeight.toFixed(1);
                  l_isLeft = true, l_isRight = false, l_isTop = false, l_isBtm = false, l_offsetX = 20.0;
                  l_placementDone = true;
                }
              }
            }
          }
      }
    }


    if (l_placementDone === false)
    {
      if (l_topSidePix >= p_bodyItemActual.TextHeight)
      {
        // the top side is clear
        p_bodyItemActual.TextPos = l_postion.Top;
        p_bodyItemActual.IfBranch = "32, l1:" + l_leftSidePix1.toFixed(1) + ", r1:" + l_rightSidePix1.toFixed(1) + ", l2: " + l_leftSidePix2.toFixed(1) + ", r2:" + l_rightSidePix2.toFixed(1) + ", t:" + l_topSidePix.toFixed(1) + ", b:" + l_bottomSidePix.toFixed(1) + ", tw: " + p_bodyItemActual.TextWidth.toFixed(1) + ", th: " + p_bodyItemActual.TextHeight.toFixed(1);
        l_isLeft = false, l_isRight = false, l_isTop = true, l_isBtm = false, l_offsetX = 0.0, l_offsetY = 0.0;
        l_placementDone = true;

        if (l_neighbourL != undefined)
        {
          if ((l_neighbourL.Altitude > 0) && (l_neighbourL.Altitude > p_bodyItemActual.Altitude) && (l_leftSidePix2 < 6))
          {
            // the left neighbor is positioned closely and above the current body
            if (Math.abs(l_neighbourL.Altitude - p_bodyItemActual.Altitude) < 5)
            {
              l_offsetX = 18.0;
            }
          }
        }
      }

      else if (l_bottomSidePix >= p_bodyItemActual.TextHeight)
      {
        // the bottom side is clear
        p_bodyItemActual.TextPos = l_postion.Bottom;
        p_bodyItemActual.IfBranch = "42, l1:" + l_leftSidePix1.toFixed(1) + ", r1:" + l_rightSidePix1.toFixed(1) + ", l2: " + l_leftSidePix2.toFixed(1) + ", r2:" + l_rightSidePix2.toFixed(1) + ", t:" + l_topSidePix.toFixed(1) + ", b:" + l_bottomSidePix.toFixed(1) + ", tw: " + p_bodyItemActual.TextWidth.toFixed(1) + ", th: " + p_bodyItemActual.TextHeight.toFixed(1);
        l_isLeft = false, l_isRight = false, l_isTop = false, l_isBtm = true, l_offsetX = 0.0, l_offsetY = 0.0;
        l_placementDone = true;
      }
    }


    if (l_placementDone === false)
    {
      if (l_bodyCluster.length === 3)
      {
        if (l_bodyCluster.includes(p_bodyItemActual.Body))
        {
          // m_dialogMsg.style.backgroundColor = m_cfgGeneric.ColorBackgroundMsgDefault;
          // m_dialogMsgLettering1.innerHTML = "Body im Cluster: " + p_bodyItemActual.BodyName + ",    (Cluster: " + l_bodyCluster.toString() + ")";
          // m_dialogMsgLettering2.innerHTML = "";

          // m_dialogMsg.showModal();

          // for (let l_count = 0; l_count < l_bodyCluster.length; l_count++)
          // {
          //   let l_xxx = l_bodyCluster[l_count];
          //   let l_yyy = p_bodyPropsList.find(item => item[0] === l_xxx)[1];

          //   if (l_yyy.Body != p_bodyItemActual.Body)
          //   {
          //     myDebugPrint("", "Body: " + l_yyy.BodyName + ", TextPost: " + l_yyy.TextPos);
          //   }
          // }

          l_bodyCluster = l_bodyCluster.filter(item => item !== p_bodyItemActual.Body); // remove the current body
          l_bodyOther1  = p_bodyPropsList.find(item => item[0] === l_bodyCluster[0])[1];
          l_bodyOther2  = p_bodyPropsList.find(item => item[0] === l_bodyCluster[1])[1];
          l_hasTop      = (l_bodyOther1.TextPos == l_postion.Top) || (l_bodyOther2.TextPos == l_postion.Top);
          l_hasBtm      = (l_bodyOther1.TextPos == l_postion.Bottom) || (l_bodyOther2.TextPos == l_postion.Bottom);

          if (p_bodyItemActual.Altitude >= 0)
          {
            // lettering at the top with an offset
            p_bodyItemActual.TextPos = l_postion.Top;
            p_bodyItemActual.IfBranch = "60, l1:" + l_leftSidePix1.toFixed(1) + ", r1:" + l_rightSidePix1.toFixed(1) + ", l2: " + l_leftSidePix2.toFixed(1) + ", r2:" + l_rightSidePix2.toFixed(1) + ", t:" + l_topSidePix.toFixed(1) + ", b:" + l_bottomSidePix.toFixed(1) + ", tw: " + p_bodyItemActual.TextWidth.toFixed(1) + ", th: " + p_bodyItemActual.TextHeight.toFixed(1);
            l_isLeft = false, l_isRight = false, l_isTop = true, l_isBtm = false, l_offsetX = 0.0, l_offsetY = (l_hasTop) ? p_bodyItemActual.TextHeight : 0.0;
            l_placementDone = true;
          }
          else
          {
            // lettering at the bottom with an offset
            p_bodyItemActual.TextPos = l_postion.Bottom;
            p_bodyItemActual.IfBranch = "61, l1:" + l_leftSidePix1.toFixed(1) + ", r1:" + l_rightSidePix1.toFixed(1) + ", l2: " + l_leftSidePix2.toFixed(1) + ", r2:" + l_rightSidePix2.toFixed(1) + ", t:" + l_topSidePix.toFixed(1) + ", b:" + l_bottomSidePix.toFixed(1) + ", tw: " + p_bodyItemActual.TextWidth.toFixed(1) + ", th: " + p_bodyItemActual.TextHeight.toFixed(1);
            l_isLeft = false, l_isRight = false, l_isTop = false, l_isBtm = true, l_offsetX = 0.0, l_offsetY = (l_hasBtm) ? p_bodyItemActual.TextHeight : 0.0;
            l_placementDone = true;
          }
        }
      }
    }


    if (l_placementDone === false)
    {
      // if none of the above conditions were met, the lettering is placed either at the top or at the bottom
      if (p_bodyItemActual.Altitude >= 0)
      {
        // lettering at the top
        p_bodyItemActual.TextPos = l_postion.Top;
        p_bodyItemActual.IfBranch = "50, l1:" + l_leftSidePix1.toFixed(1) + ", r1:" + l_rightSidePix1.toFixed(1) + ", l2: " + l_leftSidePix2.toFixed(1) + ", r2:" + l_rightSidePix2.toFixed(1) + ", t:" + l_topSidePix.toFixed(1) + ", b:" + l_bottomSidePix.toFixed(1) + ", tw: " + p_bodyItemActual.TextWidth.toFixed(1) + ", th: " + p_bodyItemActual.TextHeight.toFixed(1);
        l_isLeft = false, l_isRight = false, l_isTop = true, l_isBtm = false, l_offsetX = 0.0, l_offsetY = 0.0;
      }
      else
      {
        // lettering at the bottom
        p_bodyItemActual.TextPos = l_postion.Bottom;
        p_bodyItemActual.IfBranch = "51, l1:" + l_leftSidePix1.toFixed(1) + ", r1:" + l_rightSidePix1.toFixed(1) + ", l2: " + l_leftSidePix2.toFixed(1) + ", r2:" + l_rightSidePix2.toFixed(1) + ", t:" + l_topSidePix.toFixed(1) + ", b:" + l_bottomSidePix.toFixed(1) + ", tw: " + p_bodyItemActual.TextWidth.toFixed(1) + ", th: " + p_bodyItemActual.TextHeight.toFixed(1);
        l_isLeft = false, l_isRight = false, l_isTop = false, l_isBtm = true, l_offsetX = 0.0, l_offsetY = 0.0;
      }
    }

    drawBodyLettering(l_isLeft, l_isRight, l_isTop, l_isBtm, l_offsetX, l_offsetY, l_isOnHorizon, p_bodyItemActual);

    if (m_cfgTopo.FlagDebug2 === true)
    {
      myDebugPrint(" Body:", p_bodyItemActual.BodyName + ", assigned Textpos: " + Object.keys(l_postion).find(key => l_postion[key] === p_bodyItemActual.TextPos));
    }
  }
  catch (exc)
  {
    myDebugPrint("CalculateSpaceForBodyLettering", exc.message);
  }

}   // end if of CalculateSpaceForBodyLettering


function isBodyBelowHorizon(p_body)
{
  let l_bodyListItem = null;
  let l_isBodyBelowHorizon = false;

  try
  {
    if ((isNullOrUndefined(m_topoBodyDict) === false) && (m_topoBodyDict.size > 0))
    {
      l_bodyListItem = m_topoBodyDict.get(p_body);

      if (isNullOrUndefined(l_bodyListItem) === false)
      {
        l_isBodyBelowHorizon = l_bodyListItem.ItemAltitudeDeg < 0.0;
      }
    }
  }
  catch (exc)
  {
    myDebugPrint("isBodyBelowHorizon", exc.message);
  }

  return l_isBodyBelowHorizon;

}   // end if of isBodyBelowHorizon



function createBodyPropsTableForTest()
{
  let l_bodyListItem = undefined;
  let l_retObjBodyPos = undefined;
  let l_textWidth = 0;
  let l_textHeight = 0;
  let l_body = "";
  let l_bodyName = "";


  // BodyList = [ 'Sun', 'Mercury', 'Venus', 'Earth', 'Moon', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto' ];

  l_textHeight = Number(m_cfgTopo.SysFontSizeBodyLettering.substring(0, m_cfgTopo.SysFontSizeBodyLettering.length - 2));

  l_body = 'Sun';
  l_bodyName = "Sonne";
  l_bodyListItem = new CelestialBodyListItem(l_body);
  l_bodyListItem.ItemAzimuthDeg  = m_testTextPlacement[0];  // horizontal angle in the horizontal coordinate system
  l_bodyListItem.ItemAltitudeDeg = m_testTextPlacement[1];   // elevation angle (Höhenwinkel) in the horizontal coordinate system
  l_textWidth  = getTextWidth(l_bodyName, (m_cfgTopo.SysFontSizeBodyLettering + " system-ui"));

  l_retObjBodyPos = getBodyPos(l_bodyListItem);

  bodyPropsTopo[l_body].Body       = l_body;
  bodyPropsTopo[l_body].BodyName   = l_bodyName;
  bodyPropsTopo[l_body].BodyX      = l_retObjBodyPos.BodyX;
  bodyPropsTopo[l_body].BodyY      = l_retObjBodyPos.BodyY;
  bodyPropsTopo[l_body].DeltaX     = l_retObjBodyPos.DeltaX;
  bodyPropsTopo[l_body].DeltaY     = l_retObjBodyPos.DeltaY;
  bodyPropsTopo[l_body].Altitude   = l_bodyListItem.ItemAltitudeDeg;
  bodyPropsTopo[l_body].Azimuth    = l_bodyListItem.ItemAzimuthDeg;
  bodyPropsTopo[l_body].TextWidth  = l_textWidth;
  bodyPropsTopo[l_body].TextHeight = l_textHeight;
  bodyPropsTopo[l_body].IfBranch   = 0;


  l_body = 'Mercury';
  l_bodyName = "Merkur";
  l_bodyListItem = new CelestialBodyListItem(l_body);
  l_bodyListItem.ItemAzimuthDeg  = m_testTextPlacement[2];  // horizontal angle in the horizontal coordinate system
  l_bodyListItem.ItemAltitudeDeg = m_testTextPlacement[3];   // elevation angle (Höhenwinkel) in the horizontal coordinate system
  l_textWidth  = getTextWidth(l_bodyName, (m_cfgTopo.SysFontSizeBodyLettering + " system-ui"));

  l_retObjBodyPos = getBodyPos(l_bodyListItem);

  bodyPropsTopo[l_body].Body       = l_body;
  bodyPropsTopo[l_body].BodyName   = l_bodyName;
  bodyPropsTopo[l_body].BodyX      = l_retObjBodyPos.BodyX;
  bodyPropsTopo[l_body].BodyY      = l_retObjBodyPos.BodyY;
  bodyPropsTopo[l_body].DeltaX     = l_retObjBodyPos.DeltaX;
  bodyPropsTopo[l_body].DeltaY     = l_retObjBodyPos.DeltaY;
  bodyPropsTopo[l_body].Altitude   = l_bodyListItem.ItemAltitudeDeg;
  bodyPropsTopo[l_body].Azimuth    = l_bodyListItem.ItemAzimuthDeg;
  bodyPropsTopo[l_body].TextWidth  = l_textWidth;
  bodyPropsTopo[l_body].TextHeight = l_textHeight;
  bodyPropsTopo[l_body].IfBranch   = 0;


  l_body = 'Venus';
  l_bodyName = "Venus";
  l_bodyListItem = new CelestialBodyListItem(l_body);
  l_bodyListItem.ItemAzimuthDeg  = m_testTextPlacement[4];  // horizontal angle in the horizontal coordinate system
  l_bodyListItem.ItemAltitudeDeg = m_testTextPlacement[5];  // elevation angle (Höhenwinkel) in the horizontal coordinate system
  l_textWidth  = getTextWidth(l_bodyName, (m_cfgTopo.SysFontSizeBodyLettering + " system-ui"));

  l_retObjBodyPos = getBodyPos(l_bodyListItem);

  bodyPropsTopo[l_body].Body       = l_body;
  bodyPropsTopo[l_body].BodyName   = l_bodyName;
  bodyPropsTopo[l_body].BodyX      = l_retObjBodyPos.BodyX;
  bodyPropsTopo[l_body].BodyY      = l_retObjBodyPos.BodyY;
  bodyPropsTopo[l_body].DeltaX     = l_retObjBodyPos.DeltaX;
  bodyPropsTopo[l_body].DeltaY     = l_retObjBodyPos.DeltaY;
  bodyPropsTopo[l_body].Altitude   = l_bodyListItem.ItemAltitudeDeg;
  bodyPropsTopo[l_body].Azimuth    = l_bodyListItem.ItemAzimuthDeg;
  bodyPropsTopo[l_body].TextWidth  = l_textWidth;
  bodyPropsTopo[l_body].TextHeight = l_textHeight;
  bodyPropsTopo[l_body].IfBranch   = 0;

} // end of createBodyPropsTableForTest
