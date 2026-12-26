"use strict";

const VERSION = "SolarSystemWeb, v3.1.2 26.12.2026, RHS 2024-2026";

let m_tmMain               = null;  // is the setInterval timer which is used as the basic heartbeat
let m_tsLastUpdate         = null;  // timestamp of last calculation of the planet positions
let m_tsLastRedraw         = null;  // timestamp of last redraw
let m_lastRedrawCount      = 0;     // a full redraw takes place all m_lastRedrawCountMax minutes
let m_lastRedrawCountMax   = 5;
let m_logBuffer            = null;  // Ringbuffer for Debug-messages
let m_localTimeStamp       = new Date();  // timestamp for the solar system
let m_isTimestampNow       = true;    // is false, when the timestamp is set manualy eg +5  minutes
let m_cfgGeneric           = cfgParameter["Generic"];  // get the desired part of the configuration
let m_cfgHelio             = cfgParameter["Helio"];    // "
let m_cfgTopo              = cfgParameter["Topo"];     // "
let m_cfgGeo               = cfgParameter["Geo"];      // "
let m_cfgToScale           = cfgParameter["ToScale"];  // "
let m_dp                   = 3;     // number of decimal places for output
let m_clearHintLabelCount  = 0;     // for clearing the hint label content
let m_isFirefox            = false; // for Firefox the width of the Settings-Div has to be fixed, otherwise it wont work
let m_isMobileDevice       = false;
let m_initConplete         = false;
let m_startLog             = new Array(); // contains debug messages of the function onPageLoadComplete (init phase)
let m_tableDayList         = "";
let m_lastDownloadUrl      = "";
let m_debugCheckBoxShow    = true;
let m_aboutText            = "";
let m_selectedTabPage      = "TabSvgHelio";
let m_infoIndicatorShown   = false;
let m_showHintDialog       = true;  // View dialog on first start
let m_isBtnForth           = false; // for stepping forth and back in time
let m_toggle               = false; // for tests only
const m_editControls       = { CRTL_SLIDER: 1, CRTL_NUM_UP_DOWN: 2 };
let m_usedEditControl      = m_editControls.CRTL_SLIDER;


// Dialoge
const m_dialogYesNoSource         = { REMOVE_SETTINGS: "1", IMPORT_SETTINGS: "2" };
let m_dialogYesNo                 = undefined;  // the dialog itself
let m_dialogYesNoLettering1       = "";         // paragraph 1 for lettering the dialog
let m_dialogYesNoLettering2       = "";         // paragraph 2 for lettering the dialog
let m_btnRemoveSetting            = null;       // button for opening the Yes/No dialog
let m_dialogMsg                   = undefined;  // the dialog itself
let m_dialogMsgLettering1         = "";         // paragraph 1 for lettering the dialog
let m_dialogMsgLettering2         = "";         // paragraph 2 for lettering the dialog
let m_settingsLoaded              = "";         // content of the settings file

const SvgContent            = { SVG_NONE: 0, SVG_HELIO: 1, SVG_GEO: 2, SVG_TOPO: 3 };
let m_svgContent            = SvgContent.SVG_NONE;  // determines the content of the svg-element, helio-, geo- or topocentric


// Elementreferenzen
let m_tabContainer                = null;  // container for all link-buttons
let m_tabButtonList               = null;  // list of all link-buttons
let m_tabPanelsContainer          = null;  // container for all tab-panels
let m_tabPanelList                = null;  // list of all tab-panels
let m_controlLabelDate            = null;  // main-Label for the date
let m_controlLabelHint            = null;  // label for hints
let m_controlButtonSettings       = null;  // button for show/hide the helio settings
let m_controlSelSettingsItemHelio = null;  // selection box for the helio settings items
let m_controlSelSettingsItemTopo  = null;  // selection box for the topo settings items
let m_controlSelHelioPlanet       = null;  // selection box for the last planet to show
let m_controlSelGeoPlanet         = null;  // selection box for the last planet to show
let m_controlSelZodiacMode        = null;  // zodiac is tropical or sediral
let m_controlSelShowZodiac        = null;  // show/hide zodiac
let m_controlSelShowPolar         = null;  // show/hide polar lines to the planets
let m_containerNumUpDownHelio     = null;  // div-container for the NumUpDown-elements
let m_containerSliderHelio        = null;  // div-container for the Slider-element
let m_controlNumUpDownHelio       = null;  // reference to the input-control for the helio settings
let m_controlSliderHelio          = null;  // reference to the input-control for the helio settings
let m_controlSliderValueLabel     = null;  // reference to the label which shows the slider value
let m_controlNumUpDownSettings    = null;  // reference to the input-control for the settings
let m_controlDebugTextArea        = null;
let m_controlDebugCheckbox        = null;
let m_containerButtonForthBack    = null; // container for the controls for stepping forth and back in time
let m_ctrlAutoRapeat              = null; // for automaticaly stepping forth and back in time
let m_crtlSelectTs                = null; // selection box for the timespan eg. 5 minutes, 1 day
let m_containerTsControls         = null; // container for the controls for setting a date
let m_crtlTsMillenium             = null; // ""
let m_crtlTsCentury               = null; // ""
let m_crtlTsMonth                 = null; // ""
let m_crtlTsDay                   = null; // ""
let m_crtlTsHour                  = null; // ""
let m_crtlTsMinute                = null; // ""
let m_helioSettingsChildList      = null; // list of all elements in helioOuterGridHead for show/hide
let m_selectFontSizeLabel         = null; // selection box for the setting the fontsize of the labels
let m_selectFontSizeTextFields    = null; // selection box for the setting the fontsize of the textfields (Sun, Earth and Moon)
let m_selectFontSizeDayList       = null; // selection box for the setting the fontsize of the textfields in the daylist (Sun, Earth and Moon)
let m_selectRedrawInterval        = null; // selection box for the redraw intervall
let m_selectUsedEditControl       = null; // selection box for choosing slider or numeric up down
let m_containerFunctionBtns       = null; // container for the function buttons
let m_functionButtonList          = null; // list of all function buttons
let m_containerSVG                = null; // SVG-Tag for the content of the solar system drawing
let m_crtlSelTimeMode             = null; // selection box for choosing a date or a timespan
let m_crtlSelInfoItem             = null; // selection box for choosing the items to show eg. planet info
let m_containerDayList            = null; // div-Tag for the daylist
let m_infoDiv                     = null; // div-Tag for the information content
let m_userManualDiv               = null; // div-Tag for the usser manual
let m_crtlInputColor              = null;
let m_containerTopoTest           = null;
let m_divUpdateIndicatorMain      = null;
let m_updateIndicatorMain1        = null;
let m_updateIndicatorMain2        = null;
let m_updateIndicatorInfo         = null;
let m_containerInfoInner          = null; // div for date an redraw indicator for the planet position tables
let m_ctrlDateLabelPlanetPos      = null;
let m_innerGeoPlanetPosDiv        = null;


// let m_controlSelectBgItem      = null; // selection box for choosing the background colors
// let m_controlBgColor           = null; // text box for entering the background color



// heliocentric view
const OrbitModes             = { OM_NONE: 0, OM_CIRCLE: 1, OM_ARC: 2, OM_CIRCLE_EARTH_ONLY: 3 };
let m_phiDegRotAxisX         = 65.0;   // rotation arround the x-axes in degrees
let m_phiDegRotAxisY         = 10.0;   // rotation arround the y-axes in degrees
let m_phiDegRotAxisZ         = -15.0;  // rotation arround the z-axes in degrees
let m_translationHorizontal  = 0.0;    // horizontal offset in million km
let m_translationVertical    = 0.0;    // vertical offset in million km
let m_drawingMarginLR        = 25.0;   // left and right drawing margin in million km
let m_drawingMarginTB        = 25.0;   // top and bottom  drawing margin in million km
let m_moonOrbitScaleFactor   = 80.0;
let m_viewPortHeightSVG      = 75;     // viewport height for svg, see css variable --helio-innerGridSvgHeight
let m_outerPlanetSpacing     = 15;     // nonscaled spacing between the outer planets
let m_outerPlanetDistHelio   = 30;    // nonscaled distance to the outer planets (between mars an jupiter)
let m_outerPlanetDistGeo     = 30;    // nonscaled distance to the outer planets (between mars an jupiter)
let m_bodyPositionTableHelio = "";
let m_helioDrawingDimenions  = [0, 0, 0, 0]; // xMin, xMax, yMin, yMax
let m_maxDistanceHelio       = 0;  // max distance to determine the max orbit size

let m_isHelioSettingsShown  = false; // for showing/hiding the settings elements
let m_isPlanetSettingShown  = true;  // for showing/hiding the selection box of the planets, NumericUpDown etc.
let m_selHelioSettingItemId = "ItemPlanetHelio";    // id of the selected item from the settings item combobox

let m_pointOriginHelio      = null;  // origin of the coordinate system
let m_bodyEarthAtNoon       = null;
let m_bodySunAtNoon         = null;
let m_deltaPhiDegAtNoon     = 0.0;
let m_bodyListItemMars      = null;
let m_helioBodyDict         = new Map();
let m_specialDayList        = new Array();
let m_earthDistanceLast     = 0.0;
let m_svgHelio              = new Array(); // contains the svg string of the drawing
let m_svgToScale            = new Array(); // contains the svg string of the drawing for right scaled planet sizes and distances

let m_orbitMode             = OrbitModes.OM_CIRCLE_EARTH_ONLY;
let m_zodiacSymbolMaxHeight = 0.0;
let m_astronomyData         = new AstronomyData();  // classes eg for the moon phase, rise an set of the sun
let m_moonPhaseHelio        = null;
let m_moonSymbolId          = "";


// topocentric view
let m_topoBodyDict           = new Map();
let m_svgTopo                = new Array(); // contains the svg string of the drawing
let m_yFirstVTickMark        = 0.0;
let m_yLastVTickMark         = 0.0;
let m_xFirstHTickmark        = 0.0;
let m_xLastHTickmark         = 0.0;
let m_yHorizonLine           = 0.0;
let m_minAltitude            = 0.0;
let m_maxAltitude            = 0.0;
let m_vScaleMinValue         = -70;
let m_vScaleMaxValue         = 70;
let m_drawingAreaXDir        = 0.0;  // width of the drawing area
let m_positivDrawingAreaYDir = 0.0;
let m_negativDrawingAreaYDir = 0.0;
let m_bodyPositionTableTopo  = "";
let m_isTopoSettingsShown    = false; // for showing/hiding the settings elements
let m_testTextPlacement      = [10, 10, 20, 20, 30, 30]; // 3 Azimut/Altitude pairs for testing the planet lettering positions


// geocentric view
let m_geoBodyDict            = new Map();
let m_geoBodyArray           = new Array();
let m_svgGeo                 = new Array(); // contains the svg string of the drawing
let m_bodyPosTableGeo        = "";
let m_bodyPosInnerTableGeo   = "";
let m_bodyPosSpecialDays     = "";
let m_geoDrawingDimenions    = [0, 0, 0, 0]; // xMin, xMax, yMin, yMax
let m_maxDistanceGeo         = 0;  // max distance to determine the max orbit size
let m_pointOriginGeo         = null;  // origin of the coordinate system
let m_updateSpecialDays      = true;  // update has to be called only once


