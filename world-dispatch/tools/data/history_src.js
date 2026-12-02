// 10,000 years of dated history. Row: [year, month, day, precision, category, region, title, text]
// year: negative = BCE (no year 0). precision: d = day recorded, t = traditional date, y = year (month optional), c = circa.
// Calendar note: dates before 1582 follow the calendar of the time (Julian), as historians usually cite them.
const fs = require('fs');

const eras = [
  { id: 'neo', name: 'Farming & first towns', from: -8000, to: -3500, hue: 95, blurb: 'People settle, plant crops and build the first towns.' },
  { id: 'bronze', name: 'Cities, writing & bronze', from: -3500, to: -1200, hue: 28, blurb: 'Writing, wheels, law codes, pyramids and the first empires.' },
  { id: 'iron', name: 'Iron-age kingdoms', from: -1200, to: -500, hue: 12, blurb: 'Alphabets spread; Persia, Zhou China and early Greece take shape.' },
  { id: 'classical', name: 'Classical empires', from: -500, to: 500, hue: 275, blurb: 'Athens, Rome, Maurya India, Han China — and the great world religions.' },
  { id: 'medieval', name: 'Faiths, trade & the medieval world', from: 500, to: 1500, hue: 168, blurb: 'Islamic science, Tang and Ming China, the Mongols, the Black Death.' },
  { id: 'early', name: 'Oceans, print & revolutions', from: 1500, to: 1800, hue: 205, blurb: 'Sea routes link the continents; science and revolution remake politics.' },
  { id: 'industrial', name: 'Steam, steel & empires', from: 1800, to: 1914, hue: 330, blurb: 'Railways, telegraphs, photography, and the first electric age.' },
  { id: 'wars', name: 'Two world wars', from: 1914, to: 1945, hue: 0, blurb: 'Total war, revolutions, depression, and the atomic bomb.' },
  { id: 'cold', name: 'Cold War & decolonisation', from: 1945, to: 1991, hue: 232, blurb: 'New nations, rival blocs, the space race and the first computers.' },
  { id: 'digital', name: 'The networked age', from: 1991, to: 2026, hue: 190, blurb: 'The web, smartphones, pandemic and AI.' }
];

const R = [];
const a = (...r) => R.push(r);

// ---- Farming & first towns
a(-8000, 0, 0, 'c', 'eco', 'ME', 'Farming takes root in the Fertile Crescent', 'Wheat, barley, sheep and goats are domesticated across the region over the following millennia: the start of settled village life.');
a(-7800, 0, 0, 'c', 'cul', 'ME', 'Jericho grows into an early farming town', 'A stone tower and dense housing make Jericho one of the oldest known towns on Earth.');
a(-7100, 0, 0, 'c', 'cul', 'ME', 'Çatalhöyük: a town with front doors in the roof', 'In Anatolia, thousands of people live in mud-brick houses packed so tightly that residents enter from above.');
a(-7000, 0, 0, 'c', 'eco', 'AS', 'Rice and millet farming develop in China', 'Along the Yangtze and Yellow river valleys, communities start growing rice and millet, staples that would feed hundreds of millions.');
a(-5500, 0, 0, 'c', 'sci', 'ME', 'Irrigation farming in Mesopotamia', 'Canals let farmers grow crops where rain alone could not support them.');
a(-5000, 0, 0, 'c', 'sci', 'EU', 'Copper smelting in the Balkans', 'Communities of the Vinča culture are among the first known to smelt copper from ore.');
a(-4500, 0, 0, 'c', 'cul', 'EU', 'Megalith builders raise stone monuments', 'Standing stones and tombs appear along Europe’s Atlantic coast, including the alignments at Carnac in Brittany.');
a(-4400, 0, 0, 'c', 'eco', 'EU', 'Varna: some of the oldest worked gold', 'Graves near the Black Sea, in today’s Bulgaria, hold gold ornaments among the oldest known.');

// ---- Cities, writing & bronze
a(-3500, 0, 0, 'c', 'sci', 'ME', 'The wheel arrives', 'Wheeled vehicles appear around the same period in Mesopotamia and Europe.');
a(-3400, 0, 0, 'c', 'pol', 'ME', 'Uruk becomes one of the first cities', 'Sumerian Uruk grows into a city of tens of thousands, with temples, workshops and administrators.');
a(-3300, 0, 0, 'c', 'cul', 'ME', 'Writing begins', 'Accountants in Uruk press signs into clay to track grain and livestock: the roots of cuneiform. Egyptian hieroglyphs follow soon after.');
a(-3100, 0, 0, 'c', 'pol', 'AF', 'Egypt is unified', 'Tradition credits King Narmer with joining Upper and Lower Egypt into a single state.');
a(-3000, 0, 0, 'c', 'cul', 'EU', 'Stonehenge begins as an earthwork', 'The first phase is a circular ditch and bank; the famous stones arrive centuries later.');
a(-2600, 0, 0, 'c', 'cul', 'AF', 'The Great Pyramid rises at Giza', 'Built for Pharaoh Khufu, it stays the tallest human-made structure for nearly 4,000 years.');
a(-2600, 0, 0, 'c', 'pol', 'IN', 'Indus Valley cities flourish', 'Harappa and Mohenjo-daro have planned streets, brick houses and covered drains.');
a(-2334, 0, 0, 'c', 'pol', 'ME', 'Sargon of Akkad builds the first empire', 'He unites the Mesopotamian city-states under one ruler, traditionally dated to about 2334 BCE.');
a(-2100, 0, 0, 'c', 'pol', 'ME', 'The oldest known law code', 'The Code of Ur-Nammu from Sumer sets fixed penalties for offences, an early step toward written law.');
a(-1754, 0, 0, 'c', 'pol', 'ME', 'Hammurabi’s laws are carved in Babylon', 'The code, inscribed on a stone pillar, lists some 280 rulings on trade, family and crime.');
a(-1600, 0, 0, 'c', 'pol', 'AS', 'The Shang dynasty rules the Yellow River plain', 'Bronze casting, chariots and early Chinese writing mark the Shang state.');
a(-1500, 0, 0, 'c', 'cul', 'IN', 'The Rigveda takes shape', 'The oldest of the Vedas is composed in the north-west of the subcontinent and handed down orally.');
a(-1457, 0, 0, 'c', 'war', 'ME', 'Megiddo: a battle recorded in detail', 'Egypt’s Thutmose III defeats a Canaanite coalition; the campaign is written up in unusual detail.');
a(-1274, 0, 0, 'c', 'war', 'ME', 'Kadesh: Egypt and the Hittites clash', 'Ramesses II fights the Hittites in one of the largest chariot battles on record; a peace treaty follows years later.');
a(-1200, 0, 0, 'c', 'pol', 'ME', 'Late Bronze Age collapse', 'Within a few decades many Eastern Mediterranean palaces and trade networks fall; the causes are still debated.');

