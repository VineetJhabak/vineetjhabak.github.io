// Builds press_leads.json: day-of headlines by outlet (paraphrased) + a cross-outlet coverage list.
// Al Jazeera's block was read from its site feed; every other block was read from web-search results dated 1–2 Dec 2026.
const fs = require('fs'), path = require('path');
const aj = JSON.parse(fs.readFileSync(path.join(__dirname, 'press_leads_aj.json'), 'utf8')).leads[0];
const HOW = 'Headlines seen in web-search results, 1–2 Dec 2026';
const B = (n, c, u, items, how) => ({ n, c, u, how: how || HOW, items: items.map(([t, p, at]) => Object.assign({ t, u: p }, at ? { at } : {})) });
const J = 'https://www.japantimes.co.jp', A = 'https://www.abc.net.au/news', K = 'https://www.koreaherald.com', AN = 'https://www.arabnews.com', N = 'https://www.news24.com',
  F = 'https://www.france24.com', KI = 'https://kyivindependent.com', T = 'https://www.timesofisrael.com', S = 'https://www.scmp.com', D = 'https://www.thedailystar.net',
  E = 'https://www.euronews.com', G = 'https://gulfnews.com', TT = 'https://www.taipeitimes.com/News/taiwan/archives/2026/12/02/', TJ = 'https://www.thejakartapost.com';

