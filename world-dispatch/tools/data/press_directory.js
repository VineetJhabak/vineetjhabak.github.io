// Directory of leading news outlets by country. Each: [name, https url, language, kind?]
// kind: state = owned/run by a government · public = publicly funded broadcaster · agency = wire service · indep = independent/non-profit or exile outlet
// Only outlets whose ownership model is clear carry a kind; everything else is left unlabelled.
module.exports = {
  kinds: {
    state: 'Owned, run or funded by a government',
    public: 'Publicly funded broadcaster',
    agency: 'News agency (wire service)',
    indep: 'Independent or non-profit'
  },
  regions: ['Americas', 'Europe', 'Middle East', 'Africa', 'South Asia', 'East & Southeast Asia', 'Oceania & Central Asia', 'Global agencies'],
  countries: [
    ['Global agencies', 'UN', 'Global agencies', [
      ['Reuters', 'https://www.reuters.com', 'en', 'agency'],
      ['The Associated Press', 'https://apnews.com', 'en', 'agency'],
      ['Agence France-Presse', 'https://www.afp.com/en', 'en', 'agency'],
      ['Bloomberg', 'https://www.bloomberg.com', 'en']
    ]],
    ['United States', 'US', 'Americas', [
      ['The New York Times', 'https://www.nytimes.com', 'en'],
      ['The Washington Post', 'https://www.washingtonpost.com', 'en'],
      ['The Wall Street Journal', 'https://www.wsj.com', 'en'],
      ['NPR', 'https://www.npr.org', 'en', 'public'],
      ['PBS NewsHour', 'https://www.pbs.org/newshour', 'en', 'public']
    ]],
    ['Canada', 'CA', 'Americas', [
      ['CBC News', 'https://www.cbc.ca/news', 'en', 'public'],
      ['The Globe and Mail', 'https://www.theglobeandmail.com', 'en'],
      ['Global News', 'https://globalnews.ca', 'en']
    ]],
    ['Mexico', 'MX', 'Americas', [
      ['El Universal', 'https://www.eluniversal.com.mx', 'es'],
      ['Mexico News Daily', 'https://mexiconewsdaily.com', 'en']
    ]],
    ['Brazil', 'BR', 'Americas', [
      ['Folha de S.Paulo', 'https://www.folha.uol.com.br', 'pt'],
      ['O Globo', 'https://oglobo.globo.com', 'pt']
    ]],
    ['Argentina', 'AR', 'Americas', [
      ['Clarín', 'https://www.clarin.com', 'es'],
      ['La Nación', 'https://www.lanacion.com.ar', 'es']
    ]],
    ['Chile', 'CL', 'Americas', [['La Tercera', 'https://www.latercera.com', 'es']]],
    ['Colombia', 'CO', 'Americas', [['El Tiempo', 'https://www.eltiempo.com', 'es']]],
    ['Peru', 'PE', 'Americas', [['El Comercio', 'https://elcomercio.pe', 'es']]],

    ['United Kingdom', 'GB', 'Europe', [
      ['BBC News', 'https://www.bbc.com/news', 'en', 'public'],
      ['The Guardian', 'https://www.theguardian.com', 'en'],
      ['Financial Times', 'https://www.ft.com', 'en']
    ]],
    ['Ireland', 'IE', 'Europe', [
      ['The Irish Times', 'https://www.irishtimes.com', 'en'],
      ['RTÉ News', 'https://www.rte.ie/news', 'en', 'public']
    ]],
    ['Serbia', 'RS', 'Europe', [
      ['N1 Serbia', 'https://n1info.rs', 'en'],
      ['Vreme', 'https://vreme.com', 'en']
    ]],
    ['Czechia', 'CZ', 'Europe', [
      ['Radio Free Europe/Radio Liberty', 'https://www.rferl.org', 'en']
    ]],
    ['France', 'FR', 'Europe', [
      ['Le Monde', 'https://www.lemonde.fr', 'fr'],
      ['Le Figaro', 'https://www.lefigaro.fr', 'fr'],
      ['Euronews', 'https://www.euronews.com', 'en'],
      ['France 24', 'https://www.france24.com/en', 'en', 'public']
    ]],
    ['Germany', 'DE', 'Europe', [
      ['Der Spiegel', 'https://www.spiegel.de', 'de'],
      ['Süddeutsche Zeitung', 'https://www.sueddeutsche.de', 'de'],
      ['Deutsche Welle', 'https://www.dw.com/en', 'en', 'public']
    ]],
    ['Spain', 'ES', 'Europe', [
      ['El País', 'https://elpais.com', 'es'],
      ['El Mundo', 'https://www.elmundo.es', 'es']
    ]],
    ['Italy', 'IT', 'Europe', [
      ['Corriere della Sera', 'https://www.corriere.it', 'it'],
      ['La Repubblica', 'https://www.repubblica.it', 'it'],
      ['ANSA', 'https://www.ansa.it/english', 'en', 'agency']
    ]],
    ['Netherlands', 'NL', 'Europe', [
      ['NOS', 'https://nos.nl', 'nl', 'public'],
      ['NRC', 'https://www.nrc.nl', 'nl']
    ]],
    ['Sweden', 'SE', 'Europe', [['Dagens Nyheter', 'https://www.dn.se', 'sv']]],
    ['Norway', 'NO', 'Europe', [['NRK', 'https://www.nrk.no', 'no', 'public']]],
    ['Switzerland', 'CH', 'Europe', [['Neue Zürcher Zeitung', 'https://www.nzz.ch', 'de']]],
    ['Poland', 'PL', 'Europe', [
      ['Gazeta Wyborcza', 'https://wyborcza.pl', 'pl'],
      ['Notes from Poland', 'https://notesfrompoland.com', 'en']
    ]],
    ['Greece', 'GR', 'Europe', [['Kathimerini', 'https://www.ekathimerini.com', 'en']]],
    ['Ukraine', 'UA', 'Europe', [
      ['The Kyiv Independent', 'https://kyivindependent.com', 'en', 'indep'],
      ['Ukrinform', 'https://www.ukrinform.net', 'en', 'state']
    ]],
    ['Russia', 'RU', 'Europe', [
      ['TASS', 'https://tass.com', 'en', 'state'],
      ['Kommersant', 'https://www.kommersant.ru', 'ru'],
      ['The Moscow Times', 'https://www.themoscowtimes.com', 'en', 'indep']
    ]],
    ['Türkiye', 'TR', 'Europe', [
      ['Hürriyet Daily News', 'https://www.hurriyetdailynews.com', 'en'],
      ['Daily Sabah', 'https://www.dailysabah.com', 'en'],
      ['Anadolu Agency', 'https://www.aa.com.tr/en', 'en', 'state'],
      ['TRT World', 'https://www.trtworld.com', 'en', 'state']
    ]],

    ['Qatar', 'QA', 'Middle East', [['Al Jazeera', 'https://www.aljazeera.com', 'en', 'state']]],
    ['United Arab Emirates', 'AE', 'Middle East', [
      ['The National', 'https://www.thenationalnews.com', 'en'],
      ['Gulf News', 'https://gulfnews.com', 'en'],
      ['Khaleej Times', 'https://www.khaleejtimes.com', 'en']
    ]],
    ['Saudi Arabia', 'SA', 'Middle East', [['Arab News', 'https://www.arabnews.com', 'en']]],
    ['Kuwait', 'KW', 'Middle East', [['Kuwait Times', 'https://kuwaittimes.com', 'en']]],
    ['Israel', 'IL', 'Middle East', [
      ['Haaretz', 'https://www.haaretz.com', 'en'],
      ['The Times of Israel', 'https://www.timesofisrael.com', 'en'],
      ['The Jerusalem Post', 'https://www.jpost.com', 'en']
    ]],
    ['Iran', 'IR', 'Middle East', [
      ['IRNA', 'https://en.irna.ir', 'en', 'state'],
      ['Tehran Times', 'https://www.tehrantimes.com', 'en']
    ]],
    ['Egypt', 'EG', 'Middle East', [['Al-Ahram Weekly', 'https://english.ahram.org.eg', 'en', 'state']]],
    ['Lebanon', 'LB', 'Middle East', [['L’Orient Today', 'https://today.lorientlejour.com', 'en']]],
    ['Jordan', 'JO', 'Middle East', [['The Jordan Times', 'https://www.jordantimes.com', 'en']]],

    ['South Africa', 'ZA', 'Africa', [
      ['News24', 'https://www.news24.com', 'en'],
      ['Daily Maverick', 'https://www.dailymaverick.co.za', 'en'],
      ['Mail & Guardian', 'https://mg.co.za', 'en']
    ]],
    ['Nigeria', 'NG', 'Africa', [
      ['Punch', 'https://punchng.com', 'en'],
      ['Premium Times', 'https://www.premiumtimesng.com', 'en']
    ]],
    ['Kenya', 'KE', 'Africa', [
      ['Daily Nation', 'https://nation.africa', 'en'],
      ['The Standard', 'https://www.standardmedia.co.ke', 'en']
    ]],
    ['Ethiopia', 'ET', 'Africa', [['Addis Standard', 'https://addisstandard.com', 'en']]],
    ['Ghana', 'GH', 'Africa', [['Graphic Online', 'https://www.graphic.com.gh', 'en']]],
    ['Uganda', 'UG', 'Africa', [['Daily Monitor', 'https://www.monitor.co.ug', 'en']]],
    ['Morocco', 'MA', 'Africa', [
      ['Hespress English', 'https://en.hespress.com', 'en'],
      ['Morocco World News', 'https://www.moroccoworldnews.com', 'en']
    ]],

    ['India', 'IN', 'South Asia', [
      ['The Hindu', 'https://www.thehindu.com', 'en'],
      ['The Times of India', 'https://timesofindia.indiatimes.com', 'en'],
      ['The Indian Express', 'https://indianexpress.com', 'en'],
      ['Hindustan Times', 'https://www.hindustantimes.com', 'en'],
      ['Business Standard', 'https://www.business-standard.com', 'en'],
      ['The Telegraph (Kolkata)', 'https://www.telegraphindia.com', 'en'],
      ['Anandabazar Patrika', 'https://www.anandabazar.com', 'bn'],
      ['Press Trust of India', 'https://www.ptinews.com', 'en', 'agency']
    ]],
    ['Pakistan', 'PK', 'South Asia', [
      ['Dawn', 'https://www.dawn.com', 'en'],
      ['The News International', 'https://www.thenews.com.pk', 'en']
    ]],
    ['Bangladesh', 'BD', 'South Asia', [
      ['The Daily Star', 'https://www.thedailystar.net', 'en'],
      ['Prothom Alo English', 'https://en.prothomalo.com', 'en']
    ]],
    ['Sri Lanka', 'LK', 'South Asia', [['Daily Mirror', 'https://www.dailymirror.lk', 'en']]],
    ['Nepal', 'NP', 'South Asia', [['The Kathmandu Post', 'https://kathmandupost.com', 'en']]],

    ['China', 'CN', 'East & Southeast Asia', [
      ['Xinhua', 'https://english.news.cn', 'en', 'state'],
      ['China Daily', 'https://www.chinadaily.com.cn', 'en', 'state'],
      ['Caixin Global', 'https://www.caixinglobal.com', 'en']
    ]],
    ['Hong Kong', 'HK', 'East & Southeast Asia', [['South China Morning Post', 'https://www.scmp.com', 'en']]],
    ['Japan', 'JP', 'East & Southeast Asia', [
      ['The Japan Times', 'https://www.japantimes.co.jp', 'en'],
      ['NHK World', 'https://www3.nhk.or.jp/nhkworld', 'en', 'public'],
      ['The Asahi Shimbun', 'https://www.asahi.com/ajw', 'en'],
      ['Nikkei Asia', 'https://asia.nikkei.com', 'en']
    ]],
    ['South Korea', 'KR', 'East & Southeast Asia', [
      ['Yonhap', 'https://en.yna.co.kr', 'en', 'agency'],
      ['The Korea Herald', 'https://www.koreaherald.com', 'en'],
      ['The Korea Times', 'https://www.koreatimes.co.kr', 'en']
    ]],
    ['Taiwan', 'TW', 'East & Southeast Asia', [
      ['Focus Taiwan (CNA)', 'https://focustaiwan.tw', 'en', 'agency'],
      ['Taipei Times', 'https://www.taipeitimes.com', 'en']
    ]],
    ['Singapore', 'SG', 'East & Southeast Asia', [
      ['The Straits Times', 'https://www.straitstimes.com', 'en'],
      ['CNA', 'https://www.channelnewsasia.com', 'en']
    ]],
    ['Malaysia', 'MY', 'East & Southeast Asia', [
      ['The Star', 'https://www.thestar.com.my', 'en'],
      ['Malay Mail', 'https://www.malaymail.com', 'en']
    ]],
    ['Indonesia', 'ID', 'East & Southeast Asia', [
      ['The Jakarta Post', 'https://www.thejakartapost.com', 'en'],
      ['Kompas', 'https://www.kompas.com', 'id']
    ]],
    ['Philippines', 'PH', 'East & Southeast Asia', [
      ['Philippine Daily Inquirer', 'https://www.inquirer.net', 'en'],
      ['Rappler', 'https://www.rappler.com', 'en']
    ]],
    ['Thailand', 'TH', 'East & Southeast Asia', [['Bangkok Post', 'https://www.bangkokpost.com', 'en']]],
    ['Vietnam', 'VN', 'East & Southeast Asia', [
      ['VnExpress International', 'https://e.vnexpress.net', 'en'],
      ['Vietnam News', 'https://vietnamnews.vn', 'en', 'state']
    ]],
    ['Myanmar', 'MM', 'East & Southeast Asia', [['The Irrawaddy', 'https://www.irrawaddy.com', 'en', 'indep']]],

    ['Australia', 'AU', 'Oceania & Central Asia', [
      ['ABC News', 'https://www.abc.net.au/news', 'en', 'public'],
      ['The Sydney Morning Herald', 'https://www.smh.com.au', 'en'],
      ['The Australian', 'https://www.theaustralian.com.au', 'en']
    ]],
    ['New Zealand', 'NZ', 'Oceania & Central Asia', [
      ['NZ Herald', 'https://www.nzherald.co.nz', 'en'],
      ['1News', 'https://www.1news.co.nz', 'en'],
      ['RNZ', 'https://www.rnz.co.nz', 'en', 'public']
    ]],
    ['Kazakhstan', 'KZ', 'Oceania & Central Asia', [['The Astana Times', 'https://astanatimes.com', 'en']]],
    ['Afghanistan', 'AF', 'Oceania & Central Asia', [['TOLOnews', 'https://tolonews.com', 'en']]]
  ]
};