const BodyList = [ 'Sun', 'Mercury', 'Venus', 'Earth', 'Moon', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto' ];
const BodyListNames = [ 'Sonne', 'Merkur', 'Venus', 'Erde', 'Mond', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptun', 'Pluto' ];



// --- window callbacks ------------------------------------------------------

window.onerror = function(msg, url, linenumber)
{
  alert("Error message: " + msg + "\nURL: " + url + "\nLine Number: " + linenumber);
  return true;
}


// --- control callbacks ------------------------------------------------------

// function is called, when document has been loaded
function onPageLoadComplete()
{
  let l_numUpDown = undefined;
  let l_element   = undefined;
  let l_tmpValue  = undefined;
  let l_dateStart = undefined;
  let l_dateEnd   = undefined;

  try
  {
    // debug settings
    m_logBuffer = new TraceBuffer(m_cfgGeneric.TraceLogBufferLength);

    m_controlDebugTextArea = document.getElementById("idDebugTextArea");
    m_controlDebugCheckbox = document.getElementById("idChkStopDebugOutput");

    if (isNullOrUndefined(m_controlDebugTextArea))
    {
      myDebugPrint("Init", "error for: getElementById idDebugTextArea");
    }
    else
    {
      m_controlDebugTextArea.rows = m_cfgGeneric.DebugTextBoxLength;
    }

    if (isNullOrUndefined(m_controlDebugCheckbox)) { myDebugPrint("Init", "error for: getElementById idChkStopDebugOutput"); }



    myDebugPrint("onPageLoadComplete", VERSION);

    // determine browser
    m_isFirefox = navigator.userAgent.toLowerCase().includes('firefox');
    myDebugPrint("Init", "Browser: " + navigator.userAgent + ", Firefox: " + m_isFirefox);

    // determine if the application is runnign on a mobile device (modifying margins in the gui for example)
    m_isMobileDevice = isMobileDevice();

    // multiple class names in the selector
    // const els = document.querySelectorAll('numUpDownContainer, space15px');

    // container reference for all link buttons
    m_tabContainer = document.querySelector(".mainGridHead");
    if (isNullOrUndefined(m_tabContainer)) { myDebugPrint("Init", "error for: querySelector .mainGridHead"); }

    // list of all link buttons
    m_tabButtonList = m_tabContainer.querySelectorAll(".tablinkButton")
    if (isNullOrUndefined(m_tabButtonList)) { myDebugPrint("Init", "error for: querySelectorAll .tablinkButton"); }

    // container reference for all tab panels
    m_tabPanelsContainer = document.querySelector(".tabPanels");
    if (isNullOrUndefined(m_tabPanelsContainer)) { myDebugPrint("Init", "error for: querySelector .tabPanels"); }

    // list of all tab panels
    m_tabPanelList = m_tabPanelsContainer.querySelectorAll(".tabPanels > div");
    if (isNullOrUndefined(m_tabPanelList))
    {
      myDebugPrint("Init", "error for: querySelectorAll .tabPanels > div");
    }
    else
    {
      // hide all tab panels, except the first one
      for (let ll_index = 0; ll_index < m_tabPanelList.length; ll_index++)
      {
        if (ll_index > 0)
        {
          m_tabPanelList[ll_index].setAttribute("hidden", "");
        }
      }
    }


    // other element references
    m_containerSVG = document.getElementById("SvgData");
    if (isNullOrUndefined(m_containerSVG)) { myDebugPrint("Init", "error for: getElementById SvgData"); }

    m_containerDayList = document.getElementById("IdDivDayList");
    if (isNullOrUndefined(m_containerDayList)) { myDebugPrint("Init", "error for: getElementById IdDivDayList"); }

    m_infoDiv = document.getElementById("IdDivInfoContent");
    if (isNullOrUndefined(m_infoDiv)) { myDebugPrint("Init", "error for: getElementById IdDivInfoContent"); }

    m_userManualDiv = document.getElementById("IdUserManual");
    if (isNullOrUndefined(m_userManualDiv)) { myDebugPrint("Init", "error for: getElementById IdUserManual"); }

    m_controlSelHelioPlanet = document.getElementById("idSelectPlanetHelio");
    if (isNullOrUndefined(m_controlSelHelioPlanet)) { myDebugPrint("Init", "error for: getElementById idSelectPlanetHelio"); }

    m_controlSelGeoPlanet = document.getElementById("idSelectPlanetGeo");
    if (isNullOrUndefined(m_controlSelGeoPlanet)) { myDebugPrint("Init", "error for: getElementById idSelectPlanetGeo"); }

    m_containerNumUpDownHelio = document.getElementById("idHelioNumUpDownContainer");
    if (isNullOrUndefined(m_containerNumUpDownHelio)) { myDebugPrint("Init", "error for: getElementById idHelioNumUpDownContainer"); }

    m_containerSliderHelio = document.getElementById("idHelioSliderContainer");
    if (isNullOrUndefined(m_containerSliderHelio)) { myDebugPrint("Init", "error for: getElementById idHelioSliderContainer"); }

    m_controlNumUpDownHelio = document.getElementById("idHelioNumUpDownControl");
    if (isNullOrUndefined(m_controlNumUpDownHelio)) { myDebugPrint("Init", "error for: getElementById idHelioNumUpDownControl"); }

    m_controlSliderHelio = document.getElementById("idHelioSliderControl");
    if (isNullOrUndefined(m_controlSliderHelio)) { myDebugPrint("Init", "error for: getElementById idHelioSliderControl"); }

    m_controlSliderValueLabel = document.getElementById("idSliderValue");
    if (isNullOrUndefined(m_controlSliderValueLabel)) { myDebugPrint("Init", "error for: getElementById idSliderValue"); }

    // m_controlNumUpDownSettings = document.getElementById("idViewportHeight");
    // if (isNullOrUndefined(m_controlNumUpDownSettings)) { myDebugPrint("Init", "error for: getElementById idViewportHeight"); }

    m_controlButtonSettings = document.getElementById("idSettingsButton");
    if (isNullOrUndefined(m_controlButtonSettings)) { myDebugPrint("Init", "error for: getElementById idSettingsButton"); }

    m_controlSelSettingsItemHelio = document.getElementById("idSelectSettingsItemHelio");
    if (isNullOrUndefined(m_controlSelSettingsItemHelio))
    {
      myDebugPrint("Init", "error for: getElementById idSelectSettingsItemHelio");
    }
    else
    {
      // first elelement in the selection box for the helio settings items
      m_controlSelSettingsItemHelio.value = "ItemPlanetHelio";
    }


    m_controlSelSettingsItemTopo = document.getElementById("idSelectSettingsItemTopo");
    if (isNullOrUndefined(m_controlSelSettingsItemTopo))
    {
      myDebugPrint("Init", "error for: getElementById idSelectSettingsItemTopo");
    }
    else
    {
      // first elelement in the selection box for the topo settings items
      m_controlSelSettingsItemTopo.value = "ItemBackgroundTopo";
    }

    m_containerTopoTest = document.getElementById("idTestTopo");
    if (isNullOrUndefined(m_containerTopoTest))
    {
      myDebugPrint("Init", "error for: getElementById idTestTopo");
    }
    else
    {
      if (m_cfgTopo.FlagTestTextPlacement === true)
      {
        elementShow(m_containerTopoTest);
      }
      else
      {
        elementHide(m_containerTopoTest);
      }
    }


    m_containerFunctionBtns = document.getElementById("idSvgHelioToolbox");
    if (isNullOrUndefined(m_containerFunctionBtns)) { myDebugPrint("Init", "error for: getElementById idSvgHelioToolbox"); }

    m_functionButtonList = m_containerFunctionBtns.querySelectorAll("#idSvgHelioToolbox > .helioFunctionButton");
    if (isNullOrUndefined(m_functionButtonList)) { myDebugPrint("Init", "error for: querySelectorAll .helioFunctionButton"); }


    m_controlLabelDate = document.getElementById("idLabelDate");
    if (isNullOrUndefined(m_controlLabelDate)) { myDebugPrint("Init", "error for: getElementById idLabelDate"); }

    m_controlLabelHint = document.getElementById("idLabelHint");
    if (isNullOrUndefined(m_controlLabelHint)) { myDebugPrint("Init", "error for: getElementById idLabelHint"); }

    m_containerButtonForthBack = document.getElementById("idHelioForthAndBackContainer");
    if (isNullOrUndefined(m_containerButtonForthBack)) { myDebugPrint("Init", "error for: getElementById idHelioForthAndBackContainer"); }

    m_ctrlAutoRapeat = document.getElementById("idChkAutoRepeat");
    if (isNullOrUndefined(m_ctrlAutoRapeat)) { myDebugPrint("Init", "error for: getElementById idChkAutoRepeat"); }

    m_crtlSelectTs = document.getElementById("idSelectTimespan");
    if (isNullOrUndefined(m_crtlSelectTs)) { myDebugPrint("Init", "error for: getElementById idSelectTimespan"); }

    m_controlSelZodiacMode = document.getElementById("idSelectZodiacMode");
    if (isNullOrUndefined(m_controlSelZodiacMode))
    {
      myDebugPrint("Init", "error for: getElementById idSelectZodiacMode");
    }
    else
    {
      m_controlSelZodiacMode.value = (m_cfgGeneric.IsZodiacTropical === true) ? 1: 2;
    }

    m_controlSelShowZodiac = document.getElementById("idSelectShowZodiac");
    if (isNullOrUndefined(m_controlSelShowZodiac))
    {
      myDebugPrint("Init", "error for: getElementById idSelectShowZodiac");
    }
    else
    {
      m_controlSelShowZodiac.value = (m_cfgGeneric.ShowZodiac === true) ? 1: 2;
    }

    m_controlSelShowPolar = document.getElementById("idSelectShowPolar");
    if (isNullOrUndefined(m_controlSelShowPolar))
    {
      myDebugPrint("Init", "error for: getElementById idSelectShowPolar");
    }
    else
    {
      m_controlSelShowPolar.value = (m_cfgGeneric.ShowPolarAngleLines === true) ? 1: 2;
    }

    // Select-Controls im Settings-Dialog
    m_selectFontSizeLabel = document.getElementById("idSelectedFontSizeLabel");

    if (isNullOrUndefined(m_selectFontSizeLabel))
    {
      myDebugPrint("Init", "error for: getElementById idSelectedFontSizeLabel");
    }
    else
    {
      // show value in the selection box
      l_tmpValue = cssVariableGet('--helioFontSizeLabels');

      if (l_tmpValue.length > 0)
      {
        m_selectFontSizeLabel.l_value = l_tmpValue;
      }
    }

    m_selectFontSizeTextFields = document.getElementById("idSelectedFontSizeTextfields");

    if (isNullOrUndefined(m_selectFontSizeTextFields))
    {
      myDebugPrint("Init", "error for: getElementById idSelectedFontSizeTextfields");
    }
    else
    {
      // show value in the selection box
      l_tmpValue = cssVariableGet('--helioFontSizeTextfields');

      if (l_tmpValue.length > 0)
      {
        m_selectFontSizeTextFields.value = l_tmpValue;
      }
    }


    m_selectFontSizeDayList = document.getElementById("idSelectedFontSizeDayList");

    if (isNullOrUndefined(m_selectFontSizeDayList))
    {
      myDebugPrint("Init", "error for: getElementById idSelectedFontSizeDayList");
    }
    else
    {
      // show value in the selection box
      l_tmpValue = cssVariableGet('--fontSizeDayList');

      if (l_tmpValue.length > 0)
      {
        m_selectFontSizeDayList.value = l_tmpValue;
      }
    }


    m_selectRedrawInterval = document.getElementById("idSelectedRedrawInterval");

    if (isNullOrUndefined(m_selectRedrawInterval))
    {
      myDebugPrint("Init", "error for: getElementById idSelectedRedrawInterval");
    }
    else
    {
      // show value in the selection box
      m_selectRedrawInterval.value = m_lastRedrawCountMax;
    }


    m_selectUsedEditControl = document.getElementById("idSelectedUsedEditControl");

    if (isNullOrUndefined(m_selectUsedEditControl))
    {
      myDebugPrint("Init", "error for: getElementById idSelectedUsedEditControl");
    }
    else
    {
      // show value in the selection box
      m_selectUsedEditControl.value = m_usedEditControl;
      m_selectUsedEditControl.addEventListener("change", onSelectedEditControl_Change, true);
}


    // control for selecting a color
    m_crtlInputColor = document.getElementById("idInputColor");
    if (isNullOrUndefined(m_crtlInputColor))
    {
      myDebugPrint("Init", "error for: getElementById idInputColor");
    }
    else
    {
      // add Eventlistener
      m_crtlInputColor.addEventListener("input", onInputColor_Change, true);
      m_crtlInputColor.addEventListener("change", onInputColor_Change, true);
    }

    m_divUpdateIndicatorMain = document.getElementById("idSvgUpdateIndicator");
    if (isNullOrUndefined(m_divUpdateIndicatorMain)) { myDebugPrint("Init", "error for: getElementById idSvgUpdateIndicator"); }

    m_updateIndicatorMain1 = document.getElementById("idUpdateIndicatorMain1");
    if (isNullOrUndefined(m_updateIndicatorMain1)) { myDebugPrint("Init", "error for: getElementById idUpdateIndicatorMain1"); }

    m_updateIndicatorMain2 = document.getElementById("idUpdateIndicatorMain2");
    if (isNullOrUndefined(m_updateIndicatorMain2)) { myDebugPrint("Init", "error for: getElementById idUpdateIndicatorMain2"); }

    m_updateIndicatorInfo = document.getElementById("idUpdateIndicatorInfo");
    if (isNullOrUndefined(m_updateIndicatorInfo)) { myDebugPrint("Init", "error for: getElementById idUpdateIndicatorInfo"); }

    m_containerInfoInner = document.getElementById("idDivInfoInner");
    if (isNullOrUndefined(m_containerInfoInner)) { myDebugPrint("Init", "error for: getElementById idDivInfoInner"); }

    m_ctrlDateLabelPlanetPos = document.getElementById("idLabelDatePlanetPosTable");
    if (isNullOrUndefined(m_ctrlDateLabelPlanetPos)) { myDebugPrint("Init", "error for: getElementById idLabelDatePlanetPosTable"); }

    m_innerGeoPlanetPosDiv = document.getElementById("idInnerPlanetPosGeo");
    if (isNullOrUndefined(m_innerGeoPlanetPosDiv)) { myDebugPrint("Init", "error for: getElementById idInnerPlanetPosGeo"); }


    // controls for selecting date and time
    m_containerTsControls = document.getElementById("idTsSetDateAndTimeContainer");
    if (isNullOrUndefined(m_containerTsControls)) { myDebugPrint("Init", "error for: getElementById idTsSetDateAndTimeContainer"); }

    m_crtlTsMillenium = document.getElementById("idTsSelectMillenium");
    if (isNullOrUndefined(m_crtlTsMillenium)) { myDebugPrint("Init", "error for: getElementById idTsSelectMillenium"); }

    m_crtlTsCentury = document.getElementById("idTsSelectCentury");
    if (isNullOrUndefined(m_crtlTsCentury)) { myDebugPrint("Init", "error for: getElementById idTsSelectCentury"); }

    m_crtlTsMonth = document.getElementById("idTsSelectMonth");
    if (isNullOrUndefined(m_crtlTsMonth)) { myDebugPrint("Init", "error for: getElementById idTsSelectMonth"); }

    m_crtlTsDay = document.getElementById("idTsSelectDay");
    if (isNullOrUndefined(m_crtlTsDay)) { myDebugPrint("Init", "error for: getElementById idTsSelectDay"); }

    m_crtlTsHour = document.getElementById("idTsSelectHour");
    if (isNullOrUndefined(m_crtlTsHour)) { myDebugPrint("Init", "error for: getElementById idTsSelectHour"); }

    m_crtlTsMinute = document.getElementById("idTselectMinute");
    if (isNullOrUndefined(m_crtlTsMinute)) { myDebugPrint("Init", "error for: getElementById idTselectMinute"); }

    m_crtlSelTimeMode = document.getElementById("idTimeMode");
    if (isNullOrUndefined(m_crtlSelTimeMode)) { myDebugPrint("Init", "error for: getElementById idTimeMode"); }

    m_crtlSelInfoItem = document.getElementById("idSelectInfo");
    if (isNullOrUndefined(m_crtlSelInfoItem))
    {
      myDebugPrint("Init", "error for: getElementById idSelectInfo");
    }
    else
    {
      // show first elelement
      m_crtlSelInfoItem.value = "Manual";
    }

    // determine list of all elelements from helioOuterGridHead
    m_helioSettingsChildList = m_tabPanelsContainer.querySelectorAll(".childControl");

    // default
    document.getElementById("idChkDebugTopo1").checked = m_cfgTopo.FlagDebug1;
    document.getElementById("idChkDebugTopo2").checked = m_cfgTopo.FlagDebug2;

    // file name for exporting/importing the settngs file
    document.getElementById("idSettingsFileName").innerHTML = m_cfgGeneric.SettingsFilename;

    // clear hint label
    setHintLabelText("");

    // set color of the first tab button (default button)
    if (isNullOrUndefined(m_tabButtonList) === false)
    {
      m_tabButtonList[0].style.backgroundColor = m_cfgGeneric.ColorNavButtonBackgroundActive;
      m_tabButtonList[0].style.color = m_cfgGeneric.ColorNavButtonForegroundActive;
    }

    // hide all elements in the helio settings container, an show label for date and hints
    elementHideAll(m_helioSettingsChildList);
    elementHide(m_crtlSelTimeMode, m_innerGeoPlanetPosDiv, m_ctrlAutoRapeat);
    elementShow(m_controlLabelDate, m_controlLabelHint);


    // assign default values
    m_phiDegRotAxisX        = helioUserSettings["idHelioRotX"].Default;
    m_phiDegRotAxisY        = helioUserSettings["idHelioRotY"].Default;
    m_phiDegRotAxisZ        = helioUserSettings["idHelioRotZ"].Default;
    m_translationHorizontal = helioUserSettings["idHelioOffsetX"].Default;
    m_translationVertical   = helioUserSettings["idHelioOffsetY"].Default;
    m_drawingMarginLR       = helioUserSettings["idHelioMarginLR"].Default;
    m_drawingMarginTB       = helioUserSettings["idHelioMarginTB"].Default;
    m_moonOrbitScaleFactor  = helioUserSettings["idMoonOrbitFactor"].Default;
    m_outerPlanetSpacing    = helioUserSettings["idOuterPlanetSpacing"].Default;
    m_outerPlanetDistHelio  = helioUserSettings["idOuterPlanetDistHelio"].Default;
    m_outerPlanetDistGeo    = helioUserSettings["idOuterPlanetDistGeo"].Default;

    // userSettings is the object for storing the actual value in the local storage
    userSettings["idHelioRotX"]            = m_phiDegRotAxisX;
    userSettings["idHelioRotY"]            = m_phiDegRotAxisY;
    userSettings["idHelioRotZ"]            = m_phiDegRotAxisZ;
    userSettings["idHelioOffsetX"]         = m_translationHorizontal;
    userSettings["idHelioOffsetY"]         = m_translationVertical;
    userSettings["idHelioMarginLR"]        = m_drawingMarginLR;
    userSettings["idHelioMarginTB"]        = m_drawingMarginTB;
    userSettings["idMoonOrbitFactor"]      = m_moonOrbitScaleFactor;
    userSettings["idOuterPlanetSpacing"]   = m_outerPlanetSpacing;
    userSettings["idOuterPlanetDistHelio"] = m_outerPlanetDistHelio;
    userSettings["idOuterPlanetDistGeo"]   = m_outerPlanetDistGeo;


    // assigning values to the userSettings object an the controla in the settings tab
    initSettingsControls();

    initSetDateTimeControls();


    // assigning images to the helio function buttons
    assignImageData("idSettings", m_imgData_Settings);
    assignImageData("idResetToSaved", m_imgData_ResetGreen);
    assignImageData("idResetToDefault", m_imgData_ResetGray);
    assignImageData("idTopView", m_imgData_TopView);
    assignImageData("idSideView", m_imgData_SideView);
    assignImageData("idShowZodiac", m_imgData_Zodiac);
    assignImageData("idShowPolar", m_imgData_ShowPolar);
    assignImageData("idShowScaleOfDegrees", m_imgData_ScaleOfDegrees);

    //  assigning images to the elements of the user manual
    assignImageData("idDokSettings1", m_imgData_Settings);
    assignImageData("idDokResetToSaved1", m_imgData_ResetGreen);
    assignImageData("idDokResetToDefault1", m_imgData_ResetGray);
    assignImageData("idDokTopView1", m_imgData_TopView);
    assignImageData("idDokSideView1", m_imgData_SideView);
    assignImageData("idDokShowZodiac1", m_imgData_Zodiac);
    assignImageData("idDokShowPolar1", m_imgData_ShowPolar);
    assignImageData("idDokShowScaleOfDegrees1", m_imgData_ScaleOfDegrees);

    assignImageData("idDokSettings2", m_imgData_Settings);
    assignImageData("idDokResetToSaved2", m_imgData_ResetGreen);
    assignImageData("idDokResetToDefault2", m_imgData_ResetGray);
    assignImageData("idDokTopView2", m_imgData_TopView);
    assignImageData("idDokSideView2", m_imgData_SideView);
    assignImageData("idDokShowZodiac2", m_imgData_Zodiac);
    assignImageData("idDokShowPolar2", m_imgData_ShowPolar);
    assignImageData("idDokShowScaleOfDegrees2", m_imgData_ScaleOfDegrees);


    // change with an margins of some elements on a mobile device
    if (m_isMobileDevice)
    {
      l_tmpValue = cssVariableGet('--helio-numUpDownBtnWidth');
      // console.log(l_tmpValue);

      if (l_tmpValue.length > 0)
      {
        cssVariableSet('--helio-numUpDownBtnWidth', '50px');
      }

      l_tmpValue = cssVariableGet('--helio-numUpDownBtnMargin');
      // console.log(l_tmpValue);

      if (l_tmpValue.length > 0)
      {
        cssVariableSet('--helio-numUpDownBtnMargin', '20px');
      }

      l_tmpValue = cssVariableGet('--helio-numUpDownInputMargin');
      // console.log(l_tmpValue);

      if (l_tmpValue.length > 0)
      {
        cssVariableSet('--helio-numUpDownInputMargin', '20px');
      }

      l_tmpValue = cssVariableGet('--helio-numUpDownInputWidth');
      // console.log(l_tmpValue);

      if (l_tmpValue.length > 0)
      {
        cssVariableSet('--helio-numUpDownInputWidth', '80px');
      }


      l_tmpValue = cssVariableGet('--helio-forBackBtnWidth');
      // console.log(l_tmpValue);

      if (l_tmpValue.length > 0)
      {
        cssVariableSet('--helio-forBackBtnWidth', '50px');
      }

      l_tmpValue = cssVariableGet('--helio-forBackBtnMargin');
      // console.log(l_tmpValue);

      if (l_tmpValue.length > 0)
      {
        cssVariableSet('--helio-forBackBtnMargin', '20px');
      }
    }


    // event handler for the NumericUpDown control in the helio settings
    m_controlNumUpDownHelio.addEventListener("command", onNumUpDownHelioSettings_Event, true);
    m_controlNumUpDownHelio.addEventListener("change", onNumUpDownHelioSettings_Event, true);

    m_controlSliderHelio.addEventListener("input", onSliderHelioSettings_Change, true);

    // Eventhandler für das NumericUpDown in den Einstellungen
    // m_controlNumUpDownSettings.addEventListener("command", onNumUpDownSettings_Event, true);
    // m_controlNumUpDownSettings.addEventListener("change", onNumUpDownSettings_Event, true);

    // event handler for choosing the last planet drawn
    m_controlSelHelioPlanet.addEventListener("change", onSelectedPlanetHelio_Change, true);
    m_controlSelGeoPlanet.addEventListener("change", onSelectedPlanetGeo_Change, true);

    // event handler for choosing an settings item
    m_controlSelSettingsItemHelio.addEventListener("change", onHelioSelectedSettingsItem_Change, true);
    m_controlSelSettingsItemTopo.addEventListener("change", onTopoSelectedSettingsItem_Change, true);

    // event handler for choosing the time mode
    m_crtlSelTimeMode.addEventListener("change", onSelectedTimeMode_Change, true);

    // event handler for choosing the zodiac mode, show/hide zodiac and show/hide polar lines
    m_controlSelZodiacMode.addEventListener("change", onSelectHelioSettings_Change, true);
    m_controlSelShowZodiac.addEventListener("change", onSelectHelioSettings_Change, true);
    m_controlSelShowPolar.addEventListener("change", onSelectHelioSettings_Change, true);

    // event handler for choosing the planet info
    m_crtlSelInfoItem.addEventListener("change", onSelectInfo_Change, true);

    // document.getElementById('idBtnDecHelioRotX').addEventListener("mousedown", onMouseDownHandler, true);
    // document.getElementById('idBtnIncHelioRotX').addEventListener("mouseup", onMouseUpHandler, true);


    // dialogs
    m_btnRemoveSetting = document.getElementById("idBtnRemoveSettings");
    m_btnRemoveSetting.addEventListener("click", onControlRemoveSetting_Click, true);
    m_dialogYesNoLettering1 = document.getElementById("idDialogYesNoLettering1");
    m_dialogYesNoLettering2 = document.getElementById("idDialogYesNoLettering2");
    m_dialogMsgLettering1 = document.getElementById("idDialogMsgLettering1");
    m_dialogMsgLettering2 = document.getElementById("idDialogMsgLettering2");

    // init dialogs
    initDialogMsg();
    initDialogYesNo();


    // load settings from the local storage
    userSettingsLoad();

    // setting the actual time stamp for the solar system drawings
    m_localTimeStamp = new Date();
    m_tsLastUpdate   = m_localTimeStamp; // time stamp of the last update


    // create list of the moon phases
    l_dateStart = new Date(m_localTimeStamp.getFullYear(), m_localTimeStamp.getMonth() - 2, m_localTimeStamp.getDate());
    l_dateEnd   = new Date(m_localTimeStamp.getFullYear(), m_localTimeStamp.getMonth() + 6, m_localTimeStamp.getDate());
    m_astronomyData.createMoonPhaseList(l_dateStart, l_dateEnd);
    myDebugPrint("m_moonPhaseList Anzahl Einträge:", m_astronomyData.m_moonPhaseList.size);


    // Alle css Variablen aus root ermitteln
    // var declaration = document.styleSheets[0].cssRules[0];
    // var allVar = declaration.style.cssText.split(";");

    // var result = {}
    // for (var i = 0; i < allVar.length; i++) {
    //   var a = allVar[i].split(':');
    //   if (a[0] !== "")
    //     result[a[0].trim()] = a[1].trim();
    // }

    // console.log(result);
    // var keys = Object.keys(result);
    // console.log(keys);

    // setting the background colors
    cssVariableSet('--global-backgroundColor', m_cfgGeneric.ColorGlobalBackground);
    cssVariableSet('--svgDwg-backgroundColor', m_cfgHelio.ColorDrawingBackground);

    // setting the version
    document.getElementById("idVersion").innerHTML = VERSION;

    // setting the info text for the copy rights
    m_aboutText = '<div class="externalResources">External Resources:';
    m_aboutText += '<p>Astronomy Engine for javascript</p>';
    m_aboutText += '<p>Author: Don Cross, <a href="http://cosinekitty.com" target="_blank">http://cosinekitty.com</a></p>';
    m_aboutText += '<p>GitHub: <a href="https://github.com/cosinekitty/astronomy" target="_blank">https://github.com/cosinekitty/astronomy</a></p>';
    m_aboutText += '<p>Copyright (c) 2019-2025 Don Cross, <a href= "mailto:cosinekitty@gmail.com">cosinekitty@gmail.com</a></p>';
    m_aboutText += '</div>';

    m_aboutText += '<details>';
    m_aboutText += '  <summary>License: MIT</summary>';
    m_aboutText += '     <p class="mitLicense">';
    m_aboutText += '     Copyright (c) 2019-2025 Don Cross <cosinekitty@gmail.com> Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:';
    m_aboutText += '     </p>'
    m_aboutText += '     <p class="mitLicense">';
    m_aboutText += '     The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.';
    m_aboutText += '     </p>';
    m_aboutText += '     <p class="mitLicense">';
    m_aboutText += '     THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.';
    m_aboutText += '     </p>';
    m_aboutText += '</details>';

    m_aboutText += '<div class="externalResources">Sonstige Resources:';
    m_aboutText += '</div>';
    m_aboutText += '<div>';
    m_aboutText += '  <ul>';
    m_aboutText += '   <li>';
    m_aboutText += '      Die Vorlagen zu den von mir erstellten SVG-Zeichnungen der Planeten Erde, Jupiter und Saturn stammen von Satellitenbildern der NASA (Raumsonde Cassini-Huygens und NASA World Wind)';
    m_aboutText += '   </li>';
    m_aboutText += '   <li>';
    m_aboutText += '      Siderischer Tierkreis, Aktueller Wert für den Verdrehwinkel gegenüber dem Frühlingspunkt (AyanamshaJ2000), <a href="https://www.astrologie-zentrum.net/index.php/de/?view=article&id=5:umrechnung&catid=8" target="_blank">https://www.astrologie-zentrum.net/index.php/de/?view=article&id=5:umrechnung&catid=8</a>'
    m_aboutText += '   </li>';
    m_aboutText += '   <li>';
    m_aboutText += '      Die Tierkreissymbole stammen aus dem Google Font <i>NotoSansSymbols-Medium</i> und sind im SVG-Format gespeichert';
    m_aboutText += '   </li>';
    m_aboutText += '  </ul>';
    m_aboutText += '</div>';



    if (m_moonPhaseHelio === null)
    {
      m_moonPhaseHelio = new MyMoonSymbol();
    }

    // determine the polar angle for earth and sun at noon time
    calculatePolarAngleAtNoonTime();

    // create the list of the special days
    createSpecialDaysList();

    // create planet position table for the topocentric view for the info tab
    getBodyPositionsTopocentric(m_localTimeStamp);

    // draw the heliocentric solar system on startup
    m_svgContent = SvgContent.SVG_HELIO;
    recalculateAndRedrawSolarSystemHelio(true, true, true);

    // create planet position table for the geocentric view for the info tab
    getBodyPositionsGeo(m_localTimeStamp);

    // create daylist for the daylist tab
    createDayList();

    // get local solar eclipse, if any
    getSolarEclipse();

    // create the drawing for showing the right scale and distances of the celestial bodies
    drawPlanetsAndDistancesToScale();

    // setup the main timer
    m_tmMain = setInterval(onTmMain_Tick, 1000);

    myDebugPrint("----------------------------------------------------------------------------------------------------------", "\n");

    m_initConplete = true;

    if (m_showHintDialog)
    {
      m_dialogMsg.style.backgroundColor = m_cfgGeneric.ColorBackgroundMsgDefault;
      m_dialogMsgLettering1.innerHTML = 'Eine Bedienungsanleitung befindet sich im Tab <b>Info</b>';
      m_dialogMsgLettering2.innerHTML = "(An instruction manual can be found under the <b>Info</b> tab)";

      m_dialogMsg.showModal();

      // save the settings in order not to show the starting dialig on next start
      userSettingsSave(true);
    }
  }
  catch (exc)
  {
    myDebugPrint("onPageLoadComplete", exc.message);
  }

}   // end of onPageLoadComplete



// function onMouseDownHandler(event) {
//   myDebugPrint("onMouseUpHandler", "");
// }

// function onMouseUpHandler(event) {
//   myDebugPrint("mouseUpHandler", "");
//     if (event.which === 1) {
//     }
// }




// assings the image data (ssw_images.js) to their html elements
function assignImageData(p_imgId, p_imgData)
{
  let l_element = undefined;

  try
  {
    l_element = document.getElementById(p_imgId);

    if (isNullOrUndefined(l_element) === false)
    {
      l_element.setAttribute("src", p_imgData);
    }
  }
  catch (exc)
  {
    myDebugPrint("assignImageData", exc.message);
  }

} // end of assignImageData



// Assign the min-, max- and step-values to the NumUpDownControl in the helio settings.
// There is only one NumUpDownControl so assigning the values must be done on every settings item change
function assignMinMaxStep(p_elementId)
{
  try
  {
    // myDebugPrint("assignMinMaxStep", p_elementId);

    if (isNullOrUndefined(m_controlNumUpDownHelio) === false)
    {
      switch (p_elementId)
      {
        case "idHelioRotX":
          m_controlNumUpDownHelio.value = m_phiDegRotAxisX;
        break;

        case "idHelioRotY":
          m_controlNumUpDownHelio.value = m_phiDegRotAxisY;
        break;

        case "idHelioRotZ":
          m_controlNumUpDownHelio.value = m_phiDegRotAxisZ;
        break;

        case "idHelioOffsetX":
          m_controlNumUpDownHelio.value = m_translationHorizontal;
        break;

        case "idHelioOffsetY":
          m_controlNumUpDownHelio.value = m_translationVertical;
        break;

        case "idHelioMarginLR":
          m_controlNumUpDownHelio.value = m_drawingMarginLR;
        break;

        case "idHelioMarginTB":
          m_controlNumUpDownHelio.value = m_drawingMarginTB;
        break;

        case "idMoonOrbitFactor":
          m_controlNumUpDownHelio.value = m_moonOrbitScaleFactor;
          break;

        case "idOuterPlanetSpacing":
          m_controlNumUpDownHelio.value = m_outerPlanetSpacing;
          break;

        case "idOuterPlanetDistHelio":
          m_controlNumUpDownHelio.value = m_outerPlanetDistHelio;
          break;

        case "idOuterPlanetDistGeo":
          m_controlNumUpDownHelio.value = m_outerPlanetDistGeo;
          break;

        case "idObserverLineLen":
          m_controlNumUpDownHelio.value = m_cfgHelio.ViewDirectionLineLength;
          break;

        case "idViewportHeight":
          m_controlNumUpDownHelio.value = m_viewPortHeightSVG;
          break;

        default:
          myDebugPrint("assignMinMaxStep", "Der Übergabeparameter: " + p_elementId + " existiert nicht in helioUserSettings");
          break;
      }


      m_controlNumUpDownHelio.setAttribute("min", helioUserSettings[p_elementId].Min);
      m_controlNumUpDownHelio.setAttribute("max", helioUserSettings[p_elementId].Max);
      m_controlNumUpDownHelio.setAttribute("step", helioUserSettings[p_elementId].Step);

      m_controlSliderHelio.setAttribute("min", helioUserSettings[p_elementId].Min);
      m_controlSliderHelio.setAttribute("max", helioUserSettings[p_elementId].Max);
      m_controlSliderHelio.setAttribute("step", helioUserSettings[p_elementId].StepSlider); // step is usually smaller as the one above, because there is no input field to entrer an excact value

      m_controlSliderHelio.value = m_controlNumUpDownHelio.value;
      m_controlSliderValueLabel.textContent = m_controlSliderHelio.value;
    }
    else
    {
      myDebugPrint("assignMinMaxStep", "l_numUpDown ist null oder undefined");
    }
  }
  catch (exc)
  {
    myDebugPrint("assignMinMaxStep", exc.message);
  }

} // end of assignMinMaxStep



function cssVariableGet(p_name)
{
  let l_value = undefined;

  try
  {
    l_value = getComputedStyle(document.querySelector(':root')).getPropertyValue(p_name).trim();
  }
  catch (exc)
  {
    myDebugPrint("cssVariableGet", exc.message);
  }

  return l_value;

} // end of cssVariableGet


function cssVariableSet(p_name, p_value)
{
  try
  {
    document.querySelector(':root').style.setProperty(p_name, p_value);
  }
  catch (exc)
  {
    myDebugPrint("cssVariableSet", exc.message);
  }

} // end of cssVariableSet



function elementHide()
{
  let l_argument = null;
  let l_styleDsp  = "";

  try
  {
    if (arguments.length === 0)
    {
      myDebugPrint("ElementHide", "fehlendes Argument");
    }
    else
    {
      for (const ll_element of arguments)
      {
        if (isNullOrUndefined(ll_element) === false)
        {
          l_styleDsp = ll_element.style.display;
          l_argument = ll_element.getAttribute('data-argDisplay');

          // myDebugPrint("ElementHide", " type: " + (typeof ll_element) + ", id: " + ll_element.id + ", display: '" + l_styleDsp + "'");

          if (isNullOrUndefined(l_argument))
          {
            if (ll_element.hasAttribute("hidden") === false)
            {
              ll_element.setAttribute("hidden", "true");
            }
          }
          else
          {
            if (l_argument === "useDisplay")
            {
              ll_element.style.display = "none";
            }
          }
        }
      }
    }
  }
  catch (exc)
  {
    myDebugPrint("ElementHide", exc.message);
  }

} // end of ElementHide


function elementHideAll(p_elementList)
{
  try
  {
    if (isNullOrUndefined(p_elementList) === false)
    {
      // myDebugPrint("ElementHideAll", " type: " + (typeof p_elementList) + ", name: " + Object.prototype.toString.call(p_elementList));

      for (let ll_child = 0; ll_child < p_elementList.length; ll_child++)
      {
        // myDebugPrint("Child: ", p_elementList[ll_child].id);
        elementHide(p_elementList[ll_child]);
      }
    }
  }
  catch (exc)
  {
    myDebugPrint("ElementHideAll", exc.message);
  }

} // end of ElementHideAll


function elementShow()
{
  let l_argument = null;
  let l_styleDsp  = "";

  try
  {
    if (arguments.length === 0)
    {
      myDebugPrint("ElementShow", "fehlendes Argument");
    }
    else
    {
      for (const ll_element of arguments)
      {
        if (isNullOrUndefined(ll_element) === false)
        {
          l_styleDsp = ll_element.style.display;
          l_argument = ll_element.getAttribute('data-argDisplay');

          // myDebugPrint("ElementShow", " id: " + ll_element.id + ", display: '" + l_styleDsp + "'");

          if (isNullOrUndefined(l_argument))
          {
            // kein display style gesetzt, es wird das hidden-Attribute genutzt
            if (ll_element.hasAttribute("hidden"))
            {
              ll_element.removeAttribute("hidden");
            }
          }
          else
          {
            // if (l_argument === "useDisplay")
            // {
            // }
            // es wird das display-Attribut genutzt
            ll_element.style.display = "block";
          }
          // l_style = ll_element.style.display;

          // if (l_style === "")
          // {
          //   // kein display style gesetzt, es wird das hidden-Attribute genutzt
          //   if (ll_element.hasAttribute("hidden"))
          //   {
          //     ll_element.removeAttribute("hidden");
          //   }
          // }
          // else
          // {
          //   // es wird das display-Attribut genutzt
          //   ll_element.style.display = "block";
          // }
        }
      }
    }
  }
  catch (exc)
  {
    myDebugPrint("ElementShow", exc.message);
  }

} // end of ElementShow



function getInputControlValue(p_id, p_isNumeric)
{
  let l_element = undefined;
  let l_value = undefined;
  let l_isValid = false;

  try
  {
    l_element = document.getElementById(p_id);

    if (isNullOrUndefined(l_element) === false)
    {
      l_value = l_element.value;

      if (isNullOrUndefined(l_value) === false)
      {
        if (l_value.trim().length > 0)
        {
          if (p_isNumeric)
          {
            if (isFinite(l_value))
            {
              l_isValid = true;
            }
          }
          else
          {
            l_isValid = true;
          }
        }
      }
    }
  }
  catch (exc)
  {
    myDebugPrint("getInputControlValue", exc.message);
  }

  return {
    "IsValid": l_isValid,
    "Value": l_value
  };

} // end of getInputControlValue



function getTextWidth(p_text, p_font)
{
  let l_canvas = undefined;
  let l_context = undefined;
  let l_metrics = undefined;

  try
  {
    // creating an invisble canvas element in memory
    l_canvas = document.createElement("canvas");
    l_context = l_canvas.getContext("2d");

    // setting font characteristics (important: has to be the same format as used in the css)
    l_context.font = p_font;

    // determines the text width
    l_metrics = l_context.measureText(p_text);
  }
  catch (exc)
  {
    myDebugPrint("getTextWidth", exc.message);
  }

  return l_metrics.actualBoundingBoxRight + l_metrics.actualBoundingBoxLeft;

} // end of getTextWidth



function isMobileDevice()
{
  let l_isMobile = false;
  let l_result1 = false;
  let l_result2 = false;
  const l_regex = /Mobi|Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;

  try
  {
    l_result1 = l_regex.test(navigator.userAgent);
    l_result2 = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    l_isMobile = l_result1 && l_result2;

    myDebugPrint("Init", "isMobileDevice: " + l_isMobile + ", (Test 1 regex: " + l_result1 + ", Test 2 maxTouchPoints: " + l_result2 + ")");
  }
  catch (exc)
  {
    myDebugPrint("isMobileDevice", exc.message);
  }

  return l_isMobile;

} // end of isMobileDevice


function initSettingsControls()
{
  let l_element = undefined;
  let l_value = undefined;

  try
  {
    l_element = document.getElementById("idObserverAdress");

    if (isNullOrUndefined(l_element) === false)
    {
      l_element.value = m_cfgGeneric.ObserverLettering;
    }


    l_element = document.getElementById("idObserverLatitude");

    if (isNullOrUndefined(l_element) === false)
    {
      l_element.value = m_cfgGeneric.ObserverLatitude;
    }


    l_element = document.getElementById("idObserverLongitude");

    if (isNullOrUndefined(l_element) === false)
    {
      l_element.value = m_cfgGeneric.ObserverLongitude;
    }


    if (isNullOrUndefined(m_selectFontSizeLabel) === false)
    {
      l_value = cssVariableGet('--helioFontSizeLabels');

      // console.log(l_value);

      if (l_value.length > 0)
      {
        m_selectFontSizeLabel.value = l_value;
      }
    }


    if (isNullOrUndefined(m_selectFontSizeTextFields) === false)
    {
      l_value = cssVariableGet('--helioFontSizeTextfields');

      // console.log(l_value);

      if (l_value.length > 0)
      {
        m_selectFontSizeTextFields.value = l_value;
      }
    }


    if (isNullOrUndefined(m_selectFontSizeDayList) === false)
    {
      l_value = cssVariableGet('--fontSizeDayList');

      // console.log(l_value);

      if (l_value.length > 0)
      {
        m_selectFontSizeDayList.value = l_value;
      }
    }
  }
  catch (exc)
  {
    myDebugPrint("initSettingsControls", exc.message);
  }

} // end of initSettingsControls


function initSetDateTimeControls()
{
  let l_options = new Array();
  let l_ts = new Date();

  try
  {
    // default is the 20th century
    if (isNullOrUndefined(m_crtlTsMillenium) === false)
    {
      m_crtlTsMillenium.value = 20;

      m_crtlTsMillenium.addEventListener("change", onTsSetDateAndTimeChanged_Event, true);
    }

    // valid values are 0 to 99 for the century
    if (isNullOrUndefined(m_crtlTsCentury) === false)
    {
      l_options = new Array();

      for (let l_year = 0; l_year < 100; l_year += 1)
      {
        l_options.push('<option value="' + l_year + '">' + l_year.toString().padStart(2, '0') + '</option>');
      }

      m_crtlTsCentury.innerHTML = l_options.join('\n');

      // the actual year is the default value
      m_crtlTsCentury.value = l_ts.getFullYear().toString().slice(-2);

      m_crtlTsCentury.addEventListener("change", onTsSetDateAndTimeChanged_Event, true);
    }


    // the actual month is the default value
    if (isNullOrUndefined(m_crtlTsMonth) === false)
    {
      m_crtlTsMonth.value = l_ts.getMonth() + 1; // start index is 0 (Januar)

      m_crtlTsMonth.addEventListener("change", onTsSetDateAndTimeChanged_Event, true);
    }


    // valid values are 1 to 31 for the days
    if (isNullOrUndefined(m_crtlTsDay) === false)
    {
      l_options = new Array();

      for (let l_day = 1; l_day < 32; l_day += 1)
      {
        l_options.push('<option value="' + l_day + '">' + l_day + '</option>');
      }

      m_crtlTsDay.innerHTML = l_options.join('\n');

      // the actual day is the default value
      m_crtlTsDay.value = l_ts.getDate();

      m_crtlTsDay.addEventListener("change", onTsSetDateAndTimeChanged_Event, true);
    }


    // valid values are 0 to 23 for the hours
    if (isNullOrUndefined(m_crtlTsHour) === false)
    {
      l_options = new Array();

      for (let l_hour = 0; l_hour < 24; l_hour += 1)
      {
        l_options.push('<option value="' + l_hour + '">' + l_hour.toString().padStart(2, '0') + '</option>');
      }

      m_crtlTsHour.innerHTML = l_options.join('\n');

      // the actual hour is the default value
      m_crtlTsHour.value = l_ts.getHours();

      m_crtlTsHour.addEventListener("change", onTsSetDateAndTimeChanged_Event, true);
    }


    // valid values are 0 to 59 for the minutes
    if (isNullOrUndefined(m_crtlTsMinute) === false)
    {
      l_options = new Array();

      for (let l_minute = 0; l_minute < 60; l_minute += 1)
      {
        l_options.push('<option value="' + l_minute + '">' + l_minute.toString().padStart(2, '0') + '</option>');
      }

      m_crtlTsMinute.innerHTML = l_options.join('\n');

      // the actual minute is the default value
      m_crtlTsMinute.value = l_ts.getMinutes();

      m_crtlTsMinute.addEventListener("change", onTsSetDateAndTimeChanged_Event, true);
    }
  }
  catch (exc)
  {
    myDebugPrint("initSetDateTimeControls", exc.message);
  }

} // end of initSetDateTimeControls



// --- event handler ------------------------------------------------------

function onTabButton_Click(element)
{
  let l_argument    = null;
  let l_selectedTab = null;
  let l_element     = undefined;
  let l_value       = undefined;

  try
  {
    // determine the assigned tab page
    l_argument = element.getAttribute('data-arg1');

    if (isNullOrUndefined(l_argument))
    {
      myDebugPrint("onTabButton_Click", "Attribut data-arg1 ist null oder undefined");
    }
    else
    {
      // myDebugPrint("onTabButton_Click", "ButtonId: " + element.id + ", data-arg1: " + l_argument);

      m_svgContent = SvgContent.SVG_NONE; // default

      l_selectedTab = document.getElementById(l_argument);

      if (isNullOrUndefined(l_selectedTab) === false)
      {
        m_selectedTabPage = element.getAttribute('data-arg2'); // for convenience

        // setting the attributes for all link buttons
        for (let ll_index = 0; ll_index < m_tabButtonList.length; ll_index++)
        {
          m_tabButtonList[ll_index].style.backgroundColor = m_cfgGeneric.ColorNavButtonBackgroundIdle;
          m_tabButtonList[ll_index].style.color = m_cfgGeneric.ColorNavButtonForegroundIdle;
        }

        // make all panels invisble
        for (let ll_index = 0; ll_index < m_tabPanelList.length; ll_index++)
        {
          elementHide(m_tabPanelList[ll_index]);
        }


        // make selected panel visible
        elementShow(l_selectedTab);

        // settin the color of the selected button
        element.style.backgroundColor = m_cfgGeneric.ColorNavButtonBackgroundActive;
        element.style.color = m_cfgGeneric.ColorNavButtonForegroundActive;

        if (element.id === "IdTab-1")
        {
          m_svgContent = SvgContent.SVG_HELIO;
          m_lastRedrawCount = 0;

          // showing the toolbox with its function buttons
          elementShow(m_containerFunctionBtns);

          // hide planet position table for the geocentric view
          elementHide(m_innerGeoPlanetPosDiv);

          // show the next update indicator
          m_divUpdateIndicatorMain.style.display = 'flex';

          // set background color
          cssVariableSet('--svgDwg-backgroundColor', m_cfgHelio.ColorDrawingBackground);

          // drawing the heliocentric solar system
          recalculateAndRedrawSolarSystemHelio(true, true, true);
        }

        else if (element.id === "IdTab-2")
        {
          m_svgContent = SvgContent.SVG_GEO;
          m_lastRedrawCount = 0;

          // hiding the toolbox with its function buttons
          elementHide(m_containerFunctionBtns);

          // if the zodiac is shown a small planet position table is shown on the upper left side
          // m_innerGeoPlanetPosDiv.style.display = 'flex';
          if (m_cfgHelio.ShowZodiac)
          {
            elementShow(m_innerGeoPlanetPosDiv);
          }

          // show the next update indicator
          m_divUpdateIndicatorMain.style.display = 'flex';

          if (m_isHelioSettingsShown)
          {
            // if the helio setting were still visible
            m_isHelioSettingsShown = false;

            elementHideAll(m_helioSettingsChildList);
            elementShow(m_controlLabelDate, m_controlLabelHint);
          }

          // drawing the geocentric solar system
          recalculateAndRedrawSolarSystemGeo(true, true);
        }

        else if (element.id === "IdTab-3")
        {
          m_svgContent = SvgContent.SVG_TOPO;
          m_lastRedrawCount = 0;

          if (m_isHelioSettingsShown)
          {
            // if the helio setting were still visible
            m_isHelioSettingsShown = false;

            elementHideAll(m_helioSettingsChildList);
            elementShow(m_controlLabelDate, m_controlLabelHint);
          }

          // hiding the toolbox with its function buttons
          elementHide(m_containerFunctionBtns);

          // hiding the planet position table for the geocentric view
          elementHide(m_innerGeoPlanetPosDiv);

          // show the next update indicator
          m_divUpdateIndicatorMain.style.display = 'flex';

          // setting the background color
          cssVariableSet('--svgDwg-backgroundColor', m_cfgTopo.ColorDrawingBackground);

          // drawing the topocentric solar system
          recalculateAndRedrawSolarSystemTopo(true, true, true);
        }


        // scroll the to actual day in the daylist
        if (element.id === "IdTab-4")
        {
          l_element = document.getElementById('idElementToday');

          if (isNullOrUndefined(l_element) === false)
          {
            l_element.scrollIntoView({ behavior: 'smooth' });
          }
        }


        // check, if the planet positions table are shown in the info tab
        if (element.id === "IdTab-5")
        {
          l_value = m_crtlSelInfoItem.value;

          if (isNullOrUndefined(l_value) === false)
          {
            if (l_value.startsWith("Pos"))
            {
              m_containerInfoInner.style.display = 'block';
              m_infoIndicatorShown = true;
              setDateLabelInfoPage();
            }
            else
            {
              m_containerInfoInner.style.display = 'none';
            }
          }
        }
      }
    }
  }
  catch (exc)
  {
      myDebugPrint("onTabButton_Click", exc.message);
  }

} // end of onTabButton_Click


// function onTabButton_MouseOver(element)
// {
//   let l_clickedTab = null;
//   let l_argument = null;

//   try
//   {
//     // console.log(element.id);
//     // element.style.backgroundColor = "lightsteelblue";
//   }
//   catch (exc)
//   {
//     myDebugPrint("onTabButton_MouseOver", exc.message);
//   }

// } // end of onTabButton_MouseOver


// hide or show the controls for selecting a date or a timespan
function onDateLabel_Click(elelement)
{
  if (IsElementVisible(m_crtlSelTimeMode))
  {
    elementHide(m_containerTsControls, m_containerButtonForthBack, m_crtlSelTimeMode, m_ctrlAutoRapeat);
    m_ctrlAutoRapeat.checked = false;

    // set color of the date lable
    cssVariableSet('--helio-colorLabelDate', m_cfgHelio.ColorDateLabelDefault);

    // reset timestamp to the acual date and time
    m_localTimeStamp = new Date();
    m_isTimestampNow = true;

    // recalcualte the positions at noon
    calculatePolarAngleAtNoonTime();

    // redraw the solar system
    // always recalculate the topocentric body positions because they are used in the other views, too
    recalculateAndRedrawSolarSystemTopo(true, false, false);

    if (m_svgContent === SvgContent.SVG_HELIO)
    {
      recalculateAndRedrawSolarSystemHelio(true, true, true);
    }
    else if (m_svgContent === SvgContent.SVG_GEO)
    {
      recalculateAndRedrawSolarSystemGeo(true, true);
    }
    else if (m_svgContent === SvgContent.SVG_TOPO)
    {
      recalculateAndRedrawSolarSystemTopo(false, true, true);
    }
  }
  else
  {
    elementShow(m_containerButtonForthBack, m_crtlSelTimeMode, m_ctrlAutoRapeat);
    m_ctrlAutoRapeat.checked = false;

    m_crtlSelTimeMode.value = "1"; // set value to the first item

    // disable automatic update
    m_isTimestampNow = false;
    m_controlLabelHint.innerHTML = "";

    // setting the color of the date label
    cssVariableSet('--helio-colorLabelDate', m_cfgHelio.ColorDateLabelManual);
  }

  myDebugPrint("onDateLabel_Click", " m_containerTsControls, display: " + m_containerTsControls.style.display);
}



// event handler for the function buttons in the heliocentric view
function onHelioFunctionButton_Click(element)
{
  let l_element = null;
  let l_argument   = null;
  let l_redraw = false;
  let l_tmpValue = undefined;

  try
  {
    // determine the desired function
    l_argument = element.getAttribute('data-arg1');

    if (isNullOrUndefined(l_argument))
    {
      myDebugPrint("onHelioFunctionButton_Click", "data-arg1 ist null oder undefined");
      return;
    }


    switch (l_argument)
    {
      case "CmdSettings":

        if (m_isHelioSettingsShown === false)
        {
          m_isHelioSettingsShown = true;

          elementHideAll(m_helioSettingsChildList);
          elementShow(m_controlSelSettingsItemHelio, m_controlSelHelioPlanet);

          // show the next update indicator
          m_divUpdateIndicatorMain.style.display = 'none';

          // Always setting the item in the selection box for the helio settings to the "last planet shown"
          m_controlSelSettingsItemHelio.value = "ItemPlanetHelio";

          // setting the value to the "last planet shown", too
          if (isNullOrUndefined(m_controlSelHelioPlanet) === false)
          {
            m_controlSelHelioPlanet.value = m_cfgHelio.LastPlanetShownHelio;
          }

          // setting the value to the "last planet shown", too
          if (isNullOrUndefined(m_controlSelGeoPlanet) === false)
          {
            m_controlSelGeoPlanet.value = m_cfgGeo.LastPlanetShownGeo;
          }
        }
        else
        {
          m_isHelioSettingsShown = false;

          elementHideAll(m_helioSettingsChildList);
          elementShow(m_controlLabelDate, m_controlLabelHint);

          // show the next update indicator
          m_divUpdateIndicatorMain.style.display = 'flex';

          // save settings in the local storage
          userSettingsSave(false);
        }

        break;

      case "CmdResetToSaved":

        m_phiDegRotAxisX        = helioUserSettings["idHelioRotX"].LastSaved;
        m_phiDegRotAxisY        = helioUserSettings["idHelioRotY"].LastSaved;
        m_phiDegRotAxisZ        = helioUserSettings["idHelioRotZ"].LastSaved;
        m_translationHorizontal = helioUserSettings["idHelioOffsetX"].LastSaved;
        m_translationVertical   = helioUserSettings["idHelioOffsetY"].LastSaved;
        m_drawingMarginLR       = helioUserSettings["idHelioMarginLR"].LastSaved;
        m_drawingMarginTB       = helioUserSettings["idHelioMarginTB"].LastSaved;
        m_moonOrbitScaleFactor  = helioUserSettings["idMoonOrbitFactor"].LastSaved;
        m_outerPlanetSpacing    = helioUserSettings["idOuterPlanetSpacing"].LastSaved;
        m_outerPlanetDistHelio  = helioUserSettings["idOuterPlanetDistHelio"].LastSaved;
        m_outerPlanetDistGeo    = helioUserSettings["idOuterPlanetDistGeo"].LastSaved;
        l_redraw = true;

        break;

      case "CmdResetToDefault":

        m_phiDegRotAxisX        = helioUserSettings["idHelioRotX"].Default;
        m_phiDegRotAxisY        = helioUserSettings["idHelioRotY"].Default;
        m_phiDegRotAxisZ        = helioUserSettings["idHelioRotZ"].Default;
        m_translationHorizontal = helioUserSettings["idHelioOffsetX"].Default;
        m_translationVertical   = helioUserSettings["idHelioOffsetY"].Default;
        m_drawingMarginLR       = helioUserSettings["idHelioMarginLR"].Default;
        m_drawingMarginTB       = helioUserSettings["idHelioMarginTB"].Default;
        m_moonOrbitScaleFactor  = helioUserSettings["idMoonOrbitFactor"].Default;
        m_outerPlanetSpacing    = helioUserSettings["idOuterPlanetSpacing"].Default;
        m_outerPlanetDistHelio  = helioUserSettings["idOuterPlanetDistHelio"].Default;
        m_outerPlanetDistGeo    = helioUserSettings["idOuterPlanetDistGeo"].Default;
        l_redraw = true;

        break;

      case "CmdTopView":

        m_phiDegRotAxisX        = helioUserSettings["idHelioRotX"].TopView;
        m_phiDegRotAxisY        = helioUserSettings["idHelioRotY"].TopView;
        m_phiDegRotAxisZ        = helioUserSettings["idHelioRotZ"].TopView;
        m_translationHorizontal = helioUserSettings["idHelioOffsetX"].TopView;
        m_translationVertical   = helioUserSettings["idHelioOffsetY"].TopView;
        m_drawingMarginLR       = helioUserSettings["idHelioMarginLR"].TopView;
        m_drawingMarginTB       = helioUserSettings["idHelioMarginTB"].TopView;
        m_moonOrbitScaleFactor  = helioUserSettings["idMoonOrbitFactor"].TopView;
        m_outerPlanetSpacing    = helioUserSettings["idOuterPlanetSpacing"].TopView;
        m_outerPlanetDistHelio  = helioUserSettings["idOuterPlanetDistHelio"].TopView;
        m_outerPlanetDistGeo    = helioUserSettings["idOuterPlanetDistGeo"].TopView;
        l_redraw = true;

        break;

      case "CmdSideView":

        m_phiDegRotAxisX        = helioUserSettings["idHelioRotX"].SideView;
        m_phiDegRotAxisY        = helioUserSettings["idHelioRotY"].SideView;
        m_phiDegRotAxisZ        = helioUserSettings["idHelioRotZ"].SideView;
        m_translationHorizontal = helioUserSettings["idHelioOffsetX"].SideView;
        m_translationVertical   = helioUserSettings["idHelioOffsetY"].SideView;
        m_drawingMarginLR       = helioUserSettings["idHelioMarginLR"].SideView;
        m_drawingMarginTB       = helioUserSettings["idHelioMarginTB"].SideView;
        m_moonOrbitScaleFactor  = helioUserSettings["idMoonOrbitFactor"].SideView;
        m_outerPlanetSpacing    = helioUserSettings["idOuterPlanetSpacing"].SideView;
        m_outerPlanetDistHelio  = helioUserSettings["idOuterPlanetDistHelio"].SideView;
        m_outerPlanetDistGeo    = helioUserSettings["idOuterPlanetDistGeo"].SideView;
        l_redraw = true;

        break;

      case "CmdShowZodiac":

        if (m_cfgHelio.ShowZodiac)
        {
          m_cfgHelio.ShowZodiac = false;
        }
        else
        {
          m_cfgHelio.ShowZodiac = true;
        }
        l_redraw = true;
        userSettingsSave(false);
        break;

      case "CmdShowPolar":

        if (m_cfgHelio.ShowPolarAngleLines)
        {
          m_cfgHelio.ShowPolarAngleLines = false;
        }
        else
        {
          m_cfgHelio.ShowPolarAngleLines = true;
        }
        l_redraw = true;
        userSettingsSave(false);
        break;

      case "CmdShowScaleOfDegrees":

        if ((m_cfgHelio.ShowZodiacScaleOfDegree === false) && (m_cfgHelio.ShowOneDegreeTickMarksToo === false))
        {
          m_cfgHelio.ShowZodiacScaleOfDegree = true;
        }
        else if ((m_cfgHelio.ShowZodiacScaleOfDegree) && (m_cfgHelio.ShowOneDegreeTickMarksToo === false))
        {
          m_cfgHelio.ShowOneDegreeTickMarksToo = true;
        }
        else
        {
          m_cfgHelio.ShowZodiacScaleOfDegree = false;
          m_cfgHelio.ShowOneDegreeTickMarksToo = false;
        }
        l_redraw = true;
        break;
    }

    // if setting panel is shown, reset the actual value, too
    if (m_isHelioSettingsShown)
    {
      if (isNullOrUndefined(m_selHelioSettingItemId) === false)
      {
        if (m_selHelioSettingItemId.trim().length != 0)
        {
          if ((m_selHelioSettingItemId != "ItemPlanetHelio") && (m_selHelioSettingItemId != "idZodiacTropicSideric") && (m_selHelioSettingItemId.startsWith("idColor") === false))
          {
            assignMinMaxStep(m_selHelioSettingItemId);
          }
        }
      }
    }

    // redraw the solar system, if required
    if (l_redraw)
    {

      // always recalculate the topocentric body positions because they are used in the other views, too
      recalculateAndRedrawSolarSystemTopo(true, false, false);

      if (m_svgContent === SvgContent.SVG_HELIO)
      {
        recalculateAndRedrawSolarSystemHelio(true, true, false);
      }
      else if (m_svgContent === SvgContent.SVG_GEO)
      {
        recalculateAndRedrawSolarSystemGeo(true, true);
      }
    }
  }
  catch (exc)
  {
    myDebugPrint("onHelioFunctionButton_Click", exc.message);
  }

} // end of onHelioFunctionButton_Click



// event handler for the selection box for the heliocentric settings items
function onHelioSelectedSettingsItem_Change()
{
  let l_assignMinMax = true;

  try
  {
    if (isNullOrUndefined(m_controlSelSettingsItemHelio) === false)
    {
      // the value attributes are identical to the keys in the helioUserSettings object from the configuration
      m_selHelioSettingItemId = m_controlSelSettingsItemHelio.value;

      if (m_selHelioSettingItemId === "ItemPlanetHelio")
      {
        elementHide(m_containerNumUpDownHelio, m_containerSliderHelio, m_controlSelZodiacMode, m_controlSelShowZodiac, m_controlSelShowPolar, m_crtlInputColor, m_controlSelGeoPlanet);
        elementShow(m_controlSelHelioPlanet);
        l_assignMinMax = false;
      }

      else if (m_selHelioSettingItemId === "ItemPlanetGeo")
      {
        elementHide(m_containerNumUpDownHelio, m_containerSliderHelio, m_controlSelZodiacMode, m_controlSelShowZodiac, m_controlSelShowPolar, m_crtlInputColor, m_controlSelHelioPlanet);
        elementShow(m_controlSelGeoPlanet);
        l_assignMinMax = false;
      }

      else if (m_selHelioSettingItemId === "idZodiacTropicSideric")
      {
        elementHide(m_containerNumUpDownHelio, m_containerSliderHelio, m_controlSelHelioPlanet, m_controlSelGeoPlanet, m_controlSelShowZodiac, m_controlSelShowPolar, m_crtlInputColor);
        elementShow(m_controlSelZodiacMode);
        l_assignMinMax = false;
      }

      else if (m_selHelioSettingItemId.startsWith("idColor"))
      {
        elementHide(m_containerNumUpDownHelio, m_containerSliderHelio, m_controlSelHelioPlanet, m_controlSelGeoPlanet, m_controlSelZodiacMode, m_controlSelShowZodiac, m_controlSelShowPolar);
        elementShow(m_crtlInputColor);
        l_assignMinMax = false;

        if (m_selHelioSettingItemId === "idColorBackgroundHelio")
        {
          m_crtlInputColor.value = m_cfgHelio.ColorDrawingBackground;
        }

        else if (m_selHelioSettingItemId === "idColorZodiacHelio")
        {
          m_crtlInputColor.value = m_cfgHelio.ColorZodiac;
        }

        else if (m_selHelioSettingItemId === "idColorPolarLinesHelio")
        {
          m_crtlInputColor.value = m_cfgHelio.ColorPolarAngleLine;
        }

        else if (m_selHelioSettingItemId === "idColorPlanetOrbitHelio")
        {
          m_crtlInputColor.value = m_cfgHelio.ColorPlanetOrbit;
        }
      }

      else
      {
        elementHide(m_controlSelHelioPlanet, m_controlSelGeoPlanet, m_controlSelZodiacMode, m_controlSelShowZodiac, m_controlSelShowPolar, m_crtlInputColor);

        if (m_usedEditControl === m_editControls.CRTL_SLIDER)
        {
          elementShow(m_containerSliderHelio);
        }
        else
        {
          elementShow(m_containerNumUpDownHelio);
        }

        const l_ctrlWidth = m_controlSelSettingsItemHelio.getBoundingClientRect().width;
        const l_newWidth = window.innerWidth - l_ctrlWidth - 100;
        m_controlSliderHelio.style.width = l_newWidth + 'px';
        // m_controlSliderHelio.style.width = '150px';
        // l_assignMinMax = true;
      }

      // myDebugPrint("onSelectedSettingsItem_Change", "Selected cfg-Item: " + m_selHelioSettingItemId);

      if (l_assignMinMax)
      {
        // we can use the m_selHelioSettingItemId directly, because they correspond to the kays in the helioUserSettings object
        assignMinMaxStep(m_selHelioSettingItemId);
      }
    }
  }
  catch (exc)
  {
    myDebugPrint("onSelectedSettingsItem_Change", exc.message);
  }

} // end of onSelectedSettingsItem_Change


function onSelectedTimeMode_Change()
{
  let l_value = "";

  try
  {
    if (isNullOrUndefined(m_crtlSelTimeMode) === false)
    {
      l_value = m_crtlSelTimeMode.value;

      myDebugPrint("onSelectedTimeMode_Change", l_value);

      if (l_value === "1")
      {
        elementHide(m_containerTsControls);
        elementShow(m_containerButtonForthBack, m_ctrlAutoRapeat);
      }
      else if (l_value === "2")
      {
        elementHide(m_containerButtonForthBack, m_ctrlAutoRapeat);
        elementShow(m_containerTsControls);
      }

      m_ctrlAutoRapeat.checked = false;
    }
  }
  catch (exc)
  {
    myDebugPrint("onSelectedTimeMode_Change", exc.message);
  }

} // end of onSelectedTimeMode_Change



function onSelectedPlanetHelio_Change()
{
  try
  {
    if (isNullOrUndefined(m_controlSelHelioPlanet) === false)
    {
      // myDebugPrint("onSelectedPlanetHelio_Change",  m_controlHelioSelPlanet.value);

      m_cfgHelio.LastPlanetShownHelio = m_controlSelHelioPlanet.value;
      recalculateAndRedrawSolarSystemHelio(true, true, false);
    }
  }
  catch (exc)
  {
    myDebugPrint("onSelectedPlanetHelio_Change", exc.message);
  }

} // end of onSelectedPlanetHelio_Change


function onSelectedPlanetGeo_Change()
{
  try
  {
    if (isNullOrUndefined(m_controlSelGeoPlanet) === false)
    {
      // myDebugPrint("onSelectedPlanetGeo_Change",  m_controlHelioSelPlanet.value);

      m_cfgGeo.LastPlanetShownGeo = m_controlSelGeoPlanet.value;

      if (m_svgContent === SvgContent.SVG_GEO)
      {
        recalculateAndRedrawSolarSystemGeo(true, true);
      }
    }
  }
  catch (exc)
  {
    myDebugPrint("onSelectedPlanetGeo_Change", exc.message);
  }

} // end of onSelectedPlanetGeo_Change



// event handler for idSelectZodiacMode, idSelectShowZodiac and idSelectShowPolar
function onSelectHelioSettings_Change(event)
{
  let l_eventTargetId = undefined;

  try
  {
    l_eventTargetId = event.target.id;
    // myDebugPrint("onSelectHelioSettings_Change", "targetId: " + l_eventTargetId);

    if (isNullOrUndefined(l_eventTargetId) === false)
    {
      if (l_eventTargetId === m_controlSelZodiacMode.id)
      {
        m_cfgHelio.IsZodiacTropical = (m_controlSelZodiacMode.value === "1") ? true : false;
        recalculateAndRedrawSolarSystemHelio(false, false, false);
      }
      else if (l_eventTargetId === m_controlSelShowZodiac.id)
      {
        m_cfgHelio.ShowZodiac = (m_controlSelShowZodiac.value === "1") ? true : false;
      }
      else if (l_eventTargetId === m_controlSelShowPolar.id)
      {
        m_cfgHelio.ShowPolarAngleLines = (m_controlSelShowPolar.value === "1") ? true : false;
      }
    }
  }
  catch (exc)
  {
    myDebugPrint("onSelectHelioSettings_Change", exc.message);
  }

} // end of onSelectHelioSettings_Change


// event handler for choosing the edit control for the helio settings
function onSelectedEditControl_Change(event)
{
  try
  {
    m_usedEditControl = Number(m_selectUsedEditControl.value);
  }
  catch (exc)
  {
    myDebugPrint("onSelectedEditControl_Change", exc.message);
  }

} // end of onSelectedEditControl_Change




// event handler for the NumUpDown-Input Elemente in the heliocentric settings
function onNumUpDownHelioSettings_Event(event)
{
  let l_value = 0;
  let l_valueMin = 0;
  let l_valueMax = 0;
  let l_redraw = false;
  let l_recalcPositions = false;
  let l_largeStep = 1.0;

  try
  {
    // console.log(event);
    event.preventDefault();

    if (event.command === "--increment")
    {
      m_controlNumUpDownHelio.stepUp();
    }
    else if (event.command === "--decrement")
    {
      m_controlNumUpDownHelio.stepDown();
    }
    else if (event.type === "change")
    {
      console.log("changed event");
    }
    else if (event.command === "--incrementLarge")
    {
      if (helioUserSettings.hasOwnProperty(m_selHelioSettingItemId))
      {
        l_largeStep = helioUserSettings[m_selHelioSettingItemId].LargeStep;
      }
    }
    else if (event.command === "--decrementLarge")
    {
      if (helioUserSettings.hasOwnProperty(m_selHelioSettingItemId))
      {
        l_largeStep = -helioUserSettings[m_selHelioSettingItemId].LargeStep;
      }
    }


    // setting the belonging varables
    l_value    = Number(m_controlNumUpDownHelio.value);
    l_valueMin = Number(m_controlNumUpDownHelio.min);
    l_valueMax = Number(m_controlNumUpDownHelio.max);


    if ((isNaN(l_value) === false) && l_value != undefined)
    {
      // console.log("value: " + l_value);

      // if l_largeStep != 1 we use l_largeStep for incrementing or decrementing the actual value, first
      if (l_largeStep != 1.0)
      {
        l_value += l_largeStep;
        m_controlNumUpDownHelio.value = l_value;
      }

      if (l_value < l_valueMin)
      {
        myDebugPrint("onNumUpDownHelioSettings_Event", " Wert '" + l_value + "' ist außerhalb des Gültigkeitsbereiches: " + l_valueMin + "/" + l_valueMax);
        l_value = l_valueMin;
        m_controlNumUpDownHelio.value = l_value;
      }
      else if (l_value > l_valueMax)
      {
        myDebugPrint("onNumUpDownHelioSettings_Event", " Wert '" + l_value + "' ist außerhalb des Gültigkeitsbereiches: " + l_valueMin + "/" + l_valueMax);
        l_value = l_valueMax;
        m_controlNumUpDownHelio.value = l_value;
      }

      switch (m_selHelioSettingItemId)
      {
        case "idHelioRotX":
          m_phiDegRotAxisX = l_value;
          l_redraw = true;
          break;

        case "idHelioRotY":
          m_phiDegRotAxisY = l_value;
          l_redraw = true;
          break;

        case "idHelioRotZ":
          m_phiDegRotAxisZ = l_value;
          l_redraw = true;
          break;

        case "idHelioOffsetX":
          m_translationHorizontal = l_value;
          l_redraw = true;
          break;

        case "idHelioOffsetY":
          m_translationVertical = l_value;
          l_redraw = true;
          break;

        case "idHelioMarginLR":
          m_drawingMarginLR = l_value;
          l_redraw = true;
          break;

        case "idHelioMarginTB":
          m_drawingMarginTB = l_value;
          l_redraw = true;
          break;

        case "idMoonOrbitFactor":
          m_moonOrbitScaleFactor = l_value;
          l_redraw = true;
          break;

        case "idOuterPlanetSpacing":
          m_outerPlanetSpacing = l_value;
          l_redraw = true;
          l_recalcPositions = true;
          break;

        case "idOuterPlanetDistHelio":
          m_outerPlanetDistHelio = l_value;
          l_redraw = true;
          l_recalcPositions = true;
          break;

        case "idOuterPlanetDistGeo":
          m_outerPlanetDistGeo = l_value;
          l_redraw = false;
          l_recalcPositions = false;
          break;

        case "idObserverLineLen":
          m_cfgHelio.ViewDirectionLineLength = l_value;
          getDrawingObserverViewDirectionLine(true, true);
          l_redraw = false;
          break;

        case "idViewportHeight":
          m_viewPortHeightSVG = l_value;
          // assign directly in order to view the changes immediately
          cssVariableSet('--helio-innerGridSvgHeight', m_viewPortHeightSVG.toString() + "vh");
         break;

        default:
          myDebugPrint("onNumUpDownHelioSettings_Event", "Der Key: " + m_selHelioSettingItemId + " existiert nicht in helioUserSettings");
          break;
      }

      if (l_redraw)  // System neu zeichnen
      {
        recalculateAndRedrawSolarSystemHelio(l_recalcPositions, true, false);
      }
    }
  }
  catch (exc)
  {
      myDebugPrint("onNumUpDownHelioSettings_Event", exc.message);
  }

} // end of onNumUpDownHelioSettings_Event


function onSliderHelioSettings_Change(event)
{
  let l_value = 0;
  let l_valueMin = 0;
  let l_valueMax = 0;
  let l_redraw = false;
  let l_recalcPositions = false;

  try
  {
    event.preventDefault();

    // setting the belonging varables
    l_value    = Number(m_controlSliderHelio.value);
    l_valueMin = Number(m_controlSliderHelio.min);
    l_valueMax = Number(m_controlSliderHelio.max);

    if ((isNaN(l_value) === false) && l_value != undefined)
    {
      if (l_value < l_valueMin)
      {
        myDebugPrint("onSliderHelioSettings_Change", " Wert '" + l_value + "' ist außerhalb des Gültigkeitsbereiches: " + l_valueMin + "/" + l_valueMax);
        l_value = l_valueMin;
        m_controlNumUpDownHelio.value = l_value;
      }
      else if (l_value > l_valueMax)
      {
        myDebugPrint("onSliderHelioSettings_Change", " Wert '" + l_value + "' ist außerhalb des Gültigkeitsbereiches: " + l_valueMin + "/" + l_valueMax);
        l_value = l_valueMax;
        m_controlNumUpDownHelio.value = l_value;
      }

      m_controlSliderValueLabel.textContent = l_value;


      switch (m_selHelioSettingItemId)
      {
        case "idHelioRotX":
          m_phiDegRotAxisX = l_value;
          l_redraw = true;
          break;

        case "idHelioRotY":
          m_phiDegRotAxisY = l_value;
          l_redraw = true;
          break;

        case "idHelioRotZ":
          m_phiDegRotAxisZ = l_value;
          l_redraw = true;
          break;

        case "idHelioOffsetX":
          m_translationHorizontal = l_value;
          l_redraw = true;
          break;

        case "idHelioOffsetY":
          m_translationVertical = l_value;
          l_redraw = true;
          break;

        case "idHelioMarginLR":
          m_drawingMarginLR = l_value;
          l_redraw = true;
          break;

        case "idHelioMarginTB":
          m_drawingMarginTB = l_value;
          l_redraw = true;
          break;

        case "idMoonOrbitFactor":
          m_moonOrbitScaleFactor = l_value;
          l_redraw = true;
          break;

        case "idOuterPlanetSpacing":
          m_outerPlanetSpacing = l_value;
          l_redraw = true;
          l_recalcPositions = true;
          break;

        case "idOuterPlanetDistHelio":
          m_outerPlanetDistHelio = l_value;
          l_redraw = true;
          l_recalcPositions = true;
          break;

        case "idOuterPlanetDistGeo":
          m_outerPlanetDistGeo = l_value;
          l_redraw = false;
          l_recalcPositions = false;
          break;

        case "idObserverLineLen":
          m_cfgHelio.ViewDirectionLineLength = l_value;
          getDrawingObserverViewDirectionLine(true, true);
          l_redraw = false;
          break;

        case "idViewportHeight":
          m_viewPortHeightSVG = l_value;
          // assign directly in order to view the changes immediately
          cssVariableSet('--helio-innerGridSvgHeight', m_viewPortHeightSVG.toString() + "vh");
         break;

        default:
          myDebugPrint("onSliderHelioSettings_Change", "Der Key: " + m_selHelioSettingItemId + " existiert nicht in helioUserSettings");
          break;
      }

      if (l_redraw)  // System neu zeichnen
      {
        recalculateAndRedrawSolarSystemHelio(l_recalcPositions, true, false);
      }
    }
  }
  catch (exc)
  {
      myDebugPrint("onNumUpDownSettings_Event", exc.message);
  }

} // end of onSliderHelioSettings_Change



// event handler for the NumUpDown-Input elements in the settings
function onNumUpDownSettings_Event(event)
{
  let l_value = 0;
  let l_valueMin = 0;
  let l_valueMax = 0;
  let l_eventTargetId = undefined;

  try
  {
    // console.log(event);
    event.preventDefault();
    l_eventTargetId = event.target.id;

    if (event.command === "--increment")
    {
      m_controlNumUpDownSettings.stepUp();
    }
    else if (event.command === "--decrement")
    {
      m_controlNumUpDownSettings.stepDown();
    }
    else if (event.type === "change")
    {
      console.log("changed event");
    }


    // setting the belonging varables
    l_value    = Number(m_controlNumUpDownSettings.value);
    l_valueMin = Number(m_controlNumUpDownSettings.min);
    l_valueMax = Number(m_controlNumUpDownSettings.max);


    if ((isNaN(l_value) === false) && l_value != undefined)
    {
      // console.log("value: " + l_value);

      if (l_value < l_valueMin)
      {
        myDebugPrint("onNumUpDownSettings_Event", " Wert '" + l_value + "' ist außerhalb des Gültigkeitsbereiches: " + l_valueMin + "/" + l_valueMax);
        l_value = l_valueMin;
        m_controlNumUpDownSettings.value = l_value;
      }
      else if (l_value > l_valueMax)
      {
        myDebugPrint("onNumUpDownSettings_Event", " Wert '" + l_value + "' ist außerhalb des Gültigkeitsbereiches: " + l_valueMin + "/" + l_valueMax);
        l_value = l_valueMax;
        m_controlNumUpDownSettings.value = l_value;
      }
    }
  }
  catch (exc)
  {
      myDebugPrint("onNumUpDownSettings_Event", exc.message);
  }

} // end of onNumUpDownSettings_Event


function onButtonTopoSettings_Click(element)
{
  let l_argument = null;

  try
  {
    if (m_isTopoSettingsShown === false)
    {
      m_isTopoSettingsShown = true;

      elementHideAll(m_helioSettingsChildList);
      elementShow(m_controlSelSettingsItemTopo, m_crtlInputColor);

      // setting the selection box to its firs entry
      m_controlSelSettingsItemTopo.value = "ItemBackgroundTopo";

      // setting the color of the color chooser field to the actual background color
      if (isNullOrUndefined(m_crtlInputColor) === false)
      {
        m_crtlInputColor.value = m_cfgTopo.ColorDrawingBackground;
      }
    }
    else
    {
      m_isTopoSettingsShown = false;

      elementHideAll(m_helioSettingsChildList);
      elementShow(m_controlLabelDate, m_controlLabelHint);

      // save settings in the local storage
      userSettingsSave(false);
    }
  }
  catch (exc)
  {
      myDebugPrint("onButtonTopoSettings_Click", exc.message);
  }

} // end of onButtonTopoSettings_Click



// event handler for the selection box of the heliocentric setting items
function onTopoSelectedSettingsItem_Change()
{
  let l_selectedItem = "";

  try
  {
    if (isNullOrUndefined(m_controlSelSettingsItemTopo) === false)
    {
      // the value attributes are identical to the keys in the helioUserSettings object from the configuration
      l_selectedItem = m_controlSelSettingsItemTopo.value;

      if (l_selectedItem === "ItemBackgroundTopo")
      {
        m_crtlInputColor.value = cssVariableGet('--svgDwg-backgroundColor');
      }

      else if (l_selectedItem === "ItemStaightDownTopo")
      {
        m_crtlInputColor.value = m_cfgTopo.ColorStraightDownLine;
      }
    }
  }
  catch (exc)
  {
      myDebugPrint("onTopoSelectedSettingsItem_Change", exc.message);
  }

} // end of onTopoSelectedSettingsItem_Change



function onInputColor_Change(event)
{
  let l_color = "";
  let l_selectedItem = "";
  let l_redraw = false;

  try
  {
    // hint: event change is fired on closing the color chooser
    //       event input is fired on every change in the color chooser

    if (isNullOrUndefined(m_crtlInputColor) === false)
    {
      l_color = m_crtlInputColor.value;

      // myDebugPrint("onInputColor_Change", l_color);

      // assign the background color from the belonging solar system drawing to the color chooser
      if (m_svgContent === SvgContent.SVG_HELIO)
      {
        l_selectedItem = m_controlSelSettingsItemHelio.value;
      }
      else if (m_svgContent === SvgContent.SVG_GEO)
      {
        // no action required because the geocentric view overtakes the setting from the heliocentric view
      }
      else if (m_svgContent === SvgContent.SVG_TOPO)
      {
        l_selectedItem = m_controlSelSettingsItemTopo.value;
      }


      if (isNullOrUndefined(l_selectedItem) === false)
      {
        // myDebugPrint("onInputColor_Change", "l_value: " + l_selectedItem);

        // setting the coosen background color
        if (l_selectedItem === "idColorBackgroundHelio")
        {
          m_cfgHelio.ColorDrawingBackground = l_color;

          cssVariableSet('--svgDwg-backgroundColor', m_cfgHelio.ColorDrawingBackground);
          l_redraw = false;
        }

        else if (l_selectedItem === "idColorZodiacHelio")
        {
          m_cfgHelio.ColorZodiac = l_color;
          l_redraw = true;
        }

        else if (l_selectedItem === "idColorPolarLinesHelio")
        {
          m_cfgHelio.ColorPolarAngleLine = l_color;
          l_redraw = true;
        }

        else if (l_selectedItem === "idColorPlanetOrbitHelio")
        {
          m_cfgHelio.ColorPlanetOrbit = l_color;
          l_redraw = true;
        }

        else if (l_selectedItem === "ItemBackgroundTopo")
        {
          // setting the coosen background color
          m_cfgTopo.ColorDrawingBackground = l_color;

          cssVariableSet('--svgDwg-backgroundColor', m_cfgTopo.ColorDrawingBackground);
          l_redraw = false;
        }

        else if (l_selectedItem === "ItemStaightDownTopo")
        {
          // Lotlinienfarbe setzen
          m_cfgTopo.ColorStraightDownLine = l_color;
          l_redraw = true;
        }
      }


      // redraw the solar system if required
      if (l_redraw)
      {
        if (m_svgContent === SvgContent.SVG_HELIO)
        {
          recalculateAndRedrawSolarSystemHelio(false, true, false);
        }
        else if (m_svgContent === SvgContent.SVG_GEO)
        {
          recalculateAndRedrawSolarSystemGeo(false, true);
        }
        else if (m_svgContent === SvgContent.SVG_TOPO)
        {
          recalculateAndRedrawSolarSystemTopo(false, true, false);
        }
      }
    }
  }
  catch (exc)
  {
      myDebugPrint("onInputColor_Change", exc.message);
  }

} // end of onInputColor_Change


function onButtonTsForth_Click()
{
  m_isBtnForth = true;
  buttonTsForthAndBack(m_isBtnForth);
}

function onButtonTsBack_Click()
{
  m_isBtnForth = false;
  buttonTsForthAndBack(m_isBtnForth);
}

function buttonTsForthAndBack(p_isForward)
{
  let l_selItem = undefined;

  try
  {
    l_selItem = m_crtlSelectTs.value;

    switch (l_selItem)
    {
      case "1":
        // 5 minutes
        m_localTimeStamp = new Date(m_localTimeStamp.getTime() + ((p_isForward) ? (5 * 60 * 1000) : (-5 * 60 * 1000)));
        break;

      case "2":
        // 15 minutes
        m_localTimeStamp = new Date(m_localTimeStamp.getTime() + ((p_isForward) ? (15 * 60 * 1000) : (-15 * 60 * 1000)));
        break;

      case "3":
        // 1 hour
        m_localTimeStamp = new Date(m_localTimeStamp.getTime() + ((p_isForward) ? (60 * 60 * 1000) : (-60 * 60 * 1000)));
        break;

      case "4":
        // 1 day
        m_localTimeStamp = new Date(m_localTimeStamp.getTime() + ((p_isForward) ? (24 * 60 * 60 * 1000) : (-24 * 60 * 60 * 1000)));
        break;

      case "5":
        // week
        m_localTimeStamp = new Date(m_localTimeStamp.getTime() + ((p_isForward) ? (7 * 24 * 60 * 60 * 1000) : (-7 * 24 * 60 * 60 * 1000)));
        break;

      case "6":
        // 1 month (30 days are used for one month)
        m_localTimeStamp = new Date(m_localTimeStamp.getTime() + ((p_isForward) ? (30 * 24 * 60 * 60 * 1000) : (-30 * 24 * 60 * 60 * 1000)));
        break;

      case "7":
        // 1 year
        m_localTimeStamp = new Date(m_localTimeStamp.getTime() + ((p_isForward) ? (364 * 24 * 60 * 60 * 1000) : (-365 * 24 * 60 * 60 * 1000)));
        break;
    }

    // view selected date and time
    setDateLabelText();

    // recalcualte polar angles at noon
    calculatePolarAngleAtNoonTime();

    // redraw the solar system

    // always recalculate the topocentric body positions because they are used in the other views, too
    recalculateAndRedrawSolarSystemTopo(true, false, false);

    if (m_svgContent === SvgContent.SVG_HELIO)
    {
      recalculateAndRedrawSolarSystemHelio(true, true, true);
    }
    else if (m_svgContent === SvgContent.SVG_GEO)
    {
      recalculateAndRedrawSolarSystemGeo(true, true);
    }
    else if (m_svgContent === SvgContent.SVG_TOPO)
    {
      recalculateAndRedrawSolarSystemTopo(false, true, true);
    }
  }
  catch (exc)
  {
      myDebugPrint("buttonTsForthAndBack", exc.message);
  }

} // end of buttonTsForthAndBack



function onButtonSaveSettings_Click(event)
{
  let l_element   = undefined;
  let l_value     = undefined;
  let l_returnObj = undefined;
  let l_modified  = false;
  let l_redraw    = false;
  let l_status    = false;
  let l_tmpValue  = undefined;

  try
  {
    // get location and address
    l_returnObj = getInputControlValue("idObserverAdress", false);

    if (l_returnObj.IsValid === true)
    {
      if (l_returnObj.Value != m_cfgGeneric.ObserverLettering)
      {
        m_cfgGeneric.ObserverLettering = l_returnObj.Value;
        l_modified = true;
        l_redraw = true;
      }
    }


    // location, Breitengrad (Latitude)
    l_returnObj = getInputControlValue("idObserverLatitude", true);

    if (l_returnObj.IsValid === true)
    {
      if (AstronomyData.isLatitudeValid("onButtonSaveSettings_Click", l_returnObj.Value))
      {
        if (Number(l_returnObj.Value) != Number(m_cfgGeneric.ObserverLatitude))
        {
          m_cfgGeneric.ObserverLatitude = Number(l_returnObj.Value);
          l_modified = true;
          l_redraw = true;
        }
      }
    }


    // location, Längengrad (Longitude)
    l_returnObj = getInputControlValue("idObserverLongitude", true);

    if (l_returnObj.IsValid === true)
    {
      if (AstronomyData.isLongitudeValid("onButtonSaveSettings_Click", l_returnObj.Value))
      {
        if (Number(l_returnObj.Value) != Number(m_cfgGeneric.ObserverLongitude))
        {
          m_cfgGeneric.ObserverLongitude = Number(l_returnObj.Value);
          l_modified = true;
          l_redraw = true;
        }
      }
    }


    // font size of the labels
    if (isNullOrUndefined(m_selectFontSizeLabel) === false)
    {
      l_tmpValue = cssVariableGet('--helioFontSizeLabels');
      // console.log(l_tmpValue);

      if (l_tmpValue.length > 0)
      {
        if (l_tmpValue != m_selectFontSizeLabel.value)
        {
          l_modified = true;
          l_redraw = false;
          // overtake the value, html elements are updated immediately
          cssVariableSet('--helioFontSizeLabels', m_selectFontSizeLabel.value);
        }
      }
    }


    // font size of the text fields
    if (isNullOrUndefined(m_selectFontSizeTextFields) === false)
    {
      l_tmpValue = cssVariableGet('--helioFontSizeTextfields');
      // console.log(l_tmpValue);

      if (l_tmpValue.length > 0)
      {
        if (l_tmpValue != m_selectFontSizeTextFields.value)
        {
          l_modified = true;
          l_redraw = false;
          // overtake the value, html elements are updated immediately
          cssVariableSet('--helioFontSizeTextfields', m_selectFontSizeTextFields.value);
        }
      }
    }


    // font size of the day list
    if (isNullOrUndefined(m_selectFontSizeDayList) === false)
    {
      l_tmpValue = cssVariableGet('--fontSizeDayList');
      // console.log(l_tmpValue);

      if (l_tmpValue.length > 0)
      {
        if (l_tmpValue != m_selectFontSizeDayList.value)
        {
          l_modified = true;
          // overtake the value, html elements are updated immediately
          cssVariableSet('--fontSizeDayList', m_selectFontSizeDayList.value);
        }
      }
    }


    // interval for redrawing
    if (isNullOrUndefined(m_selectRedrawInterval) === false)
    {
      if (m_lastRedrawCountMax != m_selectRedrawInterval.value)
      {
        l_modified = true;
        m_lastRedrawCountMax = m_selectRedrawInterval.value;
      }
    }


    // used edit control in the helio settings
    if (isNullOrUndefined(m_selectUsedEditControl) === false)
    {
      if (m_usedEditControl != Number(m_selectUsedEditControl.value))
      {
        l_modified = true;
        m_usedEditControl = Number(m_selectUsedEditControl.value);
      }
    }


    // save the settings and redraw
    if (l_modified)
    {
      // im localStorage ablegen
      l_status = userSettingsSave(false);

      if (l_redraw)
      {
        recalculateAndRedrawSolarSystemHelio(true, true, true);
      }

      if (l_status)
      {
        m_dialogMsg.style.backgroundColor = m_cfgGeneric.ColorBackgroundMsgDefault;
        m_dialogMsgLettering1.innerHTML = 'Einstellungen gespeichert';
        m_dialogMsgLettering2.innerHTML = "";

        m_dialogMsg.showModal();
      }
    }
  }
  catch (exc)
  {
    myDebugPrint("onButtonSaveSettings_Click", exc.message);
  }

} // end of onButtonSaveSettings_Click



function onButtonCopySettingsToClipboard_Click(event)
{
  try
  {
    updateClipboard(JSON.stringify(userSettings));
  }
  catch (exc)
  {
    myDebugPrint("onButtonCopySettingsToClipboard_Click", exc.message);
  }

} // end of onButtonCopySettingsToClipboard_Click



function onButtonDownloadSettings_Click(event)
{
  let l_downloadLink = undefined;
  let l_content      = undefined;
  let l_blob         = undefined;

  try
  {
    l_downloadLink = document.getElementById("idDownloadLink");

    if (isNullOrUndefined(l_downloadLink) === false)
    {
      l_downloadLink.setAttribute("download", m_cfgGeneric.SettingsFilename);

      if (m_lastDownloadUrl != null)
      {
          window.URL.revokeObjectURL(m_lastDownloadUrl);
          m_lastDownloadUrl = null;
      }

      l_content = JSON.stringify(userSettings);

      l_blob = new Blob([ l_content ], { type: "text/plain" });

      // create url and remember its value
      m_lastDownloadUrl = window.URL.createObjectURL(l_blob);

      // assigning the url to its html element
      l_downloadLink.href = m_lastDownloadUrl;

      // call the event handler directly
      l_downloadLink.click();
    }
  }
  catch (exc)
  {
    myDebugPrint("onButtonDownloadSettings_Click", exc.message);
  }

} // end of onButtonDownloadSettings_Click


function onButtonLoadSettings_Click(event)
{
  const dialog = document.getElementById('myDialog');

  dialog.showModal(); // opens the modal dialog
}


function onInputFilename_Change(event)
{
  let l_element = undefined;
  let l_file = undefined;
  let l_fileName = undefined;
  let l_fileReader = undefined;
  let l_content = "";

  try
  {
    l_element = document.getElementById("idInputSettingsFileName");

    if (isNullOrUndefined(l_element) === false)
    {
      if (l_element.files.length > 0)
      {
        l_file     = l_element.files[0];
        l_fileName = l_file.name;

        myDebugPrint("onInputFilename_Change", l_fileName + ", fizeSize: " + l_file.size);

        if (l_file.size > 4096)
        {
          m_dialogMsg.style.backgroundColor = m_cfgGeneric.ColorBackgroundMsgError;
          m_dialogMsgLettering1.innerHTML = "Die Settings-Datei ist zu groß: '" + l_file.size + " bytes' (maximal 4096 bytes)";
          m_dialogMsgLettering2.innerHTML = "";
          m_dialogMsg.showModal();
        }
        else
        {
          l_fileReader = new FileReader();

          l_fileReader.addEventListener("load", onFileReader_Load, true);
          l_fileReader.addEventListener("error", onFileReader_Error, true);

          l_fileReader.readAsText(l_file);
        }
      }

      // if (l_content.length > 0)
      // {
      //   // let ergebnis = window.confirm("Möchten Sie fortfahren?");
      // }
    }
  }
  catch (exc)
  {
    myDebugPrint("onInputFilename_Change", exc.message);
  }

} // end of onInputFilename_Change


function onFileReader_Load(event)
{
  let l_eventTarget = undefined;
  let l_obj         = undefined;

  try
  {
    l_eventTarget = event.target;

    if (isNullOrUndefined(l_eventTarget) === false)
    {
      m_settingsLoaded = "";  // reset
      m_settingsLoaded = l_eventTarget.result;
      // myDebugPrint("", m_settingsLoaded);

      if (isNullOrUndefined(m_settingsLoaded) === false)
      {
        if (m_settingsLoaded.trim().length != 0)
        {
          try
          {
            l_obj = JSON.parse(m_settingsLoaded);
          }
          catch (exc)
          {
            m_dialogMsg.style.backgroundColor = m_cfgGeneric.ColorBackgroundMsgError;
            m_dialogMsgLettering1.innerHTML = "Fehler beim Parsen der SolarSystemWeb-Settings-Datei: ";
            m_dialogMsgLettering2.innerHTML = exc.message;
            m_dialogMsg.showModal();
            return;
          }

          if (isNullOrUndefined(l_obj) === false)
          {
            // check for existance of some keys, to verify its a valid settings file
            if ((l_obj.hasOwnProperty("ObserverLettering")) && (l_obj.hasOwnProperty("ObserverLatitude")) && (l_obj.hasOwnProperty("ObserverLongitude")))
            {
              // myDebugPrint("ObserverLettering", "ok");
              m_dialogYesNoLettering1.innerHTML = "Sollen die Einstellungen importiert werden?";
              m_dialogYesNoLettering1.setAttribute("data-arg", m_dialogYesNoSource.IMPORT_SETTINGS);
              m_dialogYesNoLettering2.innerHTML = m_settingsLoaded;

              m_dialogYesNo.showModal();
            }
            else
            {
              m_dialogMsg.style.backgroundColor = m_cfgGeneric.ColorBackgroundMsgError;
              m_dialogMsgLettering1.innerHTML = "Die Datei ist keine SolarSystemWeb-Settings-Datei";
              m_dialogMsg.showModal();
            }
          }
        }
      }
    }
  }
  catch (exc)
  {
    myDebugPrint("onFileReader_Load", exc.message);
  }

} // end of onFileReader_Load


function onFileReader_Error(event)
{
  let l_eventTarget = undefined;

  try
  {
    l_eventTarget = event.target;

    if (isNullOrUndefined(l_eventTarget) === false)
    {
      m_dialogMsg.style.backgroundColor = m_cfgGeneric.ColorBackgroundMsgError;
      m_dialogMsgLettering1.innerHTML = "Fehler beim Lesen der SolarSystemWeb-Settings-Datei:";
      m_dialogMsgLettering2.innerHTML = l_eventTarget.error;
      m_dialogMsg.showModal();

      l_eventTarget.onload = null;
      l_eventTarget.onerror = null;
    }
  }
  catch (exc)
  {
    myDebugPrint("onFileReader_Error", exc.message);
  }

} // end of onFileReader_Error



function onButtonsLogPage_Click(element)
{
  let l_argument = null;
  let l_element = undefined;

  try
  {
    // get the desired command
    l_argument = element.getAttribute('data-arg1');

    if (isNullOrUndefined(l_argument) === false)
    {
      // console.log(l_argument);

      switch (l_argument)
      {
        case "LogClearBuffer":
          m_logBuffer.ClearContent();
          myDebugPrint("onLogPageButtons_Click", "LogClearBuffer");
          break;

          case "LogSetBufferSize":
            console.log("LogSetBufferSize");
          break;

        case "CopyToClipboard":
          l_element = document.getElementById("idSelectSource")

          if (isNullOrUndefined(l_element) === false)
          {
            if (l_element.value === "1")
            {
              updateClipboard(m_startLog.join("\n") +  m_logBuffer.GetContentAsString("\n"));
            }
            else if (l_element.value === "2")
            {
              updateClipboard(m_svgHelio.join("\n"));
            }
            else if (l_element.value === "3")
            {
              updateClipboard(m_svgTopo.join("\n"));
            }
            else if (l_element.value === "4")
            {
              updateClipboard(m_svgGeo.join("\n"));
            }
            else if (l_element.value === "5")
            {
              updateClipboard(m_svgToScale.join("\n"));
            }
          }
          break;
      }

    }
}
catch (exc)
{
    myDebugPrint("onButtonsLogPage_Click", exc.message);
}

} // end of onButtonsLogPage_Click


function onDebugTopo_Change(element)
{
  try
  {
    // myDebugPrint("onDebugTopo_Change", "Id: " + element.id + ", checked: " + element.checked);

    if (isNullOrUndefined(element.id) === false)
    {
      if (element.id === "idChkDebugTopo1")
      {
        m_cfgTopo.FlagDebug1 = element.checked;
      }
      else if (element.id === "idChkDebugTopo2")
      {
        m_cfgTopo.FlagDebug2 = element.checked;
      }
    }
  }
  catch (exc)
  {
      myDebugPrint("onDebugTopo_Change", exc.message);
  }

} // end of onDebugTopo_Change



// Event handler for the selection box in the info div
function onSelectInfo_Change(event)
{
  let l_value = undefined;
  let l_element = undefined;
  let l_txt = "";

  try
  {
    l_value = m_crtlSelInfoItem.value;

    if (isNullOrUndefined(l_value) === false)
    {
      // myDebugPrint("onSelectInfo_Change", "l_value: " + l_value);

      if (l_value.startsWith("Pos"))
      {
        m_containerInfoInner.style.display = 'block';
        m_infoIndicatorShown = true;
        setDateLabelInfoPage();
      }
      else
      {
        m_containerInfoInner.style.display = 'none';
        m_infoIndicatorShown = false;
      }

      // the user manual is shown in the info div, too
      m_userManualDiv.style.display = (l_value === "Manual") ? 'block' : 'none';
      m_infoDiv.style.display = (l_value === "Manual") ? 'none' : 'block';

      if (l_value === "About")
      {
        m_infoDiv.innerHTML = m_aboutText;
      }
      else if (l_value === "SvgPlanetSizeAndDistance")
      {
        m_infoDiv.innerHTML = m_svgToScale.join("\n");
      }
      else if (l_value === "SolarEclipse")
      {
        m_infoDiv.innerHTML = getSolarEclipse();
      }
      else if (l_value === "PosHelio")
      {
        m_infoDiv.innerHTML = m_bodyPositionTableHelio;
      }
      else if (l_value === "PosGeo")
      {
        m_infoDiv.innerHTML = m_bodyPosTableGeo;
      }
      else if (l_value === "PosTopo")
      {
        m_infoDiv.innerHTML = m_bodyPositionTableTopo;
      }
      else if (l_value === "PosSpecialDays")
      {
        m_infoDiv.innerHTML = m_bodyPosSpecialDays;
      }
      else
      {
        getPlanetProperties(l_value);
      }
    }
  }
  catch (exc)
  {
    myDebugPrint("onSelectInfo_Change", exc.message);
  }

} // end of onSelectInfo_Change



// for tests in the topocentric view for positoning the planets lettering text fields
function onTestTopoNumUpDown_Click(event)
{
  let l_value = 0;
  let l_valueMin = 0;
  let l_valueMax = 0;
  let l_redraw = false;
  let l_largeStep = 1.0;
  let l_eventTargetId = undefined;
  let l_control = undefined;

  try
  {
    // console.log(event);
    event.preventDefault();
    l_eventTargetId = event.target.id;
    // console.log(l_eventTargetId);
    l_control = document.getElementById(l_eventTargetId);

    if (event.command === "--increment")
    {
      l_control.stepUp();
      console.log("increment: " + l_control.value);
    }
    else if (event.command === "--decrement")
    {
      l_control.stepDown();
      console.log("decrement: " + l_control.value);
    }
    else if (event.type === "change")
    {
      console.log("changed event: " + l_control.value);
    }


    if (l_eventTargetId === "idNumUpDownAziPlanet1")
    {
      m_testTextPlacement[0] = l_control.value;
    }
    else if (l_eventTargetId === "idNumUpDownAltPlanet1")
    {
      m_testTextPlacement[1] = l_control.value;
    }
    else if (l_eventTargetId === "idNumUpDownAziPlanet2")
    {
      m_testTextPlacement[2] = l_control.value;
    }
    else if (l_eventTargetId === "idNumUpDownAltPlanet2")
    {
      m_testTextPlacement[3] = l_control.value;
    }
    else if (l_eventTargetId === "idNumUpDownAziPlanet3")
    {
      m_testTextPlacement[4] = l_control.value;
    }
    else if (l_eventTargetId === "idNumUpDownAltPlanet3")
    {
      m_testTextPlacement[5] = l_control.value;
    }

    // topozentrische Ansicht neu zeichnen
    recalculateAndRedrawSolarSystemTopo(false, true, false);
  }
  catch (exc)
  {
    myDebugPrint("onTestTopoNumUpDown_Click", exc.message);
  }

} // end of onTestTopoNumUpDown_Click



// timer callback
// the timer expires about every second, so we count until a minute is reached
function onTmMain_Tick()
{
  let l_ts = new Date();
  let l_tsNoon = undefined;
  let l_selectedInfoItem = undefined;
  let l_diffInSeconds = 0.0
  let l_flaagUpdate = false;

    try
    {
      // manual time setting is enabled
      if ((IsElementVisible(m_containerButtonForthBack)) || (IsElementVisible(m_containerTsControls)))
      {
        // check, if auto repeate checkbox is set
        if (m_ctrlAutoRapeat.checked === true)
        {
          // repeat the last arrow button pressed
          buttonTsForthAndBack(m_isBtnForth);
        }

        return;
      }

      l_diffInSeconds = (l_ts.getTime() - m_tsLastUpdate.getTime()) / 1000;

      // setting the update indicator width
      if ((Math.trunc(l_diffInSeconds) % 5) === 0)
      {
        // indicator for Helio/Geo/Topo
        // the bar on the upper side represents the remainingng time until the next update of the planet position calculation takes place (about every minute)
        m_updateIndicatorMain1.setAttribute("width", 15 * l_diffInSeconds / 60);

        // The bar on the lower side represents the remaining time until the next solar system redrawing takes place
        // Depending on the current settings this could be between 1 and 5 minutes.
        // The width of the bar is the sum of the time already passed "(15 / m_lastRedrawCountMax) * m_lastRedrawCount)" an the part
        // of the actual minute "(15 / m_lastRedrawCountMax) * l_diffInSeconds / 60)".
        m_updateIndicatorMain2.setAttribute("width", ((15 / m_lastRedrawCountMax) * m_lastRedrawCount) + ((15 / m_lastRedrawCountMax) * l_diffInSeconds / 60));

        if (m_infoIndicatorShown === true)
        {
          m_updateIndicatorInfo.setAttribute("width", 13 * l_diffInSeconds / 60); // Indikator für die Planetenpositionstabellen
        }
      }


      if (l_diffInSeconds >= 60)
      {
        m_localTimeStamp = l_ts;
        m_tsLastUpdate = l_ts;
        m_lastRedrawCount++;

        setDateLabelText();
        setDateLabelInfoPage()

        myDebugPrint("onTmMain_Tick, Update: ", m_localTimeStamp.toLocaleString('de-DE') + ", m_lastRedrawCount: " + m_lastRedrawCount);

        // Recalculate the angle between the earth and the sun at noon time, if day/month/year is different from the one in the MoonTime
        l_tsNoon = m_bodyEarthAtNoon.ItemAstroTime;

        if ((l_tsNoon.getFullYear() !== m_localTimeStamp.getFullYear()) || (l_tsNoon.getMonth() != m_localTimeStamp.getMonth()) || (l_tsNoon.getDate() != m_localTimeStamp.getDate()))
        {
          // determine the polar angle of the sun and earth at noon time
          calculatePolarAngleAtNoonTime();
        }

        // update the textfields shown on the lower side of the window
        if (m_svgContent != SvgContent.SVG_NONE)
        {
          if (m_isTimestampNow)
          {
            // if the time was not changed manually, we only update the dynamic fields
            setTextfieldsMoon(true, true, false);
            setTextFieldsEarth();
          }
          else
          {
            // update all field, because the time was changed manually
            setTextfieldsSun();
            setTextFieldsEarth();
            setTextfieldsMoon(true, true, true);
          }
        }

        // always update the planet positions
        recalculateAndRedrawHelio(true, false);
        recalculateAndRedrawSolarSystemGeo(true, false);
        recalculateAndRedrawTopo(true, false);

        // redraw
        if (m_lastRedrawCount >= m_lastRedrawCountMax)
        {
          m_lastRedrawCount = 0;
          l_flaagUpdate = true;
          if (m_svgContent === SvgContent.SVG_HELIO)
          {
            recalculateAndRedrawHelio(false, true);
          }
          else if (m_svgContent === SvgContent.SVG_GEO)
          {
            recalculateAndRedrawSolarSystemGeo(false, true);
          }
        }

        // always update the topocentric view, because even changes within one minute are signifcant in the drawing
        if (m_svgContent === SvgContent.SVG_TOPO)
        {
          l_flaagUpdate = true;
          recalculateAndRedrawTopo(false, true);
        }


        // If we are currently showing one of the planet position tables we update the shown indicator, too
        if (m_selectedTabPage === 'TabInfo')
        {
          l_selectedInfoItem = m_crtlSelInfoItem.value;

          if (isNullOrUndefined(l_selectedInfoItem) === false)
          {
            // myDebugPrint("onSelectInfo_Change", "l_selectedInfoItem: " + l_selectedInfoItem);

            if (l_selectedInfoItem === "PosHelio")
            {
              m_infoDiv.innerHTML = m_bodyPositionTableHelio;
            }
            else if (l_selectedInfoItem === "PosGeo")
            {
              m_infoDiv.innerHTML = m_bodyPosTableGeo;
            }
            else if (l_selectedInfoItem === "PosTopo")
            {
              m_infoDiv.innerHTML = m_bodyPositionTableTopo;
            }
          }
        }

      } // end if of l_diffInSeconds >= 60

      m_clearHintLabelCount++;

      if (m_clearHintLabelCount >= 30)
      {
        m_clearHintLabelCount = 0;

        if (isNullOrUndefined(m_controlLabelHint) === false)
        {
          m_controlLabelHint.innerHTML = "";
        }
      }
    }
    catch (exc)
    {
        myDebugPrint("onTmMain_Tick", exc.message);
    }

}   // end of onTmMain_Tick






// function onButton1_Click()
// {
//   myDebugPrint("onButton1_Click", "");
// }

// function onButton4_Click()
// {
//   myDebugPrint("onButton4_Click", "Test");

//   let l_element = document.getElementById("idLabelDate");

//   if (isNullOrUndefined(l_element) === false)
//   {
//     const rect = l_element.getBoundingClientRect();

//     // console.log({
//     //     top: rect.top,          // Distance from viewport top
//     //     left: rect.left,        // Distance from viewport left
//     //     bottom: rect.bottom,    // Distance from viewport top to element bottom
//     //     right: rect.right,      // Distance from viewport left to element right
//     //     width: rect.width,      // Element's width including padding
//     //     height: rect.height     // Element's height including padding
//     // });  }
//   console.log({
//     top: rect.top + window.scrollY,    // Add vertical scroll
//     left: rect.left + window.scrollX,  // Add horizontal scroll
//     bottom: rect.bottom + window.scrollY,
//     right: rect.right + window.scrollX
//   });  }
// }


function onSpecialDay_Click(element)
{
  let name = element.dataset.lettering;
  // myDebugPrint("onSpecialDay_Click", name);

  if (isNullOrUndefined(m_controlLabelHint) === false)
  {
    m_controlLabelHint.innerHTML = name;
    m_clearHintLabelCount = 0;
  }
}


function onZodiacSign_Click(element)
{
  let name = element.dataset.lettering;
  myDebugPrint("onZodiacSign_Click", name);

  if (isNullOrUndefined(m_controlLabelHint) === false)
  {
    m_controlLabelHint.innerHTML = name;
    m_clearHintLabelCount = 0;
  }
}


function onTopoBody_Click(element)
{
  let l_text = "";
  let l_ifBranch = "";
  let l_otherPos = "";

  let l_id = element.dataset.id;

  if (bodyPropsTopo.hasOwnProperty(l_id))
  {
    l_ifBranch = bodyPropsTopo[l_id].IfBranch;
    l_otherPos = bodyPropsTopo[l_id].TextPos;
  }

  myDebugPrint("onTopoBody_Click", " Body: " + l_id + ", IfBranch: " + l_ifBranch);

  if (isNullOrUndefined(m_controlLabelHint) === false)
  {
    if (m_cfgTopo.FlagDebug1 === true)
    {
      l_text = getBodyCoordinates(l_id) + " (" + l_ifBranch + ")";
    }
    else
    {
      l_text = getBodyCoordinates(l_id);
    }
    m_controlLabelHint.innerHTML = l_text;
    m_clearHintLabelCount = 0;
  }
}



function setDateLabelText()
{
  let l_returnObjFormatDate = undefined;

  try
  {
    // format date with week of day
    l_returnObjFormatDate = getFormatedDate(m_localTimeStamp, true, true);

    if (isNullOrUndefined(l_returnObjFormatDate) === false)
    {
      if (isNullOrUndefined(m_controlLabelDate) === false)
      {
        m_controlLabelDate.innerHTML = l_returnObjFormatDate.Lettering;
      }
      else
      {
        myDebugPrint("setDateLabelText", "Das Element 'm_controlLabelDate' wurde nicht im DOM gefunden");
      }
    }
  }
  catch (exc)
  {
    myDebugPrint("setDateLabelText", exc.message);
  }

} // end of setDateLabelText


function setHintLabelText(p_text)
{
  if (isNullOrUndefined(m_controlLabelHint) === false)
  {
    m_controlLabelHint.innerHTML = p_text;
    m_clearHintLabelCount = 0;
  }
}


function setHintLabelHelioSettingsText(p_text)
{
  if (isNullOrUndefined(m_controlLabelHintHelio) === false)
  {
    m_controlLabelHintHelio.innerHTML = p_text;
  }
}

// set the date label in the view of the planet position table, if currently shown
function setDateLabelInfoPage()
{
  let l_returnObjFormatDate = undefined;

  try
  {
    if (m_infoIndicatorShown === true)
    {
      // format date with week of day
      l_returnObjFormatDate = getFormatedDate(m_localTimeStamp, true);

      if (isNullOrUndefined(l_returnObjFormatDate) === false)
      {
        if (isNullOrUndefined(m_ctrlDateLabelPlanetPos) === false)
        {
            m_ctrlDateLabelPlanetPos.innerHTML = l_returnObjFormatDate.Lettering;
        }
        else
        {
          myDebugPrint("setDateLabelInfoPage", "Das Element 'm_ctrlDateLabelPlanetPos' wurde nicht im DOM gefunden");
        }
      }
    }
  }
  catch (exc)
  {
    myDebugPrint("setDateLabelInfoPage", exc.message);
  }

} // end of setDateLabelInfoPage





// --- other functions --------------------------------------------------------

function recalculateAndRedrawSolarSystemHelio(p_recalculatePositions, p_redraw, p_updateTextfields)
{
  // update solar system, if requested
  recalculateAndRedrawHelio(p_recalculatePositions, p_redraw);

  // update textfields, if requested
  if (p_updateTextfields)
  {
    setTextfieldsSun();
    setTextFieldsEarth();
    setTextfieldsMoon(true, true, true);
  }
}


function recalculateAndRedrawSolarSystemGeo(p_recalculatePositions, p_redraw)
{
  // update solar system, if requested
  recalculateAndRedrawGeo(p_recalculatePositions, p_redraw)

  // show planet position table, if requested
  if (p_redraw)
  {
    if (m_cfgHelio.ShowZodiac)
    {
      m_innerGeoPlanetPosDiv.innerHTML = m_bodyPosInnerTableGeo;
    }
  }
}


function recalculateAndRedrawSolarSystemTopo(p_recalculatePositions, p_redraw, p_updateTextfields)
{
  // update solar system, if requested
  recalculateAndRedrawTopo(p_recalculatePositions, p_redraw);

  // update textfields, if requested
  if (p_updateTextfields)
  {
    setTextfieldsSun();
    setTextFieldsEarth();
    setTextfieldsMoon(true, true, true);
  }
}


function onTsSetDateAndTimeChanged_Event(event)
{
  let l_element = undefined;
  let l_options = undefined;
  let l_eventTargetId = undefined;
  let l_newDate = undefined;
  let l_numberOfDaysInMonth = 0;
  let l_dateAndTime = "";

try
{
  l_eventTargetId = event.target.id;

  // determine the choosen date
  l_dateAndTime  = m_crtlTsMillenium.value;
  l_dateAndTime += m_crtlTsCentury.value;
  l_dateAndTime += "-";
  l_dateAndTime += m_crtlTsMonth.value.padStart(2, '0');
  l_dateAndTime += "-";
  l_dateAndTime += m_crtlTsDay.value.padStart(2, '0');
  l_dateAndTime += "T";
  l_dateAndTime += m_crtlTsHour.value.padStart(2, '0');
  l_dateAndTime += ":";
  l_dateAndTime += m_crtlTsMinute.value.padStart(2, '0');
  l_dateAndTime += ":00";

  // format info without a time zone is interpreted as local data/time
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date#date_time_string_format
  l_newDate = new Date(l_dateAndTime);

  myDebugPrint("onTsSetDateAndTimeChanged_Event", l_dateAndTime + ", Date.parse: " + l_newDate.toLocaleString('de-DE') + ", Offset: " + new Date().getTimezoneOffset() + ", caller: " + l_eventTargetId)



  // if days are not part of the selected month, we disable those entries
  if ((l_eventTargetId === m_crtlTsMillenium.id) || (l_eventTargetId === m_crtlTsCentury.id) || (l_eventTargetId === m_crtlTsMonth.id))
  {
    if (isNullOrUndefined(m_crtlTsDay) === false)
    {
      // consider all days and disable those, which are not part of the current month
      l_options = m_crtlTsDay.getElementsByTagName("option");

      if (isNullOrUndefined(l_options) === false)
      {
        l_numberOfDaysInMonth = new Date(Number(m_crtlTsMillenium.value + m_crtlTsCentury.value), Number(m_crtlTsMonth.value), 0).getDate();

        myDebugPrint("onTsSetDateAndTimeChanged_Event", "NbrOfOptions: " + l_options.length + ", NbrOfDays: " + l_numberOfDaysInMonth);

        l_options[27].disabled = (l_numberOfDaysInMonth < 28);
        l_options[28].disabled = (l_numberOfDaysInMonth < 29);
        l_options[29].disabled = (l_numberOfDaysInMonth < 30);
        l_options[30].disabled = (l_numberOfDaysInMonth < 31);

        // set the actual day to 1.
        m_crtlTsDay.value = 1;
      }
    }
  }

  // overtake and show the coosen date
  m_localTimeStamp = l_newDate;
  setDateLabelText();


  // redraw solar systems

  // always recalculate the topocentric body positions because they are used in the other views, too
  recalculateAndRedrawSolarSystemTopo(true, false, false);

  if (m_svgContent === SvgContent.SVG_HELIO)
  {
    recalculateAndRedrawSolarSystemHelio(true, true, true);
  }
  else if (m_svgContent === SvgContent.SVG_GEO)
  {
    recalculateAndRedrawSolarSystemGeo(true, true);
  }
  else if (m_svgContent === SvgContent.SVG_TOPO)
  {
    recalculateAndRedrawSolarSystemTopo(false, true, true);
  }
}
catch (exc)
{
  myDebugPrint("onHelioSelectMonthChanged_Event", exc.message);
}

} // end of onHelioSelectMonthChanged_Event



function userSettingsSave(p_forceSave)
{
  let l_modified = false;
  let l_value    = 0;
  let l_idArray  = undefined;
  let l_id       = "";
  let l_status   = true;

  try
  {
    // The array contains all IDs to be processed
    l_idArray = Object.keys(userSettings);

    for (let ll_count = 0; ll_count < l_idArray.length; ll_count += 1)
    {
      l_id = l_idArray[ll_count];

      switch (l_id)
      {
        case "idHelioRotX":
          l_value = m_phiDegRotAxisX;
          break;

        case "idHelioRotY":
          l_value = m_phiDegRotAxisY;
          break;

        case "idHelioRotZ":
          l_value = m_phiDegRotAxisZ;
          break;

        case "idHelioOffsetX":
          l_value = m_translationHorizontal;
          break;

        case "idHelioOffsetY":
          l_value = m_translationVertical;
          break;

        case "idHelioMarginLR":
          l_value = m_drawingMarginLR;
          break;

        case "idHelioMarginTB":
          l_value = m_drawingMarginTB;
          break;

        case "idMoonOrbitFactor":
          l_value = m_moonOrbitScaleFactor;
          break;

        case "idOuterPlanetSpacing":
          l_value = m_outerPlanetSpacing;
          break;

        case "idOuterPlanetDistHelio":
          l_value = m_outerPlanetDistHelio;
          break;

        case "idOuterPlanetDistGeo":
          l_value = m_outerPlanetDistGeo;
          break;

        case "idObserverLineLen":
          l_value = m_cfgHelio.ViewDirectionLineLength;
          break;

        case "ObserverLettering":
          l_value = m_cfgGeneric.ObserverLettering;
          break;

        case "ObserverLatitude":
          l_value = m_cfgGeneric.ObserverLatitude;
          break;

        case "ObserverLongitude":
          l_value = m_cfgGeneric.ObserverLongitude;
          break;

        case "FontSizeLabels":
          l_value = cssVariableGet('--helioFontSizeLabels');
          break;

        case "FontSizeTextfields":
          l_value = cssVariableGet('--helioFontSizeTextfields');
          break;

        case "FontSizeDayList":
          l_value = cssVariableGet('--fontSizeDayList');
          break;

        case "LastPlanetShownHelio":
          l_value = m_cfgHelio.LastPlanetShownHelio;
          break;

        case "LastPlanetShownGeo":
          l_value = m_cfgGeo.LastPlanetShownGeo;
          break;

        case "ZodiacIsTropical":
          l_value = (m_cfgHelio.IsZodiacTropical === true) ? 1 : 0;
          break;

        case "ShowZodiac":
          l_value = (m_cfgHelio.ShowZodiac === true) ? 1 : 0;
          break;

        case "ShowPolarLines":
          l_value = (m_cfgHelio.ShowPolarAngleLines === true) ? 1 : 0;
          break;

        case "ViewportHeightSVG":
          l_value = m_viewPortHeightSVG;
          break;

        case "GlobalBackColor":
          l_value = m_cfgGeneric.ColorGlobalBackground;
          break;

        case "HelioBackColor":
          l_value = m_cfgHelio.ColorDrawingBackground;
          break;

        case   "HelioZodiacColor":
          l_value = m_cfgHelio.ColorZodiac;
          break;

        case   "HelioPolarLineColor":
          l_value = m_cfgHelio.ColorPolarAngleLine;
          break;

        case   "HelioPlanetOrbitColor":
          l_value = m_cfgHelio.ColorPlanetOrbit;
          break;

        case "TopoBackColor":
          l_value = m_cfgTopo.ColorDrawingBackground;
          break;

        case "TopoStraightDownLineColor":
          l_value = m_cfgTopo.ColorStraightDownLine;
          break;

        case "RedrawInterval":
          l_value = m_lastRedrawCountMax;
          break;

        case "UsedEditControl":
          l_value = m_usedEditControl;
          break;

        default:
          myDebugPrint("userSettingsSave", "Der Key: " + l_id + " existiert nicht im Objekt userSettings");
          break;
      }

      // console.log("l_id: " + l_id + ", Value: " + l_value);

      if (l_value != userSettings[l_id])
      {
        l_modified = true;
      }

      // overtake value
      userSettings[l_id] = l_value;
    }

    // console.log(userSettings);

    // Save userSettings only if changes have occurred
    if (l_modified || p_forceSave)
    {
      localStorage.setItem("UserSettings", JSON.stringify(userSettings));
      myDebugPrint("userSettingsSave", JSON.stringify(userSettings));

      setHintLabelText("Einstellungen gespeichert");
    }
  }
  catch (exc)
  {
    l_status = false;
    myDebugPrint("userSettingsSave", exc.message);
  }

  return l_status;

} // end of userSettingsSave


function userSettingsLoad()
{
  let l_value              = 0;
  let l_idArray            = undefined;
  let l_id                 = "";
  let l_userSettingsString = "";
  let l_userSettingsObject = undefined;
  let l_tmpBuf             = "";
  let l_valueMin           = 0;
  let l_valueMax           = 0;
  let l_nodeList           = undefined;
  let l_node               = undefined;

  try
  {
    l_userSettingsString = localStorage.getItem("UserSettings");

    myDebugPrint("userSettingsLoad", l_userSettingsString);

    if (isNullOrUndefined(l_userSettingsString) === false)
    {
      // Since userSettings exist, no dialog with instructions is displayed upon program startup
      m_showHintDialog = false;

      if (l_userSettingsString.trim().length != 0)
      {
        l_userSettingsObject = JSON.parse(l_userSettingsString);

        if (isNullOrUndefined(l_userSettingsObject) === false)
        {
          l_idArray = Object.keys(l_userSettingsObject);

          for (let ll_count = 0; ll_count < l_idArray.length; ll_count += 1)
          {
            l_id = l_idArray[ll_count];

            switch (l_id)
            {
              // case "idObserverLineLen":
              //   l_value = l_userSettingsObject.idObserverLineLen;

              //   if (isNullOrUndefined(l_value) === false)
              //   {
              //     if (l_value.trim().length > 0)
              //     {
              //       m_cfgHelio.ViewDirectionLineLength = l_value;
              //     }
              //   }
              //   break;

              case "ObserverLettering":
                l_value = l_userSettingsObject.ObserverLettering;

                if (isNullOrUndefined(l_value) === false)
                {
                  if (l_value.trim().length > 0)
                  {
                    m_cfgGeneric.ObserverLettering = l_value;
                  }
                }
                break;

              case "ObserverLatitude":
                l_value = l_userSettingsObject.ObserverLatitude;

                if (AstronomyData.isLatitudeValid("userSettingsLoad", l_value))
                {
                  m_cfgGeneric.ObserverLatitude = Number(l_value);
                }
                break;

              case "ObserverLongitude":
                l_value = l_userSettingsObject.ObserverLongitude;

                if (AstronomyData.isLongitudeValid("userSettingsLoad", l_value))
                {
                  m_cfgGeneric.ObserverLongitude = Number(l_value);
                }
                break;

              case "FontSizeLabels":
                l_value = l_userSettingsObject.FontSizeLabels;

                if (isNullOrUndefined(l_value) === false)
                {
                  if (l_value.trim().length > 0)
                  {
                    l_nodeList = m_selectFontSizeLabel.getElementsByTagName("option");

                    if (isNullOrUndefined(l_nodeList) === false)
                    {
                      // Check whether the value from the l_userSettingsObject is contained within the options
                      for (let ll_count = 0; ll_count < l_nodeList.length; ll_count++)
                      {
                        l_node = l_nodeList[ll_count];

                        if (l_value === l_node.value)
                        {
                          // The value is present in the node list
                          if (l_node.value != cssVariableGet('--helioFontSizeLabels'))
                          {
                            // Set the value only if it differs from the value in the CSS
                            cssVariableSet('--helioFontSizeLabels', l_value);
                          }
                          break;
                        }
                      }
                    }
                  }
                }
                break;

              case "FontSizeTextfields":
                l_value = l_userSettingsObject.FontSizeTextfields;

                if (isNullOrUndefined(l_value) === false)
                {
                  if (l_value.trim().length > 0)
                  {
                    l_nodeList = m_selectFontSizeTextFields.getElementsByTagName("option");
                    // l_nodeArray = Array.from(l_nodeList);

                    if (isNullOrUndefined(l_nodeList) === false)
                    {
                      // Check whether the value from the l_userSettingsObject is contained within the options
                      for (let ll_count = 0; ll_count < l_nodeList.length; ll_count++)
                      {
                        l_node = l_nodeList[ll_count];

                        if (l_value === l_node.value)
                        {
                          // The value is present in the node list
                          if (l_node.value != cssVariableGet('--helioFontSizeTextfields'))
                          {
                            // Set the value only if it differs from the value in the CSS
                            cssVariableSet('--helioFontSizeTextfields', l_value);
                          }
                          break;
                        }
                      }
                    }
                  }
                }
                break;

              case "FontSizeDayList":
                l_value = l_userSettingsObject.FontSizeDayList;

                if (isNullOrUndefined(l_value) === false)
                {
                  if (l_value.trim().length > 0)
                  {
                    l_nodeList = m_selectFontSizeDayList.getElementsByTagName("option");
                    // l_nodeArray = Array.from(l_nodeList);

                    if (isNullOrUndefined(l_nodeList) === false)
                    {
                      // Check whether the value from the l_userSettingsObject is contained within the options
                      for (let ll_count = 0; ll_count < l_nodeList.length; ll_count++)
                      {
                        l_node = l_nodeList[ll_count];

                        if (l_value === l_node.value)
                        {
                          // The value is present in the node list
                          if (l_node.value != cssVariableGet('--fontSizeDayList'))
                          {
                            // Set the value only if it differs from the value in the CSS
                            cssVariableSet('--fontSizeDayList', l_value);
                          }
                          break;
                        }
                      }
                    }
                  }
                }
                break;

              case "LastPlanetShownHelio":
                m_cfgHelio.LastPlanetShownHelio = 'Pluto'; // default

                l_value = l_userSettingsObject.LastPlanetShownHelio;

                if (isNullOrUndefined(l_value) === false)
                {
                  if (l_value.trim().length > 0)
                  {
                    if (BodyList.includes(l_value))
                    {
                      m_cfgHelio.LastPlanetShownHelio = l_value;
                    }
                  }
                }
                break;

              case "LastPlanetShownGeo":
                m_cfgGeo.LastPlanetShownGeo = 'Pluto'; // default

                l_value = l_userSettingsObject.LastPlanetShownGeo;

                if (isNullOrUndefined(l_value) === false)
                {
                  if (l_value.trim().length > 0)
                  {
                    if (BodyList.includes(l_value))
                    {
                      m_cfgGeo.LastPlanetShownGeo = l_value;
                    }
                  }
                }
                break;

              case "ZodiacIsTropical":

                l_value = l_userSettingsObject.ZodiacIsTropical;

                if (isNullOrUndefined(l_value) === false)
                {
                  m_cfgHelio.IsZodiacTropical = (l_value.toString() === "1") ? true : false;

                  // Set the selection box
                  m_controlSelZodiacMode.value = (m_cfgHelio.IsZodiacTropical) ? 1 : 2;
                }
                break;

              case "ShowZodiac":

                l_value = l_userSettingsObject.ShowZodiac;

                if (isNullOrUndefined(l_value) === false)
                {
                  m_cfgHelio.ShowZodiac = (l_value.toString() === "1") ? true : false;

                  // Set the selection box
                  m_controlSelShowZodiac.value = (m_cfgHelio.ShowZodiac) ? 1 : 2;
                }
                break;

              case "ShowPolarLines":

                l_value = l_userSettingsObject.ShowPolarLines;

                if (isNullOrUndefined(l_value) === false)
                {
                  m_cfgHelio.ShowPolarAngleLines = (l_value.toString() === "1") ? true : false;

                  // Set the selection box
                  m_controlSelShowPolar.value = (m_cfgHelio.ShowPolarAngleLines) ? 1 : 2;
                }
                break;

              case "ViewportHeightSVG":

                l_value = l_userSettingsObject.ViewportHeightSVG;

                if ((l_value < Number(helioUserSettings["idViewportHeight"].Min)) || (l_value > Number(helioUserSettings["idViewportHeight"].Max)))
                {
                  l_tmpBuf = "Wert für ViewportHeightSVG '" + l_value + "' ist außerhalb des Gültigkeitsbereiches: " + helioUserSettings["idViewportHeight"].Min + "/" + helioUserSettings["idViewportHeight"].Max;
                  myDebugPrint("userSettingsLoad", l_tmpBuf);
                }
                else
                {
                  m_viewPortHeightSVG = l_value;
                  cssVariableSet('--helio-innerGridSvgHeight', m_viewPortHeightSVG.toString() + "vh");
                }
                break;

              case "GlobalBackColor":

                l_value = l_userSettingsObject.GlobalBackColor;

                if (isNullOrUndefined(l_value) === false)
                {
                  m_cfgGeneric.ColorGlobalBackground = l_value;
                }
                break;

              case "HelioBackColor":

                l_value = l_userSettingsObject.HelioBackColor;

                if (isNullOrUndefined(l_value) === false)
                {
                  m_cfgHelio.ColorDrawingBackground = l_value;
                }
                break;

              case "HelioZodiacColor":

                l_value = l_userSettingsObject.HelioZodiacColor;

                if (isNullOrUndefined(l_value) === false)
                {
                  m_cfgHelio.ColorZodiac = l_value;
                }
                break;

              case "HelioPolarLineColor":

                l_value = l_userSettingsObject.HelioPolarLineColor;

                if (isNullOrUndefined(l_value) === false)
                {
                  m_cfgHelio.ColorPolarAngleLine = l_value;
                }
                break;

              case "HelioPlanetOrbitColor":

                l_value = l_userSettingsObject.HelioPlanetOrbitColor;

                if (isNullOrUndefined(l_value) === false)
                {
                  m_cfgHelio.ColorPlanetOrbit = l_value;
                }
                break;

              case "TopoBackColor":

                l_value = l_userSettingsObject.TopoBackColor;

                if (isNullOrUndefined(l_value) === false)
                {
                  m_cfgTopo.ColorDrawingBackground = l_value;
                }
                break;

              case "TopoStraightDownLineColor":

                l_value = l_userSettingsObject.TopoStraightDownLineColor;

                if (isNullOrUndefined(l_value) === false)
                {
                  m_cfgTopo.ColorStraightDownLine = l_value;
                }
                break;

              case "RedrawInterval":

                l_value = l_userSettingsObject.RedrawInterval;

                if (isNullOrUndefined(l_value) === false)
                {
                  if ((Number(l_value) < 1) || (Number(l_value) > 5))
                  {
                    myDebugPrint("userSettingsLoad", "Wert für RedrawInterval '" + l_value + "' ist außerhalb des Gültigkeitsbereiches von 1 bis 5 ");
                  }
                  else
                  {
                    m_lastRedrawCountMax = Number(l_value);
                    m_selectRedrawInterval.value = m_lastRedrawCountMax;
                  }
                }
                break;

              case "UsedEditControl":

                l_value = l_userSettingsObject.UsedEditControl;

                if (isNullOrUndefined(l_value) === false)
                {
                  if ((Number(l_value) != m_editControls.CRTL_SLIDER && (Number(l_value) != m_editControls.CRTL_NUM_UP_DOWN)))
                  {
                    myDebugPrint("userSettingsLoad", "Wert für UsedEditControl '" + l_value + "' ist außerhalb des Gültigkeitsbereiches von 1 bis 2 ");
                  }
                  else
                  {
                    m_usedEditControl = Number(l_value);
                    m_selectUsedEditControl.value = m_usedEditControl;
                  }
                }
                break;

              default:
                // Check whether the read value falls within the defined limits
                l_value    = Number(l_userSettingsObject[l_id]);
                l_valueMin = Number(helioUserSettings[l_id].Min);
                l_valueMax = Number(helioUserSettings[l_id].Max);

                if ((l_value < l_valueMin) || (l_value > l_valueMax))
                {
                  myDebugPrint("userSettingsLoad", " Wert '" + l_value + "' für " + l_id + " ist außerhalb des Gültigkeitsbereiches: " + l_valueMin + "/" + l_valueMax);
                }
                else
                {
                  switch (l_id)
                  {
                    case "idHelioRotX":
                      m_phiDegRotAxisX = l_value;
                      break;

                    case "idHelioRotY":
                      m_phiDegRotAxisY = l_value;
                      break;

                    case "idHelioRotZ":
                      m_phiDegRotAxisZ = l_value;
                      break;

                    case "idHelioOffsetX":
                      m_translationHorizontal = l_value;
                      break;

                    case "idHelioOffsetY":
                      m_translationVertical = l_value;
                      break;

                    case "idHelioMarginLR":
                      m_drawingMarginLR = l_value;
                      break;

                    case "idHelioMarginTB":
                      m_drawingMarginTB = l_value;
                      break;

                    case "idMoonOrbitFactor":
                      m_moonOrbitScaleFactor = l_value;
                      break;

                    case "idOuterPlanetSpacing":
                      m_outerPlanetSpacing = l_value;
                      break;

                    case "idOuterPlanetDistHelio":
                      m_outerPlanetDistHelio = l_value;
                      break;

                    case "idOuterPlanetDistGeo":
                      m_outerPlanetDistGeo = l_value;
                      break;

                    case "idObserverLineLen":
                      m_cfgHelio.ViewDirectionLineLength = l_value;
                      break;

                    default:
                        myDebugPrint("userSettingsLoad", "Für den Key: " + l_id + " gibt es keinen 'case' im switch");
                      break;
                  }

                  // Store the value in the helioUserSettings object within the configuration as "LastSaved"
                  helioUserSettings[l_id].LastSaved = l_value;
                }
                break;

            } // end of switch

            // Store the value in the userSettings object to allow for change detection before saving
            userSettings[l_id] = l_value;

            // console.log("l_id: " + l_id + ", Value: " + l_value);

          } // end of for-loop

          // Update the settings controls with the retrieved values
          initSettingsControls();

        } // end if of l_userSettingsObject != null or undefined

      }
    }
  }
  catch (exc)
  {
    myDebugPrint("userSettingsLoad", exc.message);
  }

  } // end of userSettingsLoad


function IsElementVisible(p_element)
{
  let l_value     = undefined;
  let l_id        = undefined;
  let l_isVisible = false;
  let l_argument  = null;
  let l_styleDsp  = "";


  try
  {
    if (isNullOrUndefined(p_element) === false)
    {
      l_id       = p_element.getAttribute('id');
      l_value    = p_element.getAttribute('hidden');
      l_argument = p_element.getAttribute('data-argDisplay');
      l_styleDsp = p_element.style.display;

      if (isNullOrUndefined(l_id))
      {
        l_id = "unbekannt";
      }

      // myDebugPrint("IsElementVisible", " l_id: " + l_id + ", display: '" + l_styleDsp + "'");

      if (isNullOrUndefined(l_argument) === false)
      {
        // Element with a 'display' property
        if (l_argument === "useDisplay")
        {
          if (p_element.style.display === "none")
          {
            // console.log("Element '" + l_id + "' is not visible");
            l_isVisible = false;
          }
          else
          {
            // console.log("Element'" + l_id + "' is visible");
            l_isVisible = true;
          }
        }
      }
      else
      {
        if (isNullOrUndefined(l_value))
        {
          // console.log("Element'" + l_id + "' is visible");
          l_isVisible = true;
        }
        else
        {
          // console.log("Element '" + l_id + "' is not visible");
          l_isVisible = false;
        }
      }
    }
  }
  catch (exc)
  {
    myDebugPrint("IsElementVisible", exc.message);
  }

  return l_isVisible;

} // end of IsElementVisible


function updateClipboard(p_text)
{
  try
  {
    navigator.clipboard.writeText(p_text).then(
    () => {
      myDebugPrint("updateClipboard", ": erfolgreich");
    },
    () => {
      myDebugPrint("updateClipboard", ": nicht erfolgreich");
    },
  );
}
catch (exc)
{
  myDebugPrint("updateClipboard", exc.message);
}

} // end of updateClipboard



// Button to open the dialog
function onControlRemoveSetting_Click(event)
{
  try
  {
    m_dialogYesNoLettering1.innerHTML = "Sollen die Einstellungen gelöscht werden?";
    m_dialogYesNoLettering1.setAttribute("data-arg", m_dialogYesNoSource.REMOVE_SETTINGS);
    m_dialogYesNoLettering2.innerHTML = "";

    m_dialogYesNo.showModal();
  }
  catch (exc)
  {
    myDebugPrint("onControlRemoveSetting_Click", exc.message);
  }

} // end of onControlRemoveSetting_Click


// Button to open the dialog
function onControlImportSetting_Click(event)
{
  try
  {
    m_dialogYesNoLettering1.innerHTML = "Sollen die Einstellungen importiert werden?";
    m_dialogYesNoLettering1.setAttribute("data-arg", m_dialogYesNoSource.IMPORT_SETTINGS);
    m_dialogYesNoLettering2.innerHTML = m_settingsLoaded;

    m_dialogYesNo.showModal();
  }
  catch (exc)
  {
    myDebugPrint("onControlImportSetting_Click", exc.message);
  }

} // end of onControlImportSetting_Click


function initDialogYesNo()
{
  let l_btnConfirm    = undefined;
  let l_btnCancel     = undefined;
  // let l_body       = undefined;  // e.g., if classList is used—for instance, to handle cancellation via the Escape key
  let l_root          = undefined;

  try
  {
    // l_body     = document.body;
    l_root        = document.getElementById("idDialogYesNo"); // section containing the dialog
   	m_dialogYesNo = l_root.querySelector(".dialogYesNo");     // the dialog itself
    l_btnConfirm  = l_root.querySelector(".confirmButton");
    l_btnCancel   = l_root.querySelector(".cancelButton");

  	// confirm and close the dialog
    if (l_btnConfirm)
    {
  		l_btnConfirm.addEventListener("click", (e) => {
  			const l_confirm = e.target;
  			m_dialogYesNo.close(l_confirm.value);
  			// l_body.classList.remove("modal_open");
  		});
  	}

  	// cancel and close the dialog
    if (l_btnCancel)
    {
  		l_btnCancel.addEventListener("click", (e) => {
  			const l_cancel = e.target;
  			m_dialogYesNo.close(l_cancel.value);
  			// l_body.classList.remove("modal_open");
  		});
  	}

  	m_dialogYesNo.addEventListener("close", onDialogResultYesNo_Close, true);
  }
  catch (exc)
  {
    myDebugPrint("initDialogYesNo", exc.message);
  }

} // end of initDialogYesNo


function onDialogResultYesNo_Close(event)
{
  let l_eventTarget = undefined;
  let l_argument    = undefined;

  try
  {
    l_eventTarget = event.target;
    l_argument = m_dialogYesNoLettering1.getAttribute('data-arg');


    myDebugPrint("dialogResultYesNo, result: ", l_eventTarget.returnValue + ", arg: " + l_argument);

    if (m_dialogYesNo.returnValue === "confirm")
    {
      if (l_argument === m_dialogYesNoSource.REMOVE_SETTINGS)
      {
        localStorage.clear();
        myDebugPrint("dialogResultYesNo", "Einstellungen werden gelöscht");

        // reload content so that the deletion of settings takes effect
        window.location.reload();
      }
      else if (l_argument === m_dialogYesNoSource.IMPORT_SETTINGS)
      {
        if (isNullOrUndefined(m_settingsLoaded) === false)
        {
          // save the read JSON string and reload the page
          localStorage.setItem("UserSettings", m_settingsLoaded);
          myDebugPrint("userSettingsSave", m_settingsLoaded);

          // reload content so that the deletion of settings takes effect
          window.location.reload();
        }
      }
    }
  }
  catch (exc)
  {
    myDebugPrint("onDialogResultYesNo_Close", exc.message);
  }

} // end of onDialogResultYesNo_Close



function initDialogMsg()
{
  let l_btnOk = undefined;
  let l_root  = undefined;

  try
  {
    l_root      = document.getElementById("idDialogMsg"); // section containing the dialog
   	m_dialogMsg = l_root.querySelector(".dialogMsg");     // the dialog itself
    l_btnOk     = l_root.querySelector(".confirmButton");

  	// confirm and close the dialog
    if (l_btnOk)
    {
  		l_btnOk.addEventListener("click", (e) => {
  			const l_confirm = e.target;
  			m_dialogMsg.close(l_confirm.value);
  		});
    }

    m_dialogMsg.style.backgroundColor = m_cfgGeneric.ColorBackgroundMsgDefault;
  }
  catch (exc)
  {
    myDebugPrint("initDialogMsg", exc.message);
  }

} // end of initDialogMsg




function myDebugPrint(p_source, p_text)
{
    let l_msg = "";
    let l_ts = new Date().toLocaleTimeString();

    try
    {
      if (isNullOrUndefined(p_source))
      {
          p_source = "unknown";
      }

      if (isNullOrUndefined(p_text))
      {
          p_text = "";
      }

      l_msg = l_ts + " " + p_source + " " + p_text;

      if (m_initConplete)
      {
        // store the message in the MyTraceBuffer
        m_logBuffer.AddItem(l_msg);
      }
      else
      {
        // store the message in the m_startLog
        m_startLog.push(l_msg);
      }


      // make trace output dependent on ....
        // if (cfgFlagTrace === false)
        // {
        //     // do not show any output, but messages will be logged anyway
        //     return;
        // }

    if (isNullOrUndefined(m_controlDebugTextArea) === false)
    {
        if (isNullOrUndefined(m_controlDebugCheckbox) === false)
        {
            if (m_controlDebugCheckbox.checked === false)
            {
                m_controlDebugTextArea.value = m_startLog.join("\n") +  m_logBuffer.GetContentAsString("\n");
            }
        }
    }


        // if (cfgFlagTraceOutputToConsole)
        // {
        //     // use browsers javascript console
        //     console.log(l_msg);
        // }
    }
    catch (exc)
    {
        console.log(exc.message);
    }

}   // end of myDebugPrint


function isNullOrUndefined(p_obj)
{
    return ((p_obj === undefined) || (p_obj === null));
}
