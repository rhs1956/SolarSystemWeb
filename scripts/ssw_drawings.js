"use strict";


function getDrawingCoordinateSystem(p_pointOrigin, p_maxDistance)
{
  let l_point3D = null;
  let l_distance = 0.0;
  let l_svgStr = "";

  try
  {
    // The four points of the x/y coordinate axes in the Cartesian coordinate system
    // lie on a circle slightly larger than the radius of Earth's orbit. These points are then
    // converted into the oblique coordinate system.
    for (let ll_angle = 0; ll_angle < 360; ll_angle+=90)
    {
      l_point3D = new Point3D("XY-Achse");
      l_point3D.initPointFromPolar(Point3D.PolarAngleType.DEGREE, ll_angle, p_maxDistance, 0);
      l_point3D.Transform();

      // console.log("Resulting coordinates, TX: " + ll_point.TX + ", TY: " + ll_point.TY);
      //
      // l_svgStr = '<line x1="10" y1="10" x2="100" y2="10" stroke="black" stroke-width="2" />'

      l_svgStr += '<line id="';
      l_svgStr += "XYAchse" + ll_angle;
      l_svgStr += '" x1="';
      l_svgStr += p_pointOrigin.TXfixStr;
      l_svgStr += '" y1="';
      l_svgStr += p_pointOrigin.TYfixStr;
      l_svgStr += '" x2="';
      l_svgStr += l_point3D.TXfixStr;
      l_svgStr += '" y2="';
      l_svgStr += l_point3D.TYfixStr;
      l_svgStr += '" stroke="';
      l_svgStr += m_cfgHelio.ColorAuxilliaryLines;
      l_svgStr += '" stroke-width="';
      l_svgStr += m_cfgHelio.SysLineWidthAuxiliary;
      l_svgStr += '">';
      l_svgStr += '</line>\n';
    }

    // Draw the Z-axis.
    l_distance = 40;

    l_point3D = new Point3D("Z-Achse");
    l_point3D.initPointFromXYZ(0.0, 0.0, l_distance);
    l_point3D.Transform();

    l_svgStr += '<line id="';
    l_svgStr += "ZAchse1";
    l_svgStr += '" x1="';
    l_svgStr += p_pointOrigin.TXfixStr;
    l_svgStr += '" y1="';
    l_svgStr += p_pointOrigin.TYfixStr;
    l_svgStr += '" x2="';
    l_svgStr += l_point3D.TXfixStr;
    l_svgStr += '" y2="';
    l_svgStr += l_point3D.TYfixStr;
    l_svgStr += '" stroke="';
    l_svgStr += m_cfgHelio.ColorAuxilliaryLines;
    l_svgStr += '" stroke-width="';
    l_svgStr += m_cfgHelio.SysLineWidthAuxiliary;
    l_svgStr += '">';
    l_svgStr += '</line>';


    l_point3D = new Point3D("Z-Achse");
    l_point3D.initPointFromXYZ(0.0, 0.0, -l_distance);
    l_point3D.Transform();

    l_svgStr += '\n<line id="';
    l_svgStr += "ZAchse2";
    l_svgStr += '" x1="';
    l_svgStr += p_pointOrigin.TXfixStr;
    l_svgStr += '" y1="';
    l_svgStr += p_pointOrigin.TYfixStr;
    l_svgStr += '" x2="';
    l_svgStr += l_point3D.TXfixStr;
    l_svgStr += '" y2="';
    l_svgStr += l_point3D.TYfixStr;
    l_svgStr += '" stroke="';
    l_svgStr += m_cfgHelio.ColorAuxilliaryLines;
    l_svgStr += '" stroke-width="';
    l_svgStr += m_cfgHelio.SysLineWidthAuxiliary;
    l_svgStr += '">';
    l_svgStr += '</line>';
  }
  catch (exc)
  {
    myDebugPrint("getDrawingCoordinateSystem", exc.message);
  }

  return l_svgStr;

} // end of getDrawingCoordinateSystem



function getDrawingSun(p_pointSun, p_sunWidth)
{
  let l_svgStr = "";

  try
  {
    // The Sun is drawn at the center
    // Represented using a radial gradient from yellow to orange.
    l_svgStr = '<defs>';
    l_svgStr += '<radialGradient id="gradientSun"';
    l_svgStr += ' cx="0.6" cy="0.6" r="0.7" fx="0.55" fy="0.55">';    // fx and fy: the point where the gradient begins ("focal point")
    l_svgStr += '<stop offset="0%" stop-color="yellow"></stop>';
    l_svgStr += '<stop offset="100%" stop-color="orange"></stop>';
    l_svgStr += '</radialGradient>';
    l_svgStr += '</defs>';
    l_svgStr += '<circle cx="';
    l_svgStr += p_pointSun.TXfixStr;
    l_svgStr += '" cy="';
    l_svgStr += p_pointSun.TYfixStr;
    l_svgStr += '" r="';
    l_svgStr += p_sunWidth / 2;
    l_svgStr += '" fill="url(#gradientSun)"></circle>';
  }
  catch (exc)
  {
    myDebugPrint("getDrawingSun", exc.message);
  }

  return l_svgStr;

} // end of getDrawingSun



