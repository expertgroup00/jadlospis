// Dane wartości odżywczych, baza przepisów oraz przelicznik podziału porcji
const NUTR_PER_G = {
 'Bajgiel pszenny': [2.65, 0.095, 0.015, 0.530],
 'Banan': [0.89, 0.011, 0.003, 0.200],
 'Białko jaja kurzego': [0.50, 0.109, 0.002, 0.007],
 'Borówki amerykańskie': [0.57, 0.008, 0.003, 0.120],
 'Brokuł': [0.34, 0.028, 0.004, 0.028],
 'Burak gotowany': [0.43, 0.016, 0.002, 0.080],
 'Bułka orkiszowa': [2.55, 0.090, 0.020, 0.490],
 'Chleb tostowy pełnoziarnisty': [2.50, 0.095, 0.035, 0.430],
 'Chleb żytni na zakwasie': [2.25, 0.065, 0.015, 0.440],
 'Cukinia': [0.17, 0.012, 0.003, 0.022],
 'Gnocchi ziemniaczane (świeże)': [1.65, 0.036, 0.006, 0.350],
 'Erytrytol': [0, 0, 0, 0],
 'Grahamka': [2.50, 0.085, 0.018, 0.490],
 'Gruszka': [0.57, 0.004, 0.001, 0.120],
 'Jabłko': [0.52, 0.003, 0.002, 0.114],
 'Jaja kurze': [1.43, 0.126, 0.095, 0.007],
 'Jogurt naturalny 2%': [0.60, 0.043, 0.020, 0.062],
 'Kakao naturalne': [2.28, 0.200, 0.140, 0.110],
 'Ketchup łagodny': [1.00, 0.017, 0.005, 0.220],
 'Kapusta pekińska': [0.16, 0.012, 0.002, 0.022],
 'Kukurydza z puszki (odsączona)': [0.85, 0.024, 0.013, 0.160],
 'Makaron kolanka suchy': [3.55, 0.125, 0.015, 0.710],
 'Makaron penne suchy': [3.55, 0.125, 0.015, 0.710],
 'Makaron spaghetti suchy': [3.55, 0.125, 0.015, 0.710],
 'Makaron tagliatelle suchy': [3.55, 0.125, 0.015, 0.710],
 'Makaron ramen suchy (niesmażony)': [3.5, 0.11, 0.015, 0.72],
 'Maliny': [0.52, 0.012, 0.006, 0.055],
 'Marchewka': [0.41, 0.009, 0.002, 0.070],
 'Masło 82%': [7.35, 0.007, 0.820, 0.007],
 'Mąka pszenna typ 500': [3.44, 0.100, 0.012, 0.721],
 'Migdały': [5.79, 0.212, 0.499, 0.095],
 'Mleko 1,5%': [0.47, 0.034, 0.015, 0.049],
 'Mleko w proszku odtłuszczone': [3.6, 0.35, 0.01, 0.52],
 'Mozzarella': [2.55, 0.185, 0.195, 0.020],
 'Mozzarella light': [1.64, 0.200, 0.084, 0.020],
 'Musztarda stołowa': [1.00, 0.050, 0.050, 0.080],
 'Ogórek kiszony': [0.12, 0.010, 0.001, 0.019],
 'Ogórek zielony': [0.14, 0.007, 0.001, 0.024],
 'Olej z awokado rafinowany': [8.84, 0.000, 1.000, 0.000],
 'Olej sezamowy prażony': [8.84, 0, 1, 0],
 'Oliwki zielone bez pestek (odsączone)': [1.45, 0.010, 0.150, 0.015],
 'Oliwa z oliwek': [8.84, 0.000, 1.000, 0.000],
 'Oliwa z oliwek łagodna': [9.00, 0.000, 1.000, 0.000],
 'Orzechy włoskie': [6.54, 0.152, 0.652, 0.070],
 'Papryka czerwona': [0.30, 0.010, 0.003, 0.050],
 'Parmezan': [4.00, 0.360, 0.260, 0.030],
 'Passata pomidorowa': [0.32, 0.014, 0.002, 0.055],
 'Pepperoni': [4.90, 0.215, 0.430, 0.010],
 'Pasta gochujang': [2.1, 0.045, 0.015, 0.45],
 'Pasta z orzechów laskowych 100%': [6.70, 0.150, 0.630, 0.080],
 'Pestki dyni': [5.59, 0.302, 0.490, 0.107],
 'Pieczarki': [0.22, 0.031, 0.003, 0.005],
 'Pierś z indyka surowa': [1.04, 0.219, 0.011, 0.000],
 'Pierś z kurczaka surowa': [1.00, 0.215, 0.013, 0.000],
 'Płatki owsiane górskie': [3.70, 0.131, 0.069, 0.620],
 'Pomidor': [0.18, 0.009, 0.002, 0.029],
 'Pomidorki koktajlowe': [0.20, 0.009, 0.002, 0.035],
 'Rukola': [0.25, 0.028, 0.005, 0.020],
 'Ryż basmati suchy': [3.50, 0.075, 0.008, 0.770],
 'Ryż jaśminowy suchy': [3.50, 0.075, 0.008, 0.770],
 'Ryż parboiled suchy': [3.50, 0.075, 0.008, 0.770],
 'Rzodkiewka': [0.16, 0.007, 0.001, 0.034],
 'Ser feta': [2.64, 0.140, 0.210, 0.040],
 'Ser żółty': [3.50, 0.250, 0.267, 0.005],
 'Ser topiony cheddar': [2.8, 0.175, 0.215, 0.045],
 'Serek wiejski naturalny': [0.98, 0.110, 0.043, 0.034],
 'Serek Almette lekki naturalny': [1.09, 0.130, 0.045, 0.041],
 'Serek Bieluch naturalny': [1.27, 0.090, 0.090, 0.040],
 'Serek Bieluch naturalny lekki': [0.81, 0.090, 0.030, 0.050],
 'Serek śmietankowy Delikate': [2.43, 0.060, 0.230, 0.030],
 'Serek śmietankowy light': [1.55, 0.065, 0.12, 0.045],
 'Sos sojowy': [0.53, 0.08, 0, 0.05],
 'Skyr naturalny': [0.64, 0.120, 0.002, 0.038],
 'Szpinak świeży': [0.24, 0.029, 0.004, 0.014],
 'Szynka z piersi indyka': [1.05, 0.210, 0.015, 0.010],
 'Szynka z piersi kurczaka': [1.00, 0.210, 0.015, 0.010],
 'Tortilla pszenna pełnoziarnista': [3.00, 0.085, 0.060, 0.500],
 'Twaróg chudy': [1.00, 0.198, 0.005, 0.035],
 'Ziemniaki obrane surowe': [0.77, 0.020, 0.001, 0.170]
 };

 const SWAP_NUTR_PER_G = NUTR_PER_G;

 const RECIPES = [
 { id: 1, meal: 's', taste: 'sweet', min: 10, name: 'Owsianka na mleku ze skyrem, jabłkiem i cynamonem', note: 'Skyr dodawaj po lekkim przestudzeniu, żeby zachował gładkość.', ing: [
 { name: 'Płatki owsiane górskie', g: 48, unit: '48 g' },
 { name: 'Mleko 1,5%', g: 180, unit: '180 g' },
 { name: 'Skyr naturalny', g: 150, unit: '150 g' },
 { name: 'Jabłko', g: 120, unit: '1 szt. (120 g)' },
 { name: 'Orzechy włoskie', g: 4, unit: '4 g' }
 ], steps: [
 'Zagotuj płatki w mleku i 80 ml wody przez 5 minut.',
 'Dodaj starte jabłko i cynamon, przemieszaj minutę.',
 'Odstaw na 2 minuty, wmieszaj skyr i posyp posiekanymi orzechami włoskimi.'
 ]},
 { id: 2, meal: 's', taste: 'savory', min: 10, name: 'Omlet z białek i całych jaj ze szpinakiem i chlebem żytnim', note: 'Nie wrzucaj szpinaku na surowo z nadmiarem wody — szybko odparuj.', ing: [
 { name: 'Jaja kurze', g: 110, unit: '2 szt. M (110 g)' },
 { name: 'Białko jaja kurzego', g: 100, unit: '100 g' },
 { name: 'Szpinak świeży', g: 70, unit: '70 g' },
 { name: 'Chleb żytni na zakwasie', g: 90, unit: '2 kromki (90 g)' },
 { name: 'Oliwa z oliwek', g: 4, unit: '4 g' }
 ], steps: [
 'Roztrzep całe jaja z białkami, solą i pieprzem.',
 'Zwiędnij szpinak na oliwie przez minutę, wlej masę jajeczną i smaż pod przykryciem 4 minuty.',
 'Podawaj z chlebem żytnim.'
 ]},
 { id: 3, meal: 's', taste: 'savory', min: 8, name: 'Twarożek ze szczypiorkiem, oliwą i bułką orkiszową', note: 'Kilka łyżek wody sprawia, że chudy twaróg robi się gładki jak serek.', ing: [
 { name: 'Twaróg chudy', g: 180, unit: '180 g' },
 { name: 'Bułka orkiszowa', g: 80, unit: '1 szt. (80 g)' },
 { name: 'Oliwa z oliwek', g: 10, unit: '10 g' }
 ], steps: [
 'Rozgnieć twaróg widelcem z oliwą, 2 łyżkami wody, pieprzem i szczypiorkiem.',
 'Przekrój bułkę orkiszową i podawaj z twarożkiem.'
 ]},
 { id: 4, meal: 's', taste: 'savory', min: 9, name: 'Chleb żytni z twarożkiem rzodkiewkowym i szynką z indyka', note: 'Pokrój rzodkiewkę w cienkie plasterki, żeby równomiernie rozprowadziła się na pieczywie.', ing: [
 { name: 'Chleb żytni na zakwasie', g: 90, unit: '2 kromki (90 g)' },
 { name: 'Twaróg chudy', g: 120, unit: '120 g' },
 { name: 'Szynka z piersi indyka', g: 70, unit: '70 g' },
 { name: 'Rzodkiewka', g: 80, unit: '5,5 szt. (80 g)' },
 { name: 'Oliwa z oliwek', g: 7, unit: '7 g' }
 ], steps: [
 'Wymieszaj twaróg z oliwą, solą, pieprzem i posiekaną rzodkiewką.',
 'Nałóż pastę na chleb żytni i ułóż plastry szynki z indyka.'
 ]},
 { id: 5, meal: 's', taste: 'sweet', min: 6, name: 'Skyr z płatkami owsianymi, malinami i orzechami włoskimi', note: 'Posiekaj orzechy włoskie — lepiej czuć je w każdej łyżce.', ing: [
 { name: 'Skyr naturalny', g: 200, unit: '200 g' },
 { name: 'Płatki owsiane górskie', g: 40, unit: '40 g' },
 { name: 'Maliny', g: 100, unit: '100 g' },
 { name: 'Orzechy włoskie', g: 16, unit: '16 g' }
 ], steps: [
 'Przełóż skyr do miseczki.',
 'Wsyp płatki owsiane, dodaj maliny i posiekane orzechy włoskie.'
 ]},
 { id: 6, meal: 'o', taste: 'savory', min: 18, name: 'Kurczak z patelni z ryżem jaśminowym i brokułem', note: 'Nie przegotuj brokuła — ma zostać intensywnie zielony i lekko sprężysty.', ing: [
 { name: 'Ryż jaśminowy suchy', g: 78, unit: '78 g' },
 { name: 'Pierś z kurczaka surowa', g: 205, unit: '205 g' },
 { name: 'Brokuł', g: 160, unit: '160 g' },
 { name: 'Oliwa z oliwek', g: 12, unit: '12 g' }
 ], steps: [
 'Ugotuj ryż jaśminowy pod przykryciem przez 12 minut, a różyczki brokuła ugotuj na parze lub w wodzie przez 4–5 minut.',
 'Pokrój kurczaka w kostkę, dopraw solą, pieprzem i słodką papryką, po czym smaż na oliwie przez 5 minut.',
 'Podawaj razem z ryżem i brokułem.'
 ]},
 { id: 7, meal: 'o', taste: 'savory', min: 20, name: 'Indyk z ziemniakami z wody i surówką z marchewki', note: 'Skrop startą marchewkę sokiem z cytryny — nie ciemnieje w lodówce.', ing: [
 { name: 'Ziemniaki obrane surowe', g: 310, unit: '3,5 szt. (310 g)' },
 { name: 'Pierś z indyka surowa', g: 200, unit: '200 g' },
 { name: 'Marchewka', g: 110, unit: '1,5 szt. (110 g)' },
 { name: 'Oliwa z oliwek', g: 16, unit: '16 g' }
 ], steps: [
 'Gotuj ziemniaki w osolonej wodzie przez 16 minut.',
 'Usmaż kawałki indyka na 10 g oliwy z ziołami przez 5 minut.',
 'Zetrzyj marchewkę na drobnych oczkach, wymieszaj z resztą oliwy i podawaj z ziemniakami oraz mięsem.'
 ]},
 { id: 8, meal: 'o', taste: 'savory', min: 17, name: 'Makaron penne z kurczakiem i passatą bazyliową', note: 'Zostaw 4 łyżki wody z gotowania makaronu, żeby ładnie związać sos z passaty.', ing: [
 { name: 'Makaron penne suchy', g: 80, unit: '80 g' },
 { name: 'Pierś z kurczaka surowa', g: 195, unit: '195 g' },
 { name: 'Passata pomidorowa', g: 160, unit: '160 g' },
 { name: 'Oliwa z oliwek', g: 13, unit: '13 g' }
 ], steps: [
 'Ugotuj makaron penne al dente w osolonej wodzie.',
 'Obsmaż kostkę kurczaka na oliwie przez 4–5 minut, wlej passatę z czosnkiem i bazylią i duś 4 minuty.',
 'Wymieszaj sos z makaronem i odrobiną wody z gotowania.'
 ]},
 { id: 9, meal: 'o', taste: 'savory', min: 18, name: 'Ryż basmati z indykiem, cukinią i oliwą', note: 'Krótkie smażenie cukinii na mocnym ogniu zapobiega puszczeniu nadmiaru wody.', ing: [
 { name: 'Ryż basmati suchy', g: 78, unit: '78 g' },
 { name: 'Pierś z indyka surowa', g: 200, unit: '200 g' },
 { name: 'Cukinia', g: 160, unit: '160 g' },
 { name: 'Oliwa z oliwek', g: 16, unit: '16 g' }
 ], steps: [
 'Ugotuj ryż basmati pod przykryciem przez 12 minut.',
 'Podsmaż indyka w kostce na 8 g oliwy przez 4 minuty, przełóż na bok.',
 'Na reszcie oliwy podsmaż półplastry cukinii przez 3 minuty, połącz z mięsem i podaj z ryżem.'
 ]},
 { id: 10, meal: 'o', taste: 'savory', min: 18, name: 'Makaron tagliatelle z kurczakiem i pieczarkami', note: 'Solenie pieczarek dopiero pod koniec smażenia pomaga im ładnie się zrumienić.', ing: [
 { name: 'Makaron tagliatelle suchy', g: 80, unit: '80 g' },
 { name: 'Pierś z kurczaka surowa', g: 195, unit: '195 g' },
 { name: 'Pieczarki', g: 180, unit: '180 g' },
 { name: 'Oliwa z oliwek', g: 15, unit: '15 g' }
 ], steps: [
 'Ugotuj tagliatelle al dente w osolonej wodzie.',
 'Obsmaż kurczaka na 7 g oliwy przez 4 minuty i zdejmij z patelni.',
 'Na reszcie oliwy zrumień plastry pieczarek przez 5 minut, dopraw solą i pieprzem, połącz z kurczakiem i makaronem.'
 ]},
 { id: 11, meal: 'k', taste: 'savory', min: 12, name: 'Tortilla z kurczakiem, pomidorem i sosem jogurtowym', note: 'Rozrzedź jogurt łyżeczką wody i czosnkiem granulowanym, żeby łatwo rozprowadził się po placku.', ing: [
 { name: 'Tortilla pszenna pełnoziarnista', g: 62, unit: '1 placek (62 g)' },
 { name: 'Pierś z kurczaka surowa', g: 155, unit: '155 g' },
 { name: 'Pomidor', g: 140, unit: '1 szt. (140 g)' },
 { name: 'Jogurt naturalny 2%', g: 60, unit: '60 g' },
 { name: 'Oliwa z oliwek', g: 11, unit: '11 g' }
 ], steps: [
 'Usmaż kawałki kurczaka na oliwie z przyprawami przez 4–5 minut.',
 'Podgrzej krótko tortillę na suchej patelni, posmaruj jogurtem z czosnkiem i ziołami.',
 'Ułóż kurczaka i pokrojonego pomidora, zwiń ciasno w wrap.'
 ]},
 { id: 12, meal: 'k', taste: 'savory', min: 8, name: 'Chleb żytni z twarogiem, ogórkiem i oliwą', note: 'Odsącz wodę z pokrojonego ogórka, żeby nie namoczył chleba.', ing: [
 { name: 'Chleb żytni na zakwasie', g: 90, unit: '2 kromki (90 g)' },
 { name: 'Twaróg chudy', g: 140, unit: '140 g' },
 { name: 'Ogórek zielony', g: 140, unit: '140 g' },
 { name: 'Oliwa z oliwek', g: 12, unit: '12 g' }
 ], steps: [
 'Rozgnieć twaróg z oliwą, solą, pieprzem i ziołami.',
 'Posmaruj chleb żytni i podawaj z plasterkami ogórka zielonego.'
 ]},
 { id: 13, meal: 'k', taste: 'savory', min: 11, name: 'Jajecznica z białek i jaj z pomidorkami i grahamką', note: 'Zdejmij jajecznicę z ognia chwilę przed pełnym ścięciem — dojdzie na talerzu.', ing: [
 { name: 'Jaja kurze', g: 55, unit: '1 szt. M (55 g)' },
 { name: 'Białko jaja kurzego', g: 110, unit: '110 g' },
 { name: 'Pomidorki koktajlowe', g: 120, unit: '120 g' },
 { name: 'Grahamka', g: 80, unit: '1 szt. (80 g)' },
 { name: 'Oliwa z oliwek', g: 7, unit: '7 g' }
 ], steps: [
 'Przekrój pomidorki na połówki i podsmaż krótko na oliwie przez 1,5 minuty.',
 'Wlej roztrzepane jajo i białka, mieszaj na małej mocy 2–3 minuty do kremowej konsystencji.',
 'Podawaj z grahamką.'
 ]},
 { id: 14, meal: 'k', taste: 'savory', min: 16, name: 'Indyk z cukinią i ryżem parboiled', note: 'Ryż parboiled potrzebuje ok. 14–15 minut pod przykryciem.', ing: [
 { name: 'Ryż parboiled suchy', g: 58, unit: '58 g' },
 { name: 'Pierś z indyka surowa', g: 160, unit: '160 g' },
 { name: 'Cukinia', g: 150, unit: '150 g' },
 { name: 'Oliwa z oliwek', g: 12, unit: '12 g' }
 ], steps: [
 'Ugotuj ryż parboiled w osolonej wodzie pod przykryciem.',
 'Podsmaż indyka w kostce na oliwie przez 4 minuty, dodaj cukinię i duś jeszcze 3 minuty.',
 'Podaj z ugotowanym ryżem.'
 ]},
 { id: 15, meal: 'k', taste: 'sweet', min: 6, name: 'Skyr z borówkami, płatkami owsianymi i migdałami', note: 'Lekkie podprażenie płatków i migdałów na suchej patelni podbija aromat.', ing: [
 { name: 'Skyr naturalny', g: 190, unit: '190 g' },
 { name: 'Borówki amerykańskie', g: 90, unit: '90 g' },
 { name: 'Płatki owsiane górskie', g: 32, unit: '32 g' },
 { name: 'Migdały', g: 19, unit: '19 g' }
 ], steps: [
 'Wyłóż skyr do miseczki.',
 'Dodaj płatki owsiane, borówki amerykańskie i posiekane migdały.'
 ]},

 { id: 16, meal: 's', taste: 'sweet', min: 7, name: 'Nocna owsianka ze skyrem, gruszką i migdałami', note: 'Przygotuj wieczorem w słoiku — rano jest gotowa prosto z lodówki.', ing: [
 { name: 'Płatki owsiane górskie', g: 45, unit: '45 g' },
 { name: 'Skyr naturalny', g: 160, unit: '160 g' },
 { name: 'Gruszka', g: 125, unit: '1 szt. (125 g)' },
 { name: 'Migdały', g: 15, unit: '15 g' }
 ], steps: [
 'Wymieszaj płatki owsiane ze skyrem i kilkoma łyżkami wody lub mleka.',
 'Dodaj pokrojoną gruszkę i posiekane migdały; wstaw do lodówki na minimum kilka godzin.'
 ]},
 { id: 17, meal: 's', taste: 'savory', min: 10, name: 'Jajka na miękko z bułką orkiszową i pomidorem', note: 'Dla płynnego żółtka gotuj jajka rozmiaru M przez 5–5,5 minuty od wrzenia.', ing: [
 { name: 'Jaja kurze', g: 110, unit: '2 szt. M (110 g)' },
 { name: 'Bułka orkiszowa', g: 80, unit: '1 szt. (80 g)' },
 { name: 'Pomidor', g: 150, unit: '1,5 szt. (150 g)' },
 { name: 'Oliwa z oliwek', g: 7, unit: '7 g' }
 ], steps: [
 'Włóż jajka do wrzątku i gotuj na miękko przez około 5,5 minuty, potem przelej zimną wodą.',
 'Podawaj z bułką orkiszową, pokrojonym pomidorem i oliwą.'
 ]},
 { id: 18, meal: 's', taste: 'sweet', min: 6, name: 'Skyr z bananem, płatkami owsianymi i orzechami włoskimi', note: 'Cynamon świetnie łączy banana ze skyrem bez dodawania cukru.', ing: [
 { name: 'Skyr naturalny', g: 185, unit: '185 g' },
 { name: 'Banan', g: 100, unit: '1 szt. (100 g)' },
 { name: 'Płatki owsiane górskie', g: 38, unit: '38 g' },
 { name: 'Orzechy włoskie', g: 13, unit: '13 g' }
 ], steps: [
 'Przełóż skyr do miski i wymieszaj z cynamonem.',
 'Dodaj pokrojonego banana, płatki owsiane i orzechy włoskie.'
 ]},
 { id: 19, meal: 's', taste: 'savory', min: 10, name: 'Tosty pełnoziarniste z twarożkiem, ogórkiem i szynką z indyka', note: 'Twarożek rozsmaruj na lekko ostudzonych tostach, żeby nie rozmiękły.', ing: [
 { name: 'Chleb tostowy pełnoziarnisty', g: 60, unit: '2 kromki (60 g)' },
 { name: 'Twaróg chudy', g: 135, unit: '135 g' },
 { name: 'Szynka z piersi indyka', g: 75, unit: '75 g' },
 { name: 'Ogórek zielony', g: 100, unit: '100 g' },
 { name: 'Oliwa z oliwek', g: 8, unit: '8 g' }
 ], steps: [
 'Opiecz tosty pełnoziarniste na chrupko.',
 'Wymieszaj twaróg z oliwą, solą i pieprzem, nałóż na tosty i dodaj szynkę z ogórkiem.'
 ]},
 { id: 20, meal: 's', taste: 'sweet', min: 14, name: 'Omlet na słodko z jabłkiem i skyrem', note: 'Smaż na umiarkowanym ogniu, żeby spód się nie przypalił przed ścięciem góry.', ing: [
 { name: 'Jaja kurze', g: 110, unit: '2 szt. M (110 g)' },
 { name: 'Płatki owsiane górskie', g: 30, unit: '30 g' },
 { name: 'Jabłko', g: 120, unit: '1 szt. (120 g)' },
 { name: 'Skyr naturalny', g: 110, unit: '110 g' },
 { name: 'Masło 82%', g: 4, unit: '4 g' }
 ], steps: [
 'Wymieszaj lub krótko zmiksuj jaja z płatkami owsianymi i cynamonem.',
 'Podsmaż starte jabłko na maśle przez minutę, wlej masę i smaż pod przykryciem ok. 4 minuty.',
 'Złóż omlet i podaj ze skyrem.'
 ]},
 { id: 21, meal: 'o', taste: 'savory', min: 18, name: 'Kurczak cytrynowy z ryżem parboiled i szpinakiem', note: 'Sok z cytryny i skórkę dodaj na koniec, żeby zachować świeży aromat.', ing: [
 { name: 'Ryż parboiled suchy', g: 78, unit: '78 g' },
 { name: 'Pierś z kurczaka surowa', g: 200, unit: '200 g' },
 { name: 'Szpinak świeży', g: 120, unit: '120 g' },
 { name: 'Olej z awokado rafinowany', g: 17, unit: '17 g' }
 ], steps: [
 'Ugotuj ryż parboiled w osolonej wodzie.',
 'Podsmaż kurczaka na oleju z awokado rafinowanym z czosnkiem i przyprawami przez 5 minut.',
 'Wrzuć szpinak na 1 minutę, skrop sokiem z cytryny i podawaj z ryżem.'
 ]},
 { id: 22, meal: 'o', taste: 'savory', min: 18, name: 'Ziemniaki z indykiem musztardowym i burakiem', note: 'Musztardę wmieszaj na małym ogniu lub tuż po zdjęciu patelni z palnika.', ing: [
 { name: 'Ziemniaki obrane surowe', g: 310, unit: '3,5 szt. (310 g)' },
 { name: 'Pierś z indyka surowa', g: 195, unit: '195 g' },
 { name: 'Burak gotowany', g: 120, unit: '120 g' },
 { name: 'Musztarda stołowa', g: 15, unit: '15 g' },
 { name: 'Oliwa z oliwek', g: 14, unit: '14 g' }
 ], steps: [
 'Ugotuj ziemniaki w osolonej wodzie przez 16 minut.',
 'Obsmaż kawałki indyka na oliwie przez 4 minuty, dodaj musztardę i odrobinę wody na 1 minutę.',
 'Podawaj z ziemniakami i pokrojonym burakiem.'
 ]},
 { id: 23, meal: 'o', taste: 'savory', min: 16, name: 'Gnocchi z kurczakiem, passatą i rukolą', note: 'Rukolę wmieszaj na samym końcu, żeby tylko lekko zmiękła od ciepła sosu.', ing: [
 { name: 'Gnocchi ziemniaczane (świeże)', g: 170, unit: '170 g' },
 { name: 'Pierś z kurczaka surowa', g: 195, unit: '195 g' },
 { name: 'Passata pomidorowa', g: 150, unit: '150 g' },
 { name: 'Rukola', g: 45, unit: '45 g' },
 { name: 'Oliwa z oliwek', g: 11, unit: '11 g' }
 ], steps: [
 'Podsmaż kurczaka na oliwie przez 4 minuty, dodaj gnocchi i smaż kolejne 3 minuty.',
 'Wlej passatę z ziołami, duś 3 minuty i na koniec wmieszaj rukolę.'
 ]},
 { id: 24, meal: 'o', taste: 'savory', min: 18, name: 'Makaron spaghetti z indykiem i cukinią', note: 'Pokrój cukinię w drobną kostkę lub półplasterki, żeby łatwo owinęła się wokół spaghetti.', ing: [
 { name: 'Makaron spaghetti suchy', g: 80, unit: '80 g' },
 { name: 'Pierś z indyka surowa', g: 195, unit: '195 g' },
 { name: 'Cukinia', g: 160, unit: '160 g' },
 { name: 'Oliwa z oliwek', g: 15, unit: '15 g' }
 ], steps: [
 'Ugotuj makaron spaghetti al dente.',
 'Obsmaż indyka na 8 g oliwy przez 4 minuty, przełóż na talerz.',
 'Na reszcie oliwy podsmaż cukinię z czosnkiem przez 3 minuty, połącz z indykiem i spaghetti.'
 ]},
 { id: 25, meal: 'o', taste: 'savory', min: 18, name: 'Ryż jaśminowy z kurczakiem, papryką i olejem z awokado', note: 'Pokrój paprykę w równe paski, żeby równomiernie zmiękła.', ing: [
 { name: 'Ryż jaśminowy suchy', g: 78, unit: '78 g' },
 { name: 'Pierś z kurczaka surowa', g: 200, unit: '200 g' },
 { name: 'Papryka czerwona', g: 140, unit: '1 szt. (140 g)' },
 { name: 'Olej z awokado rafinowany', g: 15, unit: '15 g' }
 ], steps: [
 'Ugotuj ryż jaśminowy pod przykryciem przez 12 minut.',
 'Smaż kurczaka na oleju z awokado rafinowanym przez 4 minuty, dodaj paprykę i smaż kolejne 4 minuty.',
 'Podawaj z ryżem.'
 ]},
 { id: 26, meal: 'k', taste: 'savory', min: 8, name: 'Grahamka z szynką z kurczaka, serem żółtym i ogórkiem', note: 'Plaster ogórka na wierzchu odświeża zestaw z serem żółtym.', ing: [
 { name: 'Grahamka', g: 80, unit: '1 szt. (80 g)' },
 { name: 'Szynka z piersi kurczaka', g: 110, unit: '110 g' },
 { name: 'Ser żółty', g: 20, unit: '20 g' },
 { name: 'Ogórek zielony', g: 120, unit: '120 g' },
 { name: 'Oliwa z oliwek', g: 4, unit: '4 g' }
 ], steps: [
 'Przekrój grahamkę i skrop oliwą.',
 'Ułóż szynkę z kurczaka, ser żółty i plasterki ogórka.'
 ]},
 { id: 27, meal: 'k', taste: 'savory', min: 18, name: 'Twarożek ziołowy z pieczoną cukinią i chlebem żytnim', note: 'Upieczona cukinia świetna jest zarówno na ciepło, jak i w temperaturze pokojowej.', ing: [
 { name: 'Twaróg chudy', g: 150, unit: '150 g' },
 { name: 'Chleb żytni na zakwasie', g: 90, unit: '2 kromki (90 g)' },
 { name: 'Cukinia', g: 160, unit: '160 g' },
 { name: 'Oliwa z oliwek', g: 11, unit: '11 g' }
 ], steps: [
 'Pokrój cukinię w plastry, wymieszaj z 5 g oliwy i piecz 14 minut w 190–200 °C.',
 'Wymieszaj twaróg z resztą oliwy, ziołami, solą i pieprzem.',
 'Podawaj z chlebem żytnim i upieczoną cukinią.'
 ]},
 { id: 28, meal: 'k', taste: 'savory', min: 18, name: 'Kurczak z brokułem i ziemniakami z wody', note: 'Prosty zestaw bez zbędnych sosów — dopraw dobrze czosnkiem i pieprzem.', ing: [
 { name: 'Ziemniaki obrane surowe', g: 240, unit: '2,5 szt. (240 g)' },
 { name: 'Pierś z kurczaka surowa', g: 165, unit: '165 g' },
 { name: 'Brokuł', g: 150, unit: '150 g' },
 { name: 'Oliwa z oliwek', g: 11, unit: '11 g' }
 ], steps: [
 'Ugotuj ziemniaki w osolonej wodzie, a brokuł ugotuj krótko do miękkości.',
 'Usmaż kawałki kurczaka na oliwie przez 5 minut.',
 'Podawaj całość razem.'
 ]},
 { id: 29, meal: 'k', taste: 'savory', min: 13, name: 'Tortilla z jajecznicą, szpinakiem i pomidorem', note: 'Nie przelewaj jajecznicy zbyt długo — po zawinięciu jeszcze odpocznie.', ing: [
 { name: 'Tortilla pszenna pełnoziarnista', g: 62, unit: '1 placek (62 g)' },
 { name: 'Jaja kurze', g: 110, unit: '2 szt. M (110 g)' },
 { name: 'Szpinak świeży', g: 80, unit: '80 g' },
 { name: 'Pomidor', g: 120, unit: '1 szt. (120 g)' },
 { name: 'Oliwa z oliwek', g: 13, unit: '13 g' }
 ], steps: [
 'Zwiędnij szpinak na części oliwy, dodaj roztrzepane jaja i zrób miękką jajecznicę.',
 'Podgrzej tortillę, włóż jajecznicę i kostkę pomidora, po czym zwiń.'
 ]},
 { id: 30, meal: 'k', taste: 'sweet', min: 6, name: 'Skyr z gruszką, płatkami owsianymi i pestkami dyni', note: 'Pestki dyni dodają fajnej chrupkości do miękkiej gruszki.', ing: [
 { name: 'Skyr naturalny', g: 180, unit: '180 g' },
 { name: 'Gruszka', g: 130, unit: '1 szt. (130 g)' },
 { name: 'Płatki owsiane górskie', g: 30, unit: '30 g' },
 { name: 'Pestki dyni', g: 18, unit: '18 g' }
 ], steps: [
 'Przełóż skyr do miseczki.',
 'Dodaj pokrojoną gruszkę, płatki owsiane i pestki dyni.'
 ]},

 { id: 31, meal: 's', taste: 'sweet', min: 16, name: 'Ryżanka mleczna ze skyrem i malinami', note: 'Mieszaj co jakiś czas na małym ogniu, żeby mleko nie przywarło do dna.', ing: [
 { name: 'Ryż jaśminowy suchy', g: 45, unit: '45 g' },
 { name: 'Mleko 1,5%', g: 170, unit: '170 g' },
 { name: 'Skyr naturalny', g: 130, unit: '130 g' },
 { name: 'Maliny', g: 100, unit: '100 g' },
 { name: 'Migdały', g: 9, unit: '9 g' }
 ], steps: [
 'Gotuj ryż w mleku z odrobiną wody i wanilią na małym ogniu ok. 13–14 minut do kremowej konsystencji.',
 'Po lekkim przestudzeniu wmieszaj skyr, na wierzch daj maliny i posiekane migdały.'
 ]},
 { id: 32, meal: 's', taste: 'sweet', min: 10, name: 'Owsianka jabłkowo-orzechowa na mleku', note: 'Szczypta cynamonu i kardamonu podbija smak jabłka z orzechami.', ing: [
 { name: 'Płatki owsiane górskie', g: 48, unit: '48 g' },
 { name: 'Mleko 1,5%', g: 190, unit: '190 g' },
 { name: 'Skyr naturalny', g: 120, unit: '120 g' },
 { name: 'Jabłko', g: 120, unit: '1 szt. (120 g)' },
 { name: 'Orzechy włoskie', g: 7, unit: '7 g' }
 ], steps: [
 'Ugotuj płatki owsiane na mleku przez 5 minut.',
 'Dodaj starte jabłko, wymieszaj ze skyrem i posyp posiekanymi orzechami włoskimi.'
 ]},
 { id: 33, meal: 's', taste: 'savory', min: 10, name: 'Bajgiel z jajkiem sadzonym i rukolą', note: 'Smaż jajko pod przykryciem przez 3 minuty, jeśli lubisz ścięte białko i płynne żółtko.', ing: [
 { name: 'Bajgiel pszenny', g: 80, unit: '1 szt. (80 g)' },
 { name: 'Jaja kurze', g: 110, unit: '2 szt. M (110 g)' },
 { name: 'Rukola', g: 45, unit: '45 g' },
 { name: 'Oliwa z oliwek', g: 8, unit: '8 g' }
 ], steps: [
 'Przekrój bajgiel i podpiecz krótko na suchej patelni.',
 'Usmaż jaja sadzone na oliwie, ułóż na bajglu z rukolą i dopraw pieprzem.'
 ]},
 { id: 34, meal: 's', taste: 'sweet', min: 7, name: 'Twaróg z bananem, płatkami owsianymi i migdałami', note: 'Rozgnieciony banan łatwo łączy się z twarogiem w gęsty krem.', ing: [
 { name: 'Twaróg chudy', g: 160, unit: '160 g' },
 { name: 'Banan', g: 100, unit: '1 szt. (100 g)' },
 { name: 'Płatki owsiane górskie', g: 32, unit: '32 g' },
 { name: 'Migdały', g: 10, unit: '10 g' }
 ], steps: [
 'Rozgnieć banana i wymieszaj dokładnie z twarogiem.',
 'Dodaj płatki owsiane i posiekane migdały.'
 ]},
 { id: 35, meal: 's', taste: 'savory', min: 10, name: 'Grahamka z szynką z indyka, jajkiem na twardo i rzodkiewką', note: 'Szybkie schłodzenie jajka w zimnej wodzie ułatwia obieranie.', ing: [
 { name: 'Grahamka', g: 80, unit: '1 szt. (80 g)' },
 { name: 'Szynka z piersi indyka', g: 90, unit: '90 g' },
 { name: 'Jaja kurze', g: 55, unit: '1 szt. M (55 g)' },
 { name: 'Rzodkiewka', g: 80, unit: '5,5 szt. (80 g)' },
 { name: 'Oliwa z oliwek', g: 8, unit: '8 g' }
 ], steps: [
 'Ugotuj jajko na twardo (ok. 8 minut), ostudź i obierz.',
 'Złóż kanapkę z grahamki, szynki z indyka, jajka, rzodkiewki i oliwy.'
 ]},
 { id: 36, meal: 'o', taste: 'savory', min: 28, name: 'Kurczak w ziołach z ziemniakami pieczonymi i papryką', note: 'Piecz na papierze w 200–210 °C, obracając kawałki w połowie czasu.', ing: [
 { name: 'Ziemniaki obrane surowe', g: 310, unit: '3,5 szt. (310 g)' },
 { name: 'Pierś z kurczaka surowa', g: 205, unit: '205 g' },
 { name: 'Papryka czerwona', g: 140, unit: '1 szt. (140 g)' },
 { name: 'Olej z awokado rafinowany', g: 17, unit: '17 g' }
 ], steps: [
 'Pokrój ziemniaki w cząstki, paprykę w paski i wymieszaj z częścią oleju z awokado rafinowanego oraz przyprawami.',
 'Natrzyj kurczaka resztą oleju z ziołami prowansalskimi i piecz razem ok. 22–25 minut w 200 °C.'
 ]},
 { id: 37, meal: 'o', taste: 'savory', min: 18, name: 'Makaron kolanka z indykiem, brokułem i oliwą', note: 'Wrzuć brokuł do wrzątku z makaronem na ostatnie 4 minuty.', ing: [
 { name: 'Makaron kolanka suchy', g: 80, unit: '80 g' },
 { name: 'Pierś z indyka surowa', g: 195, unit: '195 g' },
 { name: 'Brokuł', g: 160, unit: '160 g' },
 { name: 'Oliwa z oliwek', g: 12, unit: '12 g' }
 ], steps: [
 'Ugotuj makaron kolanka al dente, dorzucając brokuł na końcówkę gotowania.',
 'Podsmaż indyka w kostce na oliwie z czosnkiem przez 4–5 minut.',
 'Połącz makaron, brokuł i indyka na patelni.'
 ]},
 { id: 38, meal: 'o', taste: 'savory', min: 18, name: 'Ryż basmati z kurczakiem, marchewką i masłem', note: 'Masło dodaj pod koniec duszenia, żeby nie przypaliło się na suchej patelni.', ing: [
 { name: 'Ryż basmati suchy', g: 78, unit: '78 g' },
 { name: 'Pierś z kurczaka surowa', g: 200, unit: '200 g' },
 { name: 'Marchewka', g: 120, unit: '1,5 szt. (120 g)' },
 { name: 'Masło 82%', g: 12, unit: '12 g' }
 ], steps: [
 'Ugotuj ryż basmati pod przykryciem przez 12 minut.',
 'Podsmaż kostkę kurczaka na połowie masła przez 4 minuty, dodaj startą lub cienko pokrojoną marchewkę i duś 4 minuty.',
 'Wmieszaj resztę masła i podawaj z ryżem.'
 ]},
 { id: 39, meal: 'o', taste: 'savory', min: 17, name: 'Gnocchi z indykiem, pomidorkami i mozzarellą light', note: 'Mozzarellę light porwij i dodaj pod koniec, żeby ładnie zmiękła.', ing: [
 { name: 'Gnocchi ziemniaczane (świeże)', g: 170, unit: '170 g' },
 { name: 'Pierś z indyka surowa', g: 180, unit: '180 g' },
 { name: 'Pomidorki koktajlowe', g: 130, unit: '130 g' },
 { name: 'Mozzarella light', g: 45, unit: '45 g' },
 { name: 'Oliwa z oliwek', g: 7, unit: '7 g' }
 ], steps: [
 'Podsmaż indyka na oliwie przez 4 minuty, dodaj gnocchi i smaż kolejne 3 minuty.',
 'Wrzuć połówki pomidorków na 2 minuty, zestaw z ognia i wmieszaj porwaną mozzarellę light.'
 ]},
 { id: 40, meal: 'o', taste: 'savory', min: 18, name: 'Kurczak z kapustą pekińską i ryżem jaśminowym', note: 'Kapustę pekińską wrzucaj partiami na gorącą patelnię.', ing: [
 { name: 'Ryż jaśminowy suchy', g: 78, unit: '78 g' },
 { name: 'Pierś z kurczaka surowa', g: 200, unit: '200 g' },
 { name: 'Kapusta pekińska', g: 170, unit: '170 g' },
 { name: 'Olej z awokado rafinowany', g: 17, unit: '17 g' }
 ], steps: [
 'Ugotuj ryż jaśminowy pod przykryciem przez 12 minut.',
 'Smaż paski kurczaka na oleju z awokado rafinowanym przez 4 minuty, dodaj poszatkowaną kapustę pekińską i smaż 2–3 minuty.',
 'Podawaj z ryżem.'
 ]},
 { id: 41, meal: 'k', taste: 'savory', min: 10, name: 'Chleb żytni z jajkiem na twardo, pomidorem i oliwą', note: 'Dopraw jajka świeżo mielonym pieprzem i odrobiną soli.', ing: [
 { name: 'Chleb żytni na zakwasie', g: 90, unit: '2 kromki (90 g)' },
 { name: 'Jaja kurze', g: 110, unit: '2 szt. M (110 g)' },
 { name: 'Pomidor', g: 150, unit: '1,5 szt. (150 g)' },
 { name: 'Oliwa z oliwek', g: 13, unit: '13 g' }
 ], steps: [
 'Ugotuj jajka na twardo przez ok. 8 minut, ostudź i obierz.',
 'Podawaj z chlebem żytnim, plastrami pomidora i oliwą.'
 ]},
 { id: 42, meal: 'k', taste: 'savory', min: 12, name: 'Omlet białkowy z jaj i pieczarek z bułką orkiszową', note: 'Podsmaż pieczarki osobno przed wlaniem masy jajecznej, żeby omlet nie był wodnisty.', ing: [
 { name: 'Jaja kurze', g: 55, unit: '1 szt. M (55 g)' },
 { name: 'Białko jaja kurzego', g: 110, unit: '110 g' },
 { name: 'Pieczarki', g: 130, unit: '130 g' },
 { name: 'Bułka orkiszowa', g: 80, unit: '1 szt. (80 g)' },
 { name: 'Oliwa z oliwek', g: 6, unit: '6 g' }
 ], steps: [
 'Podsmaż plastry pieczarek na oliwie przez 4 minuty.',
 'Wlej roztrzepane jajo z białkami i przyprawami, smaż pod przykryciem 3–4 minuty.',
 'Podawaj z bułką orkiszową.'
 ]},
 { id: 43, meal: 'k', taste: 'savory', min: 18, name: 'Indyk z papryką i ziemniakami z wody', note: 'Ziemniaki pokrojone na mniejsze kawałki ugotują się szybciej.', ing: [
 { name: 'Ziemniaki obrane surowe', g: 240, unit: '2,5 szt. (240 g)' },
 { name: 'Pierś z indyka surowa', g: 160, unit: '160 g' },
 { name: 'Papryka czerwona', g: 130, unit: '1 szt. (130 g)' },
 { name: 'Oliwa z oliwek', g: 12, unit: '12 g' }
 ], steps: [
 'Ugotuj ziemniaki w osolonej wodzie przez 15–16 minut.',
 'Usmaż indyka w kostce na oliwie z papryką przez 5 minut.',
 'Podawaj razem z ziemniakami.'
 ]},
 { id: 44, meal: 'k', taste: 'savory', min: 15, name: 'Makaron penne z kurczakiem i szpinakiem', note: 'Szpinak siada w kilkadziesiąt sekund po wrzuceniu na ciepłą patelnię.', ing: [
 { name: 'Makaron penne suchy', g: 58, unit: '58 g' },
 { name: 'Pierś z kurczaka surowa', g: 145, unit: '145 g' },
 { name: 'Szpinak świeży', g: 100, unit: '100 g' },
 { name: 'Oliwa z oliwek', g: 14, unit: '14 g' }
 ], steps: [
 'Ugotuj makaron penne al dente.',
 'Podsmaż kostkę kurczaka na oliwie z czosnkiem przez 4 minuty, dodaj szpinak i mieszaj minutę.',
 'Wymieszaj z makaronem i dopraw.'
 ]},
 { id: 45, meal: 'k', taste: 'sweet', min: 7, name: 'Twaróg z malinami, płatkami owsianymi i orzechami włoskimi', note: 'Możesz rozgnieść część malin widelcem, żeby lekko zabarwiły twaróg.', ing: [
 { name: 'Twaróg chudy', g: 150, unit: '150 g' },
 { name: 'Maliny', g: 110, unit: '110 g' },
 { name: 'Płatki owsiane górskie', g: 30, unit: '30 g' },
 { name: 'Orzechy włoskie', g: 14, unit: '14 g' }
 ], steps: [
 'Przełóż twaróg do miseczki.',
 'Dodaj płatki owsiane, maliny i posiekane orzechy włoskie.'
 ]},

 { id: 46, meal: 's', taste: 'savory', min: 10, name: 'Tosty z jajkiem sadzonym, pomidorem i szynką z kurczaka', note: 'Pomidora pokrój w plastry i posyp świeżo mielonym pieprzem.', ing: [
 { name: 'Chleb tostowy pełnoziarnisty', g: 60, unit: '2 kromki (60 g)' },
 { name: 'Jaja kurze', g: 110, unit: '2 szt. M (110 g)' },
 { name: 'Szynka z piersi kurczaka', g: 110, unit: '110 g' },
 { name: 'Pomidor', g: 120, unit: '1 szt. (120 g)' },
 { name: 'Oliwa z oliwek', g: 1, unit: '1 g' }
 ], steps: [
 'Opiecz tosty pełnoziarniste.',
 'Na lekko natłuszczonej patelni usmaż jaja sadzone.',
 'Podawaj z szynką z kurczaka, pomidorem i tostami.'
 ]},
 { id: 47, meal: 's', taste: 'sweet', min: 6, name: 'Skyr z borówkami, bananem i pestkami dyni', note: 'Duża porcja pestek dyni daje wyraźny, orzechowy akcent.', ing: [
 { name: 'Skyr naturalny', g: 170, unit: '170 g' },
 { name: 'Banan', g: 100, unit: '1 szt. (100 g)' },
 { name: 'Borówki amerykańskie', g: 90, unit: '90 g' },
 { name: 'Pestki dyni', g: 30, unit: '30 g' }
 ], steps: [
 'Przełóż skyr do miseczki.',
 'Dodaj pokrojonego banana, borówki amerykańskie i pestki dyni.'
 ]},
 { id: 48, meal: 's', taste: 'sweet', min: 10, name: 'Owsianka z gruszką i twarogiem', note: 'Dodaj twaróg pod koniec, żeby zachował delikatną strukturę.', ing: [
 { name: 'Płatki owsiane górskie', g: 45, unit: '45 g' },
 { name: 'Twaróg chudy', g: 130, unit: '130 g' },
 { name: 'Gruszka', g: 125, unit: '1 szt. (125 g)' },
 { name: 'Orzechy włoskie', g: 8, unit: '8 g' }
 ], steps: [
 'Ugotuj płatki owsiane na wodzie z cynamonem przez 5 minut.',
 'Dodaj pokrojoną gruszkę, wymieszaj z twarogiem i posyp posiekanymi orzechami włoskimi.'
 ]},
 { id: 49, meal: 's', taste: 'savory', min: 9, name: 'Bajgiel z twarożkiem, ogórkiem i szynką z indyka', note: 'Przekrojony bajgiel świetnie trzyma pastę i plastry szynki.', ing: [
 { name: 'Bajgiel pszenny', g: 80, unit: '1 szt. (80 g)' },
 { name: 'Twaróg chudy', g: 110, unit: '110 g' },
 { name: 'Szynka z piersi indyka', g: 75, unit: '75 g' },
 { name: 'Ogórek zielony', g: 100, unit: '100 g' },
 { name: 'Oliwa z oliwek', g: 6, unit: '6 g' }
 ], steps: [
 'Rozgnieć twaróg z oliwą, solą i pieprzem.',
 'Przekrój bajgiel, posmaruj twarożkiem i obłóż szynką oraz ogórkiem.'
 ]},
 { id: 50, meal: 's', taste: 'sweet', min: 14, name: 'Placuszki owsiano-twarogowe z malinami', note: 'Nakładaj małe porcje ciasta — łatwiej je odwrócić.', ing: [
 { name: 'Twaróg chudy', g: 130, unit: '130 g' },
 { name: 'Płatki owsiane górskie', g: 40, unit: '40 g' },
 { name: 'Jaja kurze', g: 55, unit: '1 szt. M (55 g)' },
 { name: 'Maliny', g: 100, unit: '100 g' },
 { name: 'Masło 82%', g: 4, unit: '4 g' }
 ], steps: [
 'Wymieszaj lub zmiksuj twaróg, płatki owsiane, jajo i szczyptę proszku do pieczenia.',
 'Smaż małe placuszki na maśle po ok. 2 minuty z każdej strony.',
 'Podawaj z malinami.'
 ]},
 { id: 51, meal: 'o', taste: 'savory', min: 18, name: 'Indyk z ryżem jaśminowym, brokułem i parmezanem', note: 'Startym parmezanem posyp gorące danie tuż przed podaniem.', ing: [
 { name: 'Ryż jaśminowy suchy', g: 78, unit: '78 g' },
 { name: 'Pierś z indyka surowa', g: 190, unit: '190 g' },
 { name: 'Brokuł', g: 160, unit: '160 g' },
 { name: 'Parmezan', g: 12, unit: '12 g' },
 { name: 'Oliwa z oliwek', g: 7, unit: '7 g' }
 ], steps: [
 'Ugotuj ryż jaśminowy oraz brokuł.',
 'Usmaż indyka w kostce na oliwie z przyprawami przez 4–5 minut.',
 'Połącz całość i posyp startym parmezanem.'
 ]},
 { id: 52, meal: 'o', taste: 'savory', min: 19, name: 'Ziemniaki z kurczakiem w passacie i cukinią', note: 'Duś sos na małym ogniu, żeby cukinia zmiękła, ale nie rozpadła się całkowicie.', ing: [
 { name: 'Ziemniaki obrane surowe', g: 310, unit: '3,5 szt. (310 g)' },
 { name: 'Pierś z kurczaka surowa', g: 200, unit: '200 g' },
 { name: 'Passata pomidorowa', g: 150, unit: '150 g' },
 { name: 'Cukinia', g: 140, unit: '140 g' },
 { name: 'Oliwa z oliwek', g: 15, unit: '15 g' }
 ], steps: [
 'Ugotuj ziemniaki w osolonej wodzie.',
 'Obsmaż kurczaka na oliwie, dodaj cukinię i wlej passatę z ziołami; duś 5 minut.',
 'Podawaj z ziemniakami.'
 ]},
 { id: 53, meal: 'o', taste: 'savory', min: 18, name: 'Makaron tagliatelle z indykiem, szpinakiem i jogurtem', note: 'Jogurt dodaj po zdjęciu z palnika, żeby się nie zwarzył.', ing: [
 { name: 'Makaron tagliatelle suchy', g: 80, unit: '80 g' },
 { name: 'Pierś z indyka surowa', g: 190, unit: '190 g' },
 { name: 'Szpinak świeży', g: 100, unit: '100 g' },
 { name: 'Jogurt naturalny 2%', g: 60, unit: '60 g' },
 { name: 'Oliwa z oliwek', g: 12, unit: '12 g' }
 ], steps: [
 'Ugotuj makaron tagliatelle al dente.',
 'Podsmaż indyka na oliwie, dodaj czosnek i szpinak na 1 minutę.',
 'Zdejmij z ognia, wmieszaj jogurt i połącz z makaronem.'
 ]},
 { id: 54, meal: 'o', taste: 'savory', min: 18, name: 'Ryż parboiled z kurczakiem i burakiem', note: 'Pokrój buraka w drobną kostkę, żeby równomiernie ogrzał się na patelni.', ing: [
 { name: 'Ryż parboiled suchy', g: 78, unit: '78 g' },
 { name: 'Pierś z kurczaka surowa', g: 205, unit: '205 g' },
 { name: 'Burak gotowany', g: 130, unit: '130 g' },
 { name: 'Oliwa z oliwek', g: 11, unit: '11 g' }
 ], steps: [
 'Ugotuj ryż parboiled pod przykryciem.',
 'Usmaż kawałki kurczaka na oliwie z przyprawami, na koniec dorzuć kostkę buraka i podgrzej 2 minuty.',
 'Podawaj z ryżem.'
 ]},
 { id: 55, meal: 'o', taste: 'savory', min: 19, name: 'Kurczak z pieczarkami, ziemniakami i natką', note: 'Świeża natka pietruszki dobrze podbija smak pieczarek i ziemniaków.', ing: [
 { name: 'Ziemniaki obrane surowe', g: 310, unit: '3,5 szt. (310 g)' },
 { name: 'Pierś z kurczaka surowa', g: 200, unit: '200 g' },
 { name: 'Pieczarki', g: 170, unit: '170 g' },
 { name: 'Oliwa z oliwek', g: 19, unit: '19 g' }
 ], steps: [
 'Ugotuj ziemniaki w osolonej wodzie.',
 'Obsmaż kurczaka na części oliwy, a na reszcie zrumień plastry pieczarek.',
 'Połącz składniki i posyp natką pietruszki.'
 ]},
 { id: 56, meal: 'k', taste: 'savory', min: 8, name: 'Bułka orkiszowa z twarożkiem, rzodkiewką i szynką z kurczaka', note: 'Chrupiąca rzodkiewka świetnie przełamuje gładki twarożek.', ing: [
 { name: 'Bułka orkiszowa', g: 80, unit: '1 szt. (80 g)' },
 { name: 'Twaróg chudy', g: 120, unit: '120 g' },
 { name: 'Szynka z piersi kurczaka', g: 95, unit: '95 g' },
 { name: 'Rzodkiewka', g: 80, unit: '5,5 szt. (80 g)' },
 { name: 'Oliwa z oliwek', g: 9, unit: '9 g' }
 ], steps: [
 'Wymieszaj twaróg z oliwą, solą i pieprzem.',
 'Nałóż na bułkę orkiszową razem z szynką z kurczaka i rzodkiewką.'
 ]},
 { id: 57, meal: 'k', taste: 'savory', min: 16, name: 'Ryż basmati z indykiem, ogórkiem i sosem jogurtowo-musztardowym', note: 'Sos podawaj lekko schłodzony na ciepłym ryżu i indyku.', ing: [
 { name: 'Ryż basmati suchy', g: 56, unit: '56 g' },
 { name: 'Pierś z indyka surowa', g: 150, unit: '150 g' },
 { name: 'Ogórek zielony', g: 140, unit: '140 g' },
 { name: 'Jogurt naturalny 2%', g: 60, unit: '60 g' },
 { name: 'Musztarda stołowa', g: 12, unit: '12 g' },
 { name: 'Oliwa z oliwek', g: 9, unit: '9 g' }
 ], steps: [
 'Ugotuj ryż basmati pod przykryciem.',
 'Usmaż indyka w kostce na oliwie z ziołami przez 4 minuty.',
 'Wymieszaj jogurt z musztardą i podawaj z ryżem, mięsem oraz ogórkiem.'
 ]},
 { id: 58, meal: 'k', taste: 'savory', min: 17, name: 'Jajka sadzone z ziemniakami i szpinakiem', note: 'Podsmaż szpinak na osobnej patelni lub tuż obok jajek pod koniec.', ing: [
 { name: 'Ziemniaki obrane surowe', g: 240, unit: '2,5 szt. (240 g)' },
 { name: 'Jaja kurze', g: 110, unit: '2 szt. M (110 g)' },
 { name: 'Szpinak świeży', g: 100, unit: '100 g' },
 { name: 'Oliwa z oliwek', g: 12, unit: '12 g' }
 ], steps: [
 'Ugotuj ziemniaki w osolonej wodzie.',
 'Usmaż jaja sadzone na oliwie i zwiędnij szpinak z czosnkiem.',
 'Podawaj razem z ziemniakami.'
 ]},
 { id: 59, meal: 'k', taste: 'savory', min: 8, name: 'Tortilla z twarożkiem, rukolą i szynką z indyka', note: 'Zostaw 1 cm wolnego brzegu przy zwijaniu, żeby farsz nie wychodził.', ing: [
 { name: 'Tortilla pszenna pełnoziarnista', g: 62, unit: '1 placek (62 g)' },
 { name: 'Twaróg chudy', g: 120, unit: '120 g' },
 { name: 'Szynka z piersi indyka', g: 90, unit: '90 g' },
 { name: 'Rukola', g: 45, unit: '45 g' },
 { name: 'Oliwa z oliwek', g: 10, unit: '10 g' }
 ], steps: [
 'Wymieszaj twaróg z oliwą, pieprzem i ziołami.',
 'Posmaruj tortillę, ułóż szynkę i rukolę, po czym zwiń.'
 ]},
 { id: 60, meal: 'k', taste: 'savory', min: 12, name: 'Omlet białkowy z cukinią, parmezanem i chlebem żytnim', note: 'Odciśnij nadmiar soku ze startej cukinii przed połączeniem z masą.', ing: [
 { name: 'Jaja kurze', g: 55, unit: '1 szt. M (55 g)' },
 { name: 'Białko jaja kurzego', g: 110, unit: '110 g' },
 { name: 'Cukinia', g: 120, unit: '120 g' },
 { name: 'Parmezan', g: 12, unit: '12 g' },
 { name: 'Chleb żytni na zakwasie', g: 80, unit: '2 kromki (80 g)' },
 { name: 'Oliwa z oliwek', g: 6, unit: '6 g' }
 ], steps: [
 'Podsmaż startą cukinię na oliwie przez 2 minuty.',
 'Wlej roztrzepane jajo z białkami, posyp parmezanem i smaż pod przykryciem ok. 4 minuty.',
 'Podawaj z chlebem żytnim.'
 ]},

 { id: 61, meal: 's', taste: 'savory', min: 8, name: 'Chleb żytni z twarogiem, pomidorkami i oliwą', note: 'Przekrojone pomidorki koktajlowe i oliwa z solą robią prosty sos.', ing: [
 { name: 'Chleb żytni na zakwasie', g: 90, unit: '2 kromki (90 g)' },
 { name: 'Twaróg chudy', g: 140, unit: '140 g' },
 { name: 'Pomidorki koktajlowe', g: 130, unit: '130 g' },
 { name: 'Oliwa z oliwek', g: 9, unit: '9 g' }
 ], steps: [
 'Rozgnieć twaróg z częścią oliwy, solą i pieprzem.',
 'Nałóż na chleb żytni, dodaj pomidorki koktajlowe i skrop resztą oliwy.'
 ]},
 { id: 62, meal: 's', taste: 'sweet', min: 8, name: 'Owsianka cynamonowa z borówkami i skyrem', note: 'Borówki wrzuć do ciepłej owsianki tuż przed podaniem, żeby lekko puściły sok.', ing: [
 { name: 'Płatki owsiane górskie', g: 45, unit: '45 g' },
 { name: 'Skyr naturalny', g: 140, unit: '140 g' },
 { name: 'Borówki amerykańskie', g: 100, unit: '100 g' },
 { name: 'Orzechy włoskie', g: 12, unit: '12 g' },
 { name: 'Migdały', g: 8, unit: '8 g' }
 ], steps: [
 'Ugotuj płatki owsiane z cynamonem na wodzie przez 5 minut.',
 'Wmieszaj skyr, na wierzch dodaj borówki amerykańskie oraz posiekane orzechy włoskie i migdały.'
 ]},
 { id: 63, meal: 's', taste: 'savory', min: 9, name: 'Bułka orkiszowa z jajecznicą i szczypiorkiem', note: 'Szczypiorek wsyp na sam koniec, żeby zachował świeży kolor.', ing: [
 { name: 'Bułka orkiszowa', g: 80, unit: '1 szt. (80 g)' },
 { name: 'Jaja kurze', g: 165, unit: '3 szt. M (165 g)' },
 { name: 'Oliwa z oliwek', g: 3, unit: '3 g' }
 ], steps: [
 'Roztrzep jaja z solą i pieprzem, usmaż na oliwie na małym ogniu do miękkości.',
 'Posyp szczypiorkiem i podawaj z bułką orkiszową.'
 ]},
 { id: 64, meal: 's', taste: 'savory', min: 10, name: 'Tosty z szynką z indyka, mozzarellą light i papryką', note: 'Podpiecz tosty, żeby ser ładnie zmiękł, ale nie wypłynął na boki.', ing: [
 { name: 'Chleb tostowy pełnoziarnisty', g: 60, unit: '2 kromki (60 g)' },
 { name: 'Szynka z piersi indyka', g: 115, unit: '115 g' },
 { name: 'Mozzarella light', g: 65, unit: '65 g' },
 { name: 'Papryka czerwona', g: 120, unit: '1 szt. (120 g)' },
 { name: 'Oliwa z oliwek', g: 4, unit: '4 g' }
 ], steps: [
 'Opiecz tosty pełnoziarniste, ułóż na nich szynkę i mozzarellę light, podgrzej krótko do rozpuszczenia sera.',
 'Podawaj z paskami papryki i oliwą.'
 ]},
 { id: 65, meal: 's', taste: 'sweet', min: 6, name: 'Skyr z jabłkiem, płatkami owsianymi i migdałami', note: 'Świeże jabłko pokrój w drobną kostkę, żeby łatwo mieszało się ze skyrem.', ing: [
 { name: 'Skyr naturalny', g: 180, unit: '180 g' },
 { name: 'Jabłko', g: 140, unit: '1 szt. (140 g)' },
 { name: 'Płatki owsiane górskie', g: 35, unit: '35 g' },
 { name: 'Migdały', g: 16, unit: '16 g' }
 ], steps: [
 'Przełóż skyr do miseczki.',
 'Dodaj pokrojone jabłko, płatki owsiane i migdały.'
 ]},
 { id: 66, meal: 'o', taste: 'savory', min: 18, name: 'Kurczak z makaronem spaghetti, pomidorkami i bazylią', note: 'Pomidorki koktajlowe w sosie szybko miękną i tworzą naturalny sos.', ing: [
 { name: 'Makaron spaghetti suchy', g: 80, unit: '80 g' },
 { name: 'Pierś z kurczaka surowa', g: 200, unit: '200 g' },
 { name: 'Pomidorki koktajlowe', g: 160, unit: '160 g' },
 { name: 'Oliwa z oliwek', g: 15, unit: '15 g' }
 ], steps: [
 'Ugotuj makaron spaghetti al dente.',
 'Obsmaż kostkę kurczaka na oliwie z czosnkiem przez 4 minuty, dodaj pomidorki i duś 3–4 minuty.',
 'Wymieszaj z makaronem i świeżą bazylią.'
 ]},
 { id: 67, meal: 'o', taste: 'savory', min: 26, name: 'Indyk z ziemniakami pieczonymi i brokułem', note: 'Piecz w 200 °C i nie przeładowuj blachy, żeby ziemniaki się rumieniły.', ing: [
 { name: 'Ziemniaki obrane surowe', g: 310, unit: '3,5 szt. (310 g)' },
 { name: 'Pierś z indyka surowa', g: 195, unit: '195 g' },
 { name: 'Brokuł', g: 160, unit: '160 g' },
 { name: 'Olej z awokado rafinowany', g: 17, unit: '17 g' }
 ], steps: [
 'Wymieszaj cząstki ziemniaków i kawałki indyka z olejem z awokado rafinowanym oraz przyprawami, piecz ok. 22 minuty w 200 °C.',
 'Ugotuj brokuł i podaj razem z pieczonym zestawem.'
 ]},
 { id: 68, meal: 'o', taste: 'savory', min: 18, name: 'Ryż jaśminowy z kurczakiem, cukinią i jogurtem', note: 'Dodaj do jogurtu odrobinę startego czosnku i koperku.', ing: [
 { name: 'Ryż jaśminowy suchy', g: 78, unit: '78 g' },
 { name: 'Pierś z kurczaka surowa', g: 195, unit: '195 g' },
 { name: 'Cukinia', g: 160, unit: '160 g' },
 { name: 'Jogurt naturalny 2%', g: 60, unit: '60 g' },
 { name: 'Oliwa z oliwek', g: 13, unit: '13 g' }
 ], steps: [
 'Ugotuj ryż jaśminowy pod przykryciem przez 12 minut.',
 'Obsmaż kurczaka i cukinię na oliwie z przyprawami przez 5–6 minut.',
 'Podawaj z ryżem i jogurtem naturalnym.'
 ]},
 { id: 69, meal: 'o', taste: 'savory', min: 17, name: 'Gnocchi z indykiem i pieczarkami', note: 'Gnocchi możesz najpierw podsmażyć na złoto, a potem krótko poddusić z pieczarkami.', ing: [
 { name: 'Gnocchi ziemniaczane (świeże)', g: 170, unit: '170 g' },
 { name: 'Pierś z indyka surowa', g: 195, unit: '195 g' },
 { name: 'Pieczarki', g: 180, unit: '180 g' },
 { name: 'Oliwa z oliwek', g: 12, unit: '12 g' }
 ], steps: [
 'Podsmaż indyka w kostce na 6 g oliwy przez 4 minuty i przełóż.',
 'Na reszcie oliwy zrumień pieczarki i gnocchi przez 5 minut, połącz z indykiem i dopraw.'
 ]},
 { id: 70, meal: 'o', taste: 'savory', min: 18, name: 'Makaron kolanka z kurczakiem, papryką i parmezanem', note: 'Parmezan najlepiej łączy się z makaronem, gdy na dnie zostaje odrobina gorącego sosu lub wody.', ing: [
 { name: 'Makaron kolanka suchy', g: 80, unit: '80 g' },
 { name: 'Pierś z kurczaka surowa', g: 185, unit: '185 g' },
 { name: 'Papryka czerwona', g: 140, unit: '1 szt. (140 g)' },
 { name: 'Parmezan', g: 15, unit: '15 g' },
 { name: 'Oliwa z oliwek', g: 9, unit: '9 g' }
 ], steps: [
 'Ugotuj makaron kolanka al dente.',
 'Usmaż kurczaka i paprykę na oliwie z przyprawami przez 5–6 minut.',
 'Połącz z makaronem i posyp startym parmezanem.'
 ]},
 { id: 71, meal: 'k', taste: 'savory', min: 9, name: 'Grahamka z twarożkiem koperkowym i pomidorem', note: 'Świeży koperek i szczypta soli robią cały charakter twarożku.', ing: [
 { name: 'Grahamka', g: 80, unit: '1 szt. (80 g)' },
 { name: 'Twaróg chudy', g: 130, unit: '130 g' },
 { name: 'Pomidor', g: 150, unit: '1,5 szt. (150 g)' },
 { name: 'Oliwa z oliwek', g: 13, unit: '13 g' }
 ], steps: [
 'Wymieszaj twaróg z oliwą, posiekanym koperkiem, solą i pieprzem.',
 'Podawaj z grahamką i pomidorem.'
 ]},
 { id: 72, meal: 'k', taste: 'savory', min: 16, name: 'Kurczak z marchewką i ryżem parboiled', note: 'Cienkie słupki marchewki zmiękną szybciej i ładnie połączą się z mięsem.', ing: [
 { name: 'Ryż parboiled suchy', g: 56, unit: '56 g' },
 { name: 'Pierś z kurczaka surowa', g: 160, unit: '160 g' },
 { name: 'Marchewka', g: 120, unit: '1,5 szt. (120 g)' },
 { name: 'Oliwa z oliwek', g: 10, unit: '10 g' }
 ], steps: [
 'Ugotuj ryż parboiled pod przykryciem.',
 'Podsmaż kurczaka w kostce na oliwie przez 4 minuty, dodaj marchewkę i duś 4 minuty.',
 'Podawaj razem z ryżem.'
 ]},
 { id: 73, meal: 'k', taste: 'savory', min: 10, name: 'Bajgiel z jajkiem na twardo, szynką z indyka i rukolą', note: 'Pokrój jajko w plastry i ułóż na rukoli.', ing: [
 { name: 'Bajgiel pszenny', g: 80, unit: '1 szt. (80 g)' },
 { name: 'Jaja kurze', g: 55, unit: '1 szt. M (55 g)' },
 { name: 'Szynka z piersi indyka', g: 95, unit: '95 g' },
 { name: 'Rukola', g: 45, unit: '45 g' },
 { name: 'Oliwa z oliwek', g: 11, unit: '11 g' }
 ], steps: [
 'Ugotuj jajko na twardo (ok. 8 minut), ostudź i obierz.',
 'Przekrój bajgiel, skrop oliwą i ułóż szynkę z indyka, jajko oraz rukolę.'
 ]},
 { id: 74, meal: 'k', taste: 'savory', min: 17, name: 'Ziemniaki z indykiem, burakiem i oliwą', note: 'Skrop buraka odrobiną oliwy i pieprzu.', ing: [
 { name: 'Ziemniaki obrane surowe', g: 240, unit: '2,5 szt. (240 g)' },
 { name: 'Pierś z indyka surowa', g: 160, unit: '160 g' },
 { name: 'Burak gotowany', g: 120, unit: '120 g' },
 { name: 'Oliwa z oliwek', g: 10, unit: '10 g' }
 ], steps: [
 'Ugotuj ziemniaki w osolonej wodzie.',
 'Usmaż kawałki indyka na oliwie z ziołami przez 4–5 minut.',
 'Podawaj z ziemniakami i burakiem.'
 ]},
 { id: 75, meal: 'k', taste: 'sweet', min: 7, name: 'Twaróg z gruszką, płatkami owsianymi i pestkami dyni', note: 'Dojrzała gruszka dobrze równoważy zwarty twaróg.', ing: [
 { name: 'Twaróg chudy', g: 150, unit: '150 g' },
 { name: 'Gruszka', g: 130, unit: '1 szt. (130 g)' },
 { name: 'Płatki owsiane górskie', g: 30, unit: '30 g' },
 { name: 'Pestki dyni', g: 15, unit: '15 g' }
 ], steps: [
 'Przełóż twaróg do miseczki.',
 'Dodaj pokrojoną gruszkę, płatki owsiane i pestki dyni.'
 ]},

 { id: 76, meal: 's', taste: 'savory', min: 12, name: 'Grzanki żytnie z jajkiem w koszulce, szpinakiem i parmezanem', note: 'Jeśli nie chcesz bawić się w koszulki, zrób sadzone pod przykryciem — makro zostaje identyczne.', ing: [
 { name: 'Chleb żytni na zakwasie', g: 90, unit: '2 kromki (90 g)' },
 { name: 'Jaja kurze', g: 110, unit: '2 szt. M (110 g)' },
 { name: 'Szpinak świeży', g: 80, unit: '80 g' },
 { name: 'Parmezan', g: 10, unit: '10 g' },
 { name: 'Oliwa z oliwek', g: 4, unit: '4 g' }
 ], steps: [
 'Opiecz chleb w tosterze albo na suchej patelni po 2 minuty na stronę.',
 'Zwiędnij szpinak na oliwie z czosnkiem i pieprzem przez 60 sekund.',
 'Wbij każde jajo do małego sitka na 10 sekund (odcieknie rzadkie białko), potem zsuń do delikatnie wrzącej wody (lekko pyrkającej) na 3 minuty.',
 'Na grzanki połóż szpinak, jaja i starty parmezan.'
 ]},
 { id: 77, meal: 's', taste: 'sweet', min: 18, name: 'Skyr z pieczonym jabłkiem, płatkami owsianymi i orzechami włoskimi', note: 'Kontrast zimnego skyru i ciepłego jabłka robi robotę bez słodzików.', ing: [
 { name: 'Skyr naturalny', g: 200, unit: '200 g' },
 { name: 'Jabłko', g: 160, unit: '1 szt. (160 g)' },
 { name: 'Płatki owsiane górskie', g: 42, unit: '42 g' },
 { name: 'Orzechy włoskie', g: 13, unit: '13 g' }
 ], steps: [
 'Pokrój jabłko w ósemki, oprósz cynamonem i piecz 12 minut w air fryerze (180 °C) albo 16 minut w piekarniku (195 °C).',
 'W połowie dorzuć płatki owsiane na małą tackę/papier, żeby lekko się podprażyły.',
 'Wyłóż zimny skyr do miski, dorzuć ciepłe jabłka, płatki i posiekane orzechy.'
 ]},
 { id: 78, meal: 's', taste: 'savory', min: 7, name: 'Tortilla z twarożkiem koperkowym, szynką z indyka i rzodkiewką', note: 'Zero patelni do mycia — dobre śniadanie do auta albo pociągu.', ing: [
 { name: 'Tortilla pszenna pełnoziarnista', g: 62, unit: '1 placek (62 g)' },
 { name: 'Twaróg chudy', g: 105, unit: '105 g' },
 { name: 'Szynka z piersi indyka', g: 75, unit: '75 g' },
 { name: 'Rzodkiewka', g: 80, unit: '5,5 szt. (80 g)' },
 { name: 'Oliwa z oliwek', g: 8, unit: '8 g' }
 ], steps: [
 'Rozgnieć twaróg widelcem z oliwą, 2 łyżkami wody, pieprzem i koperkiem.',
 'Podgrzej tortillę 15 sekund na suchej patelni, żeby nie pękała.',
 'Posmaruj placek, ułóż szynkę i cienkie plastry rzodkiewki; zwiń ciasno i przekrój na pół.'
 ]},
 { id: 79, meal: 's', taste: 'sweet', min: 14, name: 'Placuszki bananowe ze skyrem i borówkami', note: 'Im bardziej piegowaty banan, tym mniej pokusy, żeby czymkolwiek dosładzać.', ing: [
 { name: 'Banan', g: 110, unit: '1 szt. (110 g)' },
 { name: 'Jaja kurze', g: 55, unit: '1 szt. M (55 g)' },
 { name: 'Mąka pszenna typ 500', g: 34, unit: '34 g' },
 { name: 'Skyr naturalny', g: 155, unit: '155 g' },
 { name: 'Borówki amerykańskie', g: 65, unit: '65 g' },
 { name: 'Masło 82%', g: 3, unit: '3 g' }
 ], steps: [
 'Rozgnieć dojrzałego banana na gładko, wymieszaj z jajem, mąką i szczyptą proszku do pieczenia.',
 'Smaż małe placuszki na maśle na małej mocy po 2 minuty na stronę — banan szybko łapie kolor.',
 'Podaj ze skyrem i borówkami.'
 ]},
 { id: 80, meal: 's', taste: 'savory', min: 10, name: 'Bułka orkiszowa z jajkiem na twardo, serem żółtym i papryką', note: 'Ugotuj 4–6 jaj na zapas — rano zostaje 3 minuty składania.', ing: [
 { name: 'Bułka orkiszowa', g: 80, unit: '1 szt. (80 g)' },
 { name: 'Jaja kurze', g: 110, unit: '2 szt. M (110 g)' },
 { name: 'Ser żółty', g: 18, unit: '18 g' },
 { name: 'Papryka czerwona', g: 95, unit: '0,5 szt. (95 g)' }
 ], steps: [
 'Gotuj jaja 8 minut we wrzątku, przelej zimną wodą i obierz.',
 'Przekrój bułkę, włóż ser żółty i plastry jajek; dopraw pieprzem i szczypiorkiem.',
 'Paprykę pokrój w paski obok.'
 ]},
 { id: 81, meal: 'o', taste: 'savory', min: 18, name: 'Kurczak w sosie pomidorowo-jogurtowym z makaronem kolanka i szpinakiem', note: 'Kolanka trzymają sos w środku — do pudełka wygodniejsze niż długi makaron.', ing: [
 { name: 'Makaron kolanka suchy', g: 80, unit: '80 g' },
 { name: 'Pierś z kurczaka surowa', g: 190, unit: '190 g' },
 { name: 'Passata pomidorowa', g: 150, unit: '150 g' },
 { name: 'Jogurt naturalny 2%', g: 55, unit: '55 g' },
 { name: 'Szpinak świeży', g: 80, unit: '80 g' },
 { name: 'Oliwa z oliwek', g: 9, unit: '9 g' }
 ], steps: [
 'Ugotuj kolanka al dente w osolonej wodzie.',
 'Pokrój kurczaka w kostkę 2 cm, posól i obsmaż na oliwie przez 4 minuty.',
 'Wlej passatę z bazylią i czosnkiem, duś 3 minuty, wrzuć szpinak na minutę.',
 'Zestaw patelnię z palnika na 30 sekund, wmieszaj jogurt i połącz z makaronem.'
 ]},
 { id: 82, meal: 'o', taste: 'savory', min: 32, name: 'Pieczone ziemniaki z indykiem w papryce wędzonej i surówką z rukoli i pomidora', note: 'Jedna blacha, zero stania przy kuchence.', ing: [
 { name: 'Ziemniaki obrane surowe', g: 320, unit: '3,5 szt. (320 g)' },
 { name: 'Pierś z indyka surowa', g: 200, unit: '200 g' },
 { name: 'Pomidor', g: 160, unit: '1,5 szt. (160 g)' },
 { name: 'Rukola', g: 45, unit: '45 g' },
 { name: 'Olej z awokado rafinowany', g: 17, unit: '17 g' }
 ], steps: [
 'Ósemki ziemniaków wymieszaj z 8 g oleju z awokado rafinowanego i solą; piecz 28 minut w 210 °C (termoobieg).',
 'Indyka natrzyj 5 g oleju, solą, czosnkiem i wędzoną papryką; dorzuć na blachę na ostatnie 16 minut.',
 'Rukolę i pomidora skrop resztą oleju z awokado i sokiem z cytryny tuż przed podaniem.'
 ]},
 { id: 83, meal: 'o', taste: 'savory', min: 18, name: 'Ryż jaśminowy z indykiem, pieczarkami i natką pietruszki', note: 'Odgrzewaj z 2 łyżkami wody — ryż jaśminowy szybko wysycha w lodówce.', ing: [
 { name: 'Ryż jaśminowy suchy', g: 78, unit: '78 g' },
 { name: 'Pierś z indyka surowa', g: 195, unit: '195 g' },
 { name: 'Pieczarki', g: 190, unit: '190 g' },
 { name: 'Masło 82%', g: 6, unit: '6 g' },
 { name: 'Oliwa z oliwek', g: 10, unit: '10 g' }
 ], steps: [
 'Wypłucz ryż i gotuj pod przykryciem na małej mocy 12 minut (woda 1:1,3 objętościowo).',
 'Pokrój indyka w kostkę, posól i obsmaż na oliwie 4 minuty; przełóż na talerz.',
 'Na maśle zrumień plastry pieczarek przez 5 minut; posól dopiero pod koniec.',
 'Połącz ryż, mięso, pieczarki, pieprz i dużo natki.'
 ]},
 { id: 84, meal: 'o', taste: 'savory', min: 18, name: 'Spaghetti z kurczakiem, brokułem i mozzarellą light', note: 'Bez sosu pomidorowego smakuje czysto i lekko; skórka z cytryny mocno podbija aromat.', ing: [
 { name: 'Makaron spaghetti suchy', g: 80, unit: '80 g' },
 { name: 'Pierś z kurczaka surowa', g: 175, unit: '175 g' },
 { name: 'Brokuł', g: 170, unit: '170 g' },
 { name: 'Mozzarella light', g: 45, unit: '45 g' },
 { name: 'Oliwa z oliwek', g: 7, unit: '7 g' }
 ], steps: [
 'Wrzuć różyczki brokuła do spaghetti na ostatnie 3 minuty gotowania; zachowaj 50 ml wody.',
 'Pokrój kurczaka w paski, posól i obsmaż na oliwie z czosnkiem przez 4 minuty.',
 'Zestaw patelnię z ognia, dorzuć makaron, brokuł, wodę z garnka i porwaną mozzarellę.'
 ]},
 { id: 85, meal: 'o', taste: 'savory', min: 18, name: 'Ryż parboiled z kurczakiem, kapustą pekińską z patelni i marchewką', note: 'Szybkie smażenie zostawia kapustę chrupiącą zamiast rozgotowanej.', ing: [
 { name: 'Ryż parboiled suchy', g: 78, unit: '78 g' },
 { name: 'Pierś z kurczaka surowa', g: 200, unit: '200 g' },
 { name: 'Kapusta pekińska', g: 160, unit: '160 g' },
 { name: 'Marchewka', g: 120, unit: '1,5 szt. (120 g)' },
 { name: 'Olej z awokado rafinowany', g: 12, unit: '12 g' }
 ], steps: [
 'Gotuj ryż parboiled pod przykryciem przez 14 minut.',
 'Pokrój kurczaka w paski i smaż na 6 g oleju z awokado rafinowanego na dużej mocy przez 4 minuty; zdejmij na talerz.',
 'Na reszcie oleju podsmaż cienkie słupki marchewki 3 minuty, potem dorzuć grubo krojoną pekińską na 2 minuty.',
 'Włóż kurczaka, dopraw czosnkiem, imbirem i pieprzem; podaj z ryżem.'
 ]},
 { id: 86, meal: 'k', taste: 'savory', min: 10, name: 'Grahamka z jajkiem sadzonym, szynką z indyka i rzodkiewką', note: 'Kolacja w 10 minut, gdy nie masz siły na krojenie kurczaka.', ing: [
 { name: 'Grahamka', g: 80, unit: '1 szt. (80 g)' },
 { name: 'Jaja kurze', g: 110, unit: '2 szt. M (110 g)' },
 { name: 'Szynka z piersi indyka', g: 85, unit: '85 g' },
 { name: 'Rzodkiewka', g: 80, unit: '5,5 szt. (80 g)' },
 { name: 'Oliwa z oliwek', g: 5, unit: '5 g' }
 ], steps: [
 'Podpiecz przekrojoną grahamkę 2 minuty na suchej patelni.',
 'Na oliwie usmaż jaja sadzone na małej mocy przez 3 minuty pod przykryciem.',
 'Ułóż szynkę i jaja w bułce; rzodkiewki schrup obok.'
 ]},
 { id: 87, meal: 'k', taste: 'savory', min: 15, name: 'Makaron penne na zimno z kurczakiem, pomidorem i jogurtem ziołowym', note: 'Do pracy spakuj pomidora osobno, żeby sos nie stał się wodnisty.', ing: [
 { name: 'Makaron penne suchy', g: 56, unit: '56 g' },
 { name: 'Pierś z kurczaka surowa', g: 145, unit: '145 g' },
 { name: 'Pomidor', g: 130, unit: '1 szt. (130 g)' },
 { name: 'Jogurt naturalny 2%', g: 65, unit: '65 g' },
 { name: 'Oliwa z oliwek', g: 11, unit: '11 g' }
 ], steps: [
 'Ugotuj penne al dente i przelej krótko zimną wodą.',
 'Usmaż kostkę kurczaka na 4 g oliwy przez 4 minuty z oregano.',
 'Jogurt wymieszaj z resztą oliwy, pieprzem i koperkiem; połącz z makaronem, mięsem i kostką pomidora.'
 ]},
 { id: 88, meal: 'k', taste: 'savory', min: 20, name: 'Twaróg z pieczoną papryką i bułką orkiszową', note: 'Pieczona papryka robi tu robotę sosu bez dokładania kalorii.', ing: [
 { name: 'Twaróg chudy', g: 165, unit: '165 g' },
 { name: 'Bułka orkiszowa', g: 80, unit: '1 szt. (80 g)' },
 { name: 'Papryka czerwona', g: 150, unit: '1 szt. (150 g)' },
 { name: 'Oliwa z oliwek', g: 10, unit: '10 g' }
 ], steps: [
 'Paski papryki wymieszaj z 4 g oliwy i piecz 14 minut w air fryerze (195 °C) albo 18 minut w piekarniku (210 °C).',
 'Twaróg rozgnieć z resztą oliwy, 2 łyżkami wody, wędzoną papryką i solą.',
 'Jedz z bułką orkiszową i ciepłą papryką.'
 ]},
 { id: 89, meal: 'k', taste: 'savory', min: 18, name: 'Indyk z cukinią, pomidorkami i ziemniakami z wody', note: 'Dobrze znosi odgrzewanie na drugi dzień — pomidorki puszczają akurat tyle soku, żeby ziemniaki nie były suche.', ing: [
 { name: 'Ziemniaki obrane surowe', g: 230, unit: '2,5 szt. (230 g)' },
 { name: 'Pierś z indyka surowa', g: 155, unit: '155 g' },
 { name: 'Cukinia', g: 140, unit: '140 g' },
 { name: 'Pomidorki koktajlowe', g: 120, unit: '120 g' },
 { name: 'Oliwa z oliwek', g: 13, unit: '13 g' }
 ], steps: [
 'Gotuj pokrojone ziemniaki w osolonym wrzątku przez 15–17 minut.',
 'Pokrój indyka w kostkę i smaż na oliwie przez 4 minuty.',
 'Dorzuć półplastry cukinii na 3 minuty, a na ostatnie 90 sekund połówki pomidorków i tymianek.'
 ]},
 { id: 90, meal: 'k', taste: 'savory', min: 12, name: 'Skyr z pieczarkami z patelni, szczypiorkiem i chlebem żytnim', note: 'Dzień bez mięsa i bez jaj — ciepłe pieczarki robią wrażenie konkretnej kolacji.', ing: [
 { name: 'Skyr naturalny', g: 200, unit: '200 g' },
 { name: 'Chleb żytni na zakwasie', g: 90, unit: '2 kromki (90 g)' },
 { name: 'Pieczarki', g: 180, unit: '180 g' },
 { name: 'Masło 82%', g: 5, unit: '5 g' },
 { name: 'Oliwa z oliwek', g: 11, unit: '11 g' }
 ], steps: [
 'Zrumień plastry pieczarek na maśle na dużej mocy przez 5 minut; posól i popieprz na końcu.',
 'Opiecz chleb żytni w tosterze albo na suchej patelni.',
 'Wymieszaj zimny skyr z oliwą, solą i szczypiorkiem; wyłóż na talerz, a ciepłe pieczarki połóż obok.'
 ]},

 { id: 91, meal: 's', taste: 'savory', min: 22, name: 'Muffiny jajeczne z cukinią, szynką z indyka i grahamką', note: 'Upiecz od razu 6 sztuk na 2 poranki — na zimno trzymają formę lepiej niż jajecznica.', ing: [
 { name: 'Jaja kurze', g: 110, unit: '2 szt. M (110 g)' },
 { name: 'Szynka z piersi indyka', g: 65, unit: '65 g' },
 { name: 'Cukinia', g: 110, unit: '110 g' },
 { name: 'Grahamka', g: 80, unit: '1 szt. (80 g)' },
 { name: 'Oliwa z oliwek', g: 1, unit: '1 g' }
 ], steps: [
 'Zetrzyj cukinię na grubych oczkach, posól lekko i odciśnij w dłoniach.',
 'Wymieszaj rozkłócone jaja z cukinią, kostką szynki, oregano i pieprzem; natłuść oliwą 3 foremki silikonowe.',
 'Piecz 14 minut w air fryerze (175 °C) albo 18 minut w piekarniku (190 °C); zjedz z grahamką.'
 ]},
 { id: 92, meal: 's', taste: 'sweet', min: 25, name: 'Serniczki pieczone z twarogu z malinami i migdałami', note: 'Bez płatków owsianych i bez stania przy patelni — po wystudzeniu kroi się jak mini sernik.', ing: [
 { name: 'Twaróg chudy', g: 180, unit: '180 g' },
 { name: 'Jaja kurze', g: 55, unit: '1 szt. M (55 g)' },
 { name: 'Mąka pszenna typ 500', g: 28, unit: '28 g' },
 { name: 'Maliny', g: 90, unit: '90 g' },
 { name: 'Migdały', g: 8, unit: '8 g' }
 ], steps: [
 'Zblenduj twaróg, jajo, mąkę, wanilię i szczyptę proszku do pieczenia na gęsty krem.',
 'Przełóż do kokilki wyłożonej papierem, wciśnij maliny i posyp posiekanymi migdałami.',
 'Piecz 16 minut w air fryerze (170 °C) albo 22 minuty w piekarniku (185 °C).'
 ]},
 { id: 93, meal: 's', taste: 'savory', min: 11, name: 'Bajgiel z indykiem z patelni, rukolą i sosem jogurtowo-musztardowym', note: 'Na ciepło działa jak kanapka z bistro, a bez jajek i wędliny.', ing: [
 { name: 'Bajgiel pszenny', g: 80, unit: '1 szt. (80 g)' },
 { name: 'Pierś z indyka surowa', g: 105, unit: '105 g' },
 { name: 'Jogurt naturalny 2%', g: 45, unit: '45 g' },
 { name: 'Musztarda stołowa', g: 10, unit: '10 g' },
 { name: 'Rukola', g: 35, unit: '35 g' },
 { name: 'Oliwa z oliwek', g: 10, unit: '10 g' }
 ], steps: [
 'Rozetnij indyka w cienki plaster, posól, popieprz i usmaż na 5 g oliwy po 2,5 minuty na stronę.',
 'Podpiecz przekrojony bajgiel 2 minuty miąższem do dołu na suchej patelni.',
 'Wymieszaj jogurt, musztardę i resztę oliwy; posmaruj bułkę, włóż indyka i rukolę.'
 ]},
 { id: 94, meal: 's', taste: 'sweet', min: 11, name: 'Grzanki francuskie z chleba tostowego ze skyrem i gruszką z patelni', note: 'Czerstwy chleb tostowy pije jajko równiej niż świeży i nie rwie się na łopatce.', ing: [
 { name: 'Chleb tostowy pełnoziarnisty', g: 60, unit: '2 kromki (60 g)' },
 { name: 'Jaja kurze', g: 55, unit: '1 szt. M (55 g)' },
 { name: 'Mleko 1,5%', g: 45, unit: '45 g' },
 { name: 'Skyr naturalny', g: 190, unit: '190 g' },
 { name: 'Gruszka', g: 105, unit: '1 szt. (105 g)' },
 { name: 'Masło 82%', g: 3, unit: '3 g' }
 ], steps: [
 'Roztrzep jajo z mlekiem i cynamonem; zamocz kromki krótko z obu stron, żeby nie rozmiękły.',
 'Smaż na maśle po 2 minuty na stronę; na ostatnie 90 sekund dorzuć obok plastry gruszki.',
 'Wyłóż zimny skyr i ciepłą gruszkę na grzanki.'
 ]},
 { id: 95, meal: 's', taste: 'savory', min: 13, name: 'Szakszuka pomidorowa z mozzarellą light i grahamką', note: 'Nie mieszaj passaty po wbiciu jaj — białka zetną się równo.', ing: [
 { name: 'Grahamka', g: 80, unit: '1 szt. (80 g)' },
 { name: 'Jaja kurze', g: 110, unit: '2 szt. M (110 g)' },
 { name: 'Passata pomidorowa', g: 150, unit: '150 g' },
 { name: 'Mozzarella light', g: 25, unit: '25 g' },
 { name: 'Oliwa z oliwek', g: 1, unit: '1 g' }
 ], steps: [
 'Odparuj passatę na oliwie z czosnkiem, oregano i kminem przez 3 minuty.',
 'Zrób wgłębienia na jaja, wbij je i przykryj na 4–5 minut na małej mocy.',
 'Na ostatnią minutę dorzuć porwaną mozzarellę; wyjadaj grahamką.'
 ]},
 { id: 96, meal: 'o', taste: 'savory', min: 19, name: 'Kurczak cytrynowo-tymiankowy z ziemniakami i kapustą pekińską z jogurtem', note: 'Jogurt z oliwą robi prosty dressing bez majonezu.', ing: [
 { name: 'Ziemniaki obrane surowe', g: 325, unit: '3,5 szt. (325 g)' },
 { name: 'Pierś z kurczaka surowa', g: 200, unit: '200 g' },
 { name: 'Kapusta pekińska', g: 160, unit: '160 g' },
 { name: 'Jogurt naturalny 2%', g: 65, unit: '65 g' },
 { name: 'Oliwa z oliwek', g: 15, unit: '15 g' }
 ], steps: [
 'Gotuj pokrojone ziemniaki w osolonym wrzątku przez 16–18 minut.',
 'Pokrój kurczaka w kostkę, posól i smaż na 10 g oliwy przez 4 minuty; na koniec dodaj tymianek i sok z cytryny.',
 'Poszatkowaną pekińską wymieszaj z jogurtem, resztą oliwy i pieprzem tuż przed jedzeniem.'
 ]},
 { id: 97, meal: 'o', taste: 'savory', min: 20, name: 'Klopsiki z indyka w passacie z ryżem jaśminowym i marchewką', note: 'Starta marchewka trzyma wilgoć w chudym indyku bez bułki tartej i jajka.', ing: [
 { name: 'Pierś z indyka surowa', g: 195, unit: '195 g' },
 { name: 'Ryż jaśminowy suchy', g: 76, unit: '76 g' },
 { name: 'Passata pomidorowa', g: 170, unit: '170 g' },
 { name: 'Marchewka', g: 90, unit: '1 szt. (90 g)' },
 { name: 'Oliwa z oliwek', g: 10, unit: '10 g' }
 ], steps: [
 'Posiekaj drobno albo zmiel indyka; wymieszaj z solą, majerankiem, startą marchewką i 2 łyżkami wody, uformuj 6 klopsików.',
 'Obsmaż klopsiki na oliwie po 2 minuty z dwóch stron, wlej passatę z czosnkiem i duś pod przykryciem 8 minut.',
 'W tym czasie ugotuj ryż pod przykryciem przez 12 minut.'
 ]},
 { id: 98, meal: 'o', taste: 'savory', min: 24, name: 'Zapiekanka z penne, kurczaka, brokuła i mozzarelli light', note: 'Kurczak dochodzi w piekarniku w parze z makaronu i nie wysycha jak przy podwójnym smażeniu.', ing: [
 { name: 'Makaron penne suchy', g: 78, unit: '78 g' },
 { name: 'Pierś z kurczaka surowa', g: 175, unit: '175 g' },
 { name: 'Brokuł', g: 160, unit: '160 g' },
 { name: 'Mozzarella light', g: 50, unit: '50 g' },
 { name: 'Oliwa z oliwek', g: 7, unit: '7 g' }
 ], steps: [
 'Gotuj penne krótko (2 minuty przed al dente), dorzucając różyczki brokuła na ostatnie 2 minuty; zostaw 60 ml wody.',
 'Wymieszaj w naczyniu żaroodpornym z surową drobną kostką kurczaka, oliwą, czosnkiem, solą i wodą z garnka.',
 'Przykryj porwaną mozzarellą i zapiekaj 14 minut w 200 °C (termoobieg).'
 ]},
 { id: 99, meal: 'o', taste: 'savory', min: 16, name: 'Gnocchi z kurczakiem, szpinakiem i mozzarellą light', note: 'Jedna patelnia, zero gotowania wody.', ing: [
 { name: 'Gnocchi ziemniaczane (świeże)', g: 175, unit: '175 g' },
 { name: 'Pierś z kurczaka surowa', g: 180, unit: '180 g' },
 { name: 'Szpinak świeży', g: 110, unit: '110 g' },
 { name: 'Mozzarella light', g: 50, unit: '50 g' },
 { name: 'Oliwa z oliwek', g: 8, unit: '8 g' }
 ], steps: [
 'Obsmaż kostkę kurczaka na 4 g oliwy przez 4 minuty i przełóż na talerz.',
 'Wrzuć surowe gnocchi na resztę oliwy i smaż 5 minut do zrumienienia.',
 'Dorzuć szpinak, czosnek i 2 łyżki wody na minutę; zdejmij z ognia, włóż kurczaka i porwaną mozzarellę.'
 ]},
 { id: 100, meal: 'o', taste: 'savory', min: 18, name: 'Ryż parboiled z indykiem, papryką i ogórkiem kiszonym', note: 'Ciepły ogórek kiszony robi kwaśny kontrapunkt bez sosu.', ing: [
 { name: 'Ryż parboiled suchy', g: 76, unit: '76 g' },
 { name: 'Pierś z indyka surowa', g: 200, unit: '200 g' },
 { name: 'Papryka czerwona', g: 140, unit: '1 szt. (140 g)' },
 { name: 'Ogórek kiszony', g: 120, unit: '2 szt. (120 g)' },
 { name: 'Olej z awokado rafinowany', g: 14, unit: '14 g' }
 ], steps: [
 'Gotuj ryż parboiled pod przykryciem przez 14 minut.',
 'Pokrój indyka w kostkę i paprykę w paski; smaż na oleju z awokado rafinowanym na dużej mocy przez 5 minut.',
 'Pod koniec dorzuć kostkę ogórka kiszonego, majeranek i pieprz — tylko podgrzej 45 sekund.'
 ]},
 { id: 101, meal: 'k', taste: 'savory', min: 26, name: 'Cukinia faszerowana kurczakiem, passatą i parmezanem z bułką orkiszową', note: 'Wydrążenie zajmuje minutę, a cukinia nie oddaje tyle wody co w plackach.', ing: [
 { name: 'Cukinia', g: 220, unit: '220 g' },
 { name: 'Pierś z kurczaka surowa', g: 145, unit: '145 g' },
 { name: 'Passata pomidorowa', g: 100, unit: '100 g' },
 { name: 'Parmezan', g: 14, unit: '14 g' },
 { name: 'Bułka orkiszowa', g: 70, unit: '1 szt. (70 g)' },
 { name: 'Oliwa z oliwek', g: 6, unit: '6 g' }
 ], steps: [
 'Przekrój cukinię wzdłuż, wydrąż łyżeczką środek i posól lekko.',
 'Posiekany miąższ i drobną kostkę kurczaka przesmaż na oliwie 4 minuty, wlej passatę z oregano na 2 minuty.',
 'Nałóż farsz w łódki, posyp parmezanem i piecz 14 minut w air fryerze (185 °C) albo 18 minut w piekarniku (200 °C); bułką zbierz sos.'
 ]},
 { id: 102, meal: 'k', taste: 'savory', min: 18, name: 'Kapusta pekińska z patelni z indykiem, jabłkiem i ziemniakami', note: 'Ciepła pekińska z jabłkiem zachowuje się jak szybka, lekka wersja duszonej kapusty bez zasmażki.', ing: [
 { name: 'Ziemniaki obrane surowe', g: 210, unit: '2,5 szt. (210 g)' },
 { name: 'Pierś z indyka surowa', g: 150, unit: '150 g' },
 { name: 'Kapusta pekińska', g: 160, unit: '160 g' },
 { name: 'Jabłko', g: 90, unit: '0,5 szt. (90 g)' },
 { name: 'Oliwa z oliwek', g: 12, unit: '12 g' }
 ], steps: [
 'Gotuj pokrojone ziemniaki w osolonym wrzątku przez 15–17 minut.',
 'Usmaż kostkę indyka na 6 g oliwy przez 4 minuty z majerankiem.',
 'Dorzuć grubo krojoną pekińską, kostkę kwaśnego jabłka i resztę oliwy na 3 minuty — ma zostać chrupiąca.'
 ]},
 { id: 103, meal: 'k', taste: 'savory', min: 20, name: 'Kopytka z gnocchi zapiekane z szynką z kurczaka i passatą', note: 'Bez krojenia surowego mięsa i bez brudnej patelni — wszystko robi się w jednym naczyniu.', ing: [
 { name: 'Gnocchi ziemniaczane (świeże)', g: 145, unit: '145 g' },
 { name: 'Szynka z piersi kurczaka', g: 110, unit: '110 g' },
 { name: 'Passata pomidorowa', g: 130, unit: '130 g' },
 { name: 'Mozzarella light', g: 45, unit: '45 g' },
 { name: 'Oliwa z oliwek', g: 4, unit: '4 g' }
 ], steps: [
 'Wymieszaj w kokilce surowe gnocchi, paski szynki, passatę, oliwę, bazylię i 2 łyżki wody.',
 'Porwij mozzarellę na wierzch.',
 'Zapiekaj 13 minut w air fryerze (185 °C) albo 17 minut w piekarniku (200 °C).'
 ]},
 { id: 104, meal: 'k', taste: 'savory', min: 18, name: 'Ziemniaki z patelni z jajkiem sadzonym, pieczarkami i koperkiem', note: 'Dzień bez mięsa. Jeśli masz ugotowane ziemniaki z obiadu, całość zajmuje 8 minut.', ing: [
 { name: 'Ziemniaki obrane surowe', g: 280, unit: '3 szt. (280 g)' },
 { name: 'Jaja kurze', g: 110, unit: '2 szt. M (110 g)' },
 { name: 'Pieczarki', g: 160, unit: '160 g' },
 { name: 'Olej z awokado rafinowany', g: 11, unit: '11 g' }
 ], steps: [
 'Pokrój ziemniaki w kostkę 1,5 cm i smaż pod przykryciem na 7 g oleju z awokado rafinowanego przez 9 minut, mieszając dwa razy.',
 'Dorzuć plastry pieczarek i resztę oleju na 5 minut bez pokrywki; posól na końcu.',
 'Zrób wgłębienia na jaja, wbij je i przykryj na 3,5 minuty; posyp koperkiem.'
 ]},
 { id: 105, meal: 'k', taste: 'savory', min: 19, name: 'Skyr z pieczoną cukinią, pomidorkami i bułką orkiszową', note: 'Bez mięsa i bez jaj — ciepłe warzywa z piekarnika przełamują chłodny dip.', ing: [
 { name: 'Skyr naturalny', g: 195, unit: '195 g' },
 { name: 'Bułka orkiszowa', g: 80, unit: '1 szt. (80 g)' },
 { name: 'Cukinia', g: 160, unit: '160 g' },
 { name: 'Pomidorki koktajlowe', g: 120, unit: '120 g' },
 { name: 'Oliwa z oliwek', g: 14, unit: '14 g' }
 ], steps: [
 'Wymieszaj półplastry cukinii i pomidorki z 6 g oliwy, solą i oregano; piecz 12 minut w air fryerze (195 °C) albo 16 minut w piekarniku (210 °C).',
 'Wymieszaj zimny skyr z resztą oliwy, czosnkiem i koperkiem.',
 'Wyłóż skyr na talerz, obok ciepłe warzywa i bułkę orkiszową.'
 ]},
 { id: 106, meal: 'k', taste: 'sweet', min: 5, name: 'Kubkowe ciasto brownie z mikrofali + zimny skyr', note: 'Ciepłe ciasto + masło dają prawdziwy zapach wypieku. Przeciągniesz o 20 sekund i wyjdzie guma — lepiej niedopiec niż wysuszyć.', ing: [
 { name: 'Mąka pszenna typ 500', g: 42, unit: '42 g' },
 { name: 'Jaja kurze', g: 55, unit: '1 szt. M (55 g)' },
 { name: 'Mleko 1,5%', g: 55, unit: '55 g' },
 { name: 'Kakao naturalne', g: 12, unit: '12 g' },
 { name: 'Masło 82%', g: 14, unit: '14 g' },
 { name: 'Skyr naturalny', g: 190, unit: '190 g' }
 ], steps: [
 'Rozpuść masło w dużym kubku (15 sekund w mikrofali), wymieszaj z mlekiem, jajem, słodzikiem, wanilią i szczyptą soli.',
 'Wsyp mąkę, kakao i 1/4 łyżeczki proszku do pieczenia; wymieszaj tylko do zniknięcia grudek.',
 'Wstaw na 60–75 sekund (ok. 800 W) — środek ma zostać lekko wilgotny, nie gąbczasty. Jedz z zimnym skyrem obok, nie mieszając w papkę.'
 ]},
 { id: 107, meal: 'k', taste: 'sweet', min: 7, name: 'Ciepły banan w polewie kakaowej na chrupkim toście ze skyrem', note: 'Skyr robi tu tylko za chłodne tło jak bita śmietana — czekoladę czujesz z masła, kakao i ciepłego banana.', ing: [
 { name: 'Chleb tostowy pełnoziarnisty', g: 65, unit: '65 g' },
 { name: 'Banan', g: 115, unit: '115 g' },
 { name: 'Skyr naturalny', g: 180, unit: '180 g' },
 { name: 'Kakao naturalne', g: 10, unit: '10 g' },
 { name: 'Masło 82%', g: 13, unit: '13 g' }
 ], steps: [
 'Opiecz tosty na bardzo chrupko.',
 'Na małym ogniu rozpuść masło, zdejmij patelnię z palnika i wmieszaj kakao, słodzik, szczyptę soli oraz 2 łyżki wody — wyjdzie błyszcząca polewa. Nie smaż kakao, bo zgorzknieje.',
 'Wrzuć plastry dojrzałego banana na 90 sekund, żeby się oblepiły; wyłóż na tosty posmarowane zimnym skyrem.'
 ]},
 { id: 108, meal: 'k', taste: 'sweet', min: 8, name: 'Gorąca owsianka „kakao z mlekiem” + prażone orzechy i maliny', note: 'Kakao gotuje się w mleku, więc smakuje jak kubek gorącej czekolady z dzieciństwa, a nie kwaśny jogurt z proszkiem.', ing: [
 { name: 'Płatki owsiane górskie', g: 42, unit: '42 g' },
 { name: 'Mleko 1,5%', g: 220, unit: '220 g' },
 { name: 'Kakao naturalne', g: 11, unit: '11 g' },
 { name: 'Orzechy włoskie', g: 14, unit: '14 g' },
 { name: 'Maliny', g: 65, unit: '65 g' },
 { name: 'Skyr naturalny', g: 145, unit: '145 g' }
 ], steps: [
 'Gotuj płatki w mleku z kakao, słodzikiem, wanilią i szczyptą soli przez 5 minut — ma wyjść jak gęste kakao, nie klej.',
 'Na suchej patelni podpraż posiekane orzechy 2–3 minuty.',
 'Przelej do miski, na wierzch wrzuć orzechy i maliny, a zimny skyr połóż z boku na jedną łyżkę, nie mieszaj w całość.'
 ]},
 { id: 109, meal: 'o', taste: 'savory', min: 15, name: 'Fit Carbonara z szynką z piersi kurczaka', note: 'Skyr stabilizuje sos jajeczno-serowy, dzięki czemu łatwiej uzyskać kremową konsystencję bez jajecznicy.', ing: [
 { name: 'Makaron spaghetti suchy', g: 70, unit: '70 g' },
 { name: 'Szynka z piersi kurczaka', g: 80, unit: '80 g' },
 { name: 'Jaja kurze', g: 55, unit: '1 szt. M (55 g)' },
 { name: 'Parmezan', g: 15, unit: '15 g' },
 { name: 'Skyr naturalny', g: 25, unit: '25 g' },
 { name: 'Masło 82%', g: 5, unit: '5 g' }
 ], steps: [
 'Ugotuj makaron spaghetti al dente w osolonej wodzie, zachowując ok. 100–120 ml wody z gotowania.',
 'Roztrzep jajko, starty parmezan, skyr oraz sporo świeżo mielonego czarnego pieprzu i szczyptę soli.',
 'Pokrój szynkę w paski lub kostkę i podsmaż krótko na maśle; zdejmij patelnię z ognia, dorzuć gorący makaron, część wody z gotowania oraz masę jajeczno-serową i energicznie wymieszaj do uzyskania kremowego sosu.'
 ]},
 { id: 110, meal: 'o', taste: 'savory', min: 18, name: 'Fit Mac and Cheese', note: 'Połączenie sera żółtego, mozzarelli light i parmezanu ze skyrem daje gęsty, serowy sos bez zbędnego tłuszczu.', ing: [
 { name: 'Makaron kolanka suchy', g: 65, unit: '65 g' },
 { name: 'Mleko 1,5%', g: 120, unit: '120 g' },
 { name: 'Ser żółty', g: 20, unit: '20 g' },
 { name: 'Mozzarella light', g: 30, unit: '30 g' },
 { name: 'Parmezan', g: 10, unit: '10 g' },
 { name: 'Skyr naturalny', g: 45, unit: '45 g' },
 { name: 'Masło 82%', g: 4, unit: '4 g' },
 { name: 'Mąka pszenna typ 500', g: 5, unit: '5 g' },
 { name: 'Musztarda stołowa', g: 5, unit: '5 g' }
 ], steps: [
 'Ugotuj makaron kolanka al dente w osolonej wodzie i odcedź.',
 'W rondelku rozpuść masło, wsyp mąkę i mieszaj przez chwilę, po czym wlej mleko 1,5% i musztardę, gotując do lekkiego zgęstnienia.',
 'Zdejmij z ognia, wmieszaj starty ser żółty, mozzarellę light, parmezan oraz skyr i przyprawy (sól, pieprz, szczypta gałki muszkatołowej), a następnie połącz z makaronem.'
 ]},
 { id: 111, meal: 'k', taste: 'savory', min: 16, name: 'Fit Sałatka Cezar z kurczakiem, parmezanem i chrupiącymi grzankami żytnimi', note: 'Jeśli bierzesz sałatkę do pudełka, zapakuj grzanki i sos osobno — kapusta pekińska oraz sałata lodowa nie puszczą wody i zachowają chrupkość przez kilka godzin.', ing: [
 { name: 'Pierś z kurczaka surowa', g: 150, unit: '150 g' },
 { name: 'Chleb żytni na zakwasie', g: 60, unit: '1,5 kromki (60 g)' },
 { name: 'Kapusta pekińska', g: 140, unit: '140 g' },
 { name: 'Pomidorki koktajlowe', g: 100, unit: '100 g' },
 { name: 'Parmezan', g: 12, unit: '12 g' },
 { name: 'Jogurt naturalny 2%', g: 40, unit: '40 g' },
 { name: 'Musztarda stołowa', g: 5, unit: '5 g' },
 { name: 'Oliwa z oliwek', g: 6, unit: '6 g' }
 ], steps: [
 'Pokrój pierś z kurczaka (lub indyka) w paski, dopraw solą, pieprzem, czosnkiem granulowanym oraz słodką papryką i usmaż na połowie oliwy po 2,5–3 minuty z każdej strony.',
 'Pokrój chleb żytni w kostkę, skrop resztą oliwy i podpraż na patelni przez 3–4 minuty lub w air fryerze (5 min w 180 °C), aż grzanki będą chrupiące.',
 'Wymieszaj jogurt naturalny 2% (lub skyr), musztardę, połowę startego parmezanu, szczyptę czosnku, pieprz oraz łyżeczkę soku z cytryny na gęsty sos Cezar.',
 'Poszatkuj grubo kapustę pekińską, dodaj pokrojone pomidorki, wymieszaj z sosem, a na wierzch ułóż kurczaka, grzanki i resztę sera.'
 ]},
 { id: 112, meal: 'k', taste: 'savory', min: 12, name: 'Sałatka z kurczakiem w ziołach, czerwoną papryką, rukolą, mozzarellą light i orzechami włoskimi', note: 'Ciepły kurczak lekko nadtapia mozzarellę light, dzięki czemu zastępuje ciężki dressing.', ing: [
 { name: 'Pierś z kurczaka surowa', g: 110, unit: '110 g' },
 { name: 'Grahamka', g: 80, unit: '1 szt. (80 g)' },
 { name: 'Pomidorki koktajlowe', g: 100, unit: '100 g' },
 { name: 'Papryka czerwona', g: 60, unit: '60 g' },
 { name: 'Rukola', g: 40, unit: '40 g' },
 { name: 'Mozzarella light', g: 25, unit: '25 g' },
 { name: 'Orzechy włoskie', g: 4, unit: '4 g' },
 { name: 'Oliwa z oliwek', g: 3, unit: '3 g' }
 ], steps: [
 'Pokrój kurczaka w kostkę, natrzyj solą, pieprzem, oregano i tymiankiem, po czym usmaż na oliwie przez 4–5 minut.',
 'Przekrój pomidorki koktajlowe na połówki, paprykę pokrój w drobną kostkę lub paski, a mozzarellę light porwij albo pokrój w kostkę.',
 'Wyłóż rukolę na talerz, ułóż ciepłego kurczaka, warzywa, ser oraz posiekane orzechy; skrop całość sokiem z cytryny (albo odrobiną octu balsamicznego) i dopraw świeżo mielonym pieprzem.',
 'Podawaj z podpieczoną na chrupko grahamką.'
 ]},
 { id: 113, meal: 'k', taste: 'savory', min: 11, name: 'Zielona sałatka ze szpinakiem, jajkiem na półtwardo, ogórkiem, mozzarellą light i prażonymi pestkami dyni', note: 'Uprażenie pestek lub płatków migdałów na suchej patelni wydobywa ich aromat i dodaje chrupkości bez generowania resztek w lodówce.', ing: [
 { name: 'Jaja kurze', g: 110, unit: '2 szt. M (110 g)' },
 { name: 'Szpinak świeży', g: 70, unit: '70 g' },
 { name: 'Ogórek zielony', g: 120, unit: '120 g' },
 { name: 'Mozzarella light', g: 35, unit: '35 g' },
 { name: 'Chleb żytni na zakwasie', g: 45, unit: '1 kromka (45 g)' },
 { name: 'Pestki dyni', g: 10, unit: '10 g' },
 { name: 'Jogurt naturalny 2%', g: 40, unit: '40 g' },
 { name: 'Musztarda stołowa', g: 8, unit: '8 g' },
 { name: 'Oliwa z oliwek', g: 2, unit: '2 g' }
 ], steps: [
 'Ugotuj jaja na półtwardo (6,5 minuty od wrzątku), przelej zimną wodą, obierz i przekrój na ćwiartki.',
 'W tym czasie podpraż pestki dyni (lub słonecznika / płatki migdałów) na suchej, rozgrzanej patelni przez 1,5–2 minuty, aż lekko się zrumienią.',
 'Wymieszaj jogurt naturalny 2% (lub skyr), musztardę, oliwę z oliwek, posiekany koperek, sól, pieprz oraz odrobinę soku z cytryny na lekki sos koperkowo-musztardowy.',
 'Wyłóż świeży szpinak na talerz, dodaj pokrojonego w półplasterki ogórka zielonego, porwaną mozzarellę light oraz ćwiartki jajek.',
 'Polej całość sosem, posyp prażonymi pestkami i podawaj z kromką podpieczonego chleba żytniego na zakwasie.'
 ]}, { id: 114, meal: 'o', taste: 'savory', min: 10, name: 'Buldak Carbonara', note: 'Gęsty, różowo-pomarańczowy sos łączy ostry smak gochujang z kremową bazą z mleka, mleka w proszku i serów — kluczem do aksamitnej konsystencji jest mały ogień i gorąca woda z gotowania makaronu. Porcja 1600 kcal: ~572 kcal (B: 26 g, W: 76 g, T: 18 g).', ing: [
 { name: 'Makaron ramen suchy (niesmażony)', g: 75, unit: '75 g' },
 { name: 'Pasta gochujang', g: 25, unit: '1,5 łyżki (25 g)' },
 { name: 'Erytrytol', g: 10, unit: '1 łyżka (10 g)' },
 { name: 'Sos sojowy', g: 5, unit: '1 łyżeczka (5 ml)' },
 { name: 'Olej sezamowy prażony', g: 4, unit: '1 mała łyżeczka (4 g)' },
 { name: 'Mleko 1,5%', g: 60, unit: '60 ml' },
 { name: 'Mleko w proszku odtłuszczone', g: 10, unit: '10 g' },
 { name: 'Serek śmietankowy light', g: 25, unit: '25 g' },
 { name: 'Ser topiony cheddar', g: 20, unit: '1 plasterek (20 g)' },
 { name: 'Parmezan', g: 15, unit: '15 g' }
 ], steps: [
 'Ugotuj makaron al dente w lekko osolonej wodzie. Przed odcedzeniem odlej 1/3 szklanki gorącej wody z gotowania.',
 'Wymieszaj sos ostry (czerwona saszetka): w małej miseczce połącz pastę gochujang, erytrytol, sos sojowy, olej sezamowy prażony, 1/2 łyżeczki czosnku granulowanego, 1/2 łyżeczki cebuli granulowanej, 1/2 łyżeczki przyprawy do rosołu (drobiowej), 1/2–1 łyżeczkę płatków chili lub gochugaru (+ szczypta cayenne dla większej ostrości), szczyptę MSG (glutaminianu sodu) i czarnego pieprzu.',
 'Zrób kremową bazę (biała saszetka): na patelni na małym ogniu rozpuść mleko w proszku odtłuszczone w zwykłym mleku, dodaj serek śmietankowy light oraz 2–3 łyżki gorącej wody z makaronu. Mieszaj do uzyskania gładkiej konsystencji.',
 'Połącz sosy: wlej ostry sos z miseczki, dorzuć plasterek cheddara i starty parmezan. Mieszaj energicznie na małym ogniu (nie gotuj mocno), aż sos stanie się różowo-pomarańczowy, aksamitny i błyszczący.',
 'Wykończ danie: wrzuć makaron na patelnię i mieszaj przez ok. 1 minutę, aż sos dokładnie obklei każdą nitkę (w razie potrzeby dolej łyżkę wody z gotowania). Przełóż do miski i posyp 1/4 łyżeczki suszonej pietruszki.'
 ]},
 { id: 115, meal: 'o', taste: 'savory', min: 25, name: 'Pizza po polsku fit z szynką, serem, oliwkami i kukurydzą', note: 'Ciasto na skyrze i mące nie potrzebuje drożdży ani wyrastania — rośnie dzięki proszkowi do pieczenia. Łyżka ketchupu w sosie daje ten słodko-kwaśny smak klasycznej polskiej pizzy, a osobny fit sos czosnkowy z jogurtu świetnie pasuje do maczania brzegów. Piecz w maksymalnie rozgrzanym piekarniku na gorącej blasze, wtedy spód wychodzi chrupiący.', ing: [
 { name: 'Mąka pszenna typ 500', g: 80, unit: '80 g' },
 { name: 'Skyr naturalny', g: 80, unit: '80 g' },
 { name: 'Passata pomidorowa', g: 60, unit: '60 g (ok. 4 łyżki)' },
 { name: 'Ketchup łagodny', g: 15, unit: '1 łyżka (15 g)' },
 { name: 'Szynka z piersi kurczaka', g: 70, unit: '70 g (ok. 3 plasterki)' },
 { name: 'Mozzarella light', g: 60, unit: '60 g' },
 { name: 'Ser żółty', g: 13, unit: '13 g' },
 { name: 'Oliwki zielone bez pestek (odsączone)', g: 20, unit: '20 g (ok. 5 oliwek)' },
 { name: 'Kukurydza z puszki (odsączona)', g: 40, unit: '40 g (3 łyżki)' },
 { name: 'Jogurt naturalny 2%', g: 40, unit: '40 g (2 łyżki)', label: 'do sosu czosnkowego (podawany osobno)' }
 ], steps: [
 'Rozgrzej piekarnik do maksymalnej temperatury (ok. 230–250°C, góra-dół) razem z blachą ustawioną na środku.',
 'Wymieszaj mąkę z 1/2 łyżeczki proszku do pieczenia i szczyptą soli, dodaj skyr i zagnieć gładkie ciasto (ok. 2 minuty). Jeśli się klei, podsyp odrobiną mąki.',
 'Rozwałkuj ciasto na cienki placek (ok. 4–5 mm) bezpośrednio na papierze do pieczenia.',
 'Wymieszaj passatę z ketchupem, 1/2 łyżeczki oregano, szczyptą czosnku granulowanego i pieprzem. Rozsmaruj sos na cieście, zostawiając 1 cm brzegu.',
 'Sos czosnkowy (osobno): wymieszaj jogurt z 1 przeciśniętym ząbkiem czosnku, łyżeczką posiekanego koperku lub natki, kilkoma kroplami soku z cytryny, solą i pieprzem. Odstaw do lodówki do podania.',
 'Posyp połową startego sera (mozzarella i ser żółty), rozłóż pokrojoną szynkę, oliwki i kukurydzę, a na wierzch dodaj resztę sera.',
 'Zsuń placek razem z papierem na gorącą blachę i piecz 12–14 minut, aż brzegi się zarumienią, a ser zacznie bąbelkować. Odstaw na 2 minuty, pokrój i posyp oregano. Podawaj z zimnym sosem czosnkowym do maczania.'
 ]},
 { id: 116, meal: 'k', taste: 'sweet', min: 8, name: 'Czekoladowy krem fit Nutella z bananem na chrupiących grzankach', note: 'Skyr z kakao i pastą z prażonych orzechów laskowych daje gęsty, lśniący krem o smaku Nutelli — za to z dużą ilością białka i bez dodatku cukru i oleju palmowego. Użyj pasty ze 100% orzechów laskowych; im dłużej ucierasz krem, tym bardziej jest puszysty.', ing: [
 { name: 'Chleb tostowy pełnoziarnisty', g: 60, unit: '2 kromki (60 g)' },
 { name: 'Skyr naturalny', g: 180, unit: '180 g' },
 { name: 'Kakao naturalne', g: 12, unit: '12 g' },
 { name: 'Pasta z orzechów laskowych 100%', g: 16, unit: '1 łyżka (16 g)' },
 { name: 'Erytrytol', g: 10, unit: '1 łyżka (10 g)' },
 { name: 'Mleko 1,5%', g: 30, unit: '30 ml' },
 { name: 'Banan', g: 100, unit: '1 szt. (100 g)' }
 ], steps: [
 'Opiecz kromki chleba w tosterze lub na suchej patelni, aż będą chrupiące.',
 'W miseczce utrzyj skyr z kakao, pastą z orzechów laskowych i erytrytolem. Dolej mleko i mieszaj widelcem (albo miksuj) 1–2 minuty, aż krem będzie gładki i błyszczący. Dopraw szczyptą soli.',
 'Odstaw krem na 5 minut do lodówki, żeby zgęstniał.',
 'Posmaruj grzanki kremem, na wierzchu ułóż plasterki banana, a resztę kremu podaj obok do maczania.'
 ]},
 { id: 117, meal: 'o', taste: 'savory', min: 35, name: 'Wysokobiałkowa pizza na serku wiejskim z szynką i mozzarellą', note: 'Spód bez drożdży i bez długiego wyrastania: serek wiejski zblendowany z jajkiem i mąką tworzy gładką masę, która po upieczeniu robi się zwarta i lekko chrupiąca. Zblenduj ją naprawdę dokładnie, bo grudki serka puszczają wodę. Jedna pizza ma ok. 56 g białka. Szynkę z indyka możesz zamienić na kurczaka albo pepperoni, a mozzarellę na wersję light lub fetę (przycisk „Zamień”). Wzorowane na przepisie z centrumrespo.pl, z dodatkowym krótkim dopiekaniem, żeby ser się rozpuścił.', ing: [
 { name: 'Serek wiejski naturalny', g: 200, unit: '200 g (1 opakowanie)' },
 { name: 'Jaja kurze', g: 55, unit: '1 szt. M (55 g)' },
 { name: 'Mąka pszenna typ 500', g: 50, unit: '50 g (ok. 4 łyżki)' },
 { name: 'Passata pomidorowa', g: 50, unit: '50 g (ok. 3 łyżki)' },
 { name: 'Szynka z piersi indyka', g: 60, unit: '60 g (ok. 4 plasterki)' },
 { name: 'Mozzarella', g: 50, unit: '50 g (ok. 4 plasterki)' }
 ], steps: [
 'Rozgrzej piekarnik do 200°C (góra-dół) i wyłóż blachę papierem do pieczenia.',
 'W misce połącz serek wiejski, jajko, mąkę, 1 łyżeczkę oregano i szczyptę pieprzu, a następnie zblenduj na jednolitą, gładką masę (ok. 1 minuta).',
 'Wyłóż masę na papier i rozprowadź łyżką w okrąg o grubości 0,5–1 cm (średnica ok. 22–24 cm).',
 'Piecz bez przykrycia ok. 15 minut, aż brzegi się zarumienią, a spód będzie zwarty i suchy w dotyku.',
 'Wyjmij spód i odstaw na 5 minut, żeby lekko przestygł i nabrał stabilniejszej konsystencji.',
 'Posmaruj spód passatą, ułóż plastry szynki i mozzarelli, po czym wstaw na 5 minut do piekarnika, aż ser się rozpuści.',
 'Udekoruj garścią świeżej bazylii, pokrój i podawaj od razu.'
 ]} ];

 const BY_ID = new Map(RECIPES.map(r => [r.id, r]));

 // Numer wyświetlany: osobna, ciągła numeracja w każdej kategorii (Śniadanie 1, 2, 3... Obiad 1, 2, 3...).
 // Wewnętrzne ID przepisów zostają bez zmian, dzięki temu zapisane plany i ulubione nadal działają.
 const DISPLAY_NUM = new Map();
 (() => {
 const counters = { s: 0, o: 0, k: 0 };
 RECIPES.slice().sort((a, b) => a.id - b.id).forEach(r => {
 counters[r.meal] = (counters[r.meal] || 0) + 1;
 DISPLAY_NUM.set(r.id, counters[r.meal]);
 });
 })();
 const MEAL_SHORT = { s: 'Śn.', o: 'Ob.', k: 'Kol.' };
 function numOf(rec) { return DISPLAY_NUM.get(rec.id) || rec.id; }
 function shortRef(rec) { return `${MEAL_SHORT[rec.meal] || ''} ${numOf(rec)}`.trim(); }

 const SHARED_PORTION_GUIDE = {"1":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowana owsianka z jabłkiem",385,525,910,"płatki puchną ~2,5× w płynie"],["Skyr naturalny (na wierzch)",150,207,357,"bez obróbki (1:1)"]],"tip":"Ugotowaną owsiankę z jabłkiem podziel wagowo w proporcji 42% : 58% (ok. 3 : 4), a na wierzch nałóż odważony skyr (150 g i 207 g) i posyp posiekanymi orzechami włoskimi (4 g i 6 g)."},"2":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Gotowy omlet / jajecznica z patelni",225,262,487,"odparowuje ~12–15% wody"],["Chleb żytni na zakwasie",90,135,225,"bez obróbki (1:1)"]],"tip":"Gotowy omlet lub jajecznicę podziel na patelni w proporcji 42% : 58% (ok. 3 : 4 — odetnij ok. 3/7 i 4/7 całości), a pieczywo/skyr odważ z tabeli."},"3":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Składniki na kanapki (na zimno)",270,372,642,"brak obróbki — gramatury 1:1"]],"tip":"Składniki nie zmieniają masy podczas przygotowania — odważaj bezpośrednio z kolumn 1600 i 2200 (twarożek wymieszaj w miseczce i podziel 42% : 58%)."},"4":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Składniki na kanapki (na zimno)",367,484,851,"brak obróbki — gramatury 1:1"]],"tip":"Składniki nie zmieniają masy podczas przygotowania — odważaj bezpośrednio z kolumn 1600 i 2200 (twarożek wymieszaj w miseczce i podziel 42% : 58%)."},"5":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Cała porcja w miseczce (na zimno)",356,491,847,"brak obróbki cieplnej — waga 1:1"]],"tip":"Danie bez gotowania (składniki nie zmieniają masy) — najprościej odważać każdy składnik bezpośrednio do dwóch osobnych miseczek według kolumn 1600 i 2200."},"6":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany ryż (puchnie ~2,65×)",205,285,490,"z 185 g suchego ryżu"],["Kurczak po obróbce",155,215,370,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (brokuł)",150,210,360,"po obróbce / przygotowaniu"]],"tip":"Ryż po ugotowaniu zwiększa wagę ok. 2,65× (do ok. 490 g), a mięso zmniejsza się o ~24%. Nakładaj osobno ryż (205 g vs 285 g) i mięso z dodatkami w proporcji 42% : 58%."},"7":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ziemniaki po ugotowaniu",305,420,725,"waga niemal jak surowe"],["Indyk po obróbce",150,210,360,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (marchewka)",95,130,225,"po obróbce / przygotowaniu"]],"tip":"Ziemniaki z wody mają niemal taką samą wagę jak surowe (~98%), natomiast mięso traci ~24% wody. Rozdziel oba składniki w proporcji 42% : 58%."},"8":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany makaron (puchnie ~2,3×)",185,255,440,"z 190 g suchego makaronu"],["Kurczak po obróbce",150,205,355,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (passata)",135,185,320,"po obróbce / przygotowaniu"]],"tip":"Makaron po ugotowaniu waży ~2,3× więcej (ok. 440 g), a mięso ~24% mniej. Po wymieszaniu wszystkiego w garnku/na patelni (ok. 1115 g) podziel całość 42% : 58% (ok. 3 : 4)."},"9":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany ryż (puchnie ~2,65×)",205,285,490,"z 185 g suchego ryżu"],["Indyk po obróbce",150,210,360,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (cukinia)",130,175,305,"po obróbce / przygotowaniu"]],"tip":"Ryż po ugotowaniu zwiększa wagę ok. 2,65× (do ok. 490 g), a mięso zmniejsza się o ~24%. Nakładaj osobno ryż (205 g vs 285 g) i mięso z dodatkami w proporcji 42% : 58%."},"10":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany makaron (puchnie ~2,3×)",185,255,440,"z 190 g suchego makaronu"],["Kurczak po obróbce",150,205,355,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (pieczarki)",110,150,260,"po obróbce / przygotowaniu"]],"tip":"Makaron po ugotowaniu waży ~2,3× więcej (ok. 440 g), a mięso ~24% mniej. Po wymieszaniu wszystkiego w garnku/na patelni (ok. 1055 g) podziel całość 42% : 58% (ok. 3 : 4)."},"11":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Tortilla pszenna pełnoziarnista",62,62,124,"po 1 całym placku na osobę"],["Kurczak po usmażeniu",120,160,280,"traci ~24% wody"],["Pomidor + sos jogurtowy",200,274,474,"dodatki na zimno (1:1)"]],"tip":"Usmażonego kurczaka podziel wagowo 42% : 58% (120 g i 160 g), a każdej osobie daj po 1 całym placku tortilli (po 62 g)."},"12":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Składniki na kanapki (na zimno)",382,535,917,"brak obróbki — gramatury 1:1"]],"tip":"Składniki nie zmieniają masy podczas przygotowania — odważaj bezpośrednio z kolumn 1600 i 2200 (twarożek wymieszaj w miseczce i podziel 42% : 58%)."},"13":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Gotowy omlet / jajecznica z patelni",255,355,610,"odparowuje ~12–15% wody"],["Grahamka",80,110,190,"bez obróbki (1:1)"]],"tip":"Gotowy omlet lub jajecznicę podziel na patelni w proporcji 42% : 58% (ok. 3 : 4 — odetnij ok. 3/7 i 4/7 całości), a pieczywo/skyr odważ z tabeli."},"14":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany ryż (puchnie ~2,65×)",155,210,365,"z 137 g suchego ryżu"],["Indyk po obróbce",120,165,285,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (cukinia)",120,165,285,"po obróbce / przygotowaniu"]],"tip":"Ryż po ugotowaniu zwiększa wagę ok. 2,65× (do ok. 365 g), a mięso zmniejsza się o ~24%. Nakładaj osobno ryż (155 g vs 210 g) i mięso z dodatkami w proporcji 42% : 58%."},"15":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Cała porcja w miseczce (na zimno)",331,453,784,"brak obróbki cieplnej — waga 1:1"]],"tip":"Danie bez gotowania (składniki nie zmieniają masy) — najprościej odważać każdy składnik bezpośrednio do dwóch osobnych miseczek według kolumn 1600 i 2200."},"16":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Gotowa nocna owsianka (z płynem)",395,540,935,"płatki chłoną wodę/mleko"]],"tip":"Najwygodniej od razu przygotować w dwóch słoikach (42% i 58% składników) albo po napęcznieniu podzielić masę w proporcji ok. 3 : 4."},"17":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Jaja (5 szt. → 2 szt. / 3 szt.)",110,165,275,"dzielone na całe sztuki"]],"tip":"Jajka podziel na sztuki (2 szt. dla 1600 kcal oraz 3 szt. dla 2200 kcal), a pozostałe dodatki rozdziel w proporcji 42% : 58% (ok. 3 : 4)."},"18":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Cała porcja w miseczce (na zimno)",336,475,811,"brak obróbki cieplnej — waga 1:1"]],"tip":"Danie bez gotowania (składniki nie zmieniają masy) — najprościej odważać każdy składnik bezpośrednio do dwóch osobnych miseczek według kolumn 1600 i 2200."},"19":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Składniki na kanapki (na zimno)",378,528,906,"brak obróbki — gramatury 1:1"]],"tip":"Składniki nie zmieniają masy podczas przygotowania — odważaj bezpośrednio z kolumn 1600 i 2200 (twarożek wymieszaj w miseczce i podziel 42% : 58%)."},"20":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Gotowy omlet / jajecznica z patelni",235,320,555,"odparowuje ~12–15% wody"],["Skyr naturalny",110,152,262,"bez obróbki (1:1)"]],"tip":"Gotowy omlet lub jajecznicę podziel na patelni w proporcji 42% : 58% (ok. 3 : 4 — odetnij ok. 3/7 i 4/7 całości), a pieczywo/skyr odważ z tabeli."},"21":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany ryż (puchnie ~2,65×)",205,285,490,"z 185 g suchego ryżu"],["Kurczak po obróbce",150,210,360,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (szpinak)",80,105,185,"po obróbce / przygotowaniu"]],"tip":"Ryż po ugotowaniu zwiększa wagę ok. 2,65× (do ok. 490 g), a mięso zmniejsza się o ~24%. Nakładaj osobno ryż (205 g vs 285 g) i mięso z dodatkami w proporcji 42% : 58%."},"22":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ziemniaki po ugotowaniu",305,420,725,"waga niemal jak surowe"],["Indyk po obróbce",150,205,355,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (burak, musztarda)",135,185,320,"po obróbce / przygotowaniu"]],"tip":"Ziemniaki z wody mają niemal taką samą wagę jak surowe (~98%), natomiast mięso traci ~24% wody. Rozdziel oba składniki w proporcji 42% : 58%."},"23":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Gnocchi po podsmażeniu",160,220,380,"waga zbliżona do wyjściowej (-5%)"],["Kurczak po obróbce",150,205,355,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (passata, rukola)",170,240,410,"po obróbce / przygotowaniu"]],"tip":"Gnocchi zachowują niemal wyjściową wagę, a mięso kurczy się o ~24%. Całość z patelni (ok. 1145 g) podziel w proporcji 42% : 58% (ok. 3 : 4)."},"24":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany makaron (puchnie ~2,3×)",185,255,440,"z 190 g suchego makaronu"],["Indyk po obróbce",150,205,355,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (cukinia)",130,175,305,"po obróbce / przygotowaniu"]],"tip":"Makaron po ugotowaniu waży ~2,3× więcej (ok. 440 g), a mięso ~24% mniej. Po wymieszaniu wszystkiego w garnku/na patelni (ok. 1100 g) podziel całość 42% : 58% (ok. 3 : 4)."},"25":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany ryż (puchnie ~2,65×)",205,285,490,"z 185 g suchego ryżu"],["Kurczak po obróbce",150,210,360,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (papryka)",115,160,275,"po obróbce / przygotowaniu"]],"tip":"Ryż po ugotowaniu zwiększa wagę ok. 2,65× (do ok. 490 g), a mięso zmniejsza się o ~24%. Nakładaj osobno ryż (205 g vs 285 g) i mięso z dodatkami w proporcji 42% : 58%."},"26":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Składniki na kanapki (na zimno)",334,457,791,"brak obróbki — gramatury 1:1"]],"tip":"Składniki nie zmieniają masy podczas przygotowania — odważaj bezpośrednio z kolumn 1600 i 2200 (twarożek wymieszaj w miseczce i podziel 42% : 58%)."},"27":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Cukinia upieczona",130,175,305,"odparowuje ~20% wody w pieczeniu"],["Twaróg / Skyr + pieczywo",240,329,569,"bez zmiany masy"]],"tip":"Pieczywo i twaróg/skyr odważ na zimno z tabeli, a upieczone warzywa (lżejsze o ok. 20%) podziel 42% : 58%."},"28":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ziemniaki po ugotowaniu",235,320,555,"waga niemal jak surowe"],["Kurczak po obróbce",125,170,295,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (brokuł)",140,195,335,"po obróbce / przygotowaniu"]],"tip":"Ziemniaki z wody mają niemal taką samą wagę jak surowe (~98%), natomiast mięso traci ~24% wody. Rozdziel oba składniki w proporcji 42% : 58%."},"29":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Tortilla pszenna pełnoziarnista",62,62,124,"po 1 całym placku na osobę"],["Jajecznica ze szpinakiem",145,195,340,"ubytek wody ~12%"],["Pomidor",120,164,284,"dodatki na zimno (1:1)"]],"tip":"Jajecznicę ze szpinakiem podziel po usmażeniu w proporcji 42% : 58% (ok. 3 : 4), a każdej osobie daj po 1 całym placku tortilli (po 62 g)."},"30":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Cała porcja w miseczce (na zimno)",358,508,866,"brak obróbki cieplnej — waga 1:1"]],"tip":"Danie bez gotowania (składniki nie zmieniają masy) — najprościej odważać każdy składnik bezpośrednio do dwóch osobnych miseczek według kolumn 1600 i 2200."},"31":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowana ryżanka na mleku",235,325,560,"ryż wchłania mleko i wodę"],["Skyr naturalny + maliny + migdały",239,329,568,"dodawane po przestudzeniu"]],"tip":"Ryż wchłania mleko i puchnie ponad 2,5× — gotową bazę ryżową rozdziel 42% : 58% (ok. 3 : 4) do misek, a skyr, maliny i posiekane migdały dołóż osobno z tabeli."},"32":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowana baza owsianki",320,445,765,"płatki zwiększają masę ~2,5×"],["Skyr / twaróg i dodatki",127,175,302,"nakładane na wierzch (1:1)"]],"tip":"Ugotowaną owsiankę podziel w miseczkach 42% : 58% (ok. 3 : 4), a nabiał, owoce i orzechy odmierz bezpośrednio na wierzch według gramatur z tabeli."},"33":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Jaja (5 szt. → 2 szt. / 3 szt.)",110,165,275,"dzielone na całe sztuki"]],"tip":"Jajka podziel na sztuki (2 szt. dla 1600 kcal oraz 3 szt. dla 2200 kcal), a pozostałe dodatki rozdziel w proporcji 42% : 58% (ok. 3 : 4)."},"34":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Cała porcja w miseczce (na zimno)",302,428,730,"brak obróbki cieplnej — waga 1:1"]],"tip":"Danie bez gotowania (składniki nie zmieniają masy) — najprościej odważać każdy składnik bezpośrednio do dwóch osobnych miseczek według kolumn 1600 i 2200."},"35":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Jaja (2 szt. → 1 szt. / 1 szt.)",55,55,110,"dzielone na całe sztuki"]],"tip":"Jajka podziel na sztuki (1 szt. dla 1600 kcal oraz 1 szt. dla 2200 kcal), a pozostałe dodatki rozdziel w proporcji 42% : 58% (ok. 3 : 4)."},"36":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ziemniaki po upieczeniu",255,350,605,"odparowują ~18% wody"],["Kurczak po obróbce",155,215,370,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (papryka)",115,160,275,"po obróbce / przygotowaniu"]],"tip":"Pieczone ziemniaki tracą ~18% wody, a mięso ~24%. Podziel każdy składnik na talerze w proporcji 42% : 58% (ok. 3 : 4)."},"37":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany makaron (puchnie ~2,3×)",185,255,440,"z 190 g suchego makaronu"],["Indyk po obróbce",150,205,355,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (brokuł)",150,210,360,"po obróbce / przygotowaniu"]],"tip":"Makaron po ugotowaniu waży ~2,3× więcej (ok. 440 g), a mięso ~24% mniej. Po wymieszaniu wszystkiego w garnku/na patelni (ok. 1155 g) podziel całość 42% : 58% (ok. 3 : 4)."},"38":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany ryż (puchnie ~2,65×)",205,285,490,"z 185 g suchego ryżu"],["Kurczak po obróbce",150,210,360,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (marchewka)",100,140,240,"po obróbce / przygotowaniu"]],"tip":"Ryż po ugotowaniu zwiększa wagę ok. 2,65× (do ok. 490 g), a mięso zmniejsza się o ~24%. Nakładaj osobno ryż (205 g vs 285 g) i mięso z dodatkami w proporcji 42% : 58%."},"39":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Gnocchi po podsmażeniu",160,220,380,"waga zbliżona do wyjściowej (-5%)"],["Indyk po obróbce",135,190,325,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (pomidorki, mozzarella)",155,215,370,"po obróbce / przygotowaniu"]],"tip":"Gnocchi zachowują niemal wyjściową wagę, a mięso kurczy się o ~24%. Całość z patelni (ok. 1075 g) podziel w proporcji 42% : 58% (ok. 3 : 4)."},"40":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany ryż (puchnie ~2,65×)",205,285,490,"z 185 g suchego ryżu"],["Kurczak po obróbce",150,210,360,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (kapusta)",140,190,330,"po obróbce / przygotowaniu"]],"tip":"Ryż po ugotowaniu zwiększa wagę ok. 2,65× (do ok. 490 g), a mięso zmniejsza się o ~24%. Nakładaj osobno ryż (205 g vs 285 g) i mięso z dodatkami w proporcji 42% : 58%."},"41":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Jaja (5 szt. → 2 szt. / 3 szt.)",110,165,275,"dzielone na całe sztuki"]],"tip":"Jajka podziel na sztuki (2 szt. dla 1600 kcal oraz 3 szt. dla 2200 kcal), a pozostałe dodatki rozdziel w proporcji 42% : 58% (ok. 3 : 4)."},"42":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Gotowy omlet / jajecznica z patelni",230,315,545,"odparowuje ~12–15% wody"],["Bułka orkiszowa",80,110,190,"bez obróbki (1:1)"]],"tip":"Gotowy omlet lub jajecznicę podziel na patelni w proporcji 42% : 58% (ok. 3 : 4 — odetnij ok. 3/7 i 4/7 całości), a pieczywo/skyr odważ z tabeli."},"43":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ziemniaki po ugotowaniu",235,320,555,"waga niemal jak surowe"],["Indyk po obróbce",120,165,285,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (papryka)",105,145,250,"po obróbce / przygotowaniu"]],"tip":"Ziemniaki z wody mają niemal taką samą wagę jak surowe (~98%), natomiast mięso traci ~24% wody. Rozdziel oba składniki w proporcji 42% : 58%."},"44":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany makaron (puchnie ~2,3×)",135,180,315,"z 137 g suchego makaronu"],["Kurczak po obróbce",110,150,260,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (szpinak)",65,90,155,"po obróbce / przygotowaniu"]],"tip":"Makaron po ugotowaniu waży ~2,3× więcej (ok. 315 g), a mięso ~24% mniej. Po wymieszaniu wszystkiego w garnku/na patelni (ok. 730 g) podziel całość 42% : 58% (ok. 3 : 4)."},"45":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Cała porcja w miseczce (na zimno)",304,417,721,"brak obróbki cieplnej — waga 1:1"]],"tip":"Danie bez gotowania (składniki nie zmieniają masy) — najprościej odważać każdy składnik bezpośrednio do dwóch osobnych miseczek według kolumn 1600 i 2200."},"46":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Jaja (5 szt. → 2 szt. / 3 szt.)",110,165,275,"dzielone na całe sztuki"]],"tip":"Jajka podziel na sztuki (2 szt. dla 1600 kcal oraz 3 szt. dla 2200 kcal), a pozostałe dodatki rozdziel w proporcji 42% : 58% (ok. 3 : 4)."},"47":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Cała porcja w miseczce (na zimno)",390,549,939,"brak obróbki cieplnej — waga 1:1"]],"tip":"Danie bez gotowania (składniki nie zmieniają masy) — najprościej odważać każdy składnik bezpośrednio do dwóch osobnych miseczek według kolumn 1600 i 2200."},"48":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowana baza owsianki",260,355,615,"płatki zwiększają masę ~2,5×"],["Skyr / twaróg i dodatki",138,190,328,"nakładane na wierzch (1:1)"]],"tip":"Ugotowaną owsiankę podziel w miseczkach 42% : 58% (ok. 3 : 4), a nabiał, owoce i orzechy odmierz bezpośrednio na wierzch według gramatur z tabeli."},"49":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Składniki na kanapki (na zimno)",371,511,882,"brak obróbki — gramatury 1:1"]],"tip":"Składniki nie zmieniają masy podczas przygotowania — odważaj bezpośrednio z kolumn 1600 i 2200 (twarożek wymieszaj w miseczce i podziel 42% : 58%)."},"50":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Usmażone placuszki (całość)",195,270,465,"odparowuje ~14% wody podczas smażenia"],["Maliny",100,138,238,"dodatki na zimno (1:1)"]],"tip":"Usmaż wszystkie placuszki równej wielkości (np. 7 szt. → 3 szt. dla 1600 kcal i 4 szt. dla 2200 kcal) lub zważ całą partię i podziel 42% : 58%."},"51":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany ryż (puchnie ~2,65×)",205,285,490,"z 185 g suchego ryżu"],["Indyk po obróbce",145,200,345,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (brokuł, parmezan)",165,225,390,"po obróbce / przygotowaniu"]],"tip":"Ryż po ugotowaniu zwiększa wagę ok. 2,65× (do ok. 490 g), a mięso zmniejsza się o ~24%. Nakładaj osobno ryż (205 g vs 285 g) i mięso z dodatkami w proporcji 42% : 58%."},"52":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ziemniaki po ugotowaniu",305,420,725,"waga niemal jak surowe"],["Kurczak po obróbce",150,210,360,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (passata, cukinia)",240,330,570,"po obróbce / przygotowaniu"]],"tip":"Ziemniaki z wody mają niemal taką samą wagę jak surowe (~98%), natomiast mięso traci ~24% wody. Rozdziel oba składniki w proporcji 42% : 58%."},"53":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany makaron (puchnie ~2,3×)",185,255,440,"z 190 g suchego makaronu"],["Indyk po obróbce",145,200,345,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (szpinak, jogurt)",125,175,300,"po obróbce / przygotowaniu"]],"tip":"Makaron po ugotowaniu waży ~2,3× więcej (ok. 440 g), a mięso ~24% mniej. Po wymieszaniu wszystkiego w garnku/na patelni (ok. 1085 g) podziel całość 42% : 58% (ok. 3 : 4)."},"54":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany ryż (puchnie ~2,65×)",205,285,490,"z 185 g suchego ryżu"],["Kurczak po obróbce",155,215,370,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (burak)",130,180,310,"po obróbce / przygotowaniu"]],"tip":"Ryż po ugotowaniu zwiększa wagę ok. 2,65× (do ok. 490 g), a mięso zmniejsza się o ~24%. Nakładaj osobno ryż (205 g vs 285 g) i mięso z dodatkami w proporcji 42% : 58%."},"55":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ziemniaki po ugotowaniu",305,420,725,"waga niemal jak surowe"],["Kurczak po obróbce",150,210,360,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (pieczarki)",100,140,240,"po obróbce / przygotowaniu"]],"tip":"Ziemniaki z wody mają niemal taką samą wagę jak surowe (~98%), natomiast mięso traci ~24% wody. Rozdziel oba składniki w proporcji 42% : 58%."},"56":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Składniki na kanapki (na zimno)",384,526,910,"brak obróbki — gramatury 1:1"]],"tip":"Składniki nie zmieniają masy podczas przygotowania — odważaj bezpośrednio z kolumn 1600 i 2200 (twarożek wymieszaj w miseczce i podziel 42% : 58%)."},"57":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany ryż (puchnie ~2,65×)",150,205,355,"z 133 g suchego ryżu"],["Indyk po obróbce",115,155,270,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (ogórek, jogurt, musztarda)",210,290,500,"po obróbce / przygotowaniu"]],"tip":"Ryż po ugotowaniu zwiększa wagę ok. 2,65× (do ok. 355 g), a mięso zmniejsza się o ~24%. Nakładaj osobno ryż (150 g vs 205 g) i mięso z dodatkami w proporcji 42% : 58%."},"58":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Jaja (5 szt. → 2 szt. / 3 szt.)",110,165,275,"dzielone na całe sztuki"],["Ziemniaki po obróbce",235,320,555,"gotowane trzymają wagę"],["Szpinak zwiędnięty",65,90,155,"traci objętość i ~35% wody"]],"tip":"Jajka podziel na sztuki (2 szt. dla 1600 kcal oraz 3 szt. dla 2200 kcal), a pozostałe dodatki rozdziel w proporcji 42% : 58% (ok. 3 : 4)."},"59":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Tortilla pszenna pełnoziarnista",62,62,124,"po 1 całym placku na osobę"],["Twarożek z oliwą",130,178,308,"bez obróbki (1:1)"],["Szynka z indyka + rukola",135,185,320,"bez obróbki (1:1)"]],"tip":"Danie bez smażenia — twarożek wymieszaj i podziel 42% : 58%, a każdej osobie daj po 1 całym placku tortilli (po 62 g)."},"60":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Gotowy omlet / jajecznica z patelni",250,345,595,"odparowuje ~12–15% wody"],["Chleb żytni na zakwasie",80,110,190,"bez obróbki (1:1)"]],"tip":"Gotowy omlet lub jajecznicę podziel na patelni w proporcji 42% : 58% (ok. 3 : 4 — odetnij ok. 3/7 i 4/7 całości), a pieczywo/skyr odważ z tabeli."},"61":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Składniki na kanapki (na zimno)",369,519,888,"brak obróbki — gramatury 1:1"]],"tip":"Składniki nie zmieniają masy podczas przygotowania — odważaj bezpośrednio z kolumn 1600 i 2200 (twarożek wymieszaj w miseczce i podziel 42% : 58%)."},"62":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowana baza owsianki",145,200,345,"płatki zwiększają masę ~2,5×"],["Skyr / twaróg i dodatki",260,359,619,"nakładane na wierzch (1:1)"]],"tip":"Ugotowaną owsiankę podziel w miseczkach 42% : 58% (ok. 3 : 4), a nabiał, owoce i orzechy odmierz bezpośrednio na wierzch według gramatur z tabeli."},"63":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Gotowy omlet / jajecznica z patelni",150,205,355,"odparowuje ~12–15% wody"],["Bułka orkiszowa",80,110,190,"bez obróbki (1:1)"]],"tip":"Gotowy omlet lub jajecznicę podziel na patelni w proporcji 42% : 58% (ok. 3 : 4 — odetnij ok. 3/7 i 4/7 całości), a pieczywo/skyr odważ z tabeli."},"64":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Składniki na kanapki (na zimno)",364,524,888,"brak obróbki — gramatury 1:1"]],"tip":"Składniki nie zmieniają masy podczas przygotowania — odważaj bezpośrednio z kolumn 1600 i 2200 (twarożek wymieszaj w miseczce i podziel 42% : 58%)."},"65":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Cała porcja w miseczce (na zimno)",371,528,899,"brak obróbki cieplnej — waga 1:1"]],"tip":"Danie bez gotowania (składniki nie zmieniają masy) — najprościej odważać każdy składnik bezpośrednio do dwóch osobnych miseczek według kolumn 1600 i 2200."},"66":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany makaron (puchnie ~2,3×)",185,255,440,"z 190 g suchego makaronu"],["Kurczak po obróbce",150,210,360,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (pomidorki)",135,185,320,"po obróbce / przygotowaniu"]],"tip":"Makaron po ugotowaniu waży ~2,3× więcej (ok. 440 g), a mięso ~24% mniej. Po wymieszaniu wszystkiego w garnku/na patelni (ok. 1120 g) podziel całość 42% : 58% (ok. 3 : 4)."},"67":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ziemniaki po upieczeniu",255,350,605,"odparowują ~18% wody"],["Indyk po obróbce",150,205,355,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (brokuł)",150,210,360,"po obróbce / przygotowaniu"]],"tip":"Pieczone ziemniaki tracą ~18% wody, a mięso ~24%. Podziel każdy składnik na talerze w proporcji 42% : 58% (ok. 3 : 4)."},"68":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany ryż (puchnie ~2,65×)",205,285,490,"z 185 g suchego ryżu"],["Kurczak po obróbce",150,205,355,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (cukinia, jogurt)",190,260,450,"po obróbce / przygotowaniu"]],"tip":"Ryż po ugotowaniu zwiększa wagę ok. 2,65× (do ok. 490 g), a mięso zmniejsza się o ~24%. Nakładaj osobno ryż (205 g vs 285 g) i mięso z dodatkami w proporcji 42% : 58%."},"69":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Gnocchi po podsmażeniu",160,220,380,"waga zbliżona do wyjściowej (-5%)"],["Indyk po obróbce",150,205,355,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (pieczarki)",110,150,260,"po obróbce / przygotowaniu"]],"tip":"Gnocchi zachowują niemal wyjściową wagę, a mięso kurczy się o ~24%. Całość z patelni (ok. 995 g) podziel w proporcji 42% : 58% (ok. 3 : 4)."},"70":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany makaron (puchnie ~2,3×)",185,255,440,"z 190 g suchego makaronu"],["Kurczak po obróbce",140,195,335,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (papryka, parmezan)",130,180,310,"po obróbce / przygotowaniu"]],"tip":"Makaron po ugotowaniu waży ~2,3× więcej (ok. 440 g), a mięso ~24% mniej. Po wymieszaniu wszystkiego w garnku/na patelni (ok. 1085 g) podziel całość 42% : 58% (ok. 3 : 4)."},"71":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Składniki na kanapki (na zimno)",373,512,885,"brak obróbki — gramatury 1:1"]],"tip":"Składniki nie zmieniają masy podczas przygotowania — odważaj bezpośrednio z kolumn 1600 i 2200 (twarożek wymieszaj w miseczce i podziel 42% : 58%)."},"72":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany ryż parboiled (puchnie ~2,65×)",148,204,352,"z 133 g suchego ryżu (56 g / 77 g)"],["Kurczak z marchewką po uduszeniu (razem z patelni)",224,302,526,"kurczak ~288 g (-24% wody) + marchewka ~238 g (-15% wody)"]],"tip":"Ryż parboiled po ugotowaniu waży ok. 352 g — nałóż 148 g dla 1600 kcal oraz 204 g dla 2200 kcal. Kurczak duszony z marchewką na jednej patelni daje łącznie ok. 526 g — podziel całość z patelni 42% : 58% (224 g vs 302 g)."},"73":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Jaja (2 szt. → 1 szt. / 1 szt.)",55,55,110,"dzielone na całe sztuki"]],"tip":"Jajka podziel na sztuki (1 szt. dla 1600 kcal oraz 1 szt. dla 2200 kcal), a pozostałe dodatki rozdziel w proporcji 42% : 58% (ok. 3 : 4)."},"74":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ziemniaki po ugotowaniu",235,320,555,"waga niemal jak surowe"],["Indyk po obróbce",120,165,285,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (burak)",120,165,285,"po obróbce / przygotowaniu"]],"tip":"Ziemniaki z wody mają niemal taką samą wagę jak surowe (~98%), natomiast mięso traci ~24% wody. Rozdziel oba składniki w proporcji 42% : 58%."},"75":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Cała porcja w miseczce (na zimno)",325,463,788,"brak obróbki cieplnej — waga 1:1"]],"tip":"Danie bez gotowania (składniki nie zmieniają masy) — najprościej odważać każdy składnik bezpośrednio do dwóch osobnych miseczek według kolumn 1600 i 2200."},"76":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Jaja (5 szt. → 2 szt. / 3 szt.)",110,165,275,"dzielone na całe sztuki"],["Szpinak zwiędnięty",50,70,120,"traci objętość i ~35% wody"]],"tip":"Jajka podziel na sztuki (2 szt. dla 1600 kcal oraz 3 szt. dla 2200 kcal), a pozostałe dodatki rozdziel w proporcji 42% : 58% (ok. 3 : 4)."},"77":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Skyr naturalny",200,276,476,"bez obróbki (1:1)"],["Pieczone jabłko",130,180,310,"traci ~18% wody w pieczeniu"],["Płatki + orzechy",55,76,131,"bez zmiany masy"]],"tip":"Zimny skyr, płatki i orzechy odważ bezpośrednio do dwóch misek, a upieczone jabłko podziel w proporcji 42% : 58% (ok. 3 : 4)."},"78":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Tortilla pszenna pełnoziarnista",62,85,147,"1 cały placek vs ~1,4 placka"],["Twarożek koperkowy z oliwą",113,156,269,"bez obróbki (1:1)"],["Szynka z indyka + rzodkiewka",155,213,368,"bez obróbki (1:1)"]],"tip":"Danie bez smażenia — twarożek wymieszaj i podziel 42% : 58%, a tortillę podaj jako 1 pełny placek (62 g) dla 1600 kcal oraz 1 cały + ok. 1/3 drugiego (85 g) dla 2200 kcal."},"79":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Usmażone placuszki (całość)",175,240,415,"odparowuje ~14% wody podczas smażenia"],["Skyr naturalny",155,214,369,"dodatki na zimno (1:1)"],["Borówki amerykańskie",65,90,155,"dodatki na zimno (1:1)"]],"tip":"Usmaż wszystkie placuszki równej wielkości (np. 7 szt. → 3 szt. dla 1600 kcal i 4 szt. dla 2200 kcal) lub zważ całą partię i podziel 42% : 58%."},"80":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Jaja (5 szt. → 2 szt. / 3 szt.)",110,165,275,"dzielone na całe sztuki"]],"tip":"Jajka podziel na sztuki (2 szt. dla 1600 kcal oraz 3 szt. dla 2200 kcal), a pozostałe dodatki rozdziel w proporcji 42% : 58% (ok. 3 : 4)."},"81":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany makaron (puchnie ~2,3×)",185,255,440,"z 190 g suchego makaronu"],["Kurczak po obróbce",145,200,345,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (passata, jogurt, szpinak)",235,325,560,"po obróbce / przygotowaniu"]],"tip":"Makaron po ugotowaniu waży ~2,3× więcej (ok. 440 g), a mięso ~24% mniej. Po wymieszaniu wszystkiego w garnku/na patelni (ok. 1345 g) podziel całość 42% : 58% (ok. 3 : 4)."},"82":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ziemniaki po upieczeniu",260,360,620,"odparowują ~18% wody"],["Indyk po obróbce",150,210,360,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (pomidor, rukola)",205,280,485,"po obróbce / przygotowaniu"]],"tip":"Pieczone ziemniaki tracą ~18% wody, a mięso ~24%. Podziel każdy składnik na talerze w proporcji 42% : 58% (ok. 3 : 4)."},"83":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany ryż (puchnie ~2,65×)",205,285,490,"z 185 g suchego ryżu"],["Indyk po obróbce",150,205,355,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (pieczarki)",115,155,270,"po obróbce / przygotowaniu"]],"tip":"Ryż po ugotowaniu zwiększa wagę ok. 2,65× (do ok. 490 g), a mięso zmniejsza się o ~24%. Nakładaj osobno ryż (205 g vs 285 g) i mięso z dodatkami w proporcji 42% : 58%."},"84":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany makaron (puchnie ~2,3×)",185,255,440,"z 190 g suchego makaronu"],["Kurczak po obróbce",135,185,320,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (brokuł, mozzarella)",205,285,490,"po obróbce / przygotowaniu"]],"tip":"Makaron po ugotowaniu waży ~2,3× więcej (ok. 440 g), a mięso ~24% mniej. Po wymieszaniu wszystkiego w garnku/na patelni (ok. 1250 g) podziel całość 42% : 58% (ok. 3 : 4)."},"85":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany ryż (puchnie ~2,65×)",205,285,490,"z 185 g suchego ryżu"],["Kurczak po obróbce",150,210,360,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (kapusta, marchewka)",235,320,555,"po obróbce / przygotowaniu"]],"tip":"Ryż po ugotowaniu zwiększa wagę ok. 2,65× (do ok. 490 g), a mięso zmniejsza się o ~24%. Nakładaj osobno ryż (205 g vs 285 g) i mięso z dodatkami w proporcji 42% : 58%."},"86":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Jaja (5 szt. → 2 szt. / 3 szt.)",110,165,275,"dzielone na całe sztuki"]],"tip":"Jajka podziel na sztuki (2 szt. dla 1600 kcal oraz 3 szt. dla 2200 kcal), a pozostałe dodatki rozdziel w proporcji 42% : 58% (ok. 3 : 4)."},"87":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany makaron (puchnie ~2,3×)",130,175,305,"z 133 g suchego makaronu"],["Kurczak po obróbce",110,150,260,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (pomidor, jogurt)",195,265,460,"po obróbce / przygotowaniu"]],"tip":"Makaron po ugotowaniu waży ~2,3× więcej (ok. 305 g), a mięso ~24% mniej. Po wymieszaniu wszystkiego w garnku/na patelni (ok. 1025 g) podziel całość 42% : 58% (ok. 3 : 4)."},"88":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Papryka czerwona upieczona",120,165,285,"odparowuje ~20% wody w pieczeniu"],["Twaróg / Skyr + pieczywo",245,336,581,"bez zmiany masy"]],"tip":"Pieczywo i twaróg/skyr odważ na zimno z tabeli, a upieczone warzywa (lżejsze o ok. 20%) podziel 42% : 58%."},"89":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ziemniaki po ugotowaniu",225,310,535,"waga niemal jak surowe"],["Indyk po obróbce",120,160,280,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (cukinia, pomidorki)",230,320,550,"po obróbce / przygotowaniu"]],"tip":"Ziemniaki z wody mają niemal taką samą wagę jak surowe (~98%), natomiast mięso traci ~24% wody. Rozdziel oba składniki w proporcji 42% : 58%."},"90":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Pieczarki usmażone",110,150,260,"tracą ~40% masy podczas smażenia"],["Skyr + chleb żytni",290,397,687,"bez obróbki (1:1)"]],"tip":"Pieczarki mocno zmniejszają wagę i objętość na patelni — podziel je 42% : 58% (ok. 3 : 4), a skyr i chleb odważ z tabeli."},"91":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Upieczone muffiny (7 szt. → 3 szt. / 4 szt.)",235,325,560,"lekki ubytek wody ~12%"],["Grahamka",80,80,160,"po 1 całej bułce na osobę"]],"tip":"Upiecz 7 muffinów (3 sztuki dla porcji 1600 kcal i 4 sztuki dla porcji 2200 kcal — idealna proporcja 43% : 57%) i podaj po 1 całej grahamce (po 80 g) na osobę."},"92":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Upieczone serniczki (całość)",320,440,760,"ubytek wody ~10% w pieczeniu"]],"tip":"Upiecz w dwóch osobnych kokilkach (42% masy do mniejszej, 58% do większej) albo upiecz w jednej formie i przekrój w proporcji ok. 3 : 4."},"93":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Bajgiel pszenny (2 szt. → 1 / 1)",80,80,160,"po 1 pełnym bajglu na osobę"],["Pierś z indyka po usmażeniu",80,129,209,"z 275 g surowego (-24% wody)"],["Sos jogurtowo-musztardowy + rukola",90,124,214,"dodatki na zimno (1:1)"]],"tip":"Każdy dostaje po 1 całym bajglu (80 g). Usmażonego indyka podziel w proporcji 38% : 62% (ok. 80 g dla 1600 kcal i 129 g dla 2200 kcal), a sos i rukolę odważ z tabeli."},"94":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Gotowe grzanki/tosty z dodatkami",420,545,965,"lekki ubytek wody na patelni"]],"tip":"Tosty/grzanki podziel po usmażeniu w proporcji 42% : 58% (ok. 3 : 4), a skyr i owoce z patelni nałóż według tej samej proporcji."},"95":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Sos pomidorowy z serem",120,165,285,"passata gęstnieje (-20% wody)"],["Jaja w szakszuce (5 szt. → 2 szt. / 3 szt.)",110,165,275,"2 całe jaja vs 3 całe jaja"],["Grahamka",80,110,190,"bez obróbki (1:1)"]],"tip":"Wbij 5 jaj na patelnię: 2 jaja z mniejszą częścią sosu (42%) przełóż dla 1600 kcal, a 3 jaja z większą częścią sosu (58%) dla 2200 kcal."},"96":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ziemniaki po ugotowaniu",320,440,760,"waga niemal jak surowe"],["Kurczak po obróbce",150,210,360,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (kapusta, jogurt)",195,270,465,"po obróbce / przygotowaniu"]],"tip":"Ziemniaki z wody mają niemal taką samą wagę jak surowe (~98%), natomiast mięso traci ~24% wody. Rozdziel oba składniki w proporcji 42% : 58%."},"97":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany ryż (puchnie ~2,65×)",200,280,480,"wchłania wodę podczas gotowania"],["Klopsiki po duszeniu (zrób 7 szt. → 3 / 4)",230,315,545,"tracą ~20% wody"],["Sos z passaty",145,200,345,"lekko odparowuje (-15%)"]],"tip":"Uformuj 7 równych klopsików zamiast 6: nałóż 3 klopsiki dla 1600 kcal i 4 klopsiki dla 2200 kcal. Ugotowany ryż (ok. 480 g) rozdziel 200 g : 280 g."},"98":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Gotowa zapiekanka (całe naczynie)",515,710,1225,"makaron chłonie wodę, mięso oddaje sok"]],"tip":"Po wyjęciu z piekarnika przekrój zapiekankę w naczyniu w proporcji 42% : 58% (ok. 3 : 4 — odetnij 3/7 dla 1600 kcal i 4/7 dla 2200 kcal) lub zważ porcje na talerze."},"99":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Gnocchi po podsmażeniu",165,230,395,"waga zbliżona do wyjściowej (-5%)"],["Kurczak po obróbce",135,190,325,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (szpinak, mozzarella)",120,165,285,"po obróbce / przygotowaniu"]],"tip":"Gnocchi zachowują niemal wyjściową wagę, a mięso kurczy się o ~24%. Całość z patelni (ok. 1005 g) podziel w proporcji 42% : 58% (ok. 3 : 4)."},"100":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowany ryż (puchnie ~2,65×)",200,280,480,"z 181 g suchego ryżu"],["Indyk po obróbce",150,210,360,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (papryka, ogórek)",235,325,560,"po obróbce / przygotowaniu"]],"tip":"Ryż po ugotowaniu zwiększa wagę ok. 2,65× (do ok. 480 g), a mięso zmniejsza się o ~24%. Nakładaj osobno ryż (200 g vs 280 g) i mięso z dodatkami w proporcji 42% : 58%."},"101":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Upieczone łódki cukinii (po wydrążeniu środka)",115,156,271,"wydrążona cukinia (~65% masy) traci ~20% wody w pieczeniu"],["Farsz mięsno-pomidorowy z miąższem i parmezanem",267,377,644,"kurczak (-24%), passata (-15%), miąższ cukinii (-25%) + parmezan"],["Bułka orkiszowa (2 szt. → 1 / 1)",70,70,140,"po 1 całej bułce na osobę"]],"tip":"Wybierz mniejszą cukinię (~220 g) dla 1600 kcal i większą (~300 g) dla 2200 kcal. Po wydrążeniu i upieczeniu łódki ważą ~115 g i ~156 g, a usmażony farsz z miąższem (ok. 644 g) podziel w proporcji 42% : 58% (267 g do mniejszej, 377 g do większej). Każdemu podaj po 1 bułce orkiszowej (70 g)."},"102":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ziemniaki po ugotowaniu",205,280,485,"waga niemal jak surowe"],["Indyk po obróbce",115,155,270,"kurczy się o ~24% (ubytek wody)"],["Dodatki/warzywa (kapusta, jabłko)",220,305,525,"po obróbce / przygotowaniu"]],"tip":"Ziemniaki z wody mają niemal taką samą wagę jak surowe (~98%), natomiast mięso traci ~24% wody. Rozdziel oba składniki w proporcji 42% : 58%."},"103":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Gotowa zapiekanka gnocchi (całość)",410,565,975,"gnocchi lekko pęcznieją w sosie"]],"tip":"Zapiekaj w dwóch kokilkach (42% i 58% składników) albo w jednym naczyniu i po upieczeniu podziel całość 42% : 58% (ok. 3 : 4)."},"104":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Jaja (5 szt. → 2 szt. / 3 szt.)",110,165,275,"dzielone na całe sztuki"],["Ziemniaki po obróbce",230,315,545,"smażone tracą ~18%"],["Pieczarki usmażone",95,130,225,"mocno kurczą się (-40% wody)"]],"tip":"Jajka podziel na sztuki (2 szt. dla 1600 kcal oraz 3 szt. dla 2200 kcal), a pozostałe dodatki rozdziel w proporcji 42% : 58% (ok. 3 : 4)."},"105":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Cukinia upieczona",130,175,305,"odparowuje ~20% wody w pieczeniu"],["Twaróg / Skyr + pieczywo",395,541,936,"bez zmiany masy"]],"tip":"Pieczywo i twaróg/skyr odważ na zimno z tabeli, a upieczone warzywa (lżejsze o ok. 20%) podziel 42% : 58%."},"106":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Upieczone brownie",155,215,370,"odparowuje ~12% wilgoci"],["Zimny skyr obok",190,260,450,"bez zmiany masy"]],"tip":"Ciasto podziel wagowo lub wizualnie w proporcji 42% : 58% (ok. 3 : 4), a zimny skyr nałóż osobno z kubeczka (190 g i 260 g)."},"107":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Gotowe grzanki/tosty z dodatkami",350,485,835,"lekki ubytek wody na patelni"]],"tip":"Tosty/grzanki podziel po usmażeniu w proporcji 42% : 58% (ok. 3 : 4), a skyr i owoce z patelni nałóż według tej samej proporcji."},"108":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowana baza owsianki",235,325,560,"płatki zwiększają masę ~2,5×"],["Skyr / twaróg i dodatki",224,307,531,"nakładane na wierzch (1:1)"]],"tip":"Ugotowaną owsiankę podziel w miseczkach 42% : 58% (ok. 3 : 4), a nabiał, owoce i orzechy odmierz bezpośrednio na wierzch według gramatur z tabeli."},"109":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Ugotowane spaghetti z szynką i sosem",345,480,825,"makaron puchnie ~2,5×"],["Dodatkowy parmezan / pieprz",15,20,35,"według porcji 1600 i 2200"]],"tip":"Po połączeniu makaronu z sosem i szynką podziel całość wagowo w proporcji 42% : 58% (ok. 3 : 4) na dwa talerze."},"110":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Gotowy Mac and Cheese po wymieszaniu z sosem",380,525,905,"makaron puchnie ~2,5× + sos"]],"tip":"Po wymieszaniu makaronu kolanka z sosem serowym podziel całość wagowo w proporcji 42% : 58% (ok. 3 : 4) na dwie porcje."},"111":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Kurczak po usmażeniu",114,163,277,"z 365 g surowego (-24% wody)"],["Grzanki żytnie po uprażeniu",51,77,128,"ze 150 g chleba (-15% wilgoci)"],["Baza warzywna (pekińska + pomidorki)",240,320,560,"na zimno (1:1)"],["Sos Cezar (jogurt, musztarda, ½ parmezanu)",51,72,123,"na zimno + parmezan na wierzch (6 g / 9 g)"]],"tip":"Usmażonego kurczaka (ok. 277 g) podziel wagowo 114 g : 163 g, uprażone grzanki 51 g : 77 g, a warzywa i wymieszany sos Cezar rozdziel w proporcji 42% : 58% (reszta parmezanu na wierzch: 6 g i 9 g)."},"112":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Kurczak po usmażeniu",84,136,220,"z 290 g surowego (-24% wody)"],["Grahamka (2 szt. → 1 / 1)",80,80,160,"po 1 całej bułce na osobę"],["Baza sałatkowa (warzywa, rukola, mozzarella, orzechy)",229,355,584,"składniki na zimno (1:1)"]],"tip":"Każdemu podaj po 1 całej grahamce (80 g). Usmażonego kurczaka podziel 84 g : 136 g, a warzywa, rukolę, mozzarellę light i posiekane orzechy rozdziel 229 g : 355 g."},"113":{"ratio":"42% : 58% (ok. 3 : 4)","items":[["Jaja na półtwardo (5 szt. → 2 szt. / 3 szt.)",110,165,275,"dzielone na całe sztuki"],["Sałatka i sos koperkowy (szpinak, ogórek, mozzarella, sos)",273,355,628,"składniki na zimno (1:1)"],["Chleb żytni + prażone pestki dyni",55,80,135,"1 kromka (45 g) + 10 g vs 1,5 kromki (65 g) + 15 g"]],"tip":"Jajka podziel na całe sztuki (2 szt. dla 1600 kcal oraz 3 szt. dla 2200 kcal), bazę warzywno-serową z sosem rozdziel 273 g : 355 g, a do podania dołóż chleb i prażone pestki z tabeli."},"114":{"ratio": "42% : 58% (ok. 3 : 4)", "items": [["Ugotowany makaron ramen w sosie Buldak Carbonara", 365, 505, 870, "makaron puchnie ~2,5× (~440 g) + ok. 430 g gęstego sosu"]], "tip": "Po dokładnym wymieszaniu makaronu z błyszczącym sosem na patelni podziel całość wagowo w proporcji 42% : 58% (365 g dla 1600 kcal i 505 g dla 2200 kcal) na dwie miski i posyp suszoną pietruszką."},"115":{"ratio": "42% : 58% (ok. 3 : 4)", "items": [["Ciasto (mąka + skyr + proszek do pieczenia)", 160, 220, 380, "zagnieć razem — masa się nie zmienia"], ["Sos (passata + ketchup + oregano)", 75, 105, 180, "składniki na zimno (1:1)"], ["Dodatki (szynka, mozzarella, ser żółty, oliwki, kukurydza)", 203, 271, 474, "na wierzch, bez obróbki (1:1)"], ["Sos czosnkowy (jogurt, czosnek, koperek, cytryna) — osobno", 40, 50, 90, "wymieszaj na zimno i podaj do maczania (1:1)"]],"tip": "Zagnieć całe ciasto (380 g) i rozwałkuj dwa placki: mniejszy z 160 g ciasta dla 1600 kcal i większy z 220 g dla 2200 kcal. Sos i dodatki rozłóż na każdej pizzy według kolumn 1600 i 2200 (42% : 58%), a sos czosnkowy przygotuj osobno i podaj każdemu do maczania. Możesz też upiec jedną dużą pizzę i po upieczeniu podzielić ją wagowo 42% : 58%."},"116":{"ratio": "42% : 58% (ok. 3 : 4)", "items": [["Chleb tostowy (2 kromki → 2 / 3 kromki)", 60, 90, 150, "po całych kromkach: 2 szt. vs 3 szt."], ["Krem (skyr, kakao, pasta laskowa, erytrytol, mleko)", 248, 332, 580, "wymieszaj razem — masa się nie zmienia"], ["Banan", 100, 120, 220, "1 szt. vs 1,2 szt. (pokrój w plasterki)"]], "tip": "Utrzyj cały krem (580 g) i podziel go wagowo 42% : 58% (248 g i 332 g). Grzanki rozdziel na całe kromki (2 szt. dla 1600 kcal i 3 szt. dla 2200 kcal), a banana pokrój i dodaj według kolumn 1600 i 2200."},"117":{"ratio": "42% : 58% (ok. 3 : 4)", "items": [["Ciasto (serek wiejski + jajko + mąka + oregano)", 305, 395, 700, "zblenduj razem — masa się nie zmienia"], ["Sos (passata)", 50, 70, 120, "smarujesz po upieczeniu spodu (1:1)"], ["Dodatki (szynka, mozzarella)", 110, 160, 270, "na wierzch, bez obróbki (1:1)"]], "tip": "Zblenduj całe ciasto (700 g) i upiecz dwa spody: mniejszy z 305 g masy dla 1600 kcal i większy z 395 g dla 2200 kcal (większy piecz ok. 3 minuty dłużej). Sos i dodatki rozłóż według kolumn 1600 i 2200 (42% : 58%)."}};