// ---- Iron-age kingdoms
a(-1050, 0, 0, 'c', 'cul', 'ME', 'The Phoenician alphabet spreads', 'A short set of letter signs, passed on to the Greeks and others, becomes ancestor to many scripts in use today.');
a(-1046, 0, 0, 'c', 'pol', 'AS', 'Zhou overthrows Shang', 'The Zhou dynasty claims the “Mandate of Heaven”: rulers keep power only while they rule well.');
a(-776, 0, 0, 't', 'cul', 'EU', 'First recorded Olympic Games', 'Greek tradition dates the first Olympics at Olympia to 776 BCE.');
a(-753, 4, 21, 't', 'pol', 'EU', 'Rome’s traditional founding day', 'Ancient writers set the founding on 21 April 753 BCE; archaeology shows a slower start.');
a(-612, 0, 0, 'y', 'war', 'ME', 'Nineveh falls', 'Babylonians and Medes destroy the Assyrian capital, ending Assyria as a great power.');
a(-586, 0, 0, 'y', 'war', 'ME', 'Babylon destroys Jerusalem’s Temple', 'Nebuchadnezzar II captures Jerusalem (587 or 586 BCE) and exiles part of its population.');
a(-551, 0, 0, 't', 'cul', 'AS', 'Confucius is born', 'Tradition dates his birth to 551 BCE; his teachings on ethics and government shape East Asia for centuries.');
a(-539, 0, 0, 'y', 'pol', 'ME', 'Cyrus the Great takes Babylon', 'The Persian king adds Babylon to a fast-growing empire, the largest the world had yet seen.');
a(-509, 0, 0, 't', 'pol', 'EU', 'Roman Republic founded (traditional date)', 'Rome expels its last king and begins rule by elected magistrates.');
a(-508, 0, 0, 'c', 'pol', 'EU', 'Athens experiments with democracy', 'Cleisthenes’ reforms give citizens a direct voice in an assembly, for adult male citizens only.');
a(-500, 0, 0, 'c', 'cul', 'IN', 'The Buddha teaches in the Ganges plain', 'Siddhartha Gautama’s teaching spreads across northern India (the dates are debated by about a century).');

// ---- Classical empires
a(-490, 0, 0, 'y', 'war', 'EU', 'Marathon', 'Athenian and Plataean troops repel a Persian landing north-east of Athens.');
a(-480, 0, 0, 'y', 'war', 'EU', 'Thermopylae and Salamis', 'A small Greek force holds the pass at Thermopylae; weeks later the Greek fleet wins at Salamis.');
a(-447, 0, 0, 'y', 'cul', 'EU', 'Work starts on the Parthenon', 'Athens begins its great temple to Athena on the Acropolis.');
a(-399, 0, 0, 'y', 'cul', 'EU', 'Socrates is condemned to death', 'An Athenian jury sentences the philosopher; his student Plato records his ideas.');
a(-331, 10, 1, 'd', 'war', 'ME', 'Gaugamela', 'Alexander the Great defeats Darius III, opening the road to Babylon and Persia. (Historians convert the ancient date.)');
a(-321, 0, 0, 'c', 'pol', 'IN', 'Chandragupta founds the Maurya empire', 'He builds a state that will come to unite most of the subcontinent.');
a(-261, 0, 0, 'c', 'pol', 'IN', 'Ashoka and the Kalinga War', 'Horrified by the war’s toll, the Mauryan emperor turns toward non-violence and promotes his “dhamma” on stone pillars.');
a(-221, 0, 0, 'y', 'pol', 'AS', 'Qin unifies China', 'Qin Shi Huang becomes the first emperor and standardises writing, weights and measures.');
a(-216, 8, 2, 'd', 'war', 'EU', 'Cannae', 'Hannibal encircles and destroys a much larger Roman army, one of history’s most studied battles.');
a(-146, 0, 0, 'y', 'war', 'EU', 'Rome destroys Carthage', 'After the Third Punic War, Rome razes Carthage, and Corinth in the same year.');
a(-130, 0, 0, 'c', 'eco', 'AS', 'The Silk Road opens', 'Han envoys such as Zhang Qian link China to Central Asia; silk, ideas and diseases travel in both directions.');
a(-44, 3, 15, 'd', 'pol', 'EU', 'Julius Caesar is assassinated', 'Senators stab Caesar on the Ides of March; the killing sets off civil wars that end the Republic.');
a(-31, 9, 2, 'd', 'war', 'EU', 'Actium', 'Octavian’s fleet defeats Antony and Cleopatra off western Greece.');
a(-27, 1, 16, 'd', 'pol', 'EU', 'Augustus becomes Rome’s first emperor', 'The Senate grants Octavian the name Augustus, marking the start of the Roman Empire.');
a(30, 0, 0, 'c', 'cul', 'ME', 'Christianity begins in Judea', 'Jesus of Nazareth is crucified in Jerusalem; his followers spread his teaching across the Roman world.');
a(79, 0, 0, 'y', 'nat', 'EU', 'Vesuvius buries Pompeii', 'The eruption entombs Pompeii and Herculaneum; the traditional August date is now questioned by finds pointing to autumn.');
a(105, 0, 0, 'c', 'sci', 'AS', 'Paper is credited to Cai Lun', 'A Han court official reports an improved papermaking method, lighter and cheaper than silk or bamboo.');
a(117, 0, 0, 'y', 'pol', 'EU', 'Rome reaches its largest extent', 'Under Trajan the empire stretches from Britain to Mesopotamia.');
a(220, 0, 0, 'y', 'pol', 'AS', 'The Han dynasty ends', 'China splits into the Three Kingdoms after four centuries of Han rule.');
a(313, 0, 0, 'y', 'cul', 'EU', 'Edict of Milan', 'Constantine and Licinius grant religious tolerance across the Roman Empire, Christians included.');
a(330, 5, 11, 'd', 'pol', 'EU', 'Constantinople is dedicated', 'Constantine makes the old Greek town of Byzantium his new capital.');
a(410, 8, 24, 'd', 'war', 'EU', 'Visigoths sack Rome', 'Alaric’s army enters Rome, the first time in some 800 years that the city falls to a foreign enemy.');
a(476, 9, 4, 'd', 'pol', 'EU', 'The last western Roman emperor is deposed', 'Odoacer removes Romulus Augustulus; historians often use this date to mark the end of the Western Roman Empire.');
a(499, 0, 0, 'y', 'sci', 'IN', 'Aryabhata writes on astronomy and mathematics', 'The Indian scholar proposes a rotating Earth and works with sophisticated place-value arithmetic.');