//The template for the drawing is a screenshot from NASA World Wind.
function getDrawingEarth(p_pointEarth)
{
  let l_svgStr = "";
  let l_planetScale = 0;

  try
  {
    // Draw the Earth
    // The scale transform also affects the coordinates, so they must account for the scale as well.
    l_planetScale = celestialBodyData["Earth"].Width / 100;


    l_svgStr = '<defs>';
    l_svgStr += '/* #C9A77B ist BurlyWood mit weniger Helligkeit */';
    l_svgStr += '  <linearGradient id="gradientAfrika" x1="0" y1="0" x2="0" y2="1">';
    l_svgStr += '    <stop offset="30%" stop-color="#C9A77B" />';
    l_svgStr += '    <stop offset="60%" stop-color="limegreen" />';
    l_svgStr += '    <stop offset="100%" stop-color="limegreen" />';
    l_svgStr += '  </linearGradient>';

    l_svgStr += '  <linearGradient id="gradientEuropa" x1="0" y1="0" x2="0" y2="1">';
    l_svgStr += '    <stop offset="30%" stop-color="limegreen" />';
    l_svgStr += '    <stop offset="50%" stop-color="#C9A77B" />';
    l_svgStr += '    <stop offset="100%" stop-color="#C9A77B" />';
    l_svgStr += '  </linearGradient>';
    l_svgStr += '</defs>';

    l_svgStr += '<g transform="translate(';
    l_svgStr += (p_pointEarth.TX - (celestialBodyData["Earth"].Width / 2.0)).toFixed(2);
    l_svgStr += ' ';
    l_svgStr += (p_pointEarth.TY - (celestialBodyData["Earth"].Width / 2.0)).toFixed(2);
    l_svgStr += ') scale(';
    l_svgStr += l_planetScale;
    l_svgStr += ')">';

    l_svgStr += '<ellipse id="pathErde" cx="50" cy="50" rx="49.887" ry="49.886" style="fill:royalblue;stroke:dimgray;stroke-width:.227891;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none"/>';

    l_svgStr += '<path id="pathNordAmerika1" d="M29.29 4.616a49.9 49.9 0 0 0-15.495 11.065l.08.071.166.104 1.064-.855.814-.334.772-.209-.23.397-.771.25-.105.438.877-.062.542-.376.417-.292.105-.48.354-.793.418-.48.48-.229.667-.522-.209-.104-.104-.292.71-.334h.48l.062.584 1.21-.041 1.314-.272.71-.438.876-1.043.98-1.46 1.294-.689.835-.939-.271-.688 1.147-.71 1.419-.772-.355-.354z" style="fill:#a8a8a8;stroke:dimgray;stroke-width:.114;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none"/>';

    l_svgStr += '<path id="pathNordAmerika2" d="m19.925 13.499 1.19-.793 1.022-.417-.021.27-1.127.648-.209.459-.062.459-.564.709-.333.396-.522.501-.355.23-.104-.626.48-.272-.084-.375-.375-.167.083-.48.522-.313z" style="fill:#a8a8a8;fill-rule:evenodd;stroke:dimgray;stroke-width:.114;stroke-linecap:butt;stroke-linejoin:miter;stroke-dasharray:none;stroke-opacity:1"/>';

    l_svgStr += '<path id="pathSuedAmerika" d="M.123 49.04a50 50 0 0 0-.009.96A49.9 49.9 0 0 0 8.33 77.427l.14-.17-.73-2.002-.312-.71-.334-1.21.396-.417.105-.355.375-.041-.021-1.649-.23-1.502-.604-1.001-.689-.793-.834-1.732-.522-.876v-.417l-.668-.584-.688-1.19-.668-1.523-.626-1.523-.417-1.418-.063-1.336-.208-1.23-.438-1.461-.042-1.46-.146-1.44-.23-1.085-.062-.772-.188-.396-.271-.084Z" style="fill:#a8a8a8;stroke:dimgray;stroke-width:.114;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none"/>';

    l_svgStr += '<path id="pathEuropa" d="m73.22 7.435-.542.356.44.474.559.271v.22l-.66-.203h-.56l.017.22.271.119-.135.203-.423.068-.712.017-.356.457-.254.44v.492l-.22-.017-.27-.187-.34-.118-.084-.22-.034-.356-.339-.119-.118.102-.271.051.237.288.254.39.27.254.255.067v.203h-.22l-.39.085-.119.305-.27.203.44.424.068.304-.254.017-.322-.084-.22-.187-.458.034.356.339.407.034.033.288-.338.084-.356-.287-.61-.136-.373-.559-.135-.068-.305-.474-.542-.22.034-.237.457.05.204.17.728.17.796.016.339-.203-.102-.508h-.254l-.627-.525-.559-.203-.948-.322-.407-.254-.796.017-.863-.44-1.118-.187-.102-.27-.728-.153-.254.203-.102-.237-.745-.068-.034.271-.305.051-.118.288-.22.119-.17-.34-.406.085-.661.051.068.39-.373-.136-.101.102.101.305-.203.338-.407.34-.101.304-.187-.05-.423.372-.237.711-.44.203-.61.661h-.576l-.102.305-.643.05-.322.085-.271.39h-.39l-.27.22-.12.491v.712l.136.287.102.61-.22.085v.22l.169.288h.186l.44.474.306.034.779-.27.931-.39.085-.424.17.068.05.27.203.187.237.728.272.813.474.424-.085.508.017.39.22.321.813.068.017-.203-.101-.136.118-.254.39.017.61-.22.24-.6c0-.33.098-.953.098-.953l.466-.408.39-.487.194-.35-.486-.408-.642-.408.058-.895.214-.447.409-.506.778-.311.019-.584.058-.389.234-.233.875-.078.37.253.252.291-.33.117-.311.448-.545.622-.389.292v.155l.564.759v.914l.68.233.293.214.583.098.895-.059.311-.214.642-.155.525.272.642.02.02.155-.331.097-.506.467-.797-.214-1.168.039-.291.156-.04.583.215.078.486.311.175.428-.058.486-.448-.039-.544-.544h-.37l-.428.603-.02.214.098.311v.35l.156.39-.506.466-.272.447-.662.097-.155-.194-.02-.33-.778.038-.622.195-.525.175-.584.078-.136.233-.039-.097-.7-.759-.156.156-.272-.039-.389.37-.097-.215h-.175l-.137.234-.427-.039.175-.253-.214-.155-.409-.195-.136-.408c0-.098-.02-.448-.02-.448l.273-.35.37-.233.077-.273-.292-.058v-.37l.253-.37-.214-.29-.72.388-.019.311-.408-.31-.156.135.117.253-.311.253-.039.72.117.33.077.448-.136.33-.02.39-1.108.038-.311.097-1.07.195-.039.058.02.311-.681.526h-.195v.252l-.33.35-.72.02-.039.292-.661-.039-.253.68-.408.254-.409-.098c-.117 0-.486.195-.486.195l-.195.467-.66-.312-.332-.389-.33.04-.04.291.137.642-1.05-.058-.253-.273-1.012.078-.214.214.059.37.447.272.895.622.116.681.176.311.213.234-.058 1.283-.622 1.09-.078.7-1.109-.234-1.167-.194-.875-.272-1.984-.74-.53.016-.186.22-.542-.017-.17.237-.118.864-.186.83-.238.644-.575.982-.712.88.034.678.288.102v.254l-.152.068-.187.575-.101.661.525.17.83.05.66.271-.135.186-.102.187.203.118.17.61h.288l-.034.339.254.135.034-.186.152-.237.204-.203.728.017.034-.271.203.033.288.136.423.085.542.067.339.119.559-.102.288-.305.27-.135.577-.135.068-.255.474-.44.372-.203.44-.153-.135-.355-.17-.153.102-.626.661-.576.694-.56.424-.338.61.034.846-.423.356-.34.153-.524.152-.695.322-.17.626-.1.39.27.932.204v.254l.237-.017.525.017.322-.187.203-.27.288-.018.66-.372.22-.339.475.119.457.203.322.101.237.34.05.592.153.66.373.068.068.254.321.271.407.356.152.203.136.254.423.407.424.101.321.034.12.322.32.237.56.136-.017.457.406.423.339-.152.254.44.051.83.356.254-.288.102-.102.271-.271.322-.034.288.474.017.187-.492.186-.423.27-.085.17-.101v-.593l-.254-.068-.135-.339.203-.474.203-.203.271.118.271-.033.322.321.136.356.169-.39-.017-.22-.288-.186-.355-.288-.322-.355-.56-.017-.203-.288-.389-.034-.05-.44-.052-.17-.593-.017-.237-.17-.592-.795-.271-.508-.204-.644-.779-.542-.322-.491v-.644l.458-.508.643-.22.271.186-.152.136-.119.101.153.237.152.373.237.152.034-.508.119.204.27.152.069.508.304.424.407.321.254.424.17.017.016-.204.254.288.627.119v.271l.474.288v.237l.39.288.61.17.44.44.084.965.051 1.033h.271l.356.627.423.525.627.915.22.237.068.22-.237.119-.085.304.356.119-.05.593.338.27.356-.203.203.254.339.136.186-.423-.203-.136.05-.271.322.135.102-.372-.288-.153.085-.135h.237l.457.05-.085-.575-.067-.407-.204.119-.203.034-.203-.203-.153-.322-.169-.305.203-.22-.322-.542-.169-.102.017-.44.186.017.22.237.39.017.288-.203-.186-.17-.017-.22.593-.203.355-.051.61.136.474.067.102.254.644-.101.203-.136.17-.322.982-.034-.034-.237-.119-.05-.254-.136-.356-.27-.22-.645-.22-.152.203-.322-.135-.525.39-.288.05-.457.05-.78.526-.49-.068-.644.56-.796-.035-.237.746-.051.118.542.39.102.322-.068.39-.119v.593l-.204.068-.237.085.186.22.39.084.321.424v.322l.508.034.44-.593.238-.068.491-.119.119-.237-.44.017h-.373l-.39-.44-.118-.39.237-.203.474-.305.356-.186.525-.271v.17l-.102.169.457.39-.084.948-.254.118-.034.102.338.135v.356l.22.17.441.016.864.458.508.49.542.594.508.034.339.288.101.321.373.339-.102.711-.27.068-.17.254-.711.17-.881.034-.83-.12-.779-.185-.39-.238-.305-.287-.135-.187-.27.102-1.136.085-.135.118-.34.017.052.22-.288.068v.17l-.22.169v.254l-.915-.034-.152-.017-.678-.085-.136.271.068.068-.05.356-.17.338-.373.119-.27-.119-.255.102-.541-.254h-.458l-.186.237-.017.712.237.067.508-.118.034.22-.203.084v.305l.322.305-.187.136-.101.288-.22-.034.016.27.373.22.339.221.118.457.136.22.27.136.221.17.491.321.39-.118.118.321.424.509.643.067.204-.203v-.44l.084-.153.627-.05.17.169.406.373.813.253.593-.203.39-.457.287-.203.153.118h.406l.305-.27.254-.018-.068.271v.271l.136.83.203.847-.068.847-.27.83-.272 1.067v.915l-.17.474-.456.457-.661.034-.677-.085.406 1.592.22.102.373.576.017.61.542.575.508.509.085-.356.118-.593c0-.085.119-.915.119-.915l.169-.033.05.321-.033.627.102.44.237.034.22.373.271.27-.017.323.254.034.474.897.508.932.237.338.102.729.542.203.678.694.457 1.033-.017.712-.05.728.372.542.796.627.356.39.237.694.44.931.288.34.102.151.27.644.085.932v.626l.203.424.017.677.187.407v.796l.17.203.236.017h.237l.034-.085.22-.152.153.017.49-.56v-.118l.306-.305.864-.288.355-.457.017-.237.356-.39.135.136.542-.694.017-.238.373-.423.17.017.575-.576.356-.406.305-.39.118-.61.102-.355.44-.492.474-.457.034-.237.39-.034.237-.322v-.406l.153-.356.254-.49.203-.204v-.678l.542-.542v-.237l-.203-.118.05-.525.237-.627.187-.44.203-.796-.068-.644-.034-.677-.44-.746-.254-.186-.152.356-.509-.322-.372-.542-.136-.576-.033-.745-.22-.034-.069.406-.067.44-.339.83-.288.847-.711.22-.305.204-.322-.17-.034-1.168-.17-.407-.253.051-.153.695-.186-.034-.203-.356-.153-.83-.406-.474-.559-.61-.322-.61-.27-.406.202-.406.17-.593.355-.542.305-.068-.034.288.356.593.339.711.762.728.627.356.83.17.474.033.39-.321-.051-.644.288-.153.05.44.322.678.458.17.779-.22.779-.12.05-.406.56-.39.592-.744.305-.153.017.39.186.186.102.457.559.66.339 1.034.745 1.033.135.915.187.711-.085 1.05.17.746-.136 2.184.328.18A50 50 0 0 0 99.898 50 49.89 49.89 0 0 0 76.347 7.632l-.18.278-.271.237-.729-.237-.779-.22Z" style="fill:url(#gradientEuropa);stroke:dimgray;stroke-width:.114;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none"/>';

    l_svgStr += '<path id="pathAfrika" d="m70.335 93.853-1.325.915-1.99.79-1.767 1.262-.379-.063-2.589 1.137-2.273.63-2.336.411-2.273.253-2.096-.126-1.294-1.106-.619-.41.126-1.578-.757-.663-.38-.79-.946-.757.19-1.042.978-1.168 1.105-.757.536-.19.378-.694-.44-1.484.378-.379-.978-2.21-.158-.789-2.02-2.146-.632-.821-.095-.474.063-.473.284-.032.916-2.43.293-1.21-1.493-1.569-.378.158-2.612-.284-.514-.947-.694-1.042-.758-.536-1.8-.221-2.462.094-2.273.442-1.136-.158-1.768-.978-4.167-.284-.695-.221-.978-1.168-2.336-2.841-.38-.158-.441-.79-.41-1.988-1.169-1.8-.6-1.073h-.347l-.631-1.042.031-.915.474-1.01L22.36 58l.93-1.01.986-2.157-.157-2.399.284-.663-.253-1.136.398-.726 1.337-1.304s1.201-1.253 1.327-1.348l1.074-1.358.631-.22.916-1.169 1.673-.126.852-.505 1.105-.568.505-.632.19-.883.473-.948.852-1.073.873-.58 1.379-.179 1.442-1.672.379-.252.442.158.347.757.537.19.91.007 1.158.362 1.014-.434.76-.109 1.34-.434 2.354-.073 2.137.254 1.557.18 1.413.073.47-.253.435-.073.76.326.218.362.217.363-.217.434v.507l.398.507-.181.833-.652.47-.072.363 1.774 1.485 1.123.072.941.47s.906.182.942.4v.325l.507.833 1.05.254 1.014.398 1.014.724.47.181.761-.652v-.977l.037-.652.434-.435 1.195-.434 1.195.253.76.652 1.558.616 1.666.29 1.774.398.544-.037.47-.434.435-.29 1.014.109.362.217.435 1.738-.326.218.29.326 1.593 2.643-.109.507.362.145 1.304 2.354-.036.905 1.195 1.268.217.615.217 2.21.145.724.616.507.76 1.122.073 1.123.145.543.398.072 1.268.978 1.34 1.449-.11.47-.325.544 1.28.916.939-.77.922-.507.703-.631.59-.357.817-.615.326.117-.29 1.485-1.195 3.295-1.687 3.325-2.586 2.831-3.766 4.49-1.884 2.174-1.086 1.665.223.35-.658 1.932.353.487-1.268 2.58-1.475 1.134-1.883.978-2.354 1.448-1.122.616" style="fill:url(#gradientAfrika);fill-opacity:1;fill-rule:evenodd;stroke:dimgray;stroke-width:.114;stroke-linecap:butt;stroke-linejoin:miter;stroke-dasharray:none;stroke-opacity:1"/>';

    l_svgStr += '<path id="pathKorsika" d="m54.555 32.79-.322-.271.085-.78.406-.355.322.102.17.66-.441.305-.017.373z" style="fill:limegreen;fill-rule:evenodd;stroke:dimgray;stroke-width:.120592px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"/>';

    l_svgStr += '<path id="pathSardinien" d="m53.877 33.586.34-.237.592-.034.203.525-.05 1.016-.153.678-.373.084-.101-.186-.322.356-.153-.305-.186-.017-.034-.559.203-.203-.067-.847-.119-.102z" style="fill:limegreen;fill-rule:evenodd;stroke:dimgray;stroke-width:.120592px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"/>';

    l_svgStr += '<path id="pathSizilien" d="m57.688 37.244.407.034.931.119h.678l.254.017-.034 1.016-.152.271h-.576l-.237-.339-.288-.05-.492-.272-.406-.304-.356-.187z" style="fill:#C9A77B;fill-rule:evenodd;stroke:dimgray;stroke-width:.120592px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"/>';

    l_svgStr += '<path id="pathIrland" d="m42.118 19.553.316-.289.454-.316.413-.192-.028-.193-.178-.055-.22-.165.33-.536.206-.248.22-.013.179.192.48-.096.248-.206-.123-.097.137-.22.88.014.206.124.33.041.124.165v.564l-.234.137-.233.248-.152.234-.11.426-.04.206-.44.509-.66.069-.496.027-.522.165-.248.151-.509-.013-.055-.317-.289-.068z" style="fill:limegreen;fill-rule:evenodd;stroke:dimgray;stroke-width:.120592px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"/>';

    l_svgStr += '<path id="pathEngland" d="m47.412 19.034.143-.228-.012-.263-.131-.107-.024-.431-.108-.156-.251-.047-.18-.072-.25-.12.011-.227.347-.072v-.191l.18-.132-.18-.155-.167.011-.144.072-.084-.107.108-.276.06-.227-.18-.18.108-.203.287-.203.132-.18-.036-.275.18-.143.31-.108.18-.155.131-.24.276.084.024.12.55.048.155.035-.107.12-.108.203-.359-.012.024.252.18.012.155.143.444.051.234-.027v.289l-.481.536-.386.248-.178.082-.014.124.302.165h.303l.083.234.082.316-.11.11.083.22.11.454.508.522.11.165-.247.151.179.18.04.412-.11.11-.054.123.742.124.165.165.042.536-.317.262-.247.22.055.082.069.22-.124.22-.454.014-.165.124-.316-.124-.152.137-.522-.165-.193.014-.233.151-.22-.123.04-.22-.315-.014-.124.192-.234-.027-.192-.138h-.578l-.137.11-.028.248-.179-.055-.123-.151-.454.027h-.261l-.193.165-.096-.192.179-.207.357-.192.358-.234.33-.137.33-.097-.07-.123-.247-.083-.068-.33-.11-.055-.097.179-.22-.028-.11-.137.07-.206h.205l.18-.193h.22l.233-.096.179-.289.068-.206-.192-.138.055-.288.11-.055.151.137s.55.055.55 0" style="fill:limegreen;fill-rule:evenodd;stroke:dimgray;stroke-width:.120592px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"/>';

    l_svgStr += '<path id="pathMadagaska" d="m81.254 86.943.206-.206.71-.442.238-.364.032-.284.964-.664.079-.38.41-.268.127.016-.158.442.047.364-.316.19.032.347-.49.411-.253.11-.68.917-.205.174v.158l-1.47 1.517-.237.048-1.264 1.233-.127-.048-.79.775-.316.142-.316.332-.364.142-.711.443-.49.3-.443.205v-.268l.253-.285.158-.316.411-.474h.38l.316-.38.316-.331.806-.648v-.332l.822-.917.347-.363.3-.064.333-.268.316-.285.332-.205.332-.08z" style="fill:limegreen;fill-rule:evenodd;stroke:dimgray;stroke-width:.120592px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"/>';

    l_svgStr += '<path id="pathGroenland" d="m35.024 7.697-.758.38-.98.442-.79.427h-.76l.143-.727.253-.633 1.011-.995 1.233-.854 1.502-.822 1.406-.648.79-.031.396-.49 1.043-.285.269.095.537-.632.822-.127 1.802-.648.695-.284-.142-.174-.032-.284.775-.174 1.69-.221 2.055.047 1.138-.095h.696l.506.364h.727l1.138.031.49.3.158.459.19.3-.443.221-.743.032-.759.458-.743.585-.347.474c0 .064-.727.048-.727.048l-.98.379-.648.063-.38.237-.727.68-.758.458-1.123.095-1.327.221-1.612-.253-.664.206-1.644.553-1.075-.11-1.059.094-.537.316-1.138.396" style="fill:white;fill-rule:evenodd;stroke:dimgray;stroke-width:.114;stroke-linecap:butt;stroke-linejoin:miter;stroke-dasharray:none;stroke-opacity:1"/>';

    l_svgStr += '<path id="pathIsland" d="m43.501 9.931-.271-.396-.522.041-.5-.521.208-.209.084-.334.48-.208.104-.334h.25l.292.375.522-.166.793.25.834-.084.209-.083.209.5.062.418-.459.417-.71-.25-.667-.021-.25.167-.021.25-.313-.083v.292z" style="fill:white;fill-rule:evenodd;stroke:dimgray;stroke-width:.120592px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"/>';

    l_svgStr += '<path id="pathKreta" d="m68.033 40.645.436.182h.563l.309.145.381.054.164.273-.218.163-.345.037h-.418v-.418h-.309l-.472-.036h-.327l-.018-.236z" style="fill:limegreen;fill-rule:evenodd;stroke:dimgray;stroke-width:.120592px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"/>';

    l_svgStr += '<path id="pathZypern" d="m75.752 41.553-.272-.345.436-.272.181-.2.293-.031.242-.16.173.227v.345l-.236.2-.308.2z" style="fill:limegreen;fill-rule:evenodd;stroke:dimgray;stroke-width:.120592px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"/>';

    l_svgStr += '<path id="pathKaspischesMeer" d="m85.221 30.298.332.38.57.157.22.79.332.585.411.364.174.648.395.41.285.364-.08.269.506.3.143.964.253.6.252.586-.3.11-.332.348-.711.08-.506-.301-.126-.253-.206-.032-.253.158-.331-.363-.064-.648-.205-.332-.016-.206.095-.205-.016-.3-.158-.206-.079-.395-.079-.174.032-.237.284-.11v-.19h-.442l-.111-.253-.364-.332-.616-.743-.253-.063-.427-.695-.363-.395-.032-.364-.284-.38-.395-.41.284-.237-.126-.3-.127-.317-.205-.22.253-.27.158-.316.11-.41.143.331.347-.11.142-.664h.506l.285.395-.142.363-.08.348.032.348.221.237-.11.3.158.348.316.11z" style="fill:royalblue;fill-rule:evenodd;stroke:dimgray;stroke-width:.114;stroke-linecap:butt;stroke-linejoin:miter;stroke-dasharray:none;stroke-opacity:1"/>';

    l_svgStr += '</g>';
  }
  catch (exc)
  {
    myDebugPrint("getDrawingEarth", exc.message);
  }

  return l_svgStr;

} // end of getDrawingEarth



