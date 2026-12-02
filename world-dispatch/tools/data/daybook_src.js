// Date-wise log. Every item was read during this edition's research and is paraphrased; dates follow the sources.
// Sports dates follow the data feed's labels (mostly India time). Shape: {sec, t, x, id?, s?:{n,u}}
const fs = require('fs');
const D = {};
const add = (date, sec, t, x, extra) => { (D[date] = D[date] || []).push(Object.assign({ sec, t, x }, extra || {})); };
const S = (n, u) => ({ s: { n, u } });

// ---- 12 Nov
add('2026-11-12', 'business', 'Nvidia’s Jensen Huang resigns', 'Huang steps down as president, CEO and board member. CFO Colette Kress becomes interim CEO and director Harvey C. Jones the first board chair.', { id: 'nvidia-ceo', ...S('Nvidia newsroom', 'https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition') });
add('2026-11-12', 'world', 'Houthis renew strikes on Saudi Arabia', 'The attacks resume as the UN Security Council extends its Yemen sanctions regime.', { id: 'yemen-saudi', ...S('Al Jazeera', 'https://aljazeera.com/news/2026/11/12/yemens-houthis-renew-strikes-on-saudi-arabia-as-unsc-extends-sanctions') });

// ---- 13 Nov
add('2026-11-13', 'india', 'Bengaluru Metro’s Pink Line opens', 'Prime Minister Modi inaugurates the new line and rides it with Karnataka’s chief minister.', S('Business Standard, India News listing', 'https://www.business-standard.com/india-news'));
add('2026-11-13', 'health', 'WHO: India’s TB deaths down 38% since 2015', 'The fall outpaces the global rate, though India still carries nearly a quarter of the world’s cases.', S('Business Standard, India News listing', 'https://www.business-standard.com/india-news'));

// ---- 15 Nov
add('2026-11-15', 'world', 'Israel kills a senior Hamas commander in Gaza', 'An overnight strike in southern Gaza; separately, Iran’s Revolutionary Guard claims it hit a radar system at a US helicopter base in Bahrain.', S('Business Standard, World News listing', 'https://www.business-standard.com/world-news'));

// ---- 16 Nov
add('2026-11-16', 'world', 'Trump leaves for Asia, with Xi and Putin on the agenda', 'The trip takes in the Philippines and China, with meetings planned with Xi Jinping and Vladimir Putin.', S('PBS News Hour', 'https://www.pbs.org/video/news-wrap-1794864211/'));

// ---- 17 Nov
add('2026-11-17', 'business', 'Nvidia reports $115.8bn quarter', 'Revenue rose 103% year on year; the company guided to about $130bn for the current quarter.', { id: 'nvidia-ceo', ...S('StockAnalysis', 'https://stockanalysis.com/news/nvda-q3-fy2027-earnings-beat/') });

// ---- 18 Nov
add('2026-11-18', 'science', 'Voyager 1 is one light-day from Earth', 'At 10:16:07 UTC the 1977 probe passes a distance that radio signals need 24 hours to cross.', { id: 'voyager-light-day', ...S('NASA SVS', 'https://svs.gsfc.nasa.gov/15120') });
add('2026-11-18', 'world', 'US defence secretary makes a surprise visit to Caracas', 'He announces military cooperation after meeting Venezuela’s Delcy Rodríguez, ahead of a planned stop in Colombia.', S('Euronews, 18 Nov', 'https://www.euronews.com/2026/11/18'));

// ---- 19 Nov
add('2026-11-19', 'business', 'Anthropic starts trading on Nasdaq', 'Ticker ANT prices at $83, above its range, in what reports call the largest IPO on record. Editor’s note: Anthropic makes Claude.', { id: 'anthropic-ipo', ...S('Fox Business', 'https://www.foxbusiness.com/markets/anthropic-begins-trading-nasdaq-record-breaking-ipo.amp') });
add('2026-11-19', 'world', 'UN court finds Myanmar committed genocide against the Rohingya', 'The International Court of Justice ruling is reported in Drop Site News’ daily roundup of 19 November.', S('Drop Site News', 'https://www.dropsitenews.com/p/iran-war-oil-ansarallah-saudi-riyadh-icj-myanmar-rohingya'));
add('2026-11-19', 'world', 'IEA: the Iran war is the biggest disruption to oil and gas trade on record', 'Iran says five tankers hit naval mines in the Strait of Hormuz.', S('Drop Site News', 'https://www.dropsitenews.com/p/iran-war-oil-ansarallah-saudi-riyadh-icj-myanmar-rohingya'));

// ---- 20 Nov
add('2026-11-20', 'world', 'US tightens rules on Iranian ship-to-ship transfers', 'The move targets a way Iran moves oil around the US blockade.', { id: 'iran-hormuz', ...S('Al Jazeera', 'https://www.aljazeera.com/news/2026/11/20/us-targets-irans-ship-to-ship-transfers-can-tehran-break-the-blockade') });