// ---- Faiths, trade & the medieval world
a(537, 12, 27, 'd', 'cul', 'ME', 'Hagia Sophia is completed', 'Justinian’s great church in Constantinople opens, with a vast dome that amazed visitors for centuries.');
a(541, 0, 0, 'y', 'nat', 'ME', 'The Plague of Justinian', 'Plague reaches the Byzantine world and returns in waves for two centuries.');
a(570, 0, 0, 'c', 'cul', 'ME', 'Muhammad is born in Mecca', 'The founder of Islam is born in the Arabian city.');
a(618, 6, 18, 'd', 'pol', 'AS', 'Tang dynasty founded', 'Li Yuan takes the throne, starting three centuries of Tang rule, a golden age of poetry, trade and cosmopolitan Chang’an.');
a(622, 7, 16, 'd', 'cul', 'ME', 'Year 1 of the Islamic calendar', 'The Hijra, Muhammad’s move from Mecca to Medina, marks the start of the calendar (16 July 622 in the Julian calendar).');
a(628, 0, 0, 'y', 'sci', 'IN', 'Brahmagupta sets out rules for zero', 'The Indian mathematician explains how to add, subtract and multiply with zero and negative numbers.');
a(632, 6, 8, 'd', 'cul', 'ME', 'Muhammad dies in Medina', 'Within a few decades Arab-led armies and traders reach from Iberia to Central Asia.');
a(711, 0, 0, 'y', 'war', 'EU', 'Muslim forces cross into Iberia', 'An Umayyad-led army lands in the south of the peninsula and defeats the Visigothic king.');
a(751, 0, 0, 'y', 'war', 'AS', 'Talas', 'Tang forces lose to an Abbasid-led army near Talas; legend ties this clash to papermaking reaching the Islamic world.');
a(762, 0, 0, 'y', 'pol', 'ME', 'Baghdad is founded', 'Caliph al-Mansur builds a round city on the Tigris that becomes a centre of learning and trade.');
a(793, 6, 8, 'd', 'war', 'EU', 'Vikings raid Lindisfarne', 'The attack on the island monastery off north-east England opens the Viking Age.');
a(800, 12, 25, 'd', 'pol', 'EU', 'Charlemagne is crowned emperor', 'Pope Leo III crowns the Frankish king in Rome on Christmas Day.');
a(820, 0, 0, 'c', 'sci', 'ME', 'Al-Khwarizmi writes the book of algebra', 'Working in Baghdad’s House of Wisdom, he lays out systematic ways to solve equations; his name gives us the word “algorithm”.');
a(868, 5, 11, 'd', 'cul', 'AS', 'The oldest dated printed book', 'A Chinese Diamond Sutra, printed from carved woodblocks, carries a date equal to 11 May 868.');
a(1021, 0, 0, 'y', 'exp', 'NA', 'Norse in Newfoundland', 'Tree-ring evidence dates Norse woodworking at L’Anse aux Meadows to 1021: Europeans in the Americas five centuries before Columbus.');
a(1054, 7, 4, 'd', 'sci', 'AS', 'Chinese astronomers record a “guest star”', 'The brilliant new star is the supernova whose remains we now see as the Crab Nebula.');
a(1066, 10, 14, 'd', 'war', 'EU', 'Battle of Hastings', 'William of Normandy defeats King Harold and goes on to take the English crown.');
a(1088, 0, 0, 'c', 'cul', 'EU', 'The University of Bologna takes shape', 'Often cited as the oldest university in Europe.');
a(1095, 11, 27, 'd', 'war', 'EU', 'Pope Urban II calls the First Crusade', 'At Clermont, France, he urges Christian knights to march on Jerusalem.');
a(1099, 7, 15, 'd', 'war', 'ME', 'Crusaders capture Jerusalem', 'The First Crusade ends with the city’s fall after a siege and a massacre of its inhabitants.');
a(1187, 10, 2, 'd', 'war', 'ME', 'Saladin retakes Jerusalem', 'After victory at Hattin, Saladin’s forces take the city from the Crusaders.');
a(1206, 0, 0, 'y', 'pol', 'AS', 'Genghis Khan is proclaimed ruler of the Mongols', 'A council of Mongol leaders gives him the title; his empire becomes the largest contiguous land empire in history.');
a(1215, 6, 15, 'd', 'pol', 'EU', 'Magna Carta sealed', 'King John agrees to limits on royal power at Runnymede, a landmark in the idea of law over rulers.');
a(1258, 2, 10, 'd', 'war', 'ME', 'Mongols capture Baghdad', 'The Abbasid capital falls to Hulagu’s army, ending the caliphate’s centuries of rule there.');
a(1271, 0, 0, 'y', 'exp', 'AS', 'Marco Polo sets out for Asia', 'The Venetian merchant’s journey, later written up, shapes European ideas about China.');
a(1324, 0, 0, 'y', 'eco', 'AF', 'Mansa Musa’s pilgrimage', 'The ruler of Mali travels to Mecca with so much gold that, contemporaries reported, prices fell in Cairo.');
a(1325, 0, 0, 't', 'pol', 'LA', 'Tenochtitlan is founded', 'The Mexica build their island capital in Lake Texcoco; at its height it rivals any European city in size.');
a(1347, 10, 0, 'y', 'nat', 'EU', 'The Black Death reaches Europe', 'Plague arrives by ship at Sicilian ports and spreads; by common estimates a third or more of Europe’s people die.');
a(1368, 1, 23, 'd', 'pol', 'AS', 'The Ming dynasty begins', 'Zhu Yuanzhang proclaims the new dynasty after driving out Mongol rule.');
a(1405, 0, 0, 'y', 'exp', 'AS', 'Zheng He’s first great voyage', 'Ming treasure fleets sail to Southeast Asia and India, and later to East Africa.');
a(1431, 5, 30, 'd', 'war', 'EU', 'Joan of Arc is burned at Rouen', 'The French military leader is executed after a church trial; she is declared a saint in 1920.');
a(1453, 5, 29, 'd', 'war', 'ME', 'Constantinople falls', 'Ottoman forces under Mehmed II take the Byzantine capital.');
a(1455, 0, 0, 'c', 'sci', 'EU', 'Gutenberg prints a Bible with movable type', 'Printing with metal type spreads quickly and makes books far cheaper across Europe.');
a(1452, 4, 15, 'd', 'cul', 'EU', 'Leonardo da Vinci is born', 'Born near Vinci, Italy: painter, engineer and relentless notebook-keeper.');
a(1492, 10, 12, 'd', 'exp', 'NA', 'Columbus reaches the Americas', 'Sailing for Spain, Columbus lands in the Bahamas. Sustained contact begins between Europe and the Americas, with catastrophic effects for Indigenous peoples. (Julian calendar date.)');