function getDrawingMoon(p_isUpdate, p_isHeliocentric)
{
  let l_astroVector       = null;
  let l_bodyListItem      = null;
  let l_ecliptic          = null;
  let l_pointEarth        = new Point3D("Erdmittelpunkt");
  let l_pointMoon         = new Point3D("Mond");
  let l_point3D           = null;
  let l_svgMoon           = new Array();
  let l_orbitPoints       = new Array(72);
  let l_svgStr            = "";
  let l_index             = 0;
  let l_distanceMoon      = 0.0;
  let l_radiusGeoOrbit    = 0.0;
  let l_moonGeoX          = 0.0;  // relative to the Earth
  let l_moonGeoY          = 0.0;  // relative to the Earth
  let l_moonGeoZ          = 0.0;  // relative to the Earth
  let l_moonAbsoluteX     = 0.0;  // relative to the solar system
  let l_moonAbsoluteY     = 0.0;  // relative to the solar system
  let l_moonAbsoluteZ     = 0.0;  // relative to the solar system
  let l_polarAngleMoonDeg = 0.0;
  let l_polarAngleMoonArc = 0.0;
  let l_element           = null;
  let l_drawMoonReturnObj = null;

  try
  {
    l_bodyListItem = m_helioBodyDict.get('Earth');

    l_astroVector = Astronomy.GeoVector('Moon', m_localTimeStamp, false);

    // Moon coordinates in km relative to the Earth (GeoVector)
    l_moonGeoX = l_astroVector.x * Astronomy.KM_PER_AU * m_moonOrbitScaleFactor;
    l_moonGeoY = l_astroVector.y * Astronomy.KM_PER_AU * m_moonOrbitScaleFactor;
    l_moonGeoZ = l_astroVector.z * Astronomy.KM_PER_AU * m_moonOrbitScaleFactor;

    // Calculate the absolute Moon coordinates in the Cartesian coordinate system
    l_moonAbsoluteX = (p_isHeliocentric === true) ? (l_bodyListItem.ItemXinKM + l_moonGeoX) : l_moonGeoX;
    l_moonAbsoluteY = (p_isHeliocentric === true) ? (l_bodyListItem.ItemYinKM + l_moonGeoY) : l_moonGeoY;
    l_moonAbsoluteZ = l_moonGeoZ;

    // Polar angle to the Moon
    l_polarAngleMoonArc = Math.atan2(l_moonAbsoluteY, l_moonAbsoluteX);

    // Atan2 only covers 0–180 degrees; any value beyond that must be corrected
    if (l_polarAngleMoonArc < 0.0)
    {
        l_polarAngleMoonArc = l_polarAngleMoonArc + (2.0 * Math.PI);
    }

    l_polarAngleMoonDeg = l_polarAngleMoonArc * 180 / Math.PI;

    // Calculate the radius of the circle on which the Moon lies in the Cartesian coordinate system
    l_distanceMoon  = Math.sqrt((l_moonAbsoluteX * l_moonAbsoluteX) + (l_moonAbsoluteY * l_moonAbsoluteY));

    l_pointMoon.initPointFromPolar(Point3D.PolarAngleType.DEGREE, l_polarAngleMoonDeg, l_distanceMoon, l_moonGeoZ);
    l_pointMoon.Transform();

    if (p_isHeliocentric === true)
    {
      l_pointEarth.initPointFromPolar(Point3D.PolarAngleType.DEGREE, l_bodyListItem.ItemPolarAngleDeg, l_bodyListItem.ItemPlanetDistanceKM / m_cfgHelio.Scale, 0);
      l_pointEarth.Transform();
    }
    else
    {
      l_pointEarth = m_pointOriginGeo;
    }

    l_radiusGeoOrbit = Math.sqrt((l_moonGeoX * l_moonGeoX) + (l_moonGeoY * l_moonGeoY));
    l_radiusGeoOrbit /= m_cfgHelio.Scale;


    // Nothing is redrawn during an update
    if (p_isUpdate === false)
    {
      for (let ll_angle = 0; ll_angle < 360; ll_angle+=10)
      {
        l_point3D = new Point3D("MondOrbit");
        l_point3D.initPointFromPolar(Point3D.PolarAngleType.DEGREE, ll_angle, l_radiusGeoOrbit, 0);

        l_point3D.X += l_pointEarth.X;
        l_point3D.Y += l_pointEarth.Y;

        l_point3D.Transform();

        // console.log("Resulting coordinates, TX: " + ll_point.TX + ", TY: " + ll_point.TY);

        l_orbitPoints[l_index] = l_point3D.TXfixStr;
        l_index++;

        l_orbitPoints[l_index] = l_point3D.TYfixStr;
        l_index++;
      }

      l_svgStr = '<polygon id="MoonOrbit" points="';
      l_svgStr += l_orbitPoints.join();
      l_svgStr += '" fill="none" stroke="';
      l_svgStr += m_cfgHelio.ColorMoonOrbit;
      l_svgStr += '" stroke-width="';
      l_svgStr += m_cfgHelio.SysLineWidthOrbit;
      l_svgStr += '">';
      l_svgStr += '</polygon>';

      l_svgMoon.push(l_svgStr);
    }

    // Draw the Moon
    l_ecliptic = Astronomy.Ecliptic(l_astroVector);
    l_polarAngleMoonDeg = l_ecliptic.elon;
    l_point3D = new Point3D("Mond");
    l_point3D.initPointFromPolar(Point3D.PolarAngleType.DEGREE, l_polarAngleMoonDeg, l_radiusGeoOrbit, 0);

    l_point3D.X += l_pointEarth.X;
    l_point3D.Y += l_pointEarth.Y;

    l_point3D.Transform();


    // Connecting line between the Earth and the Moon
    if (m_cfgHelio.ShowPolarAngleLines)
    {
      // Nothing is redrawn during an update
      if (p_isUpdate === false)
      {
        l_svgStr = '<line Id="IdPolarEarthMoon"';
        l_svgStr += ' x1="';
        l_svgStr += l_pointEarth.TXfixStr;
        l_svgStr += '" y1="';
        l_svgStr += l_pointEarth.TYfixStr;
        l_svgStr += '" x2="';
        l_svgStr += l_point3D.TXfixStr;
        l_svgStr += '" y2="';
        l_svgStr += l_point3D.TYfixStr;
        l_svgStr += '" stroke="';
        l_svgStr += m_cfgHelio.ColorPolarAngleLine;
        l_svgStr += '" stroke-width="';
        l_svgStr += m_cfgHelio.SysLineWidthPolarAngle;
        l_svgStr += '">';
        l_svgStr += '</line>';

        l_svgMoon.push(l_svgStr);
      }
      else
      {
        // Update the polar line
        l_element = document.getElementById("IdPolarEarthMoon");

        if (isNullOrUndefined(l_element) === false)
        {
          l_element.setAttribute("x2", l_point3D.TXfixStr);
          l_element.setAttribute("y2", l_point3D.TYfixStr);

          myDebugPrint("   getDrawingMoon", "x2: " + l_point3D.TXfixStr + ", y2: " + l_point3D.TYfixStr);
        }
      }
    }

    // Represent the Moon as a symbol showing its current phase
    // Nothing is redrawn during an update
    if (p_isUpdate === false)
    {
      // l_svgId = m_moonPhaseHelio.DrawMoonSymbol(l_point3D.TX, l_point3D.TY, celestialBodyData["Moon"].Width, new Date(m_localTimeStamp.getFullYear(), m_localTimeStamp.getMonth(), m_localTimeStamp.getDate() + 8));
      // myDebugPrint("DrawMoonSymbol", "return: " + l_svgId);

      // The l_svgId is required for updates to identify the relevant element in the DOM (only applicable if DrawMoonSymbol has been called multiple times)
      l_drawMoonReturnObj = m_moonPhaseHelio.DrawMoonSymbol(l_point3D.TX, l_point3D.TY, celestialBodyData["Moon"].Width, m_localTimeStamp);

      if (isNullOrUndefined(l_drawMoonReturnObj.SvgString) === false)
      {
        l_svgMoon.push(l_drawMoonReturnObj.SvgString);
        m_moonSymbolId = l_drawMoonReturnObj.SvgId;
      }
      else
      {
        myDebugPrint("getDrawingMoon", "DrawMoonSymbol hat keinen Svg-String zurückgegben");
      }
    }
    else
    {
      m_moonPhaseHelio.UpdateMoonPosition(l_point3D.TX, l_point3D.TY, m_moonSymbolId);
    }
  }
  catch (exc)
  {
    myDebugPrint("getDrawingMoon", exc.message);
  }

  return l_svgMoon.join("\n");

} // end of getDrawingMoon




