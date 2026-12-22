import { expect, it } from 'vitest';
import { DEFAULT_STATE, queryToState, stateToQuery } from '../src/lib/browse_state.js';

it('writes nothing for the default view', () => {
    expect(stateToQuery(DEFAULT_STATE)).toBe('');
    expect(queryToState('')).toEqual(DEFAULT_STATE);
});

it('round-trips every setting', () => {
    let state = {
        search: 'works:(Mahler OR "Ives & co") 50%', searchType: 'advanced', exact: false, tag: 'Jazz',
        contributor: 'Andreas Giger', from: 1950, to: 1999, initial: 'b', sort: 'newest', perPage: 'all', page: 3
    };
    expect(queryToState(stateToQuery(state))).toEqual(state);
});

it('still reads links made before filters were saved', () => {
    expect(queryToState('?searchType=works&search=Mahler')).toMatchObject({searchType: 'works', search: 'Mahler', page: 1});
});

it('ignores values it does not recognise', () => {
    expect(queryToState('?searchType=x&sort=y&perPage=7&from=19&page=-2&page=z')).toEqual(DEFAULT_STATE);
});
