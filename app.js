// Główna logika aplikacji Jadłospis
 let _updateBannerShown = false;
 function showUpdateBanner() {
 if (_updateBannerShown || document.getElementById('update-banner')) return;
 _updateBannerShown = true;
 const bar = document.createElement('div');
 bar.id = 'update-banner';
 bar.style.cssText = 'position:fixed;left:12px;right:12px;top:calc(var(--sat, 0px) + 10px);z-index:9999;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border-radius:14px;background:#0f172a;color:#f1f5f9;border:1px solid #334155;box-shadow:0 8px 24px rgba(0,0,0,.5);font-size:14px;';
 const txt = document.createElement('span');
 txt.textContent = 'Jest nowa wersja aplikacji.';
 const btn = document.createElement('button');
 btn.textContent = 'Odśwież';
 btn.style.cssText = 'padding:8px 14px;border-radius:10px;background:#10b981;color:#022c22;font-weight:600;border:0;';
 btn.onclick = () => location.reload();
 const close = document.createElement('button');
 close.textContent = '✕';
 close.setAttribute('aria-label', 'Zamknij');
 close.style.cssText = 'padding:6px 8px;background:transparent;color:#94a3b8;border:0;';
 close.onclick = () => bar.remove();
 const right = document.createElement('div');
 right.style.cssText = 'display:flex;align-items:center;gap:4px;';
 right.append(btn, close);
 bar.append(txt, right);
 document.body.appendChild(bar);
 }

 function registerServiceWorker() {
 try {
 if (!('serviceWorker' in navigator)) return;
 if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
 const hadController = Boolean(navigator.serviceWorker.controller);
 navigator.serviceWorker.addEventListener('message', (e) => {
 if (e.data && e.data.type === 'UPDATE_AVAILABLE') showUpdateBanner();
 });
 navigator.serviceWorker.addEventListener('controllerchange', () => {
 if (hadController) showUpdateBanner();
 });
 if (navigator.serviceWorker.startMessages) navigator.serviceWorker.startMessages();
 let swReg = null;
 const checkUpdate = () => {
 try { if (swReg && typeof swReg.update === 'function') swReg.update().catch(() => {}); } catch (_) {}
 };
 const reg = () => navigator.serviceWorker.register('sw.js').then((registration) => {
 swReg = registration;
 checkUpdate();
 registration.addEventListener('updatefound', () => {
 const nw = registration.installing;
 if (!nw) return;
 nw.addEventListener('statechange', () => {
 if (nw.state === 'installed' && navigator.serviceWorker.controller) {
 showUpdateBanner();
 }
 });
 });
 }).catch(() => {});
 document.addEventListener('visibilitychange', () => {
 if (document.visibilityState === 'visible') checkUpdate();
 });
 if (document.readyState === 'complete') reg(); else window.addEventListener('load', reg);
 } catch (_) {}
 }

 function setupIosPwaMeta() {
 try {
 const icon180 = "icon-180.png";
 const touchLink = document.getElementById('apple-touch-icon');
 if (touchLink && icon180) touchLink.href = icon180;
 } catch (_) {}
 }

 const KCAL_MULT = {
 s: 620 / 450,
 o: 895 / 650,
 k: 685 / 500
 };

 const RECIPE_2200_G = {
 2: { 0: 165, 1: 60, 4: 4 }, // Jaja 3 szt. (165 g), Białko jaja 60 g, Oliwa 4 g
 3: { 1: 80, 0: 325 }, // Bułka orkiszowa 1 szt. (80 g), Twaróg 325 g
 4: { 1: 130, 4: 7 }, // Twaróg 130 g, Oliwa 7 g (chleb i rzodkiewka zaokrąglane do kromek i sztuk)
 11: { 0: 62, 1: 280 }, // Tortilla 1 szt. (62 g), Pierś z kurczaka 280 g
 13: { 3: 80, 0: 110, 1: 200 }, // Grahamka 1 szt. (80 g), Jaja 2 szt. (110 g), Białko 200 g
 17: { 1: 80, 0: 165, 3: 16 }, // Bułka orkiszowa 1 szt. (80 g), Jaja 3 szt. (165 g), Oliwa 16 g
 20: { 0: 165, 3: 122 }, // Jaja 3 szt. (165 g), Skyr 122 g
 26: { 0: 80, 1: 205, 2: 33 }, // Grahamka 1 szt. (80 g), Szynka 205 g, Ser 33 g
 29: { 0: 62, 1: 165, 4: 24 }, // Tortilla 1 szt. (62 g), Jaja 3 szt. (165 g), Oliwa 24 g
 33: { 0: 80, 1: 165, 3: 18 }, // Bajgiel 1 szt. (80 g), Jaja 3 szt. (165 g), Oliwa 18 g
 35: { 0: 80, 2: 110, 1: 145 }, // Grahamka 1 szt. (80 g), Jaja 2 szt. (110 g), Szynka 145 g
 41: { 1: 165, 3: 16 }, // Jaja 3 szt. (165 g), Oliwa 16 g
 42: { 3: 80, 0: 110, 1: 205 }, // Bułka orkiszowa 1 szt. (80 g), Jaja 2 szt. (110 g), Białko 205 g
 46: { 1: 165, 2: 135 }, // Jaja 3 szt. (165 g), Szynka z kurczaka 135 g
 49: { 0: 80, 1: 200, 2: 135 }, // Bajgiel 1 szt. (80 g), Twaróg 200 g, Szynka 135 g
 50: { 2: 55, 0: 209 }, // Jaja 1 szt. (55 g), Twaróg 209 g
 56: { 0: 80, 1: 210, 2: 160 }, // Bułka orkiszowa 1 szt. (80 g), Twaróg 210 g, Szynka 160 g
 58: { 1: 165, 3: 14 }, // Jaja 3 szt. (165 g), Oliwa 14 g
 59: { 0: 62, 1: 210, 2: 145 }, // Tortilla 1 szt. (62 g), Twaróg 210 g, Szynka 145 g
 60: { 0: 55, 1: 209 }, // Jaja 1 szt. (55 g), Białko jaja 209 g
 63: { 0: 80, 1: 220, 2: 10 }, // Bułka orkiszowa 1 szt. (80 g), Jaja 4 szt. (220 g), Oliwa 10 g
 71: { 0: 80, 1: 255 }, // Grahamka 1 szt. (80 g), Twaróg 255 g
 73: { 0: 80, 1: 110, 2: 160 }, // Bajgiel 1 szt. (80 g), Jaja 2 szt. (110 g), Szynka 160 g
 76: { 1: 165, 4: 4 }, // Jaja 3 szt. (165 g), Oliwa 4 g
 78: { 0: 62, 1: 190, 2: 125 }, // Tortilla 1 szt. (62 g), Twaróg 190 g, Szynka 125 g
 79: { 1: 55, 3: 260 }, // Jaja 1 szt. (55 g), Skyr 260 g
 80: { 0: 80, 1: 165, 2: 42 }, // Bułka orkiszowa 1 szt. (80 g), Jaja 3 szt. (165 g), Ser 42 g
 86: { 0: 80, 1: 165, 2: 170 }, // Grahamka 1 szt. (80 g), Jaja 3 szt. (165 g), Szynka 170 g
 88: { 1: 80, 0: 300 }, // Bułka orkiszowa 1 szt. (80 g), Twaróg 300 g
 91: { 3: 80, 0: 165, 1: 145 }, // Grahamka 1 szt. (80 g), Jaja 3 szt. (165 g), Szynka 145 g
 92: { 1: 55, 0: 278 }, // Jaja 1 szt. (55 g), Twaróg 278 g
 93: { 0: 80, 1: 170, 5: 18 }, // Bajgiel 1 szt. (80 g), Pierś z indyka 170 g, Oliwa 18 g
 94: { 1: 110, 3: 180 }, // Jaja 2 szt. (110 g), Skyr 180 g
 95: { 0: 80, 1: 165, 3: 68 }, // Grahamka 1 szt. (80 g), Jaja 3 szt. (165 g), Mozzarella light 68 g
 101: { 4: 70, 1: 215, 5: 12 }, // Bułka orkiszowa 1 szt. (70 g), Pierś z kurczaka 215 g, Oliwa 12 g
 104: { 1: 165, 3: 13 }, // Jaja 3 szt. (165 g), Olej z awokado 13 g
 105: { 1: 80, 0: 385 }, // Bułka orkiszowa 1 szt. (80 g), Skyr 385 g
 106: { 1: 55, 5: 305 }, // Jaja 1 szt. (55 g), Skyr 305 g
 109: { 0: 100, 1: 110, 2: 85, 3: 20, 4: 30, 5: 5 }, // Fit Carbonara z szynką z piersi kurczaka
 110: { 0: 95, 1: 150, 2: 30, 3: 40, 4: 12, 5: 60, 6: 5, 7: 6, 8: 8 }, // Fit Mac and Cheese
 111: { 0: 215, 1: 90, 2: 180, 3: 140, 4: 18, 5: 55, 6: 8, 7: 8 }, // Fit Sałatka Cezar
 112: { 0: 180, 1: 80, 2: 150, 3: 90, 4: 60, 5: 45, 6: 10, 7: 7 }, // Sałatka z kurczakiem w ziołach i mozzarellą
 113: { 0: 165, 1: 90, 2: 150, 3: 55, 4: 65, 5: 15, 6: 50, 7: 10, 8: 2 }, // Zielona sałatka ze szpinakiem i jajkiem
 114: { 0: 100, 1: 35, 2: 14, 3: 7, 4: 5, 5: 80, 6: 14, 7: 35, 8: 30, 9: 20 }, // Buldak Carbonara
 115: { 0: 110, 1: 110, 2: 85, 3: 20, 4: 95, 5: 80, 6: 16, 7: 25, 8: 55, 9: 50 }, // Pizza po polsku fit
 117: { 0: 270, 1: 55, 2: 70, 3: 70, 4: 85, 5: 75 }, // Pizza na serku wiejskim: serek 270 g, jajko 1 szt., mąka 70 g, passata 70 g, szynka 85 g, mozzarella 75 g
 116: { 0: 90, 1: 240, 2: 16, 3: 22, 4: 14, 5: 40, 6: 120 } // Czekoladowy krem fit Nutella
 };

 function ingredientGramsForKcal(rec, idx, targetKcal) {
 const item = rec && Array.isArray(rec.ing) ? rec.ing[idx] : null;
 if (!item) return 0;
 const baseG = Number(item.g || 0);
 if (Number(targetKcal) !== 2200) return baseG;
 const ov = RECIPE_2200_G[Number(rec.id)];
 if (ov && Object.prototype.hasOwnProperty.call(ov, idx)) {
 return ov[idx];
 }
 const sc = KCAL_MULT[rec.meal] || 1;
 const raw = baseG * sc;
 const pi = pieceInfo(item);
 if (pi) {
 // rzeczy policzalne (kromki, jaja, owoce, warzywa) liczymy w całych sztukach lub w połówkach
 let count = Math.round(raw / pi.w / pi.step) * pi.step;
 if (count < pi.step) count = pi.step;
 return Math.max(1, Math.round(count * pi.w));
 }
 return Math.max(1, Math.round(raw));
 }

 // Rozpoznaje składnik policzalny po jednostce przepisu, np. "2 kromki (90 g)" -> 45 g na kromkę.
 function pieceInfo(item) {
 const m = String((item && item.unit) || '').match(/^(\d+(?:,\d+)?)\s*(szt\.(?: M)?|kromk\w*|placek)\s*\((\d+)\s*g\)/);
 if (!m) return null;
 const c = parseFloat(m[1].replace(',', '.'));
 const g = Number(m[3]);
 if (!c || !g) return null;
 const whole = /kromk|placek|M$/.test(m[2]) || /Bułka|Grahamka|Bajgiel|Ogórek kiszony|Rzodkiewka/.test(item.name);
 return { w: g / c, step: whole ? 1 : 0.5, noun: m[2].replace(/ M$/, '') };
 }

 // Podpis ilości dla trybu 2200, np. "3 kromki (135 g)" albo "1,5 szt. (210 g)".
 function pieceLabel(item, grams) {
 const pi = pieceInfo(item);
 if (!pi) return null;
 const c = grams / pi.w;
 const cnt = Math.round(c / pi.step) * pi.step;
 if (cnt <= 0 || Math.abs(grams - cnt * pi.w) > 1.5) return null;
 const txt = String(cnt).replace('.', ',');
 let noun = pi.noun;
 if (/^kromk/.test(noun)) noun = cnt === 1 ? 'kromka' : (cnt >= 2 && cnt <= 4 ? 'kromki' : 'kromek');
 else if (noun === 'placek') noun = cnt === 1 ? 'placek' : (cnt >= 2 && cnt <= 4 ? 'placki' : 'placków');
 const isEgg = item.name === 'Jaja kurze';
 return `${txt} ${noun}${isEgg ? ' M' : ''} (${grams} g)`;
 }

 function formatDisplayUnit(name, grams, fallbackUnit = null) {
 if (name === 'Jaja kurze' && grams % 55 === 0) {
 const szt = grams / 55;
 return `${szt} szt. M (${grams} g)`;
 }
 if (['Bułka orkiszowa', 'Grahamka', 'Bajgiel pszenny', 'Tortilla pszenna pełnoziarnista'].includes(name) && (grams === 62 || grams === 70 || grams === 80)) {
 return `1 szt. (${grams} g)`;
 }
 return fallbackUnit || `${grams} g`;
 }

 function plPlural(n, one, few, many) {
 if (n === 1) return one;
 const mod10 = n % 10;
 const mod100 = n % 100;
 if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
 return many;
 }

 function formatShoppingAmount(name, totalG) {
 const g = Math.round(Number(totalG) || 0);
 if (g <= 0) return '0 g';
 if (name === 'Jaja kurze') {
 const szt = Math.ceil(g / 55);
 return `${g} g (~${szt} szt. M)`;
 }
 if (name === 'Skyr naturalny') {
 const kub = Math.ceil(g / 150);
 return `${g} g (~${kub} kub. 150 g)`;
 }
 if (name === 'Twaróg chudy') {
 const op = Math.ceil(g / 250);
 return `${g} g (~${op} ${plPlural(op, 'kostka', 'kostki', 'kostek')} 250 g)`;
 }
 if (name === 'Jogurt naturalny 2%') {
 const kub = Math.ceil(g / 180);
 return `${g} g (~${kub} kub. 180 g)`;
 }
 if (name === 'Mozzarella light') {
 const op = Math.ceil(g / 125);
 return `${g} g (~${op} ${plPlural(op, 'kulka', 'kulki', 'kulek')} 125 g)`;
 }
 if (['Serek Almette lekki naturalny', 'Serek Bieluch naturalny', 'Serek Bieluch naturalny lekki'].includes(name)) {
 const kub = Math.ceil(g / 150);
 return `${g} g (~${kub} kub. 150 g)`;
 }
 if (name === 'Serek śmietankowy Delikate') {
 const op = Math.ceil(g / 200);
 return `${g} g (~${op} op. 200 g)`;
 }
 if (['Bułka orkiszowa', 'Grahamka', 'Bajgiel pszenny'].includes(name)) {
 const szt = Math.ceil(g / 80);
 return `${g} g (~${szt} szt.)`;
 }
 if (name === 'Tortilla pszenna pełnoziarnista') {
 const szt = Math.ceil(g / 62);
 return `${g} g (~${szt} ${plPlural(szt, 'placek', 'placki', 'placków')})`;
 }
 if (name === 'Białko jaja kurzego') {
 const but = Math.ceil(g / 500);
 return `${g} g (~${but} but. 500 g)`;
 }
 if (name === 'Passata pomidorowa' || name === 'Gnocchi ziemniaczane (świeże)') {
 const op = Math.ceil(g / 500);
 return `${g} g (~${op} op. 500 g)`;
 }
 if (name === 'Mleko 1,5%') {
 const litr = Math.ceil(g / 1000);
 return `${g} g (~${litr} l)`;
 }
 if (name === 'Serek wiejski naturalny') {
 const kub = Math.ceil(g / 200);
 return `${g} g (~${kub} kub. 200 g)`;
 }
 if (name === 'Kukurydza z puszki (odsączona)') {
 const p = Math.ceil(g / 285);
 return `${g} g (~${p} ${plPlural(p, 'puszka', 'puszki', 'puszek')})`;
 }
 if (name === 'Oliwki zielone bez pestek (odsączone)') {
 const sl = Math.ceil(g / 150);
 return `${g} g (~${sl} ${plPlural(sl, 'słoik', 'słoiki', 'słoików')})`;
 }
 if (name === 'Ser topiony cheddar') {
 const pl = Math.max(1, Math.round(g / 20));
 return `${g} g (~${pl} ${plPlural(pl, 'plasterek', 'plasterki', 'plasterków')})`;
 }
 if (name === 'Mleko w proszku odtłuszczone') {
 const op = Math.ceil(g / 250);
 return `${g} g (~${op} op. 250 g)`;
 }
 if (name === 'Banan') {
 const szt = Math.max(1, Math.round(g / 120));
 return `${g} g (~${szt} szt.)`;
 }
 if (name === 'Jabłko' || name === 'Gruszka') {
 const szt = Math.max(1, Math.round(g / 130));
 return `${g} g (~${szt} szt.)`;
 }
 if (name === 'Pomidor') {
 const szt = Math.max(1, Math.round(g / 140));
 return `${g} g (~${szt} szt.)`;
 }
 if (name === 'Ogórek zielony' || name === 'Papryka czerwona') {
 const szt = Math.max(1, Math.round(g / 180));
 return `${g} g (~${szt} szt.)`;
 }
 if (name === 'Cukinia') {
 const szt = Math.max(1, Math.round(g / 250));
 return `${g} g (~${szt} szt.)`;
 }
 if (name === 'Marchewka') {
 const szt = Math.max(1, Math.round(g / 80));
 return `${g} g (~${szt} szt.)`;
 }
 if (name === 'Ziemniaki obrane surowe') {
 const szt = Math.max(1, Math.round(g / 90));
 return `${g} g (~${szt} szt.)`;
 }
 return `${g} g`;
 }

 const MEAL_LABEL = {
 s: 'Śniadanie',
 o: 'Obiad',
 k: 'Kolacja'
 };

 const MEAL_BADGE_CLASS = {
 s: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
 o: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
 k: 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
 };

 const ROLL_SLOTS = [
 { meal: 's', lockKey: 'lockS', stopMs: 1150 },
 { meal: 'o', lockKey: 'lockO', stopMs: 1900 },
 { meal: 'k', lockKey: 'lockK', stopMs: 2650 }
 ];

 const DEPT_ORDER = [
 'Mięso i wędliny',
 'Nabiał i jaja',
 'Warzywa i owoce',
 'Zboża, pieczywo i ziemniaki',
 'Tłuszcze i dodatki'
 ];

 const HOME_STAPLES = [
 'tłuszcz na patelnię',
 'masło 82%',
 'jaja kurze',
 'płatki owsiane górskie',
 'makaron (dowolny)',
 'ryż (dowolny)',
 'mąka pszenna typ 500',
 'kakao naturalne',
 'musztarda stołowa',
 'mleko 1,5%',
 'orzechy włoskie',
 'migdały',
 'pestki dyni',
 'passata pomidorowa',
 'ziemniaki obrane surowe'
 ];

 const QUICK_SEARCH_CHIPS = ['kurczak', 'indyk', 'skyr', 'twaróg', 'jaja', 'ziemniaki', 'kakao'];

 const DEFAULT_BACKUP_CODE = 'JM1-eyJ2IjoxLCJzIjpudWxsLCJvIjpudWxsLCJrIjpudWxsLCJrY2FsIjoxNjAwLCJmIjoiYWxsIiwibSI6MSwiZCI6W10sImMiOltdfQ';

const SWAP_GROUPS = {
 pasta: ['Makaron penne suchy', 'Makaron kolanka suchy', 'Makaron spaghetti suchy', 'Makaron tagliatelle suchy'],
 rice: ['Ryż jaśminowy suchy', 'Ryż basmati suchy', 'Ryż parboiled suchy'],
 riceCreamy: ['Ryż jaśminowy suchy', 'Ryż basmati suchy'],
 potato: ['Ziemniaki obrane surowe', 'Gnocchi ziemniaczane (świeże)'],
 dairySpoon: ['Skyr naturalny', 'Jogurt naturalny 2%', 'Twaróg chudy'],
 dairyYogurtSauce: ['Skyr naturalny', 'Jogurt naturalny 2%'],
 dairySpread: [
 'Serek Almette lekki naturalny',
 'Serek Bieluch naturalny lekki',
 'Serek Bieluch naturalny',
 'Serek śmietankowy Delikate',
 'Twaróg chudy'
 ],
 dairyPastaSauce: [
 'Serek śmietankowy Delikate',
 'Serek Bieluch naturalny',
 'Serek Bieluch naturalny lekki',
 'Serek Almette lekki naturalny',
 'Skyr naturalny'
 ],
 dairyDessertCream: [
 'Twaróg chudy',
 'Skyr naturalny',
 'Serek Bieluch naturalny lekki',
 'Serek Bieluch naturalny',
 'Serek Almette lekki naturalny'
 ],
 fat: ['Oliwa z oliwek', 'Olej z awokado rafinowany', 'Oliwa z oliwek łagodna'],
 fatMild: ['Oliwa z oliwek łagodna', 'Olej z awokado rafinowany', 'Oliwa z oliwek'],
 poultry: ['Pierś z kurczaka surowa', 'Pierś z indyka surowa'],
 ham: ['Szynka z piersi indyka', 'Szynka z piersi kurczaka'],
 hamPizza: ['Szynka z piersi kurczaka', 'Szynka z piersi indyka', 'Pepperoni'],
 cheesePizza: ['Mozzarella light', 'Ser feta'],
 cheesePizzaFull: ['Mozzarella', 'Mozzarella light', 'Ser feta'],
 nuts: ['Orzechy włoskie', 'Migdały', 'Pestki dyni'],
 nutsSoft: ['Orzechy włoskie', 'Migdały'],
 breadFull: ['Bułka orkiszowa', 'Grahamka', 'Chleb żytni na zakwasie', 'Bajgiel pszenny', 'Chleb tostowy pełnoziarnisty'],
 breadNoBagel: ['Chleb żytni na zakwasie', 'Bułka orkiszowa', 'Grahamka', 'Chleb tostowy pełnoziarnisty'],
 breadNoRye: ['Bajgiel pszenny', 'Bułka orkiszowa', 'Grahamka'],
 toastSwap: ['Chleb tostowy pełnoziarnisty', 'Chleb żytni na zakwasie', 'Bułka orkiszowa', 'Grahamka'],
 fruitCold: ['Jabłko', 'Gruszka', 'Borówki amerykańskie', 'Maliny', 'Banan'],
 fruitWarm: ['Jabłko', 'Gruszka', 'Banan'],
 fruitBerry: ['Maliny', 'Borówki amerykańskie'],
 vegCold: ['Pomidor', 'Pomidorki koktajlowe', 'Ogórek zielony', 'Rzodkiewka', 'Papryka czerwona', 'Kapusta pekińska'],
 vegColdNoTom: ['Ogórek zielony', 'Rzodkiewka', 'Papryka czerwona', 'Kapusta pekińska'],
 vegWrap: ['Pomidor', 'Pomidorki koktajlowe', 'Papryka czerwona', 'Kapusta pekińska'],
 vegWarmTom: ['Pomidorki koktajlowe', 'Pomidor'],
 greensCold: ['Rukola', 'Szpinak świeży']
 };

 // Pizza (id 115): ser feta za mozzarellę light oraz pepperoni za szynkę (zamienniki o tej samej kaloryczności).
 const PIZZA_SWAP_IDS = new Set([115, 117]);
 const COLD_FRUIT_IDS = new Set([5, 15, 16, 30, 45, 62, 65, 75]);
 const BERRY_ONLY_FRUIT_IDS = new Set([47, 50, 79, 92, 108]);
 const COLD_GREENS_IDS = new Set([23, 33, 59, 73, 82, 93, 112, 113]);
 const WARM_TOMATO_IDS = new Set([13, 39, 66, 89, 105]);
 const NO_BAGEL_BREAD_IDS = new Set([2, 60, 76, 101, 111, 113]);
 const NO_RYE_BREAD_IDS = new Set([33, 49, 73, 93, 107, 108]);
 const COLD_VEG_IDS = new Set([4, 11, 12, 17, 19, 26, 35, 41, 46, 49, 56, 61, 71, 78, 80, 82, 86, 87, 111, 112, 113]);
 const NO_CUCUMBER_VEG_IDS = new Set([64, 80, 82]);
 const NO_TOMATO_VEG_IDS = new Set([57, 78]);
 const WRAP_VEG_IDS = new Set([29]);
 const SPREAD_DAIRY_IDS = new Set([3, 4, 12, 19, 27, 49, 56, 59, 61, 71, 78, 88, 90, 105, 107]);
 const PASTA_SAUCE_DAIRY_IDS = new Set([53, 81]);
 const DESSERT_CREAM_DAIRY_IDS = new Set([92]);
 const YOGURT_SAUCE_DAIRY_IDS = new Set([11, 57, 87, 93, 96, 111, 113]);
 const ALL_CONTEXT_DAIRY = new Set([
 ...SWAP_GROUPS.dairySpoon,
 ...SWAP_GROUPS.dairySpread,
 ...SWAP_GROUPS.dairyPastaSauce,
 ...SWAP_GROUPS.dairyDessertCream
 ]);

 const state = {
 receiptDraft: null,
 receiptPaste: false,
 receiptPasteText: '',
 receiptBusy: null,
 tab: 'all',
 kcal: 1600,
 portions: 1,
 filter: 'all',
 prefFilter: 'all',
 highProteinOnly: false,
 highSatietyOnly: false,
 recipeTagFilter: '',
 fitTodayLimit: false,
 sortMode: 'default',
 lightRecipes: new Set(),
 compactCards: true,
 expandedCards: new Set(),
 theme: 'dark',
 onboardingDone: true,
 showOnboarding: false,
 onboardingStep: 0,
 showCustomModal: false,
 showSettingsModal: false,
 recipeMeta: {},
 customRecipes: [],
 openNoteId: null,
 search: '',
 sharedMealFilter: 'picked',
 sharedSearch: '',
 activeDay: 0,
 daysAnchorDate: '',
 days: [
 { s: null, o: null, k: null },
 { s: null, o: null, k: null },
 { s: null, o: null, k: null }
 ],
 home: new Set(),
 stock: {},
 bought: new Set(),
 separateHomeShop: false,
 homeQuery: '',
 homeLimit: 24,
 homeExpanded: new Set(),
 homeOpenIds: new Set(),
 homeShop: new Map(),
 homeShopBought: new Set(),
 swaps: new Map(),
 openSwap: null,
 favs: new Set(),
 hidden: new Set(),
 doneSteps: new Set(),
 cookingId: null,
 cookingCheckedIngs: new Set(),
 timer: {
 label: '',
 totalSec: 0,
 remSec: 0,
 endTime: null,
 running: false,
 done: false
 },
 roll: {
 running: false,
 spinning: { s: false, o: false, k: false },
 landed: { s: false, o: false, k: false },
 tasteS: 'any',
 maxMin: 0,
 noRawMeat: false,
 onlyFav: false,
 excludeNeedsWork: true,
 tagFilter: '',
 useHome: false,
 homeMaxMissing: 0,
 lockS: false,
 lockO: false,
 lockK: false,
 sound: true,
 preview: { s: null, o: null, k: null }
 }
 };

 let rollTimers = [];
 let kitchenTimerInterval = null;
 let kitchenAlarmInterval = null;
 let silentKeepAliveNode = null;
 let audioCtxFallback = null;
 let synthInstance = null;
 let iosAudioUnlocked = false;
 let wavUrlsCache = null;
 let htmlAudioTick = null;
 let htmlAudioChord = null;
 let htmlAudioSilent = null;
 let _cachedHomeKeys = null;
 let _cachedHomeShopCount = null;
 let wakeLockSentinel = null;

 function invalidateHomeShopCount() {
 _cachedHomeShopCount = null;
 }

 function portionMult() {
 if (state.portions === 'shared') return 'shared';
 return state.portions === 2 ? 2 : 1;
 }

 function portionLabel() {
 const p = portionMult();
 if (p === 'shared') return 'Wspólnie (1600 + 2200)';
 return `×${p}`;
 }

 // ===== Data, dzień, miesiąc, rok: Dzisiaj / Jutro / Pojutrze =====
 const DAY_REL_LABELS = ['Dzisiaj', 'Jutro', 'Pojutrze'];

 // Lokalna data urządzenia w formacie RRRR-MM-DD (bez przesunięć UTC jak w toISOString)
 function localDateISO(dateObj) {
 const d = dateObj instanceof Date ? dateObj : new Date();
 return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
 }

 function isoToLocalDate(iso) {
 const [y, m, d] = String(iso || localDateISO()).split('-').map(Number);
 return new Date(y || 1970, (m || 1) - 1, d || 1);
 }

 function capFirst(s) {
 const str = String(s || '');
 return str.charAt(0).toUpperCase() + str.slice(1);
 }

 function formatDatePL(iso, opts) {
 return isoToLocalDate(iso).toLocaleDateString('pl-PL', opts || { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
 }

 // idx 0/1/2 -> Dzisiaj / Jutro / Pojutrze (opcjonalnie z datą)
 function relativeDayLabel(idx, { withDate = false, dateOnly = false } = {}) {
 const i = Math.max(0, Math.min(2, Number(idx) || 0));
 const d = new Date();
 d.setDate(d.getDate() + i);
 const shortDate = d.toLocaleDateString('pl-PL', { weekday: 'short', day: 'numeric', month: 'short' });
 if (dateOnly) return shortDate;
 const base = DAY_REL_LABELS[i];
 return withDate ? `${base} (${shortDate})` : base;
 }

 // Gdy mija północ: Jutro -> Dzisiaj, Pojutrze -> Jutro, nowe Pojutrze jest puste.
 // Zwraca true, jeśli plan został przesunięty.
 function syncDaysWithCalendar() {
 const today = localDateISO();
 const anchor = /^\d{4}-\d{2}-\d{2}$/.test(state.daysAnchorDate || '') ? state.daysAnchorDate : '';
 if (anchor === today) return false;
 let shifted = false;
 if (anchor) {
 const diff = Math.round((isoToLocalDate(today) - isoToLocalDate(anchor)) / 86400000);
 if (diff > 0) {
 const old = Array.isArray(state.days) ? state.days : [];
 state.days = [0, 1, 2].map(i => (old[i + diff] ? sanitizeDayObj(old[i + diff]) : { s: null, o: null, k: null }));
 state.activeDay = 0;
 shifted = true;
 }
 }
 state.daysAnchorDate = today;
 saveState();
 return shifted;
 }

 // Wywoływane po powrocie do aplikacji i co minutę (gdy aplikacja jest otwarta o północy)
 function checkCalendarRollover() {
 const shifted = syncDaysWithCalendar();
 const newDay = typeof PostepyApp !== 'undefined' && PostepyApp.checkNewDay ? PostepyApp.checkNewDay() : false;
 if (shifted || newDay) {
 render();
 showToast(shifted ? 'Nowy dzień — plan przesunięty: Jutro → Dzisiaj' : 'Nowy dzień — Postępy zaktualizowane');
 }
 }

 // Dane posiłku zapisywane w Postępach
 function progressMealPayload(rec) {
 const m = recipeMacros(rec);
 const hm = recipeHomeMatch(rec);
 return {
 id: rec.id,
 name: rec.name,
 kcal: Math.round(m.kcal),
 p: Math.round(m.b),
 f: Math.round(m.t),
 c: Math.round(m.w),
 prepMin: Number(rec.min || 20),
 fromPantry: hm.total > 0 && hm.effectiveHave >= Math.max(1, hm.total - 1)
 };
 }

 function todayLogButtonHtml() {
 if (state.activeDay !== 0) return '';
 const plan = state.days[0] || {};
 if (!['s', 'o', 'k'].some(m => plan[m])) return '';
 const pending = typeof PostepyApp !== 'undefined' ? PostepyApp.pendingTodayCount() : 0;
 return pending > 0
 ? `<button type="button" onclick="PostepyApp.logTodayPlan()" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950">✅ Zapisz plan w Postępach (${pending})</button>`
 : '<span class="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-emerald-500/20 text-emerald-300">✓ Zapisane w Postępach</span>';
 }

 function currentDayPlan() {
 if (!Array.isArray(state.days) || !state.days.length) {
 state.days = [
 { s: null, o: null, k: null },
 { s: null, o: null, k: null },
 { s: null, o: null, k: null }
 ];
 }
 const idx = Math.max(0, Math.min(state.days.length - 1, Number(state.activeDay) || 0));
 state.activeDay = idx;
 return state.days[idx];
 }

 function plannedDaysCount() {
 return state.days.filter(d => d && (d.s || d.o || d.k)).length;
 }

 function hasRawMeat(rec) {
 return (rec && Array.isArray(rec.ing) ? rec.ing : []).some(i => {
 const n = String(i.name || '').toLowerCase();
 return n.includes('surowa') || n.includes('pierś z kurczaka') || n.includes('pierś z indyka');
 });
 }

 // Zamienniki, których nie ma jako składnik bazowy w żadnym przepisie (np. do pizzy), też muszą być do wyboru w „W domu”.
 const EXTRA_HOME_KEYS = ['ser feta', 'pepperoni'];

 function allHomeKeys() {
 if (Array.isArray(_cachedHomeKeys)) return _cachedHomeKeys;
 const set = new Set();
 RECIPES.forEach(rec => {
 (rec.ing || []).forEach(item => {
 const hk = normalizeHomeKey(item && item.name);
 if (hk) set.add(hk);
 });
 });
 EXTRA_HOME_KEYS.forEach(k => set.add(k));
 _cachedHomeKeys = Array.from(set).sort((a, b) => a.localeCompare(b, 'pl'));
 return _cachedHomeKeys;
 }

 function esc(str) {
 return String(str ?? '')
 .replace(/&/g, '&amp;')
 .replace(/</g, '&lt;')
 .replace(/>/g, '&gt;')
 .replace(/"/g, '&quot;')
 .replace(/'/g, '&#39;');
 }

 function fmtNum(val, dec = 1) {
 const n = Number(val || 0);
 return n.toFixed(dec).replace('.', ',');
 }

 function fmtClock(sec) {
 const s = Math.max(0, Math.round(Number(sec) || 0));
 const m = Math.floor(s / 60);
 const r = s % 60;
 return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
 }

 function extractStepTimers(stepText) {
 const txt = String(stepText || '');
 const timers = [];
 const seen = new Set();
 const pattern = /(\d+(?:[.,]\d+)?)(?:\s*[–-]\s*(\d+(?:[.,]\d+)?))?\s*(sekund[ayę]?|sek\.?|minut[ayę]?|min\.?)/gi;
 let match;

 while ((match = pattern.exec(txt)) !== null) {
 const a = parseFloat(match[1].replace(',', '.'));
 const b = match[2] ? parseFloat(match[2].replace(',', '.')) : a;
 const val = b || a;
 if (!(val > 0)) continue;
 const isSec = /^sek/i.test(match[3]);
 const sec = Math.round(isSec ? val : val * 60);
 if (sec > 0 && !seen.has(sec)) {
 seen.add(sec);
 timers.push(sec);
 }
 }
 return timers;
 }

 function showToast(msg, opts) {
 const el = document.getElementById('toast');
 if (!el) return;
 clearTimeout(showToast._t);
 el.innerHTML = '';
 const span = document.createElement('span');
 span.textContent = msg;
 el.appendChild(span);
 const hasAction = opts && typeof opts.onAction === 'function';
 if (hasAction) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'toast-undo-btn';
  btn.textContent = opts.actionLabel || 'Cofnij';
  btn.addEventListener('click', () => {
   clearTimeout(showToast._t);
   el.classList.add('hidden');
   try { opts.onAction(); } catch (_) {}
  });
  el.appendChild(btn);
 }
 el.classList.remove('hidden');
 const dur = (opts && Number(opts.duration) > 0) ? Number(opts.duration) : (hasAction ? 6000 : 2200);
 showToast._t = setTimeout(() => { el.classList.add('hidden'); }, dur);
 }

 function readRawCookie(key) {
 try {
 const prefix = encodeURIComponent(key) + '=';
 const parts = String(document.cookie || '').split(';');
 for (const raw of parts) {
 const part = raw.trim();
 if (part.indexOf(prefix) === 0) {
 return decodeURIComponent(part.slice(prefix.length));
 }
 }
 } catch (_) {}
 return '';
 }

 function clearLegacyCookies(name) {
 try {
 const n = Number(readRawCookie(name + '_n') || 0);
 document.cookie = `${encodeURIComponent(name)}=; max-age=0; path=/; SameSite=Lax`;
 document.cookie = `${encodeURIComponent(name + '_n')}=; max-age=0; path=/; SameSite=Lax`;
 for (let i = 0; i < Math.min(20, Math.max(0, n)); i++) {
 document.cookie = `${encodeURIComponent(`${name}_c${i}`)}=; max-age=0; path=/; SameSite=Lax`;
 }
 } catch (_) {}
 }
 function getCookie(name) {
 try {
 const lsVal = window.localStorage ? window.localStorage.getItem(name) : null;
 if (typeof lsVal === 'string' && lsVal) return lsVal;
 } catch (_) {}
 let migrated = '';
 try {
 const ssVal = window.sessionStorage ? window.sessionStorage.getItem(name) : null;
 if (typeof ssVal === 'string' && ssVal) migrated = ssVal;
 } catch (_) {}
 if (!migrated) {
 const direct = readRawCookie(name);
 if (direct) migrated = direct;
 }
 if (!migrated) {
 const chunksCount = Number(readRawCookie(name + '_n') || 0);
 if (chunksCount > 0 && chunksCount <= 20) {
 let combined = '';
 let ok = true;
 for (let i = 0; i < chunksCount; i++) {
 const part = readRawCookie(`${name}_c${i}`);
 if (!part) { ok = false; break; }
 combined += part;
 }
 if (ok) migrated = combined;
 }
 }
 if (migrated) {
 try { if (window.localStorage) window.localStorage.setItem(name, migrated); } catch (_) {}
 clearLegacyCookies(name);
 return migrated;
 }
 return '';
 }
 function setCookie(name, value) {
 const str = String(value ?? '');
 try { if (window.localStorage) window.localStorage.setItem(name, str); } catch (_) {}
 }
 function syncHashBackup() {
 // Zapis wyłącznie w localStorage (bez nadpisywania URL i ciasteczek)
 }
 function requestPersistentStorage() {
 try {
 if (navigator.storage && typeof navigator.storage.persist === 'function') {
 navigator.storage.persist().catch(() => {});
 }
 } catch (_) {}
 }
 const LAST_BACKUP_KEY = 'jadlospis_last_backup';
 function markBackupDone(iso) {
 try { localStorage.setItem(LAST_BACKUP_KEY, iso || new Date().toISOString()); } catch (_) {}
 }
 function getLastBackupDays() {
 try {
 const raw = localStorage.getItem(LAST_BACKUP_KEY);
 if (!raw) return null;
 const ms = Date.now() - Date.parse(raw);
 if (!Number.isFinite(ms) || ms < 0) return 0;
 return Math.floor(ms / 86400000);
 } catch (_) { return null; }
 }
 function backupReminderHtml() {
 const days = getLastBackupDays();
 const hasData = (state.home && state.home.size > 0) || state.days.some(d => d && (d.s || d.o || d.k)) || (typeof PostepyApp !== 'undefined' && PostepyApp.getData && Object.keys(PostepyApp.getData().days || {}).length > 0);
 if (!hasData) return '';
 if (days === null) {
 return `<p class="text-[11px] text-amber-300/90 pt-0.5">💾 Nie zapisywałeś jeszcze pełnej kopii pliku .json (zawiera też Postępy i kody EAN).</p>`;
 }
 if (days >= 14) {
 return `<p class="text-[11px] text-amber-300 pt-0.5">⏰ Ostatnia kopia zapisana ${days} dni temu — warto pobrać nowy plik .json.</p>`;
 }
 return `<p class="text-[11px] text-slate-500 pt-0.5">✓ Ostatnia kopia: ${days === 0 ? 'dziś' : `${days} dni temu`}.</p>`;
 }

 function readHashBackup() {
 try {
 const raw = String(window.location.hash || '').replace(/^#/, '').trim();
 if (raw.startsWith('JM2-') || raw.startsWith('JM1-')) return raw;
 } catch (_) {}
 return '';
 }

 const _homeKeyCache = new Map();
 const _swapOptionsCache = new Map();
 const _recipeSearchCache = new Map();
 const _lightSavingsCache = new Map();

 function invalidateRecipeCaches() {
 _swapOptionsCache.clear();
 _recipeSearchCache.clear();
 _lightSavingsCache.clear();
 }

 const LIGHT_SWAP_MAP = {
 'Mozzarella': 'Mozzarella light',
 'Ser żółty': 'Mozzarella light',
 'Serek śmietankowy Delikate': 'Serek śmietankowy light',
 'Serek Bieluch naturalny': 'Serek Bieluch naturalny lekki',
 'Jogurt naturalny 2%': 'Skyr naturalny'
 };
 const LIGHT_OIL_KEYS = new Set([
 'Oliwa z oliwek',
 'Oliwa z oliwek łagodna',
 'Olej z awokado rafinowany'
 ]);

 function lightRuleForIngredient(name, baseG) {
 if (!name || !(baseG > 0)) return null;
 const baseNutr = SWAP_NUTR_PER_G[name];
 if (!baseNutr) return null;
 const target = LIGHT_SWAP_MAP[name];
 if (target && SWAP_NUTR_PER_G[target]) {
 const targetNutr = SWAP_NUTR_PER_G[target];
 if (Number(targetNutr[0]) < Number(baseNutr[0])) {
 return { name: target, g: baseG, note: `Light: ${target} zamiast ${name}` };
 }
 }
 if (LIGHT_OIL_KEYS.has(name) && baseG >= 5) {
 const reducedG = Math.max(2, Math.round(baseG * 0.5));
 if (reducedG < baseG) {
 return { name, g: reducedG, note: 'Light: −50% tłuszczu' };
 }
 }
 return null;
 }

 function recipeLightSavings(rec) {
 if (!rec || !Array.isArray(rec.ing) || (rec.manualMacros && Number(rec.manualMacros.kcal) > 0)) return 0;
 const cacheKey = `${rec.id}:${state.kcal}`;
 const cached = _lightSavingsCache.get(cacheKey);
 if (cached !== undefined) return cached;
 let saved = 0;
 for (let i = 0; i < rec.ing.length; i++) {
 const item = rec.ing[i];
 if (!item || !item.name) continue;
 const baseG = ingredientGramsForKcal(rec, i, state.kcal);
 const rule = lightRuleForIngredient(item.name, baseG);
 if (!rule) continue;
 const baseNutr = SWAP_NUTR_PER_G[item.name] || [0];
 const lightNutr = SWAP_NUTR_PER_G[rule.name] || [0];
 const diff = Math.round(baseG * baseNutr[0]) - Math.round(rule.g * lightNutr[0]);
 if (diff > 0) saved += diff;
 }
 _lightSavingsCache.set(cacheKey, saved);
 return saved;
 }

 function satietyIndex(macros) {
 if (!macros || !(Number(macros.kcal) > 0)) return 0;
 return Math.round((Number(macros.b || 0) / Number(macros.kcal)) * 1000) / 10;
 }

 function satietyBadgeHtml(macros, { compact = false } = {}) {
 const p100 = satietyIndex(macros);
 if (!(p100 > 0)) return '';
 if (p100 >= 9.0) {
 return `<span class="satiety-badge is-top" title="Bardzo sycące: ${fmtNum(p100)} g białka na 100 kcal">🔥 B: ${fmtNum(p100)}/100</span>`;
 }
 if (p100 >= 8.0) {
 return `<span class="satiety-badge is-good" title="Sycące: ${fmtNum(p100)} g białka na 100 kcal">B: ${fmtNum(p100)}/100</span>`;
 }
 return compact ? '' : `<span class="satiety-inline" title="${fmtNum(p100)} g białka na 100 kcal">B: ${fmtNum(p100)}/100</span>`;
 }

 function getTodayRemainingKcal() {
 if (typeof PostepyApp === 'undefined' || typeof PostepyApp.getTodaySnapshot !== 'function') return null;
 const snap = PostepyApp.getTodaySnapshot();
 if (!snap || !(Number(snap.targetKcal) > 0)) return null;
 return Math.round(Number(snap.targetKcal) - Number(snap.eatenKcal || 0));
 }

 const _PL_MAP = {
 'ą': 'a', 'ć': 'c', 'ę': 'e', 'ł': 'l', 'ń': 'n', 'ó': 'o', 'ś': 's', 'ź': 'z', 'ż': 'z'
 };
 function foldPolishText(str) {
 return String(str || '').toLowerCase().replace(/[ąćęłńóśźż]/g, ch => _PL_MAP[ch] || ch);
 }
 function tokenizeSearchText(str) {
 const folded = foldPolishText(str);
 const raw = folded.split(/[^a-z0-9]+/);
 const out = [];
 for (let i = 0; i < raw.length; i++) {
 if (raw[i]) out.push(raw[i]);
 }
 return out;
 }
 function levenshteinWithin(a, b, maxDist) {
 const la = a.length;
 const lb = b.length;
 if (Math.abs(la - lb) > maxDist) return maxDist + 1;
 if (a === b) return 0;
 let prev = new Array(lb + 1);
 let curr = new Array(lb + 1);
 for (let j = 0; j <= lb; j++) prev[j] = j;
 for (let i = 1; i <= la; i++) {
 curr[0] = i;
 let rowMin = curr[0];
 const ca = a.charCodeAt(i - 1);
 for (let j = 1; j <= lb; j++) {
 const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
 let v = prev[j] + 1;
 const ins = curr[j - 1] + 1;
 if (ins < v) v = ins;
 const sub = prev[j - 1] + cost;
 if (sub < v) v = sub;
 curr[j] = v;
 if (v < rowMin) rowMin = v;
 }
 if (rowMin > maxDist) return maxDist + 1;
 const tmp = prev; prev = curr; curr = tmp;
 }
 return prev[lb];
 }

 const SEARCH_SYNONYMS = {
 kura: ['kurczak'],
 kurczaczek: ['kurczak'],
 filet: ['kurczak', 'indyk'],
 indor: ['indyk'],
 pasta: ['makaron'],
 spaghetti: ['makaron'],
 penne: ['makaron'],
 tagliatelle: ['makaron'],
 kluski: ['makaron', 'gnocchi'],
 kartofle: ['ziemniak'],
 kartofel: ['ziemniak'],
 pyry: ['ziemniak'],
 frytki: ['ziemniak'],
 wrap: ['tortilla'],
 wrapy: ['tortilla'],
 burrito: ['tortilla'],
 jajko: ['jaj', 'jaja', 'jajecznica', 'omlet'],
 jajka: ['jaj', 'jaja', 'jajecznica', 'omlet'],
 jajo: ['jaj', 'jaja'],
 jaja: ['jaj', 'jajko', 'jajecznica', 'omlet'],
 kanapka: ['chleb', 'bulka', 'grahamka', 'bajgiel', 'tost'],
 kanapki: ['chleb', 'bulka', 'grahamka', 'bajgiel', 'tost'],
 tost: ['chleb', 'tostowy', 'bajgiel'],
 tosty: ['chleb', 'tostowy', 'bajgiel'],
 bulka: ['bulka', 'grahamka', 'kajzerka', 'bajgiel'],
 bulki: ['bulka', 'grahamka', 'kajzerka', 'bajgiel'],
 serek: ['twarog', 'skyr', 'jogurt'],
 ser: ['twarog', 'mozzarella', 'parmezan', 'feta', 'halloumi', 'cheddar'],
 owsianka: ['owsiane', 'owsianka'],
 platki: ['owsiane'],
 czekolada: ['kakao'],
 czekoladowy: ['kakao'],
 czekoladowe: ['kakao'],
 owoce: ['malin', 'borowk', 'jablk', 'banan', 'truskaw', 'gruszk', 'brzoskw'],
 owoc: ['malin', 'borowk', 'jablk', 'banan', 'truskaw'],
 warzywa: ['brokul', 'pomidor', 'ogorek', 'cukini', 'papryk', 'marchew', 'szpinak'],
 warzywo: ['brokul', 'pomidor', 'ogorek', 'cukini', 'papryk', 'marchew', 'szpinak'],
 ryba: ['losos', 'tunczyk', 'dorsz', 'makrel', 'pstrag'],
 ryby: ['losos', 'tunczyk', 'dorsz', 'makrel', 'pstrag'],
 orzechy: ['orzech', 'migdal', 'nerkow', 'maslo'],
 pomidory: ['pomidor', 'pomidork', 'passat'],
 pomidorow: ['pomidor', 'pomidork', 'passat'],
 slodkie: ['__SWEET__'],
 slodko: ['__SWEET__'],
 deser: ['__SWEET__'],
 wytrawne: ['__SAVORY__'],
 slone: ['__SAVORY__'],
 szybkie: ['__FAST15__'],
 szybko: ['__FAST15__'],
 express: ['__FAST15__'],
 ekspres: ['__FAST15__'],
 bialko: ['__HIGHP__'],
 protein: ['__HIGHP__'],
 proteinowe: ['__HIGHP__'],
 wysokobialkowe: ['__HIGHP__']
 };

 function getRecipeSearchEntry(rec) {
 if (!rec) return null;
 let entry = _recipeSearchCache.get(rec.id);
 if (entry) return entry;
 const titleFolded = foldPolishText(rec.name || '');
 const titleTokens = tokenizeSearchText(titleFolded);
 const ingTextFolded = (rec.ing || []).map(i => (i && i.name ? foldPolishText(i.name) : '')).join(' ');
 const ingTokens = tokenizeSearchText(ingTextFolded);
 const titleSet = new Set(titleTokens);
 const ingSet = new Set(ingTokens);
 const vocab = Array.from(new Set([...titleTokens, ...ingTokens]));
 entry = {
 titleFolded,
 titleTokens,
 ingTextFolded,
 ingTokens,
 titleSet,
 ingSet,
 vocab,
 allFolded: `${titleFolded} ${ingTextFolded}`,
 taste: rec.taste || '',
 min: Number(rec.min) || 0
 };
 _recipeSearchCache.set(rec.id, entry);
 return entry;
 }

 function getRecipeSearchText(rec) {
 const entry = getRecipeSearchEntry(rec);
 return entry ? entry.allFolded : '';
 }

 function scoreSingleToken(tok, entry, macrosB) {
 if (!tok) return 0;
 // 1. Bezpośrednie dopasowanie słowa lub prefiksu w tytule
 if (entry.titleSet.has(tok)) return 120;
 if (tok.length >= 2) {
 for (let i = 0; i < entry.titleTokens.length; i++) {
 const w = entry.titleTokens[i];
 if (w.startsWith(tok) || (tok.length >= 4 && w.length >= 4 && tok.startsWith(w))) return 88;
 }
 if (tok.length >= 3 && entry.titleFolded.includes(tok)) return 76;
 }
 // 2. Dopasowanie w składnikach (dokładne / prefiks / rdzeń)
 if (entry.ingSet.has(tok)) return 58;
 if (tok.length >= 2) {
 for (let i = 0; i < entry.ingTokens.length; i++) {
 const w = entry.ingTokens[i];
 if (w.startsWith(tok) || (tok.length >= 4 && w.length >= 4 && tok.startsWith(w))) return 44;
 }
 if (tok.length >= 3 && entry.ingTextFolded.includes(tok)) return 36;
 }
 // 3. Słownik synonimów i aliasów kategorii (słodkie, szybkie, białko, kura, pasta...)
 const syns = SEARCH_SYNONYMS[tok];
 if (syns) {
 for (let s = 0; s < syns.length; s++) {
 const syn = syns[s];
 if (syn === '__SWEET__' && entry.taste === 'sweet') return 42;
 if (syn === '__SAVORY__' && entry.taste === 'savory') return 42;
 if (syn === '__FAST15__' && entry.min > 0 && entry.min <= 15) return 42;
 if (syn === '__HIGHP__' && typeof macrosB === 'number' && macrosB >= 40) return 42;
 if (syn.startsWith('__')) continue;
 if (entry.titleFolded.includes(syn)) return 46;
 if (entry.ingTextFolded.includes(syn)) return 34;
 }
 }
 // 4. Tolerancja literówek (bounded Levenshtein)
 if (tok.length >= 4) {
 const maxDist = tok.length >= 7 ? 2 : 1;
 let best = 0;
 for (let i = 0; i < entry.vocab.length; i++) {
 const w = entry.vocab[i];
 if (w.length < 3) continue;
 const d = levenshteinWithin(tok, w, maxDist);
 if (d <= maxDist) {
 const pts = (entry.titleSet.has(w) ? 30 : 20) - d * 6;
 if (pts > best) best = pts;
 }
 }
 if (best > 0) return best;
 }
 return 0;
 }

 function scoreRecipeSearch(rec, qTokens, qFolded, macrosB) {
 if (!qTokens || !qTokens.length) return 1;
 const entry = getRecipeSearchEntry(rec);
 if (!entry) return 0;
 let total = 0;
 for (let i = 0; i < qTokens.length; i++) {
 const sc = scoreSingleToken(qTokens[i], entry, macrosB);
 if (sc <= 0) return 0;
 total += sc;
 }
 if (qFolded && entry.titleFolded.includes(qFolded)) total += 55;
 if (qFolded && entry.titleFolded.startsWith(qFolded)) total += 35;
 return total;
 }

 function matchFoldedFuzzy(text, queryRaw) {
 const qTokens = tokenizeSearchText(queryRaw);
 if (!qTokens.length) return true;
 const folded = foldPolishText(text);
 const words = tokenizeSearchText(folded);
 for (let i = 0; i < qTokens.length; i++) {
 const tok = qTokens[i];
 if (folded.includes(tok)) continue;
 const syns = SEARCH_SYNONYMS[tok];
 if (syns && syns.some(s => !s.startsWith('__') && folded.includes(s))) continue;
 if (tok.length >= 4) {
 const maxDist = tok.length >= 7 ? 2 : 1;
 if (words.some(w => w.length >= 3 && levenshteinWithin(tok, w, maxDist) <= maxDist)) continue;
 }
 return false;
 }
 return true;
 }

 function normalizeHomeKey(name) {
 const raw = String(name || '');
 const hit = _homeKeyCache.get(raw);
 if (hit !== undefined) return hit;
 const s = raw.toLowerCase();
 let res;
 if (s.includes('ramen')) res = 'makaron ramen';
 else if (s.includes('makaron')) res = 'makaron (dowolny)';
 else if (s.includes('ryż')) res = 'ryż (dowolny)';
 else if ((s.includes('oliw') && !s.includes('oliwki')) || s.includes('olej z awokado')) res = 'tłuszcz na patelnię';
 else res = s.trim();
 if (_homeKeyCache.size < 2000) _homeKeyCache.set(raw, res);
 return res;
 }

 function prettyHomeLabel(key) {
 if (key === 'makaron ramen') return 'Makaron ramen (suchy)';
 if (key === 'makaron (dowolny)') return 'Makaron (dowolny)';
 if (key === 'ryż (dowolny)') return 'Ryż (dowolny)';
 if (key === 'tłuszcz na patelnię') return 'Tłuszcz na patelnię (oliwa / awokado)';
 return key.charAt(0).toUpperCase() + key.slice(1);
 }

 function homeDept(key) {
 if (key.includes('kurczak') || key.includes('indyk') || key.includes('szynk') || key.includes('pepperoni')) return 'Mięso i wędliny';
 if (key.includes('skyr') || key.includes('twaróg') || key.includes('mleko') || key.includes('jogurt') || key.includes('jaj') || key.includes('ser') || key.includes('mozzarella') || key.includes('parmezan')) return 'Nabiał i jaja';
 if (key.includes('makaron') || key.includes('ryż') || key.includes('chleb') || key.includes('bułk') || key.includes('grahamk') || key.includes('bajgiel') || key.includes('tortill') || key.includes('płatki') || key.includes('ziemniak') || key.includes('gnocchi') || key.includes('mąk')) return 'Zboża, pieczywo i ziemniaki';
 if (key.includes('tłuszcz') || key.includes('masło') || key.includes('orzech') || key.includes('migdał') || key.includes('pestki') || key.includes('musztard') || key.includes('ketchup') || key.includes('passat') || key.includes('kakao') || key.includes('gochujang') || key.includes('erytrytol') || key.includes('sos sojowy') || key.includes('olej sezamowy')) return 'Tłuszcze i dodatki';
 return 'Warzywa i owoce';
 }

 function mealScale(rec) {
 if (state.kcal !== 2200) return 1;
 return KCAL_MULT[rec.meal] || 1;
 }

 function swapOptionsFor(rec, idx) {
 const item = rec && Array.isArray(rec.ing) ? rec.ing[idx] : null;
 if (!item || typeof item.name !== 'string') return [];
 const cacheKey = `${rec.id}:${idx}`;
 const cached = _swapOptionsCache.get(cacheKey);
 if (cached !== undefined) return cached;
 const baseName = item.name;
 const baseNutr = SWAP_NUTR_PER_G[baseName];
 if (!baseNutr) return [];

 const baseG = Number(item.g || 0);
 if (!(baseG > 0)) return [];

 const recId = Number(rec.id);
 let group = null;

 if (SWAP_GROUPS.pasta.includes(baseName)) group = SWAP_GROUPS.pasta;
 else if (SWAP_GROUPS.rice.includes(baseName)) {
 group = recId === 31 ? SWAP_GROUPS.riceCreamy : SWAP_GROUPS.rice;
 } else if (baseName === 'Oliwa z oliwek' || baseName === 'Olej z awokado rafinowany') {
 if (baseG <= 1) return [];
 group = SWAP_GROUPS.fat;
 } else if (baseName === 'Oliwa z oliwek łagodna') {
 if (baseG <= 1) return [];
 group = SWAP_GROUPS.fatMild;
 } else if (SWAP_GROUPS.poultry.includes(baseName)) {
 group = SWAP_GROUPS.poultry;
 } else if (SWAP_GROUPS.ham.includes(baseName)) {
 group = PIZZA_SWAP_IDS.has(recId) ? SWAP_GROUPS.hamPizza : SWAP_GROUPS.ham;
 } else if (baseName === 'Mozzarella' && PIZZA_SWAP_IDS.has(recId)) {
 group = SWAP_GROUPS.cheesePizzaFull;
 } else if (baseName === 'Mozzarella light' && PIZZA_SWAP_IDS.has(recId)) {
 group = SWAP_GROUPS.cheesePizza;
 } else if (SWAP_GROUPS.nuts.includes(baseName)) {
 group = BERRY_ONLY_FRUIT_IDS.has(recId) || recId === 92 || recId === 108 ? SWAP_GROUPS.nutsSoft : SWAP_GROUPS.nuts;
 } else if (SWAP_GROUPS.breadFull.includes(baseName)) {
 if (NO_BAGEL_BREAD_IDS.has(recId)) group = SWAP_GROUPS.breadNoBagel;
 else if (NO_RYE_BREAD_IDS.has(recId)) group = SWAP_GROUPS.breadNoRye;
 else group = SWAP_GROUPS.breadFull;
 } else if (baseName === 'Chleb tostowy pełnoziarnisty') {
 if (recId === 19 || recId === 46) group = SWAP_GROUPS.toastSwap;
 else if (recId === 107) group = SWAP_GROUPS.breadNoRye;
 } else if (SWAP_GROUPS.fruitCold.includes(baseName)) {
 if (BERRY_ONLY_FRUIT_IDS.has(recId)) group = SWAP_GROUPS.fruitBerry;
 else if (COLD_FRUIT_IDS.has(recId)) group = SWAP_GROUPS.fruitCold;
 else if (recId === 1 || recId === 20 || recId === 77 || recId === 94 || recId === 102) group = SWAP_GROUPS.fruitWarm;
 } else if (SWAP_GROUPS.vegCold.includes(baseName)) {
 if (WARM_TOMATO_IDS.has(recId)) group = SWAP_GROUPS.vegWarmTom;
 else if (WRAP_VEG_IDS.has(recId)) group = SWAP_GROUPS.vegWrap;
 else if (COLD_VEG_IDS.has(recId)) {
 if (NO_CUCUMBER_VEG_IDS.has(recId)) {
 group = SWAP_GROUPS.vegCold.filter(x => x !== 'Ogórek zielony');
 } else if (NO_TOMATO_VEG_IDS.has(recId)) {
 group = SWAP_GROUPS.vegColdNoTom;
 } else {
 group = SWAP_GROUPS.vegCold;
 }
 }
 } else if (SWAP_GROUPS.greensCold.includes(baseName) && COLD_GREENS_IDS.has(recId)) {
 group = SWAP_GROUPS.greensCold;
 } else if (SWAP_GROUPS.potato.includes(baseName)) {
 group = SWAP_GROUPS.potato;
 } else if (ALL_CONTEXT_DAIRY.has(baseName)) {
 if (SPREAD_DAIRY_IDS.has(recId)) group = SWAP_GROUPS.dairySpread;
 else if (PASTA_SAUCE_DAIRY_IDS.has(recId)) group = SWAP_GROUPS.dairyPastaSauce;
 else if (DESSERT_CREAM_DAIRY_IDS.has(recId)) group = SWAP_GROUPS.dairyDessertCream;
 else if (YOGURT_SAUCE_DAIRY_IDS.has(recId)) group = SWAP_GROUPS.dairyYogurtSauce;
 else group = SWAP_GROUPS.dairySpoon;
 }

 if (!Array.isArray(group)) return [];

 const targetKcal = baseG * Number(baseNutr[0] || 0);
 const opts = group
 .filter(cand => cand && cand !== baseName && SWAP_NUTR_PER_G[cand] && Number(SWAP_NUTR_PER_G[cand][0]) > 0)
 .map(cand => {
 const candNutr = SWAP_NUTR_PER_G[cand];
 const rawG = targetKcal / Number(candNutr[0]);
 const g = Math.max(1, Math.round(rawG));
 const kcalDiff = Math.abs(g * Number(candNutr[0]) - targetKcal);
 return { name: cand, g, kcalDiff };
 })
 .filter(opt => opt.kcalDiff <= 15);
 _swapOptionsCache.set(cacheKey, opts);
 return opts;
 }

 function resolvedIngredients(rec) {
 const scale = mealScale(rec);
 const isLight = Boolean(state.lightRecipes && state.lightRecipes.has(rec.id));
 return (rec.ing || []).map((item, idx) => {
 const key = `${rec.id}:${idx}`;
 const chosen = state.swaps.get(key);
 const options = swapOptionsFor(rec, idx);
 const matchedOpt = chosen ? options.find(o => o.name === chosen) : null;
 let activeName = matchedOpt ? matchedOpt.name : item.name;
 const origScaledG = matchedOpt
 ? Math.max(1, Math.round(matchedOpt.g * scale))
 : ingredientGramsForKcal(rec, idx, state.kcal);
 let scaledG = origScaledG;
 let lightApplied = false;
 let lightNote = '';
 if (isLight && !matchedOpt) {
 const rule = lightRuleForIngredient(item.name, origScaledG);
 if (rule) {
 activeName = rule.name;
 scaledG = rule.g;
 lightApplied = true;
 lightNote = rule.note;
 }
 }
 const nutr = SWAP_NUTR_PER_G[activeName] || [0, 0, 0, 0];
 const kcal = Math.round(scaledG * nutr[0]);
 const b = scaledG * nutr[1];
 const t = scaledG * nutr[2];
 const w = scaledG * nutr[3];
 const unitLabel = (matchedOpt || lightApplied)
 ? formatDisplayUnit(activeName, scaledG, `${scaledG} g`)
 : formatDisplayUnit(activeName, scaledG, state.kcal === 2200 ? (pieceLabel(item, scaledG) || `${scaledG} g`) : item.unit);

 const homeKey = normalizeHomeKey(activeName);
 const hasBaseInHome = state.home.has(homeKey);
 const availableSwapInHome = !hasBaseInHome && options.some(o => state.home.has(normalizeHomeKey(o.name)));

 return {
 idx,
 key,
 baseName: item.name,
 name: activeName,
 homeKey,
 isSwapped: Boolean(matchedOpt),
 lightApplied,
 lightNote,
 options,
 g: scaledG,
 unitLabel,
 kcal,
 b,
 t,
 w,
 hasBaseInHome,
 availableSwapInHome,
 label: item.label || ''
 };
 });
 }

 function recipeMacros(rec, precomputedRows) {
 if (rec && rec.manualMacros && Number(rec.manualMacros.kcal) > 0) {
 const s = mealScale(rec);
 return {
 kcal: Number(rec.manualMacros.kcal) * s,
 b: Number(rec.manualMacros.b || 0) * s,
 t: Number(rec.manualMacros.t || 0) * s,
 w: Number(rec.manualMacros.w || 0) * s
 };
 }
 const rows = Array.isArray(precomputedRows) ? precomputedRows : resolvedIngredients(rec);
 return rows.reduce((acc, r) => {
 acc.kcal += r.kcal;
 acc.b += r.b;
 acc.t += r.t;
 acc.w += r.w;
 return acc;
 }, { kcal: 0, b: 0, t: 0, w: 0 });
 }

 const V13_EXTRAS_KEY = 'jadlospis_v13_extras';
 const QUICK_TAGS = ['Hit', 'Na szybko', 'Do poprawy'];
 const ONBOARDING_STAPLES = [
 'Jaja kurze', 'Skyr naturalny', 'Twaróg chudy', 'Jogurt naturalny 2%',
 'Mleko 1,5%', 'Pierś z kurczaka surowa', 'Szynka z piersi indyka',
 'Płatki owsiane górskie', 'Chleb tostowy pełnoziarnisty', 'Banan',
 'Oliwa z oliwek', 'Passata pomidorowa', 'Makaron pełnoziarnisty', 'Ryż (dowolny)'
 ];

 function sanitizeRecipeMeta(raw) {
 if (!raw || typeof raw !== 'object') return {};
 const out = {};
 Object.entries(raw).forEach(([k, v]) => {
 const id = Number(k);
 if (!Number.isFinite(id) || id <= 0 || !v || typeof v !== 'object') return;
 const rating = Math.min(5, Math.max(0, Math.round(Number(v.rating) || 0)));
 const tags = Array.isArray(v.tags) ? Array.from(new Set(v.tags.filter(t => typeof t === 'string' && QUICK_TAGS.includes(t)))) : [];
 const note = typeof v.note === 'string' ? v.note.slice(0, 400) : '';
 if (rating > 0 || tags.length > 0 || note.trim()) out[id] = { rating, tags, note };
 });
 return out;
 }

 function sanitizeCustomRecipe(raw) {
 if (!raw || typeof raw !== 'object') return null;
 const id = Number(raw.id);
 if (!Number.isFinite(id) || id < 1001) return null;
 const name = String(raw.name || '').trim().slice(0, 80);
 if (!name) return null;
 const meal = ['s', 'o', 'k'].includes(raw.meal) ? raw.meal : 'o';
 const taste = raw.taste === 'sweet' ? 'sweet' : 'savory';
 const min = Math.max(1, Math.min(240, Math.round(Number(raw.min) || 20)));
 const note = String(raw.note || '').trim().slice(0, 300);
 const steps = Array.isArray(raw.steps)
 ? raw.steps.map(s => String(s || '').trim()).filter(Boolean).slice(0, 20)
 : [];
 const ing = Array.isArray(raw.ing)
 ? raw.ing
 .map(it => ({
 name: String((it && it.name) || '').trim().slice(0, 80),
 g: Math.max(1, Math.round(Number((it && it.g) || 0))),
 unit: String((it && it.unit) || `${Math.max(1, Math.round(Number((it && it.g) || 0)))} g`)
 }))
 .filter(it => it.name && it.g > 0)
 .slice(0, 30)
 : [];
 const mm = raw.manualMacros && Number(raw.manualMacros.kcal) > 0
 ? {
 kcal: Math.round(Number(raw.manualMacros.kcal)),
 b: Math.max(0, Math.round((Number(raw.manualMacros.b) || 0) * 10) / 10),
 t: Math.max(0, Math.round((Number(raw.manualMacros.t) || 0) * 10) / 10),
 w: Math.max(0, Math.round((Number(raw.manualMacros.w) || 0) * 10) / 10)
 }
 : null;
 return { id: Math.round(id), meal, taste, min, name, note, ing, steps: steps.length ? steps : ['Przygotuj według własnych preferencji.'], manualMacros: mm, isCustom: true };
 }

 function syncCustomRecipesIntoRegistry() {
 for (let i = RECIPES.length - 1; i >= 0; i--) {
 if (RECIPES[i] && (RECIPES[i].isCustom || Number(RECIPES[i].id) >= 1001)) {
 BY_ID.delete(RECIPES[i].id);
 RECIPES.splice(i, 1);
 }
 }
 (state.customRecipes || []).forEach(r => {
 if (!r || !r.isCustom) return;
 RECIPES.push(r);
 BY_ID.set(r.id, r);
 });
 if (typeof _cachedHomeKeys !== 'undefined') _cachedHomeKeys = null;
 if (typeof invalidateRecipeCaches === 'function') invalidateRecipeCaches();
 if (typeof invalidateHomeShopCount === 'function') invalidateHomeShopCount();
 }

 function nextCustomRecipeId() {
 const maxId = (state.customRecipes || []).reduce((m, r) => Math.max(m, Number(r.id) || 1000), 1000);
 return maxId + 1;
 }

 function applyTheme(theme) {
 state.theme = theme === 'light' ? 'light' : 'dark';
 try {
 if (state.theme === 'light') document.documentElement.setAttribute('data-theme', 'light');
 else document.documentElement.removeAttribute('data-theme');
 const meta = document.querySelector('meta[name="theme-color"]');
 if (meta) meta.setAttribute('content', state.theme === 'light' ? '#f1f5f9' : '#020617');
 } catch (_) {}
 }

 function loadV13Extras() {
 try {
 const raw = localStorage.getItem(V13_EXTRAS_KEY);
 const hasExisting = Boolean(
 localStorage.getItem('jadlospis_stan') ||
 localStorage.getItem('jadlospis_postepy_v1') ||
 localStorage.getItem('jadlospis_bak')
 );
 if (raw) {
 const p = JSON.parse(raw);
 if (p && typeof p === 'object') {
 state.theme = p.theme === 'light' ? 'light' : 'dark';
 state.onboardingDone = typeof p.onboardingDone === 'boolean' ? p.onboardingDone : true;
 state.sortMode = ['rating', 'satiety'].includes(p.sortMode) ? p.sortMode : 'default';
 state.compactCards = typeof p.compactCards === 'boolean' ? p.compactCards : true;
 state.lightRecipes = new Set(Array.isArray(p.lightRecipes) ? p.lightRecipes.map(Number).filter(n => Number.isFinite(n) && n > 0) : []);
 state.recipeMeta = sanitizeRecipeMeta(p.recipeMeta);
 state.customRecipes = Array.isArray(p.customRecipes) ? p.customRecipes.map(sanitizeCustomRecipe).filter(Boolean) : [];
 }
 } else {
 state.theme = 'dark';
 state.compactCards = true;
 state.lightRecipes = new Set();
 state.onboardingDone = hasExisting;
 state.showOnboarding = !hasExisting;
 state.onboardingStep = 0;
 }
 } catch (_) {
 state.theme = 'dark';
 state.compactCards = true;
 state.lightRecipes = new Set();
 state.onboardingDone = true;
 }
 applyTheme(state.theme);
 syncCustomRecipesIntoRegistry();
 }

 function saveV13Extras() {
 try {
 localStorage.setItem(V13_EXTRAS_KEY, JSON.stringify({
 theme: state.theme,
 onboardingDone: Boolean(state.onboardingDone),
 sortMode: ['rating', 'satiety'].includes(state.sortMode) ? state.sortMode : 'default',
 compactCards: Boolean(state.compactCards),
 lightRecipes: Array.from(state.lightRecipes || []),
 recipeMeta: state.recipeMeta || {},
 customRecipes: state.customRecipes || []
 }));
 } catch (_) {}
 }

 function getRecipeMeta(id) {
 const m = (state.recipeMeta && state.recipeMeta[id]) || null;
 return {
 rating: m ? (Number(m.rating) || 0) : 0,
 tags: m && Array.isArray(m.tags) ? m.tags : [],
 note: m && typeof m.note === 'string' ? m.note : ''
 };
 }

 function formatShareRecipeText(rec) {
 const rows = resolvedIngredients(rec);
 const m = recipeMacros(rec);
 const um = getRecipeMeta(rec.id);
 const lines = [
 `${rec.name} (${MEAL_LABEL[rec.meal] || ''}, ${rec.min} min)`,
 `Tryb ~${state.kcal} kcal: ${Math.round(m.kcal)} kcal | B: ${fmtNum(m.b)} g | T: ${fmtNum(m.t)} g | W: ${fmtNum(m.w)} g`,
 ''
 ];
 if (rows.length) {
 lines.push('Składniki:');
 rows.forEach(r => lines.push(`• ${r.name}: ${r.unitLabel || `${r.g} g`}`));
 lines.push('');
 }
 if (Array.isArray(rec.steps) && rec.steps.length) {
 lines.push('Przygotowanie:');
 rec.steps.forEach((st, i) => lines.push(`${i + 1}. ${st}`));
 }
 if (um.note.trim()) {
 lines.push('', `Notatka: ${um.note.trim()}`);
 }
 return lines.join('\n');
 }

 async function shareRecipe(rec) {
 const text = formatShareRecipeText(rec);
 try {
 if (navigator.share && typeof navigator.share === 'function') {
 await navigator.share({ title: rec.name, text });
 showToast('Udostępniono przepis');
 return;
 }
 } catch (err) {
 if (err && err.name === 'AbortError') return;
 }
 copyToClipboard(text, 'Skopiowano przepis do schowka');
 }

 function renderSettingsModal() {
 const hiddenIds = Array.from(state.hidden || [])
 .map(Number)
 .filter(id => BY_ID.has(id))
 .sort((a, b) => a - b);
 const hiddenListHtml = hiddenIds.length
 ? hiddenIds.map(id => {
 const rec = BY_ID.get(id);
 if (!rec) return '';
 return `
 <div class="hidden-rec-row">
 <div class="hidden-rec-info">
 <span class="hidden-rec-name">${esc(rec.name)}</span>
 <span class="hidden-rec-meta">${esc(MEAL_LABEL[rec.meal] || '')} · ⏱ ${rec.min} min</span>
 </div>
 <button type="button" data-action="unhide-recipe" data-id="${rec.id}" class="hidden-rec-restore">Przywróć</button>
 </div>
 `;
 }).join('')
 : `<p class="v13-settings-empty">Brak ukrytych przepisów — wszystkie dania są widoczne na liście i w losowaniu.</p>`;

 return `
 <div class="v13-modal-backdrop" data-action="settings-backdrop">
 <div class="v13-modal v13-settings-modal" role="dialog" aria-modal="true" aria-label="Ustawienia">
 <div class="v13-settings-head">
 <div>
 <h3>⚙️ Ustawienia</h3>
 <p class="v13-sub" style="margin-bottom:0;">Wygląd, lista przepisów, ukryte dania i kopia danych.</p>
 </div>
 <button type="button" data-action="close-settings" class="v13-close-btn" aria-label="Zamknij ustawienia">✕</button>
 </div>

 <div class="v13-settings-section">
 <h4 class="v13-settings-label">Wygląd i lista przepisów</h4>
 <div class="v13-settings-grid">
 <button type="button" data-action="toggle-theme" class="v13-setting-tile">
 <span class="v13-tile-icon">${state.theme === 'light' ? '☀️' : '🌙'}</span>
 <span class="v13-tile-text">
 <strong>Motyw</strong>
 <small>${state.theme === 'light' ? 'Jasny' : 'Ciemny'}</small>
 </span>
 </button>
 <button type="button" data-action="toggle-compact-cards" class="v13-setting-tile ${state.compactCards ? 'active' : ''}">
 <span class="v13-tile-icon">${state.compactCards ? '▦' : '☰'}</span>
 <span class="v13-tile-text">
 <strong>Karty przepisów</strong>
 <small>${state.compactCards ? 'Kompaktowe' : 'Rozwinięte'}</small>
 </span>
 </button>
 </div>
 </div>

 <div class="v13-settings-section">
 <h4 class="v13-settings-label">Dźwięk minutnika</h4>
 <button type="button" data-action="test-sound" class="v13-settings-wide-btn">
 <span>🔊 Test dźwięku</span>
 <small>Sprawdź głośność i odblokuj audio na iPhone</small>
 </button>
 </div>

 <div class="v13-settings-section">
 <div class="v13-settings-sec-head">
 <h4 class="v13-settings-label" style="margin:0;">Ukryte przepisy (${hiddenIds.length})</h4>
 ${hiddenIds.length > 0 ? `<button type="button" data-action="unhide-all" class="v13-link-btn">Przywróć wszystkie</button>` : ''}
 </div>
 <div class="hidden-rec-list">${hiddenListHtml}</div>
 </div>

 <div class="v13-settings-section">
 <h4 class="v13-settings-label">Kopia zapasowa i konfiguracja</h4>
 <div class="v13-settings-grid">
 <button type="button" data-action="export-json" class="v13-setting-tile">
 <span class="v13-tile-icon">💾</span>
 <span class="v13-tile-text">
 <strong>Zapisz .json</strong>
 <small>Pełna kopia pliku</small>
 </span>
 </button>
 <button type="button" data-action="copy-jm1" class="v13-setting-tile">
 <span class="v13-tile-icon">📋</span>
 <span class="v13-tile-text">
 <strong>Kopiuj kod</strong>
 <small>Kod kopii JM1</small>
 </span>
 </button>
 </div>
 <div class="v13-settings-backup-note">${backupReminderHtml()}</div>
 <button type="button" data-action="open-onboarding" class="v13-settings-onb-btn">👋 Uruchom ponownie konfigurację startową</button>
 </div>
 </div>
 </div>
 `;
 }

 function renderV13Modals() {
 let root = document.getElementById('v13-modal-root');
 if (!state.showOnboarding && !state.showCustomModal && !state.showSettingsModal) {
 if (root) root.remove();
 return;
 }
 if (!root) {
 root = document.createElement('div');
 root.id = 'v13-modal-root';
 document.body.appendChild(root);
 }
 if (state.showOnboarding) {
 const step = Math.min(2, Math.max(0, Number(state.onboardingStep) || 0));
 const curP = (typeof PostepyApp !== 'undefined' && PostepyApp.getData) ? (PostepyApp.getData().settings.targetProtein || '') : '';
 const dots = [0, 1, 2].map(i => `<span class="${i <= step ? 'active' : ''}"></span>`).join('');
 let body = '';
 if (step === 0) {
 body = `
 <h3>Witaj w Jadłospisie 👋</h3>
 <p class="v13-sub">Ustaw szybkie cele — zawsze możesz je zmienić później w ustawieniach.</p>
 <div class="v13-field">
 <label>Tryb kalorii</label>
 <div class="v13-chip-grid">
 ${[1600, 2200].map(k => `<button type="button" data-action="onb-kcal" data-kcal="${k}" class="v13-chip ${state.kcal === k ? 'active' : ''}">~${k} kcal</button>`).join('')}
 </div>
 </div>
 <div class="v13-field">
 <label>Cel białka (g/dzień, opcjonalnie)</label>
 <input type="number" id="onb-protein-input" value="${esc(curP)}" min="20" max="400" placeholder="np. 110">
 </div>
 `;
 } else if (step === 1) {
 body = `
 <h3>Jakie dania lubisz najbardziej?</h3>
 <p class="v13-sub">Ustawimy domyślny filtr przepisów i losowania.</p>
 <div class="v13-chip-grid">
 ${[['all', 'Wszystkie'], ['sweet', 'Na słodko'], ['savory', 'Wytrawne']].map(([v, lbl]) =>
 `<button type="button" data-action="onb-filter" data-filter="${v}" class="v13-chip ${state.filter === v ? 'active' : ''}">${lbl}</button>`
 ).join('')}
 </div>
 `;
 } else {
 body = `
 <h3>Co masz zwykle w domu?</h3>
 <p class="v13-sub">Zaznacz podstawy, a apka od razu pokaże, co możesz ugotować.</p>
 <div class="v13-chip-grid">
 ${ONBOARDING_STAPLES.map(name => {
 const hk = normalizeHomeKey(name);
 return `<button type="button" data-action="onb-home" data-key="${esc(hk)}" class="v13-chip ${state.home.has(hk) ? 'active' : ''}">${esc(name)}</button>`;
 }).join('')}
 </div>
 `;
 }
 root.innerHTML = `
 <div class="v13-modal-backdrop" data-action="onb-backdrop">
 <div class="v13-modal" role="dialog" aria-modal="true">
 <div class="v13-steps-dots">${dots}</div>
 ${body}
 <div class="v13-modal-actions">
 <button type="button" data-action="onb-skip" class="v13-btn-ghost">Pomiń</button>
 <div class="flex items-center gap-2">
 ${step > 0 ? '<button type="button" data-action="onb-prev" class="v13-btn-ghost">Wstecz</button>' : ''}
 ${step < 2
 ? '<button type="button" data-action="onb-next" class="v13-btn-primary">Dalej →</button>'
 : '<button type="button" data-action="onb-finish" class="v13-btn-emerald">Gotowe ✓</button>'}
 </div>
 </div>
 </div>
 </div>
 `;
 return;
 }
 if (state.showCustomModal) {
 root.innerHTML = `
 <div class="v13-modal-backdrop">
 <div class="v13-modal" role="dialog" aria-modal="true">
 <h3>Dodaj własny przepis</h3>
 <p class="v13-sub">Trafi do listy, planu, zakupów i kopii zapasowej .json (ID od 1001 wzwyż).</p>
 <div class="v13-field">
 <label>Nazwa dania *</label>
 <input type="text" id="cr-name" maxlength="80" placeholder="np. Omlet szpinakowy z kurczakiem">
 </div>
 <div class="v13-grid-2">
 <div class="v13-field">
 <label>Pora dnia</label>
 <select id="cr-meal">
 <option value="s">Śniadanie</option>
 <option value="o" selected>Obiad</option>
 <option value="k">Kolacja</option>
 </select>
 </div>
 <div class="v13-field">
 <label>Smak</label>
 <select id="cr-taste">
 <option value="savory" selected>Wytrawne</option>
 <option value="sweet">Na słodko</option>
 </select>
 </div>
 </div>
 <div class="v13-grid-2">
 <div class="v13-field">
 <label>Czas przygotowania (min)</label>
 <input type="number" id="cr-min" min="1" max="240" value="15">
 </div>
 <div class="v13-field">
 <label>Krótka notatka (opcjonalnie)</label>
 <input type="text" id="cr-note" maxlength="200" placeholder="np. świetny na ciepło">
 </div>
 </div>
 <div class="v13-field">
 <label>Makro dla ~1600 kcal (zostaw puste, jeśli liczysz ze składników)</label>
 <div class="v13-grid-4">
 <input type="number" id="cr-kcal" placeholder="kcal" min="1" max="5000">
 <input type="number" id="cr-b" placeholder="B g" min="0" max="500" step="0.1">
 <input type="number" id="cr-t" placeholder="T g" min="0" max="500" step="0.1">
 <input type="number" id="cr-w" placeholder="W g" min="0" max="500" step="0.1">
 </div>
 </div>
 <div class="v13-field">
 <label>Składniki (jeden w linii, np. „Pierś z kurczaka surowa: 150”)</label>
 <textarea id="cr-ing" rows="4" placeholder="Pierś z kurczaka surowa: 150&#10;Jaja kurze: 110&#10;Szpinak świeży: 50"></textarea>
 </div>
 <div class="v13-field">
 <label>Kroki przygotowania (jeden w linii)</label>
 <textarea id="cr-steps" rows="3" placeholder="Podsmaż kurczaka.&#10;Dodaj szpinak i jajka."></textarea>
 </div>
 <div class="v13-modal-actions">
 <button type="button" data-action="cr-cancel" class="v13-btn-ghost">Anuluj</button>
 <button type="button" data-action="cr-save" class="v13-btn-emerald">Zapisz przepis</button>
 </div>
 </div>
 </div>
 `;
 return;
 }
 if (state.showSettingsModal) {
 root.innerHTML = renderSettingsModal();
 }
 }

 function saveState() {
 const day0 = state.days[0] || { s: null, o: null, k: null };
 const payload = {
 kcal: state.kcal,
 portions: portionMult(),
 filter: state.filter,
 activeDay: state.activeDay,
 daysAnchorDate: state.daysAnchorDate,
 days: state.days,
 picked: day0,
 home: Array.from(state.home),
 stock: state.stock,
 bought: Array.from(state.bought),
 separateHomeShop: state.separateHomeShop,
 favs: Array.from(state.favs),
 hidden: Array.from(state.hidden),
 doneSteps: Array.from(state.doneSteps),
 cookingCheckedIngs: Array.from(state.cookingCheckedIngs),
 timer: state.timer && (state.timer.running || state.timer.remSec > 0 || state.timer.done) ? {
 label: state.timer.label || 'Minutnik',
 totalSec: Number(state.timer.totalSec) || 0,
 remSec: Number(state.timer.remSec) || 0,
 endTime: state.timer.endTime || null,
 running: Boolean(state.timer.running),
 done: Boolean(state.timer.done)
 } : null
 };
 setCookie('jadlospis_stan', JSON.stringify(payload));
 syncHashBackup();
 }

 let _saveStateDebounceTimer = null;
 let _saveV13DebounceTimer = null;

 function scheduleSaveStateDebounced() {
 if (_saveStateDebounceTimer) clearTimeout(_saveStateDebounceTimer);
 _saveStateDebounceTimer = setTimeout(() => {
 _saveStateDebounceTimer = null;
 saveState();
 }, 280);
 }

 function scheduleSaveV13Debounced() {
 if (_saveV13DebounceTimer) clearTimeout(_saveV13DebounceTimer);
 _saveV13DebounceTimer = setTimeout(() => {
 _saveV13DebounceTimer = null;
 saveV13Extras();
 }, 280);
 }

 function flushPendingSaves() {
 if (_saveStateDebounceTimer) {
 clearTimeout(_saveStateDebounceTimer);
 _saveStateDebounceTimer = null;
 saveState();
 }
 if (_saveV13DebounceTimer) {
 clearTimeout(_saveV13DebounceTimer);
 _saveV13DebounceTimer = null;
 saveV13Extras();
 }
 }

 function saveSwaps() {
 invalidateHomeShopCount();
 const obj = {};
 state.swaps.forEach((v, k) => {
 obj[k] = v;
 });
 setCookie('jadlospis_zamienniki', JSON.stringify(obj));
 syncHashBackup();
 }

 function saveHomeShop() {
 invalidateHomeShopCount();
 const obj = {};
 state.homeShop.forEach((v, k) => {
 obj[String(k)] = v;
 });
 setCookie('jadlospis_lista_dom', JSON.stringify(obj));
 syncHashBackup();
 }

 function saveHomeShopBought() {
 setCookie('jadlospis_lista_dom_kupione', JSON.stringify(Array.from(state.homeShopBought)));
 syncHashBackup();
 }

 function encodeBackupCode() {
 const day0 = state.days[0] || { s: null, o: null, k: null };
 const swapsObj = {};
 state.swaps.forEach((v, k) => { swapsObj[k] = v; });
 const homeShopObj = {};
 state.homeShop.forEach((v, k) => { homeShopObj[String(k)] = v; });

 const obj = {
 v: 2,
 s: day0.s,
 o: day0.o,
 k: day0.k,
 ad: state.activeDay,
 an: state.daysAnchorDate || '',
 days: state.days,
 kcal: state.kcal,
 p: portionMult(),
 f: state.filter,
 d: Array.from(state.home),
 sk: sanitizeStock(state.stock),
 ra: loadReceiptAliases(),
 c: Array.from(state.bought),
 sw: swapsObj,
 hs: homeShopObj,
 hsb: Array.from(state.homeShopBought),
 fav: Array.from(state.favs),
 hid: Array.from(state.hidden)
 };
 const json = JSON.stringify(obj);
 const bytes = new TextEncoder().encode(json);
 let bin = '';
 for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
 return 'JM2-' + btoa(bin);
 }

 function sanitizeDayObj(rawDay) {
 const d = rawDay && typeof rawDay === 'object' ? rawDay : {};
 return {
 s: typeof d.s === 'number' && BY_ID.has(d.s) ? d.s : null,
 o: typeof d.o === 'number' && BY_ID.has(d.o) ? d.o : null,
 k: typeof d.k === 'number' && BY_ID.has(d.k) ? d.k : null
 };
 }

 function applyBackupCode(rawCode, { silent = false } = {}) {
 const trimmed = String(rawCode || '').trim().replace(/^JM([12])\s*[–—-]\s*/i, (_, ver) => `JM${ver}-`);
 let body = trimmed;
 if (/^JM[12]-/i.test(trimmed)) body = trimmed.slice(4).replace(/\s+/g, '');

 if (!body) {
 if (!silent) showToast('Wklej kod JM2-... lub JM1-...');
 return false;
 }
 try {
 let parsed = null;
 try {
 parsed = JSON.parse(body);
 } catch (_) {
 const norm = body.replace(/-/g, '+').replace(/_/g, '/');
 const pad = norm + '='.repeat((4 - (norm.length % 4)) % 4);
 const bin = atob(pad);
 const bytes = new Uint8Array(bin.length);
 for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
 const json = new TextDecoder().decode(bytes);
 parsed = JSON.parse(json);
 }
 if (!parsed || typeof parsed !== 'object') return false;

 state.kcal = parsed.kcal === 2200 ? 2200 : 1600;
 state.portions = parsed.p === 'shared' ? 'shared' : (Number(parsed.p) === 2 ? 2 : 1);
 state.filter = ['all', 'sweet', 'savory'].includes(parsed.f) ? parsed.f : 'all';

 if (Array.isArray(parsed.days) && parsed.days.length) {
 state.days = [0, 1, 2].map(i => sanitizeDayObj(parsed.days[i]));
 } else {
 state.days = [
 sanitizeDayObj({ s: parsed.s, o: parsed.o, k: parsed.k }),
 { s: null, o: null, k: null },
 { s: null, o: null, k: null }
 ];
 }
 state.activeDay = [0, 1, 2].includes(Number(parsed.ad)) ? Number(parsed.ad) : 0;
 state.daysAnchorDate = /^\d{4}-\d{2}-\d{2}$/.test(String(parsed.an || '')) ? parsed.an : '';

 state.home = new Set(Array.isArray(parsed.d) ? parsed.d.filter(x => typeof x === 'string' && x) : []);
 state.stock = sanitizeStock(parsed.sk);
 Object.keys(state.stock).forEach(k => state.home.add(k));
 if (parsed.ra && typeof parsed.ra === 'object') {
 saveReceiptAliases(Object.assign({}, loadReceiptAliases(), parsed.ra));
 }
 state.bought = new Set(Array.isArray(parsed.c) ? parsed.c.filter(x => typeof x === 'string' && x) : []);
 state.favs = new Set(Array.isArray(parsed.fav) ? parsed.fav.filter(x => BY_ID.has(Number(x))).map(Number) : []);
 state.hidden = new Set(Array.isArray(parsed.hid) ? parsed.hid.filter(x => BY_ID.has(Number(x))).map(Number) : []);

 state.swaps.clear();
 if (parsed.sw && typeof parsed.sw === 'object') {
 Object.entries(parsed.sw).forEach(([key, targetName]) => {
 if (typeof targetName !== 'string' || !targetName) return;
 const [idStr, idxStr] = key.split(':');
 const rec = BY_ID.get(Number(idStr));
 const idx = Number(idxStr);
 if (!rec || !rec.ing[idx]) return;
 if (swapOptionsFor(rec, idx).some(o => o.name === targetName)) {
 state.swaps.set(key, targetName);
 }
 });
 }
 saveSwaps();

 state.homeShop.clear();
 if (parsed.hs && typeof parsed.hs === 'object') {
 Object.entries(parsed.hs).forEach(([idStr, missingList]) => {
 const id = Number(idStr);
 if (!BY_ID.has(id) || !Array.isArray(missingList)) return;
 const clean = missingList.filter(x => typeof x === 'string' && x.trim());
 if (clean.length) state.homeShop.set(id, clean);
 });
 }
 saveHomeShop();

 invalidateHomeShopCount();
 state.homeShopBought = new Set(
 Array.isArray(parsed.hsb) ? parsed.hsb.filter(x => typeof x === 'string' && x) : []
 );
 saveHomeShopBought();

 state.doneSteps.clear();
 state.cookingCheckedIngs.clear();

 saveState();
 if (!silent) showToast('Wczytano kopię stanu');
 return true;
 } catch (err) {
 console.error(err);
 if (!silent) showToast('Nieprawidłowy kod kopii');
 return false;
 }
 }

 function loadState() {
 const hashCode = readHashBackup();
 const raw = getCookie('jadlospis_stan');
 if (!raw) {
 if (hashCode && applyBackupCode(hashCode, { silent: true })) return;
 applyBackupCode(DEFAULT_BACKUP_CODE, { silent: true });
 return;
 }
 try {
 const parsed = JSON.parse(raw);
 if (!parsed || typeof parsed !== 'object') return;
 if (parsed.kcal === 1600 || parsed.kcal === 2200) state.kcal = parsed.kcal;
 if (parsed.portions === 'shared') state.portions = 'shared'; else if (Number(parsed.portions) === 1 || Number(parsed.portions) === 2) state.portions = Number(parsed.portions);
 if (['all', 'sweet', 'savory'].includes(parsed.filter)) state.filter = parsed.filter;
 if (typeof parsed.separateHomeShop === 'boolean') state.separateHomeShop = parsed.separateHomeShop;

 if (Array.isArray(parsed.days) && parsed.days.length) {
 state.days = [0, 1, 2].map(i => sanitizeDayObj(parsed.days[i]));
 } else if (parsed.picked && typeof parsed.picked === 'object') {
 state.days = [
 sanitizeDayObj(parsed.picked),
 { s: null, o: null, k: null },
 { s: null, o: null, k: null }
 ];
 }
 if ([0, 1, 2].includes(Number(parsed.activeDay))) state.activeDay = Number(parsed.activeDay);
 state.daysAnchorDate = /^\d{4}-\d{2}-\d{2}$/.test(String(parsed.daysAnchorDate || '')) ? parsed.daysAnchorDate : '';

 if (Array.isArray(parsed.home)) {
 state.home = new Set(parsed.home.filter(x => typeof x === 'string' && x));
 }
 state.stock = sanitizeStock(parsed.stock);
 if (Array.isArray(parsed.bought)) {
 state.bought = new Set(parsed.bought.filter(x => typeof x === 'string' && x));
 }
 if (Array.isArray(parsed.favs)) {
 state.favs = new Set(parsed.favs.filter(x => BY_ID.has(Number(x))).map(Number));
 }
 if (Array.isArray(parsed.hidden)) {
 state.hidden = new Set(parsed.hidden.filter(x => BY_ID.has(Number(x))).map(Number));
 }
 if (Array.isArray(parsed.doneSteps)) {
 state.doneSteps = new Set(parsed.doneSteps.filter(x => typeof x === 'string' && x));
 }
 if (Array.isArray(parsed.cookingCheckedIngs)) {
 state.cookingCheckedIngs = new Set(parsed.cookingCheckedIngs.filter(x => typeof x === 'string' && x));
 }
 if (parsed.timer && typeof parsed.timer === 'object') {
 const t = parsed.timer;
 const endTime = typeof t.endTime === 'number' && t.endTime > 0 ? t.endTime : null;
 let remSec = Math.max(0, Math.round(Number(t.remSec) || 0));
 let running = Boolean(t.running);
 let done = Boolean(t.done);
 if (running && endTime) {
 remSec = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
 if (remSec === 0) {
 running = false;
 done = true;
 }
 }
 state.timer = {
 label: String(t.label || 'Minutnik'),
 totalSec: Math.max(0, Math.round(Number(t.totalSec) || remSec)),
 remSec,
 endTime: running ? endTime : null,
 running,
 done
 };
 if (running) {
 ensureKitchenTimerLoop();
 } else if (done) {
 setTimeout(() => {
 triggerTimerFinishedFeedback(state.timer.label, false);
 }, 250);
 }
 }
 syncHashBackup();
 } catch (err) {
 console.error(err);
 if (hashCode) applyBackupCode(hashCode, { silent: true });
 }
 }

 function loadSwaps() {
 state.swaps.clear();
 const raw = getCookie('jadlospis_zamienniki');
 if (!raw) return;
 try {
 const parsed = JSON.parse(raw);
 if (!parsed || typeof parsed !== 'object') return;
 Object.entries(parsed).forEach(([key, targetName]) => {
 if (typeof targetName !== 'string' || !targetName) return;
 const [idStr, idxStr] = key.split(':');
 const rec = BY_ID.get(Number(idStr));
 const idx = Number(idxStr);
 if (!rec || !Array.isArray(rec.ing) || !Number.isInteger(idx) || !rec.ing[idx]) return;
 const opts = swapOptionsFor(rec, idx);
 if (opts.some(o => o.name === targetName)) {
 state.swaps.set(key, targetName);
 }
 });
 } catch (err) {
 console.error(err);
 }
 }

 function loadHomeShop() {
 state.homeShop.clear();
 const raw = getCookie('jadlospis_lista_dom');
 if (!raw) return;
 try {
 const parsed = JSON.parse(raw);
 if (!parsed || typeof parsed !== 'object') return;
 Object.entries(parsed).forEach(([idStr, missingList]) => {
 const id = Number(idStr);
 if (!BY_ID.has(id) || !Array.isArray(missingList)) return;
 const clean = missingList.filter(x => typeof x === 'string' && x.trim());
 if (clean.length) state.homeShop.set(id, clean);
 });
 } catch (err) {
 console.error(err);
 }
 }

 function loadHomeShopBought() {
 state.homeShopBought.clear();
 const raw = getCookie('jadlospis_lista_dom_kupione');
 if (!raw) return;
 try {
 const arr = JSON.parse(raw);
 if (Array.isArray(arr)) {
 arr.filter(x => typeof x === 'string' && x).forEach(x => state.homeShopBought.add(x));
 }
 } catch (err) {
 console.error(err);
 }
 }

 function setIosPlaybackAudioSession() {
 try {
 if (navigator && navigator.audioSession && navigator.audioSession.type !== 'playback') {
 navigator.audioSession.type = 'playback';
 }
 } catch (_) {}
 }

 function buildWavDataUri(tones, durationSec, sampleRate = 22050) {
 const numSamples = Math.max(1, Math.floor(durationSec * sampleRate));
 const buf = new ArrayBuffer(44 + numSamples * 2);
 const view = new DataView(buf);
 const writeStr = (off, s) => { for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i)); };
 writeStr(0, 'RIFF');
 view.setUint32(4, 36 + numSamples * 2, true);
 writeStr(8, 'WAVE');
 writeStr(12, 'fmt ');
 view.setUint32(16, 16, true);
 view.setUint16(20, 1, true);
 view.setUint16(22, 1, true);
 view.setUint32(24, sampleRate, true);
 view.setUint32(28, sampleRate * 2, true);
 view.setUint16(32, 2, true);
 view.setUint16(34, 16, true);
 writeStr(36, 'data');
 view.setUint32(40, numSamples * 2, true);
 for (let i = 0; i < numSamples; i++) {
 const t = i / sampleRate;
 let sample = 0;
 for (let j = 0; j < tones.length; j++) {
 const tn = tones[j];
 if (t < tn.start || t > tn.start + tn.dur) continue;
 const lt = t - tn.start;
 const atk = Math.min(1, lt / 0.006);
 const rel = Math.max(0, 1 - lt / tn.dur);
 const env = atk * rel * rel;
 sample += Math.sin(2 * Math.PI * tn.freq * lt) * env * tn.amp;
 }
 const clamped = Math.max(-1, Math.min(1, sample));
 view.setInt16(44 + i * 2, Math.round(clamped * 32767), true);
 }
 const bytes = new Uint8Array(buf);
 let bin = '';
 const chunk = 8192;
 for (let i = 0; i < bytes.length; i += chunk) {
 bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
 }
 return 'data:audio/wav;base64,' + btoa(bin);
 }

 function ensureWavAudioElements() {
 if (typeof Audio === 'undefined') return;
 try {
 if (!wavUrlsCache) {
 wavUrlsCache = {
 silent: buildWavDataUri([], 0.04, 8000),
 tick: buildWavDataUri([{ freq: 520, start: 0, dur: 0.055, amp: 0.32 }], 0.07),
 chord: buildWavDataUri([
 { freq: 523.25, start: 0.00, dur: 0.42, amp: 0.30 },
 { freq: 659.25, start: 0.07, dur: 0.42, amp: 0.28 },
 { freq: 783.99, start: 0.14, dur: 0.46, amp: 0.28 },
 { freq: 987.77, start: 0.21, dur: 0.48, amp: 0.25 },
 { freq: 1174.66, start: 0.28, dur: 0.56, amp: 0.26 }
 ], 0.92)
 };
 }
 if (!htmlAudioSilent) {
 htmlAudioSilent = new Audio(wavUrlsCache.silent);
 htmlAudioSilent.setAttribute('playsinline', '');
 htmlAudioSilent.preload = 'auto';
 }
 if (!htmlAudioTick) {
 htmlAudioTick = new Audio(wavUrlsCache.tick);
 htmlAudioTick.setAttribute('playsinline', '');
 htmlAudioTick.preload = 'auto';
 }
 if (!htmlAudioChord) {
 htmlAudioChord = new Audio(wavUrlsCache.chord);
 htmlAudioChord.setAttribute('playsinline', '');
 htmlAudioChord.preload = 'auto';
 }
 } catch (_) {}
 }

 function playHtmlWav(kind) {
 ensureWavAudioElements();
 const el = kind === 'chord' ? htmlAudioChord : htmlAudioTick;
 if (!el) return false;
 try {
 el.currentTime = 0;
 const p = el.play();
 if (p && typeof p.catch === 'function') p.catch(() => {});
 return true;
 } catch (_) {
 return false;
 }
 }

 function ensureAudioContextRunning() {
 try {
 const AC = window.AudioContext || window.webkitAudioContext;
 if (!AC) return null;
 if (!audioCtxFallback) audioCtxFallback = new AC();
 if (audioCtxFallback.state === 'suspended' || audioCtxFallback.state === 'interrupted') {
 audioCtxFallback.resume().catch(() => {});
 }
 return audioCtxFallback;
 } catch (_) {
 return null;
 }
 }

 function primeIosAudioOnce(force = false) {
 if (iosAudioUnlocked && !force) {
 ensureAudioContextRunning();
 return;
 }
 setIosPlaybackAudioSession();
 ensureWavAudioElements();
 const ctx = ensureAudioContextRunning();
 try {
 if (ctx && ctx.createBuffer && ctx.createBufferSource) {
 const buf = ctx.createBuffer(1, 1, 22050);
 const src = ctx.createBufferSource();
 src.buffer = buf;
 src.connect(ctx.destination);
 src.start(0);
 }
 } catch (_) {}
 try {
 if (htmlAudioSilent) {
 htmlAudioSilent.volume = 0.01;
 const p = htmlAudioSilent.play();
 if (p && typeof p.catch === 'function') p.catch(() => {});
 }
 } catch (_) {}
 iosAudioUnlocked = true;
 }

 function scheduleWebAudioTone(ctx, freq, startAt, dur, amp, isStop) {
 if (!isStop) {
 const osc = ctx.createOscillator();
 const over = ctx.createOscillator();
 const lp = ctx.createBiquadFilter();
 const gain = ctx.createGain();
 osc.type = 'triangle';
 osc.frequency.setValueAtTime(freq * 1.18, startAt);
 osc.frequency.exponentialRampToValueAtTime(Math.max(140, freq * 0.72), startAt + 0.045);
 over.type = 'sine';
 over.frequency.setValueAtTime(freq * 2.02, startAt);
 over.frequency.exponentialRampToValueAtTime(Math.max(240, freq * 1.25), startAt + 0.035);
 lp.type = 'lowpass';
 lp.frequency.setValueAtTime(2200, startAt);
 lp.Q.setValueAtTime(1.8, startAt);
 gain.gain.setValueAtTime(0.0001, startAt);
 gain.gain.linearRampToValueAtTime(amp, startAt + 0.004);
 gain.gain.exponentialRampToValueAtTime(0.0001, startAt + dur);
 osc.connect(lp);
 over.connect(lp);
 lp.connect(gain);
 gain.connect(ctx.destination);
 osc.start(startAt);
 over.start(startAt);
 osc.stop(startAt + dur + 0.01);
 over.stop(startAt + dur + 0.01);
 } else {
 const sub = ctx.createOscillator();
 const main = ctx.createOscillator();
 const lp = ctx.createBiquadFilter();
 const gain = ctx.createGain();
 sub.type = 'sine';
 sub.frequency.setValueAtTime(freq * 0.5, startAt);
 sub.frequency.exponentialRampToValueAtTime(Math.max(110, freq * 0.42), startAt + 0.16);
 main.type = 'triangle';
 main.frequency.setValueAtTime(freq * 0.94, startAt);
 main.frequency.exponentialRampToValueAtTime(freq, startAt + 0.045);
 lp.type = 'lowpass';
 lp.frequency.setValueAtTime(2500, startAt);
 gain.gain.setValueAtTime(0.0001, startAt);
 gain.gain.linearRampToValueAtTime(amp, startAt + 0.008);
 gain.gain.exponentialRampToValueAtTime(0.0001, startAt + dur);
 sub.connect(lp);
 main.connect(lp);
 lp.connect(gain);
 gain.connect(ctx.destination);
 sub.start(startAt);
 main.start(startAt);
 sub.stop(startAt + dur + 0.02);
 main.stop(startAt + dur + 0.02);
 }
 }

 function playTickSound(pitch = 440, isStop = false, progress = 0, opts = {}) {
 const force = Boolean(opts && opts.force);
 if (!force && !state.roll.sound && !(state.timer && state.timer.done)) return;
 const clampedProg = Math.max(0, Math.min(1, Number(progress) || 0));
 const easedProg = 1 - Math.pow(1 - clampedProg, 1.5);
 const dynamicPitch = isStop
 ? Number(pitch) || 523.25
 : (Number(pitch) || 440) * (0.94 + easedProg * 0.24);
 const freq = Math.max(170, Math.min(1320, dynamicPitch));

 setIosPlaybackAudioSession();
 const ctx = ensureAudioContextRunning();
 if (ctx && ctx.state === 'running') {
 try {
 const startAt = ctx.currentTime + 0.004;
 scheduleWebAudioTone(ctx, freq, startAt, isStop ? 0.30 : 0.055, isStop ? 0.14 : 0.085, isStop);
 return;
 } catch (_) {}
 }
 playHtmlWav(isStop ? 'chord' : 'tick');
 }

 function playStopChord(opts = {}) {
 const force = Boolean(opts && opts.force);
 if (!force && !state.roll.sound && !(state.timer && state.timer.done)) return;
 setIosPlaybackAudioSession();
 const notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
 const ctx = ensureAudioContextRunning();
 if (ctx && ctx.state === 'running') {
 try {
 const base = ctx.currentTime + 0.005;
 notes.forEach((n, idx) => {
 scheduleWebAudioTone(ctx, n, base + idx * 0.065, 0.36, 0.14, true);
 });
 return;
 } catch (_) {}
 }
 playHtmlWav('chord');
 }

 function unlockIosAudioAndKeepAlive(keepAlive = false) {
 setIosPlaybackAudioSession();
 ensureWavAudioElements();
 const ctx = ensureAudioContextRunning();
 try {
 if (!ctx) return;
 if (keepAlive && !silentKeepAliveNode) {
 const osc = ctx.createOscillator();
 const gain = ctx.createGain();
 osc.type = 'sine';
 osc.frequency.value = 120;
 gain.gain.value = 0.00001;
 osc.connect(gain);
 gain.connect(ctx.destination);
 osc.start();
 silentKeepAliveNode = { osc, gain };
 } else if (!keepAlive && silentKeepAliveNode) {
 try { silentKeepAliveNode.osc.stop(); } catch (_) {}
 try { silentKeepAliveNode.osc.disconnect(); } catch (_) {}
 try { silentKeepAliveNode.gain.disconnect(); } catch (_) {}
 silentKeepAliveNode = null;
 }
 } catch (_) {}
 }

 function stopKitchenAlarmLoop() {
 if (kitchenAlarmInterval) {
 clearInterval(kitchenAlarmInterval);
 kitchenAlarmInterval = null;
 }
 }

 function triggerTimerFinishedFeedback(label, withRepeatAlarm = true) {
 setIosPlaybackAudioSession();
 playStopChord({ force: true });
 try {
 if (navigator.vibrate) navigator.vibrate([300, 150, 300, 150, 500]);
 } catch (_) {}
 try {
 if ('Notification' in window && Notification.permission === 'granted') {
 new Notification('⏱ Minutnik — koniec czasu!', { body: label || 'Czas minął' });
 }
 } catch (_) {}
 showToast(`⏱ Koniec czasu: ${label || 'Minutnik'}`);
 if (withRepeatAlarm) {
 stopKitchenAlarmLoop();
 let repeats = 0;
 kitchenAlarmInterval = setInterval(() => {
 if (!state.timer || !state.timer.done || repeats >= 3) {
 stopKitchenAlarmLoop();
 unlockIosAudioAndKeepAlive(false);
 return;
 }
 repeats++;
 playStopChord({ force: true });
 try {
 if (navigator.vibrate) navigator.vibrate([250, 120, 250]);
 } catch (_) {}
 }, 2600);
 }
 }

 function syncKitchenTimer() {
 if (!state.timer || !state.timer.running || !state.timer.endTime) return;
 const rem = Math.max(0, Math.ceil((state.timer.endTime - Date.now()) / 1000));
 const changed = rem !== state.timer.remSec;
 state.timer.remSec = rem;
 if (rem === 0) {
 state.timer.running = false;
 state.timer.done = true;
 state.timer.endTime = null;
 clearInterval(kitchenTimerInterval);
 kitchenTimerInterval = null;
 saveState();
 renderFloatingBar();
 requestWakeLockIfNeeded();
 triggerTimerFinishedFeedback(state.timer.label, true);
 } else if (changed) {
 renderFloatingBar();
 }
 }

 function ensureKitchenTimerLoop() {
 clearInterval(kitchenTimerInterval);
 kitchenTimerInterval = setInterval(() => {
 syncKitchenTimer();
 }, 250);
 }

 function startKitchenTimer(sec, label) {
 const cleanSec = Math.max(1, Math.round(Number(sec) || 60));
 clearInterval(kitchenTimerInterval);
 stopKitchenAlarmLoop();
 unlockIosAudioAndKeepAlive(true);
 try {
 if ('Notification' in window && Notification.permission === 'default') {
 Notification.requestPermission().catch(() => {});
 }
 } catch (_) {}
 state.timer = {
 label: label || 'Minutnik',
 totalSec: cleanSec,
 remSec: cleanSec,
 endTime: Date.now() + cleanSec * 1000,
 running: true,
 done: false
 };
 saveState();
 renderFloatingBar();
 requestWakeLockIfNeeded();
 ensureKitchenTimerLoop();
 }

 function clearRollTimers() {
 rollTimers.forEach(t => {
 if (t.id && typeof t.id.cancel === 'function') t.id.cancel();
 else clearInterval(t.id);
 clearTimeout(t.to);
 });
 rollTimers = [];
 if (state && state.roll) {
 state.roll.running = false;
 state.roll.spinning = { s: false, o: false, k: false };
 }
 }

 function recipeHomeMatch(rec) {
 const rows = resolvedIngredients(rec);
 const total = rows.length;
 let directHave = 0;
 let swapHave = 0;
 const freshKeys = [];
 rows.forEach(r => {
 if (state.home.has(r.homeKey)) {
 directHave++;
 } else if (r.options && r.options.some(o => state.home.has(normalizeHomeKey(o.name)))) {
 swapHave++;
 }
 if (!HOME_STAPLES.includes(r.homeKey)) {
 freshKeys.push(r.homeKey);
 }
 });
 const effectiveHave = directHave + swapHave;
 const missing = Math.max(0, total - effectiveHave);
 const pct = total > 0 ? Math.round((effectiveHave / total) * 100) : 0;
 return { total, directHave, swapHave, effectiveHave, missing, pct, freshKeys };
 }

 function applyHomeSwapsForRecipe(rec) {
 if (!rec || !Array.isArray(rec.ing) || state.home.size === 0) return false;
 let changed = false;
 rec.ing.forEach((item, idx) => {
 const key = `${rec.id}:${idx}`;
 const baseHomeKey = normalizeHomeKey(item.name);
 const currentSwap = state.swaps.get(key);

 if (state.home.has(baseHomeKey)) {
 if (currentSwap && !state.home.has(normalizeHomeKey(currentSwap))) {
 state.swaps.delete(key);
 changed = true;
 }
 return;
 }

 const opts = swapOptionsFor(rec, idx);
 const inHomeOpts = opts.filter(o => state.home.has(normalizeHomeKey(o.name)));
 if (inHomeOpts.length > 0) {
 if (currentSwap && inHomeOpts.some(o => o.name === currentSwap)) {
 return;
 }
 const sorted = [...inHomeOpts].sort((a, b) => a.kcalDiff - b.kcalDiff);
 state.swaps.set(key, sorted[0].name);
 changed = true;
 }
 });
 if (changed) {
 saveSwaps();
 }
 return changed;
 }

 function activeHomeSwapsForRecipe(rec) {
 if (!rec || !Array.isArray(rec.ing) || state.home.size === 0) return [];
 const list = [];
 rec.ing.forEach((item, idx) => {
 const key = `${rec.id}:${idx}`;
 const chosen = state.swaps.get(key);
 if (chosen && chosen !== item.name && state.home.has(normalizeHomeKey(chosen))) {
 list.push({ baseName: item.name, targetName: chosen });
 }
 });
 return list;
 }

 function effectiveTasteForMeal(meal, tasteOverride = null) {
 if (tasteOverride && tasteOverride !== 'any') return tasteOverride;
 if (state.filter !== 'all') return state.filter;
 if (meal === 's' && state.roll.tasteS !== 'any') return state.roll.tasteS;
 return 'any';
 }

 function countRecipesWithTag(tag) {
 let n = 0;
 for (let i = 0; i < RECIPES.length; i++) {
 const r = RECIPES[i];
 if (state.hidden.has(r.id)) continue;
 if (getRecipeMeta(r.id).tags.includes(tag)) n++;
 }
 return n;
 }

 function candidatePool(meal, tasteOverride = null) {
 let pool = RECIPES.filter(r => r.meal === meal && !state.hidden.has(r.id));
 const taste = effectiveTasteForMeal(meal, tasteOverride);
 if (taste === 'sweet' || taste === 'savory') {
 const filtered = pool.filter(r => r.taste === taste);
 if (filtered.length) {
 pool = filtered;
 } else if (meal !== 'o') {
 return [];
 }
 }
 if (state.roll.excludeNeedsWork) {
 const clean = pool.filter(r => !getRecipeMeta(r.id).tags.includes('Do poprawy'));
 if (clean.length) pool = clean;
 else if (state.roll.useHome && state.home.size > 0) return [];
 }
 if (state.roll.maxMin > 0) {
 const fast = pool.filter(r => Number(r.min) <= state.roll.maxMin);
 if (fast.length) pool = fast;
 else if (state.roll.useHome && state.home.size > 0) return [];
 }
 if (state.roll.noRawMeat) {
 const noMeat = pool.filter(r => !hasRawMeat(r));
 if (noMeat.length) pool = noMeat;
 else if (state.roll.useHome && state.home.size > 0) return [];
 }
 if (state.roll.onlyFav && state.favs.size > 0) {
 const favPool = pool.filter(r => state.favs.has(r.id));
 if (favPool.length) pool = favPool;
 else if (state.roll.useHome && state.home.size > 0) return [];
 }
 if (state.roll.tagFilter === 'Hit' || state.roll.tagFilter === 'Na szybko') {
 const tagged = pool.filter(r => getRecipeMeta(r.id).tags.includes(state.roll.tagFilter));
 if (tagged.length) pool = tagged;
 else if (state.roll.useHome && state.home.size > 0) return [];
 }
 if (state.roll.useHome && state.home.size > 0) {
 const exact100 = pool.filter(r => recipeHomeMatch(r).missing === 0);
 if (exact100.length > 0) {
 return exact100;
 }
 if (state.roll.homeMaxMissing === 1) {
 const max1 = pool.filter(r => recipeHomeMatch(r).missing <= 1);
 if (max1.length > 0) return max1;
 }
 return [];
 }
 return pool.length ? pool : RECIPES.filter(r => r.meal === meal);
 }

 function smartRollFromHome() {
 if (state.home.size === 0) {
 showToast('Zaznacz najpierw produkty w „W domu”');
 return;
 }
 clearRollTimers();
 state.roll.running = false;
 state.roll.useHome = true;

 const getHomeCandidates = (meal, lockKey) => {
 const lockedId = state.roll[lockKey] ? state.roll.preview[meal] : null;
 if (lockedId && BY_ID.has(lockedId)) {
 const lockedRec = BY_ID.get(lockedId);
 return [{ r: lockedRec, hm: recipeHomeMatch(lockedRec), locked: true }];
 }
 const pool = candidatePool(meal);
 const usedInDays = plannedRecipeIdsSet();
 const freshPool = pool.filter(r => !usedInDays.has(r.id));
 const effectivePool = freshPool.length ? freshPool : pool;
 return effectivePool
 .map(r => ({ r, hm: recipeHomeMatch(r), locked: false }))
 .sort((a, b) => (b.hm.pct - a.hm.pct) || (a.hm.missing - b.hm.missing) || (a.r.id - b.r.id))
 .slice(0, 12);
 };

 const candS = getHomeCandidates('s', 'lockS');
 const candO = getHomeCandidates('o', 'lockO');
 const candK = getHomeCandidates('k', 'lockK');

 const pickForSingleMeal = (cands) => {
 if (!cands.length) return null;
 return cands[Math.floor(Math.random() * cands.length)];
 };

 let chosenS = pickForSingleMeal(candS);
 let chosenO = pickForSingleMeal(candO);
 let chosenK = pickForSingleMeal(candK);

 if (candS.length && candO.length && candK.length) {
 let bestScore = -1;
 let bestCombo = { s: candS[0], o: candO[0], k: candK[0] };
 for (const s of candS) {
 for (const o of candO) {
 for (const k of candK) {
 const have = s.hm.effectiveHave + o.hm.effectiveHave + k.hm.effectiveHave;
 const total = s.hm.total + o.hm.total + k.hm.total;
 const coverage = total > 0 ? have / total : 0;
 const allFresh = [...s.hm.freshKeys, ...o.hm.freshKeys, ...k.hm.freshKeys];
 const uniqueFresh = new Set(allFresh).size;
 const sharedFreshBonus = Math.max(0, allFresh.length - uniqueFresh) * 0.035;
 const jitter = Math.random() * 0.03;
 const score = coverage + sharedFreshBonus + jitter;
 if (score > bestScore) {
 bestScore = score;
 bestCombo = { s, o, k };
 }
 }
 }
 }
 chosenS = bestCombo.s;
 chosenO = bestCombo.o;
 chosenK = bestCombo.k;
 }

 state.roll.preview = {
 s: chosenS ? chosenS.r.id : null,
 o: chosenO ? chosenO.r.id : null,
 k: chosenK ? chosenK.r.id : null
 };

 let swappedCount = 0;
 [chosenS, chosenO, chosenK].forEach(item => {
 if (item && item.r) {
 applyHomeSwapsForRecipe(item.r);
 swappedCount += activeHomeSwapsForRecipe(item.r).length;
 }
 });

 state.tab = 'roll';
 const chosenList = [chosenS, chosenO, chosenK].filter(Boolean);
 const totalHave = chosenList.reduce((acc, x) => acc + x.hm.effectiveHave, 0);
 const totalAll = chosenList.reduce((acc, x) => acc + x.hm.total, 0);
 render();
 if (!chosenList.length) {
 showToast(state.roll.homeMaxMissing === 0
 ? 'Brak przepisów 100% z domu — włącz „+ max 1 brak”'
 : 'Brak przepisów spełniających filtry z domu');
 } else {
 const swapSuffix = swappedCount > 0 ? ` · 🔁 zamienniki: ${swappedCount}` : '';
 showToast(`🎲 Ułożono z zapasów (${totalHave}/${totalAll} składników${swapSuffix})`);
 }
 }

 function plannedRecipeIdsSet() {
 const used = new Set();
 (state.days || []).forEach(d => {
 if (!d) return;
 ['s', 'o', 'k'].forEach(m => {
 if (typeof d[m] === 'number' && d[m] > 0) used.add(d[m]);
 });
 });
 return used;
 }

 function pickRandomFromMeal(meal, excludeId = null, tasteOverride = null) {
 const pool = candidatePool(meal, tasteOverride);
 if (!pool.length) return null;
 const usedInDays = plannedRecipeIdsSet();
 const noRepeat = pool.filter(r => r.id !== excludeId && !usedInDays.has(r.id));
 if (noRepeat.length) {
 return noRepeat[Math.floor(Math.random() * noRepeat.length)].id;
 }
 const alt = pool.filter(r => r.id !== excludeId);
 const list = alt.length ? alt : pool;
 return list[Math.floor(Math.random() * list.length)].id;
 }

 function ensureRollPreview() {
 const day = currentDayPlan();
 ROLL_SLOTS.forEach(slot => {
 const meal = slot.meal;
 const isLocked = Boolean(state.roll[slot.lockKey]);
 if (state.roll.useHome && state.home.size > 0) {
 const pool = candidatePool(meal);
 const curId = state.roll.preview[meal];
 if (!isLocked && (!curId || !pool.some(r => r.id === curId))) {
 state.roll.preview[meal] = pool.length ? pickRandomFromMeal(meal) : null;
 }
 if (state.roll.preview[meal]) {
 const rec = BY_ID.get(state.roll.preview[meal]);
 if (rec) applyHomeSwapsForRecipe(rec);
 }
 return;
 }
 if (!state.roll.preview[meal] || !BY_ID.has(state.roll.preview[meal])) {
 state.roll.preview[meal] = day[meal] || pickRandomFromMeal(meal);
 }
 });
 }

 function refreshUnlockedRollPreview() {
 if (state.roll.useHome && state.home.size > 0) {
 ensureRollPreview();
 return;
 }
 ROLL_SLOTS.forEach(slot => {
 if (state.roll[slot.lockKey]) return;
 const pool = candidatePool(slot.meal);
 const curId = state.roll.preview[slot.meal];
 if (!curId || !pool.some(r => r.id === curId)) {
 state.roll.preview[slot.meal] = pool.length ? pickRandomFromMeal(slot.meal, curId) : null;
 }
 });
 }

 function prefersReducedMotion() {
 try {
 return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
 } catch (_) {
 return false;
 }
 }

 function buildSlotReelStrip(meal, finalId, currentId, count) {
 const pool = candidatePool(meal);
 const finalRec = finalId ? BY_ID.get(finalId) : null;
 const startRec = currentId ? BY_ID.get(currentId) : finalRec;
 if (!finalRec || !pool.length) return finalRec ? [finalRec] : [];
 const total = Math.max(4, Math.min(24, Number(count) || 14));
 const strip = [];
 if (startRec) strip.push(startRec);
 while (strip.length < total - 1) {
 const prevId = strip.length ? strip[strip.length - 1].id : null;
 const choices = pool.filter(r => r.id !== prevId);
 const pick = (choices.length ? choices : pool)[Math.floor(Math.random() * (choices.length || pool.length))];
 if (pick) strip.push(pick);
 else break;
 }
 strip.push(finalRec);
 return strip;
 }

 function rollSlotTopInnerHtml(meal, rec, spinning) {
 const tasteTag = rec ? (rec.taste === 'sweet' ? '🍯 Na słodko' : '🧂 Na słono') : '';
 const hm = rec ? recipeHomeMatch(rec) : null;
 if (spinning) {
 return `
 <span class="px-2.5 py-0.5 rounded-lg text-[11px] font-semibold ${MEAL_BADGE_CLASS[meal]}">${MEAL_LABEL[meal]}</span>
 <span class="text-[11px] font-semibold reel-spin-hint">· losowanie…</span>
 `;
 }
 return `
 <span class="px-2.5 py-0.5 rounded-lg text-[11px] font-semibold ${MEAL_BADGE_CLASS[meal]}">${MEAL_LABEL[meal]}</span>
 ${tasteTag ? `<span class="text-xs text-slate-300 font-medium">${tasteTag}</span>` : ''}
 ${hm && state.home.size > 0 ? `<span class="text-[11px] text-emerald-300 font-medium">· w domu ${hm.effectiveHave}/${hm.total}</span>` : ''}
 ${rec ? `<span class="text-[11px] text-slate-400">· ⏱ ${rec.min} min</span>` : ''}
 `;
 }

 function rollSlotMacroText(rec, spinning) {
 if (spinning) return 'Dobieranie przepisu…';
 if (!rec) return 'Brak pasującego przepisu dla filtrów';
 const m = recipeMacros(rec);
 return `${Math.round(m.kcal)} kcal · B ${fmtNum(m.b)} g · T ${fmtNum(m.t)} g · W ${fmtNum(m.w)} g`;
 }

 function rollSlotSwapText(homeSwaps, spinning) {
 if (spinning || !homeSwaps || !homeSwaps.length) return '';
 return `🔁 Zamiennik z domu: ${homeSwaps.map(s => `${s.baseName} → ${s.targetName}`).join(', ')}`;
 }

 function updateRollTotalsBar() {
 const totalsEl = document.querySelector('[data-roll-totals]');
 const activeIds = ['s', 'o', 'k'].map(m => state.roll.preview[m]).filter(Boolean);
 const totals = activeIds.reduce((acc, id) => {
 const r = BY_ID.get(id);
 if (!r) return acc;
 const m = recipeMacros(r);
 acc.kcal += m.kcal;
 acc.b += m.b;
 acc.t += m.t;
 acc.w += m.w;
 return acc;
 }, { kcal: 0, b: 0, t: 0, w: 0 });
 if (totalsEl) {
 totalsEl.textContent = `${Math.round(totals.kcal)} kcal · B ${fmtNum(totals.b)} g · T ${fmtNum(totals.t)} g · W ${fmtNum(totals.w)} g`;
 }
 const acceptBtn = document.querySelector('[data-action="accept-roll-all"]');
 if (acceptBtn) {
 const activeDayObj = currentDayPlan() || {};
 const allPreviewInDay = ['s', 'o', 'k'].every(m => state.roll.preview[m] && activeDayObj[m] === state.roll.preview[m]);
 acceptBtn.textContent = allPreviewInDay ? `✓ Zapisano: ${relativeDayLabel(state.activeDay)}` : 'Wrzuć do Wybrane';
 }
 }

 function updateRollButtonUi() {
 const btn = document.querySelector('[data-action="roll-all"]');
 if (!btn) return;
 const busy = Boolean(state.roll.running);
 btn.disabled = busy;
 btn.textContent = busy ? '🎲 Losuję dzień...' : '🎲 Losuj dzień';
 }

 function finalizeSlotReelDom(meal, finalId) {
 const rec = finalId ? BY_ID.get(finalId) : null;
 if (rec && state.roll.useHome && state.home.size > 0) {
 applyHomeSwapsForRecipe(rec);
 }
 const homeSwaps = rec ? activeHomeSwapsForRecipe(rec) : [];
 const card = document.querySelector(`[data-roll-card="${meal}"]`);
 const vp = document.querySelector(`[data-roll-viewport="${meal}"]`);
 const topEl = document.querySelector(`[data-roll-top="${meal}"]`);
 const macroEl = document.querySelector(`[data-roll-macros="${meal}"]`);
 const swapEl = document.querySelector(`[data-roll-swap="${meal}"]`);

 if (topEl) topEl.innerHTML = rollSlotTopInnerHtml(meal, rec, false);
 if (vp) {
 vp.classList.remove('reel-spinning');
 vp.innerHTML = rec
 ? `<div class="reel-item"><p class="reel-item-text text-sm sm:text-base font-bold text-white">${numOf(rec)}. ${esc(rec.name)}</p></div>`
 : `<div class="reel-item"><p class="reel-item-text text-xs text-slate-400">Brak pasującego przepisu dla bieżących filtrów.</p></div>`;
 }
 if (macroEl) macroEl.textContent = rollSlotMacroText(rec, false);
 if (swapEl) swapEl.textContent = rollSlotSwapText(homeSwaps, false);
 if (card) {
 card.classList.remove('reel-active');
 card.classList.remove('reel-landed');
 try { void card.offsetWidth; } catch (_) {}
 card.classList.add('reel-landed');
 const landTo = setTimeout(() => {
 if (state.roll && state.roll.landed) state.roll.landed[meal] = false;
 const cNow = document.querySelector(`[data-roll-card="${meal}"]`);
 if (cNow) cNow.classList.remove('reel-landed');
 }, 720);
 rollTimers.push({ id: null, to: landTo });
 }
 }

 function animateSlotReel(meal, finalId, durationMs, opts = {}) {
 const pitch = Number(opts.pitch) || 392.0;
 const stopNote = Number(opts.stopNote) || 587.33;
 const onDone = typeof opts.onDone === 'function' ? opts.onDone : null;
 const currentId = state.roll.preview[meal];
 state.roll.preview[meal] = finalId;
 state.roll.spinning[meal] = true;
 state.roll.landed[meal] = false;

 const reduced = prefersReducedMotion();
 const card = document.querySelector(`[data-roll-card="${meal}"]`);
 const vp = document.querySelector(`[data-roll-viewport="${meal}"]`);
 const topEl = document.querySelector(`[data-roll-top="${meal}"]`);
 const macroEl = document.querySelector(`[data-roll-macros="${meal}"]`);
 const swapEl = document.querySelector(`[data-roll-swap="${meal}"]`);

 let cancelled = false;
 const tickIds = [];

 if (!reduced && card && vp && finalId) {
 const itemCount = Math.max(10, Math.min(22, Math.round(durationMs / 110)));
 const strip = buildSlotReelStrip(meal, finalId, currentId, itemCount);
 if (topEl) topEl.innerHTML = rollSlotTopInnerHtml(meal, BY_ID.get(finalId), true);
 if (macroEl) macroEl.textContent = rollSlotMacroText(null, true);
 if (swapEl) swapEl.textContent = '';
 card.classList.remove('reel-landed');
 card.classList.add('reel-active');
 vp.classList.add('reel-spinning');
 vp.innerHTML = `<div class="reel-track" data-reel-track="${meal}">${strip.map(r => `<div class="reel-item"><p class="reel-item-text text-sm sm:text-base font-bold text-white">${numOf(r)}. ${esc(r.name)}</p></div>`).join('')}</div>`;
 const track = vp.querySelector(`[data-reel-track="${meal}"]`);
 if (track && strip.length > 1) {
 try {
 track.style.transition = 'none';
 track.style.transform = 'translate3d(0, 0, 0)';
 void track.offsetHeight;
 track.style.transition = `transform ${durationMs}ms cubic-bezier(0.12, 0.82, 0.18, 1)`;
 track.style.transform = `translate3d(0, calc(-${strip.length - 1} * var(--reel-h)), 0)`;
 } catch (_) {}
 }
 // Dyskretne tyknięcia dopasowane do zwalniającego bębna
 const tickCount = Math.max(4, Math.min(11, Math.round(durationMs / 210)));
 for (let i = 1; i < tickCount; i++) {
 const p = i / tickCount;
 const atMs = Math.round(Math.pow(p, 1.45) * (durationMs - 110));
 const tid = setTimeout(() => {
 if (cancelled) return;
 playTickSound(pitch, false, p);
 }, atMs);
 tickIds.push(tid);
 }
 }

 const finishMs = (!reduced && card && vp && finalId) ? durationMs : 120;
 const to = setTimeout(() => {
 if (cancelled) return;
 state.roll.spinning[meal] = false;
 state.roll.landed[meal] = true;
 finalizeSlotReelDom(meal, finalId);
 playTickSound(stopNote, true, 1);
 updateRollTotalsBar();
 if (onDone) onDone();
 }, finishMs);

 rollTimers.push({
 id: { cancel: () => { cancelled = true; tickIds.forEach(clearTimeout); } },
 to
 });
 }

 function startCascadeRoll() {
 clearRollTimers();
 ensureRollPreview();

 const pitches = { s: 349.23, o: 392.0, k: 440.0 };
 const stopNotes = { s: 523.25, o: 587.33, k: 659.25 };
 const unlockedSlots = ROLL_SLOTS.filter(s => !state.roll[s.lockKey]);
 if (!unlockedSlots.length) {
 state.roll.running = false;
 updateRollButtonUi();
 return;
 }

 const activeSlots = [];
 unlockedSlots.forEach(slot => {
 const pool = candidatePool(slot.meal);
 if (!pool.length) {
 state.roll.preview[slot.meal] = null;
 finalizeSlotReelDom(slot.meal, null);
 } else {
 activeSlots.push(slot);
 }
 });

 if (!activeSlots.length) {
 state.roll.running = false;
 renderMain();
 if (state.roll.useHome && state.home.size > 0 && state.roll.homeMaxMissing === 0) {
 showToast('Brak przepisów 100% z domu — włącz „+ max 1 brak”');
 } else {
 showToast('Brak przepisów spełniających wybrane filtry');
 }
 return;
 }

 state.roll.running = true;
 updateRollButtonUi();

 let stoppedCount = 0;
 activeSlots.forEach(slot => {
 const finalId = pickRandomFromMeal(slot.meal, state.roll.preview[slot.meal]);
 animateSlotReel(slot.meal, finalId, slot.stopMs, {
 pitch: pitches[slot.meal],
 stopNote: stopNotes[slot.meal],
 onDone: () => {
 stoppedCount++;
 if (stoppedCount >= activeSlots.length) {
 state.roll.running = false;
 updateRollButtonUi();
 updateRollTotalsBar();
 playStopChord();
 }
 }
 });
 });
 }

 function buildShoppingList() {
 const agg = new Map();
 const mode = portionMult();
 state.days.forEach((dayPlan, dayIdx) => {
 if (!dayPlan) return;
 ['s', 'o', 'k'].forEach(meal => {
 const id = dayPlan[meal];
 const rec = id ? BY_ID.get(id) : null;
 if (!rec) return;
 if (mode === 'shared') {
 (rec.ing || []).forEach((item, idx) => {
 const sr = resolvedSharedRow(rec, item, idx);
 const hk = normalizeHomeKey(sr.name);
 const key = `sh:${sr.name.toLowerCase()}`;
 if (!agg.has(key)) {
 agg.set(key, {
 key,
 name: sr.name,
 homeKey: hk,
 totalG: 0,
 tags: new Set()
 });
 }
 const entry = agg.get(key);
 entry.totalG += sr.g1600 + sr.g2200;
 entry.tags.add(`${relativeDayLabel(dayIdx)} · ${MEAL_LABEL[meal]}`);
 });
 } else {
 const rows = resolvedIngredients(rec);
 rows.forEach(r => {
 const hk = normalizeHomeKey(r.name);
 const key = `sh:${r.name.toLowerCase()}`;
 if (!agg.has(key)) {
 agg.set(key, {
 key,
 name: r.name,
 homeKey: hk,
 totalG: 0,
 tags: new Set()
 });
 }
 const entry = agg.get(key);
 entry.totalG += r.g * mode;
 entry.tags.add(`${relativeDayLabel(dayIdx)} · ${MEAL_LABEL[meal]}`);
 });
 }
 });
 });
 return Array.from(agg.values()).sort((a, b) => a.name.localeCompare(b.name, 'pl'));
 }

 function groupShopItemsByDept(items) {
 return DEPT_ORDER.map(dept => ({
 dept,
 rows: items.filter(it => homeDept(it.homeKey) === dept)
 })).filter(g => g.rows.length > 0);
 }

 function formatShopText(items) {
 if (!items.length) return '';
 const grouped = groupShopItemsByDept(items);
 return grouped.map(g => {
 const lines = g.rows.map(it => {
 const mark = state.bought.has(it.key) ? '[x]' : '[ ]';
 const inHomeTag = state.home.has(it.homeKey) ? ' [W domu · sprawdź zapas]' : '';
 return `${mark} ${it.name} — ${formatShoppingAmount(it.name, it.totalG)} (${Array.from(it.tags).join(', ')})${inHomeTag}`;
 });
 return `${g.dept}:\n${lines.join('\n')}`;
 }).join('\n\n');
 }

 function renderPickedView() {
 const dayPlan = currentDayPlan();
 const pickedMeals = ['s', 'o', 'k'].map(meal => {
 const id = dayPlan[meal];
 return { meal, rec: id ? BY_ID.get(id) : null };
 });

 const daySwitcherHtml = `
 <div class="flex flex-wrap items-center justify-between gap-2 pb-1">
 <div class="flex items-center gap-1.5">
 ${[0, 1, 2].map(i => {
 const d = state.days[i] || {};
 const cnt = ['s', 'o', 'k'].filter(m => Boolean(d[m])).length;
 const active = state.activeDay === i;
 return `
 <button type="button" data-action="set-active-day" data-day="${i}" class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${active ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'}">
 ${esc(relativeDayLabel(i))} <span class="opacity-80">(${cnt}/3)</span><span class="block text-[10px] font-medium opacity-70">${esc(relativeDayLabel(i, { dateOnly: true }))}</span>
 </button>
 `;
 }).join('')}
 </div>
 <div class="flex items-center gap-1.5">
 <button type="button" data-action="copy-day-to-next" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700">Kopiuj na ${esc(relativeDayLabel((state.activeDay + 1) % 3))}</button>
 <button type="button" data-action="clear-day" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-800 text-rose-300 hover:bg-slate-700">Wyczyść dzień</button>
 ${todayLogButtonHtml()}
 </div>
 </div>
 `;

 const cardsHtml = pickedMeals.map(({ meal, rec }) => {
 if (!rec) {
 return `
 <div class="bg-slate-950/70 border border-dashed border-slate-800 rounded-2xl p-3.5 flex items-center justify-between gap-2">
 <div>
 <span class="text-xs font-semibold text-slate-400">${MEAL_LABEL[meal]}:</span>
 <span class="text-xs text-slate-500 ml-1">nie wybrano</span>
 </div>
 <div class="flex items-center gap-1.5">
 <button type="button" data-action="reroll-picked-meal" data-meal="${meal}" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30">🎲 Wylosuj</button>
 <button type="button" data-action="go-meal-tab" data-meal="${meal}" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700">Wybierz</button>
 </div>
 </div>
 `;
 }
 return `
 <div class="space-y-1.5">
 <div class="flex items-center justify-between px-1 gap-2">
 <span class="text-xs font-semibold text-slate-300">${MEAL_LABEL[meal]}</span>
 <div class="flex items-center gap-2.5 flex-wrap justify-end">
 ${state.activeDay < 2 ? `<button type="button" data-action="meal-prep-next-day" data-meal="${meal}" data-id="${rec.id}" class="text-xs font-semibold text-emerald-300 hover:text-emerald-200" title="Skopiuj ten posiłek na kolejny dzień (Meal Prep)">🍱 ×2 na ${esc(relativeDayLabel(state.activeDay + 1).toLowerCase())}</button>` : ''}
 <button type="button" data-action="reroll-picked-meal" data-meal="${meal}" class="text-xs font-semibold text-amber-300 hover:text-amber-200">🔄 Inny</button>
 <button type="button" data-action="remove-picked" data-meal="${meal}" class="text-xs text-rose-400 hover:text-rose-300">Usuń</button>
 </div>
 </div>
 ${renderRecipeBreakdown(rec, { showPickBtn: false })}
 </div>
 `;
 }).join('');

 const daySum = pickedMeals.reduce((acc, { rec }) => {
 if (!rec) return acc;
 const m = recipeMacros(rec);
 acc.kcal += m.kcal;
 acc.b += m.b;
 acc.t += m.t;
 acc.w += m.w;
 return acc;
 }, { kcal: 0, b: 0, t: 0, w: 0 });

 const shopItems = buildShoppingList();
 const visibleShopItems = state.separateHomeShop
 ? shopItems.filter(it => !state.home.has(it.homeKey))
 : shopItems;
 const separatedHomeItems = state.separateHomeShop
 ? shopItems.filter(it => state.home.has(it.homeKey))
 : [];
 const groupedVisibleShop = groupShopItemsByDept(visibleShopItems);
 const groupedSeparatedHome = groupShopItemsByDept(separatedHomeItems);
 const hasBoughtItems = shopItems.some(it => state.bought.has(it.key));

 const unboughtVisibleShop = visibleShopItems.filter(it => !state.bought.has(it.key));
 const boughtVisibleShop = visibleShopItems.filter(it => state.bought.has(it.key));
 const groupedUnboughtShop = groupShopItemsByDept(unboughtVisibleShop);

 const renderShopRow = (it) => {
 const checked = state.bought.has(it.key);
 const inHome = state.home.has(it.homeKey);
 return `
 <button type="button" data-action="toggle-bought" data-shop-key="${esc(it.key)}" class="w-full text-left flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border transition ${checked ? 'bg-emerald-950/30 border-emerald-700/40 opacity-75' : 'bg-slate-950 border-slate-800 hover:border-slate-700'}">
 <div class="min-w-0">
 <p class="text-xs font-medium ${checked ? 'line-through text-emerald-300' : 'text-slate-200'}">
 <span class="mr-1.5">${checked ? '✅' : '☐'}</span>${esc(it.name)}
 </p>
 <p class="text-[11px] text-slate-400 pl-5">
 ${Array.from(it.tags).join(', ')}
 ${inHome ? ' · <span class="text-amber-300">W domu · sprawdź zapas</span>' : ''}
 </p>
 </div>
 <span class="text-xs font-semibold ${checked ? 'text-emerald-300' : 'text-amber-300'} shrink-0 text-right">${esc(formatShoppingAmount(it.name, it.totalG))}</span>
 </button>
 `;
 };

 const backupCode = encodeBackupCode();
 const activeDays = plannedDaysCount();
 const isIosSafari = /iPad|iPhone|iPod/.test(navigator.userAgent || '') && !window.navigator.standalone;
 const isEmbedded = (() => {
 try { return window.self !== window.top; } catch (_) { return true; }
 })();

 return `
 <div class="space-y-4">
 <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
 ${daySwitcherHtml}
 <div class="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-800/80">
 <h2 class="text-base font-bold text-white">${esc(relativeDayLabel(state.activeDay, { withDate: true }))} · wybrane dania</h2>
 <span class="text-xs font-semibold text-amber-300">${Math.round(daySum.kcal)} kcal · B ${fmtNum(daySum.b)} g · T ${fmtNum(daySum.t)} g · W ${fmtNum(daySum.w)} g</span>
 </div>
 <div class="space-y-2.5">${cardsHtml}</div>
 </div>

 <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
 <div class="flex flex-wrap items-center justify-between gap-2">
 <div>
 <h2 class="text-base font-bold text-white">Lista zakupów (Dzisiaj–Pojutrze)</h2>
 <p class="text-xs text-slate-400">Suma z zaplanowanych dni: ${activeDays || 0} · ${portionMult() === 'shared' ? '<span class="text-emerald-300 font-semibold">Wspólnie (1600 + 2200)</span>' : `tryb ~${state.kcal} kcal · porcje: <span class="text-amber-300 font-semibold">×${portionMult()}</span>`}</p>
 </div>
 <div class="flex flex-wrap items-center gap-1.5">
 <div class="inline-flex items-center gap-1 bg-slate-950 border border-slate-800 rounded-lg p-0.5">
 ${[
 [1, '×1'],
 [2, '×2'],
 ['shared', '1600 + 2200']
 ].map(([p, lbl]) => `
 <button type="button" data-action="set-portions" data-portions="${p}" class="px-2 py-0.5 rounded-md text-xs font-semibold transition ${portionMult() === p ? (p === 'shared' ? 'bg-emerald-500 text-slate-950' : 'bg-amber-500 text-slate-950') : 'text-slate-300 hover:text-white'}">
 ${lbl}
 </button>
 `).join('')}
 </div>
 <button type="button" data-action="toggle-separate-home" class="px-2.5 py-1 rounded-lg text-xs font-semibold border ${state.separateHomeShop ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'}">Oddziel „W domu”</button>
 <button type="button" data-action="copy-shop" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700">Kopiuj</button>
 ${hasBoughtItems ? `<button type="button" data-action="clear-bought" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-800 text-rose-300 hover:bg-slate-700">Odznacz kupione</button>` : ''}
 </div>
 </div>

 ${shopItems.length === 0 ? `
 <p class="text-xs text-slate-400">Wybierz przynajmniej jedno danie (np. w zakładce „Wybrane” lub „🎲 Losuj”), aby ułożyć listę zakupów.</p>
 ` : `
 <div class="space-y-3">
 ${unboughtVisibleShop.length === 0 && boughtVisibleShop.length > 0 ? `
 <p class="text-xs font-semibold text-emerald-300">🎉 Wszystko z listy kupione (${boughtVisibleShop.length}/${visibleShopItems.length})!</p>
 ` : ''}
 ${groupedUnboughtShop.map(g => `
 <div class="space-y-1.5">
 <p class="text-xs font-semibold text-slate-300">${esc(g.dept)}</p>
 ${g.rows.map(renderShopRow).join('')}
 </div>
 `).join('')}
 </div>
 ${boughtVisibleShop.length > 0 ? `
 <div class="pt-3 space-y-2 border-t border-slate-800">
 <div class="flex flex-wrap items-center justify-between gap-2">
 <p class="text-xs font-semibold text-emerald-300">Kupione (${boughtVisibleShop.length}/${visibleShopItems.length})</p>
 <button type="button" data-action="move-bought-to-home" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30">
 🏠 Dodaj kupione do „W domu”
 </button>
 </div>
 <div class="space-y-1.5">
 ${boughtVisibleShop.map(renderShopRow).join('')}
 </div>
 </div>
 ` : ''}
 ${groupedSeparatedHome.length > 0 ? `
 <div class="pt-3 space-y-2.5 border-t border-slate-800">
 <p class="text-xs font-semibold text-amber-300">Oddzielone — masz w domu (${separatedHomeItems.length})</p>
 ${groupedSeparatedHome.map(g => `
 <div class="space-y-1.5">
 <p class="text-[11px] font-semibold text-slate-400">${esc(g.dept)}</p>
 ${g.rows.map(renderShopRow).join('')}
 </div>
 `).join('')}
 </div>
 ` : ''}
 `}
 </div>

 <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2.5">
 <div class="flex flex-wrap items-center justify-between gap-2">
 <h2 class="text-sm font-bold text-white">Kopia stanu (JM2 / plik)</h2>
 <div class="flex flex-wrap items-center gap-1.5">
 <button type="button" data-action="copy-jm1" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950">Kopiuj kod</button>
 <button type="button" data-action="export-json" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700">Zapisz plik</button>
 <label class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700 cursor-pointer">
 Wczytaj plik
 <input type="file" id="import-json-input" accept=".json,application/json,text/plain" class="hidden">
 </label>
 </div>
 </div>
 <input type="text" readonly value="${esc(backupCode)}" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-[11px] font-mono text-slate-300">
 <div class="flex gap-2">
 <input type="text" id="jm1-code-input" placeholder="Wklej kod JM2-... lub JM1-... aby wczytać" class="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500/60">
 <button type="button" data-action="import-jm1" class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700">Wczytaj</button>
 </div>
 <p class="text-[11px] text-slate-400">Kod JM2 przenosi plan, „W domu” i zakupy. Pełną kopię (z Postępami, mapą kodów EAN, ocenami, własnymi przepisami i dniami wolnymi) zawiera <strong class="text-slate-200">plik .json</strong>.</p>
 <div class="pt-0.5">
 <button type="button" data-action="open-onboarding" class="text-[11px] font-semibold text-amber-300 hover:text-amber-200">👋 Uruchom ponownie szybką konfigurację startową</button>
 </div>
 ${backupReminderHtml()}
 ${isEmbedded ? `
 <p class="text-[11px] text-amber-300 pt-1">
 ⚠ Strona otwarta wewnątrz ramki (np. Witryny Google) — przeglądarka czyści jej pamięć po odświeżeniu. Użyj bezpośredniego linku GitHub Pages, żeby zapisywało automatycznie.
 </p>
 ` : ''}
 ${isIosSafari ? `
 <p class="text-[11px] text-slate-400 pt-1">
 📱 <strong class="text-slate-200">iPhone (Safari):</strong> kliknij ikonę <strong class="text-amber-300">Udostępnij</strong> (kwadrat ze strzałką w górę) → <strong class="text-amber-300">Do ekranu początkowego</strong>, aby uruchamiać jak aplikację na pełnym ekranie.
 </p>
 ` : ''}
 </div>
 </div>
 `;
 }


 // ===== Wczytywanie paragonu (plik JSON z e-paragonu, np. Biedronka) =====
 // ===== Zapasy w gramach (spiżarnia z ilościami) =====
 const PIECE_G = {
 'jaja kurze': 55, 'białko jaja kurzego': 33, 'banan': 120, 'jabłko': 180, 'gruszka': 170,
 'pomidor': 120, 'papryka czerwona': 200, 'ogórek zielony': 250, 'ogórek kiszony': 80,
 'marchewka': 80, 'cukinia': 300, 'brokuł': 350, 'burak gotowany': 100, 'rzodkiewka': 15,
 'bułka orkiszowa': 62, 'grahamka': 70, 'bajgiel pszenny': 80,
 'tortilla pszenna pełnoziarnista': 62, 'chleb tostowy pełnoziarnisty': 30
 };
 function stockCardOpen() {
 try { return localStorage.getItem('jadlospis_stock_open') !== '0'; } catch (_) { return true; }
 }
 function stockOf(k) {
 const v = state.stock && state.stock[k];
 return typeof v === 'number' && v > 0 ? v : 0;
 }
 function parseDecimalAmount(raw) {
 const cleaned = String(raw ?? '').trim().replace(/\s+/g, '').replace(',', '.');
 if (!cleaned || cleaned === '.') return NaN;
 const num = parseFloat(cleaned);
 if (!Number.isFinite(num) || num < 0) return NaN;
 return Math.min(Math.round(num * 10) / 10, 100000);
 }
 function fmtStock(g) {
 const n = Math.round((Number(g) || 0) * 10) / 10;
 if (n >= 1000) return `${String(Math.round(n / 10) / 100).replace('.', ',')} kg`;
 return `${String(n).replace('.', ',')} g`;
 }
 function sanitizeStock(obj) {
 const out = {};
 if (obj && typeof obj === 'object') {
 Object.keys(obj).forEach(k => {
 const v = parseDecimalAmount(obj[k]);
 if (k && Number.isFinite(v) && v > 0) out[k] = v;
 });
 }
 return out;
 }
 // Szacuje ilość (g) z pozycji paragonu: waga w nazwie × liczba opakowań, opakowanie "N szt." albo sztuki.
 function estimateReceiptGrams(it) {
 const q = it.qty > 0 ? it.qty : 1;
 const qInt = Number.isInteger(q);
 if (it.wGrams) return Math.round(it.wGrams * (qInt ? q : 1));
 const pg = it.key ? PIECE_G[it.key] : 0;
 if (it.pack) return pg ? Math.round(it.pack * pg * (qInt ? q : 1)) : 0;
 if (!qInt) return Math.round(q * 1000);
 return pg ? Math.round(q * pg) : 0;
 }

 const RECEIPT_EXTRA_KEYS = ['serek almette lekki naturalny', 'serek bieluch naturalny', 'serek śmietankowy delikate'];

 function receiptAscii(str) {
 return String(str || '')
 .replace(/ł/g, 'l').replace(/Ł/g, 'L')
 .normalize('NFD').replace(/[̀-ͯ]/g, '')
 .toLowerCase();
 }

 // "PulpetyKaszaNS420g C" -> "Pulpety Kasza NS 420 g"
 function receiptSpaced(name) {
 return String(name || '')
 .replace(/\s+/g, ' ').trim()
 .replace(/\s[A-G]$/, '')
 .replace(/([a-ząćęłńóśźż])([A-ZĄĆĘŁŃÓŚŹŻ])/g, '$1 $2')
 .replace(/([A-Za-ząćęłńóśźż])(\d)/g, '$1 $2')
 .replace(/(\d)([A-Za-ząćęłńóśźż])/g, '$1 $2')
 .replace(/\s+/g, ' ').trim();
 }

 // wersja do wyświetlania: bez litery PTU na końcu, cyfry i jednostki oddzielone spacją
 function receiptDisplay(name) {
 return String(name || '')
 .replace(/\s+/g, ' ').trim()
 .replace(/\s[A-G]$/, '')
 .replace(/([A-Za-ząćęłńóśźż])(\d)/g, '$1 $2')
 .replace(/(\d)([A-Za-ząćęłńóśźż])/g, '$1 $2')
 .replace(/\s+/g, ' ').trim();
 }

 function receiptWeight(text) {
 const t = receiptAscii(text).replace(/,/g, '.');
 let m = t.match(/(\d+)\s*[x×]\s*(\d+(?:\.\d+)?)\s*(kg|g|ml|l)\b/);
 let count = 1, val, unit;
 if (m) { count = Number(m[1]); val = parseFloat(m[2]); unit = m[3]; }
 else {
 m = t.match(/(\d+(?:\.\d+)?)\s*(kg|g|dag|ml|l)\b/);
 if (!m) return null;
 val = parseFloat(m[1]); unit = m[2];
 }
 let grams = val * count;
 if (unit === 'kg' || unit === 'l') grams *= 1000;
 if (unit === 'dag') grams *= 10;
 return { count, val, unit, grams: Math.round(grams) };
 }

 const RECEIPT_EXCLUDE = /mleczko|kokos|mleko (roslin|ryz|owsian|migdal|sojow|skondens|zageszcz)|napoj|sok\b|lody|baton|ciastk|czekolad|batonik|chipsy|paluszk|wafle|karma|\bkot|\bpies/;
 const RECEIPT_RULES = [
 [/szynk|wedlin|poledwic|kabanos|parowk|kielbas/, (t) => /indyk/.test(t) ? 'szynka z piersi indyka' : (/kurczak/.test(t) ? 'szynka z piersi kurczaka' : null)],
 [/(piers|filet)[^a-z]*(z )?indyk|indyk[^a-z]*(piers|filet)|\bindyk\b/, 'pierś z indyka surowa'],
 [/(piers|filet)[^a-z]*(z )?kurczak|kurczak[^a-z]*(piers|filet)/, 'pierś z kurczaka surowa'],
 [/bialko jaj/, 'białko jaja kurzego'],
 [/\bjaj(a|ka|ek|ko)\b/, 'jaja kurze'],
 [/skyr/, 'skyr naturalny'],
 [/twarog|twarozek/, 'twaróg chudy'],
 [/jogurt/, (t) => /truskaw|malin|brzoskw|owoc|wanil|czekol|mango|borowk|pitny|waniliow/.test(t) ? null : 'jogurt naturalny 2%'],
 [/pepperoni/, 'pepperoni'],
 [/\bfeta\b|\bser.*feta/, 'ser feta'],
 [/serek wiejsk|ser wiejsk|serek ziarnist|cottage/, 'serek wiejski naturalny'],
 [/mozzarella/, (t) => /light|lekk|odtluszcz|0%/.test(t) ? 'mozzarella light' : 'mozzarella'],
 [/parmezan|grana padano/, 'parmezan'],
 [/almette/, 'serek almette lekki naturalny'],
 [/bieluch/, (t) => /lekki/.test(t) ? 'serek bieluch naturalny lekki' : 'serek bieluch naturalny'],
 [/delikate/, 'serek śmietankowy delikate'],
 [/serek.*smietank.*light|smietank.*light|philadelphia.*light/, 'serek śmietankowy light'],
 [/ser.*topion.*cheddar|topion.*cheddar|cheddar.*topion/, 'ser topiony cheddar'],
 [/\bser\b.*(twardy|tarty|tart)/, 'parmezan'],
 [/\bser\b.*(zolty|gouda|edam|ementaler|cheddar|tylzycki|salami)|gouda|edamski|ementaler|cheddar/, 'ser żółty'],
 [/\bmaslo\b|maslo (extra|mleczne|klarowane)/, (t) => /maslank|orzech|kakaow|shea|czosnk|ziol/.test(t) ? null : 'masło 82%'],
 [/mleko.*proszk|proszk.*mleko/, 'mleko w proszku odtłuszczone'],
 [/\bmleko\b/, 'mleko 1,5%'],
 [/chleb.*tost|tost.*chleb|\btost\b|chleb tostowy/, 'chleb tostowy pełnoziarnisty'],
 [/chleb.*(zytni|razow|zakwas|baltonowski|wiejski)|zytni/, 'chleb żytni na zakwasie'],
 [/bulk.*orkisz|orkisz.*bulk/, 'bułka orkiszowa'],
 [/grahamk|bulka graham/, 'grahamka'],
 [/bajgiel/, 'bajgiel pszenny'],
 [/tortilla|tortille|placki pszenne/, 'tortilla pszenna pełnoziarnista'],
 [/platki (owsiane|gorskie)|owsiane platki/, 'płatki owsiane górskie'],
 [/\bmaka\b.*(pszenn|tortow|krupczat|wroclaw|poznansk|lux)|\bmaka\b/, 'mąka pszenna typ 500'],
 [/gnocchi/, 'gnocchi ziemniaczane (świeże)'],
 [/ramen/, 'makaron ramen'],
 [/makaron|spaghetti|penne|fusilli|farfalle|tagliatelle|kokardk|swider|rurki|nitki|lasagne|zacierk/, 'makaron (dowolny)'],
 [/\bryz\b|ryz (bialy|basmati|jasmin|parabol|brazow|dlugoziarn)/, 'ryż (dowolny)'],
 [/olej.*sezam|sezam.*olej/, 'olej sezamowy prażony'],
 [/oliwk/, 'oliwki zielone bez pestek (odsączone)'],
 [/oliwa|olej (rzepak|slonecz|z awokado|kokos|ryzowy)|\bolej\b|awokado olej/, 'tłuszcz na patelnię'],
 [/gochujang/, 'pasta gochujang'],
 [/erytrytol|erythritol/, 'erytrytol'],
 [/sos.*sojow|sojow.*sos/, 'sos sojowy'],
 [/ketchup|keczup/, 'ketchup łagodny'],
 [/kukurydz/, 'kukurydza z puszki (odsączona)'],
 [/pasta.*orzech.*laskow|orzech.*laskow.*pasta|krem.*orzech.*laskow/, 'pasta z orzechów laskowych 100%'],
 [/kakao/, 'kakao naturalne'],
 [/musztard/, 'musztarda stołowa'],
 [/orzech(y)? wloski|wloskie orzech/, 'orzechy włoskie'],
 [/migdal/, 'migdały'],
 [/pestki dyni/, 'pestki dyni'],
 [/passata|przecier pomidor/, 'passata pomidorowa'],
 [/pomidork|pomidor.*koktajl|koktajl.*pomidor|cherry/, 'pomidorki koktajlowe'],
 [/pomidor/, (t) => /suszon|koncentrat|puree|w puszce|w sosie|sok/.test(t) ? null : 'pomidor'],
 [/banan/, 'banan'],
 [/borowk/, 'borówki amerykańskie'],
 [/\bmalin/, 'maliny'],
 [/jablk/, 'jabłko'],
 [/gruszk/, 'gruszka'],
 [/brokul/, 'brokuł'],
 [/burak|buraczk/, 'burak gotowany'],
 [/cukini/, 'cukinia'],
 [/kapusta pekinska|pekinsk/, 'kapusta pekińska'],
 [/marchew|marchewk/, 'marchewka'],
 [/kiszon.*ogor|ogor.*kiszon|ogorki kiszone|korniszon/, 'ogórek kiszony'],
 [/ogor/, 'ogórek zielony'],
 [/papryk/, 'papryka czerwona'],
 [/pieczark/, 'pieczarki'],
 [/rukol/, 'rukola'],
 [/rzodkiew/, 'rzodkiewka'],
 [/szpinak/, 'szpinak świeży'],
 [/ziemniak/, 'ziemniaki obrane surowe']
 ];

 function receiptAliasKey(text) {
 return receiptAscii(text).replace(/\d+([.,]\d+)?\s*(kg|g|dag|ml|l|szt)?/g, ' ').replace(/[^a-z]+/g, ' ').trim();
 }
 function loadReceiptAliases() {
 try { return JSON.parse(localStorage.getItem('jadlospis_receipt_alias') || '{}') || {}; } catch (_) { return {}; }
 }
 function saveReceiptAliases(map) {
 try { localStorage.setItem('jadlospis_receipt_alias', JSON.stringify(map)); } catch (_) {}
 }

 function matchReceiptItem(name) {
 const spaced = receiptSpaced(name);
 const t = receiptAscii(spaced);
 const aliases = loadReceiptAliases();
 const ak = receiptAliasKey(spaced);
 if (ak && Object.prototype.hasOwnProperty.call(aliases, ak)) return aliases[ak] || null;
 if (RECEIPT_EXCLUDE.test(t)) return null;
 for (const [re, target] of RECEIPT_RULES) {
 if (re.test(t)) {
 const key = typeof target === 'function' ? target(t) : target;
 if (key) return key;
 if (typeof target === 'function') return null;
 }
 }
 return null;
 }


 // Parser wklejonego tekstu paragonu (Lidl: nazwa w jednej linii, ilość i cena w następnej; Biedronka/inne: wszystko w jednej linii)
 const RECEIPT_SKIP_LINE = /^(suma|ptu|kwota|razem|platnosc|karta|gotowka|reszta|nip|paragon|nr\b|numer|data|kasa|kasjer|sprzedaz|rabat|opakowania|kaucj|lidl plus|adres|podgorne|ul\.|dziekujemy|aby zwrocic|kwota do|z lidl|wykorzystane|oferty|miejsce|szczegoly|oceń|ocen|bdo\b|\d{2}[:.-]\d{2}|\d{4}-\d{2}-\d{2}|[-=¦|_\s]+$)/;

 function receiptNum(str) {
 const n = parseFloat(String(str).replace(/\s/g, '').replace(',', '.'));
 return Number.isFinite(n) ? n : NaN;
 }

 function parseReceiptText(text) {
 const rows = String(text || '').split(/\r?\n/).map(l => l.replace(/ /g, ' ').replace(/\s+$/g, ''));
 const out = [];
 let lastName = '';
 // Lidl: "1 * 21.99 21.99 C", "2 * 4.49 8.98 A", "0,410kg x 19.99 8.2 C"
 const qtyLine = /^\s*([\dlIO|]+(?:[.,]\d+)?)\s*(kg|g|szt\.?)?\s*[*x×+#]\s*(\d+[.,]\d{2})[\s.,'’´`]+(\d+(?:[.,]\d+)?)\s*\S{0,3}\s*$/i;
 // jedna linia: "Nazwa ... [VAT] ilość cena wartość[VAT]"
 const oneLine = /^(.*?[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż].*?)\s+(?:[A-G]\s+)?(\d+(?:[.,]\d+)?)\s*(?:szt\.?|x|\*)?\s+(\d+[.,]\d{2})\s+(\d+[.,]\d{2})\s*[A-G]?\s*$/;
 rows.forEach(raw => {
 const line = raw.trim();
 if (!line) return;
 const ascii = receiptAscii(line);
 let m = line.match(qtyLine);
 if (m && lastName) {
 let qty = receiptNum(String(m[1]).replace(/[lI|]/g, '1').replace(/O/g, '0'));
 const unit = (m[2] || '').toLowerCase();
 if (unit === 'g') qty = qty / 1000;
 // towar ważony: ilość = wartość / cena za kg (naprawia pomyłki OCR typu 8,410 zamiast 0,410)
 const price = receiptNum(m[3]), total = receiptNum(m[4]);
 if ((unit === 'kg' || !Number.isInteger(qty)) && price > 0 && total > 0 && Math.abs(qty * price - total) > 0.06) {
 qty = Math.round((total / price) * 1000) / 1000;
 }
 if (qty > 0) out.push({ name: lastName, quantity: qty, storno: false });
 lastName = '';
 return;
 }
 if (RECEIPT_SKIP_LINE.test(ascii) || /^\s*-?\d+[.,]\d{2}\s*$/.test(line)) { lastName = ''; return; }
 if (/voucher|oferta|rabat|promocj|kupon/.test(ascii)) return; // linia rabatu zostaje przy poprzedniej pozycji
 m = line.match(oneLine);
 if (m) {
 const qty = receiptNum(m[2]), price = receiptNum(m[3]), total = receiptNum(m[4]);
 if (qty > 0 && Math.abs(qty * price - total) < 0.03) {
 out.push({ name: m[1].trim(), quantity: qty, storno: false });
 lastName = '';
 return;
 }
 }
 // linia bez cen = prawdopodobnie nazwa towaru z następnej linii
 if (!/\d+[.,]\d{2}\s*[A-G]?\s*$/.test(line)) lastName = line;
 else lastName = '';
 });
 return out;
 }

 function receiptLinesFromJson(obj) {
 const lines = [];
 const body = obj && Array.isArray(obj.body) ? obj.body : [];
 body.forEach(b => {
 const sl = b && b.sellLine;
 if (sl && sl.name) {
 lines.push({ name: String(sl.name), quantity: parseFloat(String(sl.quantity).replace(',', '.')) || 1, storno: Boolean(sl.isStorno) });
 }
 });
 if (!lines.length && obj && typeof obj.data === 'string') {
 try {
 const part = obj.data.split('.')[1] || '';
 const json = decodeURIComponent(escape(atob(part.replace(/-/g, '+').replace(/_/g, '/'))));
 const pl = JSON.parse(json);
 const poz = pl && pl.dokument && pl.dokument.paragon && pl.dokument.paragon.pozycja;
 (poz || []).forEach(p => {
 const tw = p && p.towar;
 if (tw && tw.nazwa) lines.push({ name: String(tw.nazwa), quantity: parseFloat(String(tw.ilosc).replace(',', '.')) || 1, storno: false });
 });
 } catch (_) {}
 }
 return lines;
 }

 function buildReceiptDraftItems(lines) {
 const merged = new Map();
 lines.forEach(l => {
 const key = receiptSpaced(l.name);
 const prev = merged.get(key) || { name: key, src: l.name, qty: 0 };
 prev.qty += l.storno ? -l.quantity : l.quantity;
 merged.set(key, prev);
 });
 const items = [];
 merged.forEach(v => {
 if (v.qty <= 0) return;
 const w = receiptWeight(v.name);
 const pack = receiptAscii(v.name).match(/(\d+)\s*szt\b/);
 let label = '';
 if (!w && pack) {
 label = Number.isInteger(v.qty) && v.qty > 1 ? `${v.qty} × ${pack[1]} szt.` : `${pack[1]} szt.`;
 } else if (w) {
 const per = `${String(w.val).replace('.', ',')} ${w.unit}`;
 const qty = Number.isInteger(v.qty) ? v.qty : null;
 label = w.count > 1 ? `${w.count} × ${per}` : per;
 if (qty && qty > 1) label = `${qty} × ${label}`;
 else if (w.count === 1 && qty === 1) label = '';
 } else if (!Number.isInteger(v.qty)) {
 label = `${String(v.qty).replace('.', ',')} kg`;
 } else if (v.qty > 1) {
 label = `${v.qty} szt.`;
 }
 const key = matchReceiptItem(v.name);
 const draft = { name: receiptDisplay(v.src || v.name), spaced: v.name, label, key, checked: Boolean(key), manual: false,
 qty: v.qty, wGrams: w ? w.grams : 0, pack: pack ? Number(pack[1]) : 0, gEdited: false };
 draft.grams = estimateReceiptGrams(draft);
 items.push(draft);
 });
 items.sort((a, b) => (b.key ? 1 : 0) - (a.key ? 1 : 0));
 return items;
 }


 // ===== Odczyt paragonu ze zdjęcia (OCR w przeglądarce, Tesseract.js) =====
 let _tesseractLoading = null;
 function loadTesseract() {
 if (window.Tesseract) return Promise.resolve(window.Tesseract);
 if (_tesseractLoading) return _tesseractLoading;
 _tesseractLoading = new Promise((resolve, reject) => {
 const sc = document.createElement('script');
 sc.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
 sc.onload = () => (window.Tesseract ? resolve(window.Tesseract) : reject(new Error('lib')));
 sc.onerror = () => { _tesseractLoading = null; reject(new Error('offline')); };
 document.head.appendChild(sc);
 });
 return _tesseractLoading;
 }

 // Skaluje obraz do rozsądnej wielkości, robi skalę szarości i podbija kontrast (lepszy odczyt).
 async function prepareReceiptCanvas(file) {
 let bmp = null;
 if (window.createImageBitmap) {
 try { bmp = await createImageBitmap(file); } catch (_) { bmp = null; }
 }
 if (!bmp) {
 bmp = await new Promise((resolve, reject) => {
 const img = new Image();
 img.onload = () => resolve(img);
 img.onerror = reject;
 img.src = URL.createObjectURL(file);
 });
 }
 const w0 = bmp.width, h0 = bmp.height;
 let scale = 1100 / w0;
 const maxPixels = 10e6;
 if (w0 * h0 * scale * scale > maxPixels) scale = Math.sqrt(maxPixels / (w0 * h0));
 const cw = Math.max(1, Math.round(w0 * scale)), ch = Math.max(1, Math.round(h0 * scale));
 const canvas = document.createElement('canvas');
 canvas.width = cw; canvas.height = ch;
 const ctx = canvas.getContext('2d', { willReadFrequently: true });
 ctx.fillStyle = '#fff';
 ctx.fillRect(0, 0, cw, ch);
 ctx.drawImage(bmp, 0, 0, cw, ch);
 const img = ctx.getImageData(0, 0, cw, ch);
 const d = img.data;
 let lo = 255, hi = 0, sum = 0;
 for (let i = 0; i < d.length; i += 4) {
 const g = (d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114) | 0;
 d[i] = g;
 sum += g;
 if (g < lo) lo = g;
 if (g > hi) hi = g;
 }
 const invert = sum / (d.length / 4) < 120; // ciemny motyw: biały tekst na ciemnym tle
 const range = Math.max(1, hi - lo);
 const ink = new Uint32Array(ch);
 for (let y = 0; y < ch; y++) {
 let row = 0;
 for (let x = 0; x < cw; x++) {
 const i = (y * cw + x) * 4;
 let v = Math.max(0, Math.min(255, ((d[i] - lo) * 255) / range));
 if (invert) v = 255 - v;
 d[i] = d[i + 1] = d[i + 2] = v;
 if (v < 140) row++;
 }
 ink[y] = row;
 }
 ctx.putImageData(img, 0, 0);
 canvas._ink = ink;
 return canvas;
 }

 // Dzieli wysoki obraz na kawałki ~1500 px, tnąc w najpuściejszym wierszu (między liniami tekstu).
 function receiptChunks(canvas) {
 const H = canvas.height, W = canvas.width, ink = canvas._ink;
 const target = 1500, win = 300;
 const cuts = [0];
 let pos = 0;
 while (H - pos > target + win && ink) {
 let best = pos + target, bestScore = Infinity;
 const from = pos + target - win, to = Math.min(H - 1, pos + target + win);
 for (let y = from; y <= to; y++) {
 const score = ink[y] * 1000 + Math.abs(y - (pos + target));
 if (score < bestScore) { bestScore = score; best = y; }
 }
 cuts.push(best);
 pos = best;
 }
 cuts.push(H);
 const pad = 24;
 const out = [];
 for (let i = 0; i < cuts.length - 1; i++) {
 const h = cuts[i + 1] - cuts[i];
 if (h <= 0) continue;
 const c = document.createElement('canvas');
 c.width = W; c.height = h + pad * 2;
 const cx = c.getContext('2d');
 cx.fillStyle = '#fff';
 cx.fillRect(0, 0, c.width, c.height);
 cx.drawImage(canvas, 0, cuts[i], W, h, 0, pad, W, h);
 out.push(c);
 }
 return out;
 }

 async function createReceiptWorker(T, logger) {
 const lang = 'https://cdn.jsdelivr.net/npm/@tesseract.js-data/pol/4.0.0_best_int';
 const attempts = [
 { logger },
 { logger, langPath: lang },
 { logger, workerBlobURL: false, langPath: lang },
 { logger, workerBlobURL: false, langPath: lang,
 workerPath: 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/worker.min.js',
 corePath: 'https://cdn.jsdelivr.net/npm/tesseract.js-core@5.1.0' },
 { logger, langPath: lang, workerBlobURL: false,
 workerPath: 'https://unpkg.com/tesseract.js@5.1.1/dist/worker.min.js',
 corePath: 'https://unpkg.com/tesseract.js-core@5.1.0' }
 ];
 const errs = [];
 for (let i = 0; i < attempts.length; i++) {
 try {
 return await T.createWorker('pol', 1, attempts[i]);
 } catch (e) {
 let m = '';
 try { m = (e && (e.message || e.type || e.name)) || (typeof e === 'string' ? e : '') || JSON.stringify(e) || ''; } catch (_) {}
 errs.push((i + 1) + ':' + (m || '?'));
 }
 }
 throw new Error(errs.join(' '));
 }

 function setReceiptBusy(msg) {
 state.receiptBusy = msg || null;
 const el = document.getElementById('ocr-progress');
 if (el && msg) el.textContent = msg;
 else renderMain();
 }

 async function handleReceiptImage(file) {
 if (!file) return;
 setReceiptBusy('Przygotowuję zdjęcie…');
 let worker = null;
 let ocrStage = 'zdjęcie';
 try {
 const canvas = await prepareReceiptCanvas(file);
 ocrStage = 'biblioteka';
 setReceiptBusy('Ładuję moduł rozpoznawania tekstu…');
 const T = await loadTesseract();
 ocrStage = 'worker';
 const chunks = receiptChunks(canvas);
 let part = 0;
 worker = await createReceiptWorker(T, (m) => {
 if (m && m.status === 'recognizing text') {
 const pct = Math.round(((part + (m.progress || 0)) / chunks.length) * 100);
 setReceiptBusy(`Odczytuję paragon… ${pct}%`);
 } else if (m && /loading|initializ/.test(m.status || '')) {
 setReceiptBusy('Pobieram dane języka polskiego (tylko za pierwszym razem)…');
 }
 });
 try { await worker.setParameters({ tessedit_pageseg_mode: '6', preserve_interword_spaces: '1' }); } catch (_) {}
 const texts = [];
 ocrStage = 'odczyt';
 for (part = 0; part < chunks.length; part++) {
 const res = await worker.recognize(chunks[part]);
 texts.push(String((res && res.data && res.data.text) || ''));
 }
 const text = texts.join('\n');
 const lines = parseReceiptText(text);
 state.receiptBusy = null;
 if (lines.length) {
 finishReceiptImport(lines, ['zdjęcie'], 0);
 } else {
 state.receiptPaste = true;
 state.receiptPasteText = text;
 renderMain();
 showToast('Nie rozpoznano pozycji. Popraw tekst poniżej i spróbuj jeszcze raz');
 }
 } catch (err) {
 state.receiptBusy = null;
 renderMain();
 const offline = err && /offline|lib/.test(String(err.message || err));
 let raw = '';
 try { raw = (err && err.message) || (typeof err === 'string' ? err : '') || (err && err.type) || (err && err.reason && err.reason.message) || JSON.stringify(err) || ''; } catch (_) { raw = ''; }
 const detail = ` [${ocrStage}: ${String(raw || 'brak szczegółów').slice(0, 80)}]`;
 showToast(offline ? 'Brak modułu do odczytu zdjęć. Połącz się z internetem (wystarczy za pierwszym razem)' : `Nie udało się odczytać zdjęcia${detail}`);
 } finally {
 if (worker) { try { await worker.terminate(); } catch (_) {} }
 }
 }

 function renderReceiptBusyPanel() {
 if (!state.receiptBusy) return '';
 return `
 <div class="bg-slate-900 border border-emerald-500/40 rounded-2xl p-4">
 <p class="text-sm font-semibold text-white">📷 Czytam zdjęcie paragonu</p>
 <p id="ocr-progress" class="text-xs text-emerald-300 mt-1">${esc(state.receiptBusy)}</p>
 <p class="text-xs text-slate-500 mt-1">Zdjęcie jest przetwarzane na Twoim telefonie i nigdzie nie jest wysyłane.</p>
 </div>
 `;
 }

 function renderReceiptPastePanel() {
 if (!state.receiptPaste) return '';
 return `
 <div class="bg-slate-900 border border-emerald-500/40 rounded-2xl p-4 space-y-3">
 <div class="flex items-start justify-between gap-2">
 <div>
 <h2 class="text-base font-bold text-white">📋 Wklej tekst paragonu</h2>
 <p class="text-xs text-slate-400">Skopiuj cały paragon (np. z aplikacji Lidl Plus) i wklej tutaj. Nagłówek, sumy i kupony zostaną pominięte.</p>
 </div>
 <button type="button" data-action="receipt-paste-close" class="px-2 py-1 rounded-lg text-xs text-slate-400 hover:text-white">✕</button>
 </div>
 <textarea id="receipt-paste-input" rows="8" placeholder="Wklej tutaj tekst paragonu..." class="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 font-mono">${esc(state.receiptPasteText || '')}</textarea>
 <button type="button" data-action="receipt-parse-text" class="w-full px-4 py-2.5 rounded-xl text-sm font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950">Rozpoznaj produkty</button>
 </div>
 `;
 }

 function renderReceiptPanel() {
 const d = state.receiptDraft;
 if (!d) return '';
 const options = Array.from(new Set(allHomeKeys().concat(RECEIPT_EXTRA_KEYS))).sort((a, b) => a.localeCompare(b, 'pl'));
 const rows = d.items.map((it, i) => `
 <div class="flex items-start gap-2 p-2 rounded-xl border ${it.checked ? 'border-emerald-500/40 bg-emerald-500/5' : 'border-slate-800 bg-slate-950'}">
 <button type="button" data-action="receipt-toggle" data-i="${i}" ${it.key ? '' : 'disabled'} aria-label="Zaznacz" class="mt-0.5 w-6 h-6 shrink-0 rounded-md border text-xs font-bold ${it.checked ? 'bg-emerald-500 border-emerald-400 text-slate-950' : 'border-slate-600 text-slate-500'} ${it.key ? '' : 'opacity-40'}">${it.checked ? '✓' : ''}</button>
 <div class="min-w-0 flex-1 space-y-1">
 <p class="text-xs font-semibold text-slate-100 break-words">${esc(it.name)}${it.label ? ` <span class="font-normal text-slate-400">· ${esc(it.label)}</span>` : ''}</p>
 <select data-receipt-select="${i}" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-200">
 <option value="">— nie dodawaj —</option>
 ${options.map(k => `<option value="${esc(k)}" ${it.key === k ? 'selected' : ''}>${esc(prettyHomeLabel(k))}</option>`).join('')}
 </select>
 ${it.key ? `<label class="flex items-center gap-2 text-[11px] text-slate-400">Ilość do spiżarni (g):
 <input type="number" inputmode="decimal" min="0" step="any" data-receipt-grams="${i}" value="${it.grams || ''}" placeholder="nieznana" class="w-24 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-200">
 </label>` : ''}
 </div>
 </div>
 `).join('');
 const n = d.items.filter(it => it.checked && it.key).length;
 return `
 <div class="bg-slate-900 border border-emerald-500/40 rounded-2xl p-4 space-y-3">
 <div class="flex items-start justify-between gap-2">
 <div>
 <h2 class="text-base font-bold text-white">${d.files && d.files[0] === 'kody' ? '🔎 Zeskanowane produkty' : '🧾 Paragon'} (${d.items.length})</h2>
 <p class="text-xs text-slate-400">Sprawdź dopasowanie. Pozycje, których aplikacja nie rozpoznała, możesz przypisać ręcznie albo pominąć. Zapamiętam Twój wybór na następny raz.</p>
 </div>
 <button type="button" data-action="receipt-cancel" class="px-2 py-1 rounded-lg text-xs text-slate-400 hover:text-white">✕</button>
 </div>
 <div class="space-y-1.5">${rows || '<p class="text-xs text-slate-400">Nie znaleziono pozycji na paragonie.</p>'}</div>
 <p class="text-[11px] text-slate-500">Podaną ilość dodam do zapasu. Po „Zjedzone” odejmę ilość z przepisu. Puste pole = bez liczenia ilości.</p>
 <button type="button" data-action="receipt-add" ${n ? '' : 'disabled'} class="w-full px-4 py-2.5 rounded-xl text-sm font-bold ${n ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950' : 'bg-slate-800 text-slate-500'}">
 Dodaj do „W domu” (${n})
 </button>
 </div>
 `;
 }

 function handleReceiptFiles(files) {
 const list = Array.from(files || []);
 if (!list.length) return;
 let pending = list.length;
 let allLines = [];
 const names = [];
 let failed = 0;
 list.forEach(file => {
 const reader = new FileReader();
 reader.onload = () => {
 try {
 const lines = receiptLinesFromJson(JSON.parse(String(reader.result || '')));
 if (lines.length) { allLines = allLines.concat(lines); names.push(file.name); } else { failed++; }
 } catch (_) { failed++; }
 if (--pending === 0) finishReceiptImport(allLines, names, failed);
 };
 reader.onerror = () => { failed++; if (--pending === 0) finishReceiptImport(allLines, names, failed); };
 reader.readAsText(file);
 });
 }

 function finishReceiptImport(lines, names, failed) {
 if (!lines.length) {
 showToast('Nie rozpoznano paragonu. Użyj pliku „Paragon fiskalny .JSON”');
 return;
 }
 state.receiptDraft = { files: names, items: buildReceiptDraftItems(lines) };
 renderMain();
 showToast(failed ? `Wczytano paragon (${failed} plik(i) pominięto)` : 'Wczytano paragon');
 try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (_) {}
 }

 // ===== Skaner kodów kreskowych (Open Food Facts) =====
 let _zxingLoading = null;
 function loadZXing() {
 if (window.ZXing) return Promise.resolve(window.ZXing);
 if (_zxingLoading) return _zxingLoading;
 const sources = [
 'zxing.min.js',
 'https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js',
 'https://unpkg.com/@zxing/library@0.21.3/umd/index.min.js'
 ];
 const tryLoad = (i) => new Promise((resolve, reject) => {
 if (i >= sources.length) { reject(new Error('nie udało się pobrać modułu skanowania')); return; }
 const sc = document.createElement('script');
 sc.src = sources[i];
 sc.onload = () => (window.ZXing ? resolve(window.ZXing) : tryLoad(i + 1).then(resolve, reject));
 sc.onerror = () => { try { sc.remove(); } catch (_) {} tryLoad(i + 1).then(resolve, reject); };
 document.head.appendChild(sc);
 });
 _zxingLoading = tryLoad(0).catch((e) => { _zxingLoading = null; throw e; });
 return _zxingLoading;
 }

 function loadEanCache() {
 try { return JSON.parse(localStorage.getItem('jadlospis_ean_cache') || '{}') || {}; } catch (_) { return {}; }
 }
 function saveEanCache(map) { try { localStorage.setItem('jadlospis_ean_cache', JSON.stringify(map)); } catch (_) {} }
 const EAN_MAP_KEY = 'jadlospis_ean_map';
 const SCAN_AUTO_KEY = 'jadlospis_scan_auto';
 function loadEanMap() {
 try {
 const raw = JSON.parse(localStorage.getItem(EAN_MAP_KEY) || '{}');
 return raw && typeof raw === 'object' ? raw : {};
 } catch (_) { return {}; }
 }
 function saveEanMap(map) {
 try { localStorage.setItem(EAN_MAP_KEY, JSON.stringify(map || {})); } catch (_) {}
 }
 function loadScanAuto() {
 try { return localStorage.getItem(SCAN_AUTO_KEY) === '1'; } catch (_) { return false; }
 }
 function saveScanAuto(val) {
 try { localStorage.setItem(SCAN_AUTO_KEY, val ? '1' : '0'); } catch (_) {}
 }
 function rememberEanMapping(code, key, grams) {
 const clean = String(code || '').replace(/\D/g, '');
 if (clean.length < 6) return;
 const map = loadEanMap();
 if (key) {
 const g = parseDecimalAmount(grams);
 map[clean] = { key, grams: Number.isFinite(g) && g > 0 ? Math.min(100000, Math.round(g * 10) / 10) : 0 };
 } else {
 delete map[clean];
 }
 saveEanMap(map);
 }
 function autoAddRememberedEan(code, mapped) {
 const key = mapped.key;
 const wasInHome = state.home.has(key);
 const prevStock = Object.prototype.hasOwnProperty.call(state.stock, key) ? state.stock[key] : undefined;
 state.home.add(key);
 const g = parseDecimalAmount(mapped.grams);
 let addedG = 0;
 if (Number.isFinite(g) && g > 0) {
 addedG = g;
 state.stock[key] = Math.min(100000, Math.round((stockOf(key) + g) * 10) / 10);
 }
 saveState();
 invalidateHomeShopCount();
 renderTabs();
 renderBottomNav();
 const label = prettyHomeLabel(key);
 showToast(`✓ Dodano od razu: ${label}${addedG ? ` (+${addedG} g)` : ''}`, {
 actionLabel: 'Cofnij',
 onAction: () => {
 if (!wasInHome) state.home.delete(key);
 if (prevStock === undefined) delete state.stock[key];
 else state.stock[key] = prevStock;
 saveState();
 invalidateHomeShopCount();
 renderTabs();
 renderBottomNav();
 renderMain();
 }
 });
 }

 async function lookupBarcode(code) {
 const cache = loadEanCache();
 if (cache[code]) return cache[code];
 const ctl = typeof AbortController === 'function' ? new AbortController() : null;
 const timer = ctl ? setTimeout(() => ctl.abort(), 9000) : null;
 try {
 const url = `https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(code)}.json?fields=product_name,product_name_pl,generic_name,brands,quantity,product_quantity,categories`;
 const res = await fetch(url, ctl ? { signal: ctl.signal } : undefined);
 if (!res.ok) throw new Error('http ' + res.status);
 const j = await res.json();
 if (!j || j.status !== 1 || !j.product) return null;
 const pr = j.product;
 const out = {
 n: String(pr.product_name_pl || pr.product_name || pr.generic_name || '').trim(),
 b: String(pr.brands || '').split(',')[0].trim(),
 q: String(pr.quantity || '').trim(),
 g: Number(pr.product_quantity) || 0,
 c: String(pr.categories || '').trim()
 };
 if (!out.n) return null;
 cache[code] = out;
 saveEanCache(cache);
 return out;
 } finally {
 if (timer) clearTimeout(timer);
 }
 }

 // Dodaje zeskanowany produkt do listy do zatwierdzenia (ta sama co przy paragonie).
 function addScannedProduct(code, info) {
 const label = info ? [info.n, info.b && !new RegExp(info.b.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(info.n) ? info.b : '', info.q].filter(Boolean).join(' ') : `Kod ${code}`;
 const built = buildReceiptDraftItems([{ name: label, quantity: 1 }]);
 const it = built[0];
 if (!it) return null;
 if (info) {
 if (!it.key && info.c) {
 const k2 = matchReceiptItem(info.c.split(',').slice(-3).join(' '));
 if (k2) { it.key = k2; it.checked = true; }
 }
 if (!it.grams && info.g > 0) it.grams = Math.round(info.g);
 if (info.g > 0 && info.g !== it.grams && !it.wGrams && !it.pack) it.grams = Math.round(info.g);
 }
 it.ean = code;
 const eanMap = loadEanMap();
 const mapped = eanMap && eanMap[code];
 if (mapped && mapped.key) {
 it.key = mapped.key;
 it.checked = true;
 it.manual = false;
 if (Number(mapped.grams) > 0) it.grams = Math.round(Number(mapped.grams));
 }
 if (!state.receiptDraft || !state.receiptDraft.items) state.receiptDraft = { files: ['kody'], items: [] };
 const same = state.receiptDraft.items.find(x => x.spaced === it.spaced);
 if (same) {
 same.qty = (same.qty || 1) + 1;
 if (!same.gEdited) same.grams = (it.grams || 0) * same.qty;
 return same;
 }
 state.receiptDraft.items.push(it);
 return it;
 }

 let _scan = null;
 function closeBarcodeScanner() {
 if (_scan) {
 _scan.stop = true;
 try { if (_scan.timer) clearInterval(_scan.timer); } catch (_) {}
 try { if (_scan.reader) _scan.reader.reset(); } catch (_) {}
 try { if (_scan.stream) _scan.stream.getTracks().forEach(t => t.stop()); } catch (_) {}
 try { if (_scan.el) _scan.el.remove(); } catch (_) {}
 _scan = null;
 }
 renderMain();
 }

 function scanSetStatus(msg, tone) {
 if (!_scan) return;
 const el = _scan.el.querySelector('[data-scan-status]');
 if (el) { el.textContent = msg; el.className = 'text-xs text-center ' + (tone === 'ok' ? 'text-emerald-300' : (tone === 'warn' ? 'text-amber-300' : 'text-slate-300')); }
 const cnt = _scan.el.querySelector('[data-scan-count]');
 if (cnt) cnt.textContent = String(state.receiptDraft ? state.receiptDraft.items.length : 0);
 }

 function renderScanList() {
 if (!_scan) return;
 const box = _scan.el.querySelector('[data-scan-list]');
 if (!box) return;
 const ae = document.activeElement;
 if (ae && box.contains(ae) && ae.tagName === 'SELECT') { _scan.listDirty = true; return; }
 _scan.listDirty = false;
 const items = state.receiptDraft && state.receiptDraft.items ? state.receiptDraft.items : [];
 const options = Array.from(new Set(allHomeKeys().concat(RECEIPT_EXTRA_KEYS))).sort((a, b) => a.localeCompare(b, 'pl'));
 const optHtml = options.map(k => `<option value="${esc(k)}">${esc(prettyHomeLabel(k))}</option>`).join('');
 const rows = items.map((it, i) => {
 const sel = it.key ? optHtml.replace(`value="${esc(it.key)}">`, `value="${esc(it.key)}" selected>`) : optHtml;
 return `
 <div class="scan-row ${it === _scan.hitItem ? 'is-new' : ''} ${it.key ? '' : 'is-missing'}">
 <div class="scan-row-main">
 <p class="scan-row-name">${esc(it.name)}</p>
 <select data-scan-select="${i}" class="scan-select"><option value="">${it.key ? '— pomiń —' : '⚠ wybierz składnik'}</option>${sel}</select>
 </div>
 <div class="scan-qty">
 <button type="button" data-scan-qty="${i}" data-d="-1" aria-label="Mniej">−</button>
 <span>×${it.qty || 1}</span>
 <button type="button" data-scan-qty="${i}" data-d="1" aria-label="Więcej">+</button>
 </div>
 <button type="button" data-scan-remove="${i}" class="scan-x" aria-label="Usuń">✕</button>
 </div>`;
 }).reverse().join('');
 box.innerHTML = rows || '<p class="scan-empty">Zeskanowane produkty pojawią się tutaj. Możesz skanować kolejne bez zamykania skanera.</p>';
 const ready = items.filter(it => it.checked && it.key).length;
 const missing = items.filter(it => !it.key).length;
 const btn = _scan.el.querySelector('[data-scan-commit]');
 if (btn) {
 btn.disabled = !ready;
 btn.textContent = ready ? `✓ Dodaj do „W domu” (${ready}) i skanuj dalej${missing ? ` · ${missing} do przypisania` : ''}` : (missing ? `${missing} ${missing === 1 ? 'produkt czeka' : 'produkty czekają'} na wybór składnika` : 'Zeskanuj produkt, aby dodać go do „W domu”');
 }
 const cnt = _scan.el.querySelector('[data-scan-count]');
 if (cnt) cnt.textContent = String(items.length);
 }

 function scanFlash() {
 if (!_scan) return;
 const f = _scan.el.querySelector('.scan-frame');
 if (!f) return;
 f.classList.add('hit');
 setTimeout(() => f.classList.remove('hit'), 700);
 }

 // Dodaje zeskanowane produkty do „W domu” bez zamykania skanera
 function commitScanned() {
 const d = state.receiptDraft;
 if (!_scan || !d || !d.items) return;
 const ready = d.items.filter(it => it.checked && it.key).length;
 if (!ready) { scanSetStatus('Najpierw wybierz składnik dla zeskanowanych produktów', 'warn'); return; }
 const leftover = d.items.filter(it => !it.key && !it.manual);
 applyReceiptDraft();
 state.receiptDraft = leftover.length ? { files: ['kody'], items: leftover } : null;
 _scan.hitItem = null;
 renderScanList();
 scanSetStatus(`✓ Dodano ${ready} do „W domu”${leftover.length ? ` · ${leftover.length} czeka na przypisanie` : ''} · skanuj następne`, 'ok');
 }

 async function handleScannedCode(rawCode) {
 const code = String(rawCode || '').replace(/\D/g, '');
 if (!_scan || code.length < 6) return;
 const now = Date.now();
 if (_scan.busy || (code === _scan.lastCode && now - _scan.lastAt < 4000)) return;
 _scan.busy = true; _scan.lastCode = code; _scan.lastAt = now;
 try { if (navigator.vibrate) navigator.vibrate(60); } catch (_) {}
 const eanMapNow = loadEanMap();
 const known = eanMapNow && eanMapNow[code];
 if (loadScanAuto() && known && known.key) {
 autoAddRememberedEan(code, known);
 scanFlash();
 scanSetStatus(`✓ Dodano od razu: ${prettyHomeLabel(known.key)}${known.grams ? ` (+${known.grams} g)` : ''} · skanuj następny`, 'ok');
 _scan.busy = false;
 return;
 }
 scanSetStatus(`Kod ${code}: szukam produktu…`);
 let info = null, failed = false;
 try { info = await lookupBarcode(code); } catch (_) { failed = true; }
 if (!_scan) return;
 try {
 const it = addScannedProduct(code, info);
 if (it) {
 _scan.hitItem = it; scanFlash(); renderScanList();
 if (info) scanSetStatus(`✓ ${info.n}${it.key ? ' → ' + prettyHomeLabel(it.key) : ' (wybierz składnik poniżej)'} · skanuj następny`, it.key ? 'ok' : 'warn');
 else scanSetStatus(failed ? `Brak połączenia z bazą. Dodano „Kod ${code}”, wybierz składnik ręcznie` : `Kodu ${code} nie ma w bazie. Dodano go do listy, wybierz składnik ręcznie`, 'warn');
 } else {
 scanSetStatus(`Kod ${code}: nie udało się dodać produktu`, 'warn');
 }
 } catch (err) {
 scanSetStatus(`Błąd dodawania kodu ${code}: ${err && err.message ? err.message : err}`, 'warn');
 } finally {
 if (_scan) _scan.busy = false;
 }
 }

 async function openBarcodeScanner() {
 if (_scan) return;
 state.tab = 'home';
 const el = document.createElement('div');
 el.className = 'scan-overlay';
 el.innerHTML = `
 <div class="flex items-center justify-between">
 <p class="text-sm font-bold text-white">🔎 Skaner kodów <span class="text-slate-400 font-normal">· na liście: <span data-scan-count>0</span></span></p>
 <button type="button" data-scan-close class="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800 text-slate-100">Gotowe</button>
 </div>
 <div class="scan-view">
 <video data-scan-video playsinline webkit-playsinline muted autoplay class="scan-video"></video>
 <div class="scan-frame"></div>
 </div>
 <p data-scan-status class="text-xs text-center text-slate-300">Uruchamiam kamerę…</p>
 <label class="scan-auto-toggle">
 <input type="checkbox" data-scan-auto ${loadScanAuto() ? 'checked' : ''}>
 <span>Dodawaj od razu rozpoznane produkty (zapamiętane kody EAN)</span>
 </label>
 <div class="scan-list" data-scan-list></div>
 <button type="button" data-scan-commit class="scan-commit">Dodaj do „W domu” i skanuj dalej</button>
 <div class="flex gap-2">
 <input type="text" inputmode="numeric" data-scan-manual placeholder="Albo wpisz kod EAN (13 cyfr)" class="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100 placeholder-slate-500">
 <button type="button" data-scan-add class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-800 text-slate-100">Dodaj</button>
 </div>`;
 document.body.appendChild(el);
 _scan = { el, stop: false, busy: false, lastCode: '', lastAt: 0, stream: null, timer: null, reader: null, hitItem: null, listDirty: false };
 scanSetStatus('Uruchamiam kamerę…');
 renderScanList();
 el.addEventListener('click', (e) => {
 if (!_scan) return;
 const d = state.receiptDraft;
 const items = d && d.items ? d.items : [];
 const rm = e.target.closest('[data-scan-remove]');
 if (rm) { items.splice(Number(rm.dataset.scanRemove), 1); if (!items.length) state.receiptDraft = null; renderScanList(); return; }
 const q = e.target.closest('[data-scan-qty]');
 if (q) {
 const it = items[Number(q.dataset.scanQty)];
 if (it) {
 const cur = it.qty || 1;
 const next = Math.max(1, Math.min(99, cur + Number(q.dataset.d)));
 const unit = it.grams ? it.grams / cur : 0;
 it.qty = next;
 if (!it.gEdited && unit) it.grams = Math.round(unit * next);
 renderScanList();
 }
 return;
 }
 if (e.target.closest('[data-scan-commit]')) commitScanned();
 });
 el.addEventListener('change', (e) => {
 const t = e.target;
 if (t && t.dataset && t.dataset.scanAuto !== undefined) {
 saveScanAuto(Boolean(t.checked));
 scanSetStatus(t.checked ? 'Tryb „Dodawaj od razu” włączony dla znanych kodów EAN' : 'Produkty będą trafiać na listę do zatwierdzenia', 'ok');
 return;
 }
 if (!_scan || !t || !t.dataset || t.dataset.scanSelect === undefined) return;
 e.stopPropagation();
 const it = state.receiptDraft && state.receiptDraft.items[Number(t.dataset.scanSelect)];
 if (!it) return;
 it.key = t.value || null;
 it.checked = Boolean(it.key);
 it.manual = true;
 if (!it.gEdited) it.grams = estimateReceiptGrams(it) * (it.qty || 1);
 if (it.ean) {
 const unitG = it.grams ? (it.grams / Math.max(1, it.qty || 1)) : 0;
 rememberEanMapping(it.ean, it.key || '', unitG);
 }
 try { t.blur(); } catch (_) {}
 renderScanList();
 });
 el.addEventListener('focusout', () => { setTimeout(() => { if (_scan && _scan.listDirty) renderScanList(); }, 80); });
 const manual = el.querySelector('[data-scan-manual]');
 const submitManual = () => { const v = manual.value; manual.value = ''; if (v) { _scan && (_scan.lastCode = ''); handleScannedCode(v); } };
 el.querySelector('[data-scan-add]').addEventListener('click', submitManual);
 manual.addEventListener('keydown', (e) => { if (e.key === 'Enter') submitManual(); });
 el.querySelector('[data-scan-close]').addEventListener('click', closeBarcodeScanner);

 const video = el.querySelector('[data-scan-video]');
 if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
 scanSetStatus('Ta przeglądarka nie daje dostępu do kamery. Wpisz kod ręcznie.', 'warn');
 return;
 }
 try {
 const stream = await navigator.mediaDevices.getUserMedia({
 video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } },
 audio: false
 });
 if (!_scan) { stream.getTracks().forEach(t => t.stop()); return; }
 _scan.stream = stream;
 video.srcObject = stream;
 try { video.setAttribute('playsinline', ''); video.muted = true; await video.play(); } catch (_) {}
 // Ciągły autofokus, jeśli telefon go wspiera (ułatwia czytanie małych kodów)
 try {
 const track = stream.getVideoTracks()[0];
 const caps = track && track.getCapabilities ? track.getCapabilities() : {};
 if (caps.focusMode && caps.focusMode.includes('continuous')) await track.applyConstraints({ advanced: [{ focusMode: 'continuous' }] });
 } catch (_) {}
 } catch (err) {
 const nm = err && err.name ? err.name : '';
 let msg = 'Nie udało się uruchomić kamery';
 if (nm === 'NotAllowedError' || nm === 'SecurityError') msg = 'Brak zgody na kamerę — zezwól w ustawieniach telefonu/przeglądarki dla tej strony';
 else if (nm === 'NotFoundError' || nm === 'OverconstrainedError') msg = 'Nie znaleziono kamery w tym urządzeniu';
 else if (nm === 'NotReadableError') msg = 'Kamera jest zajęta przez inną aplikację — zamknij ją i spróbuj ponownie';
 scanSetStatus(`${msg}${nm ? ' (' + nm + ')' : ''}. Możesz wpisać kod ręcznie.`, 'warn');
 return;
 }

 // Wycinek obrazu odpowiadający zielonej ramce (uwzględnia object-fit: cover)
 const grabFrame = (canvas) => {
 const vw = video.videoWidth, vh = video.videoHeight;
 if (!vw || !vh) return false;
 const r = video.getBoundingClientRect();
 const sc = Math.max((r.width || vw) / vw, (r.height || vh) / vh);
 const visW = (r.width || vw) / sc, visH = (r.height || vh) / sc;
 const offX = (vw - visW) / 2, offY = (vh - visH) / 2;
 const sx = offX + visW * 0.04, sw = visW * 0.92, sy = offY + visH * 0.28, sh = visH * 0.44;
 const outW = Math.min(1280, Math.round(sw));
 const outH = Math.max(1, Math.round(sh * (outW / sw)));
 canvas.width = outW; canvas.height = outH;
 canvas.getContext('2d', { willReadFrequently: true }).drawImage(video, sx, sy, sw, sh, 0, 0, outW, outH);
 return true;
 };

 let detector = null;
 if ('BarcodeDetector' in window) {
 try {
 const supported = typeof window.BarcodeDetector.getSupportedFormats === 'function' ? await window.BarcodeDetector.getSupportedFormats() : ['ean_13'];
 const want = ['ean_13', 'ean_8', 'upc_a', 'upc_e'].filter(f => supported.includes(f));
 if (want.length) detector = new window.BarcodeDetector({ formats: want });
 } catch (_) { detector = null; }
 }

 try {
 let Z = null;
 let multi = null;
 if (!detector) {
 scanSetStatus('Ładuję moduł skanowania…');
 Z = await loadZXing();
 if (!_scan) return;
 const hints = new Map();
 hints.set(Z.DecodeHintType.POSSIBLE_FORMATS, [Z.BarcodeFormat.EAN_13, Z.BarcodeFormat.EAN_8, Z.BarcodeFormat.UPC_A, Z.BarcodeFormat.UPC_E]);
 hints.set(Z.DecodeHintType.TRY_HARDER, true);
 multi = new Z.MultiFormatReader();
 multi.setHints(hints);
 }
 const canvas = document.createElement('canvas');
 scanSetStatus(`Skieruj kamerę na kod kreskowy (tryb: ${detector ? 'wbudowany' : 'ZXing'})`);
 let busyTick = false;
 _scan.timer = setInterval(async () => {
 if (!_scan || _scan.busy || busyTick || video.readyState < 2) return;
 busyTick = true;
 try {
 if (detector) {
 const found = await detector.detect(video);
 if (found && found[0] && found[0].rawValue) handleScannedCode(found[0].rawValue);
 } else if (grabFrame(canvas)) {
 try {
 const bmp = new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.HTMLCanvasElementLuminanceSource(canvas)));
 const res = multi.decode(bmp);
 if (res && res.getText) handleScannedCode(res.getText());
 } catch (_) { /* brak kodu w kadrze */ }
 }
 } catch (_) {}
 busyTick = false;
 }, detector ? 300 : 220);
 } catch (err) {
 scanSetStatus(`Nie udało się uruchomić skanowania${err && err.message ? ' (' + err.message + ')' : ''}. Wpisz kod ręcznie.`, 'warn');
 }
 }

 function applyReceiptDraft() {
 const d = state.receiptDraft;
 if (!d) return;
 const aliases = loadReceiptAliases();
 let added = 0;
 let tracked = 0;
 d.items.forEach(it => {
 const ak = receiptAliasKey(it.spaced || it.name);
 if (it.manual && ak) aliases[ak] = it.key || '';
 if (it.ean && it.key) {
 const unitG = it.grams ? (parseDecimalAmount(it.grams) / Math.max(1, it.qty || 1)) : 0;
 rememberEanMapping(it.ean, it.key, unitG);
 }
 if (it.checked && it.key) {
 if (!state.home.has(it.key)) added++;
 state.home.add(it.key);
 const g = parseDecimalAmount(it.grams);
 if (Number.isFinite(g) && g > 0) { state.stock[it.key] = Math.min(100000, Math.round((stockOf(it.key) + g) * 10) / 10); tracked++; }
 }
 });
 saveReceiptAliases(aliases);
 state.receiptDraft = null;
 saveState();
 renderTabs();
 renderBottomNav();
 renderMain();
 invalidateHomeShopCount();
 showToast((added ? `Dodano do „W domu”: ${added}` : 'Wszystko już było w „W domu”') + (tracked ? ` · ilości: ${tracked}` : ''));
 }

 function buildHomeDeptsHtml(queryRaw) {
 const keys = allHomeKeys();
 const qTrim = String(queryRaw || '').trim();
 const filteredKeys = qTrim
 ? keys.filter(k => matchFoldedFuzzy(`${prettyHomeLabel(k)} ${k}`, qTrim))
 : keys;

 const byDept = DEPT_ORDER.map(dept => ({
 dept,
 keys: filteredKeys.filter(k => homeDept(k) === dept)
 })).filter(g => g.keys.length > 0);

 return byDept.map(g => {
 const selectedInDept = g.keys.filter(k => state.home.has(k)).length;
 return `
 <div class="space-y-2">
 <div class="flex items-center justify-between text-xs">
 <span class="font-semibold text-slate-200">${esc(g.dept)}</span>
 <span class="text-slate-400">${selectedInDept}/${g.keys.length}</span>
 </div>
 <div class="flex flex-wrap gap-1.5">
 ${g.keys.map(k => {
 const active = state.home.has(k);
 return `
 <button type="button" data-action="toggle-home-key" data-home-key="${esc(k)}" class="px-2.5 py-1.5 rounded-xl text-xs border transition ${active ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-semibold' : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'}">
 ${active ? '✓ ' : ''}${esc(prettyHomeLabel(k))}
 </button>
 `;
 }).join('')}
 </div>
 </div>
 `;
 }).join('');
 }

 function renderHomeView() {
 const homeDeptsHtml = buildHomeDeptsHtml(state.homeQuery);

 const staplesAllOn = HOME_STAPLES.every(k => state.home.has(k));
 const dayPlan = currentDayPlan();

 const scoredRecipes = RECIPES
 .filter(rec => !state.hidden.has(rec.id))
 .filter(rec => state.filter === 'all' || rec.taste === state.filter)
 .map(rec => {
 const rows = resolvedIngredients(rec);
 const total = rows.length;
 let haveCount = 0;
 const missingRows = [];
 const swapHints = [];

 rows.forEach(r => {
 if (state.home.has(r.homeKey)) {
 haveCount++;
 } else {
 missingRows.push(r);
 if (r.options && r.options.length) {
 const inHomeOpts = r.options.filter(o => state.home.has(normalizeHomeKey(o.name)));
 if (inHomeOpts.length) {
 swapHints.push({
 key: r.key,
 baseName: r.baseName,
 inHomeOpts
 });
 }
 }
 }
 });

 const pct = total > 0 ? Math.round((haveCount / total) * 100) : 0;
 const missingKeys = Array.from(new Set(missingRows.map(r => r.homeKey)));
 return { rec, rows, total, haveCount, pct, missingRows, missingKeys, swapHints };
 })
 .sort((a, b) => {
 if (b.pct !== a.pct) return b.pct - a.pct;
 if (a.missingRows.length !== b.missingRows.length) return a.missingRows.length - b.missingRows.length;
 return a.rec.id - b.rec.id;
 });

 const shownRecipes = scoredRecipes.slice(0, state.homeLimit);
 const hasMore = scoredRecipes.length > shownRecipes.length;

 const recipesHtml = shownRecipes.map(item => {
 const { rec, total, haveCount, pct, missingRows, swapHints } = item;
 const expanded = state.homeExpanded.has(rec.id);
 const isPicked = dayPlan[rec.meal] === rec.id;
 const m = recipeMacros(rec);
 const barColor = pct === 100 ? 'bg-emerald-400' : (pct >= 70 ? 'bg-amber-500' : 'bg-slate-500');

 const existingMissing = state.homeShop.get(rec.id) || [];
 const missingSummary = missingRows.length === 0
 ? '<span class="text-emerald-300 font-semibold">✓ Masz wszystkie składniki</span>'
 : `<div class="space-y-1">
 <span class="text-slate-400">Brakuje (${missingRows.length}):</span>
 <div class="flex flex-wrap items-center gap-1.5 pt-0.5">
 ${missingRows.map(r => {
 const alreadyOnList = existingMissing.includes(r.homeKey);
 return `
 <button type="button" data-action="add-single-missing-to-homeshop" data-id="${rec.id}" data-home-key="${esc(r.homeKey)}" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-medium border transition ${alreadyOnList ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-slate-900 text-slate-200 border-slate-700 hover:border-amber-500/50 hover:text-amber-300'}">
 <span>${esc(r.name)}</span>
 <span class="font-bold ${alreadyOnList ? 'text-emerald-300' : 'text-amber-300'}">${alreadyOnList ? '✓ Na liście' : '+ Dodaj do listy'}</span>
 </button>
 `;
 }).join('')}
 </div>
 </div>`;

 const swapHintsHtml = swapHints.length > 0 ? `
 <div class="pt-1 flex flex-wrap items-center gap-1.5">
 <span class="text-[11px] text-emerald-300 font-semibold">Zamiennik w domu:</span>
 ${swapHints.map(sh => sh.inHomeOpts.map(opt => `
 <button type="button" data-action="home-pick-swap" data-rec-id="${rec.id}" data-swap-key="${esc(sh.key)}" data-swap-name="${esc(opt.name)}" class="px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-emerald-950/80 text-emerald-300 border border-emerald-600/50 hover:bg-emerald-900/70">
 ${esc(sh.baseName)} → ${esc(opt.name)}
 </button>
 `).join('')).join('')}
 </div>
 ` : '';

 return `
 <div class="bg-slate-950/80 border ${pct === 100 ? 'border-emerald-700/50' : 'border-slate-800'} rounded-2xl p-3.5 space-y-2">
 <div class="flex items-start justify-between gap-2">
 <div class="min-w-0 space-y-1">
 <div class="flex flex-wrap items-center gap-1.5">
 <span class="px-2 py-0.5 rounded-lg text-[11px] font-semibold ${MEAL_BADGE_CLASS[rec.meal]}">${numOf(rec)}. ${MEAL_LABEL[rec.meal]}</span>
 <span class="text-xs font-bold ${pct === 100 ? 'text-emerald-300' : 'text-amber-300'}">${haveCount}/${total} (${pct}%)</span>
 <span class="text-[11px] text-slate-400">· ${Math.round(m.kcal)} kcal · ${rec.min} min</span>
 </div>
 <h3 class="text-sm font-bold text-white leading-snug">${esc(rec.name)}</h3>
 </div>
 <div class="flex items-center gap-1.5 shrink-0">
 ${missingRows.length > 0 ? `
 <button type="button" data-action="send-missing-to-homeshop" data-id="${rec.id}" class="px-2.5 py-1.5 rounded-xl text-[11px] font-semibold bg-slate-800 text-amber-300 border border-slate-700 hover:bg-slate-700">
 Dodaj braki (${missingRows.length})
 </button>
 ` : ''}
 <button type="button" data-action="toggle-pick" data-meal="${rec.meal}" data-id="${rec.id}" aria-label="Wybierz danie" class="w-9 h-9 rounded-xl border flex items-center justify-center text-sm font-bold transition ${isPicked ? 'bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'}">
 ${isPicked ? '✓' : '+'}
 </button>
 </div>
 </div>

 <div class="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
 <div class="h-1.5 ${barColor}" style="width: ${pct}%"></div>
 </div>

 <div class="text-xs leading-snug">${missingSummary}</div>
 ${swapHintsHtml}

 <div class="pt-1">
 <button type="button" data-action="toggle-home-recipe" data-id="${rec.id}" class="text-xs font-semibold text-slate-300 hover:text-white">
 ${expanded ? '▾ Ukryj składniki i kroki' : '▸ Pokaż składniki, zamienniki i kroki'}
 </button>
 </div>
 ${expanded ? `<div class="pt-1">${renderRecipeBreakdown(rec, { showPickBtn: false })}</div>` : ''}
 </div>
 `;
 }).join('');

 return `
 <div class="space-y-4">
 ${renderReceiptBusyPanel()}
 ${renderReceiptPastePanel()}
 ${renderReceiptPanel()}
 ${Object.keys(state.stock).filter(k => state.home.has(k)).length ? `
 <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
 <button type="button" data-action="toggle-stock-card" aria-expanded="${stockCardOpen()}" class="w-full flex items-center justify-between gap-2 text-left">
 <span>
 <span class="block text-base font-bold text-white">📦 Zapasy (${Object.keys(state.stock).filter(k => state.home.has(k)).length})</span>
 ${stockCardOpen() ? '<span class="block text-xs text-slate-400 font-normal">Po „Zjedzone” odejmuję ilość z przepisu. Możesz poprawić ilość ręcznie, 0 = brak.</span>' : ''}
 </span>
 <span class="text-slate-400 text-sm shrink-0">${stockCardOpen() ? '▲ Zwiń' : '▼ Rozwiń'}</span>
 </button>
 <div class="space-y-1.5 ${stockCardOpen() ? '' : 'hidden'}">
 ${Object.keys(state.stock).filter(k => state.home.has(k)).sort((a, b) => a.localeCompare(b, 'pl')).map(k => `
 <div class="flex items-center justify-between gap-2 text-xs">
 <span class="text-slate-200 min-w-0 truncate">${esc(prettyHomeLabel(k))}</span>
 <span class="flex items-center gap-1 shrink-0">
 <input type="number" inputmode="decimal" min="0" step="any" data-stock-input="${esc(k)}" value="${state.stock[k]}" class="w-20 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-100 text-right">
 <span class="text-slate-500">g</span>
 </span>
 </div>
 `).join('')}
 </div>
 </div>
 ` : ''}
 <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
 <div class="flex flex-wrap items-center justify-between gap-2">
 <div>
 <h2 class="text-base font-bold text-white">Co masz w domu? (${state.home.size})</h2>
 <p class="text-xs text-slate-400">Zaznacz produkty z lodówki i szafek — ułożymy przepisy od najlepiej dopasowanych.</p>
 </div>
 <div class="flex flex-wrap items-center gap-1.5">
 <label class="px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 cursor-pointer">
 🧾 Wczytaj paragon
 <input type="file" id="receipt-file-input" accept=".json,application/json,text/plain" multiple class="hidden">
 </label>
 <label class="px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 cursor-pointer">
 📷 Zdjęcie
 <input type="file" id="receipt-image-input" accept="image/*" class="hidden">
 </label>
 <button type="button" data-action="scan-open" class="px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20">🔎 Skanuj kod</button>
 <button type="button" data-action="receipt-paste-open" class="px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20">📋 Wklej tekst</button>
 ${state.home.size > 0 ? `
 <button type="button" data-action="smart-roll-from-home" class="px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 border border-emerald-400 transition">
 🎲 Ułóż dzień z zapasów
 </button>
 ` : ''}
 <button type="button" data-action="toggle-home-staples" class="px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition ${staplesAllOn ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-amber-500 text-slate-950 border-amber-400 hover:bg-amber-400'}">
 ${staplesAllOn ? 'Usuń podstawy' : `Podstawy w domu (${HOME_STAPLES.length})`}
 </button>
 ${state.home.size > 0 ? `
 <button type="button" data-action="clear-home" class="px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 text-rose-300 hover:bg-slate-700">Wyczyść</button>
 ` : ''}
 </div>
 </div>

 <div class="search-input-wrap">
 <span class="search-leading-icon" aria-hidden="true">🔍</span>
 <input type="search" id="home-search-input" value="${esc(state.homeQuery)}" placeholder="Szukaj składnika (np. ryz, twarog, kura)..." class="search-field search-field-emerald" autocomplete="off" enterkeyhint="search">
 <span id="home-clear-slot">${state.homeQuery ? `<button type="button" data-action="clear-home-query" class="search-clear-btn" aria-label="Wyczyść szukanie">✕</button>` : ''}</span>
 </div>

 <div id="home-depts-results" class="space-y-3">
 ${homeDeptsHtml}
 </div>
 </div>

 <div id="home-matched-card" class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
 ${(() => {
 const fullReady = scoredRecipes.filter(s => s.missingRows.length === 0);
 if (!fullReady.length) return '';
 const fastest = fullReady.slice().sort((a, b) => Number(a.rec.min || 99) - Number(b.rec.min || 99))[0];
 return `<div class="smart-home-banner">
 <p>Masz wszystko na <strong>${fullReady.length} ${plPlural(fullReady.length, 'danie', 'dania', 'dań')}</strong> — najszybsze zrobisz w <strong>${fastest.rec.min} min</strong>: ${esc(fastest.rec.name)}</p>
 <button type="button" data-action="smart-cook-now" data-id="${fastest.rec.id}" class="smart-home-go">🍳 Gotuj</button>
 </div>`;
 })()}
 <div class="flex flex-wrap items-center justify-between gap-2">
 <h2 class="text-base font-bold text-white">Dopasowane przepisy (${scoredRecipes.length})</h2>
 <span class="text-xs text-slate-400">Sortowane wg % składników w domu</span>
 </div>
 <div class="space-y-2.5">${recipesHtml}</div>
 ${hasMore ? `
 <div class="pt-1 text-center">
 <button type="button" data-action="load-more-home" class="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700">
 Pokaż więcej (${scoredRecipes.length - shownRecipes.length} pozostało)
 </button>
 </div>
 ` : ''}
 </div>
 </div>
 `;
 }

 function countHomeShoppingItems() {
 if (typeof _cachedHomeShopCount === 'number') return _cachedHomeShopCount;
 if (!state.homeShop || state.homeShop.size === 0) {
 _cachedHomeShopCount = 0;
 return 0;
 }
 const uniqueNames = new Set();
 state.homeShop.forEach((missingKeys, recId) => {
 const rec = BY_ID.get(recId);
 if (!rec || !Array.isArray(missingKeys) || !missingKeys.length) return;
 (rec.ing || []).forEach((item, idx) => {
 const key = `${rec.id}:${idx}`;
 const chosen = state.swaps.get(key);
 let activeName = item.name;
 if (chosen && chosen !== item.name) {
 const opts = swapOptionsFor(rec, idx);
 if (opts.some(o => o.name === chosen)) activeName = chosen;
 }
 const hk = normalizeHomeKey(activeName);
 if (state.home.has(hk)) return;
 uniqueNames.add(activeName.toLowerCase());
 });
 });
 _cachedHomeShopCount = uniqueNames.size;
 return _cachedHomeShopCount;
 }

 function buildHomeShoppingItems() {
 const map = new Map();
 const mode = portionMult();
 state.homeShop.forEach((missingKeys, recId) => {
 const rec = BY_ID.get(recId);
 if (!rec || !Array.isArray(missingKeys) || !missingKeys.length) return;
 if (mode === 'shared') {
 (rec.ing || []).forEach((item, idx) => {
 const sr = resolvedSharedRow(rec, item, idx);
 const hk = normalizeHomeKey(sr.name);
 if (state.home.has(hk)) return;
 const key = `hs:${sr.name.toLowerCase()}`;
 if (!map.has(key)) {
 map.set(key, {
 key,
 name: sr.name,
 homeKey: hk,
 totalG: 0,
 sources: []
 });
 }
 const entry = map.get(key);
 entry.totalG += sr.g1600 + sr.g2200;
 entry.sources.push(shortRef(rec));
 });
 } else {
 const rows = resolvedIngredients(rec);
 rows.forEach(r => {
 const hk = r.homeKey;
 if (state.home.has(hk)) return;
 const key = `hs:${r.name.toLowerCase()}`;
 if (!map.has(key)) {
 map.set(key, {
 key,
 name: r.name,
 homeKey: hk,
 totalG: 0,
 sources: []
 });
 }
 const entry = map.get(key);
 entry.totalG += r.g * mode;
 entry.sources.push(shortRef(rec));
 });
 }
 });
 const res = Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name, 'pl'));
 _cachedHomeShopCount = res.length;
 return res;
 }

 function renderHomeShopView() {
 const items = buildHomeShoppingItems();
 if (!items.length) {
 return `
 <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center space-y-3">
 <h2 class="text-base font-bold text-white">Lista zakupów (z „W domu”)</h2>
 <p class="text-xs text-slate-400">Wejdź w zakładkę „W domu” i kliknij „Braki do listy” przy wybranym daniu, aby przenieść brakujące składniki tutaj.</p>
 <button type="button" data-action="set-tab" data-tab="home" class="px-3.5 py-2 rounded-xl text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950">Przejdź do „W domu”</button>
 </div>
 `;
 }

 const unboughtHomeShop = items.filter(it => !state.homeShopBought.has(it.key));
 const boughtHomeShop = items.filter(it => state.homeShopBought.has(it.key));
 const grouped = DEPT_ORDER.map(dept => ({
 dept,
 rows: unboughtHomeShop.filter(it => homeDept(it.homeKey) === dept)
 })).filter(g => g.rows.length > 0);

 const renderHomeShopRow = (it) => {
 const checked = state.homeShopBought.has(it.key);
 return `
 <button type="button" data-action="toggle-homeshop-bought" data-shop-key="${esc(it.key)}" class="w-full text-left flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border transition ${checked ? 'bg-emerald-950/30 border-emerald-700/40 opacity-75' : 'bg-slate-950 border-slate-800 hover:border-slate-700'}">
 <div class="min-w-0">
 <p class="text-xs font-medium ${checked ? 'line-through text-emerald-300' : 'text-slate-200'}">
 <span class="mr-1.5">${checked ? '✅' : '☐'}</span>${esc(it.name)}
 </p>
 <p class="text-[11px] text-slate-400 pl-5">${it.sources.join(', ')}</p>
 </div>
 <span class="text-xs font-semibold ${checked ? 'text-emerald-300' : 'text-amber-300'} shrink-0 text-right">${esc(formatShoppingAmount(it.name, it.totalG))}</span>
 </button>
 `;
 };

 const textToCopy = items.map(it => {
 const mark = state.homeShopBought.has(it.key) ? '[x]' : '[ ]';
 return `${mark} ${it.name} — ${formatShoppingAmount(it.name, it.totalG)} (${it.sources.join(', ')})`;
 }).join('\n');

 return `
 <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
 <div class="flex flex-wrap items-center justify-between gap-2">
 <div>
 <h2 class="text-base font-bold text-white">Lista zakupów z „W domu” (${items.length})</h2>
 <p class="text-xs text-slate-400">Brakujące składniki z wybranych przepisów · porcje: <span class="${portionMult() === 'shared' ? 'text-emerald-300' : 'text-amber-300'} font-semibold">${portionLabel()}</span></p>
 </div>
 <div class="flex flex-wrap items-center gap-1.5">
 <div class="inline-flex items-center gap-1 bg-slate-950 border border-slate-800 rounded-lg p-0.5">
 ${[
 [1, '×1'],
 [2, '×2'],
 ['shared', '1600 + 2200']
 ].map(([p, lbl]) => `
 <button type="button" data-action="set-portions" data-portions="${p}" class="px-2 py-0.5 rounded-md text-xs font-semibold transition ${portionMult() === p ? (p === 'shared' ? 'bg-emerald-500 text-slate-950' : 'bg-amber-500 text-slate-950') : 'text-slate-300 hover:text-white'}">
 ${lbl}
 </button>
 `).join('')}
 </div>
 <button type="button" data-action="copy-text" data-copy="${esc(textToCopy)}" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700">Kopiuj</button>
 <button type="button" data-action="clear-homeshop" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-800 text-rose-300 hover:bg-slate-700">Wyczyść</button>
 </div>
 </div>

 <div class="space-y-3">
 ${unboughtHomeShop.length === 0 && boughtHomeShop.length > 0 ? `
 <p class="text-xs font-semibold text-emerald-300">🎉 Wszystko z listy kupione (${boughtHomeShop.length}/${items.length})!</p>
 ` : ''}
 ${grouped.map(g => `
 <div class="space-y-1.5">
 <p class="text-xs font-semibold text-slate-300">${esc(g.dept)}</p>
 ${g.rows.map(renderHomeShopRow).join('')}
 </div>
 `).join('')}
 </div>

 ${boughtHomeShop.length > 0 ? `
 <div class="pt-3 space-y-2 border-t border-slate-800">
 <div class="flex flex-wrap items-center justify-between gap-2">
 <p class="text-xs font-semibold text-emerald-300">Kupione (${boughtHomeShop.length}/${items.length})</p>
 <button type="button" data-action="move-homeshop-bought-to-home" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30">
 🏠 Dodaj kupione do „W domu”
 </button>
 </div>
 <div class="space-y-1.5">
 ${boughtHomeShop.map(renderHomeShopRow).join('')}
 </div>
 </div>
 ` : ''}
 </div>
 `;
 }

 function renderRecipeBreakdown(rec, { showPickBtn = true, precomputedRows = null, precomputedMacros = null, collapsible = false } = {}) {
 const dayPlan = currentDayPlan();
 const rows = precomputedRows || resolvedIngredients(rec);
 const m = precomputedMacros || recipeMacros(rec, rows);
 const isPicked = dayPlan[rec.meal] === rec.id;
 const isFav = state.favs.has(rec.id);
 const isHidden = state.hidden.has(rec.id);
 const isCooking = state.cookingId === rec.id;
 const isExpanded = Boolean(state.expandedCards && state.expandedCards.has(rec.id));
 const isCollapsed = Boolean(collapsible && !isExpanded);
 const isLight = Boolean(state.lightRecipes && state.lightRecipes.has(rec.id));
 const lightSavings = recipeLightSavings(rec);
 const canLight = lightSavings > 0 || isLight;
 const lightBtnHtml = canLight
 ? `<button type="button" data-action="toggle-light-recipe" data-id="${rec.id}" class="rec-light-btn ${isLight ? 'active' : ''}" title="${isLight ? 'Przywróć oryginalną kaloryczność' : 'Obniż kaloryczność jednym kliknięciem'}">${isLight ? `✓ Light (−${lightSavings} kcal)` : `🪶 Light (−${lightSavings} kcal)`}</button>`
 : '';
 const origKcalHtml = (isLight && lightSavings > 0) ? ` <span class="rec-kcal-orig">${Math.round(m.kcal + lightSavings)}</span>` : '';
 const tasteBadge = rec.taste === 'sweet'
 ? '<span class="px-2 py-0.5 rounded-full text-[11px] font-medium bg-pink-500/15 text-pink-300 border border-pink-500/30">Na słodko</span>'
 : '<span class="px-2 py-0.5 rounded-full text-[11px] font-medium bg-sky-500/15 text-sky-300 border border-sky-500/30">Wytrawne</span>';
 const customBadgeHtml = rec.isCustom ? '<span class="custom-badge">Własny</span>' : '';

 if (isCollapsed) {
 const umeta = getRecipeMeta(rec.id);
 const metaPreview = [];
 const satHtml = satietyBadgeHtml(m, { compact: true });
 if (satHtml) metaPreview.push(satHtml);
 if (umeta.rating > 0) metaPreview.push(`<span class="rec-compact-rating">★ ${umeta.rating}</span>`);
 umeta.tags.forEach(tg => metaPreview.push(`<span class="rec-compact-tag">${esc(tg)}</span>`));
 return `
 <article data-recipe-card="${rec.id}" class="cv-card recipe-card-compact bg-slate-900 border ${isCooking ? 'border-emerald-500/60' : isLight ? 'border-emerald-500/40' : 'border-slate-800'} rounded-2xl p-3.5 space-y-2.5">
 <div class="flex items-start justify-between gap-2">
 <div class="rec-compact-head min-w-0 flex-1 space-y-1" data-action="toggle-card-expand" data-id="${rec.id}" role="button" tabindex="0" aria-expanded="false">
 <div class="flex flex-wrap items-center gap-1.5">
 <span class="px-2 py-0.5 rounded-lg text-[11px] font-semibold ${MEAL_BADGE_CLASS[rec.meal]}">${numOf(rec)}. ${MEAL_LABEL[rec.meal]}</span>
 ${tasteBadge}
 <span class="text-[11px] text-slate-400">⏱ ${rec.min} min</span>
 ${isLight ? '<span class="rec-light-pill">Light</span>' : ''}
 ${customBadgeHtml}
 </div>
 <h3 class="text-sm sm:text-base font-bold text-white leading-snug">${esc(rec.name)}</h3>
 <p class="text-xs text-amber-300 font-semibold">${Math.round(m.kcal)} kcal${origKcalHtml} · B ${fmtNum(m.b)} g · T ${fmtNum(m.t)} g · W ${fmtNum(m.w)} g</p>
 ${metaPreview.length ? `<div class="rec-compact-meta">${metaPreview.join('')}</div>` : ''}
 </div>

 <div class="flex items-center gap-1 shrink-0">
 <button type="button" data-action="toggle-fav" data-id="${rec.id}" title="Ulubione" aria-label="Ulubione" class="w-8 h-8 rounded-xl border flex items-center justify-center text-xs transition ${isFav ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'}">
 ${isFav ? '♥' : '♡'}
 </button>
 <button type="button" data-action="toggle-cooking" data-id="${rec.id}" title="Tryb gotowania" aria-label="Tryb gotowania" class="px-2.5 h-8 rounded-xl border text-[11px] font-semibold transition ${isCooking ? 'bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'}">
 ${isCooking ? '🍳 Gotuję' : '🍳'}
 </button>
 <button type="button" data-action="toggle-card-expand" data-id="${rec.id}" title="Rozwiń przepis" aria-label="Rozwiń przepis" aria-expanded="false" class="rec-expand-icon-btn">▾</button>
 </div>
 </div>

 <div class="rec-compact-foot">
 <div class="flex flex-wrap items-center gap-1.5">
 ${showPickBtn ? `
 <button type="button" data-action="toggle-pick" data-meal="${rec.meal}" data-id="${rec.id}" aria-label="Wybierz do dnia" class="px-3 h-8 rounded-xl border text-xs font-bold transition ${isPicked ? 'bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-400'}">
 ${isPicked ? `✓ W planie (${relativeDayLabel(state.activeDay)})` : `+ Dodaj do planu`}
 </button>
 ` : ''}
 ${lightBtnHtml}
 </div>
 <button type="button" data-action="toggle-card-expand" data-id="${rec.id}" aria-expanded="false" class="rec-expand-btn">
 ▾ Składniki
 </button>
 </div>
 </article>
 `;
 }

 const ingTableHtml = rows.map(r => {
 const isSwapOpen = state.openSwap === r.key;
 const hasOpts = Array.isArray(r.options) && r.options.length > 0;
 const swapBtnHtml = hasOpts
 ? `<button type="button" data-action="toggle-swap" data-swap-key="${esc(r.key)}" class="ml-1.5 px-1.5 py-0.5 rounded-md text-[10px] font-semibold border transition ${r.isSwapped ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-slate-800/80 text-amber-300 border-slate-700 hover:border-amber-500/50'}">${r.isSwapped ? '🔁 Zmieniono' : '🔁 Zamień'}</button>`
 : '';

 const stockG = r.hasBaseInHome ? stockOf(r.homeKey) : 0;
 const needG = r.g * (state.portions === 2 ? 2 : 1);
 const homeTag = r.hasBaseInHome
 ? (stockG > 0
 ? `<span class="ml-1 text-[10px] ${stockG >= needG ? 'text-emerald-400' : 'text-amber-300'} font-medium">· masz ${fmtStock(stockG)}${stockG < needG ? ' (za mało)' : ''}</span>`
 : '<span class="ml-1 text-[10px] text-emerald-400 font-medium">· w domu</span>')
 : (r.availableSwapInHome ? '<span class="ml-1 text-[10px] text-emerald-300 font-medium">· zamiennik w domu</span>' : '');

 const swapPickerHtml = isSwapOpen && hasOpts ? `
 <div class="mt-1.5 p-2 rounded-xl bg-slate-900 border border-slate-700 space-y-1">
 <p class="text-[10px] text-slate-400">Zamienniki o zbliżonej kaloryczności:</p>
 <div class="flex flex-wrap gap-1">
 <button type="button" data-action="pick-swap" data-swap-key="${esc(r.key)}" data-swap-name="" class="px-2 py-0.5 rounded-lg text-[11px] font-medium border ${!r.isSwapped ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'}">
 Oryginał: ${esc(r.baseName)}
 </button>
 ${r.options.map(opt => {
 const active = r.name === opt.name;
 return `
 <button type="button" data-action="pick-swap" data-swap-key="${esc(r.key)}" data-swap-name="${esc(opt.name)}" class="px-2 py-0.5 rounded-lg text-[11px] font-medium border ${active ? 'bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-slate-950 text-slate-200 border-slate-800 hover:border-slate-700'}">
 ${esc(opt.name)} (${Math.max(1, Math.round(opt.g * mealScale(rec)))} g)
 </button>
 `;
 }).join('')}
 </div>
 </div>
 ` : '';

 return `
 <tr class="border-t border-slate-800/80">
 <td class="py-1.5 pr-2 text-xs text-slate-200 align-top">
 <div class="flex flex-wrap items-center">
 <span class="${(r.isSwapped || r.lightApplied) ? 'font-semibold text-emerald-300' : ''}">${esc(r.name)}</span>
 ${swapBtnHtml}
 ${homeTag}
 </div>
 ${r.isSwapped ? `<p class="text-[10px] text-slate-400">zamiast: ${esc(r.baseName)}</p>` : ''}
 ${r.lightApplied ? `<p class="text-[10px] text-emerald-400">🪶 ${esc(r.lightNote)}</p>` : ''}
 ${r.label ? `<p class="text-[10px] text-sky-300">${esc(r.label)}</p>` : ''}
 ${swapPickerHtml}
 </td>
 <td class="py-1.5 px-1.5 text-xs text-slate-300 text-right whitespace-nowrap align-top">${esc(r.unitLabel)}</td>
 <td class="py-1.5 pl-2 text-xs text-amber-300 font-medium text-right whitespace-nowrap align-top">${r.kcal} kcal</td>
 </tr>
 `;
 }).join('');

 const stepsHtml = (rec.steps || []).map((st, sIdx) => {
 const stepKey = `${rec.id}:${sIdx}`;
 const done = state.doneSteps.has(stepKey);
 const timers = extractStepTimers(st);
 const timerBtns = timers.map(sec => `
 <button type="button" data-action="start-timer" data-sec="${sec}" data-label="${esc(rec.name)} — krok ${sIdx + 1}" class="ml-1.5 px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30">
 ⏱ ${sec >= 60 && sec % 60 === 0 ? `${sec / 60} min` : `${sec} s`}
 </button>
 `).join('');

 return `
 <li class="flex items-start gap-2 text-xs leading-relaxed">
 <button type="button" data-action="toggle-step" data-step-key="${esc(stepKey)}" class="mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 text-[11px] font-bold transition ${done ? 'bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-slate-950 text-slate-400 border-slate-700 hover:border-slate-500'}">
 ${done ? '✓' : (sIdx + 1)}
 </button>
 <div class="flex-1 ${done ? 'line-through text-slate-500' : 'text-slate-200'}">
 <span>${esc(st)}</span>
 ${timerBtns}
 </div>
 </li>
 `;
 }).join('');

 return `
 <article data-recipe-card="${rec.id}" class="cv-card bg-slate-900 border ${isCooking ? 'border-emerald-500/60' : isLight ? 'border-emerald-500/40' : 'border-slate-800'} rounded-2xl p-4 space-y-3">
 <div class="flex items-start justify-between gap-2">
 <div class="min-w-0 space-y-1">
 <div class="flex flex-wrap items-center gap-1.5">
 <span class="px-2 py-0.5 rounded-lg text-[11px] font-semibold ${MEAL_BADGE_CLASS[rec.meal]}">${numOf(rec)}. ${MEAL_LABEL[rec.meal]}</span>
 ${tasteBadge}
 <span class="text-[11px] text-slate-400">⏱ ${rec.min} min</span>
 ${satietyBadgeHtml(m, { compact: false })}
 ${isLight ? '<span class="rec-light-pill">Light</span>' : ''}
 ${customBadgeHtml}
 </div>
 <h3 class="text-sm sm:text-base font-bold text-white leading-snug">${esc(rec.name)}</h3>
 <p class="text-xs text-amber-300 font-semibold">${Math.round(m.kcal)} kcal${origKcalHtml} · B ${fmtNum(m.b)} g · T ${fmtNum(m.t)} g · W ${fmtNum(m.w)} g</p>
 ${lightBtnHtml ? `<div class="pt-0.5">${lightBtnHtml}</div>` : ''}
 </div>

 <div class="flex flex-wrap items-center justify-end gap-1 shrink-0">
 <button type="button" data-action="toggle-fav" data-id="${rec.id}" title="Ulubione" aria-label="Ulubione" class="w-8 h-8 rounded-xl border flex items-center justify-center text-xs transition ${isFav ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'}">
 ${isFav ? '♥' : '♡'}
 </button>
 <button type="button" data-action="toggle-cooking" data-id="${rec.id}" title="Tryb gotowania" aria-label="Tryb gotowania" class="px-2.5 h-8 rounded-xl border text-[11px] font-semibold transition ${isCooking ? 'bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'}">
 ${isCooking ? '🍳 Gotuję' : '🍳'}
 </button>
 ${showPickBtn ? `
 <button type="button" data-action="toggle-pick" data-meal="${rec.meal}" data-id="${rec.id}" aria-label="Wybierz do dnia" class="px-3 h-8 rounded-xl border text-xs font-bold transition ${isPicked ? 'bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-400'}">
 ${isPicked ? `✓ ${relativeDayLabel(state.activeDay)}` : `+ ${relativeDayLabel(state.activeDay)}`}
 </button>
 ` : ''}
 ${collapsible ? `
 <button type="button" data-action="toggle-card-expand" data-id="${rec.id}" title="Zwiń przepis" aria-label="Zwiń przepis" aria-expanded="true" class="rec-expand-btn rec-expand-btn-top">▴ Zwiń</button>
 ` : ''}
 </div>
 </div>

 ${rec.note ? `<p class="text-xs text-slate-300 bg-slate-950/70 border border-slate-800/80 rounded-xl px-3 py-2">💡 ${esc(rec.note)}</p>` : ''}

 <div class="overflow-x-auto">
 <table class="w-full text-left border-collapse">
 <thead>
 <tr class="text-[11px] text-slate-400 border-b border-slate-800">
 <th class="pb-1.5 font-medium">Składnik</th>
 <th class="pb-1.5 px-1.5 font-medium text-right">Ilość</th>
 <th class="pb-1.5 pl-2 font-medium text-right">Energia</th>
 </tr>
 </thead>
 <tbody>${ingTableHtml}</tbody>
 </table>
 </div>

 <div class="space-y-1.5 pt-1 border-t border-slate-800/80">
 <p class="text-xs font-semibold text-slate-200">Przygotowanie:</p>
 <ol class="space-y-1.5">${stepsHtml}</ol>
 </div>

 <div class="pt-1">
 <button type="button" data-action="consume-cooked-recipe" data-id="${rec.id}" class="w-full py-2 px-3 rounded-xl text-xs font-semibold bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/40 transition">
 ${rows.some(r => state.home.has(r.homeKey) && (!HOME_STAPLES.includes(r.homeKey) || stockOf(r.homeKey) > 0))
   ? '✅ Zjedzone / Ugotowane — zapisz i odejmij z „W domu”'
   : '✅ Zjedzone — zapisz w Postępach'}
 </button>
 </div>

 ${(() => {
 const umeta = getRecipeMeta(rec.id);
 const noteOpen = state.openNoteId === rec.id;
 return `
 <div class="rec-meta-bar">
 <div class="rec-stars" aria-label="Ocena przepisu">
 ${[1, 2, 3, 4, 5].map(st => `<button type="button" data-action="rate-recipe" data-id="${rec.id}" data-rating="${st}" class="rec-star-btn ${umeta.rating >= st ? 'on' : ''}" title="Oceń na ${st}/5">${umeta.rating >= st ? '★' : '☆'}</button>`).join('')}
 </div>
 <div class="rec-tags">
 ${QUICK_TAGS.map(tg => `<button type="button" data-action="toggle-recipe-tag" data-id="${rec.id}" data-tag="${esc(tg)}" class="rec-tag-btn ${umeta.tags.includes(tg) ? 'active' : ''}">${esc(tg)}</button>`).join('')}
 <button type="button" data-action="toggle-recipe-note" data-id="${rec.id}" class="rec-action-mini" title="Prywatna notatka">${umeta.note.trim() ? '📝 Notatka' : '📝 +'}</button>
 <button type="button" data-action="share-recipe" data-id="${rec.id}" class="rec-action-mini" title="Udostępnij lub skopiuj przepis">📤 Udostępnij</button>
 </div>
 </div>
 ${!noteOpen && umeta.note.trim() ? `<div class="rec-note-preview">📝 ${esc(umeta.note)}</div>` : ''}
 ${noteOpen ? `<textarea class="rec-note-input" data-recipe-note="${rec.id}" maxlength="400" placeholder="Twoja prywatna notatka (np. dodać więcej czosnku, piec 2 min krócej)...">${esc(umeta.note)}</textarea>` : ''}
 `;
 })()}

 <div class="pt-1 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
 <span class="inline-flex items-center gap-1.5">Przepis: ${MEAL_LABEL[rec.meal].toLowerCase()} ${numOf(rec)} · tryb ~${state.kcal} kcal ${customBadgeHtml}</span>
 <div class="flex items-center gap-3">
 ${rec.isCustom ? `<button type="button" data-action="delete-custom-recipe" data-id="${rec.id}" class="text-rose-400 hover:text-rose-300 font-semibold">Usuń własny</button>` : ''}
 <button type="button" data-action="toggle-hidden" data-id="${rec.id}" class="hover:text-slate-300">
 ${isHidden ? 'Przywróć przepis' : 'Ukryj przepis'}
 </button>
 </div>
 </div>
 </article>
 `;
 }

 function renderRollView() {
 ensureRollPreview();
 const dayPlan = currentDayPlan();

 const slotRowsHtml = ROLL_SLOTS.map(slot => {
 const meal = slot.meal;
 const locked = Boolean(state.roll[slot.lockKey]);
 const spinning = Boolean(state.roll.spinning && state.roll.spinning[meal]);
 const landed = Boolean(state.roll.landed && state.roll.landed[meal]);
 const recId = state.roll.preview[meal];
 const rec = recId ? BY_ID.get(recId) : null;
 const homeSwaps = rec ? activeHomeSwapsForRecipe(rec) : [];

 return `
 <div data-roll-card="${meal}" class="roll-slot-card bg-slate-950/80 border ${locked ? 'border-amber-500/60' : 'border-slate-800/90'} ${spinning ? 'reel-active' : ''} ${landed ? 'reel-landed' : ''} rounded-2xl px-4 py-3 flex items-center justify-between gap-3">
 <div class="min-w-0 flex-1 space-y-1">
 <div data-roll-top="${meal}" class="roll-top-line">
 ${rollSlotTopInnerHtml(meal, rec, spinning)}
 </div>
 <div data-roll-viewport="${meal}" class="reel-viewport ${spinning ? 'reel-spinning' : ''}">
 ${rec
 ? `<div class="reel-item"><p class="reel-item-text text-sm sm:text-base font-bold text-white">${numOf(rec)}. ${esc(rec.name)}</p></div>`
 : `<div class="reel-item"><p class="reel-item-text text-xs text-slate-400">Brak pasującego przepisu dla bieżących filtrów.</p></div>`}
 </div>
 <p data-roll-macros="${meal}" class="roll-meta-line text-xs text-slate-400 font-medium">${esc(rollSlotMacroText(rec, spinning))}</p>
 <p data-roll-swap="${meal}" class="roll-swap-line text-[11px] text-emerald-300">${esc(rollSlotSwapText(homeSwaps, spinning))}</p>
 </div>

 <div class="flex items-center gap-1.5 shrink-0">
 <button type="button" data-action="reroll-slot" data-meal="${meal}" title="Wylosuj tylko ten posiłek" aria-label="Wylosuj tylko ${MEAL_LABEL[meal]}" class="px-2.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-slate-300 border border-slate-700/80 hover:border-slate-500 hover:text-white transition">🎲</button>
 <button type="button" data-action="toggle-lock" data-lock-key="${slot.lockKey}" class="px-3 py-2 rounded-xl text-xs font-semibold border transition ${locked ? 'bg-amber-500/20 text-amber-300 border-amber-500/50' : 'bg-slate-900 text-slate-200 border-slate-700/80 hover:border-slate-500'}">
 ${locked ? '🔒 Zablokuj' : '🔓 Zablokuj'}
 </button>
 </div>
 </div>
 `;
 }).join('');

 const activeIds = ['s', 'o', 'k'].map(m => state.roll.preview[m]).filter(Boolean);
 const totals = activeIds.reduce((acc, id) => {
 const r = BY_ID.get(id);
 if (!r) return acc;
 const m = recipeMacros(r);
 acc.kcal += m.kcal;
 acc.b += m.b;
 acc.t += m.t;
 acc.w += m.w;
 return acc;
 }, { kcal: 0, b: 0, t: 0, w: 0 });

 const hasHomeItems = state.home.size > 0;
 const homeFilterActive = state.roll.useHome && hasHomeItems;
 const lockedCount = ['lockS', 'lockO', 'lockK'].filter(k => Boolean(state.roll[k])).length;
 const activeDayObj = dayPlan || {};
 const allPreviewInDay = ['s', 'o', 'k'].every(m => state.roll.preview[m] && activeDayObj[m] === state.roll.preview[m]);
 const hitCount = countRecipesWithTag('Hit');
 const fastTagCount = countRecipesWithTag('Na szybko');
 const needsWorkCount = countRecipesWithTag('Do poprawy');

 return `
 <div class="space-y-4">
 <div class="bg-slate-900/95 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
 <div class="flex items-start justify-between gap-3">
 <div class="space-y-0.5">
 <h2 class="text-base sm:text-lg font-bold text-white tracking-tight">Losuj zestaw dnia</h2>
 <p class="text-xs text-slate-400">3 bębny · kaskadowe zatrzymanie · tryb ~${state.kcal} kcal · ${esc(relativeDayLabel(state.activeDay))}</p>
 </div>
 <div class="flex items-center gap-1.5 shrink-0">
 <button type="button" data-action="test-sound" title="Sprawdź dźwięk i odblokuj audio na iPhone" class="px-2.5 py-2 rounded-xl text-xs font-bold bg-slate-800 text-amber-300 border border-slate-700 hover:bg-slate-700 transition shrink-0">
 🔊 Test
 </button>
 <button type="button" data-action="toggle-roll-sound" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-white text-slate-950 hover:bg-slate-200 transition shrink-0">
 ${state.roll.sound ? 'Dźwięk: wł.' : 'Dźwięk: wył.'}
 </button>
 </div>
 </div>

 <div class="flex flex-wrap items-center gap-2 text-xs">
 <span class="text-slate-400 mr-0.5">Śniadanie:</span>
 ${[
 ['any', 'Dowolne'],
 ['sweet', 'Na słodko'],
 ['savory', 'Na słono']
 ].map(([val, lbl]) => {
 const active = state.roll.tasteS === val;
 return `<button type="button" data-action="set-roll-taste-s" data-taste="${val}" class="px-3.5 py-1.5 rounded-full font-semibold border transition ${active ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'}">${lbl}</button>`;
 }).join('')}
 </div>

 <div class="flex flex-wrap items-center justify-between gap-2 text-xs pt-0.5">
 <div class="flex flex-wrap items-center gap-1.5">
 <span class="text-slate-400 mr-0.5">Czas:</span>
 ${[
 [0, 'Każdy'],
 [10, '≤ 10 min'],
 [15, '≤ 15 min']
 ].map(([mins, lbl]) => `
 <button type="button" data-action="set-roll-max-min" data-mins="${mins}" class="px-2.5 py-1 rounded-lg font-medium border transition ${state.roll.maxMin === mins ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'}">${lbl}</button>
 `).join('')}

 <button type="button" data-action="toggle-roll-no-meat" class="px-2.5 py-1 rounded-lg font-medium border transition ${state.roll.noRawMeat ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'}">Bez surowego mięsa</button>
 <button type="button" data-action="toggle-roll-only-fav" class="px-2.5 py-1 rounded-lg font-medium border transition ${state.roll.onlyFav ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'}">Ulubione (${state.favs.size})</button>
 </div>

 <div class="flex flex-wrap items-center gap-1.5">
 <button type="button" data-action="toggle-roll-use-home" class="px-2.5 py-1 rounded-lg font-semibold border transition ${homeFilterActive ? 'bg-emerald-500 text-slate-950 border-emerald-400' : (hasHomeItems ? 'bg-slate-950 text-emerald-300 border-emerald-700/50 hover:border-emerald-500' : 'bg-slate-950 text-slate-500 border-slate-800')}">
 🏠 W domu (${state.home.size})
 </button>
 ${homeFilterActive ? `
 <button type="button" data-action="toggle-roll-home-missing" class="px-2 py-1 rounded-lg font-semibold border transition ${state.roll.homeMaxMissing === 1 ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-slate-950 text-slate-300 border-slate-800'}">
 ${state.roll.homeMaxMissing === 1 ? '+1 brak' : '100%'}
 </button>
 <button type="button" data-action="smart-roll-from-home" class="px-2 py-1 rounded-lg font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30">
 ✨ Dopasuj
 </button>
 ` : ''}
 </div>
 </div>

 <div class="flex flex-wrap items-center gap-1.5 text-xs pt-0.5">
 <span class="text-slate-400 mr-0.5">Tagi:</span>
 ${[
 ['', 'Wszystkie'],
 ['Hit', `⭐ Hit${hitCount > 0 ? ` (${hitCount})` : ''}`],
 ['Na szybko', `⚡ Na szybko${fastTagCount > 0 ? ` (${fastTagCount})` : ''}`]
 ].map(([val, lbl]) => {
 const active = state.roll.tagFilter === val;
 const activeCls = val === 'Na szybko'
 ? 'bg-sky-500/20 text-sky-300 border-sky-500/40'
 : 'bg-amber-500/20 text-amber-300 border-amber-500/40';
 return `<button type="button" data-action="set-roll-tag-filter" data-tag="${val}" class="px-2.5 py-1 rounded-lg font-medium border transition ${active ? activeCls : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'}">${lbl}</button>`;
 }).join('')}
 <button type="button" data-action="toggle-roll-exclude-needs-work" class="px-2.5 py-1 rounded-lg font-medium border transition ${state.roll.excludeNeedsWork ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'}">Bez „Do poprawy”${needsWorkCount > 0 ? ` (${needsWorkCount})` : ''}</button>
 </div>

 <div class="space-y-2.5">${slotRowsHtml}</div>

 <div class="bg-slate-950/90 border border-slate-800 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
 <span class="font-semibold text-slate-200">Razem (~${state.kcal} kcal)${lockedCount > 0 ? ` · <span class="text-amber-300">zablokowane: ${lockedCount}/3</span>` : ''}</span>
 <span data-roll-totals class="font-bold text-white">${Math.round(totals.kcal)} kcal · B ${fmtNum(totals.b)} g · T ${fmtNum(totals.t)} g · W ${fmtNum(totals.w)} g</span>
 </div>

 <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-0.5">
 <button type="button" data-action="roll-all" ${state.roll.running ? 'disabled' : ''} class="flex-1 py-3 px-5 rounded-2xl text-sm font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition shadow">
 ${state.roll.running ? '🎲 Losuję dzień...' : '🎲 Losuj dzień'}
 </button>
 <button type="button" data-action="accept-roll-all" class="py-3 px-5 rounded-2xl text-sm font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition shadow shrink-0">
 ${allPreviewInDay ? `✓ Zapisano: ${relativeDayLabel(state.activeDay)}` : 'Wrzuć do Wybrane'}
 </button>
 </div>
 </div>

 <div class="space-y-3">
 ${['s', 'o', 'k'].map(meal => {
 const id = state.roll.preview[meal];
 const rec = id ? BY_ID.get(id) : null;
 return rec ? renderRecipeBreakdown(rec) : '';
 }).join('')}
 </div>
 </div>
 `;
 }

 function scaleForTargetKcal(rec, targetKcal) {
 const kcal = Number(targetKcal) === 2200 ? 2200 : 1600;
 if (kcal === 1600) return 1;
 return KCAL_MULT[rec.meal] || 1;
 }

 function resolvedSharedRow(rec, item, idx) {
 const key = `${rec.id}:${idx}`;
 const chosen = state.swaps.get(key);
 const options = swapOptionsFor(rec, idx);
 const matchedOpt = chosen ? options.find(o => o.name === chosen) : null;
 const activeName = matchedOpt ? matchedOpt.name : item.name;
 const scale2200 = KCAL_MULT[rec.meal] || 1;
 const g1600 = matchedOpt ? matchedOpt.g : ingredientGramsForKcal(rec, idx, 1600);
 const g2200 = matchedOpt
 ? Math.max(1, Math.round(matchedOpt.g * scale2200))
 : ingredientGramsForKcal(rec, idx, 2200);
 const nutr = SWAP_NUTR_PER_G[activeName] || [0, 0, 0, 0];
 const kcal1600 = Math.round(g1600 * nutr[0]);
 const kcal2200 = Math.round(g2200 * nutr[0]);
 return {
 key,
 baseName: item.name,
 name: activeName,
 isSwapped: Boolean(matchedOpt),
 options,
 g1600,
 g2200,
 kcal1600,
 kcal2200,
 nutr
 };
 }

 function recipeMacrosForTarget(rec, targetKcal) {
 const is2200 = Number(targetKcal) === 2200;
 if (rec && rec.manualMacros && Number(rec.manualMacros.kcal) > 0) {
 const s = is2200 ? (KCAL_MULT[rec.meal] || 1) : 1;
 return {
 kcal: Number(rec.manualMacros.kcal) * s,
 b: Number(rec.manualMacros.b || 0) * s,
 t: Number(rec.manualMacros.t || 0) * s,
 w: Number(rec.manualMacros.w || 0) * s
 };
 }
 return (rec.ing || []).reduce((acc, item, idx) => {
 const sr = resolvedSharedRow(rec, item, idx);
 const g = is2200 ? sr.g2200 : sr.g1600;
 acc.kcal += is2200 ? sr.kcal2200 : sr.kcal1600;
 acc.b += g * sr.nutr[1];
 acc.t += g * sr.nutr[2];
 acc.w += g * sr.nutr[3];
 return acc;
 }, { kcal: 0, b: 0, t: 0, w: 0 });
 }

 function buildSharedResultsHtml() {
 const dayPlan = currentDayPlan();
 const pickedIds = new Set(['s', 'o', 'k'].map(m => dayPlan[m]).filter(Boolean));
 const qFolded = foldPolishText(state.sharedSearch.trim());
 const qTokens = tokenizeSearchText(qFolded);

 const scoredShared = [];
 for (let i = 0; i < RECIPES.length; i++) {
 const r = RECIPES[i];
 if (state.hidden.has(r.id)) continue;
 if (state.sharedMealFilter === 'picked' && !pickedIds.has(r.id)) continue;
 if ((state.sharedMealFilter === 's' || state.sharedMealFilter === 'o' || state.sharedMealFilter === 'k') && r.meal !== state.sharedMealFilter) continue;
 let searchScore = 1;
 if (qTokens.length) {
 searchScore = scoreRecipeSearch(r, qTokens, qFolded);
 if (searchScore <= 0) {
 const m1600b = recipeMacrosForTarget(r, 1600).b;
 searchScore = scoreRecipeSearch(r, qTokens, qFolded, m1600b);
 if (searchScore <= 0) continue;
 }
 }
 scoredShared.push({ rec: r, searchScore });
 }
 if (qTokens.length) {
 scoredShared.sort((a, b) => (b.searchScore - a.searchScore) || (Number(a.rec.id) - Number(b.rec.id)));
 }
 const filtered = scoredShared.map(x => x.rec);

 return filtered.length ? filtered.map(rec => {
 const sharedRows = (rec.ing || []).map((item, idx) => resolvedSharedRow(rec, item, idx));
 let m1600;
 let m2200;
 if (rec && rec.manualMacros && Number(rec.manualMacros.kcal) > 0) {
 const s2200 = KCAL_MULT[rec.meal] || 1;
 m1600 = {
 kcal: Number(rec.manualMacros.kcal),
 b: Number(rec.manualMacros.b || 0),
 t: Number(rec.manualMacros.t || 0),
 w: Number(rec.manualMacros.w || 0)
 };
 m2200 = {
 kcal: m1600.kcal * s2200,
 b: m1600.b * s2200,
 t: m1600.t * s2200,
 w: m1600.w * s2200
 };
 } else {
 m1600 = { kcal: 0, b: 0, t: 0, w: 0 };
 m2200 = { kcal: 0, b: 0, t: 0, w: 0 };
 for (let i = 0; i < sharedRows.length; i++) {
 const sr = sharedRows[i];
 m1600.kcal += sr.kcal1600;
 m1600.b += sr.g1600 * sr.nutr[1];
 m1600.t += sr.g1600 * sr.nutr[2];
 m1600.w += sr.g1600 * sr.nutr[3];
 m2200.kcal += sr.kcal2200;
 m2200.b += sr.g2200 * sr.nutr[1];
 m2200.t += sr.g2200 * sr.nutr[2];
 m2200.w += sr.g2200 * sr.nutr[3];
 }
 }
 const isPicked = pickedIds.has(rec.id);
 const tasteBadge = rec.taste === 'sweet'
 ? '<span class="px-2 py-0.5 rounded-full text-[11px] font-medium bg-pink-500/15 text-pink-300 border border-pink-500/30">Na słodko</span>'
 : '<span class="px-2 py-0.5 rounded-full text-[11px] font-medium bg-sky-500/15 text-sky-300 border border-sky-500/30">Wytrawne</span>';

 const rowsHtml = sharedRows.map((sr, idx) => {
 const item = (rec.ing || [])[idx] || {};
 const sumG = sr.g1600 + sr.g2200;
 const sumKcal = sr.kcal1600 + sr.kcal2200;
 const isSwapOpen = state.openSwap === sr.key;
 const hasOpts = Array.isArray(sr.options) && sr.options.length > 0;
 const swapBtnHtml = hasOpts
 ? `<button type="button" data-action="toggle-swap" data-swap-key="${esc(sr.key)}" class="ml-1.5 px-1.5 py-0.5 rounded-md text-[10px] font-semibold border transition ${sr.isSwapped ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-slate-800/80 text-amber-300 border-slate-700 hover:border-amber-500/50'}">${sr.isSwapped ? '🔁 Zmieniono' : '🔁 Zamień'}</button>`
 : '';
 const swapPickerHtml = isSwapOpen && hasOpts ? `
 <div class="mt-1.5 p-2 rounded-xl bg-slate-950 border border-slate-700 space-y-1">
 <p class="text-[10px] text-slate-400">Zamienniki (1600 + 2200):</p>
 <div class="flex flex-wrap gap-1">
 <button type="button" data-action="pick-swap" data-swap-key="${esc(sr.key)}" data-swap-name="" class="px-2 py-0.5 rounded-lg text-[11px] font-medium border ${!sr.isSwapped ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'}">
 Oryginał: ${esc(sr.baseName)}
 </button>
 ${sr.options.map(opt => {
 const active = sr.name === opt.name;
 const o1600 = opt.g;
 const o2200 = Math.max(1, Math.round(opt.g * (KCAL_MULT[rec.meal] || 1)));
 return `
 <button type="button" data-action="pick-swap" data-swap-key="${esc(sr.key)}" data-swap-name="${esc(opt.name)}" class="px-2 py-0.5 rounded-lg text-[11px] font-medium border ${active ? 'bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-slate-900 text-slate-200 border-slate-800 hover:border-slate-700'}">
 ${esc(opt.name)} (${o1600}+${o2200} g)
 </button>
 `;
 }).join('')}
 </div>
 </div>
 ` : '';

 return `
 <tr class="border-t border-slate-800/80">
 <td class="py-1.5 pr-2 text-xs text-slate-200 align-top">
 <div class="flex flex-wrap items-center">
 <span class="${sr.isSwapped ? 'font-semibold text-emerald-300' : ''}">${esc(sr.name)}</span>
 ${swapBtnHtml}
 </div>
 ${sr.isSwapped ? `<p class="text-[10px] text-slate-400">zamiast: ${esc(sr.baseName)}</p>` : ''}
 ${item.label ? `<p class="text-[10px] text-sky-300">${esc(item.label)}</p>` : ''}
 ${swapPickerHtml}
 </td>
 <td class="py-1.5 px-1.5 text-xs text-slate-300 text-right whitespace-nowrap align-top">${sr.g1600} g</td>
 <td class="py-1.5 px-1.5 text-xs text-slate-300 text-right whitespace-nowrap align-top">${sr.g2200} g</td>
 <td class="py-1.5 px-1.5 text-xs font-bold text-emerald-300 text-right whitespace-nowrap align-top">${sumG} g</td>
 <td class="py-1.5 pl-2 text-xs text-amber-300 font-medium text-right whitespace-nowrap align-top">${sumKcal} kcal</td>
 </tr>
 `;
 }).join('');

 const guide = SHARED_PORTION_GUIDE[String(rec.id)];
 const guideHtml = guide ? `
 <div class="bg-slate-950/80 border border-emerald-500/25 rounded-xl p-3 space-y-2">
 <div class="flex flex-wrap items-center justify-between gap-1.5">
 <p class="text-xs font-semibold text-emerald-300">⚖️ Podział po przygotowaniu</p>
 <span class="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-500/15 text-emerald-200 border border-emerald-500/30">Proporcja: ${esc(guide.ratio)}</span>
 </div>
 <p class="text-xs leading-relaxed text-slate-200">${esc(guide.tip)}</p>
 <div class="overflow-x-auto pt-0.5">
 <table class="w-full text-left border-collapse">
 <thead>
 <tr class="text-[11px] text-slate-400 border-b border-slate-800">
 <th class="pb-1 font-medium">Po ugotowaniu / przygotowaniu</th>
 <th class="pb-1 px-1.5 font-medium text-right">1600</th>
 <th class="pb-1 px-1.5 font-medium text-right">2200</th>
 <th class="pb-1 pl-1.5 font-medium text-right text-slate-300">Całość</th>
 </tr>
 </thead>
 <tbody>
 ${(guide.items || []).map(row => `
 <tr class="border-t border-slate-800/60">
 <td class="py-1 pr-2 text-xs text-slate-200 align-top">
 <div>${esc(row[0])}</div>
 ${row[4] ? `<div class="text-[11px] text-slate-400">${esc(row[4])}</div>` : ''}
 </td>
 <td class="py-1 px-1.5 text-xs font-semibold text-sky-300 text-right whitespace-nowrap align-top">~${row[1]} g</td>
 <td class="py-1 px-1.5 text-xs font-semibold text-amber-300 text-right whitespace-nowrap align-top">~${row[2]} g</td>
 <td class="py-1 pl-1.5 text-xs text-slate-400 text-right whitespace-nowrap align-top">~${row[3]} g</td>
 </tr>
 `).join('')}
 </tbody>
 </table>
 </div>
 </div>
 ` : '';

 const stepsHtml = (rec.steps || []).map((st, sIdx) => `
 <li class="flex items-start gap-2 text-xs leading-relaxed text-slate-200">
 <span class="mt-0.5 w-5 h-5 rounded-md border bg-slate-950 text-slate-400 border-slate-700 flex items-center justify-center shrink-0 text-[11px] font-bold">${sIdx + 1}</span>
 <span class="flex-1">${esc(st)}</span>
 </li>
 `).join('');

 const totalKcalBoth = Math.round(m1600.kcal + m2200.kcal);
 const totalB = m1600.b + m2200.b;
 const totalT = m1600.t + m2200.t;
 const totalW = m1600.w + m2200.w;

 return `
 <article class="cv-card bg-slate-900 border ${isPicked ? 'border-emerald-600/50' : 'border-slate-800'} rounded-2xl p-4 space-y-3">
 <div class="flex items-start justify-between gap-2">
 <div class="min-w-0 space-y-1">
 <div class="flex flex-wrap items-center gap-1.5">
 <span class="px-2 py-0.5 rounded-lg text-[11px] font-semibold ${MEAL_BADGE_CLASS[rec.meal]}">${numOf(rec)}. ${MEAL_LABEL[rec.meal]}</span>
 ${tasteBadge}
 <span class="text-[11px] text-slate-400">⏱ ${rec.min} min</span>
 ${isPicked ? `<span class="px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-emerald-500/20 text-emerald-300">W planie: ${relativeDayLabel(state.activeDay)}</span>` : ''}
 </div>
 <h3 class="text-sm sm:text-base font-bold text-white leading-snug">${esc(rec.name)}</h3>
 <p class="text-xs text-amber-300 font-semibold">Suma 1600 + 2200: ${totalKcalBoth} kcal · B ${fmtNum(totalB)} g · T ${fmtNum(totalT)} g · W ${fmtNum(totalW)} g</p>
 <p class="text-[11px] text-slate-400">1600 kcal: ${Math.round(m1600.kcal)} kcal · 2200 kcal: ${Math.round(m2200.kcal)} kcal</p>
 </div>
 </div>

 ${rec.note ? `<p class="text-xs text-slate-300 bg-slate-950/70 border border-slate-800/80 rounded-xl px-3 py-2">💡 ${esc(rec.note)}</p>` : ''}

 <div class="overflow-x-auto">
 <table class="w-full text-left border-collapse">
 <thead>
 <tr class="text-[11px] text-slate-400 border-b border-slate-800">
 <th class="pb-1.5 font-medium">Składnik</th>
 <th class="pb-1.5 px-1.5 font-medium text-right">1600</th>
 <th class="pb-1.5 px-1.5 font-medium text-right">2200</th>
 <th class="pb-1.5 px-1.5 font-medium text-right text-emerald-300">Razem</th>
 <th class="pb-1.5 pl-2 font-medium text-right">Energia</th>
 </tr>
 </thead>
 <tbody>${rowsHtml}</tbody>
 </table>
 </div>

 ${guideHtml}

 <div class="space-y-1.5 pt-1 border-t border-slate-800/80">
 <p class="text-xs font-semibold text-slate-200">Przygotowanie:</p>
 <ol class="space-y-1.5">${stepsHtml}</ol>
 </div>
 </article>
 `;
 }).join('') : `
 <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center space-y-2">
 <p class="text-sm font-semibold text-white">Brak przepisów do wyświetlenia</p>
 <p class="text-xs text-slate-400">${state.sharedMealFilter === 'picked' ? `Nie wybrano jeszcze posiłków w planie (${relativeDayLabel(state.activeDay)}). Przełącz filtr na „Wszystkie” lub wybierz dania.` : 'Zmień filtr lub hasło wyszukiwania.'}</p>
 </div>
 `;
 }

 function renderSharedScaleView() {
 const listHtml = buildSharedResultsHtml();

 return `
 <div class="space-y-4">
 <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
 <div class="flex flex-wrap items-center justify-between gap-2">
 <div>
 <h2 class="text-base font-bold text-white">Wspólnie · 1600 kcal + 2200 kcal (${relativeDayLabel(state.activeDay)})</h2>
 <p class="text-xs text-slate-400">Zsumowane gramatury i kalorie z obu wariantów oraz przelicznik podziału porcji po przygotowaniu.</p>
 </div>
 </div>

 <div class="flex flex-wrap items-center gap-1.5 text-xs">
 ${[
 ['picked', `Wybrane (${relativeDayLabel(state.activeDay)})`],
 ['all', 'Wszystkie'],
 ['s', 'Śniadania'],
 ['o', 'Obiady'],
 ['k', 'Kolacje']
 ].map(([val, lbl]) => `
 <button type="button" data-action="set-shared-meal-filter" data-meal="${val}" class="px-3 py-1 rounded-xl font-medium border transition ${state.sharedMealFilter === val ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'}">${lbl}</button>
 `).join('')}
 </div>

 <input type="search" id="shared-search-input" value="${esc(state.sharedSearch)}" placeholder="Szukaj przepisu lub składnika..." class="shared-input">
 </div>

 <div id="shared-results" class="space-y-3">${listHtml}</div>
 </div>
 `;
 }

 function buildAllRecipesResultsData() {
 const qFolded = foldPolishText(state.search.trim());
 const qTokens = tokenizeSearchText(qFolded);
 const hasQuery = qTokens.length > 0;
 const needsProteinSearch = hasQuery && qTokens.some(t => t === 'bialko' || t === 'protein' || t === 'proteinowe' || t === 'wysokobialkowe');
 const remKcal = getTodayRemainingKcal();
 const limitActive = Boolean(state.fitTodayLimit && remKcal !== null);
 const entries = [];
 const lightestPool = [];
 for (let i = 0; i < RECIPES.length; i++) {
 const rec = RECIPES[i];
 if (state.hidden.has(rec.id)) continue;
 if (state.tab === 's' && rec.meal !== 's') continue;
 if (state.tab === 'o' && rec.meal !== 'o') continue;
 if (state.tab === 'k' && rec.meal !== 'k') continue;
 if (state.tab === 'favs' && !state.favs.has(rec.id)) continue;
 if (state.filter === 'sweet' && rec.taste !== 'sweet') continue;
 if (state.filter === 'savory' && rec.taste !== 'savory') continue;
 if (state.prefFilter === 'fast10' && Number(rec.min) > 10) continue;
 if (state.prefFilter === 'fast15' && Number(rec.min) > 15) continue;
 if (state.prefFilter === 'noRawMeat' && hasRawMeat(rec)) continue;
 if (state.recipeTagFilter && !getRecipeMeta(rec.id).tags.includes(state.recipeTagFilter)) continue;
 let searchScore = 1;
 let rows = null;
 let macros = null;
 if (hasQuery && !needsProteinSearch) {
 searchScore = scoreRecipeSearch(rec, qTokens, qFolded);
 if (searchScore <= 0) continue;
 }
 rows = resolvedIngredients(rec);
 macros = recipeMacros(rec, rows);
 const satiety = satietyIndex(macros);
 if (limitActive) {
 const lightSaved = state.lightRecipes.has(rec.id) ? 0 : recipeLightSavings(rec);
 lightestPool.push({ rec, kcal: Math.round(macros.kcal), lightKcal: Math.round(macros.kcal - lightSaved), lightSaved });
 }
 if (state.highProteinOnly && macros.b < 40) continue;
 if (state.highSatietyOnly && satiety < 8.5) continue;
 if (limitActive && macros.kcal > Math.max(0, remKcal)) continue;
 if (hasQuery && needsProteinSearch) {
 searchScore = scoreRecipeSearch(rec, qTokens, qFolded, macros.b);
 if (searchScore <= 0) continue;
 }
 entries.push({ rec, rows, macros, satiety, searchScore });
 }
 if (hasQuery) {
 entries.sort((a, b) => {
 if (b.searchScore !== a.searchScore) return b.searchScore - a.searchScore;
 if (state.sortMode === 'rating') {
 const ra = getRecipeMeta(a.rec.id).rating;
 const rb = getRecipeMeta(b.rec.id).rating;
 if (rb !== ra) return rb - ra;
 } else if (state.sortMode === 'satiety') {
 if (b.satiety !== a.satiety) return b.satiety - a.satiety;
 }
 return Number(a.rec.id) - Number(b.rec.id);
 });
 } else if (state.sortMode === 'rating') {
 entries.sort((a, b) => {
 const ra = getRecipeMeta(a.rec.id).rating;
 const rb = getRecipeMeta(b.rec.id).rating;
 if (rb !== ra) return rb - ra;
 if (b.satiety !== a.satiety) return b.satiety - a.satiety;
 return Number(a.rec.id) - Number(b.rec.id);
 });
 } else if (state.sortMode === 'satiety' || limitActive) {
 entries.sort((a, b) => {
 if (b.satiety !== a.satiety) return b.satiety - a.satiety;
 if (a.macros.kcal !== b.macros.kcal) return a.macros.kcal - b.macros.kcal;
 return Number(a.rec.id) - Number(b.rec.id);
 });
 }

 const quickChipsHtml = QUICK_SEARCH_CHIPS.map(ch => {
 const active = qFolded === foldPolishText(ch);
 return `<button type="button" data-action="quick-search" data-q="${esc(ch)}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition ${active ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'}">${esc(ch)}</button>`;
 }).join('');

 let emptyHtml = '';
 if (!entries.length) {
 if (limitActive) {
 lightestPool.sort((a, b) => a.lightKcal - b.lightKcal);
 const sugg = lightestPool.slice(0, 3);
 const suggHtml = sugg.length
 ? `<div class="low-limit-list">${sugg.map(s => `
 <div class="low-limit-row">
 <div class="min-w-0 flex-1 text-left">
 <p class="text-xs font-bold text-white truncate">${esc(s.rec.name)}</p>
 <p class="text-[11px] text-amber-300">${s.kcal} kcal${s.lightSaved > 0 ? ` <span class="text-emerald-400">→ ${s.lightKcal} kcal (Light)</span>` : ''}</p>
 </div>
 ${s.lightSaved > 0 ? `<button type="button" data-action="toggle-light-recipe" data-id="${s.rec.id}" class="rec-light-btn">🪶 Light</button>` : ''}
 </div>
 `).join('')}</div>`
 : '';
 emptyHtml = `
 <div class="bg-slate-900 border border-emerald-500/35 rounded-2xl p-5 text-center space-y-2.5">
 <p class="text-sm font-bold text-white">Dziś zostało ${Math.max(0, remKcal)} kcal — pełne dania są większe</p>
 <p class="text-xs text-slate-400">Jeśli planujesz jeszcze coś zjeść, oto najlżejsze propozycje z bazy (możesz też obniżyć ich kaloryczność przyciskiem Light):</p>
 ${suggHtml}
 <div class="pt-1 flex justify-center gap-2 flex-wrap">
 <button type="button" data-action="clear-today-limit" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-500 text-slate-950">Wyłącz limit</button>
 ${state.search ? `<button type="button" data-action="clear-search" class="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-200 border border-slate-700">Wyczyść szukanie</button>` : ''}
 </div>
 </div>
 `;
 } else {
 emptyHtml = `
 <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center space-y-2">
 <p class="text-sm font-semibold text-white">Brak przepisów dla wybranego filtra</p>
 <p class="text-xs text-slate-400">Spróbuj krótszego słowa (np. kurczak, ryż, twaróg, pasta, szybkie) lub wyczyść filtry.</p>
 <div class="pt-1 flex justify-center gap-2 flex-wrap">
 ${state.recipeTagFilter ? `<button type="button" data-action="toggle-recipe-tag-filter" data-tag="${esc(state.recipeTagFilter)}" class="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-200 border border-slate-700">Wyłącz filtr „${esc(state.recipeTagFilter)}”</button>` : ''}
 ${state.search ? `<button type="button" data-action="clear-search" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-500 text-slate-950">Wyczyść wyszukiwanie</button>` : ''}
 </div>
 </div>
 `;
 }
 }

 const cardsHtml = entries.length
 ? entries.map(e => renderRecipeBreakdown(e.rec, { precomputedRows: e.rows, precomputedMacros: e.macros, collapsible: Boolean(state.compactCards) })).join('')
 : emptyHtml;

 return { count: entries.length, quickChipsHtml, cardsHtml };
 }

 function renderAllRecipesView() {
 const { count, quickChipsHtml, cardsHtml } = buildAllRecipesResultsData();
 const remKcal = getTodayRemainingKcal();
 const sortLabel = state.sortMode === 'rating' ? '★ Ocena' : (state.sortMode === 'satiety' ? '🔥 Sytość' : '⇅ Sortuj');
 const hitCount = countRecipesWithTag('Hit');
 const fastTagCount = countRecipesWithTag('Na szybko');

 const prefChipsHtml = [
 ['all', 'Wszystkie czasy'],
 ['fast10', '≤ 10 min'],
 ['fast15', '≤ 15 min'],
 ['noRawMeat', 'Bez surowego mięsa']
 ].map(([val, lbl]) => {
 const active = state.prefFilter === val;
 return `<button type="button" data-action="set-pref-filter" data-pref="${val}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition ${active ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'}">${lbl}</button>`;
 }).join('')
 + `<button type="button" data-action="toggle-high-protein" class="px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition ${state.highProteinOnly ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'}">Białko ≥ 40 g</button>`
 + `<button type="button" data-action="toggle-high-satiety" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition ${state.highSatietyOnly ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'}">🔥 Sycące (≥ 8,5)</button>`
 + `<button type="button" data-action="toggle-recipe-tag-filter" data-tag="Hit" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition ${state.recipeTagFilter === 'Hit' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'}">⭐ Hit${hitCount > 0 ? ` (${hitCount})` : ''}</button>`
 + `<button type="button" data-action="toggle-recipe-tag-filter" data-tag="Na szybko" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition ${state.recipeTagFilter === 'Na szybko' ? 'bg-sky-500/20 text-sky-300 border-sky-500/40' : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'}">⚡ Na szybko${fastTagCount > 0 ? ` (${fastTagCount})` : ''}</button>`
 + (remKcal !== null && remKcal > 0
 ? `<button type="button" data-action="${state.fitTodayLimit ? 'clear-today-limit' : 'filter-today-limit'}" class="limit-active-chip ${state.fitTodayLimit ? 'is-active' : ''}">${state.fitTodayLimit ? `≤ ${remKcal} kcal dziś ✕` : `🍽️ ≤ ${remKcal} kcal`}</button>`
 : (state.fitTodayLimit ? `<button type="button" data-action="clear-today-limit" class="limit-active-chip is-active">Limit 0 kcal dziś ✕</button>` : ''));

 return `
 <div class="space-y-3">
 <div class="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 space-y-2.5">
 <div class="search-input-wrap">
 <span class="search-leading-icon" aria-hidden="true">🔍</span>
 <input type="search" id="recipe-search-input" value="${esc(state.search)}" placeholder="Szukaj dania (np. kurczak ryz, pasta, owsanka, slodkie)..." class="search-field" autocomplete="off" enterkeyhint="search">
 <span id="recipe-clear-slot">${state.search ? `<button type="button" data-action="clear-search" class="search-clear-btn" aria-label="Wyczyść wyszukiwanie">✕</button>` : ''}</span>
 </div>

 <div class="flex flex-wrap items-center justify-between gap-2">
 <div class="flex items-center gap-1.5 flex-wrap">
 ${[
 ['all', 'Wszystkie'],
 ['sweet', 'Na słodko'],
 ['savory', 'Wytrawne']
 ].map(([val, lbl]) => `
 <button type="button" data-action="set-filter" data-filter="${val}" class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${state.filter === val ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'}">${lbl}</button>
 `).join('')}
 </div>
 <div class="flex items-center gap-2 flex-wrap">
 <button type="button" id="toggle-compact-btn" data-action="toggle-compact-cards" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition ${state.compactCards ? 'bg-sky-500/15 text-sky-300 border-sky-500/40' : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'}" title="Przełącz widok kart przepisów">${state.compactCards ? '▦ Kompakt' : '☰ Pełne'}</button>
 <button type="button" data-action="toggle-sort-mode" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition ${state.sortMode !== 'default' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'}" title="Zmień sortowanie: domyślne, ocena lub sytość">${sortLabel}</button>
 <button type="button" data-action="open-custom-recipe" class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30">+ Własny</button>
 <span class="text-xs text-slate-400">Wyników: <strong class="text-slate-200" id="recipe-count">${count}</strong></span>
 </div>
 </div>

 <div class="flex flex-wrap items-center gap-1.5">${prefChipsHtml}</div>

 <div id="recipe-quick-chips" class="flex flex-wrap items-center gap-1.5">${quickChipsHtml}</div>
 </div>

 <div id="recipe-results" class="space-y-3">${cardsHtml}</div>
 </div>
 `;
 }

 function renderPostepyView() {
 return `
 <section id="tab-postepy" class="tab-content">
   <div class="pr-container">
     <div class="pr-card pr-hero">
       <div class="pr-header-row">
         <div>
           <span class="pr-badge-streak" id="pr-streak">🔥 0 dni passy</span>
           <h2 class="pr-title">Twoje Postępy</h2>
           <p class="pr-today-date" id="pr-today-date"></p>
         </div>
         <button type="button" class="pr-icon-btn" onclick="PostepyApp.toggleSettings()" title="Ustawienia celu">⚙️</button>
       </div>

       <div id="pr-settings-box" class="pr-settings" style="display:none;">
         <div class="pr-grid-2">
           <label>Start (kg)
             <input type="number" step="0.1" id="pr-set-start" placeholder="82.0">
           </label>
           <label>Cel (kg)
             <input type="number" step="0.1" id="pr-set-goal" placeholder="76.0">
           </label>
         </div>
         <div class="pr-grid-2" style="margin-top:0.5rem; margin-bottom:0.5rem;">
           <label>Cel kalorii (kcal)
             <input type="number" inputmode="numeric" min="800" max="6000" id="pr-set-kcal" placeholder="1600">
           </label>
           <label>Cel białka (g)
             <input type="number" inputmode="numeric" min="20" max="400" id="pr-set-protein" placeholder="np. 120">
           </label>
         </div>
         <div class="pr-preset-row">
           <button type="button" class="pr-pill" onclick="PostepyApp.pickPresetKcal(1600)">1600 kcal</button>
           <button type="button" class="pr-pill" onclick="PostepyApp.pickPresetKcal(2200)">2200 kcal</button>
           <span class="pr-muted" style="font-size:0.7rem;">Własna wartość nie nadpisze się przy zmianie trybu u góry.</span>
         </div>
         <button type="button" class="pr-btn pr-btn-secondary" onclick="PostepyApp.saveSettings()">Zapisz ustawienia</button>
       </div>

       <div class="pr-weight-input-row">
         <div class="pr-input-group">
           <input type="number" step="0.1" inputmode="decimal" id="pr-weight-today" placeholder="Waga (kg)">
           <button type="button" class="pr-btn pr-btn-primary" onclick="PostepyApp.addWeight()">Zapisz</button>
         </div>
         <div class="pr-week-diff" id="pr-week-diff">Brak pomiarów — wpisz wagę powyżej.</div>
       </div>

       <div class="pr-goal-wrap">
         <div class="pr-goal-labels">
           <span id="pr-lbl-start">Start: -- kg</span>
           <strong id="pr-lbl-pct">0%</strong>
           <span id="pr-lbl-goal">Cel: -- kg</span>
         </div>
         <div class="pr-progress-track">
           <div class="pr-progress-fill" id="pr-goal-bar" style="width: 0%;"></div>
         </div>
         <div class="pr-goal-sub" id="pr-lbl-left">Ustaw wagę startową i docelową w ⚙️</div>
       </div>
     </div>

     <div class="pr-card">
       <div class="pr-header-row">
         <h3>Waga i trend (7-dniowa średnia)</h3>
         <div class="pr-range-tabs">
           <button type="button" class="pr-pill active" data-range="14" onclick="PostepyApp.setRange(14, this)">14d</button>
           <button type="button" class="pr-pill" data-range="30" onclick="PostepyApp.setRange(30, this)">30d</button>
           <button type="button" class="pr-pill" data-range="0" onclick="PostepyApp.setRange(0, this)">Całość</button>
         </div>
       </div>
       <div class="pr-legend">
         <span><i class="dot dot-raw"></i> Pomiar dnia</span>
         <span><i class="dot dot-avg"></i> Średnia 7-dniowa</span>
       </div>
       <canvas id="pr-weight-canvas" height="200"></canvas>
     </div>

     <div class="pr-card">
       <div class="pr-header-row">
         <h3>Kalendarz konsekwencji</h3>
         <div class="pr-month-nav">
           <button type="button" class="pr-icon-btn" aria-label="Poprzedni miesiąc" onclick="PostepyApp.shiftMonth(-1)">‹</button>
           <span class="pr-sub-tag" id="pr-month-name">Miesiąc</span>
           <button type="button" class="pr-icon-btn" id="pr-month-next" aria-label="Następny miesiąc" onclick="PostepyApp.shiftMonth(1)">›</button>
         </div>
       </div>
       <div class="pr-heat-head"><span>Pn</span><span>Wt</span><span>Śr</span><span>Cz</span><span>Pt</span><span>So</span><span>Nd</span></div>
       <div class="pr-heatmap" id="pr-heatmap"></div>
       <div class="pr-heatmap-legend">
         <span><i class="box hm-ok"></i> W celu (-50% / +10%)</span>
         <span><i class="box hm-warn"></i> Odchylenie</span>
         <span><i class="box hm-empty"></i> Brak wpisu</span>
         <span><i class="box hm-empty hm-today"></i> Dziś</span>
       </div>

       <div id="pr-day-card" class="pr-day-box"></div>

       <hr class="pr-divider">

       <div class="pr-kcal-summary">
         <div>
           <span class="pr-muted">Średnia 7 dni</span>
           <div class="pr-big-num" id="pr-avg-kcal">0 kcal</div>
           <span class="pr-avg-meta" id="pr-avg-meta">Brak wpisów w ostatnich 7 dniach</span>
         </div>
         <div>
           <span class="pr-muted">Cel dzienny</span>
           <div class="pr-big-num" id="pr-target-kcal">1600 kcal</div>
         </div>
       </div>

       <div class="pr-macros">
         <div class="pr-macro-bar" id="pr-macro-bar">
           <div class="m-p" style="width:33%"></div>
           <div class="m-f" style="width:33%"></div>
           <div class="m-c" style="width:34%"></div>
         </div>
         <div class="pr-macro-labels">
           <span id="pr-m-p">🥩 Białko: 0g</span>
           <span id="pr-m-f">🥑 Tłuszcze: 0g</span>
           <span id="pr-m-c">🍚 Węgle: 0g</span>
         </div>
         <div id="pr-protein-goal-wrap" class="pr-protein-goal" style="display:none;">
           <div class="pr-protein-goal-head">
             <span class="pr-muted">Postęp białka (śr. 7 dni)</span>
             <strong id="pr-protein-goal-lbl">0 / 0 g</strong>
           </div>
           <div class="pr-mini-bar"><div id="pr-protein-goal-bar" style="width:0%"></div></div>
         </div>
       </div>
     </div>

     <div class="pr-card">
       <h3>Kuchnia i Zero-Waste</h3>
       <div class="pr-grid-2" style="margin-top:0.65rem;">
         <div class="pr-stat-box">
           <span class="pr-muted">Odkryte przepisy</span>
           <strong id="pr-recipes-count">0 / 117</strong>
           <div class="pr-mini-bar"><div id="pr-recipes-bar" style="width:0%"></div></div>
         </div>
         <div class="pr-stat-box">
           <span class="pr-muted">Posiłki ze spiżarni</span>
           <strong id="pr-zw-count">0 dań</strong>
           <small class="pr-green" id="pr-zw-saved">~0 zł oszczędności</small>
         </div>
       </div>

       <h4 class="pr-subhead">🏆 TOP 5 najczęstszych posiłków</h4>
       <ul class="pr-top-list" id="pr-top-recipes">
         <li class="pr-muted">Odhaczaj posiłki w jadłospisie, aby zbudować ranking.</li>
       </ul>

       <h4 class="pr-subhead">🎖️ Osiągnięcia <span id="pr-badges-count" class="pr-badges-counter">0 / 15</span></h4>
       <div class="pr-badges-grid" id="pr-badges"></div>
     </div>

     <div class="pr-card pr-actions-card">
       <button type="button" class="pr-btn pr-btn-accent" onclick="PostepyApp.exportSummaryCard()">
         📸 Pobierz kartę podsumowania (PNG)
       </button>
       <div class="pr-grid-2" style="margin-top:0.65rem;">
         <button type="button" class="pr-btn pr-btn-secondary" onclick="PostepyApp.exportJSON()">
           💾 Eksportuj kopię (JSON)
         </button>
         <label class="pr-btn pr-btn-secondary pr-file-lbl">
           📂 Wczytaj kopię
           <input type="file" accept=".json" onchange="PostepyApp.importJSON(event)" hidden>
         </label>
       </div>
     </div>
   </div>
 </section>
 `;
 }

 function buildMainHtml() {
 if (state.tab === 'picked') return renderPickedView();
 if (state.tab === 'home') return renderHomeView();
 if (state.tab === 'homeshop') return renderHomeShopView();
 if (state.tab === 'roll') return renderRollView();
 if (state.tab === 'shared') return renderSharedScaleView();
 if (state.tab === 'postepy') return renderPostepyView();
 return renderAllRecipesView();
 }

 function renderMain() {
 const main = document.getElementById('main-content');
 if (!main) return;
 main.innerHTML = buildMainHtml();
 if (state.tab === 'postepy' && typeof PostepyApp !== 'undefined') {
   PostepyApp.render();
 }
 }

 // Bezpośrednia aktualizacja wyłącznie zmienionych fragmentów (bez parsowania całej zakładki w <template>).
 function renderSearchResults(patchIds) {
 if (!Array.isArray(patchIds) || !patchIds.length) return;
 if (patchIds.includes('recipe-results')) {
 const resEl = document.getElementById('recipe-results');
 if (!resEl) { renderMain(); return; }
 const { count, quickChipsHtml, cardsHtml } = buildAllRecipesResultsData();
 resEl.innerHTML = cardsHtml;
 const cntEl = document.getElementById('recipe-count');
 if (cntEl) cntEl.textContent = String(count);
 const clrEl = document.getElementById('recipe-clear-slot');
 if (clrEl) clrEl.innerHTML = state.search ? `<button type="button" data-action="clear-search" class="search-clear-btn" aria-label="Wyczyść wyszukiwanie">✕</button>` : '';
 const chipsEl = document.getElementById('recipe-quick-chips');
 if (chipsEl) chipsEl.innerHTML = quickChipsHtml;
 return;
 }
 if (patchIds.includes('home-depts-results')) {
 const deptsEl = document.getElementById('home-depts-results');
 if (!deptsEl) { renderMain(); return; }
 deptsEl.innerHTML = buildHomeDeptsHtml(state.homeQuery);
 const clrEl = document.getElementById('home-clear-slot');
 if (clrEl) clrEl.innerHTML = state.homeQuery ? `<button type="button" data-action="clear-home-query" class="search-clear-btn" aria-label="Wyczyść szukanie">✕</button>` : '';
 return;
 }
 if (patchIds.includes('shared-results')) {
 const sharedEl = document.getElementById('shared-results');
 if (!sharedEl) { renderMain(); return; }
 sharedEl.innerHTML = buildSharedResultsHtml();
 return;
 }
 const main = document.getElementById('main-content');
 if (!main) return;
 const tpl = document.createElement('template');
 tpl.innerHTML = buildMainHtml();
 const pairs = [];
 for (const id of patchIds) {
 const live = document.getElementById(id);
 const fresh = tpl.content.getElementById(id);
 if (!live || !fresh) { renderMain(); return; }
 pairs.push([live, fresh]);
 }
 pairs.forEach(([live, fresh]) => { live.innerHTML = fresh.innerHTML; });
 }

 let searchRenderTimer = null;
 function scheduleSearchRender(patchIds) {
 if (searchRenderTimer) clearTimeout(searchRenderTimer);
 searchRenderTimer = setTimeout(() => {
 searchRenderTimer = null;
 renderSearchResults(patchIds);
 }, 150);
 }

 function renderHeader() {
 const header = document.getElementById('app-header');
 if (!header) return;
 const dayPlan = currentDayPlan();
 const pickedMeals = ['s', 'o', 'k'].map(m => dayPlan[m] ? BY_ID.get(dayPlan[m]) : null).filter(Boolean);
 const dayKcal = pickedMeals.reduce((sum, r) => sum + recipeMacros(r).kcal, 0);
 const activeDays = plannedDaysCount();
 const isShared = state.tab === 'shared';
 const isFavs = state.tab === 'favs';
 const snap = (typeof PostepyApp !== 'undefined' && typeof PostepyApp.getTodaySnapshot === 'function')
 ? PostepyApp.getTodaySnapshot()
 : null;
 const remKcal = snap ? Math.round(snap.targetKcal - snap.eatenKcal) : 0;
 const pctToday = snap && snap.targetKcal > 0 ? Math.min(100, Math.round((snap.eatenKcal / snap.targetKcal) * 100)) : 0;
 const overToday = snap ? snap.eatenKcal > snap.targetKcal * 1.1 : false;

 const isSearchTab = ['all', 's', 'o', 'k', 'favs'].includes(state.tab);
 const hasSearchQuery = Boolean(state.search && state.search.trim());
 header.innerHTML = `
 <div class="header-card bg-slate-900/95 border border-slate-800 rounded-2xl">
 <div class="header-top-row">
 <div class="header-title-block">
 <h1 class="text-lg sm:text-xl font-bold text-white tracking-tight">Jadłospis</h1>
 <p class="header-sub text-xs text-slate-400">${esc(capFirst(formatDatePL(localDateISO())))} · dni: <span class="text-emerald-300 font-semibold">${activeDays}</span> · ${esc(relativeDayLabel(state.activeDay).toLowerCase())}: <span class="text-amber-300 font-semibold">${Math.round(dayKcal)} kcal</span></p>
 </div>

 <div class="header-actions">
 <div class="kcal-toggle inline-flex items-center gap-1 bg-slate-950 border border-slate-800 rounded-xl p-1">
 ${[1600, 2200].map(k => `
 <button type="button" data-action="set-kcal" data-kcal="${k}" class="kcal-pill rounded-lg text-xs font-bold transition ${state.kcal === k ? 'bg-amber-500 text-slate-950' : 'text-slate-300 hover:text-white'}">
 ~${k}
 </button>
 `).join('')}
 </div>
 <button type="button" data-action="open-search" class="header-search-btn ${isSearchTab && hasSearchQuery ? 'is-active' : ''}" title="Szukaj dania" aria-label="Szukaj dania">🔍</button>
 <button type="button" data-action="set-tab" data-tab="shared" class="header-chip-btn inline-flex items-center rounded-xl text-xs font-bold leading-none transition ${isShared ? 'bg-emerald-400 text-slate-950 ring-1 ring-emerald-300/60' : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'}">
 Wspólnie 👥
 </button>
 <button type="button" data-action="set-tab" data-tab="favs" aria-label="Ulubione" title="Ulubione" class="header-chip-btn inline-flex items-center rounded-xl text-xs font-bold leading-none border transition ${isFavs ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-950 text-slate-200 border-slate-800 hover:border-slate-700 hover:text-white'}">
 ❤️ (${state.favs.size})
 </button>
 <button type="button" data-action="open-settings" class="header-settings-btn ${state.showSettingsModal ? 'is-active' : ''}" title="Ustawienia" aria-label="Ustawienia">⚙️</button>
 </div>
 </div>
 ${snap ? `
 <div class="today-strip">
 <div class="today-strip-stats">
 <span>${remKcal >= 0 ? `Dziś zostało: <strong>${remKcal} kcal</strong>` : `Dziś ponad cel: <strong>+${Math.abs(remKcal)} kcal</strong>`}</span>
 ${snap.targetP > 0 ? `<span>Białko: <strong>${Math.round(snap.eatenP)} / ${snap.targetP} g</strong></span>` : ''}
 </div>
 <div class="today-strip-bar" aria-hidden="true"><div class="${overToday ? 'over' : ''}" style="width:${pctToday}%"></div></div>
 <div class="today-strip-actions">
 ${remKcal > 0
 ? `<button type="button" data-action="filter-today-limit" class="today-limit-btn ${state.fitTodayLimit && isSearchTab ? 'is-active' : ''}" title="Filtruj przepisy mieszczące się w pozostałych kaloriach">🍽️ Do limitu</button>`
 : ''}
 ${snap.pendingPlan > 0
 ? `<button type="button" data-action="go-today-plan" class="today-strip-cta">Do zjedzenia dziś: ${snap.pendingPlan}</button>`
 : (snap.plannedTotal > 0 ? `<span class="text-emerald-300 font-semibold text-[11px]">✓ Plan zapisany</span>` : '')}
 </div>
 </div>
 ` : ''}
 </div>
 `;
 }

 function renderTabs() {
 const tabsBar = document.getElementById('tabs-bar');
 if (!tabsBar) return;

 const shopCount = countHomeShoppingItems();
 const tabs = [
 ['s', 'Śniadania'],
 ['o', 'Obiady'],
 ['k', 'Kolacje'],
 ['homeshop', `Lista zakupów${shopCount > 0 ? ` (${shopCount})` : ''}`]
 ];

 tabsBar.innerHTML = `
 <div class="meal-pills-bar">
 ${tabs.map(([id, label]) => {
 const active = state.tab === id;
 return `
 <button type="button" data-action="set-tab" data-tab="${id}" class="px-3 py-1.5 rounded-xl text-xs font-semibold border shrink-0 transition ${active ? 'bg-amber-500 text-slate-950 border-amber-400' : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'}">
 ${esc(label)}
 </button>
 `;
 }).join('')}
 </div>
 `;
 }

 function renderCookingBar() {
 const dock = document.getElementById('cooking-bar');
 if (!dock) return;
 const rec = state.cookingId ? BY_ID.get(state.cookingId) : null;
 if (!rec) {
 dock.innerHTML = '';
 return;
 }

 const rows = resolvedIngredients(rec);
 const checkedCount = rows.filter(r => state.cookingCheckedIngs.has(r.key)).length;
 const doneStepsCount = (rec.steps || []).filter((_, i) => state.doneSteps.has(`${rec.id}:${i}`)).length;

 dock.innerHTML = `
 <div class="bg-slate-900/95 backdrop-blur border border-emerald-500/50 rounded-2xl p-3 shadow-xl space-y-2">
 <div class="flex items-center justify-between gap-2">
 <div class="min-w-0">
 <p class="text-[11px] font-bold text-emerald-300 uppercase tracking-wider">Tryb gotowania · składniki ${checkedCount}/${rows.length} · kroki ${doneStepsCount}/${(rec.steps || []).length}</p>
 <p class="text-xs font-bold text-white truncate">${esc(rec.name)}</p>
 </div>
 <div class="flex items-center gap-1.5 shrink-0">
 <button type="button" data-action="consume-cooked-recipe" data-id="${rec.id}" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950">✅ Zjedzone</button>
 <button type="button" data-action="close-cooking" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700">Zamknij</button>
 </div>
 </div>
 <div class="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
 ${rows.map(r => {
 const checked = state.cookingCheckedIngs.has(r.key);
 return `
 <button type="button" data-action="toggle-cook-ing" data-ing-key="${esc(r.key)}" class="px-2 py-1 rounded-lg text-[11px] border transition ${checked ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 line-through opacity-75' : 'bg-slate-950 text-slate-200 border-slate-800 hover:border-slate-700'}">
 ${checked ? '☑' : '☐'} ${esc(r.name)} (${esc(r.unitLabel)})
 </button>
 `;
 }).join('')}
 </div>
 </div>
 `;
 }

 function fmtEndClock(endTime) {
 if (!endTime) return '';
 try {
 const d = new Date(endTime);
 return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
 } catch (_) {
 return '';
 }
 }

 let _floatingBarSig = '';
 function renderFloatingBar() {
 const bar = document.getElementById('floating-bar');
 if (!bar) return;
 const t = state.timer;
 if (!t || (!t.running && t.remSec <= 0 && !t.done)) {
 if (_floatingBarSig !== '') {
 bar.innerHTML = '';
 _floatingBarSig = '';
 }
 return;
 }
 const endStr = t.running && t.endTime ? ` · koniec o ${fmtEndClock(t.endTime)}` : '';
 const metaText = `${t.label || 'Minutnik'}${endStr}`;
 const clockText = t.done ? '🔔 GOTOWE!' : fmtClock(t.remSec);
 const sig = `${t.done ? 1 : 0}|${t.running ? 1 : 0}`;
 if (_floatingBarSig === sig) {
 const metaEl = bar.querySelector('[data-timer-meta]');
 const clockEl = bar.querySelector('[data-timer-clock]');
 if (metaEl && clockEl) {
 if (metaEl.textContent !== metaText) metaEl.textContent = metaText;
 if (clockEl.textContent !== clockText) clockEl.textContent = clockText;
 return;
 }
 }
 _floatingBarSig = sig;

 bar.innerHTML = `
 <div class="pointer-events-auto bg-slate-900/95 backdrop-blur border ${t.done ? 'border-emerald-400' : 'border-amber-500/50'} rounded-2xl px-3.5 py-2.5 shadow-xl flex items-center justify-between gap-2">
 <div class="min-w-0">
 <p data-timer-meta class="text-[11px] text-slate-400 truncate">${esc(metaText)}</p>
 <p data-timer-clock class="text-sm font-bold font-mono ${t.done ? 'text-emerald-300' : 'text-amber-300'}">${clockText}</p>
 </div>
 <div class="flex items-center gap-1.5 shrink-0">
 <button type="button" data-action="test-sound" title="Test dźwięku" aria-label="Test dźwięku" class="px-2 py-1 rounded-lg text-xs font-semibold bg-slate-800 text-amber-300 hover:bg-slate-700">🔊</button>
 ${!t.done ? `
 <button type="button" data-action="add-timer-min" class="px-2 py-1 rounded-lg text-xs font-semibold bg-slate-800 text-amber-300 hover:bg-slate-700">+1m</button>
 <button type="button" data-action="toggle-timer-pause" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-800 text-slate-100 hover:bg-slate-700">
 ${t.running ? 'Pauza' : 'Wznów'}
 </button>
 ` : `
 <button type="button" data-action="repeat-timer" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400">Powtórz</button>
 `}
 <button type="button" data-action="dismiss-timer" class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-800 text-rose-300 hover:bg-slate-700">✕</button>
 </div>
 </div>
 `;
 }

 function renderBottomNav() {
 const nav = document.getElementById('bottom-nav');
 if (!nav) return;
 const dayPlan = currentDayPlan();
 const pickedCount = ['s', 'o', 'k'].filter(m => Boolean(dayPlan[m])).length;
 const isPickedActive = state.tab === 'picked';

 const items = [
 { id: 'all', icon: '📖', label: 'Przepisy', badge: '' },
 { id: 'roll', icon: '🎲', label: 'Losuj', badge: '' },
 { id: 'picked', icon: '📅', label: 'Plan', badge: pickedCount > 0 ? `${pickedCount}/3` : '' },
 { id: 'home', icon: '🏠', label: 'W domu', badge: state.home.size > 0 ? String(state.home.size) : '' },
 { id: 'postepy', icon: '📈', label: 'Postępy', badge: '' }
 ];

 nav.innerHTML = `
 <div class="bottom-nav-inner">
 ${items.map(it => {
 const active = it.id === 'picked' ? isPickedActive : state.tab === it.id;
 return `
 <button type="button" data-action="set-tab" data-tab="${it.id}" class="bnav-btn ${active ? 'is-active' : ''}">
 ${it.badge ? `<span class="bnav-badge">${esc(it.badge)}</span>` : ''}
 <span class="bnav-icon">${it.icon}</span>
 <span>${esc(it.label)}</span>
 </button>
 `;
 }).join('')}
 </div>
 `;
 }

 function render() {
 renderHeader();
 renderTabs();
 renderCookingBar();
 renderMain();
 renderFloatingBar();
 renderBottomNav();
 renderV13Modals();
 requestWakeLockIfNeeded();
 }

 async function requestWakeLockIfNeeded() {
 const shouldKeepAwake = Boolean(state.cookingId) || Boolean(state.timer && state.timer.running);
 try {
 if (shouldKeepAwake && 'wakeLock' in navigator && navigator.wakeLock && typeof navigator.wakeLock.request === 'function') {
 if (!wakeLockSentinel) {
 wakeLockSentinel = await navigator.wakeLock.request('screen');
 wakeLockSentinel.addEventListener('release', () => {
 wakeLockSentinel = null;
 });
 }
 } else if (!shouldKeepAwake && wakeLockSentinel) {
 await wakeLockSentinel.release();
 wakeLockSentinel = null;
 }
 } catch (_) {}
 }

 function copyToClipboard(text, okMsg = 'Skopiowano do schowka') {
 const str = String(text ?? '');
 if (!str) return;
 if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
 navigator.clipboard.writeText(str).then(() => showToast(okMsg)).catch(() => fallbackCopy(str, okMsg));
 } else {
 fallbackCopy(str, okMsg);
 }
 }

 function fallbackCopy(str, okMsg) {
 try {
 const ta = document.createElement('textarea');
 ta.value = str;
 ta.style.position = 'fixed';
 ta.style.opacity = '0';
 document.body.appendChild(ta);
 ta.select();
 document.execCommand('copy');
 document.body.removeChild(ta);
 showToast(okMsg);
 } catch (_) {
 showToast('Nie udało się skopiować');
 }
 }

 function exportJsonBackup() {
 try {
 const exportedAt = new Date().toISOString();
 const postepyData = (typeof PostepyApp !== 'undefined' && typeof PostepyApp.getData === 'function') ? PostepyApp.getData() : null;
 const eanMapData = loadEanMap();
 const aliasesData = loadReceiptAliases();
 const data = {
 exportedAt,
 code: encodeBackupCode(),
 postepy: postepyData,
 eanMap: eanMapData,
 receiptAliases: aliasesData,
 v13: {
 theme: state.theme,
 onboardingDone: Boolean(state.onboardingDone),
 sortMode: state.sortMode,
 compactCards: Boolean(state.compactCards),
 lightRecipes: Array.from(state.lightRecipes || []),
 recipeMeta: state.recipeMeta || {},
 customRecipes: state.customRecipes || []
 },
 state: {
 kcal: state.kcal,
 portions: portionMult(),
 filter: state.filter,
 activeDay: state.activeDay,
 daysAnchorDate: state.daysAnchorDate,
 days: state.days,
 home: Array.from(state.home),
 stock: sanitizeStock(state.stock),
 receiptAliases: aliasesData,
 eanMap: eanMapData,
 bought: Array.from(state.bought),
 separateHomeShop: Boolean(state.separateHomeShop),
 favs: Array.from(state.favs),
 hidden: Array.from(state.hidden),
 swaps: Object.fromEntries(state.swaps.entries()),
 homeShop: Object.fromEntries(Array.from(state.homeShop.entries()).map(([k, v]) => [String(k), v])),
 homeShopBought: Array.from(state.homeShopBought)
 }
 };
 markBackupDone(exportedAt);
 const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8' });
 const url = URL.createObjectURL(blob);
 const a = document.createElement('a');
 a.href = url;
 a.download = `jadlospis-kopia-${new Date().toISOString().slice(0, 10)}.json`;
 document.body.appendChild(a);
 a.click();
 document.body.removeChild(a);
 setTimeout(() => URL.revokeObjectURL(url), 1000);
 showToast('Zapisano plik kopii (.json)');
 } catch (_) {
 showToast('Nie udało się zapisać pliku');
 }
 }

 function handleActionClick(btn, ev) {
 const action = btn.dataset.action;
 if (!action) return;

 if (action === 'set-kcal') {
 const k = Number(btn.dataset.kcal);
 if (k === 1600 || k === 2200) {
 state.kcal = k;
 if (typeof PostepyApp !== 'undefined' && PostepyApp.syncTargetKcal) {
   PostepyApp.syncTargetKcal(k);
 }
 saveState();
 render();
 showToast(`Tryb ~${k} kcal`);
 }
 return;
 }

 if (action === 'set-portions') {
 const rawP = btn.dataset.portions;
 const p = rawP === 'shared' ? 'shared' : Number(rawP);
 if (p === 1 || p === 2 || p === 'shared') {
 state.portions = p;
 saveState();
 renderMain();
 showToast(`Porcje w liście: ${portionLabel()}`);
 }
 return;
 }

 if (action === 'consume-cooked-recipe') {
 const id = Number(btn.dataset.id);
 const rec = BY_ID.get(id);
 if (!rec) return;
 const rows = resolvedIngredients(rec);
 const mult = state.portions === 2 ? 2 : 1;
 const progressPayload = progressMealPayload(rec);
 const need = new Map();
 rows.forEach(r => need.set(r.homeKey, (need.get(r.homeKey) || 0) + r.g * mult));
 const prevHome = new Map();
 const prevStock = new Map();
 need.forEach((_, hk) => {
 prevHome.set(hk, state.home.has(hk));
 prevStock.set(hk, Object.prototype.hasOwnProperty.call(state.stock, hk) ? state.stock[hk] : undefined);
 });
 const prevCookingId = state.cookingId;
 const prevDoneSteps = (rec.steps || []).map((_, idx) => `${id}:${idx}`).filter(k => state.doneSteps.has(k));
 const prevCheckedIngs = rows.map(r => r.key).filter(k => state.cookingCheckedIngs.has(k));
 const removedKeys = new Set();
 const usedNotes = [];
 need.forEach((g, hk) => {
 if (!state.home.has(hk)) return;
 const have = stockOf(hk);
 if (have > 0) {
 const left = Math.round(have - g);
 if (left >= 5) {
 state.stock[hk] = left;
 usedNotes.push(`${prettyHomeLabel(hk)} −${Math.round(g)} g (zostało ${fmtStock(left)})`);
 } else {
 delete state.stock[hk];
 state.home.delete(hk);
 removedKeys.add(hk);
 usedNotes.push(`${prettyHomeLabel(hk)}: zużyte${left < -5 ? ' (zabrakło ' + Math.round(-left) + ' g)' : ''}`);
 }
 } else if (!HOME_STAPLES.includes(hk)) {
 state.home.delete(hk);
 removedKeys.add(hk);
 }
 });
 if (state.cookingId === id) {
 state.cookingId = null;
 }
 (rec.steps || []).forEach((_, idx) => state.doneSteps.delete(`${id}:${idx}`));
 rows.forEach(r => state.cookingCheckedIngs.delete(r.key));
 const mMacros = recipeMacros(rec);
 let loggedRef = null;
 if (typeof PostepyApp !== 'undefined' && PostepyApp.logMeal) {
 loggedRef = PostepyApp.logMeal(progressPayload);
 }
 invalidateHomeShopCount();
 saveState();
 render();
 const undoOpts = {
 actionLabel: 'Cofnij',
 onAction: () => {
 prevHome.forEach((had, hk) => {
 if (had) state.home.add(hk); else state.home.delete(hk);
 });
 prevStock.forEach((val, hk) => {
 if (val === undefined) delete state.stock[hk]; else state.stock[hk] = val;
 });
 state.cookingId = prevCookingId;
 prevDoneSteps.forEach(k => state.doneSteps.add(k));
 prevCheckedIngs.forEach(k => state.cookingCheckedIngs.add(k));
 if (loggedRef && typeof PostepyApp !== 'undefined' && typeof PostepyApp.removeMealByRef === 'function') {
 PostepyApp.removeMealByRef(loggedRef);
 }
 invalidateHomeShopCount();
 saveState();
 render();
 showToast('Cofnięto wpis „Zjedzone” i spiżarnię');
 }
 };
 if (usedNotes.length) {
 showToast('Zapisano w Postępach · Odjęto: ' + usedNotes.slice(0, 3).join('; ') + (usedNotes.length > 3 ? ` i ${usedNotes.length - 3} więcej` : ''), undoOpts);
 } else if (removedKeys.size > 0) {
 showToast(`Zapisano w Postępach · Usunięto ${removedKeys.size} ${plPlural(removedKeys.size, 'składnik', 'składniki', 'składników')} ze spiżarni`, undoOpts);
 } else {
 showToast(`✅ Zapisano w Postępach (+${Math.round(mMacros.kcal)} kcal)`, undoOpts);
 }
 return;
 }

 if (action === 'open-search') {
 if (state.tab === 'roll') clearRollTimers();
 if (!['all', 's', 'o', 'k', 'favs'].includes(state.tab)) state.tab = 'all';
 state.showCustomModal = false;
 state.showOnboarding = false;
 state.showSettingsModal = false;
 render();
 const inp = document.getElementById('recipe-search-input');
 if (inp) {
 try {
 if (typeof inp.scrollIntoView === 'function') inp.scrollIntoView({ behavior: 'smooth', block: 'center' });
 else if (typeof window.scrollTo === 'function') window.scrollTo(0, 0);
 } catch (_) {}
 try {
 inp.focus({ preventScroll: true });
 const len = inp.value ? inp.value.length : 0;
 if (typeof inp.setSelectionRange === 'function') inp.setSelectionRange(len, len);
 } catch (_) {
 try { inp.focus(); } catch (__) {}
 }
 }
 return;
 }

 if (action === 'set-tab') {
 const t = btn.dataset.tab;
 if (t) {
 if (state.tab === 'roll' && t !== 'roll') clearRollTimers();
 state.tab = t;
 if (t === 'roll') ensureRollPreview();
 render();
 }
 return;
 }

 if (action === 'go-meal-tab') {
 const m = btn.dataset.meal;
 if (m === 's' || m === 'o' || m === 'k') {
 state.tab = m;
 render();
 }
 return;
 }

 if (action === 'quick-roll') {
 state.tab = 'roll';
 render();
 startCascadeRoll();
 return;
 }

 if (action === 'set-active-day') {
 const dIdx = Number(btn.dataset.day);
 if ([0, 1, 2].includes(dIdx)) {
 state.activeDay = dIdx;
 saveState();
 render();
 showToast(`Aktywny dzień: ${relativeDayLabel(dIdx)}`);
 }
 return;
 }

 if (action === 'copy-day-to-next') {
 const cur = currentDayPlan();
 const nextIdx = (state.activeDay + 1) % 3;
 state.days[nextIdx] = { s: cur.s, o: cur.o, k: cur.k };
 saveState();
 render();
 showToast(`Skopiowano plan: ${relativeDayLabel(state.activeDay)} → ${relativeDayLabel(nextIdx)}`);
 return;
 }

 if (action === 'clear-day') {
 const idx = state.activeDay;
 const prev = sanitizeDayObj(state.days[idx]);
 const label = relativeDayLabel(idx);
 state.days[idx] = { s: null, o: null, k: null };
 saveState();
 render();
 showToast(`Wyczyszczono plan: ${label}`, {
 actionLabel: 'Cofnij',
 onAction: () => {
 state.days[idx] = prev;
 saveState();
 render();
 showToast(`Przywrócono plan: ${label}`);
 }
 });
 return;
 }

 if (action === 'toggle-pick') {
 const meal = btn.dataset.meal;
 const id = Number(btn.dataset.id);
 const dayPlan = currentDayPlan();
 if (!BY_ID.has(id) || !['s', 'o', 'k'].includes(meal)) return;
 if (dayPlan[meal] === id) {
 dayPlan[meal] = null;
 showToast(`Usunięto z planu: ${relativeDayLabel(state.activeDay)}`);
 } else {
 dayPlan[meal] = id;
 showToast(`Dodano do planu: ${relativeDayLabel(state.activeDay)}`);
 }
 saveState();
 renderHeader();
 renderTabs();
 renderBottomNav();
 renderMain();
 return;
 }

 if (action === 'remove-picked') {
 const meal = btn.dataset.meal;
 const dayPlan = currentDayPlan();
 if (['s', 'o', 'k'].includes(meal)) {
 dayPlan[meal] = null;
 saveState();
 render();
 }
 return;
 }

 if (action === 'reroll-picked-meal') {
 const meal = btn.dataset.meal;
 const dayPlan = currentDayPlan();
 if (!['s', 'o', 'k'].includes(meal)) return;
 const nextId = pickRandomFromMeal(meal, dayPlan[meal]);
 if (nextId) {
 dayPlan[meal] = nextId;
 saveState();
 render();
 showToast(`Wylosowano ${MEAL_LABEL[meal].toLowerCase()} na ${relativeDayLabel(state.activeDay).toLowerCase()}`);
 }
 return;
 }

 if (action === 'toggle-fav') {
 const id = Number(btn.dataset.id);
 if (state.favs.has(id)) state.favs.delete(id);
 else state.favs.add(id);
 saveState();
 renderTabs();
 renderMain();
 return;
 }

 if (action === 'toggle-hidden') {
 const id = Number(btn.dataset.id);
 const hiding = !state.hidden.has(id);
 if (hiding) state.hidden.add(id);
 else state.hidden.delete(id);
 saveState();
 renderTabs();
 renderMain();
 if (state.showSettingsModal) renderV13Modals();
 if (hiding) showToast('Ukryto przepis — możesz go przywrócić w ⚙️ Ustawieniach');
 else showToast('Przywrócono przepis');
 return;
 }

 if (action === 'unhide-recipe') {
 const id = Number(btn.dataset.id);
 const rec = BY_ID.get(id);
 state.hidden.delete(id);
 saveState();
 renderTabs();
 renderMain();
 renderV13Modals();
 if (rec) showToast(`Przywrócono: ${rec.name}`);
 return;
 }

 if (action === 'unhide-all') {
 const cnt = state.hidden.size;
 if (cnt > 0) {
 state.hidden.clear();
 saveState();
 renderTabs();
 renderMain();
 renderV13Modals();
 showToast(`Przywrócono wszystkie ukryte przepisy (${cnt})`);
 }
 return;
 }

 if (action === 'toggle-compact-cards') {
 state.compactCards = !state.compactCards;
 if (state.expandedCards) state.expandedCards.clear();
 saveV13Extras();
 const btnEl = document.getElementById('toggle-compact-btn');
 if (btnEl) {
 btnEl.textContent = state.compactCards ? '▦ Kompakt' : '☰ Pełne';
 btnEl.className = `px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition ${state.compactCards ? 'bg-sky-500/15 text-sky-300 border-sky-500/40' : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'}`;
 }
 if (document.getElementById('recipe-results')) renderSearchResults(['recipe-results']);
 if (state.showSettingsModal) renderV13Modals();
 showToast(state.compactCards ? 'Widok kart: Kompaktowy' : 'Widok kart: Pełny');
 return;
 }

 if (action === 'toggle-card-expand') {
 const id = Number(btn.dataset.id);
 const rec = BY_ID.get(id);
 if (!rec) return;
 if (!state.expandedCards) state.expandedCards = new Set();
 if (state.expandedCards.has(id)) state.expandedCards.delete(id);
 else state.expandedCards.add(id);
 const cardEl = document.querySelector(`article[data-recipe-card="${id}"]`);
 if (cardEl && cardEl.parentNode) {
 const tmp = document.createElement('div');
 tmp.innerHTML = renderRecipeBreakdown(rec, { collapsible: Boolean(state.compactCards) }).trim();
 const fresh = tmp.firstElementChild;
 if (fresh) {
 cardEl.parentNode.replaceChild(fresh, cardEl);
 return;
 }
 }
 renderSearchResults(['recipe-results']);
 return;
 }

 if (action === 'open-settings') {
 state.showSettingsModal = true;
 state.showOnboarding = false;
 state.showCustomModal = false;
 renderHeader();
 renderV13Modals();
 return;
 }

 if (action === 'close-settings') {
 state.showSettingsModal = false;
 renderHeader();
 renderV13Modals();
 return;
 }

 if (action === 'settings-backdrop') {
 if (ev && ev.target !== btn) return;
 state.showSettingsModal = false;
 renderHeader();
 renderV13Modals();
 return;
 }

 if (action === 'toggle-theme') {
 applyTheme(state.theme === 'light' ? 'dark' : 'light');
 saveV13Extras();
 renderHeader();
 if (state.showSettingsModal) renderV13Modals();
 return;
 }

 if (action === 'go-today-plan') {
 state.tab = 'picked';
 state.activeDay = 0;
 render();
 window.scrollTo({ top: 0, behavior: 'smooth' });
 return;
 }

 if (action === 'open-onboarding') {
 state.showSettingsModal = false;
 state.showOnboarding = true;
 state.onboardingStep = 0;
 renderHeader();
 renderV13Modals();
 return;
 }

 if (action === 'onb-backdrop') {
 if (ev && ev.target !== btn) return;
 state.onboardingDone = true;
 state.showOnboarding = false;
 saveV13Extras();
 renderV13Modals();
 return;
 }

 if (action === 'onb-skip') {
 state.onboardingDone = true;
 state.showOnboarding = false;
 saveV13Extras();
 renderV13Modals();
 return;
 }

 if (action === 'onb-prev') {
 state.onboardingStep = Math.max(0, (Number(state.onboardingStep) || 0) - 1);
 renderV13Modals();
 return;
 }

 if (action === 'onb-next') {
 if ((Number(state.onboardingStep) || 0) === 0) {
 const pInput = document.getElementById('onb-protein-input');
 if (pInput && typeof PostepyApp !== 'undefined' && typeof PostepyApp.setProteinGoal === 'function') {
 PostepyApp.setProteinGoal(pInput.value);
 }
 }
 state.onboardingStep = Math.min(2, (Number(state.onboardingStep) || 0) + 1);
 renderV13Modals();
 return;
 }

 if (action === 'onb-finish') {
 const pInput = document.getElementById('onb-protein-input');
 if (pInput && typeof PostepyApp !== 'undefined' && typeof PostepyApp.setProteinGoal === 'function') {
 PostepyApp.setProteinGoal(pInput.value);
 }
 state.onboardingDone = true;
 state.showOnboarding = false;
 state.onboardingStep = 0;
 saveState();
 saveV13Extras();
 render();
 showToast('Konfiguracja zapisana — smacznego planowania!');
 return;
 }

 if (action === 'onb-kcal') {
 const k = Number(btn.dataset.kcal) === 2200 ? 2200 : 1600;
 state.kcal = k;
 if (typeof PostepyApp !== 'undefined' && typeof PostepyApp.syncTargetKcal === 'function') {
 PostepyApp.syncTargetKcal(k);
 }
 saveState();
 renderHeader();
 renderV13Modals();
 return;
 }

 if (action === 'onb-filter') {
 const f = btn.dataset.filter;
 if (['all', 'sweet', 'savory'].includes(f)) {
 state.filter = f;
 saveState();
 renderV13Modals();
 }
 return;
 }

 if (action === 'onb-home') {
 const k = btn.dataset.key;
 if (!k) return;
 if (state.home.has(k)) state.home.delete(k);
 else state.home.add(k);
 saveState();
 renderV13Modals();
 return;
 }

 if (action === 'toggle-sort-mode') {
 const order = ['default', 'rating', 'satiety'];
 const nextIdx = (order.indexOf(state.sortMode) + 1) % order.length;
 state.sortMode = order[nextIdx];
 saveV13Extras();
 renderMain();
 const msg = state.sortMode === 'rating' ? 'Sortowanie: najwyższa ocena' : (state.sortMode === 'satiety' ? 'Sortowanie: indeks sytości (B/100 kcal)' : 'Sortowanie: domyślne');
 showToast(msg);
 return;
 }

 if (action === 'open-custom-recipe') {
 state.showCustomModal = true;
 renderV13Modals();
 setTimeout(() => { const el = document.getElementById('cr-name'); if (el) el.focus(); }, 30);
 return;
 }

 if (action === 'cr-cancel') {
 state.showCustomModal = false;
 renderV13Modals();
 return;
 }

 if (action === 'cr-save') {
 const nameEl = document.getElementById('cr-name');
 const name = nameEl ? String(nameEl.value || '').trim().slice(0, 80) : '';
 if (!name) {
 showToast('Podaj nazwę przepisu');
 if (nameEl) nameEl.focus();
 return;
 }
 const mealVal = (document.getElementById('cr-meal') || {}).value;
 const meal = ['s', 'o', 'k'].includes(mealVal) ? mealVal : 'o';
 const taste = (document.getElementById('cr-taste') || {}).value === 'sweet' ? 'sweet' : 'savory';
 const min = Math.max(1, Math.min(240, Math.round(Number((document.getElementById('cr-min') || {}).value) || 15)));
 const note = String((document.getElementById('cr-note') || {}).value || '').trim().slice(0, 300);
 const kcalRaw = parseDecimalAmount((document.getElementById('cr-kcal') || {}).value);
 const bRaw = parseDecimalAmount((document.getElementById('cr-b') || {}).value);
 const tRaw = parseDecimalAmount((document.getElementById('cr-t') || {}).value);
 const wRaw = parseDecimalAmount((document.getElementById('cr-w') || {}).value);
 const ingRaw = String((document.getElementById('cr-ing') || {}).value || '');
 const stepsRaw = String((document.getElementById('cr-steps') || {}).value || '');
 const ing = ingRaw.split('\n').map(line => line.trim()).filter(Boolean).map(line => {
 const m = line.match(/^(.+?)(?:\s*[:\-–—]\s*|\s+)(\d+(?:[.,]\d+)?)\s*(?:g|gr|gram(?:ów)?|ml)?$/i);
 if (!m) return null;
 const iname = m[1].trim().slice(0, 80);
 const g = Math.max(1, Math.round(parseDecimalAmount(m[2]) || 0));
 return (iname && g > 0) ? { name: iname, g, unit: `${g} g` } : null;
 }).filter(Boolean).slice(0, 30);
 const steps = stepsRaw.split('\n').map(s => s.trim()).filter(Boolean).slice(0, 20);
 const scaleNow = state.kcal === 2200 ? (KCAL_MULT[meal] || 1) : 1;
 const manualMacros = (Number.isFinite(kcalRaw) && kcalRaw > 0)
 ? {
 kcal: Math.round(kcalRaw / scaleNow),
 b: Number.isFinite(bRaw) && bRaw >= 0 ? Math.round((bRaw / scaleNow) * 10) / 10 : 0,
 t: Number.isFinite(tRaw) && tRaw >= 0 ? Math.round((tRaw / scaleNow) * 10) / 10 : 0,
 w: Number.isFinite(wRaw) && wRaw >= 0 ? Math.round((wRaw / scaleNow) * 10) / 10 : 0
 }
 : null;
 if (!manualMacros && !ing.length) {
 showToast('Podaj kcal albo przynajmniej jeden składnik (Nazwa: gramy)');
 return;
 }
 const created = sanitizeCustomRecipe({
 id: nextCustomRecipeId(),
 meal, taste, min, name, note, ing, steps, manualMacros, isCustom: true
 });
 if (!created) {
 showToast('Nie udało się zapisać przepisu');
 return;
 }
 state.customRecipes.push(created);
 syncCustomRecipesIntoRegistry();
 saveV13Extras();
 state.showCustomModal = false;
 render();
 const unlocked = (typeof PostepyApp !== 'undefined' && typeof PostepyApp.checkBadges === 'function')
 ? PostepyApp.checkBadges(false) : [];
 if (!unlocked.length) showToast(`Dodano własny przepis: ${created.name}`);
 return;
 }

 if (action === 'delete-custom-recipe') {
 const id = Number(btn.dataset.id);
 const idx = (state.customRecipes || []).findIndex(r => r && r.id === id);
 if (idx < 0) return;
 const removed = state.customRecipes[idx];
 const prevDays = state.days.map(d => ({ s: d.s, o: d.o, k: d.k }));
 const wasFav = state.favs.has(id);
 const wasHidden = state.hidden.has(id);
 const prevMeta = state.recipeMeta[id] ? { ...state.recipeMeta[id], tags: [...(state.recipeMeta[id].tags || [])] } : null;
 state.customRecipes.splice(idx, 1);
 state.days.forEach(d => { ['s', 'o', 'k'].forEach(m => { if (d[m] === id) d[m] = null; }); });
 state.favs.delete(id);
 state.hidden.delete(id);
 delete state.recipeMeta[id];
 syncCustomRecipesIntoRegistry();
 saveState();
 saveV13Extras();
 render();
 showToast(`Usunięto „${removed.name}”`, {
 actionLabel: 'Cofnij',
 duration: 6000,
 onAction: () => {
 state.customRecipes.push(removed);
 state.days = prevDays;
 if (wasFav) state.favs.add(id);
 if (wasHidden) state.hidden.add(id);
 if (prevMeta) state.recipeMeta[id] = prevMeta;
 syncCustomRecipesIntoRegistry();
 saveState();
 saveV13Extras();
 render();
 }
 });
 return;
 }

 if (action === 'rate-recipe') {
 const id = Number(btn.dataset.id);
 const rating = Math.max(1, Math.min(5, Math.round(Number(btn.dataset.rating) || 0)));
 if (!BY_ID.has(id)) return;
 const cur = getRecipeMeta(id);
 const nextRating = cur.rating === rating ? 0 : rating;
 if (nextRating === 0 && !cur.tags.length && !cur.note.trim()) delete state.recipeMeta[id];
 else state.recipeMeta[id] = { rating: nextRating, tags: [...cur.tags], note: cur.note };
 saveV13Extras();
 renderMain();
 if (typeof PostepyApp !== 'undefined' && typeof PostepyApp.checkBadges === 'function') PostepyApp.checkBadges(false);
 return;
 }

 if (action === 'toggle-recipe-tag') {
 const id = Number(btn.dataset.id);
 const tag = btn.dataset.tag;
 if (!BY_ID.has(id) || !QUICK_TAGS.includes(tag)) return;
 const cur = getRecipeMeta(id);
 const has = cur.tags.includes(tag);
 const nextTags = has ? cur.tags.filter(t => t !== tag) : [...cur.tags, tag];
 if (cur.rating === 0 && !nextTags.length && !cur.note.trim()) delete state.recipeMeta[id];
 else state.recipeMeta[id] = { rating: cur.rating, tags: nextTags, note: cur.note };
 saveV13Extras();
 renderMain();
 return;
 }

 if (action === 'toggle-recipe-note') {
 const id = Number(btn.dataset.id);
 if (!BY_ID.has(id)) return;
 state.openNoteId = state.openNoteId === id ? null : id;
 renderMain();
 if (state.openNoteId === id) {
 setTimeout(() => {
 const el = document.querySelector(`[data-recipe-note="${id}"]`);
 if (el) { el.focus(); try { el.setSelectionRange(el.value.length, el.value.length); } catch (_) {} }
 }, 20);
 }
 return;
 }

 if (action === 'share-recipe') {
 const id = Number(btn.dataset.id);
 const rec = BY_ID.get(id);
 if (rec) shareRecipe(rec);
 return;
 }

 if (action === 'meal-prep-next-day') {
 const meal = btn.dataset.meal;
 const id = Number(btn.dataset.id);
 const nextDay = state.activeDay + 1;
 if (!['s', 'o', 'k'].includes(meal) || !BY_ID.has(id) || nextDay > 2) return;
 const prevVal = state.days[nextDay][meal];
 state.days[nextDay][meal] = id;
 saveState();
 render();
 const nextLbl = relativeDayLabel(nextDay).toLowerCase();
 showToast(`Skopiowano ${MEAL_LABEL[meal].toLowerCase()} na ${nextLbl}`, {
 actionLabel: 'Cofnij',
 duration: 6000,
 onAction: () => {
 state.days[nextDay][meal] = prevVal;
 saveState();
 render();
 }
 });
 return;
 }

 if (action === 'smart-cook-now') {
 const id = Number(btn.dataset.id);
 if (!BY_ID.has(id)) return;
 state.cookingId = id;
 renderCookingBar();
 renderMain();
 requestWakeLockIfNeeded();
 return;
 }

 if (action === 'toggle-cooking') {
 const id = Number(btn.dataset.id);
 state.cookingId = state.cookingId === id ? null : id;
 renderCookingBar();
 renderMain();
 requestWakeLockIfNeeded();
 return;
 }

 if (action === 'close-cooking') {
 state.cookingId = null;
 renderCookingBar();
 renderMain();
 requestWakeLockIfNeeded();
 return;
 }

 if (action === 'toggle-cook-ing') {
 const k = btn.dataset.ingKey;
 if (!k) return;
 if (state.cookingCheckedIngs.has(k)) state.cookingCheckedIngs.delete(k);
 else state.cookingCheckedIngs.add(k);
 saveState();
 renderCookingBar();
 return;
 }

 if (action === 'toggle-step') {
 const sk = btn.dataset.stepKey;
 if (!sk) return;
 if (state.doneSteps.has(sk)) state.doneSteps.delete(sk);
 else state.doneSteps.add(sk);
 saveState();
 renderCookingBar();
 renderMain();
 return;
 }

 if (action === 'start-timer') {
 const sec = Number(btn.dataset.sec) || 60;
 const lbl = btn.dataset.label || 'Minutnik';
 startKitchenTimer(sec, lbl);
 showToast(`Start minutnika: ${fmtClock(sec)}`);
 return;
 }

 if (action === 'toggle-timer-pause') {
 if (state.timer.done) return;
 if (state.timer.running) {
 const rem = state.timer.endTime
 ? Math.max(1, Math.ceil((state.timer.endTime - Date.now()) / 1000))
 : Math.max(1, state.timer.remSec);
 state.timer.remSec = rem;
 state.timer.endTime = null;
 state.timer.running = false;
 clearInterval(kitchenTimerInterval);
 kitchenTimerInterval = null;
 unlockIosAudioAndKeepAlive(false);
 } else {
 const rem = Math.max(1, Number(state.timer.remSec) || 60);
 state.timer.remSec = rem;
 state.timer.endTime = Date.now() + rem * 1000;
 state.timer.running = true;
 unlockIosAudioAndKeepAlive(true);
 ensureKitchenTimerLoop();
 }
 saveState();
 renderFloatingBar();
 requestWakeLockIfNeeded();
 return;
 }

 if (action === 'add-timer-min') {
 if (state.timer.done) return;
 state.timer.totalSec = (Number(state.timer.totalSec) || 0) + 60;
 if (state.timer.running && state.timer.endTime) {
 state.timer.endTime += 60000;
 state.timer.remSec = Math.max(1, Math.ceil((state.timer.endTime - Date.now()) / 1000));
 } else {
 state.timer.remSec = (Number(state.timer.remSec) || 0) + 60;
 }
 saveState();
 renderFloatingBar();
 showToast('Dodano +1 min');
 return;
 }

 if (action === 'repeat-timer') {
 const sec = Math.max(1, Number(state.timer.totalSec) || 60);
 startKitchenTimer(sec, state.timer.label || 'Minutnik');
 showToast(`Powtórzono minutnik: ${fmtClock(sec)}`);
 return;
 }

 if (action === 'dismiss-timer') {
 clearInterval(kitchenTimerInterval);
 kitchenTimerInterval = null;
 stopKitchenAlarmLoop();
 unlockIosAudioAndKeepAlive(false);
 state.timer = { label: '', totalSec: 0, remSec: 0, endTime: null, running: false, done: false };
 saveState();
 renderFloatingBar();
 requestWakeLockIfNeeded();
 return;
 }

 if (action === 'toggle-swap') {
 const key = btn.dataset.swapKey;
 state.openSwap = state.openSwap === key ? null : key;
 renderMain();
 return;
 }

 if (action === 'pick-swap') {
 const key = btn.dataset.swapKey;
 const val = btn.dataset.swapName;
 if (key) {
 if (!val) state.swaps.delete(key);
 else state.swaps.set(key, val);
 state.openSwap = null;
 saveSwaps();
 renderTabs();
 renderCookingBar();
 renderMain();
 showToast(val ? `Zamieniono na: ${val}` : 'Przywrócono oryginalny składnik');
 }
 return;
 }

 if (action === 'set-filter') {
 const f = btn.dataset.filter;
 if (['all', 'sweet', 'savory'].includes(f)) {
 state.filter = f;
 saveState();
 renderMain();
 }
 return;
 }

 if (action === 'set-pref-filter') {
 const p = btn.dataset.pref;
 if (['all', 'fast10', 'fast15', 'noRawMeat'].includes(p)) {
 state.prefFilter = p;
 renderMain();
 }
 return;
 }

 if (action === 'toggle-high-protein') {
 state.highProteinOnly = !state.highProteinOnly;
 renderMain();
 return;
 }

 if (action === 'toggle-high-satiety') {
 state.highSatietyOnly = !state.highSatietyOnly;
 renderMain();
 return;
 }

 if (action === 'toggle-recipe-tag-filter') {
 const tag = btn.dataset.tag;
 if (tag === 'Hit' || tag === 'Na szybko') {
 state.recipeTagFilter = state.recipeTagFilter === tag ? '' : tag;
 renderMain();
 }
 return;
 }

 if (action === 'filter-today-limit') {
 const rem = getTodayRemainingKcal();
 if (state.tab === 'roll') clearRollTimers();
 if (!['all', 's', 'o', 'k', 'favs'].includes(state.tab)) state.tab = 'all';
 state.fitTodayLimit = true;
 state.showSettingsModal = false;
 state.showCustomModal = false;
 state.showOnboarding = false;
 render();
 if (rem !== null && rem > 0) showToast(`Filtr: przepisy do ${rem} kcal (wg sytości)`);
 else showToast('Dzisiejszy limit kalorii jest już wykorzystany');
 return;
 }

 if (action === 'clear-today-limit') {
 state.fitTodayLimit = false;
 render();
 return;
 }

 if (action === 'toggle-light-recipe') {
 const id = Number(btn.dataset.id);
 const rec = BY_ID.get(id);
 if (!rec) return;
 if (!state.lightRecipes) state.lightRecipes = new Set();
 const turningOn = !state.lightRecipes.has(id);
 if (turningOn) state.lightRecipes.add(id);
 else state.lightRecipes.delete(id);
 saveV13Extras();
 const saved = recipeLightSavings(rec);
 if (state.fitTodayLimit && document.getElementById('recipe-results')) {
 renderSearchResults(['recipe-results']);
 } else if (state.tab === 'picked' || state.tab === 'roll' || state.tab === 'shared') {
 renderHeader();
 renderMain();
 } else {
 const cardEl = document.querySelector(`article[data-recipe-card="${id}"]`);
 if (cardEl && cardEl.parentNode) {
 const tmp = document.createElement('div');
 tmp.innerHTML = renderRecipeBreakdown(rec, { collapsible: Boolean(state.compactCards) }).trim();
 const fresh = tmp.firstElementChild;
 if (fresh) cardEl.parentNode.replaceChild(fresh, cardEl);
 } else {
 renderMain();
 }
 renderHeader();
 }
 renderTabs();
 showToast(turningOn ? `🪶 Wersja Light (−${saved} kcal)` : 'Przywrócono oryginalną wersję przepisu');
 return;
 }

 if (action === 'quick-search') {
 const q = btn.dataset.q || '';
 state.search = state.search.toLowerCase() === q.toLowerCase() ? '' : q;
 renderMain();
 return;
 }

 if (action === 'clear-search') {
 state.search = '';
 renderMain();
 const inp = document.getElementById('recipe-search-input');
 if (inp) { try { inp.focus(); } catch (_) {} }
 return;
 }

 if (action === 'toggle-bought') {
 const sk = btn.dataset.shopKey;
 if (!sk) return;
 if (state.bought.has(sk)) state.bought.delete(sk);
 else state.bought.add(sk);
 saveState();
 renderMain();
 return;
 }

 if (action === 'move-bought-to-home') {
 const items = buildShoppingList();
 let moved = 0;
 items.forEach(it => {
 if (state.bought.has(it.key)) {
 if (!state.home.has(it.homeKey)) moved++;
 state.home.add(it.homeKey);
 }
 });
 invalidateHomeShopCount();
 saveState();
 renderTabs();
 renderBottomNav();
 renderMain();
 showToast(moved > 0 ? `Dodano ${moved} kupionych do „W domu”` : 'Kupione produkty są już w „W domu”');
 return;
 }

 if (action === 'move-homeshop-bought-to-home') {
 const items = buildHomeShoppingItems();
 let moved = 0;
 items.forEach(it => {
 if (state.homeShopBought.has(it.key)) {
 if (!state.home.has(it.homeKey)) moved++;
 state.home.add(it.homeKey);
 state.homeShopBought.delete(it.key);
 }
 });
 invalidateHomeShopCount();
 saveState();
 saveHomeShopBought();
 renderTabs();
 renderBottomNav();
 renderMain();
 showToast(moved > 0 ? `Dodano ${moved} kupionych do „W domu”` : 'Kupione produkty są już w „W domu”');
 return;
 }

 if (action === 'toggle-separate-home') {
 state.separateHomeShop = !state.separateHomeShop;
 saveState();
 renderMain();
 return;
 }

 if (action === 'clear-bought') {
 const prevBought = Array.from(state.bought);
 state.bought.clear();
 saveState();
 renderMain();
 showToast('Odznaczono kupione produkty', {
 actionLabel: 'Cofnij',
 onAction: () => {
 state.bought = new Set(prevBought);
 saveState();
 renderMain();
 showToast('Przywrócono zaznaczone produkty');
 }
 });
 return;
 }

 if (action === 'copy-shop') {
 const items = buildShoppingList();
 const visible = state.separateHomeShop ? items.filter(it => !state.home.has(it.homeKey)) : items;
 copyToClipboard(formatShopText(visible), 'Skopiowano listę zakupów');
 return;
 }

 if (action === 'copy-jm1') {
 copyToClipboard(encodeBackupCode(), 'Skopiowano kod kopii JM2');
 return;
 }

 if (action === 'import-jm1') {
 const inp = document.getElementById('jm1-code-input');
 const val = inp ? inp.value : '';
 if (applyBackupCode(val)) {
 render();
 }
 return;
 }

 if (action === 'export-json') {
 flushPendingSaves();
 exportJsonBackup();
 return;
 }

 if (action === 'toggle-home-staples') {
 const allOn = HOME_STAPLES.every(k => state.home.has(k));
 if (allOn) {
 HOME_STAPLES.forEach(k => { state.home.delete(k); delete state.stock[k]; });
 showToast('Usunięto podstawy z „W domu”');
 } else {
 HOME_STAPLES.forEach(k => state.home.add(k));
 showToast('Dodano podstawy do „W domu”');
 }
 saveState();
 renderTabs();
 renderBottomNav();
 renderMain();
 return;
 }

 if (action === 'toggle-stock-card') {
 try { localStorage.setItem('jadlospis_stock_open', stockCardOpen() ? '0' : '1'); } catch (_) {}
 renderMain();
 return;
 }

 if (action === 'scan-open') {
 openBarcodeScanner();
 return;
 }

 if (action === 'receipt-paste-open') {
 state.receiptPaste = true;
 renderMain();
 const ta = document.getElementById('receipt-paste-input');
 if (ta) { try { ta.focus(); } catch (_) {} }
 return;
 }
 if (action === 'receipt-paste-close') {
 state.receiptPaste = false;
 state.receiptPasteText = '';
 renderMain();
 return;
 }
 if (action === 'receipt-parse-text') {
 const ta = document.getElementById('receipt-paste-input');
 const lines = parseReceiptText(ta ? ta.value : '');
 if (!lines.length) { showToast('Nie znaleziono pozycji w tekście paragonu'); return; }
 state.receiptPaste = false;
 state.receiptPasteText = '';
 finishReceiptImport(lines, ['wklejony tekst'], 0);
 return;
 }
 if (action === 'receipt-toggle') {
 const it = state.receiptDraft && state.receiptDraft.items[Number(btn.dataset.i)];
 if (it && it.key) { it.checked = !it.checked; renderMain(); }
 return;
 }
 if (action === 'receipt-cancel') {
 state.receiptDraft = null;
 renderMain();
 return;
 }
 if (action === 'receipt-add') {
 applyReceiptDraft();
 return;
 }

 if (action === 'clear-home') {
 const prevHome = new Set(state.home);
 const prevStock = Object.assign({}, state.stock);
 state.home.clear();
 state.stock = {};
 saveState();
 renderTabs();
 renderBottomNav();
 renderMain();
 showToast('Wyczyszczono listę „W domu”', {
 actionLabel: 'Cofnij',
 onAction: () => {
 state.home = prevHome;
 state.stock = prevStock;
 saveState();
 renderTabs();
 renderBottomNav();
 renderMain();
 showToast('Przywrócono listę „W domu”');
 }
 });
 return;
 }

 if (action === 'clear-home-query') {
 state.homeQuery = '';
 renderMain();
 return;
 }

 if (action === 'toggle-home-key') {
 const hk = btn.dataset.homeKey;
 if (!hk) return;
 if (state.home.has(hk)) { state.home.delete(hk); delete state.stock[hk]; }
 else state.home.add(hk);
 invalidateHomeShopCount();
 saveState();
 renderTabs();
 renderBottomNav();
 renderMain();
 return;
 }

 if (action === 'load-more-home') {
 state.homeLimit += 24;
 renderMain();
 return;
 }

 if (action === 'toggle-home-recipe') {
 const id = Number(btn.dataset.id);
 if (state.homeExpanded.has(id)) state.homeExpanded.delete(id);
 else state.homeExpanded.add(id);
 renderMain();
 return;
 }

 if (action === 'home-pick-swap') {
 const swapKey = btn.dataset.swapKey;
 const swapName = btn.dataset.swapName;
 if (swapKey && swapName) {
 state.swaps.set(swapKey, swapName);
 saveSwaps();
 renderTabs();
 renderCookingBar();
 renderMain();
 showToast(`Zastosowano zamiennik: ${swapName}`);
 }
 return;
 }

 if (action === 'send-missing-to-homeshop') {
 const id = Number(btn.dataset.id);
 const rec = BY_ID.get(id);
 if (!rec) return;
 const missing = resolvedIngredients(rec)
 .filter(r => !state.home.has(r.homeKey))
 .map(r => r.homeKey);
 if (missing.length) {
 state.homeShop.set(id, missing);
 saveHomeShop();
 renderTabs();
 renderMain();
 showToast(`Dodano ${missing.length} braków do Listy zakupów`);
 }
 return;
 }

 if (action === 'add-single-missing-to-homeshop') {
 const id = Number(btn.dataset.id);
 const hk = btn.dataset.homeKey;
 const rec = BY_ID.get(id);
 if (!rec || !hk) return;
 const current = Array.isArray(state.homeShop.get(id)) ? [...state.homeShop.get(id)] : [];
 if (current.includes(hk)) {
 const next = current.filter(x => x !== hk);
 if (next.length) state.homeShop.set(id, next);
 else state.homeShop.delete(id);
 saveHomeShop();
 renderTabs();
 renderMain();
 showToast(`Usunięto z Listy zakupów: ${prettyHomeLabel(hk)}`);
 } else {
 current.push(hk);
 state.homeShop.set(id, current);
 saveHomeShop();
 renderTabs();
 renderMain();
 showToast(`Dodano do Listy zakupów: ${prettyHomeLabel(hk)}`);
 }
 return;
 }

 if (action === 'toggle-homeshop-bought') {
 const sk = btn.dataset.shopKey;
 if (!sk) return;
 if (state.homeShopBought.has(sk)) state.homeShopBought.delete(sk);
 else state.homeShopBought.add(sk);
 saveHomeShopBought();
 renderMain();
 return;
 }

 if (action === 'clear-homeshop') {
 const prevShop = new Map(Array.from(state.homeShop.entries()).map(([k, v]) => [k, v.slice()]));
 const prevBought = new Set(state.homeShopBought);
 state.homeShop.clear();
 state.homeShopBought.clear();
 saveHomeShop();
 saveHomeShopBought();
 renderTabs();
 renderMain();
 showToast('Wyczyszczono listę zakupów z domu', {
 actionLabel: 'Cofnij',
 onAction: () => {
 state.homeShop = prevShop;
 state.homeShopBought = prevBought;
 saveHomeShop();
 saveHomeShopBought();
 renderTabs();
 renderMain();
 showToast('Przywrócono listę zakupów z domu');
 }
 });
 return;
 }

 if (action === 'copy-text') {
 copyToClipboard(btn.dataset.copy || '', 'Skopiowano');
 return;
 }

 if (action === 'toggle-roll-sound') {
 state.roll.sound = !state.roll.sound;
 if (state.roll.sound) primeIosAudioOnce(true);
 renderMain();
 return;
 }

 if (action === 'test-sound') {
 primeIosAudioOnce(true);
 playStopChord({ force: true });
 showToast('🔊 Test dźwięku — jeśli cisza, sprawdź głośność multimediów i tryb cichy na iPhone', { duration: 4000 });
 return;
 }

 if (action === 'set-roll-taste-s') {
 const t = btn.dataset.taste;
 if (['any', 'sweet', 'savory'].includes(t)) {
 state.roll.tasteS = t;
 if (!state.roll.lockS) {
 state.roll.preview.s = pickRandomFromMeal('s', state.roll.preview.s);
 }
 renderMain();
 }
 return;
 }

 if (action === 'set-roll-max-min') {
 const mins = Number(btn.dataset.mins) || 0;
 state.roll.maxMin = mins;
 if (!state.roll.useHome) ensureRollPreview();
 renderMain();
 return;
 }

 if (action === 'toggle-roll-no-meat') {
 state.roll.noRawMeat = !state.roll.noRawMeat;
 if (!state.roll.useHome) ensureRollPreview();
 renderMain();
 return;
 }

 if (action === 'toggle-roll-only-fav') {
 state.roll.onlyFav = !state.roll.onlyFav;
 if (!state.roll.useHome) ensureRollPreview();
 renderMain();
 return;
 }

 if (action === 'toggle-roll-exclude-needs-work') {
 state.roll.excludeNeedsWork = !state.roll.excludeNeedsWork;
 refreshUnlockedRollPreview();
 renderMain();
 showToast(state.roll.excludeNeedsWork ? 'Wykluczono dania „Do poprawy” z losowania' : 'Dania „Do poprawy” znów biorą udział w losowaniu');
 return;
 }

 if (action === 'set-roll-tag-filter') {
 const tag = btn.dataset.tag || '';
 if (tag === '' || tag === 'Hit' || tag === 'Na szybko') {
 state.roll.tagFilter = (tag && state.roll.tagFilter === tag) ? '' : tag;
 refreshUnlockedRollPreview();
 renderMain();
 if (state.roll.tagFilter) {
 const missingMeals = ['s', 'o', 'k'].some(m => !RECIPES.some(r => r.meal === m && !state.hidden.has(r.id) && (!state.roll.excludeNeedsWork || !getRecipeMeta(r.id).tags.includes('Do poprawy')) && getRecipeMeta(r.id).tags.includes(state.roll.tagFilter)));
 if (missingMeals) {
 showToast(`Tag „${state.roll.tagFilter}”: brak dla części posiłków — pokazuję pozostałe`, { duration: 3000 });
 }
 }
 }
 return;
 }

 if (action === 'toggle-roll-use-home') {
 if (state.home.size === 0) {
 showToast('Najpierw zaznacz składniki w „W domu”');
 return;
 }
 state.roll.useHome = !state.roll.useHome;
 if (state.roll.useHome) {
 ensureRollPreview();
 const hasAny = ['s', 'o', 'k'].some(m => Boolean(state.roll.preview[m]));
 if (!hasAny && state.roll.homeMaxMissing === 0) {
 state.roll.homeMaxMissing = 1;
 ensureRollPreview();
 showToast('Włączono „W domu” (+1 brak — brak pełnych zestawów 100%)');
 } else {
 showToast('Filtr „W domu” włączony');
 }
 }
 renderMain();
 return;
 }

 if (action === 'toggle-roll-home-missing') {
 state.roll.homeMaxMissing = state.roll.homeMaxMissing === 1 ? 0 : 1;
 ensureRollPreview();
 renderMain();
 showToast(state.roll.homeMaxMissing === 1 ? 'Tolerancja: max 1 brakujący składnik' : 'Tylko 100% składników w domu');
 return;
 }

 if (action === 'smart-roll-from-home') {
 smartRollFromHome();
 return;
 }

 if (action === 'toggle-lock') {
 const lk = btn.dataset.lockKey;
 if (['lockS', 'lockO', 'lockK'].includes(lk)) {
 clearRollTimers();
 state.roll[lk] = !state.roll[lk];
 renderMain();
 }
 return;
 }

 if (action === 'reroll-slot') {
 const meal = btn.dataset.meal;
 if (!['s', 'o', 'k'].includes(meal)) return;
 if (state.roll.spinning && state.roll.spinning[meal]) return;
 const pool = candidatePool(meal);
 if (!pool.length) {
 state.roll.preview[meal] = null;
 finalizeSlotReelDom(meal, null);
 updateRollTotalsBar();
 return;
 }
 const nextId = pickRandomFromMeal(meal, state.roll.preview[meal]);
 const pitches = { s: 349.23, o: 392.0, k: 440.0 };
 const stopNotes = { s: 523.25, o: 587.33, k: 659.25 };
 animateSlotReel(meal, nextId, 780, {
 pitch: pitches[meal],
 stopNote: stopNotes[meal]
 });
 return;
 }

 if (action === 'roll-all') {
 if (!state.roll.running) startCascadeRoll();
 return;
 }

 if (action === 'accept-roll-all') {
 const dayPlan = currentDayPlan();
 let added = 0;
 ['s', 'o', 'k'].forEach(meal => {
 const id = state.roll.preview[meal];
 if (id && BY_ID.has(id)) {
 dayPlan[meal] = id;
 added++;
 }
 });
 saveState();
 renderHeader();
 renderTabs();
 renderBottomNav();
 renderMain();
 showToast(added > 0 ? `Zapisano ${added} posiłki w planie: ${relativeDayLabel(state.activeDay)}` : 'Brak wylosowanych dań do zapisania');
 return;
 }

 if (action === 'set-shared-meal-filter') {
 state.sharedMealFilter = btn.dataset.meal || 'picked';
 renderMain();
 return;
 }

 }

 function bindEvents() {
 document.addEventListener('click', (e) => {
 const btn = e.target.closest('[data-action]');
 if (!btn) return;
 handleActionClick(btn, e);
 });

 document.addEventListener('input', (e) => {
 const target = e.target;
 if (!target) return;

 if (target.id === 'recipe-search-input') {
 state.search = target.value;
 scheduleSearchRender(['recipe-results', 'recipe-count', 'recipe-clear-slot', 'recipe-quick-chips']);
 return;
 }

 if (target.id === 'home-search-input') {
 state.homeQuery = target.value;
 scheduleSearchRender(['home-depts-results', 'home-clear-slot']);
 return;
 }

 if (target.id === 'shared-search-input') {
 state.sharedSearch = target.value;
 scheduleSearchRender(['shared-results']);
 return;
 }

 if (target.dataset && target.dataset.stockInput !== undefined) {
 const k = target.dataset.stockInput;
 const v = parseDecimalAmount(target.value);
 if (Number.isFinite(v) && v > 0) state.stock[k] = v;
 else if (String(target.value || '').trim() === '' || v === 0) delete state.stock[k];
 scheduleSaveStateDebounced();
 return;
 }

 if (target.dataset && target.dataset.receiptGrams !== undefined && state.receiptDraft) {
 const it = state.receiptDraft.items[Number(target.dataset.receiptGrams)];
 if (it) {
 const v = parseDecimalAmount(target.value);
 it.grams = Number.isFinite(v) && v > 0 ? v : 0;
 it.gEdited = true;
 }
 return;
 }

 if (target.dataset && target.dataset.recipeNote !== undefined) {
 const id = Number(target.dataset.recipeNote);
 if (!BY_ID.has(id)) return;
 const cur = getRecipeMeta(id);
 const note = String(target.value || '').slice(0, 400);
 const hadNote = Boolean(cur.note.trim());
 if (cur.rating === 0 && !cur.tags.length && !note.trim()) delete state.recipeMeta[id];
 else state.recipeMeta[id] = { rating: cur.rating, tags: [...cur.tags], note };
 scheduleSaveV13Debounced();
 if (!hadNote && note.trim() && typeof PostepyApp !== 'undefined' && typeof PostepyApp.checkBadges === 'function') {
 PostepyApp.checkBadges(false);
 }
 return;
 }

 });

 document.addEventListener('change', (e) => {
 const target = e.target;
 if (target && target.id === 'receipt-image-input' && target.files && target.files[0]) {
 const f = target.files[0];
 try { target.value = ''; } catch (_) {}
 handleReceiptImage(f);
 return;
 }
 if (target && target.id === 'receipt-file-input' && target.files && target.files.length) {
 handleReceiptFiles(target.files);
 try { target.value = ''; } catch (_) {}
 return;
 }
 if (target && target.dataset && target.dataset.receiptSelect !== undefined && state.receiptDraft) {
 const it = state.receiptDraft.items[Number(target.dataset.receiptSelect)];
 if (it) {
 it.key = target.value || null;
 it.checked = Boolean(it.key);
 it.manual = true;
 if (!it.gEdited) it.grams = estimateReceiptGrams(it);
 renderMain();
 }
 return;
 }
 if (target && target.dataset && target.dataset.receiptGrams !== undefined && state.receiptDraft) {
 const it = state.receiptDraft.items[Number(target.dataset.receiptGrams)];
 if (it) {
 const v = parseDecimalAmount(target.value);
 it.grams = Number.isFinite(v) && v > 0 ? v : 0;
 it.gEdited = true;
 }
 return;
 }
 if (target && target.dataset && target.dataset.stockInput !== undefined) {
 const k = target.dataset.stockInput;
 const v = parseDecimalAmount(target.value);
 if (Number.isFinite(v) && v > 0) {
 state.stock[k] = v;
 target.value = String(v);
 } else {
 delete state.stock[k];
 }
 saveState();
 const active = document.activeElement;
 if (!active || !active.dataset || active.dataset.stockInput === undefined) {
 renderMain();
 }
 return;
 }
 if (target && target.id === 'import-json-input' && target.files && target.files[0]) {
 const file = target.files[0];
 const reader = new FileReader();
 reader.onload = () => {
 try {
 const raw = String(reader.result || '');
 const parsed = JSON.parse(raw);
 const restoreExtras = () => {
 const incAliases = (parsed && parsed.receiptAliases && typeof parsed.receiptAliases === 'object')
  ? parsed.receiptAliases
  : (parsed && parsed.state && (parsed.state.receiptAliases || parsed.state.ra));
 if (incAliases && typeof incAliases === 'object') {
  saveReceiptAliases(Object.assign({}, loadReceiptAliases(), incAliases));
 }
 const incEan = (parsed && parsed.eanMap && typeof parsed.eanMap === 'object')
  ? parsed.eanMap
  : (parsed && parsed.state && parsed.state.eanMap);
 if (incEan && typeof incEan === 'object') {
  saveEanMap(Object.assign({}, loadEanMap(), incEan));
 }
 const incPostepy = (parsed && parsed.postepy && typeof parsed.postepy === 'object')
  ? parsed.postepy
  : (parsed && parsed.state && parsed.state.postepy);
 if (incPostepy && typeof PostepyApp !== 'undefined' && typeof PostepyApp.loadData === 'function') {
  PostepyApp.loadData(incPostepy);
 }
 const incV13 = (parsed && parsed.v13 && typeof parsed.v13 === 'object') ? parsed.v13 : null;
 if (incV13) {
  if (incV13.theme === 'light' || incV13.theme === 'dark') applyTheme(incV13.theme);
  if (typeof incV13.onboardingDone === 'boolean') {
   state.onboardingDone = incV13.onboardingDone;
   if (incV13.onboardingDone) state.showOnboarding = false;
  }
  if (['rating', 'satiety', 'default'].includes(incV13.sortMode)) state.sortMode = incV13.sortMode;
  if (typeof incV13.compactCards === 'boolean') state.compactCards = incV13.compactCards;
  if (Array.isArray(incV13.lightRecipes)) {
   state.lightRecipes = new Set(incV13.lightRecipes.map(Number).filter(n => Number.isFinite(n) && n > 0));
  }
  if (incV13.recipeMeta && typeof incV13.recipeMeta === 'object') {
   state.recipeMeta = sanitizeRecipeMeta(incV13.recipeMeta);
  }
  if (Array.isArray(incV13.customRecipes)) {
   state.customRecipes = incV13.customRecipes.map(sanitizeCustomRecipe).filter(Boolean);
   syncCustomRecipesIntoRegistry();
  }
  saveV13Extras();
 }
 if (typeof parsed?.state?.separateHomeShop === 'boolean') {
  state.separateHomeShop = parsed.state.separateHomeShop;
 }
 if (parsed && parsed.exportedAt) markBackupDone(parsed.exportedAt);
 else markBackupDone();
 };
 if (parsed && typeof parsed.code === 'string' && applyBackupCode(parsed.code, { silent: true })) {
 restoreExtras();
 if (parsed.state && Array.isArray(parsed.state.favs)) {
 state.favs = new Set(parsed.state.favs.map(Number).filter(n => BY_ID.has(n)));
 }
 if (parsed.state && Array.isArray(parsed.state.hidden)) {
 state.hidden = new Set(parsed.state.hidden.map(Number).filter(n => BY_ID.has(n)));
 }
 saveState();
 render();
 showToast('Wczytano pełną kopię z pliku .json');
 return;
 }
 if (parsed && parsed.state && typeof parsed.state === 'object') {
 const st = parsed.state;
 restoreExtras();
 state.kcal = st.kcal === 2200 ? 2200 : 1600;
 state.portions = st.portions === 'shared' ? 'shared' : (Number(st.portions) === 2 ? 2 : 1);
 if (['all', 'sweet', 'savory'].includes(st.filter)) state.filter = st.filter;
 if (typeof st.separateHomeShop === 'boolean') state.separateHomeShop = st.separateHomeShop;
 if (Array.isArray(st.days) && st.days.length) {
 state.days = [0, 1, 2].map(i => sanitizeDayObj(st.days[i]));
 }
 if ([0, 1, 2].includes(Number(st.activeDay))) state.activeDay = Number(st.activeDay);
 state.daysAnchorDate = /^\d{4}-\d{2}-\d{2}$/.test(String(st.daysAnchorDate || '')) ? st.daysAnchorDate : '';
 state.home = new Set(Array.isArray(st.home) ? st.home : []);
 state.stock = sanitizeStock(st.sk || st.stock);
 state.bought = new Set(Array.isArray(st.bought) ? st.bought : []);
 state.favs = new Set(Array.isArray(st.favs) ? st.favs.map(Number).filter(n => BY_ID.has(n)) : []);
 state.hidden = new Set(Array.isArray(st.hidden) ? st.hidden.map(Number).filter(n => BY_ID.has(n)) : []);
 state.swaps.clear();
 if (st.swaps && typeof st.swaps === 'object') {
 Object.entries(st.swaps).forEach(([k, v]) => {
 if (typeof v === 'string' && v) state.swaps.set(k, v);
 });
 }
 state.homeShop.clear();
 if (st.homeShop && typeof st.homeShop === 'object') {
 Object.entries(st.homeShop).forEach(([k, v]) => {
 const id = Number(k);
 if (BY_ID.has(id) && Array.isArray(v)) state.homeShop.set(id, v);
 });
 }
 invalidateHomeShopCount();
 state.homeShopBought = new Set(Array.isArray(st.homeShopBought) ? st.homeShopBought : []);
 saveState();
 saveSwaps();
 saveHomeShop();
 saveHomeShopBought();
 render();
 showToast('Wczytano pełny stan z pliku .json');
 return;
 }
 showToast('Nie rozpoznano formatu pliku');
 } catch (_) {
 showToast('Błąd odczytu pliku .json');
 }
 };
 reader.readAsText(file, 'utf-8');
 target.value = '';
 }
 });

 document.addEventListener('keydown', (e) => {
 if (e.key === 'Escape' && state.showSettingsModal) {
 state.showSettingsModal = false;
 renderHeader();
 renderV13Modals();
 return;
 }
 if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.getAttribute && e.target.getAttribute('role') === 'button' && e.target.dataset && e.target.dataset.action === 'toggle-card-expand') {
 e.preventDefault();
 handleActionClick(e.target, e);
 return;
 }
 if (e.key === 'Enter' && e.target && e.target.id === 'jm1-code-input') {
 e.preventDefault();
 if (applyBackupCode(e.target.value)) {
 render();
 }
 }
 });

 const onAppWakeOrInteract = () => {
 checkCalendarRollover();
 syncKitchenTimer();
 if (audioCtxFallback && (audioCtxFallback.state === 'suspended' || audioCtxFallback.state === 'interrupted')) {
 ensureAudioContextRunning();
 }
 if (state.timer && state.timer.running) {
 unlockIosAudioAndKeepAlive(true);
 }
 if (!document.hidden) {
 requestWakeLockIfNeeded();
 }
 };

 document.addEventListener('visibilitychange', () => {
 if (document.hidden) flushPendingSaves();
 onAppWakeOrInteract();
 });
 document.addEventListener('focusout', (e) => {
 const t = e.target;
 if (t && t.dataset && (t.dataset.stockInput !== undefined || t.dataset.recipeNote !== undefined)) {
 flushPendingSaves();
 }
 });
 window.addEventListener('pagehide', flushPendingSaves);
 window.addEventListener('pageshow', onAppWakeOrInteract);
 window.addEventListener('focus', onAppWakeOrInteract);
 document.addEventListener('pointerdown', () => {
 primeIosAudioOnce(false);
 if (state.timer && state.timer.running) unlockIosAudioAndKeepAlive(true);
 }, { capture: true, passive: true });
 document.addEventListener('touchstart', () => {
 primeIosAudioOnce(false);
 if (state.timer && state.timer.running) unlockIosAudioAndKeepAlive(true);
 }, { capture: true, passive: true });
 document.addEventListener('touchend', () => {
 if (state.timer && state.timer.running) {
 unlockIosAudioAndKeepAlive(true);
 }
 }, { passive: true });
 }

 function init() { setupIosPwaMeta(); registerServiceWorker(); requestPersistentStorage(); loadV13Extras(); loadState(); ['jadlospis_stan', 'jadlospis_zamienniki', 'jadlospis_lista_dom', 'jadlospis_lista_dom_kupione'].forEach(clearLegacyCookies);
 loadSwaps();
 loadHomeShop();
 loadHomeShopBought();
 const rolledOnLoad = syncDaysWithCalendar();
 if (typeof PostepyApp !== 'undefined') PostepyApp.adoptKcalIfNew();
 bindEvents();
 render();
 if (rolledOnLoad) showToast('Nowy dzień — plan przesunięty: Jutro → Dzisiaj');
 setInterval(checkCalendarRollover, 60000);
 }

const PostepyApp = (() => {
  const STORAGE_KEY = 'jadlospis_postepy_v1';
  const TOTAL_RECIPES = typeof RECIPES !== 'undefined' && Array.isArray(RECIPES) ? RECIPES.length : 117;
  const AVG_TAKEOUT_SAVING_PLN = 24;
  const TOP_EMPTY = '<li class="pr-muted">Odhaczaj posiłki w jadłospisie, aby zbudować ranking.</li>';

  let stateP = {
    settings: { startWeight: null, goalWeight: null, targetKcal: 1600, customKcal: false, targetProtein: null },
    weights: [],
    days: {},
    recentManual: [],
    frozenDays: [],
    unlockedBadges: null,
    range: 14
  };
  // Stan widoku (nie jest zapisywany): wybrany dzień i miesiąc w kalendarzu
  const ui = { sel: '', month: '', lastToday: '' };

  const $ = id => document.getElementById(id);
  const todayISO = () => localDateISO();
  const addDays = (iso, n) => { const d = isoToLocalDate(iso); d.setDate(d.getDate() + n); return localDateISO(d); };
  const daysBetween = (a, b) => Math.round((isoToLocalDate(b) - isoToLocalDate(a)) / 86400000);
  const fmtLong = iso => capFirst(formatDatePL(iso));
  const fmtShort = iso => formatDatePL(iso, { day: 'numeric', month: 'short' });
  const targetKcal = () => Number(stateP.settings.targetKcal) || 1600;
  const targetProtein = () => { const v = Number(stateP.settings.targetProtein); return v > 0 ? Math.round(v) : 0; };
  const toast = (msg, opts) => { if (typeof showToast === 'function') showToast(msg, opts); };
  function sanitizeRecentManual(arr) {
    if (!Array.isArray(arr)) return [];
    const seen = new Set();
    const out = [];
    for (const item of arr) {
      if (!item || typeof item !== 'object') continue;
      const kcal = Math.round(Number(item.kcal) || 0);
      if (!(kcal > 0 && kcal <= 5000)) continue;
      const name = String(item.name || '').trim().slice(0, 60) || 'Wpis ręczny';
      const sig = `${name.toLowerCase()}|${kcal}`;
      if (seen.has(sig)) continue;
      seen.add(sig);
      const r1 = v => { const n = Number(v); return Number.isFinite(n) && n >= 0 && n <= 1000 ? Math.round(n * 10) / 10 : 0; };
      out.push({ name, kcal, p: r1(item.p), f: r1(item.f), c: r1(item.c) });
      if (out.length >= 6) break;
    }
    return out;
  }
  function sanitizeFrozenDays(arr) {
    if (!Array.isArray(arr)) return [];
    const seen = new Set();
    arr.forEach(d => {
      const s = String(d || '');
      if (/^\d{4}-\d{2}-\d{2}$/.test(s)) seen.add(s);
    });
    return Array.from(seen).sort();
  }
  function isFrozen(iso) {
    return Array.isArray(stateP.frozenDays) && stateP.frozenDays.includes(iso);
  }
  function canFreeze(iso) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(iso || '')) || iso > todayISO()) return false;
    return !(stateP.frozenDays || []).some(d => d !== iso && Math.abs(daysBetween(d, iso)) <= 6);
  }
  function toggleFreeze(iso) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(iso || '')) || iso > todayISO()) return false;
    const list = sanitizeFrozenDays(stateP.frozenDays);
    if (list.includes(iso)) {
      stateP.frozenDays = list.filter(d => d !== iso);
      save();
      toast('Usunięto dzień wolny');
      return false;
    }
    if (!canFreeze(iso)) {
      toast('Dzień wolny można ustawić maksymalnie 1× na 7 dni');
      return false;
    }
    list.push(iso);
    stateP.frozenDays = list.sort();
    save();
    toast('❄️ Dzień wolny — passa zamrożona');
    return true;
  }
  function setProteinGoal(val) {
    const n = Number(val);
    stateP.settings.targetProtein = (Number.isFinite(n) && n >= 20 && n <= 400) ? Math.round(n) : null;
    persist();
    if ($('tab-postepy')) render();
    if (typeof renderHeader === 'function') renderHeader();
  }
  function getTodaySnapshot() {
    const today = todayISO();
    const entry = stateP.days[today];
    const planned = plannedTodayRecipes();
    return {
      eatenKcal: entry ? Number(entry.kcal) || 0 : 0,
      targetKcal: targetKcal(),
      eatenP: entry ? Number(entry.p) || 0 : 0,
      targetP: targetProtein(),
      pendingPlan: pendingTodayCount(),
      plannedTotal: planned.length
    };
  }
  function getData() {
    try { return JSON.parse(JSON.stringify(stateP)); } catch (_) { return stateP; }
  }
  function sanitizeUnlockedBadges(arr) {
    if (arr === null || arr === undefined) return null;
    if (!Array.isArray(arr)) return [];
    const seen = new Set();
    arr.forEach(x => { const s = String(x || '').trim(); if (s) seen.add(s); });
    return Array.from(seen);
  }
  function loadData(raw) {
    if (!raw || typeof raw !== 'object') return false;
    stateP = {
      settings: { startWeight: null, goalWeight: null, targetKcal: 1600, customKcal: false, targetProtein: null, ...(raw.settings || {}) },
      weights: Array.isArray(raw.weights) ? raw.weights : [],
      days: raw.days && typeof raw.days === 'object' ? raw.days : {},
      recentManual: sanitizeRecentManual(raw.recentManual),
      frozenDays: sanitizeFrozenDays(raw.frozenDays),
      unlockedBadges: sanitizeUnlockedBadges(raw.unlockedBadges),
      range: Number(raw.range) >= 0 ? Number(raw.range) : 14
    };
    resetUi();
    persist();
    return true;
  }

  function resetUi() {
    const t = todayISO();
    ui.lastToday = t;
    ui.sel = t;
    ui.month = t.slice(0, 7);
  }

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && typeof saved === 'object') {
        stateP = { ...stateP, ...saved, settings: { ...stateP.settings, ...(saved.settings || {}) } };
        if (!Array.isArray(stateP.weights)) stateP.weights = [];
        if (!stateP.days || typeof stateP.days !== 'object') stateP.days = {};
        stateP.recentManual = sanitizeRecentManual(stateP.recentManual);
        stateP.frozenDays = sanitizeFrozenDays(stateP.frozenDays);
        stateP.unlockedBadges = sanitizeUnlockedBadges(stateP.unlockedBadges);
      }
    } catch (e) { console.error('Błąd odczytu postępów:', e); }
    resetUi();
  }

  function persist() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(stateP)); } catch (_) {}
  }

  function save() {
    persist();
    render();
    if (typeof renderHeader === 'function') renderHeader();
  }

  // Pierwsze uruchomienie: cel kcal z trybu wybranego w nagłówku aplikacji
  function adoptKcalIfNew() {
    try {
      if (!localStorage.getItem(STORAGE_KEY) && typeof state !== 'undefined' && (state.kcal === 1600 || state.kcal === 2200)) {
        stateP.settings.targetKcal = state.kcal;
        persist();
      }
    } catch (_) {}
  }

  function syncTargetKcal(k) {
    if (stateP.settings.customKcal) return;
    if (k === 1600 || k === 2200) {
      stateP.settings.targetKcal = k;
      persist();
      if ($('tab-postepy')) render();
    }
  }

  // Zwraca true, gdy od ostatniego sprawdzenia zmienił się dzień (np. minęła północ)
  function checkNewDay() {
    const t = todayISO();
    if (t === ui.lastToday) return false;
    resetUi();
    return true;
  }

  // Makra pojedynczego wpisu (starsze wpisy bez kcal liczymy z przepisu)
  function mealMacros(m) {
    if (m && m.kcal != null) {
      return { kcal: Number(m.kcal) || 0, p: Number(m.p) || 0, f: Number(m.f) || 0, c: Number(m.c) || 0 };
    }
    try {
      const rec = typeof BY_ID !== 'undefined' ? BY_ID.get(Number(m && m.id)) : null;
      if (rec) {
        const x = recipeMacros(rec);
        return { kcal: x.kcal, p: x.b, f: x.t, c: x.w };
      }
    } catch (_) {}
    return { kcal: 0, p: 0, f: 0, c: 0 };
  }

  function pushMeal(meal, iso) {
    if (!stateP.days[iso]) stateP.days[iso] = { kcal: 0, p: 0, f: 0, c: 0, meals: [] };
    const day = stateP.days[iso];
    const uid = `m_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const entry = {
      uid,
      id: meal.id != null ? meal.id : meal.name,
      name: meal.name,
      prepMin: Number(meal.prepMin || 20),
      fromPantry: Boolean(meal.fromPantry),
      kcal: Number(meal.kcal || 0),
      p: Number(meal.p || 0),
      f: Number(meal.f || 0),
      c: Number(meal.c || 0),
      manual: Boolean(meal.manual)
    };
    day.kcal += entry.kcal;
    day.p += entry.p;
    day.f += entry.f;
    day.c += entry.c;
    day.meals.push(entry);
    return { iso, uid };
  }

  // Posiłek zjedziony teraz -> zawsze wpada do dzisiejszej daty urządzenia
  function logMeal(meal) {
    const ref = pushMeal(meal, todayISO());
    save();
    return ref;
  }

  function removeMealByRef(ref) {
    if (!ref || !ref.iso || !ref.uid) return false;
    const day = stateP.days[ref.iso];
    if (!day || !Array.isArray(day.meals)) return false;
    const idx = day.meals.findIndex(m => m && m.uid === ref.uid);
    if (idx < 0) return false;
    const removed = day.meals.splice(idx, 1)[0];
    const mm = mealMacros(removed);
    day.kcal = Math.max(0, day.kcal - mm.kcal);
    day.p = Math.max(0, day.p - mm.p);
    day.f = Math.max(0, day.f - mm.f);
    day.c = Math.max(0, day.c - mm.c);
    if (!day.meals.length) delete stateP.days[ref.iso];
    save();
    return true;
  }

  function plannedTodayRecipes() {
    const plan = (typeof state !== 'undefined' && state.days && state.days[0]) || {};
    return ['s', 'o', 'k'].map(m => (plan[m] ? BY_ID.get(plan[m]) : null)).filter(Boolean);
  }

  function loggedIdsToday() {
    const entry = stateP.days[todayISO()];
    return new Set(((entry && entry.meals) || []).map(m => String(m.id)));
  }

  function pendingTodayCount() {
    const logged = loggedIdsToday();
    return plannedTodayRecipes().filter(r => !logged.has(String(r.id))).length;
  }

  // Zapisuje w Postępach cały plan „Dzisiaj” (bez dubli już zapisanych dań)
  function logTodayPlan() {
    const logged = loggedIdsToday();
    const today = todayISO();
    let n = 0;
    plannedTodayRecipes().forEach(rec => {
      if (logged.has(String(rec.id))) return;
      pushMeal(progressMealPayload(rec), today);
      logged.add(String(rec.id));
      n++;
    });
    if (!n) { toast('Plan na dziś jest już zapisany w Postępach'); return; }
    save();
    if (typeof state !== 'undefined' && state.tab !== 'postepy' && typeof renderMain === 'function') renderMain();
    toast(`Zapisano w Postępach: ${n} ${plPlural(n, 'posiłek', 'posiłki', 'posiłków')} (${fmtShort(today)})`);
  }

  function removeMeal(iso, idx) {
    const day = stateP.days[iso];
    if (!day || !day.meals[idx]) return;
    const removed = day.meals.splice(idx, 1)[0];
    const mm = mealMacros(removed);
    day.kcal = Math.max(0, day.kcal - mm.kcal);
    day.p = Math.max(0, day.p - mm.p);
    day.f = Math.max(0, day.f - mm.f);
    day.c = Math.max(0, day.c - mm.c);
    if (!day.meals.length) delete stateP.days[iso];
    save();
    toast(`Usunięto wpis z dnia ${fmtShort(iso)}`, {
      actionLabel: 'Cofnij',
      onAction: () => {
        if (!stateP.days[iso]) stateP.days[iso] = { kcal: 0, p: 0, f: 0, c: 0, meals: [] };
        const d = stateP.days[iso];
        d.meals.splice(Math.min(idx, d.meals.length), 0, removed);
        d.kcal += mm.kcal; d.p += mm.p; d.f += mm.f; d.c += mm.c;
        save();
        toast(`Przywrócono wpis z dnia ${fmtShort(iso)}`);
      }
    });
  }
  function rememberRecentManual(item) {
    stateP.recentManual = sanitizeRecentManual([item, ...(stateP.recentManual || [])]);
  }
  function addRecentManual(idx) {
    const item = (stateP.recentManual || [])[Number(idx)];
    if (!item) return;
    pushMeal({ id: `manual:${Date.now()}`, name: item.name, kcal: item.kcal, p: item.p, f: item.f, c: item.c, prepMin: 99, manual: true }, ui.sel);
    rememberRecentManual(item);
    save();
    const macroTxt = (item.p || item.f || item.c) ? ` (B:${item.p} T:${item.f} W:${item.c})` : '';
    toast(`Dodano ${item.name}: ${item.kcal} kcal${macroTxt}`);
  }
  function addManual() {
    const nameEl = $('pr-manual-name');
    const kcalEl = $('pr-manual-kcal');
    const pEl = $('pr-manual-p');
    const fEl = $('pr-manual-f');
    const cEl = $('pr-manual-c');
    const kcal = Math.round(parseFloat(String(kcalEl ? kcalEl.value : '').replace(',', '.')));
    if (!(kcal > 0 && kcal <= 5000)) { toast('Podaj kalorie (1–5000)'); return; }
    const numOpt = (el) => {
      const v = parseFloat(String(el ? el.value : '').replace(',', '.'));
      return Number.isFinite(v) && v >= 0 && v <= 1000 ? Math.round(v * 10) / 10 : 0;
    };
    const p = numOpt(pEl), f = numOpt(fEl), c = numOpt(cEl);
    const name = (nameEl ? nameEl.value : '').trim().slice(0, 60) || 'Wpis ręczny';
    pushMeal({ id: `manual:${Date.now()}`, name, kcal, p, f, c, prepMin: 99, manual: true }, ui.sel);
    rememberRecentManual({ name, kcal, p, f, c });
    if (nameEl) nameEl.value = '';
    if (kcalEl) kcalEl.value = '';
    if (pEl) pEl.value = '';
    if (fEl) fEl.value = '';
    if (cEl) cEl.value = '';
    save();
    const macroTxt = (p || f || c) ? ` (B:${p} T:${f} W:${c})` : '';
    toast(`Dodano ${kcal} kcal${macroTxt} do dnia ${fmtShort(ui.sel)}`);
  }

  function selectDay(iso) {
    if (!iso || iso > todayISO()) return;
    ui.sel = iso;
    ui.month = iso.slice(0, 7);
    render();
  }

  function shiftMonth(delta) {
    const [y, m] = ui.month.split('-').map(Number);
    const d = new Date(y, m - 1 + delta, 1);
    const next = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    if (next > todayISO().slice(0, 7)) return;
    ui.month = next;
    render();
  }

  function toggleSettings() {
    const box = $('pr-settings-box');
    if (!box) return;
    box.style.display = box.style.display === 'none' ? 'block' : 'none';
    $('pr-set-start').value = stateP.settings.startWeight || '';
    $('pr-set-goal').value = stateP.settings.goalWeight || '';
    $('pr-set-kcal').value = stateP.settings.targetKcal || 1600;
    const pIn = $('pr-set-protein');
    if (pIn) pIn.value = stateP.settings.targetProtein || '';
  }
  function pickPresetKcal(k) {
    const el = $('pr-set-kcal');
    if (el) el.value = String(k);
    stateP.settings.customKcal = false;
  }
  function saveSettings() {
    const s = parseFloat($('pr-set-start').value);
    const g = parseFloat($('pr-set-goal').value);
    const k = parseInt($('pr-set-kcal').value, 10);
    const pRaw = $('pr-set-protein') ? $('pr-set-protein').value : '';
    const pVal = parseInt(pRaw, 10);
    if (s > 0) stateP.settings.startWeight = s;
    if (g > 0) stateP.settings.goalWeight = g;
    if (k >= 800 && k <= 6000) {
      stateP.settings.targetKcal = k;
      stateP.settings.customKcal = (k !== 1600 && k !== 2200) || (typeof state !== 'undefined' && k !== state.kcal);
    }
    stateP.settings.targetProtein = (pRaw !== '' && pVal >= 20 && pVal <= 400) ? pVal : null;
    const box = $('pr-settings-box');
    if (box) box.style.display = 'none';
    save();
    toast('Zapisano ustawienia celu');
  }

  // Waga trafia do wybranego dnia w kalendarzu (domyślnie: dzisiaj)
  function addWeight() {
    const input = $('pr-weight-today');
    if (!input) return;
    const val = parseFloat(String(input.value).replace(',', '.'));
    if (!val || val < 30 || val > 300) { toast('Podaj wagę w kg (30–300)'); return; }

    const d = ui.sel || todayISO();
    const idx = stateP.weights.findIndex(w => w.date === d);
    if (idx >= 0) stateP.weights[idx].kg = val;
    else stateP.weights.push({ date: d, kg: val });

    stateP.weights.sort((a, b) => a.date.localeCompare(b.date));
    if (!stateP.settings.startWeight) stateP.settings.startWeight = stateP.weights[0].kg;
    input.value = '';
    save();
    toast(`Zapisano wagę ${val.toFixed(1)} kg (${fmtShort(d)})`);
  }

  function removeWeight(iso) {
    const prev = stateP.weights.find(w => w.date === iso);
    if (!prev) return;
    stateP.weights = stateP.weights.filter(w => w.date !== iso);
    save();
    toast(`Usunięto pomiar wagi z ${fmtShort(iso)}`, {
      actionLabel: 'Cofnij',
      onAction: () => {
        stateP.weights.push(prev);
        stateP.weights.sort((a, b) => a.date.localeCompare(b.date));
        save();
        toast(`Przywrócono pomiar z ${fmtShort(iso)}`);
      }
    });
  }

  function setRange(days, btn) {
    stateP.range = days;
    persist();
    document.querySelectorAll('.pr-pill[data-range]').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderWeightChart();
  }

  // Passa: kolejne dni w zakresie -50% / +10% celu (liczone po lokalnej dacie; dzień wolny ❄️ chroni passę)
  function calcStreak() {
    const target = targetKcal();
    const today = todayISO();
    let streak = 0;
    let iso = today;
    for (let i = 0; i < 3650; i++) {
      const entry = stateP.days[iso];
      if (entry && entry.kcal >= target * 0.5 && entry.kcal <= target * 1.1) {
        streak++;
      } else if (isFrozen(iso)) {
        // dzień wolny chroni passę bez zawyżania licznika dni w celu
      } else if (!(iso === today && (!entry || entry.kcal === 0))) {
        break; // dzisiejszy pusty dzień jeszcze nie przerywa passy
      }
      iso = addDays(iso, -1);
    }
    return streak;
  }

  function renderHero() {
    const streakEl = $('pr-streak');
    if (!streakEl) return;
    const today = todayISO();
    streakEl.textContent = `🔥 ${calcStreak()} dni passy`;
    $('pr-today-date').textContent = fmtLong(today);

    const wInput = $('pr-weight-today');
    if (wInput) wInput.placeholder = ui.sel === today ? 'Waga dzisiaj (kg)' : `Waga z ${fmtShort(ui.sel)} (kg)`;

    const weights = stateP.weights;
    const latest = weights.length ? weights[weights.length - 1] : null;
    const diffEl = $('pr-week-diff');
    if (!latest) {
      diffEl.textContent = 'Brak pomiarów — wpisz wagę powyżej.';
    } else {
      const target = addDays(latest.date, -7);
      let ref = null;
      weights.forEach(w => { if (w.date <= target) ref = w; });
      if (!ref && weights.length > 1) ref = weights[0];
      if (ref && ref.date !== latest.date) {
        const diff = latest.kg - ref.kg;
        diffEl.textContent = `Zmiana od ${fmtShort(ref.date)}: ${diff > 0 ? '+' : ''}${diff.toFixed(1)} kg · ostatni pomiar ${fmtShort(latest.date)}: ${latest.kg.toFixed(1)} kg`;
      } else {
        diffEl.textContent = `Ostatni pomiar (${fmtShort(latest.date)}): ${latest.kg.toFixed(1)} kg`;
      }
    }

    const { startWeight, goalWeight } = stateP.settings;
    $('pr-lbl-start').textContent = `Start: ${startWeight ? startWeight : '--'} kg`;
    $('pr-lbl-goal').textContent = `Cel: ${goalWeight ? goalWeight : '--'} kg`;
    if (startWeight && goalWeight && latest) {
      const totalDiff = startWeight - goalWeight;
      const currentDiff = startWeight - latest.kg;
      const pct = totalDiff !== 0 ? Math.min(100, Math.max(0, Math.round((currentDiff / totalDiff) * 100))) : 0;
      const left = Math.abs(latest.kg - goalWeight);
      const reached = totalDiff > 0 ? latest.kg <= goalWeight : latest.kg >= goalWeight;
      $('pr-lbl-pct').textContent = `${pct}%`;
      $('pr-goal-bar').style.width = `${pct}%`;
      $('pr-lbl-left').textContent = reached ? '🎉 Cel osiągnięty!' : `Do celu zostało: ${left.toFixed(1)} kg`;
    } else {
      $('pr-lbl-pct').textContent = '0%';
      $('pr-goal-bar').style.width = '0%';
      $('pr-lbl-left').textContent = 'Ustaw wagę startową i docelową w ⚙️';
    }
  }

  function renderWeightChart() {
    const canvas = $('pr-weight-canvas');
    if (!canvas) return;
    document.querySelectorAll('.pr-pill[data-range]').forEach(b => b.classList.toggle('active', Number(b.dataset.range) === stateP.range));
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const W = rect.width || 340;
    const H = 200;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, W, H);

    const today = todayISO();
    let data = [...stateP.weights];
    if (stateP.range > 0) {
      const from = addDays(today, -(stateP.range - 1));
      data = data.filter(d => d.date >= from);
    }

    if (data.length === 0) {
      ctx.fillStyle = '#64748b';
      ctx.font = '13px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText('Brak pomiarów w tym okresie — dodaj wagę powyżej', W / 2, H / 2);
      return;
    }

    // Średnia z 7 dni kalendarzowych (nie z 7 ostatnich pomiarów)
    const avgFor = iso => {
      const from = addDays(iso, -6);
      const s = stateP.weights.filter(x => x.date >= from && x.date <= iso);
      return s.reduce((a, x) => a + x.kg, 0) / s.length;
    };
    const avgs = data.map(d => avgFor(d.date));

    const t0 = stateP.range > 0 ? addDays(today, -(stateP.range - 1)) : data[0].date;
    const t1 = stateP.range > 0 ? today : data[data.length - 1].date;
    const span = daysBetween(t0, t1);

    const allVals = data.map(d => d.kg).concat(avgs);
    const minVal = Math.min(...allVals) - 0.5;
    const maxVal = Math.max(...allVals) + 0.5;
    const pad = { top: 20, right: 16, bottom: 28, left: 38 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    const getX = iso => pad.left + (span <= 0 ? plotW / 2 : (daysBetween(t0, iso) / span) * plotW);
    const getY = v => pad.top + plotH - ((v - minVal) / (maxVal - minVal || 1)) * plotH;

    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px system-ui';
    ctx.textAlign = 'right';
    for (let i = 0; i <= 3; i++) {
      const val = minVal + ((maxVal - minVal) * i) / 3;
      const y = getY(val);
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(W - pad.right, y);
      ctx.stroke();
      ctx.fillText(val.toFixed(1), pad.left - 6, y + 4);
    }

    // Etykiety dat na osi X
    ctx.fillStyle = '#64748b';
    ctx.textAlign = 'left';
    ctx.fillText(fmtShort(t0), pad.left, H - 8);
    ctx.textAlign = 'right';
    ctx.fillText(fmtShort(t1), W - pad.right, H - 8);

    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    data.forEach((d, i) => {
      const x = getX(d.date), y = getY(avgs[i]);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.stroke();

    data.forEach(d => {
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.arc(getX(d.date), getY(d.kg), 3.5, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function renderHeatmap() {
    const grid = $('pr-heatmap');
    if (!grid) return;
    const today = todayISO();
    const [vy, vm] = ui.month.split('-').map(Number);
    const daysInMonth = new Date(vy, vm, 0).getDate();
    const offset = (new Date(vy, vm - 1, 1).getDay() + 6) % 7; // tydzień od poniedziałku
    const target = targetKcal();

    $('pr-month-name').textContent = capFirst(new Date(vy, vm - 1, 1).toLocaleDateString('pl-PL', { month: 'long', year: 'numeric' }));
    const nextBtn = $('pr-month-next');
    if (nextBtn) nextBtn.disabled = ui.month >= today.slice(0, 7);

    let html = '<span class="hm-blank"></span>'.repeat(offset);
    for (let day = 1; day <= daysInMonth; day++) {
      const iso = `${vy}-${String(vm).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const entry = stateP.days[iso];
      const frozen = isFrozen(iso);
      let cls = 'hm-empty';
      if (frozen) {
        cls = 'hm-frozen';
      } else if (entry && entry.kcal > 0) {
        cls = (entry.kcal >= target * 0.5 && entry.kcal <= target * 1.1) ? 'hm-ok' : 'hm-warn';
      }
      const future = iso > today;
      const classes = ['hm-cell', cls, iso === today ? 'hm-today' : '', iso === ui.sel ? 'hm-sel' : '', future ? 'hm-future' : ''].filter(Boolean).join(' ');
      const titleAttr = frozen ? ' title="Dzień wolny (passa zamrożona)"' : '';
      html += `<button type="button" class="${classes}" ${future ? 'disabled' : ''}${titleAttr} aria-label="${esc(fmtLong(iso))}${frozen ? ' (dzień wolny)' : ''}" onclick="PostepyApp.selectDay('${iso}')">${frozen ? '❄️' : day}</button>`;
    }
    grid.innerHTML = html;
  }

  function renderDayCard() {
    const slot = $('pr-day-card');
    if (!slot) return;
    const today = todayISO();
    const iso = ui.sel || today;
    const isToday = iso === today;
    const entry = stateP.days[iso];
    const target = targetKcal();
    const eaten = entry ? Math.round(entry.kcal) : 0;
    const pct = Math.min(100, Math.round((eaten / target) * 100));
    const over = eaten > target * 1.1;
    const w = stateP.weights.find(x => x.date === iso);

    const mealsHtml = entry && entry.meals.length
      ? `<ul class="pr-day-meals">${entry.meals.map((m, i) => {
          const mm = mealMacros(m);
          const mHint = m.manual && (mm.p || mm.f || mm.c) ? ` · B:${Math.round(mm.p)} T:${Math.round(mm.f)} W:${Math.round(mm.c)}` : '';
          return `
          <li>
            <span class="pr-meal-name">${esc(m.name)}${m.manual ? ` <em>(ręcznie${mHint})</em>` : ''}</span>
            <span class="pr-meal-kcal">${Math.round(mm.kcal)} kcal</span>
            <button type="button" class="pr-x" aria-label="Usuń wpis" onclick="PostepyApp.removeMeal('${iso}', ${i})">✕</button>
          </li>`;
        }).join('')}</ul>`
      : '<p class="pr-muted pr-day-empty">Brak zapisanych posiłków z tego dnia.</p>';

    let planHtml = '';
    if (isToday) {
      const planned = plannedTodayRecipes();
      if (planned.length) {
        const pending = pendingTodayCount();
        const planKcal = planned.reduce((s, r) => s + recipeMacros(r).kcal, 0);
        planHtml = `
          <div class="pr-plan-row">
            <span>Plan „Dzisiaj”: ${planned.length}/3 dań · ${Math.round(planKcal)} kcal</span>
            ${pending > 0
              ? `<button type="button" class="pr-mini-btn" onclick="PostepyApp.logTodayPlan()">Zapisz plan (${pending})</button>`
              : '<span class="pr-green">✓ zapisany</span>'}
          </div>`;
      } else {
        planHtml = '<div class="pr-plan-row"><span class="pr-muted">Plan „Dzisiaj” jest pusty — wybierz dania w zakładce Plan.</span></div>';
      }
    }

    const weightHtml = w
      ? `<div class="pr-plan-row"><span>⚖️ Waga: <strong>${w.kg.toFixed(1)} kg</strong></span><button type="button" class="pr-x" aria-label="Usuń pomiar" onclick="PostepyApp.removeWeight('${iso}')">✕</button></div>`
      : '';

    const prevNameEl = $('pr-manual-name');
    const keepDraft = slot.dataset.draftIso === iso && prevNameEl;
    const draft = keepDraft ? {
      name: prevNameEl.value,
      kcal: ($('pr-manual-kcal') || {}).value || '',
      p: ($('pr-manual-p') || {}).value || '',
      f: ($('pr-manual-f') || {}).value || '',
      c: ($('pr-manual-c') || {}).value || ''
    } : { name: '', kcal: '', p: '', f: '', c: '' };
    slot.dataset.draftIso = iso;
    const recentHtml = (stateP.recentManual && stateP.recentManual.length)
      ? `<div class="pr-recent-wrap"><span class="pr-recent-label">Ostatnie ręczne (+1 klik):</span><div class="pr-recent-list">${stateP.recentManual.map((it, idx) => `<button type="button" class="pr-recent-chip" onclick="PostepyApp.addRecentManual(${idx})">+ ${esc(it.name)} · ${it.kcal} kcal${it.p ? ` · B:${it.p}` : ''}</button>`).join('')}</div></div>`
      : '';
    const frozen = isFrozen(iso);
    const freezeAllowed = canFreeze(iso);
    slot.innerHTML = `
      <div class="pr-day-head">
        <div>
          <strong class="pr-day-title">${esc(fmtLong(iso))}</strong>
          ${isToday ? '<span class="pr-today-tag">dziś</span>' : ''}
        </div>
        <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;justify-content:flex-end;">
          <button type="button" class="pr-freeze-btn ${frozen ? 'active' : ''}" ${(!frozen && !freezeAllowed) ? 'disabled title="Dzień wolny można użyć max 1× na 7 dni"' : 'title="Zamraża passę na ten dzień bez wpływu na średnią (max 1× na 7 dni)"'} onclick="PostepyApp.toggleFreeze('${iso}')">${frozen ? '❄️ Dzień wolny' : '❄️ Zamroź passę'}</button>
          <span class="pr-muted">${eaten} / ${target} kcal</span>
        </div>
      </div>
      <div class="pr-day-bar"><div class="${over ? 'over' : ''}" style="width:${pct}%"></div></div>
      ${isToday && (!entry || !entry.meals.length) && new Date().getHours() >= 18 ? `
      <div class="pr-reminder-banner">
        <span>⏰ Dzisiaj nie zapisano jeszcze żadnego posiłku.</span>
        ${pendingTodayCount() > 0
          ? `<button type="button" class="pr-mini-btn" onclick="PostepyApp.logTodayPlan()">Zapisz plan (${pendingTodayCount()})</button>`
          : `<button type="button" class="pr-mini-btn" onclick="const el=document.getElementById('pr-manual-name'); if(el) el.focus();">Dopisz ręcznie</button>`}
      </div>` : ''}
      ${weightHtml}
      ${mealsHtml}
      ${planHtml}
      <div class="pr-manual-row">
        <input type="text" id="pr-manual-name" placeholder="Dopisz coś zjedzonego (opcjonalnie)" maxlength="60">
        <input type="number" id="pr-manual-kcal" inputmode="numeric" placeholder="kcal" min="1" max="5000">
        <button type="button" class="pr-mini-btn" onclick="PostepyApp.addManual()">Dodaj</button>
      </div>
      <div class="pr-manual-macros">
        <input type="number" id="pr-manual-p" inputmode="decimal" placeholder="B (g)" min="0" max="1000" step="0.1" aria-label="Białko w gramach (opcjonalnie)">
        <input type="number" id="pr-manual-f" inputmode="decimal" placeholder="T (g)" min="0" max="1000" step="0.1" aria-label="Tłuszcze w gramach (opcjonalnie)">
        <input type="number" id="pr-manual-c" inputmode="decimal" placeholder="W (g)" min="0" max="1000" step="0.1" aria-label="Węglowodany w gramach (opcjonalnie)">
      </div>
      ${recentHtml}
      <p class="pr-muted pr-day-hint">Wybierz dzień w kalendarzu, aby podejrzeć go lub poprawić. Waga z pola u góry zapisze się na ten dzień.</p>
    `;
    if (keepDraft) {
      if ($('pr-manual-name')) $('pr-manual-name').value = draft.name;
      if ($('pr-manual-kcal')) $('pr-manual-kcal').value = draft.kcal;
      if ($('pr-manual-p')) $('pr-manual-p').value = draft.p;
      if ($('pr-manual-f')) $('pr-manual-f').value = draft.f;
      if ($('pr-manual-c')) $('pr-manual-c').value = draft.c;
    }
  }

  function renderSummary() {
    if (!$('pr-avg-kcal')) return;
    const today = todayISO();
    let sumKcal = 0, sumP = 0, sumF = 0, sumC = 0, activeDays = 0;
    for (let i = 0; i < 7; i++) {
      const entry = stateP.days[addDays(today, -i)];
      if (entry && entry.kcal > 0) {
        sumKcal += entry.kcal; sumP += entry.p; sumF += entry.f; sumC += entry.c;
        activeDays++;
      }
    }

    const avgKcal = activeDays ? Math.round(sumKcal / activeDays) : 0;
    const avgP = activeDays ? Math.round(sumP / activeDays) : 0;
    const avgF = activeDays ? Math.round(sumF / activeDays) : 0;
    const avgC = activeDays ? Math.round(sumC / activeDays) : 0;

    $('pr-avg-kcal').textContent = `${avgKcal} kcal`;
    const avgMetaEl = $('pr-avg-meta');
    if (avgMetaEl) {
      avgMetaEl.textContent = activeDays
        ? `z ${activeDays} ${plPlural(activeDays, 'zapisanego dnia', 'zapisanych dni', 'zapisanych dni')} · śr. B: ${avgP} g`
        : 'Brak wpisów w ostatnich 7 dniach';
    }
    $('pr-target-kcal').textContent = `${targetKcal()} kcal`;
    $('pr-m-p').textContent = `🥩 Białko: ${avgP}g`;
    $('pr-m-f').textContent = `🥑 Tłuszcze: ${avgF}g`;
    $('pr-m-c').textContent = `🍚 Węgle: ${avgC}g`;

    const totalMacroKcal = (avgP * 4 + avgF * 9 + avgC * 4) || 1;
    const bar = $('pr-macro-bar').children;
    bar[0].style.width = `${Math.round((avgP * 4 / totalMacroKcal) * 100)}%`;
    bar[1].style.width = `${Math.round((avgF * 9 / totalMacroKcal) * 100)}%`;
    bar[2].style.width = `${Math.round((avgC * 4 / totalMacroKcal) * 100)}%`;
    const pGoalWrap = $('pr-protein-goal-wrap');
    const tp = targetProtein();
    if (pGoalWrap) {
      if (tp > 0) {
        pGoalWrap.style.display = 'block';
        $('pr-m-p').textContent = `🥩 Białko: ${avgP} / ${tp}g`;
        $('pr-protein-goal-lbl').textContent = `${avgP} / ${tp} g (${Math.min(100, Math.round((avgP / tp) * 100))}%)`;
        $('pr-protein-goal-bar').style.width = `${Math.min(100, Math.round((avgP / tp) * 100))}%`;
      } else {
        pGoalWrap.style.display = 'none';
      }
    }
  }

  function computeBadges() {
    const uniqueRecipes = new Set();
    const counts = {};
    let pantryMeals = 0;
    let fastMeals = 0;
    let totalMeals = 0;
    let proteinDays = 0;
    const proteinThresh = targetProtein() > 0 ? targetProtein() : 100;

    Object.values(stateP.days).forEach(day => {
      const meals = (day && Array.isArray(day.meals)) ? day.meals : [];
      totalMeals += meals.length;
      if (day && Number(day.p) >= proteinThresh) proteinDays++;
      meals.forEach(m => {
        if (m.manual) return; // wpisy ręczne nie są przepisami
        uniqueRecipes.add(m.id);
        counts[m.name] = (counts[m.name] || 0) + 1;
        if (m.fromPantry) pantryMeals++;
        if (m.prepMin <= 15) fastMeals++;
      });
    });

    const tested = uniqueRecipes.size;
    const streak = calcStreak();
    const weightCount = Array.isArray(stateP.weights) ? stateP.weights.length : 0;
    const customCount = (typeof state !== 'undefined' && Array.isArray(state.customRecipes)) ? state.customRecipes.length : 0;
    const ratedOrNotedCount = (typeof state !== 'undefined' && state.recipeMeta && typeof state.recipeMeta === 'object')
      ? Object.values(state.recipeMeta).filter(m => m && (Number(m.rating) > 0 || (typeof m.note === 'string' && m.note.trim()))).length
      : 0;

    const defs = [
      { id: 'first_meal', title: '🌱 Pierwszy krok', desc: 'Zapisz pierwszy posiłek', cur: totalMeals, goal: 1 },
      { id: 'streak_3', title: '🔥 Trzy dni z rzędu', desc: '3 dni passy kalorycznej', cur: streak, goal: 3 },
      { id: 'streak_7', title: '🔥 Tydzień na planie', desc: '7 dni passy kalorycznej', cur: streak, goal: 7 },
      { id: 'streak_14', title: '👑 Dwa tygodnie konsekwencji', desc: '14 dni passy kalorycznej', cur: streak, goal: 14 },
      { id: 'streak_30', title: '🏆 Miesiąc w formie', desc: '30 dni passy kalorycznej', cur: streak, goal: 30 },
      { id: 'protein_5', title: '🥩 Mistrz białka', desc: `5 dni z ≥ ${proteinThresh} g białka`, cur: proteinDays, goal: 5 },
      { id: 'pantry_10', title: '♻️ Zero marnowania', desc: '10 posiłków ze spiżarni', cur: pantryMeals, goal: 10 },
      { id: 'pantry_25', title: '🌍 Strażnik lodówki', desc: '25 posiłków ze spiżarni', cur: pantryMeals, goal: 25 },
      { id: 'fast_10', title: '⚡ Szybki kucharz', desc: '10 dań do 15 min', cur: fastMeals, goal: 10 },
      { id: 'tested_10', title: '🧭 Odkrywca smaków', desc: '10 różnych przepisów', cur: tested, goal: 10 },
      { id: 'tested_25', title: '🍽️ Szef kuchni', desc: '25 różnych przepisów', cur: tested, goal: 25 },
      { id: 'tested_50', title: '📖 Znawca menu', desc: '50 różnych przepisów', cur: tested, goal: 50 },
      { id: 'meta_5', title: '⭐ Krytyk kulinarny', desc: 'Oceń lub zanotuj 5 przepisów', cur: ratedOrNotedCount, goal: 5 },
      { id: 'custom_1', title: '✍️ Twórca przepisów', desc: 'Dodaj własny przepis', cur: customCount, goal: 1 },
      { id: 'weight_7', title: '⚖️ Stała kontrola', desc: 'Zapisz 7 pomiarów wagi', cur: weightCount, goal: 7 }
    ];

    const badges = defs.map(b => {
      const clamped = Math.min(b.goal, Math.max(0, Math.round(b.cur)));
      return { ...b, cur: clamped, pct: Math.round((clamped / b.goal) * 100), ok: clamped >= b.goal };
    });
    return { badges, counts, pantryMeals, tested };
  }

  function checkBadges(silent = false, precomputed = null) {
    const { badges } = precomputed || computeBadges();
    const unlockedNow = badges.filter(b => b.ok);
    if (stateP.unlockedBadges === null) {
      stateP.unlockedBadges = unlockedNow.map(b => b.id);
      persist();
      return [];
    }
    const known = new Set(stateP.unlockedBadges);
    const newly = unlockedNow.filter(b => !known.has(b.id));
    if (newly.length) {
      newly.forEach(b => known.add(b.id));
      stateP.unlockedBadges = Array.from(known);
      persist();
      if (!silent) {
        const msg = newly.length === 1
          ? `🏆 Nowe osiągnięcie: ${newly[0].title}`
          : `🏆 Nowe osiągnięcia (${newly.length}): ${newly.map(b => b.title).join(', ')}`;
        toast(msg, { duration: 4500 });
      }
    }
    return newly;
  }

  function renderKitchenStats() {
    const computed = computeBadges();
    const { badges, counts, pantryMeals, tested } = computed;
    checkBadges(false, computed);
    const recipesCountEl = $('pr-recipes-count');
    if (!recipesCountEl) return;

    const totalNow = (typeof RECIPES !== 'undefined' && Array.isArray(RECIPES)) ? RECIPES.length : TOTAL_RECIPES;
    recipesCountEl.textContent = `${tested} / ${totalNow}`;
    $('pr-recipes-bar').style.width = `${Math.min(100, Math.round((tested / (totalNow || 1)) * 100))}%`;
    $('pr-zw-count').textContent = `${pantryMeals} dań`;
    $('pr-zw-saved').textContent = `~${pantryMeals * AVG_TAKEOUT_SAVING_PLN} zł oszczędności`;

    const topEl = $('pr-top-recipes');
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
    topEl.innerHTML = sorted.length
      ? sorted.map(([name, cnt], idx) => `<li><span>${idx + 1}. ${esc(name)}</span><strong>${cnt}x</strong></li>`).join('')
      : TOP_EMPTY;

    const unlockedCount = badges.filter(b => b.ok).length;
    const countEl = $('pr-badges-count');
    if (countEl) countEl.textContent = `${unlockedCount} / ${badges.length}`;

    $('pr-badges').innerHTML = badges.map(b =>
      `<div class="pr-badge-item ${b.ok ? 'unlocked' : ''}">
        <div class="pr-badge-top">
          <strong>${esc(b.title)}</strong>
          <span class="pr-badge-frac">${b.cur}/${b.goal}</span>
        </div>
        <span class="pr-badge-desc">${esc(b.desc)}</span>
        <div class="pr-badge-bar" aria-hidden="true"><div style="width:${b.pct}%"></div></div>
      </div>`
    ).join('');
  }

  function exportSummaryCard() {
    const c = document.createElement('canvas');
    c.width = 800; c.height = 500;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 800, 500);

    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, 0, 800, 14);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 34px system-ui';
    ctx.fillText('PODSUMOWANIE POSTĘPÓW', 50, 85);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '20px system-ui';
    ctx.fillText(fmtLong(todayISO()), 50, 120);

    const wStart = stateP.settings.startWeight;
    const wNow = stateP.weights.length ? stateP.weights[stateP.weights.length - 1].kg : null;
    const diff = (wStart && wNow) ? (wNow - wStart).toFixed(1) : '0.0';

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 46px system-ui';
    ctx.fillText(`${diff > 0 ? '+' : ''}${diff} kg`, 50, 220);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '18px system-ui';
    ctx.fillText('Zmiana masy ciała', 50, 250);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 46px system-ui';
    ctx.fillText(`🔥 ${calcStreak()} dni`, 430, 220);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '18px system-ui';
    ctx.fillText('Aktualna passa', 430, 250);

    const link = document.createElement('a');
    link.download = `postepy-${todayISO()}.png`;
    link.href = c.toDataURL('image/png');
    link.click();
  }

  function exportJSON() {
    const blob = new Blob([JSON.stringify(stateP, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `kopia-postepow-${todayISO()}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  function importJSON(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const rawParsed = JSON.parse(ev.target.result);
        const parsed = (rawParsed && rawParsed.postepy && rawParsed.postepy.settings) ? rawParsed.postepy : rawParsed;
        if (parsed && parsed.settings) {
          stateP = {
            settings: { startWeight: null, goalWeight: null, targetKcal: 1600, customKcal: false, targetProtein: null, ...parsed.settings },
            weights: Array.isArray(parsed.weights) ? parsed.weights : [],
            days: parsed.days && typeof parsed.days === 'object' ? parsed.days : {},
            recentManual: sanitizeRecentManual(parsed.recentManual),
            frozenDays: sanitizeFrozenDays(parsed.frozenDays),
            unlockedBadges: sanitizeUnlockedBadges(parsed.unlockedBadges),
            range: Number(parsed.range) >= 0 ? Number(parsed.range) : 14
          };
          resetUi();
          save();
          toast('Kopia postępów wczytana pomyślnie.');
        } else {
          toast('Nieprawidłowy plik kopii zapasowej.');
        }
      } catch {
        toast('Nieprawidłowy plik kopii zapasowej.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  function render() {
    renderHero();
    renderWeightChart();
    renderHeatmap();
    renderDayCard();
    renderSummary();
    renderKitchenStats();
  }

  load();
  let _weightResizeTimer = null;
  let _weightResizeRaf = 0;
  window.addEventListener('resize', () => {
    if (_weightResizeTimer) clearTimeout(_weightResizeTimer);
    _weightResizeTimer = setTimeout(() => {
      _weightResizeTimer = null;
      if (_weightResizeRaf) cancelAnimationFrame(_weightResizeRaf);
      _weightResizeRaf = requestAnimationFrame(() => {
        _weightResizeRaf = 0;
        renderWeightChart();
      });
    }, 150);
  }, { passive: true });
  return {
    render, addWeight, removeWeight, toggleSettings, saveSettings, pickPresetKcal, setRange,
    logMeal, removeMealByRef, logTodayPlan, pendingTodayCount, addManual, addRecentManual, removeMeal,
    selectDay, shiftMonth, checkNewDay, syncTargetKcal, adoptKcalIfNew,
    toggleFreeze, isFrozen, canFreeze, getTodaySnapshot, setProteinGoal, checkBadges, computeBadges,
    getData, loadData,
    exportSummaryCard, exportJSON, importJSON
  };
})();

window.switchTab = function(t) {
  if (typeof state !== 'undefined' && t) {
    state.tab = t;
    if (t === 'roll' && typeof ensureRollPreview === 'function') ensureRollPreview();
    if (typeof render === 'function') render();
  }
};

 init();