function getDrawingJupiter(p_pointJupiter, p_isHeliocentric)
{
  let l_svgStr = "";
  let l_planetScale = 0.0;
  let l_planetWidth = 0.0;

  try
  {
    l_svgStr = '<defs>';

    // Linear gradient for the first segment
    l_svgStr += '<linearGradient id="lgSegment1" x1="0" x2="0" y1="0" y2="1">';
    l_svgStr += ' <stop offset="8%" stop-color="#625F54"/>';  // Dark cap on the upper half
    l_svgStr += ' <stop offset="20%" stop-color="#847869"/>'; // dark cap, lower half
    l_svgStr += ' <stop offset="50%" stop-color="#B99876"/>'; // brown area transitioning to a bluish tone
    l_svgStr += ' <stop offset="90%" stop-color="#C7A07D"/>';
    l_svgStr += ' <stop offset="100%" stop-color="#c5d4dd"/>';
    l_svgStr += '</linearGradient>';

    // linear gradient for the sixth segment, brown area
    l_svgStr += '<linearGradient id="lgSegment5" x1="0" x2="0" y1="0" y2="1">';
    l_svgStr += '<stop offset="25%" stop-color="#C7A07D"/>';
    l_svgStr += '<stop offset="100%" stop-color="#AC794B"/>';
    l_svgStr += '</linearGradient>';

    // linear gradient for the sixth segment, beige (#eed6c4) area transitioning to a bluish tone
    l_svgStr += '<linearGradient id="lgSegment6" x1="0" x2="0" y1="0" y2="1">';
    l_svgStr += ' <stop offset="30%" stop-color="#d1c5b4"/>';  // #eed6c4, #DED1BF, #dbcfbd
    l_svgStr += ' <stop offset="45%" stop-color="#d1c5b4"/>';  // #eed6c4
    l_svgStr += ' <stop offset="100%" stop-color="#c5d4dd"/>';
    l_svgStr += '</linearGradient>';

    // linear gradient for the eighth segment, beige (#eed6c4) area transitioning to a bluish tone
    l_svgStr += '<linearGradient id="lgSegment8" x1="0" x2="0" y1="0" y2="1">';
    l_svgStr += ' <stop offset="30%" stop-color="#EDDFCC"/>';
    l_svgStr += ' <stop offset="50%" stop-color="#eed6c4"/>';
    l_svgStr += ' <stop offset="100%" stop-color="#c5d4dd"/>';
    l_svgStr += '</linearGradient>';

    // linear gradient for the ninth and final segment, brown area beginning with a bluish tone
    l_svgStr += '<linearGradient id="lgSegment9" x1="0" x2="0" y1="0" y2="1">';
    l_svgStr += '<stop offset="20%" stop-color="#c5d4dd"/>';
    l_svgStr += '<stop offset="50%" stop-color="#B99876"/>';  // dark cap, upper half
    l_svgStr += '<stop offset="97%" stop-color="#625F54"/>';  // dark cap, lower half
    l_svgStr += '<stop offset="100%" stop-color="#625F54"/>';
    l_svgStr += '</linearGradient>';


    // radial gradient for the planet's shadow
    l_svgStr += ' <radialGradient id="shadowJupiter"';
    l_svgStr += '   cx="0.35" cy="0.35" r="1.0" fx="0.35" fy="0.35">';    // fx and fy: the point where the gradient begins ("focal point")
    l_svgStr += '   <stop offset="0%" stop-color="#000000" stop-opacity="0" />';
    l_svgStr += '   <stop offset="45%" stop-color="#000000" stop-opacity="0" />';
    l_svgStr += '   <stop offset="100%" stop-color="#000000" stop-opacity="1" />';
    l_svgStr += ' </radialGradient>';

    l_svgStr += '</defs>';

    // My drawing of Jupiter in Inkscape has a diameter of 28. Curiously, the corresponding circle which
    // has a diameter of 14.0 is positioned at coordinates cx="14.766", cy="13.296". The reason for
    // this deviation from 14/14 is a mystery to me, as Inkscape reports the drawing as being square.

    l_planetWidth = (p_isHeliocentric === true) ? celestialBodyData["Jupiter"].Width : celestialBodyData["Jupiter"].WidthGeo;
    l_planetScale = l_planetWidth / 28;
    // console.log("l_planetScale: " + l_planetScale);

    // Jupiter
    l_svgStr += '<g transform="translate(';
    l_svgStr += (p_pointJupiter.TX - (l_planetWidth / 2.0)).toFixed(2);
    l_svgStr += ' ';
    l_svgStr += (p_pointJupiter.TY - (l_planetWidth / 2.0)).toFixed(2);
    l_svgStr += ') rotate(3) scale(';
    l_svgStr += l_planetScale.toFixed(3)
    l_svgStr += ')">';

    // Circle with an outline to make the planet look better
    l_svgStr += '<circle cx="14.766" cy="13.296" r="14"';
    l_svgStr += ' style="fill:none;stroke:dimgray;stroke-width:.2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1"></circle>';

    // 1st segment, upper polar cap
    l_svgStr += '<path id="path1" d="M14.737-.753a14.024 14.022 41.77 0 0-11.424 5.89l1.22-.097 1.79-.123 2.47-.206 1.502-.226 1.235-.082 1.502.123 2.634-.185 2.182.062 1.646.144 1.564.083 1.955.39 1.564.063 1.09.144.549-.011a14.024 14.022 41.77 0 0-11.48-5.969z"';
    l_svgStr += ' style="fill:url(#lgSegment1);fill-rule:evenodd;stroke:#000;stroke-width:0;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"/>';

    // 2nd segment, narrow bluish stripe
    l_svgStr += '<path id="path2" d="m15.666 4.341-2.634.185-1.502-.123-1.235.082-1.502.226-2.47.206-1.79.123-1.22.097a14.024 14.022 41.77 0 0-.823 1.302l.603-.06h1.44l1.647-.186 2.16-.226 2.017-.082 1.297.082.144.103.74-.206h1.832l2.449-.061 2.037.144.803-.206.432.144h.843l.803.062.473.165 1.955.123 1.75.041h.976a14.024 14.022 41.77 0 0-.675-1.06l-.549.01-1.09-.143-1.564-.062-1.955-.391-1.564-.083-1.646-.144Z"';
    l_svgStr += ' style="fill:#c5d4dd;fill-rule:evenodd;stroke:#000;stroke-width:0;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"/>';

    // 3rd segment, narrow brownish stripe
    l_svgStr += '<path id="path3" d="m19.659 5.741-.803.206-2.037-.144-2.45.061h-1.83l-.741.206-.144-.103-1.297-.083-2.017.083-2.16.226-1.647.185h-1.44l-.603.06c-.118.213-.22.611-.328.829l1.144-.165 1.796-.207 2.127-.29 2.288-.189 1.637.156 1.287-.146 1.6.069 1.39.038 2.258.009 1.046.102.81-.105 1.413-.005 2.274.318 2.439.053 1.418.017c-.077-.146-.116-.503-.198-.646h-.976l-1.75-.04-1.955-.124-.473-.165-.802-.062h-.844z"';
    l_svgStr += ' style="fill:#ab896c;fill-rule:evenodd;stroke:none;stroke-width:.0264583;stroke-linecap:butt;stroke-linejoin:miter;stroke-dasharray:none;stroke-opacity:1"/>';

    // 4th segment, narrow bluish stripe
    l_svgStr += '<path id="path4" d="m11.167 6.585-1.557-.16-2.275.187-2.222.243-1.651.213-1.301.173c-.168.341-.33.532-.47.886l1.052-.267.967-.083.926.042.453.164.33.124.37-.165.987-.123 1.42-.041.309-.165.309-.082 1.296.206 1.05-.042.761-.185 1.255-.123 1.4.082h1.234l1.235.062 1.235.02.988-.123 1.481.124h1.338l1.729.309 1.255.02 1.81.103.66.042.194-.02c-.18-.442-.37-.665-.594-1.087l-1.418-.017-2.543-.048-2.194-.295-1.297-.041-.9.15-1.246-.158-2.019.031-1.483-.047-1.653-.066z"';
    l_svgStr += ' style="fill:#c5d4dd;fill-rule:evenodd;stroke:none;stroke-width:0;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"/>';

    // 5th segment, wide brownish stripe
    l_svgStr += '<path id="path5" d="m13.176 7.387-1.255.123-.761.185-1.05.042-1.296-.206-.309.082-.309.165-1.42.04-.987.124-.37.165-.33-.124-.453-.164-.926-.042-.967.083-1.052.267a14.024 14.022 41.77 0 0-.755 2.658l1.066-.044 2.14-.062 1.709-.226 1.564.04 1.666.248 1.976.309 2.222-.124 1.79-.164 1.873-.144h1.873s1.255.041 1.543.041 1.75.062 1.853.062 1.955.062 1.955.062l2.057.041 1.811.124.526-.038a14.024 14.022 41.77 0 0-.825-2.904l-.195.02-.658-.042-1.811-.103-1.255-.02-1.73-.309H20.75l-1.481-.124-.988.124-1.235-.02-1.235-.063h-1.234z"';
    l_svgStr += ' style="fill:url(#lgSegment5);fill-rule:evenodd;stroke:#000;stroke-width:0;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"/>';

    // 6th segment, wide beige stripe, turning bluish toward the end
    l_svgStr += '<path id="path6" d="m5.85 10.453-1.708.226-2.14.062-1.066.044a14.024 14.022 41.77 0 0-.221 2.484 14.024 14.022 41.77 0 0 .08 1.497l.755.028h1.852l2.14.021 2.079.062 1.893-.062 2.263.186 2.182.103 1.44-.103 1.77.103.926-.123 1.152-.041 1.585.061 2.12-.144 2.696.062 1.646.062 1.354.062a14.024 14.022 41.77 0 0 .113-1.772 14.024 14.022 41.77 0 0-.2-2.36l-.527.037-1.81-.124-2.058-.041s-1.852-.062-1.955-.062-1.564-.062-1.853-.062-1.543-.04-1.543-.04l-1.873-.001-1.872.144-1.79.165-2.223.123-1.976-.309-1.666-.247z"';
    l_svgStr += ' style="fill:url(#lgSegment6);fill-rule:evenodd;stroke:none;stroke-width:.052;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1;stroke-dasharray:none"/>';

    // 7th segment, wide brownish stripe
    l_svgStr += '<path id="path7" d="M.795 14.766a14.024 14.022 41.77 0 0 .826 3.462l.238-.017.782.164.658.165.7.103.453.041.308-.268.37-.782.412-.308.453-.33.453-.226.679-.02.782.267.885.391.596.412.927.309 1.028.164 1.174.021 1.131-.062 1.317-.061 1.38.082 1.11.165.988-.062 1.44.33.248-.145 1.378-.185 1.256-.061 1.667.04 1.852-.04 1.214-.083.355-.004a14.024 14.022 41.77 0 0 .793-3.185l-1.354-.062-1.646-.061-2.696-.062-2.12.144-1.585-.062-1.152.04-.926.124-1.77-.103-1.44.103-2.182-.103-2.263-.185-1.893.061-2.079-.062-2.14-.02H1.55z"';
    l_svgStr += ' style="fill:#c7a07d;fill-rule:evenodd;stroke:#000;stroke-width:0;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"/>';

    // 8th segment, wide beige stripe, turning bluish toward the end
    l_svgStr += '<path id="path8" d="m7.127 16.75-.68.02-.452.227-.453.329-.411.308-.37.782-.31.268L4 18.643l-.7-.103-.658-.165-.782-.164-.238.017a14.024 14.022 41.77 0 0 1.19 2.417l.406-.047.905.082.638.206.72.288.865.144.926.124 1.173.082 1.255-.062 1.091.062h2.819l1.461-.04 1.811-.103 2.243.288 2.244-.165 1.625-.02 1.07.041 1.585-.041.468-.016a14.024 14.022 41.77 0 0 1.74-3.24l-.356.004-1.214.083-1.852.04-1.667-.04-1.256.061-1.378.185-.247.144-1.44-.33-.989.063-1.11-.165-1.38-.082-1.317.061-1.131.062-1.174-.02-1.028-.165-.927-.31-.596-.41-.885-.392Z"';
    l_svgStr += ' style="fill:url(#lgSegment8);fill-rule:evenodd;stroke:#000;stroke-width:0;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"/>';

    // 9th segment, lower polar cap
    l_svgStr += '<path id="path9" d="m3.217 20.598-.405.047a14.024 14.022 41.77 0 0 11.926 6.648 14.024 14.022 41.77 0 0 11.378-5.826l-.468.017-1.585.04-1.07-.04-1.625.02-2.244.165-2.243-.289-1.81.103-1.462.041H10.79l-1.09-.062-1.256.062-1.173-.082-.926-.124-.864-.144-.72-.288-.639-.206Z"';
    l_svgStr += ' style="fill:url(#lgSegment9);fill-rule:evenodd;stroke:#000;stroke-width:0;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"/>';

    // orange spot
    l_svgStr += '<path id="pathFleck" d="M8.353 17.638c-.058-.053-.167-.014-.043.007.116-.003-.065-.134-.115-.053-.105.008-.177-.077-.286-.058-.105-.036-.217-.03-.325-.067-.097-.04-.26-.106-.394-.107a1.5 1.5 0 0 1-.323-.022q-.315.002-.63 0c-.053.086-.149.098-.225.13-.068.006-.072.128-.148.146.035.007-.076.046-.086.078-.078.051-.21.085-.183.208-.004.112.01.228-.008.338-.063.116-.018.226-.078.33.002.027-.023.215-.027.115-.034.079-.007.173-.015.259-.027.108.102.157.106.248.124.06.21.125.343.19.125.08.262.057.397.113.098.025.144.086.255.07.105.01.204.079.343.061.163.026.325.058.488.067.167-.002.327.062.494.042h.61c.098-.031.21-.028.286-.064.12.006.14-.143.186-.16.05-.13.165-.254.127-.413v-.367c-.121-.09-.096-.26-.171-.385-.03-.087-.055-.157-.043-.263.027-.09-.07-.1-.064-.186-.05-.096-.157-.056-.244-.064-.077-.003-.198.024-.194-.08q-.016-.056-.033-.113z"';
    l_svgStr += ' style="fill:sandybrown;fill-rule:evenodd;stroke:none;stroke-width:.05px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1"/>';

    // shadow
    l_svgStr += '<circle cx="14.766" cy="13.296" r="14" transform="rotate(-30, 14.766, 13.296)"';
    l_svgStr += ' style="fill:url(#shadowJupiter);stroke:dimgray;stroke-width:.2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:none;stroke-opacity:1"></circle>';

    l_svgStr += ' </g>';
  }
  catch (exc)
  {
    myDebugPrint("getDrawingJupiter", exc.message);
  }

  return l_svgStr;

} // end of getDrawingJupiter



function getDrawingSaturn(p_pointSaturn, p_isHeliocentric)
{
  let l_point3D       = null;
  let l_orbitPoints1  = new Array();
  let l_orbitPoints2  = new Array();
  let l_orbitPoints3  = new Array();
  let l_svgStr        = "";
  let l_distance      = 0.0;
  let l_phiStart      = 0;
  let l_phiEnd        = 0;
  let l_ringColors    = ["#BEAC9A", "#6F6862", "#BEAC9A"];
  let l_ringPhiStart  = [ 130.0, 120.0, 116.5 ];
  let l_ringPhiEnd    = [ 424.5, 434.3, 438.3 ];
  let l_ringDistance  = [85, 110, 125];
  let l_nbrOf3dPoints = 40;
  let l_deltaPhi      = 0;
  let l_bodyWidth     = (p_isHeliocentric === true) ? celestialBodyData["Saturn"].Width : celestialBodyData["Saturn"].WidthGeo;
  let l_color         = "red";


  try
  {
    // Rendering the planet with a linear gradient
    l_svgStr = '<defs>';
    l_svgStr += '  <linearGradient id="gradientSaturn" x1="0%" y1="0%" x2="100%" y2="0%" gradientTransform="rotate(65 0.5 0.5)">';
    l_svgStr += '    <stop offset="0.05" stop-color="#6F6862" />';
    l_svgStr += '    <stop offset="0.10" stop-color="#938374" />';
    l_svgStr += '    <stop offset="0.25" stop-color="#BEAC9A" />';
    l_svgStr += '    <stop offset="0.40" stop-color="#B9A38C" />';
    l_svgStr += '    <stop offset="0.45" stop-color="#AB9274" />';
    l_svgStr += '    <stop offset="0.60" stop-color="#C2A78A" />';
    l_svgStr += '    <stop offset="0.75" stop-color="#DABC9F" />';
    l_svgStr += '    <stop offset="0.90" stop-color="#AF9C89" />';
    l_svgStr += '    <stop offset="1.00" stop-color="#887F77" />';
    l_svgStr += '  </linearGradient>';
    l_svgStr += '</defs>';



    // Set static variables for calculating the ellipses (will be resetted later)
    Point3D.PhiDegRotAxisX = 82.0;
    Point3D.PhiDegRotAxisY = 25.0;
    Point3D.PhiDegRotAxisZ = 0.0;


    // Draw the planet
    l_svgStr += '<g transform="translate(';
    l_svgStr += p_pointSaturn.TXfixStr;
    l_svgStr += ' ';
    l_svgStr += p_pointSaturn.TYfixStr;
    l_svgStr += ')"> ';
    l_svgStr += '<circle r="';
    l_svgStr += l_bodyWidth / 2.0;
    l_svgStr += '" fill="url(#gradientSaturn)"></circle>';


    // The ring system is adjusted to match the planet's diameter
    // Index 0 = inner ring, index 2 = outer ring, index 1 = dark ring

    // Points for the inner ring
    l_color    = l_ringColors[0];
    l_phiStart = l_ringPhiStart[0];
    l_phiEnd   = l_ringPhiEnd[0];
    l_distance = l_bodyWidth / 100 * l_ringDistance[0];
    l_deltaPhi = (l_phiEnd - l_phiStart) / l_nbrOf3dPoints;

    for (let ll_count = 0, ll_angle = l_phiStart; ll_count < l_nbrOf3dPoints; ll_count++)
    {
      l_point3D = new Point3D("Orbit");
      l_point3D.initPointFromPolar(Point3D.PolarAngleType.DEGREE, ll_angle, l_distance, 0);
      l_point3D.Transform();

      l_orbitPoints1.push(l_point3D.TXfixStr);
      l_orbitPoints1.push(l_point3D.TYfixStr);

      ll_angle += l_deltaPhi;

      if (ll_angle > l_phiEnd)
      {
        ll_angle = l_phiEnd;
      }
    }


    // Points for the outer ring
    l_color    = l_ringColors[2];
    l_phiStart = l_ringPhiStart[2];
    l_phiEnd   = l_ringPhiEnd[2];
    l_distance = l_bodyWidth / 100 * l_ringDistance[2];
    l_deltaPhi = (l_phiEnd - l_phiStart) / l_nbrOf3dPoints;

    for (let ll_count = 0, ll_angle = l_phiStart; ll_count < l_nbrOf3dPoints; ll_count++)
    {
      l_point3D = new Point3D("Orbit");
      l_point3D.initPointFromPolar(Point3D.PolarAngleType.DEGREE, ll_angle, l_distance, 0);
      l_point3D.Transform();

      l_orbitPoints2.push(l_point3D.TYfixStr);  // y-coordinate first, as the points are appended starting from the end
      l_orbitPoints2.push(l_point3D.TXfixStr);

      ll_angle += l_deltaPhi;

      if (ll_angle > l_phiEnd)
      {
        ll_angle = l_phiEnd;
      }
    }


    // Append the outer ring points to the inner ring points to form a shape (polygon)
    for (let ll_count = l_orbitPoints2.length - 1; ll_count >= 0; ll_count--)
    {
      l_orbitPoints1.push(l_orbitPoints2[ll_count]);
    }


    // Draw a polygon using the inner and outer rings
    l_svgStr += '<polygon points="';
    l_svgStr += l_orbitPoints1.join();
    l_svgStr += '" fill="';
    l_svgStr += l_color;
    l_svgStr += '" stroke="';
    l_svgStr += l_color;
    l_svgStr += '" stroke-width="';
    l_svgStr += 1;
    l_svgStr += '">';
    l_svgStr += '</polygon>';


    // Draw a dark ring within the ring area (looks better)
    l_color    = l_ringColors[1];
    l_phiStart = l_ringPhiStart[1];
    l_phiEnd   = l_ringPhiEnd[1];
    l_distance = l_bodyWidth / 100 * l_ringDistance[1];
    l_deltaPhi = (l_phiEnd - l_phiStart) / l_nbrOf3dPoints;

    // Points for the dark ring
    l_orbitPoints3 = new Array();

    for (let ll_count = 0, ll_angle = l_phiStart; ll_count < l_nbrOf3dPoints; ll_count++)
    {
      l_point3D = new Point3D("Orbit");
      l_point3D.initPointFromPolar(Point3D.PolarAngleType.DEGREE, ll_angle, l_distance, 0);
      l_point3D.Transform();

      l_orbitPoints3.push(l_point3D.TXfixStr);
      l_orbitPoints3.push(l_point3D.TYfixStr);

      ll_angle += l_deltaPhi;

      if (ll_angle > l_phiEnd)
      {
        ll_angle = l_phiEnd;
      }
    }

    l_svgStr += '<polyline points="';
    l_svgStr += l_orbitPoints3.join();
    l_svgStr += '" fill="none" stroke="';
    l_svgStr += l_color;
    l_svgStr += '" stroke-width="';
    l_svgStr += l_bodyWidth / 100 * 1.5;
    l_svgStr += '">';
    l_svgStr += '</polyline>';

    l_svgStr += '</g>';
  }
  catch (exc)
  {
    myDebugPrint("getDrawingSaturn", exc.message);
  }
  finally
  {
    // Reset static variables
    resetPoint3DStaticValues(false);
  }

  return l_svgStr;

} // end of getDrawingSaturn



