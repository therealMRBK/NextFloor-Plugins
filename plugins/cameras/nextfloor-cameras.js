// NextFloor Cameras (plugin API 1): security cameras and alarm panels in the 3D plan.
//
// - Cameras (camera.*) get a marker and a field-of-view wedge on the floor that stops at walls. The wedge turns red while
//   a motion, occupancy or presence sensor of the same device detects something (which kinds count, its brightness and
//   whether it is shown at all are settings). Optionally the red fades back to the normal colour over some minutes
//   after the sensor clears, so the plan shows how long ago the camera last saw something.
// - A tap on the camera or its wedge opens Home Assistant's own live player (picture-entity card in live view, so
//   WebRTC/HLS through go2rtc where available) in a small window in the corner, or Home Assistant's camera dialog.
//   A spotlight (a light or switch picked per camera) gets a button in that window next to "open large"; the wedge
//   is a little brighter while the light is on.
// - Alarm panels (alarm_control_panel.*) get a shield marker with their state as Home Assistant shows it; a tap opens
//   Home Assistant's keypad.
// - Texts in English, German and French.
//
// Place a camera like any device in NextFloor's editor (room → Devices → Place). Its settings (mount, field of view,
// reach, tilt, detections, what a tap does) are in the device's form; the handle in front of it turns it.
// Nothing leaves the browser and nothing is stored outside the plan. The only service ever called is the toggle of the
// spotlight a user picked for a camera, and only when the button next to the live picture is pressed.