// ---- Oceans, print & revolutions
a(1498, 5, 20, 'd', 'exp', 'IN', 'Vasco da Gama reaches Calicut', 'The Portuguese captain arrives on India’s Malabar coast, opening a sea route from Europe to Asia.');
a(1517, 10, 31, 't', 'cul', 'EU', 'Luther’s Ninety-Five Theses', 'Tradition says Martin Luther posted his protest against indulgences on 31 October, igniting the Reformation.');
a(1521, 8, 13, 'd', 'war', 'LA', 'Tenochtitlan falls', 'After a months-long siege, Spanish forces and Indigenous allies take the Aztec capital.');
a(1522, 9, 6, 'd', 'exp', 'WW', 'First circumnavigation completed', 'The Victoria, under Juan Sebastián Elcano, returns to Spain; Magellan had died on the way.');
a(1526, 4, 21, 'd', 'war', 'IN', 'First Battle of Panipat', 'Babur defeats the Sultan of Delhi and founds the Mughal empire.');
a(1543, 0, 0, 'y', 'sci', 'EU', 'Copernicus and Vesalius publish', 'Copernicus puts the Sun at the centre of the heavens; Vesalius publishes a new anatomy that corrects ancient errors.');
a(1588, 7, 0, 'y', 'war', 'EU', 'The Spanish Armada is defeated', 'English ships and storms break a Spanish invasion fleet.');
a(1600, 12, 31, 'd', 'eco', 'IN', 'The English East India Company is chartered', 'A royal charter gives London merchants a monopoly on trade with Asia; two centuries later the Company rules large parts of India.');
a(1605, 11, 5, 'd', 'pol', 'EU', 'The Gunpowder Plot is foiled', 'Guy Fawkes is caught guarding barrels of gunpowder beneath England’s Parliament.');
a(1610, 1, 7, 'd', 'sci', 'EU', 'Galileo spots Jupiter’s moons', 'His telescope shows four moons circling Jupiter: evidence that not everything orbits Earth.');
a(1616, 4, 23, 'd', 'cul', 'EU', 'Shakespeare dies', 'William Shakespeare dies at Stratford-upon-Avon (23 April by England’s calendar).');
a(1648, 10, 24, 'd', 'pol', 'EU', 'Peace of Westphalia', 'Treaties end the Thirty Years’ War and shape the idea of sovereign states.');
a(1666, 9, 2, 'd', 'nat', 'EU', 'Great Fire of London', 'A bakery fire spreads over four days and destroys much of the medieval city.');
a(1687, 7, 0, 'y', 'sci', 'EU', 'Newton publishes the Principia', 'His laws of motion and universal gravitation unify earthly and heavenly mechanics.');
a(1756, 1, 27, 'd', 'cul', 'EU', 'Mozart is born', 'Born in Salzburg, he would compose more than 600 works before dying aged 35.');
a(1757, 6, 23, 'd', 'war', 'IN', 'Battle of Plassey', 'The East India Company defeats the Nawab of Bengal, a turning point in British power in India.');
a(1769, 1, 5, 'd', 'sci', 'EU', 'James Watt patents his improved steam engine', 'A separate condenser makes steam engines far more efficient, powering the coming Industrial Revolution.');
a(1773, 12, 16, 'd', 'pol', 'NA', 'The Boston Tea Party', 'Colonists dump a shipload of British tea into Boston harbour to protest taxation.');
a(1776, 7, 4, 'd', 'pol', 'NA', 'US Declaration of Independence', 'Thirteen colonies adopt a statement of independence from Britain.');
a(1781, 3, 13, 'd', 'sci', 'EU', 'William Herschel discovers Uranus', 'The first planet found with a telescope doubles the known width of the solar system.');
a(1789, 7, 14, 'd', 'pol', 'EU', 'Storming of the Bastille', 'Parisians seize the royal fortress-prison, a flashpoint of the French Revolution.');
a(1791, 8, 22, 'd', 'pol', 'LA', 'The Haitian Revolution begins', 'An uprising of enslaved people in Saint-Domingue starts the only slave revolt in history to found a new state.');
a(1796, 5, 14, 'd', 'sci', 'EU', 'Jenner’s first smallpox vaccination', 'Edward Jenner inoculates a boy with cowpox: the beginning of vaccination.');

