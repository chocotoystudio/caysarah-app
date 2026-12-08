// Convierte la instalación "extendida" de VRM en un resumen simple para la app.
const num = (v) => (v === null || v === undefined || v === "" || isNaN(+v) ? null : +v);

export function resumir(inst) {
  const ext = inst.extended || [];
  const by = (code, inst0) => ext.find((e) => e.code === code && (inst0 === undefined || e.instance === inst0));
  const val = (code) => num((by(code) || {}).rawValue);
  const txt = (code) => { const e = by(code); return e ? e.textValue || e.formattedValue || null : null; };

  // Tanques: un registro por instancia
  const tanques = {};
  for (const e of ext) {
    if (e.dbusServiceType !== "tank" || e.instance === null || e.instance === undefined) continue;
    const t = (tanques[e.instance] ||= { instancia: e.instance });
    if (e.code === "tf") t.tipo = e.textValue || e.formattedValue;
    if (e.code === "tl") t.nivel = num(e.rawValue);
    if (e.code === "tr") t.litros = num(e.rawValue);
    if (e.code === "tcn" && e.rawValue) t.nombre = e.rawValue;
  }
  // Temperaturas con nombre
  const temps = {};
  for (const e of ext) {
    if (e.code === "tsT") (temps[e.instance] ||= {}).valor = num(e.rawValue);
    if (e.code === "tscn" && e.rawValue) (temps[e.instance] ||= {}).nombre = e.rawValue;
  }
  const red = val("from_to_grid") ?? val("ac_in");
  // GPS (si hay un receptor conectado al GX)
  const porDesc = (re) => num((ext.find((e) => re.test(e.description || "")) || {}).rawValue);
  const lat = val("lt") ?? porDesc(/^latitude$/i), lon = val("lg") ?? porDesc(/^longitude$/i);
  const agl = by("Agl");
  return {
    site: inst.idSite,
    nombre: inst.name,
    actualizado: inst.last_timestamp ? inst.last_timestamp * 1000 : null,
    soc: val("bs"),
    voltaje: val("bv"),
    corriente: val("bc"),
    estadoBateria: txt("bst"),
    estadoSistema: txt("ss"),
    consumo: val("consumption"),
    solar: val("solar_yield"),
    red,
    generador: val("generator"),
    sinMuelle: agl ? num(agl.rawValue) > 0 : null,
    alarmaBateriaBaja: by("ASoc") ? num(by("ASoc").rawValue) > 0 : null,
    alarmas: num(inst.num_alarms) || 0,
    lat, lon,
    velocidad: (() => { const ms = val("sp") ?? porDesc(/^speed$/i); return ms == null ? null : ms * 1.94384; })(),
    rumbo: val("cs") ?? porDesc(/^course$/i),
    tanques: Object.values(tanques).filter((t) => t.nivel !== null && t.nivel !== undefined || t.litros !== null && t.litros !== undefined),
    temperaturas: Object.values(temps).filter((t) => t.valor !== null && t.valor !== undefined),
  };
}

