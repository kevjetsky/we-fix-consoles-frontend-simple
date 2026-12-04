// English and Spanish copy for the booking flow.

export const STRINGS = {
  en: {
    pageTitle: "Book a visit",
    langToggle: "Español",
    back: "Back",
    stepOf: (n, total) => `Step ${n} of ${total}`,
    introTitle: "We come to you.",
    introSub: "Free in our Houston service area.",
    addressLabel: "Where should we come?",
    addressPlaceholder: "Street address, city, ZIP",
    addressHint: "Type the house number and street, then pick your address from the list.",
    addNumber: "Add your house number at the start, then pick the address again.",
    checkAddress: "Check my address",
    checking: "Checking…",
    addressNotFound: "We couldn't find that address. Check the spelling and include the ZIP code.",
    outsideTitle: "Sorry, we aren't serving this area right now.",
    outsideWhere: (zip, city) =>
      zip ? `ZIP code ${zip}${city ? ` (${city})` : ""} is outside our service area for now.` : "This address is outside our service area for now.",
    outsideQuestions: "Questions? Text us at (346) 667-4364",
    tryAnother: "Try another address",
    call: "Call",
    text: "Text",
    serviceTitle: "What's wrong?",
    serviceHint: "Not sure? Pick \"Something else\" at the bottom: the diagnosis is free.",
    deviceTitle: { console: "Which console?", ps5: "Which PS5?", controller: "Which controller?" },
    issueTitle: "Tell us what's happening",
    issuePlaceholder: "e.g. It turns on but won't read discs",
    continue: "Continue",
    continueNeeds: {
      service: "Pick what's wrong to continue.",
      device: { console: "Pick your console to continue.", ps5: "Pick your PS5 to continue.", controller: "Pick your controller to continue." },
      issue: "Tell us what's happening to continue.",
    },
    saveChanges: "Save changes",
    // label: the problem, as the customer would say it (the list). name: the
    // repair (summaries, confirmation, cancel page). note: the line under label.
    services: {
      hdmi: { label: "No picture on the TV", name: "HDMI port repair", note: "HDMI port repair: no signal, black screen or a loose port" },
      deep_clean_liquid_metal: { label: "Console overheats or shuts off", name: "Full deep clean + liquid metal", note: "Full deep clean, plus fresh liquid metal on a PS5" },
      hdmi_liquid_metal: { label: "No picture and the console runs hot", name: "HDMI repair + liquid metal", note: "HDMI port repair, plus fresh liquid metal on a PS5" },
      deep_clean: { label: "Full deep cleaning", name: "Full deep clean", note: "Complete teardown and internal cleaning" },
      stick_drift: { label: "Controller moves on its own", name: "Stick drift repair", note: "Stick drift: new magnetic sticks built to resist drift" },
      fan_connector: { label: "Burnt or broken fan connector", name: "Fan connector repair", note: "Fan connector rebuilt on the board" },
      other: { label: "Something else, or not sure", name: "Diagnostic", note: "Tell us what's happening: free diagnostic" },
    },
    consoles: { ps5: "PS5", ps5_slim: "PS5 Slim", ps5_pro: "PS5 Pro", xbox_series_x: "Xbox Series X", xbox_series_s: "Xbox Series S", ps4: "PS4", xbox_one: "Xbox One", other: "Other" },
    controllers: { dualsense: "PS5 controller", dualshock4: "PS4 controller", xbox_controller: "Xbox controller", other_controller: "Other controller" },
    from: "from",
    free: "Free",
    dayTitle: "Pick a day",
    checkingRoute: "Checking which days fit your address…",
    today: "Today",
    tomorrow: "Tomorrow",
    openCount: (n) => (n === 1 ? "1 open" : `${n} open`),
    full: "Full",
    timeTitle: "Pick an arrival window",
    timeSub: "We arrive within the hour you pick.",
    windowLabel: (start, end) => `${start} to ${end}`,
    best: "Recommended",
    fullyBooked: "Fully booked, pick another day",
    noDays: "No times fit your address this week. Text us and we'll find one.",
    pickAnotherDay: "Pick another day",
    holding: "Holding…",
    slotTaken: "That time was just taken. Here are the latest openings.",
    holdExpired: "Your hold expired. Here are the latest openings.",
    heldFor: (mmss) => `We're holding this time for ${mmss}`,
    detailsTitle: "Your details",
    name: "Name",
    phone: "Mobile phone",
    email: "Email (optional)",
    emailHint: "We'll email your confirmation, with a link to cancel if plans change.",
    notes: "Notes (optional)",
    notesPlaceholder: "Gate code, apartment number, parking…",
    smsConsent: "Text me booking updates. Msg & data rates may apply. Reply STOP to opt out.",
    review: "Review booking",
    summary: "Your visit",
    when: "When",
    where: "Where",
    what: "What",
    price: "Price",
    priceFrom: (price) => `from ${price}`,
    // Liquid metal is PS5 only: on another console the same problem gets the repair without it.
    noLiquidMetal: (device, repair, price) => `Liquid metal is for the PS5, so for your ${device} this is the ${repair}${price ? ` (${price})` : ""}.`,
    freeDiagnostic: "Free diagnostic",
    edit: "Edit",
    confirmTitle: "Confirm your booking",
    confirmSub: "No payment needed to book.",
    confirm: "Confirm booking",
    booking: "Booking…",
    doneTitle: "You're booked!",
    doneSub: "See you soon. Here are your details:",
    willText: "We'll text you when we're on the way.",
    questions: "Questions or changes? Text us:",
    textUs: (phone) => `Text ${phone}`,
    textBody: (id) => `Hi! About my booking ${id}: `,
    textBodyBook: "Hi! I'd like to book a console repair.",
    addToCalendar: "Add to calendar",
    googleCalendar: "Google Calendar",
    appleCalendar: "Apple / Outlook (.ics)",
    bookingId: "Booking",
    errors: {
      network: "Couldn't reach our booking system. Check your connection and try again.",
      retry: "Try again",
      invalid_name: "Please enter your name.",
      invalid_phone: "Please enter a valid US mobile number.",
      invalid_email: "That email doesn't look right.",
      issue_required: "Please tell us what's wrong.",
      phone_cap: "This phone number already has 2 upcoming visits. Call or text us to book more.",
      address_cap: "This address already has a visit that day. Call or text us if you need another.",
      rate_limited: "Too many tries. Please wait a bit, or call or text us.",
      unavailable: "Online booking is busy right now. Please call or text us to book.",
      generic: "Something went wrong. Please try again, or call or text us.",
    },
    disabledTitle: "Book by phone or text",
    disabledSub: "Online booking isn't available right now. We answer fast:",
    demoBanner: "Beta preview: bookings go on the real We-Fix-Consoles calendar.",
    sessionExpired: "That took a while, so please enter your address again.",
    badges: { warranty: "40-day warranty", noFix: "No fix, no fee", door: "At your door" },
    cancel: {
      pageTitle: "Your visit",
      loading: "Opening your booking…",
      title: "Cancel your visit?",
      sub: "If you cancel, this time opens up for someone else.",
      button: "Cancel my visit",
      keep: "Keep my visit",
      cancelling: "Cancelling…",
      doneTitle: "Your visit is cancelled",
      doneSub: "Thanks for letting us know. We've told the technician.",
      already: "This visit is already cancelled.",
      tooLate: "This visit has already started, so it can't be cancelled online.",
      linkInvalid: "This cancel link doesn't work. Open it again from your confirmation email, or text us.",
      notFound: "We couldn't find this booking. Text us and we'll sort it out.",
      bookAgain: "Book a new visit",
      textUs: "Text us",
    },
  },
  es: {
    pageTitle: "Reserve una visita",
    langToggle: "English",
    back: "Atrás",
    stepOf: (n, total) => `Paso ${n} de ${total}`,
    introTitle: "Vamos a su casa.",
    introSub: "Gratis en nuestra zona de servicio de Houston.",
    addressLabel: "¿A dónde vamos?",
    addressPlaceholder: "Dirección, ciudad, código postal",
    addressHint: "Escriba el número y la calle, y elija su dirección de la lista.",
    addNumber: "Agregue el número de su casa al principio y elija la dirección otra vez.",
    checkAddress: "Verificar mi dirección",
    checking: "Verificando…",
    addressNotFound: "No encontramos esa dirección. Revise cómo está escrita e incluya el código postal.",
    outsideTitle: "Lo sentimos, por ahora no damos servicio en esta zona.",
    outsideWhere: (zip, city) =>
      zip ? `El código postal ${zip}${city ? ` (${city})` : ""} está fuera de nuestra zona de servicio por ahora.` : "Esta dirección está fuera de nuestra zona de servicio por ahora.",
    outsideQuestions: "¿Preguntas? Escríbanos al (346) 667-4364",
    tryAnother: "Probar otra dirección",
    call: "Llamar",
    text: "Mensaje",
    serviceTitle: "¿Qué le pasa a su equipo?",
    serviceHint: "¿No sabe? Elija \"Otra cosa\" al final: el diagnóstico es gratis.",
    deviceTitle: { console: "¿Qué consola?", ps5: "¿Qué PS5?", controller: "¿Qué control?" },
    issueTitle: "Cuéntenos qué pasa",
    issuePlaceholder: "p. ej. Prende pero no lee los discos",
    continue: "Continuar",
    continueNeeds: {
      service: "Elija qué le pasa para continuar.",
      device: { console: "Elija su consola para continuar.", ps5: "Elija su PS5 para continuar.", controller: "Elija su control para continuar." },
      issue: "Cuéntenos qué pasa para continuar.",
    },
    saveChanges: "Guardar cambios",
    services: {
      hdmi: { label: "No hay imagen en la TV", name: "Reparación de puerto HDMI", note: "Reparación de puerto HDMI: sin señal, pantalla negra o puerto flojo" },
      deep_clean_liquid_metal: { label: "La consola se calienta o se apaga", name: "Limpieza profunda + metal líquido", note: "Limpieza profunda, más metal líquido nuevo en un PS5" },
      hdmi_liquid_metal: { label: "Sin imagen y la consola se calienta", name: "HDMI + metal líquido", note: "Reparación de puerto HDMI, más metal líquido nuevo en un PS5" },
      deep_clean: { label: "Limpieza profunda completa", name: "Limpieza profunda completa", note: "Se desarma por completo y se limpia por dentro" },
      stick_drift: { label: "El control se mueve solo", name: "Reparación de joystick que se mueve solo", note: "Stick drift: palancas magnéticas nuevas, hechas para no desviarse" },
      fan_connector: { label: "Conector del ventilador quemado o roto", name: "Reparación del conector del ventilador", note: "Reconstruimos el conector en la placa" },
      other: { label: "Otra cosa, o no sé qué tiene", name: "Diagnóstico", note: "Cuéntenos qué pasa: diagnóstico gratis" },
    },
    consoles: { ps5: "PS5", ps5_slim: "PS5 Slim", ps5_pro: "PS5 Pro", xbox_series_x: "Xbox Series X", xbox_series_s: "Xbox Series S", ps4: "PS4", xbox_one: "Xbox One", other: "Otra" },
    controllers: { dualsense: "Control de PS5", dualshock4: "Control de PS4", xbox_controller: "Control de Xbox", other_controller: "Otro control" },
    from: "desde",
    free: "Gratis",
    dayTitle: "Elija un día",
    checkingRoute: "Buscando los días que le quedan a su dirección…",
    today: "Hoy",
    tomorrow: "Mañana",
    openCount: (n) => (n === 1 ? "1 libre" : `${n} libres`),
    full: "Lleno",
    timeTitle: "Elija su horario de llegada",
    timeSub: "Llegamos dentro de la hora que elija.",
    windowLabel: (start, end) => `${start} a ${end}`,
    best: "Recomendado",
    fullyBooked: "Día lleno, elija otro día",
    noDays: "No hay horarios para su dirección esta semana. Escríbanos y buscamos uno.",
    pickAnotherDay: "Elegir otro día",
    holding: "Reservando…",
    slotTaken: "Esa hora se acaba de ocupar. Estos son los horarios libres.",
    holdExpired: "Su reserva temporal venció. Estos son los horarios libres.",
    heldFor: (mmss) => `Le guardamos esta hora por ${mmss}`,
    detailsTitle: "Sus datos",
    name: "Nombre",
    phone: "Celular",
    email: "Correo (opcional)",
    emailHint: "Le enviaremos la confirmación, con un enlace para cancelar si cambian sus planes.",
    notes: "Notas (opcional)",
    notesPlaceholder: "Código del portón, número de apartamento, estacionamiento…",
    smsConsent: "Envíenme mensajes sobre mi cita. Pueden aplicar tarifas. Responda STOP para cancelar.",
    review: "Revisar la cita",
    summary: "Su visita",
    when: "Cuándo",
    where: "Dónde",
    what: "Qué",
    price: "Precio",
    priceFrom: (price) => `desde ${price}`,
    noLiquidMetal: (device, repair, price) => `El metal líquido es solo para el PS5, así que para su ${device} es la ${repair}${price ? ` (${price})` : ""}.`,
    freeDiagnostic: "Diagnóstico gratis",
    edit: "Cambiar",
    confirmTitle: "Confirme su cita",
    confirmSub: "No se necesita pago para reservar.",
    confirm: "Confirmar cita",
    booking: "Reservando…",
    doneTitle: "¡Cita confirmada!",
    doneSub: "Nos vemos pronto. Estos son sus datos:",
    willText: "Le enviaremos un mensaje cuando vayamos en camino.",
    questions: "¿Preguntas o cambios? Escríbanos:",
    textUs: (phone) => `Mensaje al ${phone}`,
    textBody: (id) => `¡Hola! Sobre mi cita ${id}: `,
    textBodyBook: "¡Hola! Quiero agendar una reparación de consola.",
    addToCalendar: "Agregar al calendario",
    googleCalendar: "Google Calendar",
    appleCalendar: "Apple / Outlook (.ics)",
    bookingId: "Reserva",
    errors: {
      network: "No pudimos conectar con el sistema de citas. Revise su conexión e intente de nuevo.",
      retry: "Intentar de nuevo",
      invalid_name: "Escriba su nombre.",
      invalid_phone: "Escriba un número de celular válido de EE. UU.",
      invalid_email: "Ese correo no parece correcto.",
      issue_required: "Díganos qué le pasa.",
      phone_cap: "Este número ya tiene 2 citas próximas. Llámenos o escríbanos para reservar más.",
      address_cap: "Esta dirección ya tiene una cita ese día. Llámenos o escríbanos si necesita otra.",
      rate_limited: "Demasiados intentos. Espere un poco, o llámenos o escríbanos.",
      unavailable: "Las citas en línea están ocupadas ahora. Llámenos o escríbanos para reservar.",
      generic: "Algo salió mal. Intente de nuevo, o llámenos o escríbanos.",
    },
    disabledTitle: "Reserve por teléfono o mensaje",
    disabledSub: "Las citas en línea no están disponibles ahora. Respondemos rápido:",
    demoBanner: "Vista previa beta: las citas van al calendario real de We-Fix-Consoles.",
    sessionExpired: "Pasó un rato, así que escriba su dirección otra vez.",
    badges: { warranty: "Garantía de 40 días", noFix: "Sin reparación, no se cobra", door: "En su puerta" },
    cancel: {
      pageTitle: "Su cita",
      loading: "Abriendo su reserva…",
      title: "¿Cancelar su cita?",
      sub: "Si cancela, este horario queda libre para otra persona.",
      button: "Cancelar mi cita",
      keep: "Mantener mi cita",
      cancelling: "Cancelando…",
      doneTitle: "Su cita está cancelada",
      doneSub: "Gracias por avisarnos. Ya le dijimos al técnico.",
      already: "Esta cita ya está cancelada.",
      tooLate: "Esta cita ya empezó, así que no se puede cancelar en línea.",
      linkInvalid: "Este enlace para cancelar no funciona. Ábralo otra vez desde su correo de confirmación, o escríbanos.",
      notFound: "No encontramos esta reserva. Escríbanos y lo resolvemos.",
      bookAgain: "Reservar otra visita",
      textUs: "Escríbanos",
    },
  },
};

