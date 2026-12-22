import { baseForm } from './search.js';

// Alphabetical filing for the Works and Sources indexes. Creators are stored as
// free text ("Aaron Copland", "Bach", "The Beatles (performers)", "Mass in B
// Minor"), so nothing says which are people. People file by surname; anything
// recognisably not a person files as written, minus a leading article.

// Groups, stage names, titles and surname-first names no pattern below catches.
// Add to this when one turns up under the wrong letter.
const AS_WRITTEN = new Set(`
adrenalin o.d.|advanced chemistry|afrika bambaataa|almanac singers|also hat gott die welt geliebt|ardo si|
barenaked ladies|basse dance|basse danse|beastie boys|bergman film|biz markie|black flag|black hattitude|black sabbath|
blue devils|blue oyster cult|boogie down productions|boom shaka|busta rhymes|chen yi|cherry poppin' daddies|
christmas oratorio|compline hymn|compline respond verse|conflicting attributions|corvus corax|count basie orchestra|
creedence clearwater revival|culture club|danger mouse|de la soul|dead milkmen|deep purple|destiny's child|
digable planets|double dee|dread zeppelin|dropkick murphys|easter oratorio|electric flag|electric prunes|en nom dieu|
erfreut euch|erwunschtes freudenlicht|fatboy slim|fernandel film|fitzwilliam virginal book|folk song|folk songs|
forgotten rebels|funk inc.|gang starr|george baker selection|gloria trope|goo goo dolls|good charlotte|gradual verse|
grandmaster flash|gregorian chant|guns n' roses|hot chocolate|i dik dik|illegal art|iron butterfly|jefferson airplane|
jersey surf|kid rock|kool moe dee|lasst uns sorgen|latin devotional song|led zeppelin|limp bizkit|little richard|live crew|
lynyrd skynyrd|madison scouts|man singet mit freuden vom sieg|mariez moy|mer hahn en neue oberkeet|mico wave|
mobb deep|mongolian hearts|motley crue|negro spirituals|neue liebe|nine inch nails|notorious b.i.g.|o felix puerpera|
o homo|o maria|ol' dirty bastard|or chantons de cueur isnel|or sus|phantom regiment|pink floyd|pink slip daddy|
pivotal movement|plainchant tenors|plan b|poissy antiphonal|preise jerusalem den herrn|procol harum|public enemy|
rolling stones|russian traditional song|salt 'n' pepa|saturday night live|schwinget freudig euch empor|
second symphony|sex pistols|sigur ros|skull snaps|snoop doggy dogg|so long|sound experience|st. matthew passion|
stealers wheel|strawberry alarm clock|sugar hill gang|sugarhill gang|taj mahal|tan dun|te deum|tchaikovsky modern greek song|
trouble funk|true love|turner overdrive|united airlines|unus plebis|urge overkill|various anonymous|
violadores del verso|weather report|weiss schnur|xiang min|zugezogen maskulin|anonymous contrafacta
`.replaceAll('\n', '').split('|'));

// Surnames of more than one word.
const COMPOUND_SURNAMES = ['vaughan williams', 'lloyd webber', 'maxwell davies', 'sterndale bennett', 'garcia lorca', 'rouget de lisle'];

// A capitalised particle belongs to the surname (Van Halen, Del Tredici); a
// lower-case one does not (Ludwig van Beethoven files under B).
const PARTICLE = /^(Da|De|Del|Della|Di|Du|La|Le|Van|Von|St\.)$/;

const LOWER_PARTICLE = /^(d['’?]|(da|de|dei|del|della|den|der|des|dez|di|du|e|la|le|li|ten|van|von|y|zu)$)/;

export const UNATTRIBUTED = 'Unattributed or General';

export function filingKey(creator){
    let name = String(creator || '')
        .replace(/^attributed to /i, '')
        .replace(/^[^\p{L}\p{N}]+/u, '')
        .trim();
    // Several creators, or a role in brackets: the first name decides.
    let first = name.split(/,|\s*[(\[\/]|\s(?:and|&|with|or|ou|featuring|arr\.)\s|\s&/)[0]
        .replace(/[\]"”?]+/g, '')
        .trim() || name;
    let role = name.slice(name.indexOf(first) + first.length).trim();
    let plain = baseForm(first);

    if(/^(the|a|an) /.test(plain)) return plain.replace(/^\S+ /, '');
    if(AS_WRITTEN.has(plain)
        || /\d/.test(plain)
        || /^(dj|mc|dr\.) /.test(plain)
        || /\s(of|the|in|from|for|to|including)\s/.test(plain)
        || /^josquin des/.test(plain) // always known by first name
        || /^\((performers|manufacturer|publisher|youtube)/i.test(role)) return plain;

    // An uncapitalised word that isn't a name particle means a title or incipit.
    if(first.split(/\s+/).slice(1).some(w => /^\p{Ll}/u.test(w) && !LOWER_PARTICLE.test(w))) return plain;

    let words = first.replace(/\s+(Jr\.?|Sr\.?|II|III)$/, '').split(/\s+/);
    if(words.length == 1) return plain;
    let joined = baseForm(words.join(' '));
    let compound = COMPOUND_SURNAMES.find(s => joined == s || joined.endsWith(` ${s}`));
    if(compound) return compound;
    let start = words.length - 1;
    if(baseForm(words[start - 1]) == 'y' && start >= 2) start -= 2; // Martín y Coll
    // "Du Fay" and "Dufay" should land together, so the particle joins on.
    if(PARTICLE.test(words[start - 1])) return baseForm(words[start - 1] + words[start]);
    return baseForm(words.slice(start).join(' '));
}

// Letters first, then numbers, then the catch-all group.
function rank(creator, key){
    if(creator == UNATTRIBUTED) return 2;
    return /^\p{L}/u.test(key) ? 0 : 1;
}

export function sortByFiling(items, name = item => item){
    return items
        .map(item => {
            let creator = name(item);
            let key = filingKey(creator);
            return {item, creator, key, rank: rank(creator, key)};
        })
        .sort((a, b) => a.rank - b.rank || a.key.localeCompare(b.key) || a.creator.localeCompare(b.creator))
        .map(entry => entry.item);
}
