// Usage: node build_press.js <edition.json> <press_directory.js> <press_leads.json> <out press.json>
const fs = require('fs'), path = require('path');
const [ed, dirp, leadp, outp] = process.argv.slice(2);
const E = JSON.parse(fs.readFileSync(ed, 'utf8'));
const DIR = require(path.resolve(dirp));
const L = JSON.parse(fs.readFileSync(leadp, 'utf8'));

// outlet-name rules for what this edition cited: [regex, display name, country, note]
const RULES = [
  // added 24 Dec 2026
  [/^HSE Blog/, 'HSE Blog', 'India', 'carrying PTI'], [/^PSU Watch/, 'PSU Watch', 'India'], [/^Washington Examiner/, 'Washington Examiner', 'United States'],
  // added 23 Dec 2026
  [/^TAFS/, 'TAFS', 'Aggregators & others'], [/^IBTimes:/, 'IBTimes', 'United States'], [/^Malaysiakini/, 'Malaysiakini', 'Malaysia'],
  [/^Reuters via The Spokesman-Review/, 'The Spokesman-Review', 'United States', 'carrying Reuters'], [/^AP via WPXI/, 'WPXI', 'United States', 'carrying AP'],
  [/^CGTN/, 'CGTN', 'China', 'state-run broadcaster'], [/^AP via KTAR/, 'KTAR', 'United States', 'carrying AP'], [/^Reuters via Dawn/, 'Dawn', 'Pakistan', 'carrying Reuters'],
  [/^Hindustan Times via KhanList/, 'KhanList', 'Aggregators & others', 'carrying Hindustan Times'], [/^Reuters via Khaleej Times/, 'Khaleej Times', 'United Arab Emirates', 'carrying Reuters'],
  [/^PTI via ThePrint/, 'ThePrint', 'India', 'carrying PTI'], [/^Daily Jagran/, 'The Daily Jagran', 'India'], [/^NewsMobile/, 'NewsMobile', 'India'], [/^NBC News/, 'NBC News', 'United States'],
  [/^RTÉ:/, 'RTÉ News', 'Ireland'], [/^The Hawk/, 'The Hawk', 'India'], [/^Boston Globe/, 'The Boston Globe', 'United States'], [/^Africanews/, 'Africanews', 'France', 'Euronews sister channel'],
  [/^MyNorthwest/, 'MyNorthwest', 'United States'], [/^NASA/, 'NASA', 'Primary sources and official data'],
  // added 22 Dec 2026
  [/^FDD/, 'Foundation for Defense of Democracies', 'United States'], [/^Down To Earth/, 'Down To Earth', 'India'], [/^DT Next/, 'DT Next', 'India', 'carrying PTI'],
  [/^DD India/, 'DD India', 'India'], [/^TimesLIVE/, 'TimesLIVE', 'South Africa', 'carrying Reuters'], [/^ECDC/, 'ECDC', 'Primary sources and official data'],
  // added 21 Dec 2026
  [/^News Beep \(Washington Post\)/, 'News Beep', 'Aggregators & others', 'carrying the Washington Post'], [/^Jewish Insider/, 'Jewish Insider', 'United States'], [/^Hürriyet Daily News/, 'Hürriyet Daily News', 'Türkiye'],
  [/^Millennium Post/, 'Millennium Post', 'India'], [/^Kuwait Times/, 'Kuwait Times', 'Kuwait'], [/^Sports Mole/, 'Sports Mole', 'United Kingdom'], [/^NBC Sports/, 'NBC Sports', 'United States'],
  // added 20 Dec 2026
  [/^News of Bahrain/, 'News of Bahrain', 'Bahrain'], [/^RFE\/RL/, 'Radio Free Europe/Radio Liberty', 'Czechia'], [/^Vreme/, 'Vreme', 'Serbia'], [/^N1/, 'N1 Serbia', 'Serbia'],
  [/^Siasat/, 'Siasat Daily', 'India'], [/^Reuters \(via Investing\.com\)/, 'Investing.com', 'Aggregators & others', 'carrying Reuters'], [/^National Security Journal/, 'National Security Journal', 'United States'],
  [/^Roll Call/, 'Roll Call', 'United States'], [/^The Irish Times/, 'The Irish Times', 'Ireland'], [/^MarketCalls/, 'MarketCalls', 'India'], [/^Company Chronicle/, 'Company Chronicle', 'Aggregators & others'],
  [/^Irish News/, 'The Irish News', 'United Kingdom', 'carrying PA'], [/^AP \(via Castanet\)/, 'Castanet', 'Canada', 'carrying AP'], [/^bdnews24/, 'bdnews24', 'Bangladesh', 'carrying Reuters'],
  [/^bluewin/, 'bluewin', 'Switzerland'], [/^briefs\.co/, 'briefs.co', 'Aggregators & others'], [/^Central Banking/, 'Central Banking', 'United Kingdom'],
  [/^Reuters \(via Israel\.com\)/, 'Israel.com', 'Aggregators & others', 'carrying Reuters'], [/^Barlekha Today/, 'Barlekha Today', 'Bangladesh'], [/^Daily Beirut/, 'Daily Beirut', 'Lebanon'],
  [/^Quartz/, 'Quartz', 'United States'], [/^Asia Times/, 'Asia Times', 'Hong Kong'], [/^Fox 5 New York/, 'Fox 5 New York', 'United States'], [/^ABC7 New York/, 'ABC7 New York', 'United States'],
  [/^TPR/, 'Texas Public Radio', 'United States'], [/^fifplay/, 'fifplay', 'Aggregators & others'], [/^AP \(via Yahoo News\)/, 'Yahoo News', 'Aggregators & others', 'carrying AP'], [/^electrive/, 'electrive', 'Germany'],
  // added 19 Dec 2026
  [/^Ajker Patrika/, 'Ajker Patrika', 'Bangladesh'], [/^AP \(via WRAL\)/, 'WRAL', 'United States', 'carrying AP'], [/^AP \(via Hawaii Tribune-Herald\)/, 'Hawaii Tribune-Herald', 'United States', 'carrying AP'], [/^Business Today/, 'Business Today', 'India'],
  // added 18 Dec 2026
  [/^AP \(via La Nación\)/, 'La Nación', 'Argentina', 'carrying AP'], [/^Reuters World News Summary \(via Devdiscourse\)/, 'Devdiscourse', 'India', 'carrying Reuters'], [/^1News/, '1News', 'New Zealand'],
  [/^theScore/, 'theScore', 'Canada'], [/^Manchester City:/, 'Manchester City', 'Primary sources and official data'],
  // added 17 Dec 2026
  [/^AP \(via News4Jax\)/, 'News4Jax', 'United States', 'carrying AP'], [/^AP \(via Yahoo Finance\)/, 'Yahoo Finance', 'Aggregators & others', 'carrying AP'], [/^Daily Pioneer/, 'The Pioneer', 'India'],
  [/^European Commission/, 'European Commission', 'Primary sources and official data'], [/^Open:/, 'Open magazine', 'India'], [/^Asharq Al-Awsat/, 'Asharq Al-Awsat', 'Saudi Arabia', 'Saudi-owned'],
  [/^Euromaidan Press/, 'Euromaidan Press', 'Ukraine'], [/^Covington/, 'Covington', 'United States'], [/^HDFC Sky/, 'HDFC Sky', 'India'], [/^Medical Daily/, 'Medical Daily', 'United States'],
  [/^STAT:/, 'STAT', 'United States'], [/^KFF Health News/, 'KFF Health News', 'United States'], [/^allAfrica/, 'allAfrica', 'Aggregators & others'], [/^The News Mill/, 'The News Mill', 'Aggregators & others'],
  [/^CricketNews/, 'CricketNews', 'Aggregators & others'], [/^The Journal/, 'TheJournal.ie', 'Ireland'], [/^ESPN/, 'ESPN', 'United States'],
  // added 16 Dec 2026
  [/^Brussels Times/, 'Brussels Times', 'Belgium'], [/^Headtopics/, 'Headtopics', 'Aggregators & others'], [/^Federal Reserve/, 'Federal Reserve', 'Primary sources and official data'],
  [/^New Space Economy/, 'New Space Economy', 'Canada'], [/^Cricket Addictor/, 'Cricket Addictor', 'India'], [/^SI:/, 'Sports Illustrated', 'United States'],
  // added 15 Dec 2026
  [/^US Trade Representative/, 'US Trade Representative', 'Primary sources and official data'], [/^Nation Press/, 'Nation Press', 'India'], [/^The Moscow Times/, 'The Moscow Times', 'Russia'],
  [/^WSLS/, 'WSLS', 'United States', 'carrying AP'], [/^The Kyiv Independent/, 'The Kyiv Independent', 'Ukraine'], [/^ABC 33\/40/, 'ABC 33/40', 'United States'], [/^Axios/, 'Axios', 'United States'],
  [/^Angel One/, 'Angel One', 'India'], [/^BusinessNewsWeek/, 'BusinessNewsWeek', 'India'], [/^The Nation:/, 'The Nation', 'Pakistan'], [/^People’s Daily/, 'People’s Daily', 'China'],
  [/^Daily Excelsior/, 'Daily Excelsior', 'India'], [/^Swissinfo/, 'Swissinfo', 'Switzerland', 'carrying Bloomberg'], [/^Seatrade Maritime/, 'Seatrade Maritime', 'United Kingdom'],
  [/^Oracle:/, 'Oracle', 'Primary sources and official data'], [/^South Asian Herald/, 'South Asian Herald', 'Aggregators & others'], [/^Spaceflight Now/, 'Spaceflight Now', 'United States'],
  [/^The News:/, 'The News International', 'Pakistan'], [/^NewsX/, 'NewsX', 'India'], [/^The 42/, 'The 42', 'Ireland'], [/^Dongqiudi/, 'Dongqiudi', 'China'], [/^Kyiv Post/, 'Kyiv Post', 'Ukraine'],
  // added 14 Dec 2026
  [/^indica News/, 'indica News', 'United States'], [/^AFP via Kuwait Times/, 'Kuwait Times', 'Kuwait', 'carrying AFP'], [/^SBS News/, 'SBS News', 'South Korea'],
  [/^IANS/, 'IANS', 'India'], [/^Reuters via KELO/, 'KELO', 'United States', 'carrying Reuters'], [/^BNO News/, 'BNO News', 'Aggregators & others'], [/^VAVEL/, 'VAVEL', 'Spain'],
  [/^Al Arabiya/, 'Al Arabiya', 'Saudi Arabia'], [/^Reuters via KRRO/, 'KRRO', 'United States', 'carrying Reuters'], [/^The Patriot/, 'The Patriot', 'India'],
  [/^IBTimes UK/, 'IBTimes UK', 'United Kingdom'], [/^The News International/, 'The News International', 'Pakistan'],
  // added 13 Dec 2026
  [/^Prime Minister of Canada/, 'Prime Minister of Canada', 'Primary sources and official data'], [/^China Foreign Ministry/, 'China Foreign Ministry', 'Primary sources and official data'],
  [/^ClickOnDetroit/, 'ClickOnDetroit', 'United States'], [/^Pakistan Today/, 'Pakistan Today', 'Pakistan'], [/^Kurdistan24/, 'Kurdistan24', 'Iraq'], [/^WHBL/, 'WHBL', 'United States', 'carrying Reuters'],
  [/^Little Astronomy/, 'Little Astronomy', 'Aggregators & others'], [/^Homestead Corbett/, 'Homestead Corbett', 'India'], [/^CricTracker/, 'CricTracker', 'India'], [/^101 Great Goals/, '101 Great Goals', 'Aggregators & others'],
  [/^Catalan News/, 'Catalan News', 'Spain'], [/^Ahram Online/, 'Ahram Online', 'Egypt'], [/^Dhaka Tribune/, 'Dhaka Tribune', 'Bangladesh'], [/^The New Arab/, 'The New Arab', 'United Kingdom'], [/^EnergyNow/, 'EnergyNow', 'Aggregators & others'],
  // added 12 Dec 2026
  [/^ABC News \(US\)/, 'ABC News (US)', 'United States'], [/^Government Executive/, 'Government Executive', 'United States'], [/^Fox News/, 'Fox News', 'United States'],
  [/^The Thursday Times/, 'The Thursday Times', 'Aggregators & others'], [/^Garowe Online/, 'Garowe Online', 'Aggregators & others'], [/^Bytewire/, 'Bytewire News', 'Aggregators & others'],
  [/^Deccan Herald/, 'Deccan Herald', 'India'], [/^Wikipedia/, 'Wikipedia', 'Aggregators & others'], [/^South China Morning Post/, 'South China Morning Post', 'Hong Kong'],
  [/^Football Web Pages/, 'Football Web Pages', 'United Kingdom'],
  // added 11 Dec 2026
  [/^revsportz/, 'revsportz', 'India'], [/^WION/, 'WION', 'India'], [/^The Federal/, 'The Federal', 'India'], [/^ParisFans/, 'ParisFans', 'France'],
  [/^World Today News/, 'World Today News', 'Aggregators & others'],
  // added 10 Dec 2026
  [/^CP24/, 'CP24', 'Canada'], [/^CTV News/, 'CTV News', 'Canada'], [/^beIN Sports/, 'beIN Sports', 'Qatar'],
  // added 9 Dec 2026
  [/^Brussels Signal/, 'Brussels Signal', 'Belgium'], [/^RTÉ News/, 'RTÉ News', 'Ireland'], [/^Delimitation\.in/, 'Delimitation.in', 'India'],
  [/^The Boston Report/, 'The Boston Report', 'Aggregators & others'], [/^House of Saud/, 'House of Saud', 'Aggregators & others'], [/^Eurasia Business News/, 'Eurasia Business News', 'Aggregators & others'],
  [/^Ynetnews/, 'Ynetnews', 'Israel'], [/^i24NEWS/, 'i24NEWS', 'Israel'], [/^Kiplinger/, 'Kiplinger', 'United States'], [/^FourWeekMBA/, 'FourWeekMBA', 'Aggregators & others'],
  [/^ChessWorld/, 'ChessWorld', 'Aggregators & others'], [/^Avenue Mail/, 'Avenue Mail', 'India'], [/^Helsinki Times/, 'Helsinki Times', 'Finland'], [/^WHTC/, 'WHTC', 'United States', 'carrying Reuters'],
  [/^political\.org/, 'political.org', 'Aggregators & others'], [/^The Washington Sun/, 'The Washington Sun', 'United States'], [/^Udayavani/, 'Udayavani', 'India'], [/^Kashmir Observer/, 'Kashmir Observer', 'India'],
  [/^The Defense Post/, 'The Defense Post', 'United States'], [/^News Tribune/, 'News Tribune', 'United States', 'carrying Bloomberg'], [/^Contagion Live/, 'Contagion Live', 'United States'],
  [/^Khel Now/, 'Khel Now', 'India'], [/^Fox Sports/, 'Fox Sports', 'United States', 'carrying AP'], [/^Nobel Prize/, 'Nobel Prize', 'Primary sources and official data'],
  [/^Elsevier/, 'Elsevier', 'Aggregators & others'], [/^Times of Oman/, 'Times of Oman', 'Oman'], [/^Cricket World/, 'Cricket World', 'Aggregators & others'],
  // added 25 Dec 2026
  [/^AP \(via KSAT\)/, 'KSAT', 'United States', 'carrying AP'], [/^KhanList/, 'KhanList', 'Aggregators & others'], [/^Devdiscourse/, 'Devdiscourse', 'India', 'carrying ANI'],
  [/^AccuWeather/, 'AccuWeather', 'United States'],
  // added 8 Dec 2026
  [/^ABC News \(US\)/, 'ABC News (US)', 'United States'], [/^TIME/, 'TIME', 'United States'], [/^Stars and Stripes/, 'Stars and Stripes', 'United States'],
  [/^Nation Thailand/, 'Nation Thailand', 'Thailand'], [/^BNN Bloomberg/, 'BNN Bloomberg', 'Canada'], [/^AP via KRMG/, 'KRMG', 'United States', 'carrying AP'],
  [/^The Spokesman-Review/, 'The Spokesman-Review', 'United States'], [/^OdishaBytes/, 'OdishaBytes', 'India'], [/^Anadolu/, 'Anadolu', 'Türkiye'], [/^LB\.ua/, 'LB.ua', 'Ukraine'],
  [/^LiveLaw/, 'LiveLaw', 'India'], [/^Greater Kashmir/, 'Greater Kashmir', 'India'], [/^Dainik Jagran English/, 'Dainik Jagran English', 'India'], [/^AsiaOne/, 'AsiaOne', 'Singapore'],
  [/^Business Standard/, 'Business Standard', 'India'], [/^Freekonomist/, 'Freekonomist', 'Aggregators & others'], [/^BusinessToday/, 'BusinessToday', 'India'],
  [/^NewsGram/, 'NewsGram', 'Aggregators & others'], [/^Pollar/, 'Pollar', 'Aggregators & others'], [/^Wisevoter/, 'Wisevoter', 'Aggregators & others'],
  [/^SA Cricket Mag/, 'SA Cricket Mag', 'South Africa'], [/^cricket\.com\.au/, 'cricket.com.au', 'Primary sources and official data'],
  // added 7 Dec 2026
  [/^UPI/, 'UPI', 'United States'], [/^Bloomberg/, 'Bloomberg', 'United States'], [/^Al-Monitor/, 'Al-Monitor', 'United States'],
  [/^AP via Local 10/, 'Local 10', 'United States', 'carrying AP'], [/^AP via 1News/, '1News', 'New Zealand', 'carrying AP'],
  [/^Reuters via The Star/, 'The Star', 'Malaysia', 'carrying Reuters'],
  [/^The Daily Jagran/, 'The Daily Jagran', 'India'], [/^Deccan Chronicle/, 'Deccan Chronicle', 'India'], [/^The Statesman/, 'The Statesman', 'India'], [/^Forbes India/, 'Forbes India', 'India'],
  [/^Sky Sports/, 'Sky Sports', 'United Kingdom'], [/^Nigfooty/, 'Nigfooty', 'Australia'], [/^UzDaily/, 'UzDaily', 'Uzbekistan'], [/^ChessBase:/, 'ChessBase', 'Germany'],
  [/^GSM Global News/, 'GSM Global News', 'Aggregators & others'], [/^NetNewsLedger/, 'NetNewsLedger', 'Canada'],
  // added 6 Dec 2026
  [/^Reuters via GV Wire/, 'GV Wire', 'United States', 'carrying Reuters'],
  [/^AP via WRTV/, 'WRTV', 'United States', 'carrying AP'], [/^AP via Arab News/, 'Arab News', 'Saudi Arabia', 'carrying AP'], [/^The Express Tribune/, 'The Express Tribune', 'Pakistan'],
  [/^The Jerusalem Post/, 'The Jerusalem Post', 'Israel'], [/^The Times of Israel/, 'The Times of Israel', 'Israel'], [/^World Israel News/, 'World Israel News', 'Israel'],
  [/^Free Malaysia Today/, 'Free Malaysia Today', 'Malaysia'], [/^Malay Mail/, 'Malay Mail', 'Malaysia'],
  [/^ThePrint/, 'ThePrint', 'India'], [/^The Pioneer/, 'The Pioneer', 'India'], [/^National Herald/, 'National Herald', 'India'], [/^Outlook:/, 'Outlook India', 'India'],
  [/^The Hans India/, 'The Hans India', 'India'], [/^The Tribune/, 'The Tribune', 'India'], [/^Chess\.com/, 'Chess.com', 'United States'],
  [/^See News/, 'See News', 'Egypt'], [/^Citizen Digital/, 'Citizen Digital', 'Kenya'], [/^The Rio Times/, 'The Rio Times', 'Brazil'], [/^LaPresse/, 'LaPresse', 'Italy'],
  [/^Bloomingbit/, 'Bloomingbit', 'South Korea'], [/^The Washington Times/, 'The Washington Times', 'United States'], [/^Marc to Market/, 'Marc to Market', 'United States'],
  [/^Breaking Defense/, 'Breaking Defense', 'United States'], [/^ScienceDaily/, 'ScienceDaily', 'United States'], [/^The Sports Encounter/, 'The Sports Encounter', 'Aggregators & others'],
  [/^WHO:/, 'World Health Organization', 'Primary sources and official data'], [/^Doctors Without Borders/, 'Doctors Without Borders', 'Primary sources and official data'],
  [/^WAFA/, 'WAFA', 'Primary sources and official data', 'official Palestinian news agency'],
  // added 5 Dec 2026
  [/^Upstox/, 'Upstox', 'India'], [/^ETV Bharat/, 'ETV Bharat', 'India'], [/^Free Press Journal/, 'The Free Press Journal', 'India'], [/^Univest/, 'Univest', 'India'], [/^DSIJ/, 'DSIJ', 'India'],
  [/^AP via WPTF/, 'WPTF', 'United States', 'carrying AP'], [/^Reuters via WKZO/, 'WKZO', 'United States', 'carrying Reuters'], [/^TechCrunch/, 'TechCrunch', 'United States'],
  [/^CPA Practice Advisor/, 'CPA Practice Advisor', 'United States'], [/^GV Wire/, 'GV Wire', 'United States'], [/^RaceFans/, 'RaceFans', 'United Kingdom'], [/^Yahoo Sports/, 'Yahoo Sports', 'United States'],
  [/^Yahoo Finance/, 'Yahoo Finance', 'Aggregators & others'], [/^HNGN/, 'HNGN', 'Aggregators & others'], [/^Beinsure/, 'Beinsure', 'Aggregators & others'], [/^Migflug/, 'Migflug', 'Aggregators & others'],
  [/^The Aviationist/, 'The Aviationist', 'Italy'], [/^Middle East Eye/, 'Middle East Eye', 'United Kingdom'], [/^Iran International/, 'Iran International', 'United Kingdom'],
  [/^Nation:/, 'The Nation', 'Pakistan'], [/^Türkiye Today/, 'Türkiye Today', 'Türkiye'], [/^Korea Times/, 'The Korea Times', 'South Korea'], [/^AsiaNews/, 'AsiaNews', 'Italy'],
  [/^FIDE/, 'FIDE', 'Primary sources and official data'], [/^ICC/, 'International Cricket Council', 'Primary sources and official data'], [/^Formula1\.com/, 'Formula1.com', 'Primary sources and official data'],
  [/^Sport News Africa/, 'Sport News Africa', 'Aggregators & others'], [/^Le360/, 'Le360', 'Morocco'],
  // added 4 Dec 2026
  [/^Outlook India/, 'Outlook India', 'India'], [/^The Week/, 'The Week', 'India'], [/^News Today/, 'News Today', 'India'], [/^Bombay Samachar/, 'Bombay Samachar', 'India'],
  [/^Kotak Neo/, 'Kotak Neo', 'India'], [/^ChessBase India/, 'ChessBase India', 'India'], [/^BigGo/, 'BigGo Finance', 'Aggregators & others'], [/^Yahoo News/, 'Yahoo News', 'Aggregators & others'],
  [/^Business Recorder/, 'Business Recorder', 'Pakistan'], [/^The National:/, 'The National', 'United Arab Emirates'],
  [/^The Block/, 'The Block', 'United States'], [/^CoinDesk/, 'CoinDesk', 'United States'], [/^Nextgov/, 'Nextgov', 'United States'], [/^OPB/, 'OPB', 'United States', 'carrying NPR'],
  [/^The Motley Fool/, 'The Motley Fool', 'United States'], [/^AP via ABC News/, 'ABC News (US)', 'United States', 'carrying AP'], [/^CBS News/, 'CBS News', 'United States'],
  [/^Nature World News/, 'Nature World News', 'United States'], [/^PBS NewsHour/, 'PBS NewsHour', 'United States'], [/^Philadelphia Inquirer/, 'The Philadelphia Inquirer', 'United States'],
  [/^JTA/, 'JTA', 'United States'], [/^ESPN/, 'ESPN', 'United States'], [/^Field Level Media/, 'Field Level Media', 'United States'],
  [/^Política Electoral/, 'Política Electoral', 'Spain'], [/^El Constitucional/, 'El Constitucional', 'Spain'],
  [/^Health Policy Watch/, 'Health Policy Watch', 'Switzerland'], [/^Particle/, 'Particle', 'Aggregators & others'], [/^YAC News/, 'YAC News', 'Aggregators & others'], [/^Credence Research/, 'Credence Research', 'Aggregators & others'],
  [/^The Mary Sue/, 'The Mary Sue', 'United States'], [/^Latin Times/, 'Latin Times', 'United States'], [/^CityBiz/, 'CityBiz', 'United States'],
  [/^Constellation Research/, 'Constellation Research', 'United States'], [/^Fierce Network/, 'Fierce Network', 'United States'], [/^CFO Dive/, 'CFO Dive', 'United States'],
  [/^StockAnalysis/, 'StockAnalysis', 'United States'], [/^Fox Business/, 'Fox Business', 'United States'], [/^TechRepublic/, 'TechRepublic', 'United States'],
  [/^CNN via ABC7/, 'ABC7 New York', 'United States', 'carrying CNN'], [/^AP via ABC11/, 'ABC11', 'United States', 'carrying AP'],
  [/^Reuters via Star Advertiser/, 'Star Advertiser', 'United States', 'carrying Reuters'], [/^The Hill/, 'The Hill', 'United States'], [/^NPR/, 'NPR', 'United States'],
  [/^Long War Journal/, 'Long War Journal', 'United States'], [/^EarthSky/, 'EarthSky', 'United States'],
  [/^Reuters via GMA/, 'GMA Network', 'Philippines', 'carrying Reuters'],
  [/^Kyiv Independent/, 'The Kyiv Independent', 'Ukraine'], [/^Ukrinform/, 'Ukrinform', 'Ukraine'],
  [/^Jerusalem Post/, 'The Jerusalem Post', 'Israel'], [/^Al Jazeera/, 'Al Jazeera', 'Qatar'], [/^Gulf News/, 'Gulf News', 'United Arab Emirates'],
  [/^DD News/, 'DD News', 'India'], [/^LawBeat/, 'LawBeat', 'India'], [/^NewsDrum/, 'NewsDrum', 'India'], [/^ANI/, 'ANI', 'India'], [/^India TV/, 'India TV', 'India'],
  [/^The Wire/, 'The Wire', 'India'], [/^SCC Online/, 'SCC Online', 'India'], [/^Drishti IAS/, 'Drishti IAS', 'India'], [/^CorpLawUpdates/, 'CorpLawUpdates', 'India'], [/^Moneylife/, 'Moneylife', 'India'],
  [/^Xinhua/, 'Xinhua', 'China'], [/^Reuters via China Daily HK/, 'China Daily (Hong Kong)', 'China', 'carrying Reuters'],
  [/^UN News/, 'UN News', 'Primary sources and official data'], [/^UN press/, 'UN press office', 'Primary sources and official data'], [/^UNAIDS/, 'UNAIDS', 'Primary sources and official data'],
  [/^OPEC/, 'OPEC', 'Primary sources and official data'], [/^SEC Form/, 'US SEC filing', 'Primary sources and official data'], [/^NASA SVS/, 'NASA', 'Primary sources and official data'],
  [/^RBI/, 'Reserve Bank of India', 'Primary sources and official data'], [/^Nvidia newsroom/, 'Nvidia newsroom', 'Primary sources and official data'],
  [/^France 24/, 'France 24', 'France'], [/^Euronews/, 'Euronews', 'France'], [/^News24/, 'News24', 'South Africa'], [/^Dawn/, 'Dawn', 'Pakistan'],
  [/^Arab News/, 'Arab News', 'Saudi Arabia'], [/^SCMP/, 'South China Morning Post', 'Hong Kong'], [/^Korea Herald/, 'The Korea Herald', 'South Korea'],
  [/^Times of Israel/, 'The Times of Israel', 'Israel'], [/^Haaretz/, 'Haaretz', 'Israel'], [/^Irish Times/, 'The Irish Times', 'Ireland'],
  [/^TRT World/, 'TRT World', 'Türkiye', 'state-run broadcaster'], [/^CBC News/, 'CBC News', 'Canada'], [/^Global News/, 'Global News', 'Canada'], [/^Daily Star/, 'The Daily Star', 'Bangladesh'],
  [/^News On AIR/, 'News On AIR', 'India', 'public broadcaster'], [/^NationPress/, 'NationPress', 'India'], [/^Kashmir Reader/, 'Kashmir Reader', 'India'],
  [/^ABC News/, 'ABC News', 'Australia'], [/^Japan Times/, 'The Japan Times', 'Japan'], [/^Taipei Times/, 'Taipei Times', 'Taiwan'],
  [/^Trefis/, 'Trefis', 'United States'], [/^Scripps News/, 'Scripps News', 'United States'], [/^NBA\.com/, 'NBA.com', 'United States'], [/^CBS Sports/, 'CBS Sports', 'United States'], [/^NFL\.com/, 'NFL.com', 'United States'], [/^CBS Austin/, 'KEYE (CBS Austin)', 'United States'],
  [/^Sports data feed/, 'Sports data feed', 'Data feeds'], [/^InvestSights/, 'InvestSights market data', 'Data feeds'], [/^The Associated Press/, 'AP election results feed', 'Data feeds']
];
const seen = {};
let unmatched = [];
for (const s of E.stories) {
  for (const x of (s.sources || [])) {
    const r = RULES.find(r => r[0].test(x.name));
    if (!r) { unmatched.push(x.name); continue; }
    const c = r[2];
    seen[c] = seen[c] || {};
    const o = seen[c][r[1]] = seen[c][r[1]] || { n: r[1], note: r[3] || undefined, items: [] };
    if (!o.items.some(i => i.id === s.id && i.u === x.url)) o.items.push({ id: s.id, u: x.url || undefined });
  }
}
if (unmatched.length) { console.error('UNMATCHED outlet names:', unmatched); process.exit(1); }
const order = c => (c === 'Data feeds' ? 3 : c === 'Primary sources and official data' ? 2 : c === 'Aggregators & others' ? 1 : 0);
const seenArr = Object.keys(seen).map(c => ({ c, outlets: Object.values(seen[c]).sort((a, b) => b.items.length - a.items.length || a.n.localeCompare(b.n)) }))
  .sort((a, b) => order(a.c) - order(b.c) || b.outlets.reduce((n, o) => n + o.items.length, 0) - a.outlets.reduce((n, o) => n + o.items.length, 0));