// ---- Steam, steel & empires
a(1801, 1, 1, 'd', 'sci', 'EU', 'Giuseppe Piazzi discovers Ceres', 'The first asteroid, later reclassified as a dwarf planet, is spotted from Palermo.');
a(1804, 1, 1, 'd', 'pol', 'LA', 'Haiti declares independence', 'It becomes the first independent state in Latin America and the first led by formerly enslaved people.');
a(1804, 12, 2, 'd', 'pol', 'EU', 'Napoleon crowns himself emperor', 'At Notre-Dame, Napoleon takes the crown from the pope’s hands and places it on his own head.');
a(1805, 10, 21, 'd', 'war', 'EU', 'Trafalgar', 'Nelson’s fleet crushes the French-Spanish navy; Nelson is killed.');
a(1809, 2, 12, 'd', 'cul', 'WW', 'Darwin and Lincoln are born', 'Charles Darwin and Abraham Lincoln share a birthday.');
a(1815, 6, 18, 'd', 'war', 'EU', 'Waterloo', 'Wellington and Blücher defeat Napoleon in Belgium.');
a(1825, 9, 27, 'd', 'sci', 'EU', 'The first public steam railway opens', 'The Stockton and Darlington line in northern England carries passengers and freight.');
a(1833, 8, 28, 'd', 'pol', 'WW', 'Britain passes the Slavery Abolition Act', 'The law frees enslaved people across most of the British Empire; compensation is paid to slave-owners, not to the enslaved.');
a(1839, 8, 19, 'd', 'sci', 'EU', 'The daguerreotype is announced', 'France publicly releases the daguerreotype process, the first practical form of photography.');
a(1844, 5, 24, 'd', 'sci', 'NA', 'Morse’s telegraph carries its first long-distance message', 'From Washington to Baltimore, instantly.');
a(1853, 4, 16, 'd', 'sci', 'IN', 'India’s first passenger train', 'A train runs from Bori Bunder in Bombay to Thane, about 34 km.');
a(1857, 5, 10, 'd', 'war', 'IN', 'The Indian Rebellion begins at Meerut', 'Soldiers mutiny; the uprising spreads across north and central India, and Company rule ends the following year.');
a(1859, 11, 24, 'd', 'sci', 'EU', 'Darwin publishes On the Origin of Species', 'Natural selection gets a full, evidence-heavy argument.');
a(1861, 4, 12, 'd', 'war', 'NA', 'The American Civil War begins', 'Confederate guns open fire on Fort Sumter.');
a(1861, 5, 7, 'd', 'cul', 'IN', 'Rabindranath Tagore is born', 'The Bengali poet becomes the first non-European to win the Nobel Prize in Literature, in 1913.');
a(1863, 1, 1, 'd', 'pol', 'NA', 'Emancipation Proclamation', 'Lincoln declares enslaved people in Confederate-held areas free.');
a(1867, 11, 7, 'd', 'sci', 'EU', 'Marie Curie is born', 'Born in Warsaw, she will win Nobel Prizes in both physics and chemistry.');
a(1869, 3, 6, 'd', 'sci', 'EU', 'Mendeleev presents his periodic table', 'The Russian chemist arranges the elements by atomic weight and predicts elements not yet found.');
a(1869, 10, 2, 'd', 'pol', 'IN', 'Mohandas Karamchand Gandhi is born', 'Born in Porbandar, Gujarat; later the leading figure of India’s non-violent independence movement.');
a(1869, 11, 17, 'd', 'eco', 'ME', 'The Suez Canal opens', 'The waterway cuts thousands of kilometres off voyages between Europe and Asia.');
a(1876, 3, 7, 'd', 'sci', 'NA', 'Bell is granted the telephone patent', 'The US patent covers improvements in telegraphy that carry voice.');
a(1879, 3, 14, 'd', 'sci', 'WW', 'Albert Einstein is born', 'Born in Ulm, Germany; his theories of relativity will remake physics.');
a(1879, 10, 0, 'y', 'sci', 'NA', 'Edison’s long-lasting light bulb', 'Thomas Edison’s team tests a carbon-filament lamp that burns for many hours.');
a(1885, 12, 28, 'd', 'pol', 'IN', 'Indian National Congress founded', 'Delegates meet in Bombay for its first session.');
a(1886, 1, 29, 'd', 'sci', 'EU', 'Benz patents the motor car', 'Karl Benz’s three-wheeled Motorwagen is granted a patent, widely seen as the first practical car.');
a(1887, 12, 22, 'd', 'sci', 'IN', 'Srinivasa Ramanujan is born', 'The self-taught mathematician from Erode, Tamil Nadu, will leave behind thousands of results; India marks the day as National Mathematics Day.');
a(1889, 11, 14, 'd', 'pol', 'IN', 'Jawaharlal Nehru is born', 'Born in Allahabad; he becomes independent India’s first prime minister.');
a(1895, 11, 8, 'd', 'sci', 'EU', 'Röntgen discovers X-rays', 'Wilhelm Röntgen notices rays that pass through flesh and show the bones beneath.');
a(1895, 12, 28, 'd', 'cul', 'EU', 'The Lumière brothers screen films to a paying audience', 'In Paris, an event usually counted as the birth of cinema.');
a(1896, 4, 6, 'd', 'cul', 'EU', 'First modern Olympics open in Athens', 'Athletes from over a dozen countries compete.');
a(1901, 12, 10, 'd', 'cul', 'WW', 'The first Nobel Prizes are awarded', 'In Stockholm, on the fifth anniversary of Alfred Nobel’s death.');
a(1903, 12, 17, 'd', 'sci', 'NA', 'The Wright brothers fly', 'At Kitty Hawk, the first sustained powered flight lasts 12 seconds.');
a(1905, 0, 0, 'y', 'sci', 'EU', 'Einstein’s “miracle year”', 'He publishes papers on the photoelectric effect, Brownian motion and special relativity.');
a(1908, 10, 1, 'd', 'eco', 'NA', 'Ford’s Model T goes on sale', 'Cheap, simple and mass-produced, it puts cars within reach of ordinary families.');
a(1911, 12, 14, 'd', 'exp', 'WW', 'Amundsen reaches the South Pole', 'The Norwegian party gets there about five weeks ahead of Scott’s British team.');
a(1912, 4, 15, 'd', 'nat', 'WW', 'Titanic sinks', 'The liner hits an iceberg on her maiden voyage; more than 1,500 people die.');
a(1912, 6, 23, 'd', 'sci', 'EU', 'Alan Turing is born', 'Born in London; his ideas on computation and codebreaking help shape the computer age.');