// ---- 22 Nov
add('2026-11-22', 'science', 'COP31 ends without its flagship climate pact', 'Fossil-fuel wording was the main obstacle; the EU, Panama and the Marshall Islands rejected or withheld support. Separate decisions passed, including one on a just transition.', { id: 'cop31', ...S('UN News', 'https://news.un.org/en/story/2026/11/1168855') });

// ---- 23 Nov
add('2026-11-23', 'business', 'Nvidia reinstates Jensen Huang as CEO', 'The board votes unanimously, less than two weeks after his resignation, saying it consulted stakeholders including the US government.', { id: 'nvidia-ceo', ...S('CBC News', 'https://www.cbc.ca/news/business/jensen-huang-reinstated-nvidia-9.7432353') });

// ---- 26–30 Nov sports (labels as in the feed)
add('2026-11-26', 'sports', 'NFL Thanksgiving: Rams and Bears win', 'Los Angeles Rams 26–13 Green Bay; Chicago 39–35 Detroit.', { id: 'nfl-week' });
add('2026-11-27', 'sports', 'Eagles edge Cowboys 39–38; Bills beat Chiefs 13–10', 'The Thanksgiving night game finished on Friday, India time.', { id: 'nfl-week' });
add('2026-11-28', 'sports', 'Premier League: Brentford thrash Manchester United 4–0', 'Nottingham Forest beat Chelsea 3–2; Leeds 3–0 Coventry; Ipswich 2–2 Aston Villa. Pittsburgh beat Denver 27–5 in the NFL.', { id: 'epl-weekend' });
add('2026-11-29', 'world', 'Spain’s conservatives win the snap election', 'PP 132, PSOE 116, Vox 52 in a 350-seat parliament; 176 is a majority, so the People’s Party needs Vox to govern.', { id: 'spain-election', ...S('Política Electoral', 'https://www.politicaelectoral.com/en/espana/generales-2026/resultados') });
add('2026-11-29', 'world', 'Israel’s security cabinet clears a limited Gaza stabilization-force pilot', 'The force’s stated single task is disarming Hamas; no international troops are in Gaza yet.', { id: 'gaza-isf', ...S('NPR', 'https://www.npr.org/2026/11/30/nx-s1-6058077/the-latest-from-the-board-of-peace-trumps-group-to-oversee-ceasefire-in-gaza') });
add('2026-11-29', 'world', 'US says it destroyed an Iranian mine-laying drone', 'US Central Command says the Revolutionary Guard sea drone was trying to lay mines in the Strait of Hormuz; claims on both sides are hard to verify.', { id: 'iran-hormuz', ...S('The Hill', 'https://thehill.com/policy/defense/6249082-us-military-drone-mines-strait-of-hormuz-iran-war/') });
add('2026-11-29', 'sports', 'Arsenal and Manchester City draw 2–2', 'Also: Everton 1–1 Liverpool, Newcastle 1–0 at Brighton, Hull 3–2 at Crystal Palace, Bournemouth 2–1 at Fulham, Tottenham 2–0 at Sunderland. Six NFL games finished the same day.', { id: 'epl-weekend' });
add('2026-11-30', 'world', 'Sánchez quits as Socialist leader', 'The caretaker prime minister says he will not take up a seat in the new parliament.', { id: 'spain-election' });
add('2026-11-30', 'world', 'Iran’s security chief says Tehran is ready to break the US blockade', 'Hormuz claims from Washington and Tehran remain unverified.', { id: 'iran-hormuz' });
add('2026-11-30', 'world', 'Zelensky warns of fresh large-scale Russian strikes', 'Ukraine says it repelled a mechanized assault in Zaporizhzhia; about 100 combat engagements were logged on Monday.', { id: 'ukraine-front', ...S('Kyiv Independent', 'https://kyivindependent.com/zelensky-warns-russia-preparing-new-large-scale-strikes-against-ukraine/') });
add('2026-11-30', 'sports', 'NFL Monday: Patriots 35–10 Chargers, 49ers edge Seahawks 20–17', 'Washington beat Arizona 27–17; Las Vegas edged Cleveland 16–13 on Sunday night.', { id: 'nfl-week' });
add('2026-11-30', 'business', 'Nvidia’s GTC conference opens in Washington, D.C.', 'It runs through 3 December.', { id: 'nvidia-ceo' });