const TEXT = {
  en: {
    ownPerson: "Own sensor for persons",
    ownVehicle: "Own sensor for vehicles",
    ownAnimal: "Own sensor for animals",
    ownHint: "Optional. Use it when the camera shares one device with others (an NVR) or its detections are not found by themselves.",
    mount: "Camera mount",
    wall: "Wall",
    dome: "Ceiling (dome)",
    fov: "Field of view (°)",
    reach: "Reach (m)",
    tilt: "Looks down (°)",
    tiltHint: "How far the camera looks below the horizon. With its height it decides where the view meets the floor.",
    detect: "Turns red on: {kind}",
    person: "Persons",
    vehicle: "Vehicles",
    animal: "Animals",
    motion: "Motion",
    motionHint: "Motion sensors, and detection sensors of no known kind.",
    wedgeTap: "A tap on the wedge opens the camera",
    wedgeTapHint: "Off: a tap on the wedge goes through to the room.",
    open: "A tap opens",
    corner: "A small window in the corner",
    dialog: "Home Assistant's dialog",
    wedge: "Show the field of view on the floor",
    wedgeLevel: "Brightness of the field of view (%)",
    wedgeLevelHint: "While it detects something it stays at least half as bright.",
    big: "Open large",
    fade: "Fade back after a detection (minutes)",
    fadeHint: "0: red only while it detects. Otherwise the red fades to the normal colour over this time after the sensor clears, so you see how long ago it last triggered. Redraws only follow Home Assistant's updates, so the fade moves in steps of a few minutes.",
    light: "Spotlight (light or switch)",
    lightHint: "Optional. Adds a button next to \"Open large\" in the corner window that toggles it. The field of view is a little brighter while it is on.",
    toggleLight: "Spotlight on/off",
    armed: "Armed",
    disarmed: "Off",
    arming: "Arming",
    pending: "Entry delay",
    triggered: "ALARM",
  },
  de: {
    ownPerson: "Eigener Sensor für Personen",
    ownVehicle: "Eigener Sensor für Fahrzeuge",
    ownAnimal: "Eigener Sensor für Tiere",
    ownHint: "Optional. Nutze ihn, wenn die Kamera ein Gerät mit anderen teilt (ein NVR) oder ihre Erkennungen nicht von selbst gefunden werden.",
    mount: "Montage",
    wall: "Wand",
    dome: "Decke (Dome)",
    fov: "Blickwinkel (°)",
    reach: "Reichweite (m)",
    tilt: "Neigung nach unten (°)",
    tiltHint: "Wie weit die Kamera unter den Horizont schaut. Mit ihrer Höhe bestimmt das, wo der Blick den Boden trifft.",
    detect: "Wird rot bei: {kind}",
    person: "Personen",
    vehicle: "Fahrzeugen",
    animal: "Tieren",
    motion: "Bewegung",
    motionHint: "Bewegungsmelder und Erkennungssensoren ohne bekannte Art.",
    wedgeTap: "Antippen des Kegels öffnet die Kamera",
    wedgeTapHint: "Aus: Antippen des Kegels geht durch zum Raum.",
    open: "Antippen öffnet",
    corner: "Ein kleines Fenster in der Ecke",
    dialog: "Den Dialog von Home Assistant",
    wedge: "Sichtfeld auf dem Boden zeigen",
    wedgeLevel: "Helligkeit des Sichtfelds (%)",
    wedgeLevelHint: "Solange sie etwas erkennt, bleibt es mindestens halb so hell.",
    big: "Groß öffnen",
    fade: "Nach einer Erkennung ausblenden (Minuten)",
    fadeHint: "0: rot nur während der Erkennung. Sonst blendet das Rot nach dem Ende der Erkennung über diese Zeit zur normalen Farbe zurück, so siehst du, wie lange der letzte Alarm her ist. Die Ansicht zeichnet nur bei Updates von Home Assistant neu, das Ausblenden geht daher in Schritten von einigen Minuten.",
    light: "Strahler (Licht oder Schalter)",
    lightHint: "Optional. Fügt im Eckfenster neben „Groß öffnen“ eine Taste zum Umschalten hinzu. Das Sichtfeld ist etwas heller, solange er an ist.",
    toggleLight: "Strahler an/aus",
    armed: "Scharf",
    disarmed: "Aus",
    arming: "Wird scharf",
    pending: "Eingangsverzögerung",
    triggered: "ALARM",
  },
  fr: {
    ownPerson: "Capteur propre pour les personnes",
    ownVehicle: "Capteur propre pour les véhicules",
    ownAnimal: "Capteur propre pour les animaux",
    ownHint: "Facultatif. À utiliser si la caméra partage un appareil avec d'autres (un NVR) ou si ses détections ne sont pas trouvées seules.",
    mount: "Fixation de la caméra",
    wall: "Murale",
    dome: "Plafond (dôme)",
    fov: "Angle de vue (°)",
    reach: "Portée (m)",
    tilt: "Inclinaison vers le bas (°)",
    tiltHint: "De combien la caméra regarde sous l'horizon. Avec sa hauteur, cela décide où le champ de vision touche le sol.",
    detect: "Devient rouge pour : {kind}",
    person: "Personnes",
    vehicle: "Véhicules",
    animal: "Animaux",
    motion: "Mouvement",
    motionHint: "Les détecteurs de mouvement, et les capteurs de détection d'un type inconnu.",
    wedgeTap: "Un appui sur le cône ouvre la caméra",
    wedgeTapHint: "Désactivé : un appui sur le cône passe à la pièce.",
    open: "Un appui ouvre",
    corner: "Une petite fenêtre dans le coin",
    dialog: "La fenêtre de Home Assistant",
    wedge: "Afficher le cône au sol",
    wedgeLevel: "Luminosité du cône (%)",
    wedgeLevelHint: "Pendant une détection, il garde au moins la moitié de sa luminosité.",
    big: "Ouvrir en grand",
    fade: "Atténuation après une détection (minutes)",
    fadeHint: "0 : rouge seulement pendant la détection. Sinon le rouge revient à la couleur normale pendant ce temps après la fin de la détection, pour voir depuis quand elle a réagi. L'affichage ne se redessine qu'aux mises à jour de Home Assistant : l'atténuation avance par paliers de quelques minutes.",
    light: "Projecteur (lumière ou interrupteur)",
    lightHint: "Facultatif. Ajoute dans la fenêtre du coin, à côté de « Ouvrir en grand », un bouton pour l'allumer ou l'éteindre. Le cône est un peu plus clair quand il est allumé.",
    toggleLight: "Projecteur marche/arrêt",
    armed: "Armée",
    disarmed: "Désarmée",
    arming: "Armement",
    pending: "Délai d'entrée",
    triggered: "ALARME",
  },
};

/** The plugin's texts in every language it has, for NextFloor's form fields. */
const both = (key) => Object.fromEntries(Object.entries(TEXT).map(([lang, texts]) => [lang, texts[key]]));
/** The label of the setting that turns the wedge red for one kind of detection, in every language. */
const redFor = (kind) => Object.fromEntries(Object.entries(TEXT).map(([lang, texts]) => [lang, texts.detect.replace("{kind}", texts[kind])]));
const textOf = (hass, key) => (TEXT[(hass?.language ?? "en").slice(0, 2)] ?? TEXT.en)[key];