export const TIMEZONE = "America/Chicago";

// "3:00 PM" in Houston time.
export function clock(iso) {
  return new Intl.DateTimeFormat("en-US", { timeZone: TIMEZONE, hour: "numeric", minute: "2-digit" }).format(new Date(iso)).replace(/ /g, " ");
}

// "3:00 to 4:00 PM"
export function windowText(startIso, endIso, t) {
  const start = clock(startIso);
  const end = clock(endIso);
  const sameHalf = start.slice(-2) === end.slice(-2);
  return t.windowLabel(sameHalf ? start.replace(/ (AM|PM)$/, "") : start, end);
}

// "Wed Nov 26" / "mié 26 nov"
export function dayText(dateString, lang) {
  const at = new Date(`${dateString}T12:00:00Z`);
  const part = (options) => new Intl.DateTimeFormat(lang === "es" ? "es-US" : "en-US", { timeZone: "UTC", ...options }).format(at).replace(/\.$/, "");
  return lang === "es" ? `${part({ weekday: "short" })} ${part({ day: "numeric" })} ${part({ month: "short" })}` : `${part({ weekday: "short" })} ${part({ month: "short" })} ${part({ day: "numeric" })}`;
}

// "Nov 26" / "26 nov"
export function monthDayText(dateString, lang) {
  const at = new Date(`${dateString}T12:00:00Z`);
  const part = (options) => new Intl.DateTimeFormat(lang === "es" ? "es-US" : "en-US", { timeZone: "UTC", ...options }).format(at).replace(/\.$/, "");
  return lang === "es" ? `${part({ day: "numeric" })} ${part({ month: "short" })}` : `${part({ month: "short" })} ${part({ day: "numeric" })}`;
}

// "Wednesday, November 26" / "miércoles, 26 de noviembre", for a YYYY-MM-DD date.
export function longDateText(dateString, lang) {
  return new Intl.DateTimeFormat(lang === "es" ? "es-US" : "en-US", { timeZone: "UTC", weekday: "long", month: "long", day: "numeric" }).format(
    new Date(`${dateString}T12:00:00Z`)
  );
}

// "Wednesday, November 26" / "miércoles, 26 de noviembre"
export function longDayText(iso, lang) {
  return new Intl.DateTimeFormat(lang === "es" ? "es-US" : "en-US", { timeZone: TIMEZONE, weekday: "long", month: "long", day: "numeric" }).format(new Date(iso));
}

// Today's date in Houston, YYYY-MM-DD.
export function houstonToday(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIMEZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}