// ---- 1 Dec
add('2026-12-01', 'india', 'Lok Sabha passes the women’s quota and delimitation package, 363–166', 'The 132nd Amendment passed with the two-thirds threshold reported as 353; two companion bills also passed.', { id: 'lok-sabha-quota', ...S('Gulf News', 'https://gulfnews.com/world/asia/india/indias-lok-sabha-passes-delimitation-bill-what-changes-and-what-happens-next-1.500767770') });
add('2026-12-01', 'health', 'World AIDS Day: UNAIDS says the world is off track', 'New infections are down 42% since 2010, but external funding fell 18% in 2025.', { id: 'world-aids-day', ...S('UNAIDS', 'https://www.unaids.org/en/2026-world-aids-day') });
add('2026-12-01', 'sports', 'NBA: Rockets edge Lakers 110–105; Celtics rout Mavericks', 'Milwaukee 132–125 San Antonio; Oklahoma City, Detroit, Charlotte and New Orleans also won. Carolina beat Tampa Bay 38–20 on Monday night in the NFL.', { id: 'nba-results' });
add('2026-12-01', 'sports', 'Cricket: South Africa beat Bangladesh by six wickets', 'Vidarbha, Rajasthan, Andhra and Baroda won in the Syed Mushtaq Ali Trophy.', { id: 'cricket-roundup' });
add('2026-12-01', 'business', 'Warren Buffett dies at 96', 'Berkshire Hathaway says he passed away peacefully; Greg Abel has been CEO since the start of 2026.', { id: 'buffett', ...S('France 24 (AFP)', 'https://www.france24.com/en/live-news/20261202-investing-legend-warren-buffett-dead-at-96') });
add('2026-12-01', 'world', 'Kim Jong Un arrives in Beijing for his first state visit to China', 'The first state visit by a North Korean leader in 44 years; Xi Jinping welcomes him with a 21-gun salute.', { id: 'kim-beijing', ...S('South China Morning Post', 'https://www.scmp.com/news/china/diplomacy/article/3376466/north-koreas-kim-jong-un-receives-grand-welcome-first-state-visit-china') });
add('2026-12-01', 'world', 'Settlers burn a church and attack a monastery in the West Bank', 'The attacks come at the start of Advent; the Israeli military later says it dismantled settler outposts.', { id: 'westbank-churches', ...S('France 24', 'https://www.france24.com/en/middle-east/20261202-live-saudi-arabia-strikes-cities-across-yemen-houthi-media-reports') });
add('2026-12-01', 'world', 'US House passes Epstein Files Transparency Act II, 419–4', 'The bill aims to force the release of more government records on Jeffrey Epstein.', { id: 'epstein-act', ...S('TRT World', 'https://www.trtworld.com/article/ffb65ebc872d') });
add('2026-12-01', 'world', 'Actor Michael Caine dies at 93', 'The two-time Oscar winner died at home in London, his family said.', { id: 'michael-caine', ...S('France 24 (AFP)', 'https://www.france24.com/en/live-news/20261201-film-legend-michael-caine-dies-at-93') });
add('2026-12-01', 'world', 'Eisenkot says all parties in his bloc have settled coalition terms', 'His mandate to form an Israeli government expires on Sunday 6 December.', { id: 'eisenkot-government', ...S('TRT World', 'https://www.trtworld.com/article/47a0d7890f57') });

// ---- 2 Dec
add('2026-12-02', 'india', 'Rajya Sabha takes up the quota and delimitation bills', 'A 16-hour debate over two days; ANI says voting is likely on Thursday.', { id: 'lok-sabha-quota', ...S('ANI', 'https://www.aninews.in/news/national/politics/rajya-sabha-takes-up-three-women8217s-reservation-delimitation-bills-16-hour-debate-over-two-days-voting-likely-thursday20261202110844/') });
add('2026-12-02', 'india', 'RBI’s monetary policy committee begins its meeting', 'The decision is due on 4 December; the repo rate stands at 5.50%.', { id: 'rbi-mpc' });
add('2026-12-02', 'markets', 'Sensex and Nifty fall for a second day', 'Nifty 50 closed at 25,670 (−0.86%) and Sensex at 83,630.69 (−1.01%); crude rose and the rupee weakened.', { id: 'india-markets' });
add('2026-12-02', 'world', 'AP’s count of House and Senate races', 'The edition shows AP’s figures as of the time stamped on the story; they may have changed since.', { id: 'us-ap-count' });