const DETECTING = new Set(["on", "detected", "home"]);
const KINDS = {
  person: /person|people|human/,
  vehicle: /vehicle|car|truck/,
  animal: /animal|pet|dog|cat|bird/,
};

/** The sensors the user picked for this camera by hand, each for one kind (an NVR keeps all its cameras on one device). */
const OWN = { person: "own_person", vehicle: "own_vehicle", animal: "own_animal" };
const ownDetectors = (settings) => Object.entries(OWN).flatMap(([kind, key]) => (typeof settings?.[key] === "string" && settings[key] ? [{ id: settings[key], kind }] : []));

/** The binary sensors on the camera's device that say it sees something, with the kind each one reports, plus the ones picked by hand. */
function detectors(hass, cameraId, settings) {
  const own = ownDetectors(settings);
  // sensors picked by hand replace the automatic ones of their kind, so a shared NVR device does not light up every camera
  const device = hass.entities?.[cameraId]?.device_id;
  if (!device || !hass.entities) return own;
  return Object.values(hass.entities)
    .filter((e) => e.device_id === device && e.entity_id.startsWith("binary_sensor."))
    .map((e) => {
      const st = hass.states[e.entity_id];
      const cls = String(st?.attributes.device_class ?? "");
      if (!["motion", "occupancy", "presence"].includes(cls)) return null;
      const name = `${e.entity_id} ${st?.attributes.friendly_name ?? ""}`.toLowerCase();
      const kind = Object.keys(KINDS).find((k) => KINDS[k].test(name)) ?? "motion";
      return { id: e.entity_id, kind };
    })
    .filter(Boolean)
    .filter((d) => !own.some((o) => o.kind === d.kind))
    .concat(own);
}

/** Whether the camera sees one of the kinds of detection asked for (null: any kind) right now. */
function sees(hass, cameraId, kinds, settings) {
  return detectors(hass, cameraId, settings).some((d) => (!kinds || kinds.includes(d.kind)) && DETECTING.has(hass.states[d.id]?.state));
}

/** The kinds of detection that turn the camera's wedge red. */
const redKinds = (settings) => Object.keys(KINDS).concat("motion").filter((kind) => settings[`red_${kind}`] !== false);

/** How much of the "just detected" red is left (1 right after the sensor cleared, 0 after `fade_minutes`). 0 when the fade is off. */
function heat(hass, cameraId, settings, now = Date.now()) {
  const span = Number(settings.fade_minutes) * 60000;
  if (!(span > 0)) return 0;
  const kinds = redKinds(settings);
  // the time the last detection ended: the newest change of a sensor that is clear now
  const ended = detectors(hass, cameraId, settings)
    .filter((d) => kinds.includes(d.kind) && hass.states[d.id]?.state === "off")
    .map((d) => Date.parse(hass.states[d.id].last_changed))
    .filter(Number.isFinite);
  return ended.length ? Math.min(1, Math.max(0, 1 - (now - Math.max(...ended)) / span)) : 0;
}

/** The spotlight picked for the camera, if there is one. */
const spotlight = (settings) => (typeof settings?.light === "string" && settings.light ? settings.light : null);

/** Mixes two "#rrggbb" colours: `t` 0 is `a`, 1 is `b`. */
function mix(a, b, t) {
  const ch = (hex, i) => Number.parseInt(hex.slice(1 + 2 * i, 3 + 2 * i), 16);
  return `#${[0, 1, 2].map((i) => Math.round(ch(a, i) + (ch(b, i) - ch(a, i)) * t).toString(16).padStart(2, "0")).join("")}`;
}

const DEG = Math.PI / 180;

/** Where the view meets the floor: from `near` to `far`, for a camera `height` m up looking `tilt` degrees down. */
function onFloor(height, tilt, fov, reach) {
  // a camera's picture is about 0.56 times as high as it is wide (16:9)
  const half = Math.min(45, (fov * 0.56) / 2);
  const steepest = Math.min(89, tilt + half);
  const flattest = tilt - half;
  const near = height > 0 ? Math.min(reach, height / Math.tan(steepest * DEG)) : 0;
  const far = flattest > 0 ? Math.min(reach, height / Math.tan(flattest * DEG)) : reach;
  return { near: Math.max(0, near), far: Math.max(near + 0.1, far) };
}