const leads = [
  aj,
  B('The Japan Times', 'Japan', J, [
    ['Storm and El Niño flooding hit Los Angeles', J + '/news/2026/12/02/world/la-storm-el-nino-floods/'],
    ['Yen slides past ¥160, with intervention risk in focus', J + '/business/2026/12/02/markets/yen-weak-july-intervention-risk/'],
    ['Japanese investors mourn Warren Buffett', J + '/business/2026/12/02/japan-investors-mourn-buffett/'],
    ['China extends visa-free entry for Japanese visitors to December 2028', J + '/news/2026/12/02/asia-pacific/politics/china-visa-exemption-extend/'],
    ['Prosecutors seek 15 years for the man who attacked the LDP headquarters', J + '/news/2026/12/02/japan/crime-legal/ldp-attack-prosecutors/'],
    ['Japanese calligraphy joins UNESCO’s heritage list', J + '/news/2026/12/02/japan/japan-calligraphy-artists-reactions/'],
  ]),
  B('ABC News', 'Australia', A, [
    ['Victoria election count continues; Jess Wilson says she will repeal the Treaty', A + '/2026-12-02/victoria-election-results-close-vote-count-continues/107449054', '2026-12-02T05:20:00Z'],
    ['ASX rises 0.8% despite weak third-quarter GDP', A + '/2026-12-02/asx-markets-business-live-news/107449496'],
    ['Extreme heatwave warning for Sydney and the Illawarra', A + '/2026-12-02/illawarra-local-news-briefing/107450104'],
  ]),
  B('The Korea Herald', 'South Korea', K, [
    ['Two parallel military commands follow the wartime operational-control transition', K + '/article/10957136', '2026-12-02T08:11:07Z'],
    ['Seoul court judges to meet over the push to impeach the chief justice', K + '/article/10957133', '2026-12-02T08:10:38Z'],
    ['Shincheonji leader Lee Man-hee granted bail', K + '/article/10956923', '2026-12-02T06:21:32Z'],
    ['Seoul tourism hits a record 14.8 million arrivals', K + '/article/10956819', '2026-12-02T05:35:21Z'],
    ['Jeon Do-yeon is the first Asian winner of the New York critics’ best-actress award', K + '/article/10956690', '2026-12-02T04:29:12Z'],
    ['Kim Jong-un and Xi Jinping meet in Beijing: in pictures', K + '/article/10956415'],
  ]),
  B('Arab News', 'Saudi Arabia', AN, [
    ['Trump clears Syria to receive US military assistance', AN + '/middle-east/trump-clears-syria-to-receive-us-military-assistance-in-latest-step-towards-normalizing-ties-3014950', '2026-12-02T16:51:00Z'],
    ['More than 100 feared dead on a migrant boat off Mauritania, says IOM', AN + '/world/more-than-100-feared-dead-on-migrant-boat-off-mauritania-iom-3014926', '2026-12-02T14:53:00Z'],
    ['Heavy rain sends sewage into Gaza tents; aid groups blame Israeli restrictions', AN + '/middle-east/heavy-rain-sends-sewage-into-gaza-tents-as-aid-groups-blame-israeli-restrictions-3014917', '2026-12-02T14:03:00Z'],
    ['Saudi air defences intercept Houthi drones and a missile', AN + '/saudi-arabia/saudi-air-defenses-intercept-houthi-drones-missile-targeting-kingdom-3014898', '2026-12-02T12:26:00Z'],
    ['Pope Leo XIV denounces settler attacks on Palestinian churches as racist', AN + '/middle-east/pope-leo-xiv-denounces-settlers-attacks-on-palestinian-churches-as-racist-3014923'],
  ]),
  B('News24', 'South Africa', N, [
    ['Investing legend Warren Buffett dead at 96', N + '/world/investing-legend-warren-buffett-dead-at-96-20261202-0256'],
    ['UAE quits the Quad group working to end the war in Sudan', N + '/world/africa/uae-quits-quad-group-working-to-end-war-in-sudan-20261202-0918'],
    ['Holomisa holds his ground under questioning at the Cradock Four inquest', N + '/southafrica/crime-and-courts/a-signal-to-kill-bantu-holomisa-sticks-to-guns-during-grilling-at-cradock-four-inquest-20261202-0859'],
    ['Severe thunderstorm warning for five provinces', 'https://news24.com/southafrica/weather/wednesdays-weather-severe-thunderstorms-in-5-provinces-fine-conditions-in-western-cape-20261201-1000'],
  ]),
  B('France 24', 'France', F + '/en', [
    ['Congress passes the Epstein Files Transparency Act II', F + '/en/live-news/20261202-us-congress-passes-bill-to-force-release-of-more-epstein-files', '2026-12-02T17:05:00Z'],
    ['Russian strikes kill at least 17 in Ukraine, with the German embassy hit', F + '/en/live-news/20261202-russian-strikes-on-ukraine-leave-17-dead-with-germany-embassy-hit', '2026-12-02T16:51:00Z'],
    ['Trump says he is firmly against renaming John Wayne Airport', F + '/en/live-news/20261202-us-govt-100-against-renaming-john-wayne-airport-in-california-trump', '2026-12-02T16:31:00Z'],
    ['Rubio warns the Ukraine war could spread as Poland seeks missile shoot-downs at NATO', F + '/en/europe/20261202-rubio-warns-ukraine-war-could-spread-beyond-borders-as-poland-seeks-missile-shootdowns-at-nato', '2026-12-02T14:37:00Z'],
    ['Pope condemns settler attacks on West Bank churches', F + '/en/middle-east/20261202-live-saudi-arabia-strikes-cities-across-yemen-houthi-media-reports'],
    ['Michael Caine dies at 93', F + '/en/live-news/20261201-film-legend-michael-caine-dies-at-93', '2026-12-01T18:29:00Z'],
  ]),
  B('Euronews', 'France', E, [
    ['Europe Tonight: NATO tensions flare over Ukraine as the EU seals a power deal', E + '/2026/12/02/europe-tonight-nato-tensions-flare-over-ukraine-as-eu-seals-power-deal-backs-cyprus'],
    ['China and North Korea draw closer as Kim visits Beijing', E + '/2026/12/02/china-and-north-korea-draw-closer-as-leaders-pledge-deeper-cooperation'],
    ['Amazon launches Ergo, a new AI model, in a business-first pivot', E + '/2026/12/02/amazon-launches-new-ai-model-ergo-in-pivot-to-business-first-approach', '2026-12-02T12:40:00Z'],
    ['Heavy rain floods the tents of displaced families in Gaza', E + '/video/2026/12/02/heavy-rain-floods-tents-of-displaced-palestinian-families-in-gaza-strip'],
  ]),
  B('The Kyiv Independent', 'Ukraine', KI, [
    ['Daytime drone attack on Kyiv kills at least 4 and injures 27', KI + '/fire-in-9-story-kyiv-residential-building-as-russian-daytime-attack-kills-1-injures-7/', '2026-12-02T12:44:00Z'],
    ['Russian missile strike on a Kharkiv bus station kills 6 and injures 13', KI + '/russian-missile-strike-on-kharkiv-bus-station-kills-6-injures-13/', '2026-12-02T09:50:00Z'],
    ['Kyiv power operator DTEK’s website hit by a cyberattack amid widespread outages', KI + '/kyiv-electricity-operators-website-hacked-amid-widespread-power-outage/', '2026-12-02T13:08:00Z'],
    ['Finland and Iceland open to discussing Poland’s missile-interception proposal', KI + '/finland-iceland-ready-to-discuss-polish-proposal-to-intercept-russian-missiles-over-ukraine/', '2026-12-02T11:02:00Z'],
    ['UK sanctions Moscow’s answer to Starlink', KI + '/new-uk-sanctions-follow-russia-into-outer-space-in-bid-to-thwart-moscows-answer-to-starlink/', '2026-12-02T07:04:00Z'],
    ['Drones reportedly hit a Tambov gunpowder plant and the port of Azov', KI + '/drones-reportedly-target-gunpowder-plant-in-russias-tambov-oblast/', '2026-12-02T05:45:00Z'],
  ]),
  B('CBC News', 'Canada', 'https://www.cbc.ca/news', [
    ['Russian missile strike on a Kharkiv bus station', 'https://www.cbc.ca/news/world/russia-attack-kharkiv-bus-station-9.7444459'],
    ['Nvidia’s Jensen Huang appears before U.S. lawmakers for the first time since the scandal', 'https://cbc.ca/news/world/jensen-huang-nvidia-congress-9.7442890'],
    ['Schumer re-elected Senate Democratic leader, 38–12 over Van Hollen', 'https://cbc.ca/news/world/senate-democrats-vote-schumer-van-hollen-9.7442920'],
  ]),
  B('Global News', 'Canada', 'https://globalnews.ca', [
    ['Ford recalls 704,000 vehicles over a carbon-monoxide risk', 'https://globalnews.ca/news/12175342/ford-escape-bronco-sport-recalls-carbon-monoxide/', '2026-12-02T17:06:00Z'],
    ['Oscar-winning actor Michael Caine dies at 93', 'https://globalnews.ca/news/12173709/michael-caine-dead/'],
    ['China extends visa-free travel for Canadians to late 2028', 'https://globalnews.ca/news/12174404/canada-visa-free-travel-china-extended/'],
    ['Deloitte survey on returns from business AI adoption', 'https://globalnews.ca/news/12175339/ai-business-adoption-deloitte/'],
  ]),
  B('The Times of Israel', 'Israel', T, [
    ['Knesset elects Yosef Elron as state comptroller', T + '/liveblog-december-02-2026/', '2026-12-02T12:34:00Z'],
    ['IDF says eight outposts dismantled so far in the West Bank operation', T + '/liveblog_entry/idf-says-8-outposts-dismantled-so-far-in-west-bank-operation/', '2026-12-02T14:34:00Z'],
    ['Eisenkot aims to swear in a government before Sunday, even without UTJ', T + '/liveblog_entry/eisenkot-aiming-to-swear-in-government-before-mandate-expires-sunday-even-without-utj-report/'],
    ['Russia said to be assisting Iran with ICBM technology', T + '/liveblog_entry/russia-said-assisting-iran-with-technologies-for-intercontinental-ballistic-missiles/'],
    ['Lebanon extradites a former Assad adviser to France over the 2013 sarin attacks', T + '/liveblog_entry/lebanon-extradites-former-assad-adviser-to-france-over-2013-sarin-attacks-sources-say/'],
  ]),
  B('Haaretz', 'Israel', 'https://www.haaretz.com', [
    ['Arab parties set no conditions for Eisenkot but diverge on backing him', 'https://www.haaretz.com/israel-news/israel-politics/2026-12-02/ty-article/.premium/arab-parties-set-no-conditions-for-eisenkot-but-diverge-ahead-of-confidence-vote/000001a2-3593-de26-afe7-37d7376c0000'],
  ]),
  B('Dawn', 'Pakistan', 'https://www.dawn.com', [
    ['Warren Buffett dies at 96', 'https://www.dawn.com/news/2048503'],
    ['US House approves bill to force release of more Epstein files', 'https://www.dawn.com/news/2048531/us-house-approves-bill-to-force-release-of-more-epstein-files'],
    ['Nvidia chief accused of “willful blindness”', 'https://www.dawn.com/news/2048536'],
    ['Islamabad bans over-the-counter sales of antibiotics', 'https://www.dawn.com/news/2048566'],
    ['Editorial: Falling behind', 'https://www.dawn.com/news/2048483/falling-behind'],
  ]),
  B('South China Morning Post', 'Hong Kong', S, [
    ['Kim Jong-un receives a grand welcome on his first state visit to China', S + '/news/china/diplomacy/article/3376466/north-koreas-kim-jong-un-receives-grand-welcome-first-state-visit-china'],
    ['Trump touts US space tests after a report on a Chinese anti-satellite weapon', S + '/news/china/diplomacy/article/3376492/trump-touts-us-space-tests-after-report-chinese-anti-satellite-weapon', '2026-12-01T20:16:00Z'],
    ['Top Pentagon official says the US is not pursuing the strangulation of China', S + '/news/china/military/article/3376536/us-not-pursuing-strangulation-china-top-pentagon-official-says'],
    ['China’s sports regulator vows to end gold-medal supremacy', 'https://scmp.com/sport/china/article/3376606/china-sports-regulator-vows-end-gold-medal-supremacy-costly-preparations-contests'],
  ]),
  B('The Daily Star', 'Bangladesh', D, [
    ['Election Commission to hold talks with Jamaat on 6 December and BNP on 8 December', D + '/news/politics/election/news/ec-hold-talks-jamaat-dec-6-bnp-dec-8-4338496', '2026-12-02T09:59:00Z'],
    ['Inaugural ICC Women’s Champions Trophy schedule unveiled', D + '/sports/cricket/news/inaugural-womens-champions-trophy-schedule-unveiled-4338681', '2026-12-02T14:40:00Z'],
    ['PM Tarique Rahman joins BNP’s Victory Month rally', D + '/news/politics/news/pm-tarique-joins-bnps-victory-month-rally-nayapaltan-4337551'],
    ['Michael Caine passes away at 93', D + '/culture/tv-film/news/michael-caine-passes-away-93-4338131'],
  ]),
  B('Bangkok Post', 'Thailand', 'https://www.bangkokpost.com', [
    ['Maria Ressa gives tearful testimony at Duterte’s ICC trial', 'https://www.bangkokpost.com/world/3365169/tearful-nobel-winner-ressa-recounts-duterte-killings', '2026-12-02T14:45:00Z'],
    ['Cha-am to Pran Buri motorway on the drawing board', 'https://bangkokpost.com/thailand/general/3364824/motorway-from-chaam-to-pran-buri-on-drawing-board', '2026-12-02T09:15:00Z'],
    ['Papua New Guinea holds a landmark vote on Bougainville independence', 'https://www.bangkokpost.com/world/3364954/png-holds-landmark-vote-on-bougainville-independence', '2026-12-01T23:45:00Z'],
  ]),
  B('Gulf News', 'United Arab Emirates', G, [
    ['Trump rules out an Iran deal; Saudi Arabia and Qatar deepen defence ties', G + '/world/mena/middle-east-conflict-trump-rules-out-iran-deal-saudi-arabia-qatar-deepen-defence-ties-1.500768384', '2026-12-02T15:50:00Z'],
    ['Six anti-narcotics officers and 16 militants killed in Pakistan', G + '/world/asia/pakistan/six-anti-narcotics-officers-16-militants-killed-in-pakistan-1.500769029', '2026-12-02T12:46:00Z'],
    ['UAE marks the 55th Eid Al Etihad with an official ceremony', G + '/uae/uae-president-vice-president-rulers-attend-official-ceremony-marking-55th-eid-al-etihad-1.500768887', '2026-12-02T10:41:00Z'],
    ['Gaia telescope releases a 3D map of nearly 2 billion stars', G + '/world/americas/gaia-space-telescope-reveals-nearly-2-billion-stars-in-most-detailed-3d-map-of-milky-way-1.500768788', '2026-12-02T09:29:00Z'],
    ['LNG tanker struck in Hormuz, crew safe: what UAE residents need to know tonight', G + '/uae/middle-east-war-9-things-uae-residents-need-to-know-tonight-december-2-1.500769170'],
  ]),
  B('Philippine Daily Inquirer', 'Philippines', 'https://www.inquirer.net', [
    ['Rubio warns of a growing threat of the Ukraine war spilling over', 'https://globalnation.inquirer.net/351113/rubio-warns-of-growing-threat-of-ukraine-war-spilling-over'],
    ['Live updates: Duterte at the ICC, 2 December', 'https://www.inquirer.net/497592/live-updates-duterte-on-icc-trial-dec-2-2026/'],
    ['Highlights: day 47 of the Sara Duterte impeachment trial', 'https://newsinfo.inquirer.net/2350902/highlights-day-47-of-sara-duterte-impeachment-trial-dec-2-2026'],
  ]),
  B('TRT World', 'Türkiye', 'https://www.trtworld.com', [
    ['Vatican warns settler attacks on churches threaten the Christian presence in the West Bank', 'https://trtworld.com/article/2417fca577e2'],
    ['US House passes the Epstein Files Transparency Act II, 419–4', 'https://www.trtworld.com/article/ffb65ebc872d'],
    ['Trump lifts 30-year-old US sanctions on Azerbaijan', 'https://trtworld.com/article/708dcd193707'],
    ['Michael Caine: the Cockney voice that captivated Hollywood', 'https://www.trtworld.com/article/19b89db8d607'],
    ['New Mexico sues xAI over Grok', 'https://www.trtworld.com/article/fdf98ddd87b5'],
  ], 'Headlines seen in web-search results, 1–2 Dec 2026 · state-run broadcaster'),
  B('Ahram Online', 'Egypt', 'https://english.ahram.org.eg', [
    ['Syria reopens its embassy in Türkiye after 14 years', 'https://english.ahram.org.eg/UI/Front/Inner.aspx?NewsContentID=584964'],
    ['Investing legend Warren Buffett dead at 96 (AFP)', 'https://english.ahram.org.eg/NewsContentP/2/584896/World/Investing-legend-Warren-Buffett-dead-at-.aspx'],
  ]),
  B('The Irish Times', 'Ireland', 'https://www.irishtimes.com', [
    ['Pope Leo condemns “racist” attacks on Palestinian churches', 'https://www.irishtimes.com/world/middle-east/2026/12/02/pope-leo-condemns-racist-attacks-on-palestinian-churches/'],
    ['OECD top-up tax to bring in €5bn for the exchequer next year', 'https://www.irishtimes.com/business/economy/2026/12/02/oecd-top-up-corporate-tax-to-deliver-5bn-boost-to-exchequer-next-year/'],
    ['Mona McSharry sets an Irish record on the way to the 100m breaststroke final', 'https://www.irishtimes.com/sport/2026/12/02/mona-mcsharry-sets-irish-record-on-route-to-world-championship-100m-breaststroke-final/'],
    ['HSE board and the Anne O’Connor dismissal: live updates', 'https://www.irishtimes.com/politics/2026/12/02/hse-board-anne-oconnor-ciaran-devane-health-committee-live-updates/'],
  ]),
  B('Taipei Times', 'Taiwan', 'https://www.taipeitimes.com', [
    ['US congratulates Taiwan on its local elections and denies interference', TT + '2003868756'],
    ['KMT chair bows in apology over the election defeat', TT + '2003868763'],
    ['DPP gains 2,264 new members', TT + '2003868760'],
  ]),
  B('The Jakarta Post', 'Indonesia', TJ, [
    ['Yusril says Listyo may not be the mastermind of the wiretapping scandal', TJ + '/indonesia/2026/12/02/listyo-may-not-be-mastermind-of-wiretapping-scandal-yusril', '2026-12-02T08:51:00Z'],
    ['Government asks Bali and West Java to reconsider minimum-wage increases', TJ + '/business/2026/12/02/govt-asks-bali-west-java-to-reconsider-minimum-wage-increase'],
    ['Indonesia faces a school-violence emergency', TJ + '/indonesia/2026/12/02/indonesia-faces-school-violence-emergency'],
  ]),
  B('Daily Nation', 'Kenya', 'https://nation.africa', [
    ['Dangote shares surge 27% on their Nairobi trading debut', 'https://nation.africa/kenya/business/companies/dangote-shares-surge-27-per-cent-on-nairobi-trading-debut-5691384'],
  ]),
];

