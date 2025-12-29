// Timezone data organized by country
export const countryTimezones = {
  'Afghanistan': ['Asia/Kabul'],
  'Albania': ['Europe/Tirane'],
  'Algeria': ['Africa/Algiers'],
  'Andorra': ['Europe/Andorra'],
  'Angola': ['Africa/Luanda'],
  'Argentina': [
    'America/Argentina/Buenos_Aires', 'America/Argentina/Cordoba',
    'America/Argentina/Salta', 'America/Argentina/Jujuy',
    'America/Argentina/Tucuman', 'America/Argentina/Catamarca',
    'America/Argentina/La_Rioja', 'America/Argentina/San_Juan',
    'America/Argentina/Mendoza', 'America/Argentina/San_Luis',
    'America/Argentina/Rio_Gallegos', 'America/Argentina/Ushuaia'
  ],
  'Armenia': ['Asia/Yerevan'],
  'Australia': [
    'Australia/Lord_Howe', 'Antarctica/Macquarie', 'Australia/Hobart',
    'Australia/Melbourne', 'Australia/Sydney', 'Australia/Broken_Hill',
    'Australia/Brisbane', 'Australia/Lindeman', 'Australia/Adelaide',
    'Australia/Darwin', 'Australia/Perth', 'Australia/Eucla'
  ],
  'Austria': ['Europe/Vienna'],
  'Azerbaijan': ['Asia/Baku'],
  'Bahrain': ['Asia/Bahrain'],
  'Bangladesh': ['Asia/Dhaka'],
  'Belgium': ['Europe/Brussels'],
  'Brazil': [
    'America/Noronha', 'America/Belem', 'America/Fortaleza', 'America/Recife',
    'America/Araguaina', 'America/Maceio', 'America/Bahia', 'America/Sao_Paulo',
    'America/Campo_Grande', 'America/Cuiaba', 'America/Santarem', 'America/Porto_Velho',
    'America/Boa_Vista', 'America/Manaus', 'America/Eirunepe', 'America/Rio_Branco'
  ],
  'Canada': [
    'America/St_Johns', 'America/Halifax', 'America/Glace_Bay', 'America/Moncton',
    'America/Goose_Bay', 'America/Blanc-Sablon', 'America/Toronto', 'America/Iqaluit',
    'America/Atikokan', 'America/Winnipeg', 'America/Resolute', 'America/Rankin_Inlet',
    'America/Regina', 'America/Swift_Current', 'America/Edmonton', 'America/Cambridge_Bay',
    'America/Inuvik', 'America/Creston', 'America/Dawson_Creek', 'America/Fort_Nelson',
    'America/Whitehorse', 'America/Dawson', 'America/Vancouver'
  ],
  'China': ['Asia/Shanghai', 'Asia/Urumqi'],
  'France': ['Europe/Paris'],
  'Germany': ['Europe/Berlin', 'Europe/Busingen'],
  'India': ['Asia/Kolkata'],
  'Indonesia': ['Asia/Jakarta', 'Asia/Pontianak', 'Asia/Makassar', 'Asia/Jayapura'],
  'Iran': ['Asia/Tehran'],
  'Iraq': ['Asia/Baghdad'],
  'Israel': ['Asia/Jerusalem'],
  'Italy': ['Europe/Rome'],
  'Japan': ['Asia/Tokyo'],
  'Jordan': ['Asia/Amman'],
  'Kazakhstan': ['Asia/Almaty', 'Asia/Aqtau', 'Asia/Aqtobe', 'Asia/Oral', 'Asia/Qostanay', 'Asia/Qyzylorda'],
  'Kuwait': ['Asia/Kuwait'],
  'Lebanon': ['Asia/Beirut'],
  'Malaysia': ['Asia/Kuala_Lumpur', 'Asia/Kuching'],
  'Mexico': [
    'America/Mexico_City', 'America/Cancun', 'America/Merida', 'America/Monterrey',
    'America/Matamoros', 'America/Chihuahua', 'America/Ciudad_Juarez', 'America/Ojinaga',
    'America/Mazatlan', 'America/Bahia_Banderas', 'America/Hermosillo', 'America/Tijuana'
  ],
  'Netherlands': ['Europe/Amsterdam'],
  'New Zealand': ['Pacific/Auckland', 'Pacific/Chatham'],
  'Norway': ['Europe/Oslo', 'Arctic/Longyearbyen'],
  'Pakistan': ['Asia/Karachi'],
  'Philippines': ['Asia/Manila'],
  'Poland': ['Europe/Warsaw'],
  'Portugal': ['Europe/Lisbon', 'Atlantic/Azores', 'Atlantic/Madeira'],
  'Qatar': ['Asia/Qatar'],
  'Russia': [
    'Europe/Kaliningrad', 'Europe/Moscow', 'Europe/Kirov', 'Europe/Volgograd',
    'Europe/Astrakhan', 'Europe/Saratov', 'Europe/Ulyanovsk', 'Europe/Samara',
    'Asia/Yekaterinburg', 'Asia/Omsk', 'Asia/Novosibirsk', 'Asia/Barnaul',
    'Asia/Tomsk', 'Asia/Novokuznetsk', 'Asia/Krasnoyarsk', 'Asia/Irkutsk',
    'Asia/Chita', 'Asia/Yakutsk', 'Asia/Khandyga', 'Asia/Vladivostok',
    'Asia/Ust-Nera', 'Asia/Magadan', 'Asia/Sakhalin', 'Asia/Srednekolymsk',
    'Asia/Kamchatka', 'Asia/Anadyr'
  ],
  'Saudi Arabia': ['Asia/Riyadh'],
  'Singapore': ['Asia/Singapore'],
  'South Africa': ['Africa/Johannesburg'],
  'South Korea': ['Asia/Seoul'],
  'Spain': ['Europe/Madrid', 'Africa/Ceuta', 'Atlantic/Canary'],
  'Sweden': ['Europe/Stockholm'],
  'Switzerland': ['Europe/Zurich'],
  'Syria': ['Asia/Damascus'],
  'Thailand': ['Asia/Bangkok'],
  'Turkey': ['Europe/Istanbul'],
  'Ukraine': ['Europe/Kiev', 'Europe/Simferopol'],
  'United Arab Emirates': ['Asia/Dubai'],
  'United Kingdom': ['Europe/London'],
  'United States': [
    'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles',
    'America/Phoenix', 'America/Anchorage', 'America/Adak', 'Pacific/Honolulu',
    'America/Detroit', 'America/Indiana/Indianapolis', 'America/Indiana/Vincennes',
    'America/North_Dakota/Center', 'America/Boise', 'America/Juneau',
    'America/Sitka', 'America/Nome', 'America/Metlakatla', 'America/Yakutat'
  ],
  'Vietnam': ['Asia/Ho_Chi_Minh']
};

// Create a flat list of all timezones with country labels
export const allTimezones = [];

Object.entries(countryTimezones).forEach(([country, timezones]) => {
  timezones.forEach(timezone => {
    allTimezones.push({
      value: timezone,
      label: `${timezone} (${country})`
    });
  });
});

// Sort by timezone name
allTimezones.sort((a, b) => a.value.localeCompare(b.value));

// Get timezones for a specific country
export const getTimezonesForCountry = (country) => {
  return countryTimezones[country] || [];
};

// Get all countries
export const getAllCountries = () => {
  return Object.keys(countryTimezones).sort();
};