/** Home Assistant's own player for the camera: a picture-entity card in live view; a still stream as the fallback. */
async function livePlayer(hass, entityId) {
  try {
    const helpers = await window.loadCardHelpers?.();
    if (helpers) {
      const card = helpers.createCardElement({ type: "picture-entity", entity: entityId, camera_view: "live", show_name: false, show_state: false, tap_action: { action: "none" } });
      card.hass = hass;
      return card;
    }
  } catch {
    // fall back to the MJPEG stream below
  }
  const picture = hass.states[entityId]?.attributes.entity_picture;
  const img = document.createElement("img");
  img.style.cssText = "display:block;width:100%";
  if (typeof picture === "string") img.src = picture.replace("/api/camera_proxy/", "/api/camera_proxy_stream/");
  return img;
}

/** The window's content: the player, a button that opens Home Assistant's large dialog and, with a spotlight, its switch. It passes every new hass on. */
function windowContent(player, onBig, label, light) {
  const box = document.createElement("div");
  box.style.cssText = "position:relative";
  const big = document.createElement("button");
  big.textContent = "⤢";
  big.title = label;
  big.setAttribute("aria-label", label);
  big.style.cssText = "position:absolute;top:6px;right:6px;z-index:1;border:0;border-radius:6px;padding:2px 8px;background:rgba(0,0,0,.55);color:#fff;font-size:16px;cursor:pointer";
  big.addEventListener("click", onBig);
  box.append(player, big);
  let button = null;
  let hass = light?.hass;
  if (light) {
    const entity = light.entity;
    button = document.createElement("button");
    button.textContent = "💡";
    button.title = light.label;
    button.setAttribute("aria-label", light.label);
    button.style.cssText = "position:absolute;top:6px;right:44px;z-index:1;border:0;border-radius:6px;padding:2px 8px;color:#fff;font-size:16px;cursor:pointer";
    button.addEventListener("click", () => hass && hass.callService(entity.split(".")[0], "toggle", { entity_id: entity }));
    box.append(button);
  }
  const paint = () => {
    if (!button) return;
    const state = hass?.states[light.entity]?.state;
    button.style.background = state === "on" ? "rgba(255,193,7,.85)" : "rgba(0,0,0,.55)";
    button.style.color = state === "on" ? "#000" : "#fff";
    button.disabled = !state || state === "unavailable";
    button.setAttribute("aria-pressed", String(state === "on"));
  };
  paint();
  Object.defineProperty(box, "hass", {
    set: (next) => {
      hass = next;
      paint();
      if ("hass" in player) player.hass = next;
    },
  });
  return box;
}

/** The camera whose window is open, so a second tap closes it. */
let openCamera = null;