const countries = DIR.countries.map(([c, iso, region, outlets]) => ({ c, iso, region, outlets: outlets.map(([n, u, l, k]) => { const o = { n, u, l }; if (k) o.k = k; return o; }) }));
let nOut = 0; countries.forEach(c => nOut += c.outlets.length);
const out = {
  read: L.read, editionAt: E.generatedAt,
  note: 'Outlets are listed for you to open; the Dispatch can only quote what it was able to read. “Read for this edition” shows which outlets and official sources this edition actually cited, with the story each supported. “Fresh from the source” lists headlines seen on the day; each block says how it was read. Web-search results show headlines and snippets rather than whole articles. Outlets the Dispatch could not read (for example BBC, The Hindu and Deutsche Welle, which block automated readers) are in the directory but not in the headline lists.',
  kinds: DIR.kinds, regions: DIR.regions, countries, seen: seenArr, leads: L.leads, coverage: L.coverage || []
};
fs.writeFileSync(outp, JSON.stringify(out));
const nSeen = seenArr.reduce((n, g) => n + g.outlets.length, 0);
console.log('countries', countries.length, 'outlets', nOut, '| cited this edition:', nSeen, 'in', seenArr.length, 'groups | leads', L.leads.length, '| bytes', JSON.stringify(out).length);