// For drawing Mercury, Venus, and Mars
function getDrawingPlanet(p_body, p_pointPlanet, p_isHeliocentric)
{
  let l_svgStr       = "";
  let l_colorStart   = "gray";
  let l_colorStop    = "gray";
  let l_gradientName = "";
  let l_bodyWidth    = (p_isHeliocentric === true) ? celestialBodyData[p_body].Width : celestialBodyData[p_body].WidthGeo;


  try
  {
    if (p_body === 'Mercury')
    {
      l_colorStart   = "#969495";
      l_colorStop    = "#323132";
      l_gradientName = "gradient" + p_body;
    }
    else if (p_body === 'Venus')
    {
      l_colorStart   = "#F1C684";
      l_colorStop    = "#816844";
      l_gradientName = "gradient" + p_body;
    }
    else if (p_body === 'Mars')
    {
      l_colorStart   = "#FFA263";
      l_colorStop    = "#7D4F31";
      l_gradientName = "gradient" + p_body;
    }
    else if (p_body === 'Uranus')
    {
      l_colorStart   = "#cff5f6";
      l_colorStop    = "#707070";
      l_gradientName = "gradient" + p_body;
    }
    else if (p_body === 'Neptune')
    {
      l_colorStart   = "#4ca6ff";
      l_colorStop    = "#3756e1";
      l_gradientName = "gradient" + p_body;
    }
    else if (p_body === 'Pluto')
    {
      l_colorStart   = "#D3C6B5";
      l_colorStop    = "#645F5C";
      l_gradientName = "gradient" + p_body;
    }


    // Rendering with a radial gradient
    l_svgStr = '<defs>';
    l_svgStr += '<radialGradient id="';
    l_svgStr += l_gradientName;
    l_svgStr += '" cx="0.5" cy="0.5" r="1.0" fx="0.35" fy="0.35">';    // fx and fy: the point where the gradient begins ("focal point")
    l_svgStr += '<stop offset="0%" stop-color="';
    l_svgStr += l_colorStart;
    l_svgStr += '"></stop>';
    l_svgStr += '<stop offset="100%" stop-color="';
    l_svgStr += l_colorStop;
    l_svgStr += '"></stop>';
    l_svgStr += '</radialGradient>';
    l_svgStr += '</defs>';

    l_svgStr += '<circle id="';
    l_svgStr += celestialBodyData[p_body].IdBody;
    l_svgStr += '" cx="';
    l_svgStr += p_pointPlanet.TXfixStr;
    l_svgStr += '" cy="';
    l_svgStr += p_pointPlanet.TYfixStr;
    l_svgStr += '" r="';
    l_svgStr += l_bodyWidth / 2.0;
    l_svgStr += '" fill="url(#';
    l_svgStr += l_gradientName;
    l_svgStr += ') "></circle>';
  }
  catch (exc)
  {
    myDebugPrint("getDrawingPlanet", exc.message);
  }

  return l_svgStr;

} // end of getDrawingPlanet




function getDrawingPlanetLettering(p_body, p_pointPlanet)
{
  let l_svgStr = "";

  try
  {
    l_svgStr += '<text class="svgText" fill="';
    l_svgStr += m_cfgHelio.ColorPlanetLettering;
    // l_svgStr += (isBodyBelowHorizon(p_body)) ? '" font-style="italic" font-size="' : '" font-size="';
    l_svgStr += '" font-size="';
    l_svgStr += m_cfgHelio.SysPlanetFontSize;
    l_svgStr += '" x="';
    l_svgStr += (p_pointPlanet.TX - (celestialBodyData[p_body].Width / 2.0)).toFixed(2);
    l_svgStr += '" y="';
    l_svgStr += (p_pointPlanet.TY - (celestialBodyData[p_body].Width / 2.0) - celestialBodyData[p_body].LetteringOffsetY).toFixed(2);
    l_svgStr += '">';

    // draw a bullet in front of the planets name if the planet is below the horizon relative to the observer
    if (isBodyBelowHorizon(p_body)) { l_svgStr += '&#8226;'; }

    l_svgStr += celestialBodyData[p_body].Lettering;
    l_svgStr += '</text>';

    // myDebugPrint("DrawPlanetLettering", "width: " + getTextWidth(celestialBodyData[p_body].Lettering, "11px Arial") + ", text: " + celestialBodyData[p_body].Lettering);
    // myDebugPrint("DrawPlanetLettering", "p_body: " + p_body + ", isBodyBelowHorizon: " + isBodyBelowHorizon(p_body));
  }
  catch (exc)
  {
    myDebugPrint("getDrawingPlanetLettering", exc.message);
  }

  return l_svgStr;

} // end of getDrawingPlanetLettering




function getDrawingPolarLine(p_bodyListItem, p_pointOrigin)
{
  let l_pointPlanet = null;
  let l_distance = 0.0;
  let l_svgStr = "";
  let l_z = 0.0;

  try
  {
    l_distance = p_bodyListItem.ItemNonScaleDistance;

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

    l_pointPlanet = new Point3D("PlanetCenter");
    l_pointPlanet.initPointFromPolar(Point3D.PolarAngleType.DEGREE, p_bodyListItem.ItemPolarAngleDeg, l_distance, l_z / m_cfgHelio.Scale);
    l_pointPlanet.Transform();

    if (m_cfgHelio.ShowPolarAngleLines)
    {
      l_svgStr = '<line Id="';
      l_svgStr += celestialBodyData[p_bodyListItem.ItemBody].IdPolar;
      l_svgStr += '" x1="';
      l_svgStr += p_pointOrigin.TXfixStr;
      l_svgStr += '" y1="';
      l_svgStr += p_pointOrigin.TYfixStr;
      l_svgStr += '" x2="';
      l_svgStr += l_pointPlanet.TXfixStr;
      l_svgStr += '" y2="';
      l_svgStr += l_pointPlanet.TYfixStr;
      l_svgStr += '" stroke="';
      l_svgStr += m_cfgHelio.ColorPolarAngleLine;
      l_svgStr += '" stroke-width="';
      l_svgStr += m_cfgHelio.SysLineWidthPolarAngle;
      l_svgStr += '">';
      l_svgStr += '</line>';
    }
  }
  catch (exc)
  {
    myDebugPrint("getDrawingPolarLine", exc.message);
  }

  return l_svgStr;

} // end of getDrawingPolarLine



function getDrawingZodiac(p_isHeliocentric, p_bodyItemsList, p_maxDistance, p_zodiacBandwidth)
{
  let l_svgZodiac = new Array();
  let l_bodyListItem = null;
  let l_specialDayListItem = null;
  let l_pointInner = null;
  let l_pointOuter = null;
  let l_orbitPointsInner = new Array(144);
  let l_orbitPointsOuter = new Array(144);
  let l_pointZodiacSign = new Point3D("ZodiacSign-Center");
  let l_zodiacDistanceInner    = 0.0;
  let l_zodiacDistanceOuter    = 0.0;
  let l_zodiacDistanceMiddle = 0.0;
  let l_zodiacSymbolMargin = 10.0;
  let l_symbolScale = 1.0;
  let l_phiZodiacSignDeg = 0.0;
  let l_body = "";
  let l_phiDeg = 0.0;
  let l_phiTmpDeg = 0.0;
  let l_tickLength             = 0.0;
  let l_index = 0.0;
  let l_svgStr = "";
  let l_svgStrZodiac = "";   // Zodiac
  let l_svgStrSymbols = "";  // Zodiac symbols
  let l_svgStrTooltip = "";  // Filled (background color) circles to make triggering tooltips easier
  const ZODIAK_TICK_LENGTH_LONG = 10.0;
  const ZODIAK_TICK_LENGTH_MIDDLE = 7.0;
  const ZODIAK_TICK_LENGTH_SHORT  = 5.0;


  try
  {
    // Create zodiac sign symbols for the representation
    // Calculate the scale factor based on the maximum symbol height, the width of the zodiac, and the distance between the symbol and
    // the zodiac lines.

    l_zodiacSymbolMargin = 10.0;    // Default

    if ((m_cfgHelio.SysZodiacSymbolMargin > 0.0) && (m_cfgHelio.SysZodiacSymbolMargin < 30.0))
    {
        l_zodiacSymbolMargin = p_zodiacBandwidth * m_cfgHelio.SysZodiacSymbolMargin / 100.0;
    }

    m_zodiacSymbolMaxHeight = m_cfgHelio.SysZodiacSymbolHeigt // Fixed height as defined in the SVG data

    l_symbolScale = (p_zodiacBandwidth - (2.0 *  l_zodiacSymbolMargin)) / m_zodiacSymbolMaxHeight;

    // If the scale factor is too small, set it to a minimum value
    if (l_symbolScale < 0.3) { l_symbolScale = 0.3; }

    myDebugPrint("getDrawingZodiac", "Berechnete Symbolhöhe: " + (p_zodiacBandwidth - (2.0 *  l_zodiacSymbolMargin)) + ", Skalierungsfaktor: " + l_symbolScale);


    // Distances for calculating the circles
    l_zodiacDistanceInner = p_maxDistance;

    l_zodiacDistanceOuter  = l_zodiacDistanceInner + p_zodiacBandwidth;
    l_zodiacDistanceMiddle = l_zodiacDistanceInner + ((l_zodiacDistanceOuter - l_zodiacDistanceInner) / 2.0);

    l_svgStrZodiac = "";

    for (let ll_angle = 0; ll_angle < 360; ll_angle+=5)
    {
      l_pointInner = new Point3D("ZodiacInner");
      l_pointInner.initPointFromPolar(Point3D.PolarAngleType.DEGREE, ll_angle, l_zodiacDistanceInner, 0);
      l_pointInner.Transform();

      l_pointOuter = new Point3D("ZodiacOuter");
      l_pointOuter.initPointFromPolar(Point3D.PolarAngleType.DEGREE, ll_angle, l_zodiacDistanceOuter, 0);
      l_pointOuter.Transform();

      l_orbitPointsInner[l_index] = l_pointInner.TXfixStr;
      l_orbitPointsOuter[l_index] = l_pointOuter.TXfixStr;
      l_index++;

      l_orbitPointsInner[l_index] = l_pointInner.TYfixStr;
      l_orbitPointsOuter[l_index] = l_pointOuter.TYfixStr;
      l_index++;
    }

    // Inner ring
    l_svgStrZodiac = '<polygon id="ZodiacInner" points="';
    l_svgStrZodiac += l_orbitPointsInner.join();
    l_svgStrZodiac += '" fill="none" stroke="';
    l_svgStrZodiac += m_cfgHelio.ColorZodiac;
    l_svgStrZodiac += '" stroke-width="';
    l_svgStrZodiac += m_cfgHelio.SysLineWidthZodiac;
    l_svgStrZodiac += '">';
    l_svgStrZodiac += '</polygon>';

    // Outer ring
    l_svgStrZodiac += '<polygon id="ZodiacOuter" points="';
    l_svgStrZodiac += l_orbitPointsOuter.join();
    l_svgStrZodiac += '" fill="none" stroke="';
    l_svgStrZodiac += m_cfgHelio.ColorZodiac;
    l_svgStrZodiac += '" stroke-width="';
    l_svgStrZodiac += m_cfgHelio.SysLineWidthZodiac;
    l_svgStrZodiac += '">';
    l_svgStrZodiac += '</polygon>';


    l_specialDayListItem = m_specialDayList.find(({ ItemType }) => ItemType === SpecialDayListItem.SpecialDayType.EQUINOX_MARCH);

    if (isNullOrUndefined(l_specialDayListItem))
    {
      myDebugPrint("DrawZodiac:", " der Frühlingspunkt ist in m_specialDayList nicht enthalten");
      return;
    }

    // Zodiac symbols and line elements
    if (m_cfgHelio.IsZodiacTropical)
    {
        // The starting angle is the vernal point (spring equinox, Frühlingspunkt)
        l_phiDeg = (p_isHeliocentric === true) ? l_specialDayListItem.ItemPolarDegEarth :  l_specialDayListItem.ItemPolarDegSun;
    }
    else  // Sidereal
    {
        // Shift the vernal point by the date-dependent rotation angle
        l_phiDeg = ((p_isHeliocentric === true) ? l_specialDayListItem.ItemPolarDegEarth :  l_specialDayListItem.ItemPolarDegSun) + m_cfgHelio.Ayanamsha;
    }

    // Line elements depend on whether the system is tropical or sidereal
    l_phiTmpDeg = l_phiDeg;

    for (let ll_count = 0; ll_count < 12; ll_count+=1)
    {
      l_pointInner = new Point3D("Zodiak-Linie-Innen");
      l_pointInner.initPointFromPolar(Point3D.PolarAngleType.DEGREE, l_phiTmpDeg, l_zodiacDistanceInner, 0);
      l_pointInner.Transform();

      l_pointOuter = new Point3D("Zodiak-Linie-Außen");
      l_pointOuter.initPointFromPolar(Point3D.PolarAngleType.DEGREE, l_phiTmpDeg, l_zodiacDistanceOuter, 0);
      l_pointOuter.Transform();

      // Draw line segments
      l_svgStrZodiac += '<line x1="';
      l_svgStrZodiac += l_pointInner.TXfixStr;
      l_svgStrZodiac += '" y1="';
      l_svgStrZodiac += l_pointInner.TYfixStr;
      l_svgStrZodiac += '" x2="';
      l_svgStrZodiac += l_pointOuter.TXfixStr;
      l_svgStrZodiac += '" y2="';
      l_svgStrZodiac += l_pointOuter.TYfixStr;
      l_svgStrZodiac += '" stroke="';
      l_svgStrZodiac += m_cfgHelio.ColorZodiac;
      l_svgStrZodiac += '" stroke-width="';
      l_svgStrZodiac += m_cfgHelio.SysLineWidthZodiac;
      l_svgStrZodiac += '">';
      l_svgStrZodiac += '</line>';

      l_phiTmpDeg = Point3D.NormalizeAngleDeg(l_phiTmpDeg + 30.0);
    }


    // Draw zodiac symbols
    if (Object.keys(zodiacSymbolData).length === 0)
    {
      myDebugPrint("DrawZodiac", ", Keine Tierkreissymbole in zodiacSymbolInfo vorhanden");
    }
    else
    {
      // Polar angle relative to the image
      l_phiZodiacSignDeg = l_phiDeg + 15;

      // Normalize if the angle is > 360 or < 0 degrees
      l_phiZodiacSignDeg = Point3D.NormalizeAngleDeg(l_phiZodiacSignDeg);
      l_svgStrTooltip = "";
      l_svgStrSymbols = "";

      for (const [l_zodiakSymbolName, l_zodiacSymbolInfo] of Object.entries(zodiacSymbolData))
      {
        l_pointZodiacSign.initPointFromPolar(Point3D.PolarAngleType.DEGREE, l_phiZodiacSignDeg, l_zodiacDistanceMiddle, 0);
        l_pointZodiacSign.Transform();

        // The tooltip for the zodiac sign is assigned to a filled circle positioned behind the symbol.
        // Otherwise, the mouse would have to be positioned exactly at the center of the symbol to trigger the tooltip.

        l_svgStrTooltip += '<g><circle cx="';
        l_svgStrTooltip += l_pointZodiacSign.TXfixStr;
        l_svgStrTooltip += '" cy="';
        l_svgStrTooltip += l_pointZodiacSign.TYfixStr;
        l_svgStrTooltip += '" r="';
        l_svgStrTooltip += m_cfgHelio.SysZodiacSymbolHeigt / 2.0 * l_symbolScale;
        // l_svgStrTooltip += 5;
        l_svgStrTooltip += '" fill="';
        l_svgStrTooltip += cssVariableGet("--global-backgroundColor");
        // l_svgStrTooltip += 'red'
        l_svgStrTooltip += '" data-lettering="';
        l_svgStrTooltip += (m_cfgHelio.IsZodiacTropical) ? l_zodiacSymbolInfo.LetteringTropical : l_zodiacSymbolInfo.LetteringSiderial;
        l_svgStrTooltip += '" onclick="onZodiacSign_Click(this)"></circle >';
        // l_svgStrTooltip += '<title>';
        // l_svgStrTooltip += (m_cfgHelio.IsZodiacTropical) ? l_zodiacSymbolInfo.LetteringTropical : l_zodiacSymbolInfo.LetteringSiderial;
        // l_svgStrTooltip += '</title>';
        l_svgStrTooltip += '</g>';

        l_svgStrSymbols += '<g transform="';
        l_svgStrSymbols += 'translate(';
        l_svgStrSymbols += (l_pointZodiacSign.TX - (l_zodiacSymbolInfo.Width / 4.0 * l_symbolScale)).toFixed(2);
        l_svgStrSymbols += ' '
        l_svgStrSymbols += (l_pointZodiacSign.TY - (m_cfgHelio.SysZodiacSymbolHeigt / 2.0 * l_symbolScale)).toFixed(2);
        l_svgStrSymbols += ') ';
        l_svgStrSymbols += 'scale(';
        l_svgStrSymbols += l_symbolScale;
        l_svgStrSymbols += ')';

        l_svgStrSymbols += '"><path ';
        l_svgStrSymbols += l_zodiacSymbolInfo.SvgPath;
        l_svgStrSymbols += '></path>';
        l_svgStrSymbols += '</g> ';


        // Order in which the elements are drawn
        l_svgZodiac.push(l_svgStrTooltip);  // Draw tooltip circles first
        l_svgZodiac.push(l_svgStrZodiac);   // Draw zodiac
        l_svgZodiac.push(l_svgStrSymbols);  // Draw zodiac symbols

        // myDebugPrint("DrawZodiac", ", Name: " + l_zodiakSymbolName + ", Winkel: " + l_phiZodiacSignDeg);

        l_phiZodiacSignDeg += 30;
        l_phiZodiacSignDeg = Point3D.NormalizeAngleDeg(l_phiZodiacSignDeg);
      }
    }


    // Draw degree scale
    if ((m_cfgHelio.ShowZodiacScaleOfDegree) || (p_isHeliocentric == false))
    {
      for (let ll_angle = 0; ll_angle < 360; ll_angle++)
      {
        if (ll_angle % 10 === 0)
        {
          l_tickLength = ZODIAK_TICK_LENGTH_LONG;
        }
        else if (ll_angle % 5 === 0)
        {
            l_tickLength = ZODIAK_TICK_LENGTH_MIDDLE;
        }
        else
        {
            l_tickLength = ((m_cfgHelio.ShowOneDegreeTickMarksToo) || (p_isHeliocentric == false)) ? ZODIAK_TICK_LENGTH_SHORT : 0;
        }

        if (l_tickLength > 0) {
          l_pointInner = new Point3D("ZodiacInner");
          l_pointInner.initPointFromPolar(Point3D.PolarAngleType.DEGREE, ll_angle, l_zodiacDistanceInner + l_tickLength, 0);
          l_pointInner.Transform();

          l_pointOuter = new Point3D("ZodiacOuter");
          l_pointOuter.initPointFromPolar(Point3D.PolarAngleType.DEGREE, ll_angle, l_zodiacDistanceInner + m_cfgHelio.SysLineWidthZodiac, 0);
          l_pointOuter.Transform();

          // Draw line segments
          l_svgStr = '<line x1="';
          l_svgStr += l_pointInner.TXfixStr;
          l_svgStr += '" y1="';
          l_svgStr += l_pointInner.TYfixStr;
          l_svgStr += '" x2="';
          l_svgStr += l_pointOuter.TXfixStr;
          l_svgStr += '" y2="';
          l_svgStr += l_pointOuter.TYfixStr;
          l_svgStr += '" stroke="';
          l_svgStr += (ll_angle % 5 === 0) ? "#505050" : "#808080";
          l_svgStr += '" stroke-width="';
          l_svgStr += (ll_angle % 10 === 0) ? 1.3 : 1.0;
          l_svgStr += '">';
          l_svgStr += '</line>';

          l_svgZodiac.push(l_svgStr);
        }
      }
    }


    // Represent planetary positions within the zodiac as short lines
    for (const ll_bodyListItem of p_bodyItemsList.values())
    {
      l_body = ll_bodyListItem.ItemBody;

      if ((p_isHeliocentric === true) && (l_body === 'Sun'))
      {
        continue;
      }

      if ((p_isHeliocentric === false) && (l_body === 'Earth'))
      {
        continue;
      }

      l_bodyListItem = p_bodyItemsList.get(l_body);

      if (isNullOrUndefined(l_bodyListItem) === false)
      {
        l_pointInner = new Point3D("ZodiacInner");
        l_pointInner.initPointFromPolar(Point3D.PolarAngleType.DEGREE, l_bodyListItem.ItemPolarAngleDeg, l_zodiacDistanceInner * ((l_body === 'Moon') ? 0.95: 0.97), 0);
        l_pointInner.Transform();

        l_pointOuter = new Point3D("ZodiacOuter");
        l_pointOuter.initPointFromPolar(Point3D.PolarAngleType.DEGREE, l_bodyListItem.ItemPolarAngleDeg, l_zodiacDistanceInner, 0);
        l_pointOuter.Transform();

        // Draw line segments
        l_svgStr = '<line x1="';
        l_svgStr += l_pointInner.TXfixStr;
        l_svgStr += '" y1="';
        l_svgStr += l_pointInner.TYfixStr;
        l_svgStr += '" x2="';
        l_svgStr += l_pointOuter.TXfixStr;
        l_svgStr += '" y2="';
        l_svgStr += l_pointOuter.TYfixStr;
        l_svgStr += '" stroke="';
        l_svgStr += (l_body === 'Moon') ? "dimgray" : m_cfgHelio.ColorZodiacPlanetPosLine;
        l_svgStr += '" stroke-width="';
        l_svgStr += m_cfgHelio.SysLineWidthPlanetPosLine;
        l_svgStr += '">';
        l_svgStr += '</line>';

        l_svgZodiac.push(l_svgStr);
      }

      // Stop if the currently rendered planet matches the one selected from the list
      if ((p_isHeliocentric === true) && (l_body === m_cfgHelio.LastPlanetShown))
      {
          break;
      }

    } // end of for loop
  }
  catch (exc)
  {
    myDebugPrint("getDrawingZodiac", exc.message);
  }

  return l_svgZodiac.join("\n");

} // end of getDrawingZodiac