// ---------- detalle: todos los datos de los equipos ----------
const RUIDO = new Set(["guiHash", "cp", "decp", "rtt", "GUIv", "nr", "sk", "dem", "dea", "vrm", "gsu", "st", "tst", "tscn", "tcn"]);
const DISP = {
  "Battery Monitor": "Monitor de baterías", "VE.Bus System": "Inversor / cargador", "Solar Charger": "Cargador solar",
  Gateway: "Equipo GX", "System overview": "Sistema", Tank: "Tanque", "Temperature sensor": "Sensor de temperatura",
  "Temperature": "Sensor de temperatura", "AC Charger": "Cargador de muelle", "DC Meter": "Medidor DC", Inverter: "Inversor",
  "Generator": "Generador", "GPS": "GPS", "DC-DC charger": "Cargador DC-DC", "Battery": "Batería", "Multi RS": "Inversor / cargador",
};
const DESC = {
  "voltage": "Voltaje", "current": "Corriente", "battery soc": "Carga", "state of charge": "Carga", "battery state": "Estado de la batería",
  "system state": "Estado del sistema", "consumption": "Consumo", "solar_yield": "Producción solar", "fw version": "Versión de firmware",
  "firmware version": "Versión de firmware", "time to go": "Autonomía", "consumed amphours": "Ah consumidos", "battery temperature": "Temperatura de batería",
  "low voltage alarm": "Alarma de voltaje bajo", "high voltage alarm": "Alarma de voltaje alto", "low state-of-charge alarm": "Alarma de carga baja",
  "low battery temperature alarm": "Alarma de temperatura baja", "high battery temperature alarm": "Alarma de temperatura alta",
  "starter battery voltage": "Voltaje batería de arranque", "low starter-voltage alarm": "Alarma batería de arranque baja",
  "mid-point voltage of the battery bank": "Voltaje del punto medio", "mid-point deviation of the battery bank": "Desviación del punto medio",
  "relay status": "Relé", "deepest discharge": "Descarga más profunda", "last discharge": "Última descarga", "average discharge": "Descarga promedio",
  "charge cycles": "Ciclos de carga", "number of cycles": "Ciclos de carga", "full discharges": "Descargas completas", "number of full discharges": "Descargas completas",
  "cumulative ah drawn": "Ah totales consumidos", "minimum voltage": "Voltaje mínimo", "maximum voltage": "Voltaje máximo",
  "time since last full charge": "Desde la última carga completa", "synchronisation count": "Sincronizaciones", "discharged energy": "Energía descargada",
  "charged energy": "Energía cargada", "min cell voltage": "Voltaje mínimo de celda", "max cell voltage": "Voltaje máximo de celda",
  "ve.bus state": "Estado del inversor", "switch position": "Interruptor", "active input": "Entrada activa", "active input current limit": "Límite de corriente de entrada",
  "input voltage phase 1": "Voltaje de entrada", "input current phase 1": "Corriente de entrada", "input frequency 1": "Frecuencia de entrada",
  "input power 1": "Potencia de entrada", "output voltage phase 1": "Voltaje de salida", "output current phase 1": "Corriente de salida",
  "output frequency": "Frecuencia de salida", "output power 1": "Potencia de salida", "battery voltage": "Voltaje de batería", "battery current": "Corriente de batería",
  "ve.bus error": "Error del inversor", "temperature alarm": "Alarma de temperatura", "low battery alarm": "Alarma de batería baja", "overload alarm": "Alarma de sobrecarga",
  "pv voltage": "Voltaje solar", "pv current": "Corriente solar", "pv power": "Potencia solar", "yield today": "Producción hoy", "yield yesterday": "Producción ayer",
  "maximum charge power today": "Potencia máxima hoy", "maximum charge power yesterday": "Potencia máxima ayer", "charge state": "Estado de carga",
  "charger on/off": "Cargador", "error code": "Código de error", "load state": "Salida de carga", "total yield": "Producción total",
  "tank level": "Nivel", "tank remaining fluid": "Restante", "tank capacity": "Capacidad", "tank fluid type": "Tipo de líquido",
  "temperature": "Temperatura", "humidity": "Humedad", "pressure": "Presión", "grid alarm": "Alarma de red", "ac input 1": "Entrada AC 1", "ac input 2": "Entrada AC 2",
  "speed": "Velocidad", "course": "Rumbo", "latitude": "Latitud", "longitude": "Longitud", "altitude": "Altitud", "number of satellites": "Satélites",
  "soc status": "Estado de carga", "ess scheduled charging": "Carga programada ESS", "system has normal ac loads": "Cargas AC",
};
const VALOR = { idle: "En reposo", charging: "Cargando", discharging: "Descargando", inverting: "Invirtiendo", bulk: "Carga (bulk)", absorption: "Absorción",
  float: "Flotación", storage: "Almacenamiento", off: "Apagado", on: "Encendido", "no alarm": "Sin alarma", "grid ok": "Muelle OK", "shore power": "Muelle",
  passthru: "Paso directo", "not available": "No disponible", fuel: "Combustible", "fresh water": "Agua dulce", "waste water": "Aguas grises",
  "black water (sewage)": "Aguas negras", "no error": "Sin error", warning: "Advertencia", alarm: "Alarma", "not active": "Inactivo", ok: "OK",
  "input side loads": "Del lado de la entrada", "charger only": "Solo cargador", "inverter only": "Solo inversor", "ac in 1": "Entrada AC 1", disconnected: "Desconectado" };
const es = (d) => DESC[String(d || "").trim().toLowerCase()] || d;
const esv = (v) => VALOR[String(v).trim().toLowerCase()] || String(v).replace(/(\d)\.(\d)/g, "$1,$2");
export function dispositivos(records) {
  const grupos = new Map();
  for (const r of records || []) {
    if (RUIDO.has(r.code)) continue;
    const v = r.formattedValue;
    if (v === null || v === undefined || v === "") continue;
    const key = r.Device + "|" + (r.instance ?? 0);
    if (!grupos.has(key)) grupos.set(key, { equipo: DISP[r.Device] || r.Device || "Equipo", original: r.Device, instancia: r.instance ?? 0, datos: [] });
    const g = grupos.get(key);
    if (g.datos.some((d) => d.c === r.code)) continue;
    g.datos.push({ c: r.code, d: es(r.description), v: String(esv(v)), t: r.timestamp ? r.timestamp * 1000 : null });
  }
  const orden = ["Sistema", "Monitor de baterías", "Batería", "Inversor / cargador", "Cargador solar", "Cargador de muelle", "Tanque", "Sensor de temperatura", "GPS", "Equipo GX"];
  const pos = (e) => { const i = orden.indexOf(e); return i < 0 ? 50 : i; };
  return [...grupos.values()].sort((a, b) => pos(a.equipo) - pos(b.equipo) || (a.instancia ?? 0) - (b.instancia ?? 0));
}
// Si VRM no da diagnósticos, agrupar los datos de la lista extendida por tipo de servicio
const SERV = { system: "Sistema", battery: "Monitor de baterías", vebus: "Inversor / cargador", solarcharger: "Cargador solar", tank: "Tanque", temperature: "Sensor de temperatura", gps: "GPS", settings: "Ajustes del sistema", charger: "Cargador de muelle" };
export function desdeExtendido(inst) {
  return dispositivos((inst.extended || []).filter((e) => e.dbusServiceType !== "settings" && e.dbusServiceType !== "platform").map((e) => ({ ...e, Device: SERV[e.dbusServiceType] || "Sistema" })));
}
// Energía por día (kWh): solar, muelle y consumo
export function energiaDias(rec) {
  const dias = new Map();
  const add = (code, campo) => { for (const [ts, v] of rec?.[code] || []) { const d = (dias.get(ts) || dias.set(ts, { ts, solar: 0, muelle: 0, consumo: 0, generador: 0 }).get(ts)); d[campo] += +v || 0; } };
  ["Pc", "Pb", "Pg"].forEach((c) => add(c, "solar"));
  ["Gc", "Gb"].forEach((c) => add(c, "muelle"));
  ["Gc", "Pc", "Bc"].forEach((c) => add(c, "consumo"));
  ["gc", "gb"].forEach((c) => add(c, "generador"));
  return [...dias.values()].sort((a, b) => a.ts - b.ts);
}