// ---- Two world wars
a(1914, 6, 28, 'd', 'war', 'EU', 'Archduke Franz Ferdinand is assassinated', 'The Sarajevo shooting sets off the chain of events leading to the First World War.');
a(1915, 4, 25, 'd', 'war', 'ME', 'Allied troops land at Gallipoli', 'The campaign to open the Dardanelles drags on for months and ends in Allied withdrawal.');
a(1917, 11, 7, 'd', 'pol', 'EU', 'The Bolsheviks seize power in Petrograd', 'The date is 7 November on the Gregorian calendar (25 October in Russia’s calendar of the time).');
a(1918, 11, 11, 'd', 'war', 'EU', 'Armistice ends fighting on the Western Front', 'At 11 a.m., after more than four years of war.');
a(1918, 0, 0, 'y', 'nat', 'WW', 'The 1918 influenza pandemic', 'Often called the Spanish flu, it kills an estimated 50 million people worldwide by 1920.');
a(1919, 4, 13, 'd', 'war', 'IN', 'Jallianwala Bagh massacre', 'British troops fire on a crowd gathered at Amritsar, killing hundreds.');
a(1928, 2, 28, 'd', 'sci', 'IN', 'C. V. Raman announces the Raman effect', 'His finding on scattered light wins a Nobel Prize in 1930; India marks 28 February as National Science Day.');
a(1928, 9, 0, 'y', 'sci', 'EU', 'Fleming notices penicillin', 'A mould contaminating a dish at a London hospital kills the bacteria around it.');
a(1929, 10, 29, 'd', 'eco', 'NA', 'Wall Street crash: “Black Tuesday”', 'The collapse deepens into the Great Depression.');
a(1930, 2, 18, 'd', 'sci', 'NA', 'Clyde Tombaugh discovers Pluto', 'The find, from photographic plates at Lowell Observatory, gives the solar system a ninth planet until 2006.');
a(1930, 3, 12, 'd', 'pol', 'IN', 'Gandhi begins the Salt March', 'He sets out on a walk of about 390 km to the sea at Dandi to defy the British salt tax.');
a(1939, 9, 1, 'd', 'war', 'EU', 'Germany invades Poland', 'The Second World War begins in Europe; Britain and France declare war two days later.');
a(1941, 6, 22, 'd', 'war', 'EU', 'Germany invades the Soviet Union', 'Operation Barbarossa opens the largest land front of the war.');
a(1941, 12, 7, 'd', 'war', 'NA', 'Attack on Pearl Harbor', 'Japan strikes the US Pacific Fleet in Hawaii; the United States enters the war.');
a(1942, 12, 2, 'd', 'sci', 'NA', 'First self-sustaining nuclear chain reaction', 'Enrico Fermi’s team achieves it in a reactor built under a stadium in Chicago.');
a(1944, 6, 6, 'd', 'war', 'EU', 'D-Day', 'Allied forces land on the beaches of Normandy.');
a(1945, 5, 8, 'd', 'war', 'EU', 'Victory in Europe', 'Germany’s surrender takes effect.');
a(1945, 7, 16, 'd', 'sci', 'NA', 'The Trinity test', 'The first nuclear weapon is detonated in the New Mexico desert.');
a(1945, 8, 6, 'd', 'war', 'AS', 'Hiroshima', 'A US atomic bomb destroys much of the Japanese city; Nagasaki follows on 9 August.');
a(1945, 8, 15, 'd', 'war', 'AS', 'Japan announces surrender', 'The Emperor’s radio broadcast ends the war in Asia; the formal signing follows on 2 September.');
a(1945, 8, 17, 'd', 'pol', 'AS', 'Indonesia declares independence', 'Sukarno and Hatta read the proclamation in Jakarta; a four-year struggle against the Dutch follows.');
a(1945, 10, 24, 'd', 'pol', 'WW', 'The United Nations Charter comes into force', 'The UN is born with 51 original members.');

