import { describe, expect, it } from 'vitest';
import { filingKey, sortByFiling, UNATTRIBUTED } from '../src/lib/filing.js';

describe('filingKey', () => {
    it.each([
        ['Aaron Copland', 'copland'],
        ['Copland', 'copland'],
        ['J. S. Bach', 'bach'],
        ['J.S. Bach', 'bach'],
        ['Ludwig van Beethoven', 'beethoven'],
        ['Antonín Dvořák', 'dvorak'],
        ["Vincent d’Indy", "d'indy"],
        ['Pierre de la Rue', 'rue'],
        ['Edward Van Halen', 'vanhalen'],
        ['Guillaume Du Fay', 'dufay'],
        ['Guillaume Dufay', 'dufay'],
        ['Ralph Vaughan Williams', 'vaughan williams'],
        ['Vaughan Williams', 'vaughan williams'],
        ['Antonio Martín y Coll', 'martin y coll'],
        ['Johann Strauss II', 'strauss'],
        ['Berry Gordy, Jr. (songwriter), The Contours (performers)', 'gordy'],
        ['Mick Jagger and Keith Richards [Rolling Stones]', 'jagger'],
        ['Mozart/Baron Gottfried van Swieten/Handel', 'mozart'],
        ['[Carlo Pallavincino?]', 'pallavincino'],
        ['“Weird Al” Yankovic', 'yankovic'],
        ['Attributed to Josquin', 'josquin'],
        ['Josquin des Prez', 'josquin des prez']
    ])('files the person %s under %s', (name, key) => expect(filingKey(name)).toBe(key));

    it.each([
        ['The Beatles', 'beatles'],
        ['The Beatles (John Lennon, Paul McCartney, George Harrison, Ringo Starr)', 'beatles'],
        ['A Tribe Called Quest', 'tribe called quest'],
        ['Beastie Boys', 'beastie boys'],
        ['Guns N’ Roses', "guns n' roses"],
        ['Color Dreams (manufacturer)', 'color dreams'],
        ['Mass in B Minor', 'mass in b minor'],
        ['Tu decus es decoris/O Maria', 'tu decus es decoris'],
        ['Clemens non Papa', 'clemens non papa'],
        ['2 Live Crew', '2 live crew']
    ])('files the non-person %s as %s', (name, key) => expect(filingKey(name)).toBe(key));
});

it('puts letters first, then numbers, then unattributed', () => {
    expect(sortByFiling([UNATTRIBUTED, '2 Live Crew', 'Frank Zappa', 'Aaron Copland', 'J. S. Bach', 'Bach']))
        .toEqual(['Bach', 'J. S. Bach', 'Aaron Copland', 'Frank Zappa', '2 Live Crew', UNATTRIBUTED]);
});
