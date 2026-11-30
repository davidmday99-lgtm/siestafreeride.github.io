document.querySelectorAll('[data-event-expires]').forEach((card) => {
  // Each timestamp includes the event's Florida time zone offset.
  if (Date.parse(card.dataset.eventExpires) <= Date.now()) {
    card.remove();
  }
});