// ---- Cold War & decolonisation
a(1946, 12, 11, 'd', 'pol', 'WW', 'UNICEF is created', 'The UN General Assembly sets up a fund to help children in war-torn countries.');
a(1947, 8, 14, 'd', 'pol', 'IN', 'Pakistan becomes independent', 'The new state is created from the British Indian provinces as the subcontinent is partitioned.');
a(1947, 8, 15, 'd', 'pol', 'IN', 'India becomes independent', 'Nehru’s “tryst with destiny” speech marks the end of British rule, and the partition of the subcontinent.');
a(1948, 1, 30, 'd', 'pol', 'IN', 'Gandhi is assassinated in Delhi', 'His killing shocks the new nation.');
a(1948, 5, 14, 'd', 'pol', 'ME', 'Israel declares independence', 'The announcement is followed by war with neighbouring Arab states.');
a(1948, 12, 10, 'd', 'pol', 'WW', 'Universal Declaration of Human Rights', 'The UN General Assembly adopts a common statement of rights for all people.');
a(1949, 10, 1, 'd', 'pol', 'AS', 'People’s Republic of China proclaimed', 'Mao Zedong announces the new state in Beijing.');
a(1950, 1, 26, 'd', 'pol', 'IN', 'India becomes a republic', 'The Constitution of India takes effect, now marked each year as Republic Day.');
a(1953, 3, 5, 'd', 'pol', 'EU', 'Stalin dies', 'The Soviet leader’s death opens a succession struggle.');
a(1953, 4, 25, 'd', 'sci', 'EU', 'The structure of DNA is published', 'Watson and Crick, drawing on data from Rosalind Franklin and Maurice Wilkins, describe the double helix in Nature.');
a(1953, 5, 29, 'd', 'exp', 'AS', 'First ascent of Everest', 'Edmund Hillary and Tenzing Norgay reach the summit.');
a(1955, 12, 1, 'd', 'pol', 'NA', 'Rosa Parks refuses to give up her bus seat', 'Her arrest in Montgomery sparks a year-long bus boycott.');
a(1957, 3, 6, 'd', 'pol', 'AF', 'Ghana becomes independent', 'The first sub-Saharan African colony to win independence, under Kwame Nkrumah, begins a wave of African independence.');
a(1957, 10, 4, 'd', 'exp', 'EU', 'Sputnik 1 is launched', 'The USSR puts the first artificial satellite into orbit, starting the space race.');
a(1957, 11, 3, 'd', 'exp', 'EU', 'Laika orbits Earth', 'The dog aboard Sputnik 2 becomes the first animal in orbit.');
a(1959, 1, 1, 'd', 'pol', 'LA', 'Cuban Revolution triumphs', 'Fidel Castro’s forces take power as Batista flees.');
a(1961, 4, 12, 'd', 'exp', 'WW', 'Yuri Gagarin orbits Earth', 'The first human in space completes one orbit in 108 minutes.');
a(1961, 8, 13, 'd', 'pol', 'EU', 'Berlin Wall construction begins', 'East Germany seals the border in the city overnight.');
a(1962, 10, 16, 'd', 'pol', 'LA', 'Cuban Missile Crisis begins', 'Thirteen days of confrontation take the US and USSR close to nuclear war.');
a(1963, 8, 28, 'd', 'pol', 'NA', 'Martin Luther King Jr. gives his “I Have a Dream” speech', 'At the March on Washington, in front of a crowd of some 250,000.');
a(1963, 11, 22, 'd', 'pol', 'NA', 'John F. Kennedy is assassinated', 'The US president is shot in Dallas.');
a(1967, 12, 3, 'd', 'sci', 'AF', 'First human heart transplant', 'Christiaan Barnard’s team in Cape Town performs the operation; the patient survives 18 days.');
a(1968, 12, 9, 'd', 'sci', 'NA', 'The “Mother of All Demos”', 'Douglas Engelbart shows a mouse, hypertext and video conferencing to a stunned audience.');
a(1969, 7, 20, 'd', 'exp', 'WW', 'Apollo 11 lands on the Moon', 'Neil Armstrong and Buzz Aldrin walk on the lunar surface while Michael Collins orbits above.');
a(1971, 11, 15, 'd', 'sci', 'NA', 'Intel releases the 4004', 'The first commercial microprocessor puts a computer’s brain on a single chip.');
a(1971, 12, 16, 'd', 'pol', 'IN', 'Bangladesh is born', 'Pakistani forces surrender in Dhaka, ending the war that created Bangladesh.');
a(1975, 4, 4, 'd', 'eco', 'NA', 'Microsoft is founded', 'Bill Gates and Paul Allen start a software company in Albuquerque.');
a(1976, 4, 1, 'd', 'eco', 'NA', 'Apple is founded', 'Steve Jobs, Steve Wozniak and Ronald Wayne start the company in California.');
a(1979, 2, 11, 'd', 'pol', 'ME', 'Iran’s monarchy falls', 'The Islamic Revolution topples the Shah’s government.');
a(1980, 5, 8, 'd', 'nat', 'WW', 'Smallpox is declared eradicated', 'The World Health Assembly announces that the disease has been wiped out: the first human disease to be eradicated.');
a(1981, 8, 12, 'd', 'sci', 'NA', 'IBM launches the Personal Computer', 'The IBM PC sets the pattern for desktop computing.');
a(1984, 12, 2, 'd', 'nat', 'IN', 'Bhopal gas disaster', 'Overnight on 2–3 December, toxic gas leaks from a Union Carbide pesticide plant in Bhopal; thousands die and many more are injured in one of the world’s worst industrial disasters.');
a(1986, 1, 28, 'd', 'exp', 'NA', 'Space Shuttle Challenger breaks apart', 'The shuttle disintegrates 73 seconds after launch; all seven crew are lost.');
a(1986, 4, 26, 'd', 'nat', 'EU', 'Chernobyl disaster', 'A reactor explodes in Soviet Ukraine, spreading radioactive fallout across Europe.');
a(1989, 3, 12, 'd', 'sci', 'EU', 'Tim Berners-Lee proposes the web', 'His memo at CERN outlines what becomes the World Wide Web.');
a(1989, 6, 4, 'd', 'pol', 'AS', 'Tiananmen Square', 'Chinese troops clear protesters in Beijing; the events remain tightly censored in China.');
a(1989, 11, 9, 'd', 'pol', 'EU', 'The Berlin Wall opens', 'East Germany announces open borders; crowds cross and begin dismantling the wall.');
a(1990, 2, 11, 'd', 'pol', 'AF', 'Nelson Mandela is freed', 'After 27 years in prison, he walks out of Victor Verster prison.');
a(1990, 4, 24, 'd', 'exp', 'WW', 'Hubble Space Telescope launched', 'Repaired in orbit in 1993, the telescope transforms astronomy.');
a(1990, 10, 3, 'd', 'pol', 'EU', 'Germany is reunified', 'East and West Germany become one country.');

