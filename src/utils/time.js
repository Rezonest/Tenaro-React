// Time-zone helpers built on Intl.DateTimeFormat (no libraries). Plain JS so Node can test them too.

/** UTC offset of a time zone at `now`, e.g. 'UTC+5:30', 'UTC+3', 'UTC'. */
export function utcOffset(now, timeZone) {
  const name = new Intl.DateTimeFormat('en-GB', { timeZone, timeZoneName: 'shortOffset' })
    .formatToParts(now)
    .find((p) => p.type === 'timeZoneName')?.value;
  return (name ?? 'GMT').replace('GMT', 'UTC');
}