function getDrawingEclipticPlanetOrbit(p_bodyListItem, p_distance, p_showOrbitMode)
{
  let l_orbitPoints        = new Array();
  let l_point3D            = null;
  let l_phiArc             = 0.0;             // Calculated angle for determining points along the arc
  let l_oneDegreeArcLength = Math.PI / 180;   // Arc length for one degree
  let l_svgStr             = "";
  let l_index              = 0;
  let l_z = 0.0;


  try
  {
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

    if ((p_showOrbitMode === OrbitModes.OM_ARC) || (p_showOrbitMode === OrbitModes.OM_CIRCLE_EARTH_ONLY))
    {
      // The planetary orbit is represented as a short circular arc

      // Calculation of the points along a circular arc based on the planet's position +/- l_nbrOfDegreesSpan degrees
      l_phiArc = p_bodyListItem.ItemPolarAngleArc + (p_bodyListItem.ItemOrbitSegmentAngleDeg * l_oneDegreeArcLength); // Starting point of the arc

      // myDebugPrint("Orbit", l_phiArc);

      for (let ll_count = 0; ll_count <= (2 * p_bodyListItem.ItemOrbitSegmentAngleDeg / 3); ll_count++)
      {
        l_point3D = new Point3D("Orbit-" + p_bodyListItem.ItemBodyName);

        // l_x and l_y represent the coordinates for the line, situated on the circle within a Cartesian coordinate system
        l_z = 0.0;

        l_point3D.initPointFromXYZ(Math.cos(l_phiArc) * p_distance, Math.sin(l_phiArc) * p_distance, l_z / m_cfgHelio.Scale);
        l_point3D.Transform();

        l_orbitPoints.push(l_point3D.TXfixStr);
        l_orbitPoints.push(l_point3D.TYfixStr);

        l_phiArc -= 3.0 * l_oneDegreeArcLength;
        l_phiArc =Point3D.NormalizeAngleArc(l_phiArc);
      }

      l_svgStr = '<polyline id="';
      l_svgStr += p_bodyListItem.ItemBody;
      l_svgStr += 'OrbitArc" points = "';
      l_svgStr += l_orbitPoints.join();
      l_svgStr += '" fill="none" stroke="';
      l_svgStr += m_cfgHelio.ColorPlanetOrbit;
      l_svgStr += '" stroke-width="';
      l_svgStr += m_cfgHelio.SysLineWidthOrbit;
      l_svgStr += '">';
      l_svgStr += '</polyline>';
    }

    else if (p_showOrbitMode === OrbitModes.OM_CIRCLE)
    {
      l_orbitPoints = new Array(72);

      for (let ll_angle = 0; ll_angle < 360; ll_angle+=6)
      {
        l_point3D = new Point3D("Orbit");
        l_point3D.initPointFromPolar(Point3D.PolarAngleType.DEGREE, ll_angle, p_distance, l_z / m_cfgHelio.Scale);
        l_point3D.Transform();

        // console.log("Resulting coordinates, TX: " + ll_point.TX + ", TY: " + ll_point.TY);

        l_orbitPoints[l_index] = l_point3D.TXfixStr;
        l_index++;

        l_orbitPoints[l_index] = l_point3D.TYfixStr;
        l_index++;
      }

      l_svgStr = '<polygon id="';
      l_svgStr += p_bodyListItem.ItemBody;
      l_svgStr += 'Orbit" points = "';
      l_svgStr += l_orbitPoints.join();
      l_svgStr += '" fill="none" stroke="';
      l_svgStr += m_cfgHelio.ColorPlanetOrbit;
      l_svgStr += '" stroke-width="';
      l_svgStr += m_cfgHelio.SysLineWidthOrbit;
      l_svgStr += '">';
      l_svgStr += '</polygon>';
    }

    else if (p_showOrbitMode === OrbitModes.OM_NONE)
    {
      // The planetary orbit is not rendered
    }
  }
  catch (exc)
  {
    myDebugPrint("getDrawingEclipticPlanetOrbit", exc.message);
  }

  return l_svgStr;

} // end of getDrawingEclipticPlanetOrbit