const o = (...pairs) => pairs.map(([n, c]) => ({ n, c }));
const coverage = [
  { t: 'Warren Buffett’s death', sid: 'buffett', o: o(['News24', 'South Africa'], ['Dawn', 'Pakistan'], ['France 24', 'France'], ['The Japan Times', 'Japan'], ['Bangkok Post', 'Thailand'], ['The Daily Star', 'Bangladesh'], ['Ahram Online', 'Egypt'], ['TRT World', 'Türkiye']) },
  { t: 'Russian strikes on Kyiv and Kharkiv', sid: 'ukraine-front', o: o(['France 24', 'France'], ['The Kyiv Independent', 'Ukraine'], ['CBC News', 'Canada']) },
  { t: 'Rubio’s warning that the war could spill over, and Poland’s missile-interception plan', sid: 'ukraine-front', o: o(['Al Jazeera', 'Qatar'], ['France 24', 'France'], ['Philippine Daily Inquirer', 'Philippines'], ['The Kyiv Independent', 'Ukraine'], ['Euronews', 'France']) },
  { t: 'Pope Leo and the West Bank church attacks', sid: 'westbank-churches', o: o(['Al Jazeera', 'Qatar'], ['France 24', 'France'], ['The Irish Times', 'Ireland'], ['TRT World', 'Türkiye'], ['Arab News', 'Saudi Arabia'], ['The Times of Israel', 'Israel']) },
  { t: 'Israel’s coalition race', sid: 'eisenkot-government', o: o(['The Times of Israel', 'Israel'], ['Haaretz', 'Israel'], ['TRT World', 'Türkiye']) },
  { t: 'Kim Jong Un’s state visit to Beijing', sid: 'kim-beijing', o: o(['South China Morning Post', 'Hong Kong'], ['The Korea Herald', 'South Korea'], ['Arab News', 'Saudi Arabia'], ['Euronews', 'France']) },
  { t: 'The Epstein files bill', sid: 'epstein-act', o: o(['France 24', 'France'], ['TRT World', 'Türkiye'], ['Dawn', 'Pakistan']) },
  { t: 'Michael Caine’s death', sid: 'michael-caine', o: o(['Global News', 'Canada'], ['France 24', 'France'], ['TRT World', 'Türkiye'], ['The Daily Star', 'Bangladesh'], ['Dawn', 'Pakistan']) },
  { t: 'Jensen Huang before Congress', sid: 'nvidia-ceo', o: o(['CBC News', 'Canada'], ['Dawn', 'Pakistan'], ['Al Jazeera', 'Qatar']) },
  { t: 'Winter storm floods Gaza’s tents', o: o(['Arab News', 'Saudi Arabia'], ['Euronews', 'France'], ['TRT World', 'Türkiye'], ['Al Jazeera', 'Qatar']) },
  { t: 'China extends visa-free travel for Japanese and Canadian visitors', o: o(['The Japan Times', 'Japan'], ['Global News', 'Canada']) },
  { t: 'Duterte’s trial at the International Criminal Court', o: o(['Bangkok Post', 'Thailand'], ['Philippine Daily Inquirer', 'Philippines']) },
  { t: 'The UAE leaves the Sudan “Quad”', o: o(['News24', 'South Africa'], ['France 24', 'France']) },
  { t: 'UNESCO heritage listings: calligraphy, Chud Thai, Chinese cuisine', o: o(['The Japan Times', 'Japan'], ['Bangkok Post', 'Thailand'], ['France 24', 'France']) },
];

fs.writeFileSync(path.join(__dirname, 'press_leads.json'), JSON.stringify({ read: '2026-12-02', leads, coverage }));
const nItems = leads.reduce((a, l) => a + l.items.length, 0);
console.log('lead blocks', leads.length, 'countries', new Set(leads.map(l => l.c)).size, 'items', nItems, 'coverage', coverage.length);