// ---- The networked age
a(1991, 7, 24, 'd', 'eco', 'IN', 'India’s liberalising budget', 'Finance Minister Manmohan Singh’s budget dismantles much of the licence raj.');
a(1991, 8, 6, 'd', 'sci', 'WW', 'The first website goes public', 'Tim Berners-Lee’s page at CERN opens the web to the world.');
a(1991, 12, 26, 'd', 'pol', 'EU', 'The Soviet Union dissolves', 'The day after Gorbachev resigned as its president.');
a(1994, 4, 7, 'd', 'pol', 'AF', 'Genocide begins in Rwanda', 'Hundreds of thousands of people, mostly Tutsi, are killed in about 100 days.');
a(1994, 4, 27, 'd', 'pol', 'AF', 'South Africa’s first democratic election', 'Millions of Black South Africans vote for the first time; Mandela becomes president.');
a(1997, 2, 22, 'd', 'sci', 'EU', 'Dolly the sheep announced', 'Scientists in Scotland reveal the first mammal cloned from an adult cell.');
a(1998, 9, 4, 'd', 'eco', 'NA', 'Google is founded', 'Larry Page and Sergey Brin incorporate their search company.');
a(1999, 1, 1, 'd', 'eco', 'EU', 'The euro launches', 'Eleven EU countries adopt the common currency in electronic form; notes and coins follow in 2002.');
a(2000, 6, 26, 'd', 'sci', 'WW', 'Draft human genome announced', 'Rival public and private teams jointly announce a working draft.');
a(2001, 1, 15, 'd', 'cul', 'WW', 'Wikipedia launches', 'The free online encyclopedia begins.');
a(2001, 9, 11, 'd', 'war', 'NA', 'September 11 attacks', 'Hijacked airliners strike New York and Washington, killing nearly 3,000 people and reshaping global security policy.');
a(2004, 2, 4, 'd', 'sci', 'NA', 'Facebook launches', 'Mark Zuckerberg and classmates start a social network at Harvard.');
a(2004, 12, 26, 'd', 'nat', 'AS', 'The Indian Ocean tsunami', 'A magnitude-9.1 earthquake off Sumatra sends waves that kill over 220,000 people around the ocean’s rim.');
a(2007, 1, 9, 'd', 'sci', 'NA', 'The iPhone is announced', 'Apple’s touch-screen phone sets the template for smartphones.');
a(2008, 9, 15, 'd', 'eco', 'NA', 'Lehman Brothers collapses', 'The bank’s bankruptcy deepens the global financial crisis.');
a(2008, 10, 31, 'd', 'sci', 'WW', 'The Bitcoin white paper is circulated', 'An author using the name Satoshi Nakamoto describes a peer-to-peer electronic cash system.');
a(2011, 3, 11, 'd', 'nat', 'AS', 'Tōhoku earthquake and tsunami', 'Japan’s strongest recorded earthquake triggers a tsunami and the Fukushima nuclear accident.');
a(2012, 7, 4, 'd', 'sci', 'EU', 'The Higgs boson announced', 'CERN physicists report a particle matching the long-sought Higgs.');
a(2013, 12, 5, 'd', 'pol', 'AF', 'Nelson Mandela dies', 'The former president of South Africa dies aged 95.');
a(2014, 9, 24, 'd', 'exp', 'IN', 'Mangalyaan reaches Mars orbit', 'India becomes the first Asian nation to reach Mars orbit, and the first in the world to do so on its first attempt.');
a(2015, 12, 12, 'd', 'pol', 'WW', 'Paris Agreement adopted', 'Close to 200 countries commit to hold global warming well below 2°C.');
a(2016, 2, 11, 'd', 'sci', 'WW', 'Gravitational waves detected', 'LIGO scientists announce they have heard ripples from two colliding black holes.');
a(2016, 6, 23, 'd', 'pol', 'EU', 'The UK votes to leave the EU', 'Voters back “Leave” by 52% to 48%.');
a(2018, 3, 14, 'd', 'sci', 'EU', 'Stephen Hawking dies', 'The physicist, known for his work on black holes and cosmology, dies in Cambridge aged 76.');
a(2019, 4, 10, 'd', 'sci', 'WW', 'First image of a black hole', 'The Event Horizon Telescope team publishes a picture of the giant black hole in galaxy M87.');
a(2020, 3, 11, 'd', 'nat', 'WW', 'WHO declares COVID-19 a pandemic', 'Within weeks, much of the world is in lockdown.');
a(2020, 12, 8, 'd', 'sci', 'EU', 'First COVID-19 vaccine given outside a trial', 'A patient in Coventry, UK, receives the Pfizer-BioNTech shot.');
a(2022, 2, 24, 'd', 'war', 'EU', 'Russia launches a full-scale invasion of Ukraine', 'Europe’s largest land war since 1945 begins.');
a(2022, 11, 30, 'd', 'sci', 'WW', 'ChatGPT is released', 'A public chatbot brings generative AI to hundreds of millions of people.');
a(2023, 8, 23, 'd', 'exp', 'IN', 'Chandrayaan-3 lands near the Moon’s south pole', 'India becomes the fourth country to soft-land on the Moon, and the first near the south pole.');
a(2026, 11, 18, 'd', 'exp', 'WW', 'Voyager 1 is one light-day from Earth', 'Launched in 1977, the probe is now so far away that a radio signal needs 24 hours to reach it.');
a(2026, 11, 22, 'd', 'nat', 'WW', 'COP31 ends in Antalya', 'The climate summit closes without adopting its flagship political text; unresolved issues carry over to COP32 in Addis Ababa.');

const CATS = { pol: 'Power & politics', war: 'War & conflict', sci: 'Science & technology', cul: 'Culture, faith & arts', nat: 'Nature & health', eco: 'Trade & economy', exp: 'Exploration & space' };
const REGS = { AF: 'Africa', AS: 'East & Southeast Asia', IN: 'South Asia', ME: 'Middle East', EU: 'Europe', NA: 'North America', LA: 'Latin America', OC: 'Oceania', WW: 'Worldwide' };

R.sort((x, y) => x[0] - y[0] || x[1] - y[1] || x[2] - y[2]);
const events = R.map(r => {
  const [y, m, d, p, cat, reg, t, x] = r;
  if (!CATS[cat]) throw new Error('bad cat ' + cat + ' ' + t);
  if (!REGS[reg]) throw new Error('bad reg ' + reg + ' ' + t);
  if (!['d', 't', 'y', 'c'].includes(p)) throw new Error('bad p ' + t);
  if (p === 'd' && !(m && d)) throw new Error('missing day ' + t);
  if (t.length > 90) console.warn('long title', t.length, t);
  if (x.split(/\s+/).length > 45) console.warn('long text', x.split(/\s+/).length, t);
  const o = { y, p, cat, reg, t, x };
  if (m) o.m = m;
  if (d) o.d = d;
  return o;
});
const out = { generated: '2026-12-02', calendarNote: 'Dates before 1582 follow the calendar used at the time (Julian), as historians usually cite them. "c." means circa; "traditional" means the date comes from tradition rather than a contemporary record.', cats: CATS, regs: REGS, eras, events };
fs.writeFileSync(__dirname + '/history.json', JSON.stringify(out));
const exact = events.filter(e => (e.p === 'd' || e.p === 't') && e.m && e.d);
const days = new Set(exact.map(e => e.m + '-' + e.d));
console.log('events', events.length, 'exact-day', exact.length, 'distinct calendar days', days.size, 'bytes', JSON.stringify(out).length);
const byM = {}; exact.forEach(e => byM[e.m] = (byM[e.m] || 0) + 1); console.log('by month', JSON.stringify(byM));