add('2026-12-02', 'world', 'Rubio warns the Russia–Ukraine war is spilling over', 'The US secretary of state cautions that threats beyond Ukraine’s borders are growing, per Al Jazeera’s report.', { id: 'ukraine-front', ...S('Al Jazeera', 'https://www.aljazeera.com/news/2026/12/2/rubio-warns-of-growing-russia-ukraine-war-spillover-threats') });
add('2026-12-02', 'business', 'Nvidia’s Huang tells Congress he did not share secrets', 'Al Jazeera summarises the key takeaways from the congressional hearing.', { id: 'nvidia-ceo', ...S('Al Jazeera', 'https://www.aljazeera.com/news/2026/12/2/nvidias-huang-denies-sharing-secrets-key-takeaways-from-congress-hearing') });
add('2026-12-02', 'world', 'Pope Leo condemns settler attacks on Palestinian churches', 'The pope’s remarks are reported by Al Jazeera on 2 December.', { id: 'westbank-churches', ...S('Al Jazeera', 'https://www.aljazeera.com/news/2026/12/2/pope-leo-condemns-racist-settler-attacks-on-palestinian-churches') });
add('2026-12-02', 'world', 'US Supreme Court will hear challenges to assault-weapon bans', 'Al Jazeera sets out what is known about the cases.', S('Al Jazeera', 'https://www.aljazeera.com/news/2026/12/2/us-supreme-court-to-hear-cases-against-assault-weapon-bans-what-we-know'));
add('2026-12-02', 'world', 'Lebanon refers an explosives case to its judicial council', 'The step raises pressure on Hezbollah, according to Al Jazeera.', S('Al Jazeera', 'https://www.aljazeera.com/features/2026/12/2/pressure-on-hezbollah-as-beirut-refers-explosives-case-to-judicial-council'));
add('2026-12-02', 'world', 'Britain moves to raise its war readiness', 'Al Jazeera publishes an explainer on what the step means.', S('Al Jazeera', 'https://www.aljazeera.com/news/2026/12/2/why-britains-stepping-up-war-readiness-and-what-that-means'));
add('2026-12-02', 'health', 'A winter storm batters Gaza’s makeshift shelters', 'Al Jazeera reports a risk of a meningitis outbreak.', S('Al Jazeera', 'https://www.aljazeera.com/news/2026/12/2/winter-storm-exposes-gazas-fragile-shelters-risks-meningitis-outbreak'));

add('2026-12-02', 'world', 'Russian strikes kill at least 17 across Ukraine', 'Eight died in Kyiv and its suburbs, six at a Kharkiv bus station; the German embassy in Kyiv was damaged.', { id: 'ukraine-front', ...S('France 24 (AFP)', 'https://www.france24.com/en/live-news/20261202-russian-strikes-on-ukraine-leave-17-dead-with-germany-embassy-hit') });
add('2026-12-02', 'world', 'Senate passes Epstein Files Transparency Act II', 'The bill by unanimous consent goes to President Trump, who has not said whether he will sign it.', { id: 'epstein-act', ...S('France 24 (AFP)', 'https://www.france24.com/en/live-news/20261202-us-congress-passes-bill-to-force-release-of-more-epstein-files') });
add('2026-12-02', 'world', 'Israel says it has dismantled six, then eight, West Bank settler outposts', 'The military describes a wider operation against extremist violence.', { id: 'westbank-churches', ...S('Arab News', 'https://www.arabnews.com/middle-east/israel-dismantles-6-west-bank-settler-outposts-after-wave-of-attacks-3014929') });

const upcoming = [
  { date: '2026-12-03', t: 'Rajya Sabha vote on the quota and delimitation package (likely)', x: 'ANI reports voting is likely on Thursday after a two-day debate.', sec: 'india', id: 'lok-sabha-quota' },
  { date: '2026-12-03', t: 'Nvidia GTC Washington ends', x: 'The conference opened on 30 November.', sec: 'business', id: 'nvidia-ceo' },
  { date: '2026-12-04', t: 'RBI announces its rate decision', x: 'The monetary policy committee meets 2–4 December; the repo rate is 5.50%.', sec: 'india', id: 'rbi-mpc' },
  { date: '2026-12-06', t: 'Eisenkot’s mandate to form an Israeli government expires', x: 'It can be extended by up to 14 days; a Knesset confidence vote must follow before a government is sworn in.', sec: 'world', id: 'eisenkot-government' },
  { date: '2026-12-17', t: 'EU summit opens; €45bn Ukraine loan on the table', x: 'Leaders meet on 17–18 December.', sec: 'world', id: 'spain-election' },
  { date: '2026-12-21', t: 'Anthropic’s planned Nasdaq 100 inclusion', x: 'The index addition is slated for 21 December.', sec: 'business', id: 'anthropic-ipo' },
  { date: '2026-12-23', t: 'Spain’s new parliament meets; Nvidia dividend payable', x: 'The Cortes convenes on 23 December. One outlet expects the prime-minister vote around mid-January.', sec: 'world', id: 'spain-election' }
];

const days = Object.keys(D).sort();
const out = { note: 'Dated items from this edition’s research, not a complete record of each day’s news. Daily editions begin on 2 December 2026; the routine adds each new day.', days: days.map(d => ({ date: d, items: D[d] })), upcoming };
fs.writeFileSync(__dirname + '/daybook.json', JSON.stringify(out));
console.log('days', days.length, 'items', days.reduce((a, d) => a + D[d].length, 0), 'upcoming', upcoming.length, 'bytes', JSON.stringify(out).length);