const camera = {
  match: (entityId) => entityId.startsWith("camera."),
  kind: "sensor",
  settings: [
    { key: "mount", label: both("mount"), type: "select", default: "wall", options: [["wall", both("wall")], ["dome", both("dome")]] },
    { key: "fov", label: both("fov"), type: "number", default: 90, min: 20, max: 180, step: 5 },
    { key: "reach", label: both("reach"), type: "number", default: 6, min: 1, max: 30, step: 0.5 },
    { key: "tilt", label: both("tilt"), type: "number", default: 25, min: 0, max: 90, step: 5, hint: both("tiltHint") },
    { key: "wedge", label: both("wedge"), type: "boolean", default: true },
    { key: "wedge_level", label: both("wedgeLevel"), type: "number", default: 100, min: 15, max: 100, step: 5, hint: both("wedgeLevelHint") },
    { key: "red_person", label: redFor("person"), type: "boolean", default: true },
    { key: "red_vehicle", label: redFor("vehicle"), type: "boolean", default: true },
    { key: "red_animal", label: redFor("animal"), type: "boolean", default: true },
    { key: "red_motion", label: redFor("motion"), type: "boolean", default: true, hint: both("motionHint") },
    { key: "own_person", label: both("ownPerson"), type: "entity", default: "", domains: ["binary_sensor"], hint: both("ownHint") },
    { key: "own_vehicle", label: both("ownVehicle"), type: "entity", default: "", domains: ["binary_sensor"] },
    { key: "own_animal", label: both("ownAnimal"), type: "entity", default: "", domains: ["binary_sensor"] },
    { key: "wedge_tap", label: both("wedgeTap"), type: "boolean", default: true, hint: both("wedgeTapHint") },
    { key: "fade_minutes", label: both("fade"), type: "number", default: 0, min: 0, max: 240, step: 5, hint: both("fadeHint") },
    { key: "light", label: both("light"), type: "entity", default: "", domains: ["light", "switch"], hint: both("lightHint") },
    { key: "open", label: both("open"), type: "select", default: "corner", options: [["corner", both("corner")], ["dialog", both("dialog")]] },
  ],
  marker: ({ hass, entityId, settings }) => ({ icon: "mdi:cctv", text: "", active: sees(hass, entityId, null, settings) }),
  // sun.sun updates every few minutes: it is what lets the fade move on while no sensor changes
  watch: ({ hass, entityId, settings }) => [...detectors(hass, entityId, settings).map((d) => d.id), ...(spotlight(settings) ? [spotlight(settings)] : []), ...(Number(settings.fade_minutes) > 0 ? ["sun.sun"] : [])],
  floorWedge: ({ hass, entityId, placement, settings }) => {
    if (settings.wedge === false) return null;
    const dome = settings.mount === "dome";
    const reach = Number(settings.reach);
    // a dome looks all around and straight down; a wall camera looks ahead
    const { near, far } = dome ? { near: 0, far: Math.min(reach, Math.max(1.5, placement.y * 1.6)) } : onFloor(placement.y, Number(settings.tilt), Number(settings.fov), reach);
    const red = sees(hass, entityId, redKinds(settings), settings);
    // the wedge's brightness; red on a detection stays at least half as bright so it is still seen
    const level = Number(settings.wedge_level) / 100;
    // a little brighter while the spotlight is on; the red fades into that colour
    const calm = hass.states[spotlight(settings)]?.state === "on" ? "#14788d" : "#0b4a5c";
    const hot = red ? 1 : heat(hass, entityId, settings);
    return {
      angle: dome ? 360 : Number(settings.fov),
      reach: far,
      near,
      color: mix(calm, "#e5222e", hot),
      opacity: 0.7 * level + (0.85 * Math.max(0.5, level) - 0.7 * level) * hot,
      tapThrough: settings.wedge_tap === false,
    };
  },
  tap: ({ hass, entityId, settings, showWindow, moreInfo }) => {
    if (settings.open === "dialog") {
      moreInfo();
      return true;
    }
    if (openCamera === entityId) {
      openCamera = null;
      showWindow(null);
      return true;
    }
    openCamera = entityId;
    const title = hass.states[entityId]?.attributes.friendly_name ?? entityId;
    void livePlayer(hass, entityId).then((player) => {
      // another camera may have been tapped while the player loaded
      if (openCamera !== entityId) return;
      const onBig = () => {
        openCamera = null;
        showWindow(null);
        moreInfo();
      };
      const light = spotlight(settings);
      showWindow(windowContent(player, onBig, textOf(hass, "big"), light ? { entity: light, hass, label: textOf(hass, "toggleLight") } : null), { title });
    });
    return true;
  },
};

const ARMED = /^armed_/;

/** The state as Home Assistant itself shows it, in the user's language ("Armed away", "Armée (absent)", …), if it can. */
function haState(hass, state) {
  try {
    const text = typeof hass.formatEntityState === "function" ? hass.formatEntityState(state) : null;
    return typeof text === "string" && text ? text.slice(0, 60) : null;
  } catch {
    return null;
  }
}

const alarm = {
  match: (entityId) => entityId.startsWith("alarm_control_panel."),
  kind: "sensor",
  marker: ({ hass, state }) => {
    const s = state.state;
    const key = s === "triggered" ? "triggered" : ARMED.test(s) ? "armed" : s === "arming" ? "arming" : s === "pending" ? "pending" : s === "disarmed" ? "disarmed" : null;
    return {
      icon: ARMED.test(s) || s === "triggered" ? "mdi:shield-lock" : s === "disarmed" ? "mdi:shield-off-outline" : "mdi:shield-half-full",
      text: s === "triggered" ? textOf(hass, key) : haState(hass, state) ?? (key ? textOf(hass, key) : s),
      active: ARMED.test(s) || ["triggered", "arming", "pending"].includes(s),
    };
  },
  // the keypad lives in Home Assistant's own dialog
  tap: ({ moreInfo }) => {
    moreInfo();
    return true;
  },
};

const plugin = {
  id: "cameras",
  name: "Cameras",
  version: "1.3.0",
  apiVersion: 1,
  devices: [camera, alarm],
};

// works whether NextFloor is already running or loads after this script
if (window.NextFloor) window.NextFloor.register(plugin);
else (window.__nextfloorPlugins ??= []).push(plugin);