function getDrawingSpecialDays(p_isHeliocentric)
{
  let l_bodyListItem      = null;
  let l_pointSpecialDay = null;
  let l_specialDayListItem = null;
  let l_point3D = null;
  let l_pointLineEndInner = null;
  let l_pointLineEndOuter = null;
  let l_svgStr = "";
  let l_offsetX = 0.0;
  let l_offsetY = 0.0;
  let l_distance = 0.0;
  let l_phiDeg = 0.0;
  let l_color = "red";
  let l_isFirstDayOfMonth = false;

  try
  {
    if (isNullOrUndefined(m_specialDayList) || m_specialDayList.length === 0)
    {
      m_dialogMsg.style.backgroundColor = m_cfgGeneric.ColorBackgroundMsgError;
      m_dialogMsgLettering1.innerHTML = "m_specialDayList ist leer";
      m_dialogMsgLettering2.innerHTML = "";
      m_dialogMsg.showModal();

      return;
    }

    l_bodyListItem = m_helioBodyDict.get('Earth');
    l_distance = (p_isHeliocentric === true) ? l_bodyListItem.ItemNonScaleDistance : m_geoBodyDict.get('Sun').ItemNonScaleDistance;

    for (let ll_item = 0; ll_item < m_specialDayList.length; ll_item++)
    {
      l_specialDayListItem = m_specialDayList[ll_item];
      l_phiDeg = (p_isHeliocentric === true) ? l_specialDayListItem.ItemPolarDegEarth : l_specialDayListItem.ItemPolarDegSun;

      l_pointSpecialDay = new Point3D("SpecialDay");
      l_pointSpecialDay.initPointFromPolar(Point3D.PolarAngleType.DEGREE, l_phiDeg, l_distance, 0);
      l_pointSpecialDay.Transform();

      // For the line segments connecting the points FP, SSW, TNG, WSW, perigee, and apogee
      l_pointLineEndOuter = new Point3D("LineEndOuter");
      l_pointLineEndOuter.initPointFromPolar(Point3D.PolarAngleType.DEGREE, l_phiDeg, l_distance + 10, 0);
      l_pointLineEndOuter.Transform();

      l_pointLineEndInner = new Point3D("LineEndInner");
      l_pointLineEndInner.initPointFromPolar(Point3D.PolarAngleType.DEGREE, l_phiDeg, l_distance - 10, 0);
      l_pointLineEndInner.Transform();


      if (l_specialDayListItem.ItemIsSeasonDay)
      {
        if (l_specialDayListItem.ItemType === SpecialDayListItem.SpecialDayType.EQUINOX_MARCH)
        {
          l_offsetX = 15.0;
          l_offsetY = 4.0;
        }
        else if (l_specialDayListItem.ItemType === SpecialDayListItem.SpecialDayType.EQUINOX_SEPTEMBER)
        {
          l_offsetX = -4.0;
          l_offsetY = 4.0;
        }
        else if (l_specialDayListItem.ItemType === SpecialDayListItem.SpecialDayType.SOLSTICE_DECEMBER)
        {
          l_offsetX = -6.0;
          l_offsetY = 5.0;
        }
        else if (l_specialDayListItem.ItemType === SpecialDayListItem.SpecialDayType.SOLSTICE_JUNE)
        {
          l_offsetX = -2.0;
          l_offsetY = -12.0;
        }

        l_svgStr += '<text class="svgText" fill="';
        l_svgStr += m_cfgHelio.ColorSpecialDayLettering;
        l_svgStr += '" font-size="';
        l_svgStr += m_cfgHelio.SysSpecialDaysFontSize;
        l_svgStr += '" x="';
        l_svgStr += (l_pointSpecialDay.TX - l_offsetX).toFixed(2);
        l_svgStr += '" y="';
        l_svgStr += (l_pointSpecialDay.TY - l_offsetY).toFixed(2);

        // Additional information in the hint label
        l_svgStr += '" data-lettering="';
        l_svgStr += l_specialDayListItem.ItemTooltip;
        l_svgStr += '" onclick="onSpecialDay_Click(this)"';

        // l_svgStr += ' cursor="ponter"';
        l_svgStr += '>';
        l_svgStr += l_specialDayListItem.ItemLettering;
        l_svgStr += '</text>\n';


        // Draw the line segments
        l_svgStr += '<line x1="';
        l_svgStr += l_pointSpecialDay.TXfixStr;
        l_svgStr += '" y1="';
        l_svgStr += l_pointSpecialDay.TYfixStr;
        l_svgStr += '" x2="';
        l_svgStr += l_pointLineEndOuter.TXfixStr;
        l_svgStr += '" y2="';
        l_svgStr += l_pointLineEndOuter.TYfixStr;
        l_svgStr += '" stroke="';
        l_svgStr += (l_specialDayListItem.ItemType === SpecialDayListItem.SpecialDayType.EQUINOX_MARCH) ? m_cfgHelio.ColorSpecialDayFPLine : m_cfgHelio.ColorSpecialDayLine;
        l_svgStr += '" stroke-width="';
        l_svgStr += 1.2;
        l_svgStr += '">';
        l_svgStr += '</line>\n';
      }
      else
      {
        // Days marking the beginning of each month
        l_isFirstDayOfMonth = false;

        if (l_specialDayListItem.ItemType === SpecialDayListItem.SpecialDayType.EARTH_POS_FIRST_DAY_OF_YEAR)
        {
          l_color = m_cfgHelio.ColorFirstDayOfYear;
          l_isFirstDayOfMonth = true;
        }
        else if (l_specialDayListItem.ItemType === SpecialDayListItem.SpecialDayType.EARTH_POS_FIRST_DAY_OF_MONTH)
        {
          l_color = m_cfgHelio.ColorFirstDayOfMonth;
          l_isFirstDayOfMonth = true;
        }

        if (l_isFirstDayOfMonth === true)
        {
          l_svgStr += '<circle r="';
          l_svgStr += m_cfgHelio.SysSpecialDaysCircleDiameter / 2.0;
          l_svgStr += '" cx="';
          l_svgStr += l_pointSpecialDay.TXfixStr;
          l_svgStr += '" cy="';
          l_svgStr += l_pointSpecialDay.TYfixStr;
          l_svgStr += '" fill="';
          l_svgStr += l_color;
          l_svgStr += '">';
          l_svgStr += '</circle>\n';
        }


        if (p_isHeliocentric === true)
        {
          if (l_specialDayListItem.ItemType === SpecialDayListItem.SpecialDayType.EARTH_POS_PERIHEL)
          {
            l_color = m_cfgHelio.ColorPerihelAndAphel;
            l_offsetX = 5.0;
            l_offsetY = 9.0;
          }
          else if (l_specialDayListItem.ItemType === SpecialDayListItem.SpecialDayType.EARTH_POS_APHEL)
          {
            l_color = m_cfgHelio.ColorPerihelAndAphel;
            l_offsetX = 5.0;
            l_offsetY = 10.0;
          }

          l_svgStr += '<circle r="';
          l_svgStr += m_cfgHelio.SysSpecialDaysCircleDiameter / 2.0;
          l_svgStr += '" cx="';
          l_svgStr += l_pointSpecialDay.TXfixStr;
          l_svgStr += '" cy="';
          l_svgStr += l_pointSpecialDay.TYfixStr;
          l_svgStr += '" fill="';
          l_svgStr += l_color;
          l_svgStr += '">';
          l_svgStr += '</circle>\n';

          // Draw lines: if a line points outward, it represents the point farthest from the Earth; if it points inward, it represents the point closest to the Earth
          if ((l_specialDayListItem.ItemType === SpecialDayListItem.SpecialDayType.EARTH_POS_PERIHEL) || (l_specialDayListItem.ItemType === SpecialDayListItem.SpecialDayType.EARTH_POS_APHEL))
          {
            // Perigäum, Erdnächster Punkt zur Sonne, Apogäum, erdfernster Punkt zur Sonne
            // Perigee: the point in the earths orbit closest to the Sun; apogee: the point in the earths orbit farthest from the Sun

            l_svgStr += '<line x1="';
            l_svgStr += l_pointSpecialDay.TXfixStr;
            l_svgStr += '" y1="';
            l_svgStr += l_pointSpecialDay.TYfixStr;
            l_svgStr += '" x2="';
            l_svgStr += ((l_specialDayListItem.ItemType === SpecialDayListItem.SpecialDayType.EARTH_POS_PERIHEL) ? l_pointLineEndInner.TX : l_pointLineEndOuter.TX).toFixed(2);
            l_svgStr += '" y2="';
            l_svgStr += ((l_specialDayListItem.ItemType === SpecialDayListItem.SpecialDayType.EARTH_POS_PERIHEL) ? l_pointLineEndInner.TY : l_pointLineEndOuter.TY).toFixed(2);
            l_svgStr += '" stroke="';
            l_svgStr += m_cfgHelio.ColorPerihelAndAphel;
            l_svgStr += '" stroke-width="';
            l_svgStr += 1.2;
            l_svgStr += '">';
            l_svgStr += '</line>\n';


            l_svgStr += '<text class="svgText" fill="';
            l_svgStr += m_cfgHelio.ColorPerihelAndAphel;
            l_svgStr += '" font-size="';
            l_svgStr += m_cfgHelio.SysSpecialDaysFontSize;
            l_svgStr += '" x="';
            l_svgStr += ((l_specialDayListItem.ItemType === SpecialDayListItem.SpecialDayType.EARTH_POS_PERIHEL) ? l_pointLineEndInner.TX - l_offsetX: l_pointLineEndOuter.TX - l_offsetX).toFixed(2);
            l_svgStr += '" y="';
            l_svgStr += ((l_specialDayListItem.ItemType === SpecialDayListItem.SpecialDayType.EARTH_POS_PERIHEL) ? l_pointLineEndInner.TY - l_offsetY: l_pointLineEndOuter.TY - l_offsetY).toFixed(2);
            // Info text in the hint label
            l_svgStr += '" data-lettering="';
            l_svgStr += l_specialDayListItem.ItemTooltip;
            l_svgStr += '" onclick="onSpecialDay_Click(this)"';

            l_svgStr += '>';
            l_svgStr += (l_specialDayListItem.ItemType === SpecialDayListItem.SpecialDayType.EARTH_POS_PERIHEL) ? "P" : "A";
            l_svgStr += '</text>';
          }
        }
      }

    } // end of for loop
  }
  catch (exc)
  {
    myDebugPrint("getDrawingSpecialDays", exc.message);
  }

  return l_svgStr;

} // end of getDrawingSpecialDays



function getDrawingObserverViewDirectionLine(p_isUpdate, p_isHeliocentric)
{
  let l_pointEarth    = new Point3D("Erdmittelpunkt");
  let l_lineStart     = new Point3D("LineStart");
  let l_lineEnd       = new Point3D("LineEnd");
  let l_diffInSeconds = 0.0
  let l_minutesToNoon = 0.0;
  let l_phiDeg        = 0.0;
  let l_distance      = 0.0;
  let l_svgStr        = "";
  let l_element       = undefined;

  try
  {
    if ((p_isHeliocentric === true) && (isNullOrUndefined(m_bodyEarthAtNoon)))
    {
      myDebugPrint("getDrawingObserverViewDirectionLine: m_bodyEarthAtNoon ist null oder undefined");
      return;
    }

    if ((p_isHeliocentric === false) && (isNullOrUndefined(m_bodySunAtNoon)))
    {
      myDebugPrint("getDrawingObserverViewDirectionLine: m_bodySunAtNoon ist null oder undefined");
      return;
    }


    // Calculate the observer's viewing angle toward the Sun at midday
    myDebugPrint("m_localTimeStamp:", m_localTimeStamp);
    myDebugPrint("TimeAtNoon:", m_bodyEarthAtNoon.ItemAstroTime);

    l_diffInSeconds = (m_localTimeStamp.getTime() - m_bodyEarthAtNoon.ItemAstroTime.getTime()) / 1000;
    l_minutesToNoon = l_diffInSeconds / 60;

    // console.log(l_diffInSeconds);
    // console.log(l_minutesToNoon);

    // There are 1440 minutes in a day, meaning the Earth rotates 0.25 degrees per minute.
    // Calculate the angle m_deltaPhiDeg (in degrees) relative to the angle at midday.
    // Negative angles represent the time before midday; positive angles represent the time after midday.
    m_deltaPhiDegAtNoon = (360.0 / (60 * 24) * l_minutesToNoon);

    myDebugPrint("getDrawingObserverViewDirectionLine", ", l_minutesToNoon: " + l_minutesToNoon.toFixed(m_dp) + ", m_deltaPhiDeg: " + m_deltaPhiDegAtNoon.toFixed(m_dp));


    // Add 180 degrees so that the line points toward the Sun, rather than from the Sun toward the Earth
    l_phiDeg = m_bodyEarthAtNoon.ItemPolarAngleDeg + 180.0;

    // Normalize the angle if it is greater than 360 degrees or less than 0 degrees
    l_phiDeg = Point3D.NormalizeAngleDeg(l_phiDeg);

    // Add the angle resulting from the Earth's rotation
    l_phiDeg += m_deltaPhiDegAtNoon;

    // Normalize the angle if it is greater than 360 degrees or less than 0 degrees
    l_phiDeg = Point3D.NormalizeAngleDeg(l_phiDeg);

    // Calculate the endpoints of the line: the center of the Earth and the end of the viewing direction line
    l_distance = m_bodyEarthAtNoon.ItemPlanetDistanceKM / m_cfgHelio.Scale;
    // myDebugPrint("getDrawingObserverViewDirectionLine", ", ItemPlanetDistanceKM: " +  m_bodyEarthAtNoon.ItemPlanetDistanceKM.toFixed(m_dp) + ", l_distance: " + l_distance.toFixed(m_dp));


    if (p_isHeliocentric === true)
    {
      l_pointEarth.initPointFromPolar(Point3D.PolarAngleType.DEGREE, m_bodyEarthAtNoon.ItemPolarAngleDeg, l_distance, 0);
      l_pointEarth.Transform();
    }
    else
    {
      l_pointEarth = m_pointOriginGeo;
    }

    // Starting point of the viewing direction line relative to the Earth
    // First, determine the (relative) X/Y coordinates of the line segment itself
    l_lineStart.initPointFromPolar(Point3D.PolarAngleType.DEGREE, l_phiDeg, 0.0, l_pointEarth.Z);

    // Then, determine the absolute coordinates relative to the Earth's coordinate system
    l_lineStart.X += l_pointEarth.X;
    l_lineStart.Y += l_pointEarth.Y;
    // console.log("getDrawingObserverViewDirectionLine, lineStart.X: " +  l_lineStart.X.toFixed(m_dp) + ", lineStart.Y: " + l_lineStart.Y.toFixed(m_dp));

    // Then, convert the point into the oblique coordinate system
    l_lineStart.Transform();


    // Endpoint of the viewing direction line relative to the Earth
    // First, determine the (relative) X/Y coordinates of the line segment itself
    l_lineEnd.initPointFromPolar(Point3D.PolarAngleType.DEGREE, l_phiDeg, m_cfgHelio.ViewDirectionLineLength, l_pointEarth.Z);

    // Then, determine the absolute coordinates relative to the Earth's coordinate system
    l_lineEnd.X += l_pointEarth.X;
    l_lineEnd.Y += l_pointEarth.Y;

    // Then, convert the point into the oblique coordinate system
    l_lineEnd.Transform();

    // Draw the line

    // Nothing is redrawn during an update
    if (p_isUpdate === false)
    {
      l_svgStr = '<line Id="IdViewDirection" x1="';
      l_svgStr += l_lineStart.TXfixStr;
      l_svgStr += '" y1="';
      l_svgStr += l_lineStart.TYfixStr;
      l_svgStr += '" x2="';
      l_svgStr += l_lineEnd.TXfixStr;
      l_svgStr += '" y2="';
      l_svgStr += l_lineEnd.TYfixStr;
      l_svgStr += '" stroke="';
      l_svgStr += m_cfgHelio.ColorViewDirectionLine;
      l_svgStr += '" stroke-width="';
      l_svgStr += 1.0;
      l_svgStr += '">';
      l_svgStr += '</line>';
    }
    else
    {
      l_element = document.getElementById("IdViewDirection");

      if (isNullOrUndefined(l_element) === false)
      {
        l_element.setAttribute("x2", l_lineEnd.TXfixStr);
        l_element.setAttribute("y2", l_lineEnd.TYfixStr);
      }
    }

    // console.log("ViewDirection, minToNoon: " + l_minutesToNoon.toFixed(m_dp) + ", deltaPhi: " + m_deltaPhiDegAtNoon.toFixed(m_dp));
    // console.log(l_svgStr);
  }
  catch (exc)
  {
    myDebugPrint("getDrawingObserverViewDirectionLine", exc.message);
  }

  return l_svgStr;

} // end of getDrawingObserverViewDirectionLine



// Drawing showing planet sizes and distances to scale
function drawPlanetsAndDistancesToScale()
{
  let l_svgStr = "";
  let l_maxDistance = 0;
  let l_lineLength = 0;
  let l_factor = 1;
  let l_body = "";
  let l_xMin = 0;       // Drawing boundaries
  let l_xMax = 600;     // "
  let l_yMin = 0;       // "
  let l_yMax = 290;     // "
  let l_marginLeft = 20;
  let l_marginLeftPlanets = 40;
  let l_marginRight = 20;
  let l_yPlanetSizeLine = 90;         // y-coordinate for the planets (to scale)
  let l_yPlanetLetteringLine = 190;   // y-coordinate for planet labels
  let l_yPlanetDistanceLine = 230;    // y-coordinate for the line representing planetary distances
  let l_planetRadius = 0;
  let l_scalePlanet = 1000;
  let l_xPlanet = 0;
  let l_xPlanetLettering = 0;
  let l_yPlanetLetteringStart = 0;
  let l_yPlanetLetteringEnd = 0;
  let l_colorStart = "white";
  let l_colorStop = "dimgray";


  try
  {
    l_svgStr = '<svg width="100%" height="100%" viewBox="';
    l_svgStr += l_xMin;
    l_svgStr += ', ';
    l_svgStr += l_yMin;
    l_svgStr += ', ';
    l_svgStr += l_xMax; // Width
    l_svgStr += ', ';
    l_svgStr += l_yMax; // Height
    l_svgStr += '"';
    l_svgStr += ' preserveAspectRatio = "xMidYMid meet" xmlns="http://www.w3.org/2000/svg"> ';

    // Add the SVG string for the drawing parameters to the array
    m_svgToScale.push(l_svgStr);

    myDebugPrint("DrawPlanetsAndDistancesToScale", l_svgStr);

    // Draw a box encompassing the minimum and maximum drawing coordinates
    // DrawDrawingBoundaries(l_xMin, l_xMax, l_yMin, l_yMax);

    // Background
    l_svgStr = '<rect x="';
    l_svgStr += l_xMin;
    l_svgStr += '" y="';
    l_svgStr += l_yMin;
    l_svgStr += '" width="';
    l_svgStr += l_xMax - l_xMin;
    l_svgStr += '" height="';
    l_svgStr += l_yMax - l_yMin;
    l_svgStr += '" stroke="';
    l_svgStr += "black";
    l_svgStr += '" stroke-width="';
    l_svgStr += 1.0;
    l_svgStr += '" fill="';
    l_svgStr += m_cfgToScale.ColorDrawingBackground;
    l_svgStr += '"></rect>';

    m_svgToScale.push(l_svgStr);


    // Rendered using a radial gradient
    // l_colorStart   = "#4ca6ff";
    // l_colorStop    = "#3756e1";

    l_svgStr = '<defs>';
    l_svgStr += '<radialGradient id="';
    l_svgStr += "PlanetGradient";
    l_svgStr += '" cx="0.5" cy="0.5" r="1.0" fx="0.35" fy="0.35">';    // fx and fy: the point where the gradient begins ("focal point")
    l_svgStr += '<stop offset="0%" stop-color="';
    l_svgStr += l_colorStart;
    l_svgStr += '"></stop>';
    l_svgStr += '<stop offset="100%" stop-color="';
    l_svgStr += l_colorStop;
    l_svgStr += '"></stop>';
    l_svgStr += '</radialGradient>';
    l_svgStr += '</defs>';

    m_svgToScale.push(l_svgStr);

    // Heading
    l_svgStr = '<text fill="black" font-size="12px"';
    l_svgStr += ' x="';
    l_svgStr += l_marginLeft - 5;
    l_svgStr += '" y="';
    l_svgStr += l_yMin + 14;
    l_svgStr += '">Planetengrößen in maßstabsgerechter Darstellung</text>';

    m_svgToScale.push(l_svgStr);

    // Draw the planets

    // The Sun's diameter is represented only as a circular arc
    l_svgStr = '<path d="M ';
    l_svgStr += l_marginLeftPlanets - 20;
    l_svgStr += ' ';
    l_svgStr += l_yPlanetSizeLine - 60;
    l_svgStr += ' A ';
    l_svgStr += (celestialBodyData["Sun"].Diameter / 2.0 / l_scalePlanet).toFixed(0);
    l_svgStr += ' ';
    l_svgStr += (celestialBodyData["Sun"].Diameter / 2.0 / l_scalePlanet).toFixed(0);
    l_svgStr += ' 0 0 1 ';
    l_svgStr += l_marginLeftPlanets - 20;
    l_svgStr += ' ';
    l_svgStr += l_yPlanetSizeLine + 60;
    l_svgStr += '" fill="yellow" stroke="#303030" stroke-width="1"></path>';

    // myDebugPrint("", l_svgStr);
    // l_svgStr = '<path d="M 30 20 A 690 690 0 0 1 30 140" fill="yellow" stroke="#303030" stroke-width="1"></path>';
    m_svgToScale.push(l_svgStr);

    // Labeling
    l_svgStr = '<text fill="blue" font-size="12px"';
    l_svgStr += ' x="';
    l_svgStr += l_marginLeftPlanets - 20;
    l_svgStr += '" y="';
    l_svgStr += l_yMin + l_yPlanetLetteringLine;
    l_svgStr += '">Sonne</text>';

    m_svgToScale.push(l_svgStr);

    // Reference line
    l_svgStr = '<line x1="';
    l_svgStr += l_marginLeftPlanets - 18;
    l_svgStr += '" y1="';
    l_svgStr += l_yMin + l_yPlanetLetteringLine - 12;
    l_svgStr += '" x2="';
    l_svgStr += l_marginLeftPlanets - 18;
    l_svgStr += '" y2="';
    l_svgStr += l_yMin + l_yPlanetLetteringLine - 35;
    l_svgStr += '" stroke="green" stroke-width="1"></line>';

    m_svgToScale.push(l_svgStr);


    for (let ll_body of BodyList)
    {
      if ((ll_body === "Sun") || (ll_body === "Pluto"))
      {
        continue;
      }

      if (ll_body === "Mercury") {
        l_xPlanet = l_marginLeftPlanets;
        l_xPlanetLettering = l_marginLeftPlanets - 5;
        l_yPlanetLetteringStart = l_yMin + l_yPlanetLetteringLine -12;
        l_yPlanetLetteringEnd = l_yPlanetSizeLine + 8;
      }
      else if (ll_body === "Venus") {
        l_xPlanet += 30;
        l_xPlanetLettering = l_marginLeftPlanets + 22;
        l_yPlanetLetteringStart = l_yMin + l_yPlanetLetteringLine - 24;
        l_yPlanetLetteringEnd = l_yPlanetSizeLine + 8;
      }
      else if (ll_body === "Earth") {
        l_xPlanet += 30;
        l_xPlanetLettering = l_marginLeftPlanets + 44;
        l_yPlanetLetteringStart = l_yMin + l_yPlanetLetteringLine - 36;
        l_yPlanetLetteringEnd = l_yPlanetSizeLine + 8;
      }
      else if (ll_body === "Moon") {
        l_xPlanet += 11;
        l_xPlanetLettering = l_marginLeftPlanets + 66;
        l_yPlanetLetteringStart = l_yMin + l_yPlanetLetteringLine - 48;
        l_yPlanetLetteringEnd = l_yPlanetSizeLine + 8;
      }
      else if (ll_body === "Mars") {
        l_xPlanet += 30;
        l_xPlanetLettering = l_marginLeftPlanets + 88;
        l_yPlanetLetteringStart = l_yMin + l_yPlanetLetteringLine - 60;
        l_yPlanetLetteringEnd = l_yPlanetSizeLine + 8;
      }
      else if (ll_body === "Jupiter") {
        l_xPlanet += 95;
        l_xPlanetLettering = l_marginLeftPlanets + 180;
        l_yPlanetLetteringStart = l_yMin + l_yPlanetLetteringLine;
        l_yPlanetLetteringEnd = l_yPlanetSizeLine + 75;
      }
      else if (ll_body === "Saturn") {
        l_xPlanet += 140;
        l_xPlanetLettering = l_marginLeftPlanets + 320;
        l_yPlanetLetteringStart = l_yMin + l_yPlanetLetteringLine;
        l_yPlanetLetteringEnd = l_yPlanetSizeLine + 65;
      }
      else if (ll_body === "Uranus") {
        l_xPlanet += 95;
        l_xPlanetLettering = l_marginLeftPlanets + 415;
        l_yPlanetLetteringStart = l_yMin + l_yPlanetLetteringLine;
        l_yPlanetLetteringEnd = l_yPlanetSizeLine + 30;
      }
      else if (ll_body === "Neptune") {
        l_xPlanet += 65;
        l_xPlanetLettering = l_marginLeftPlanets + 480;
        l_yPlanetLetteringStart = l_yMin + l_yPlanetLetteringLine;
        l_yPlanetLetteringEnd = l_yPlanetSizeLine + 30;
      }

      l_planetRadius = celestialBodyData[ll_body].Diameter / 2.0 / l_scalePlanet;

      // myDebugPrint("Body:", ll_body + ", x: " + l_xPlanet.toFixed(0) + ", Dia: " + (l_planetRadius + 2).toFixed(0));

      l_svgStr = '<circle r="';
      l_svgStr += l_planetRadius;
      l_svgStr += '" cx="';
      l_svgStr += l_xPlanet;
      l_svgStr += '" cy="';
      l_svgStr += l_yPlanetSizeLine;
      l_svgStr += '" fill="url(#';
      l_svgStr += "PlanetGradient";
      l_svgStr += ') "></circle>';

      m_svgToScale.push(l_svgStr);

      l_svgStr = '<text fill="blue" font-size="12px"';
      l_svgStr += ' x="';
      l_svgStr += l_xPlanetLettering;
      l_svgStr += '" y="';
      l_svgStr += l_yPlanetLetteringStart;
      l_svgStr += '">';
      l_svgStr += BodyListNames[BodyList.indexOf(ll_body)];
      l_svgStr += '</text>';

      m_svgToScale.push(l_svgStr);

      // Draw reference lines for the planets
      l_svgStr = '<line x1="';
      l_svgStr += l_xPlanet;
      l_svgStr += '" y1="';
      l_svgStr += l_yPlanetLetteringStart - 12;
      l_svgStr += '" x2="';
      l_svgStr += l_xPlanet;
      l_svgStr += '" y2="';
      l_svgStr += l_yPlanetLetteringEnd;
      l_svgStr += '" stroke="green" stroke-width="1"';
      l_svgStr += '>';
      l_svgStr += '</line>';

      m_svgToScale.push(l_svgStr);
    }


    // Draw planetary distances to scale
    l_maxDistance = (m_helioBodyDict.get('Neptune')).ItemPlanetDistanceKM;
    l_lineLength = l_xMax - l_xMin - (l_marginLeft + l_marginRight);
    l_factor = l_lineLength / l_maxDistance;

    // Heading
    l_svgStr = '<text fill="black" font-size="12px"';
    l_svgStr += ' x="';
    l_svgStr += l_marginLeft - 5;
    l_svgStr += '" y="';
    l_svgStr += l_yMin + l_yPlanetDistanceLine - 7;
    l_svgStr += '">Planetenabstände in maßstabsgerechter Darstellung</text>';

    m_svgToScale.push(l_svgStr);

    // Baseline
    l_svgStr = '<line x1="';
    l_svgStr += l_xMin + l_marginLeft;
    l_svgStr += '" y1="';
    l_svgStr += l_yMin + l_yPlanetDistanceLine + 7;
    l_svgStr += '" x2="';
    l_svgStr += l_xMax - l_marginRight;
    l_svgStr += '" y2="';
    l_svgStr += l_yMin + l_yPlanetDistanceLine + 7;
    l_svgStr += '" stroke="black" stroke-width="1"';
    l_svgStr += '>';
    l_svgStr += '</line>';

    m_svgToScale.push(l_svgStr);

    // Starting line and label for the Sun
    l_svgStr = '<line x1="';
    l_svgStr += l_xMin + l_marginLeft;
    l_svgStr += '" y1="';
    l_svgStr += l_yMin + l_yPlanetDistanceLine + 2;
    l_svgStr += '" x2="';
    l_svgStr += l_xMin + l_marginLeft;
    l_svgStr += '" y2="';
    l_svgStr += l_yMin + l_yPlanetDistanceLine + 12;
    l_svgStr += '" stroke="green" stroke-width="1"';
    l_svgStr += '>';
    l_svgStr += '</line>';

    m_svgToScale.push(l_svgStr);

    l_svgStr = '<g transform="translate(';
    l_svgStr += (l_xMin + l_marginLeft - 4).toFixed(2);
    l_svgStr += ' ';
    l_svgStr += (l_yMin + l_yPlanetDistanceLine + 15).toFixed(2);
    l_svgStr += ')">';
    l_svgStr += '<text transform="rotate(90)" fill="blue" font-size="12px">';
    l_svgStr += 'Sonne</text>';
    l_svgStr += '</g>';

    m_svgToScale.push(l_svgStr);


    l_xPlanetLettering = l_xMin + l_marginLeft;

    for (const ll_bodyListItem of m_helioBodyDict.values())
    {
      l_body = ll_bodyListItem.ItemBody;

      if ((l_body === "Moon") || (l_body === "Pluto"))
      {
        continue;
      }

      // myDebugPrint("X:", ll_bodyListItem.ItemPlanetDistanceKM * l_factor.toFixed(2));

      l_svgStr = '<line x1="';
      l_svgStr += l_xMin + l_marginLeft + (ll_bodyListItem.ItemPlanetDistanceKM * l_factor);
      l_svgStr += '" y1="';
      l_svgStr += l_yMin + l_yPlanetDistanceLine + 2;
      l_svgStr += '" x2="';
      l_svgStr += l_xMin + l_marginLeft + (ll_bodyListItem.ItemPlanetDistanceKM * l_factor);
      l_svgStr += '" y2="';
      l_svgStr += l_yMin + l_yPlanetDistanceLine + 12;
      l_svgStr += '" stroke="green" stroke-width="1"';
      l_svgStr += '>';
      l_svgStr += '</line>';

      m_svgToScale.push(l_svgStr);

      if (ll_bodyListItem.ItemBodyIsOuterPlanet)
      {
        l_xPlanetLettering = l_xMin + l_marginLeft + (ll_bodyListItem.ItemPlanetDistanceKM * l_factor);
      }
      else
      {
        l_xPlanetLettering += 12;
      }

      l_svgStr = '<g transform="translate(';
      l_svgStr += (l_xPlanetLettering - ((ll_bodyListItem.ItemBodyIsOuterPlanet) ? 4 : 6)).toFixed(2);
      l_svgStr += ' ';
      l_svgStr += (l_yMin + l_yPlanetDistanceLine + 15).toFixed(2);
      l_svgStr += ')">';
      l_svgStr += '<text transform="rotate(90)" fill="blue" font-size="12px">';
      l_svgStr += ll_bodyListItem.ItemBodyName;
      l_svgStr += '</text>';
      l_svgStr += '</g>';

      m_svgToScale.push(l_svgStr);
    }

    myDebugPrint("DrawPlanetsAndDistancesToScale",", Anzahl SVG-Elemente: " + m_svgToScale.length);

    // Closing tag
    l_svgStr = '</g>';
    l_svgStr = '</svg>';
    m_svgToScale.push(l_svgStr);
  }
  catch (exc)
  {
    myDebugPrint("DrawPlanetsAndDistancesToScale", exc.message);
  }

} // end of DrawPlanetsAndDistancesToScale
