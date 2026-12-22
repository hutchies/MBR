// The Browse page's search, filters, sorting and page number, to and from the
// query string. Only what differs from the default is written.

export const SEARCH_TYPES = ['simple', 'advanced', 'author', 'citation', 'annotation', 'sources', 'works'];
export const SORTS = ['author', 'oldest', 'newest'];
export const PAGE_SIZES = [10, 25, 50, 100, 'all'];

export const DEFAULT_STATE = {
    search: '', searchType: 'simple', exact: true, tag: false, contributor: false,
    from: false, to: false, initial: false, sort: 'author', perPage: 50, page: 1
};

export function stateToQuery(state){
    let p = new URLSearchParams();
    for(let key of Object.keys(DEFAULT_STATE)){
        let value = state[key];
        if(value === undefined || value === DEFAULT_STATE[key]) continue;
        if(key == 'exact') p.set('exact', '0');
        else if(value) p.set(key, value);
    }
    return p.toString();
}

// Links get edited and truncated, so anything unrecognised falls back to the default.
export function queryToState(query){
    let p = new URLSearchParams(query);
    let oneOf = (key, allowed) => allowed.find(v => String(v) == p.get(key)) ?? DEFAULT_STATE[key];
    let year = key => /^\d{4}$/.test(p.get(key) || '') ? Number(p.get(key)) : false;
    return {
        search: p.get('search') || '',
        searchType: oneOf('searchType', SEARCH_TYPES),
        exact: p.get('exact') != '0',
        tag: p.get('tag') || false,
        contributor: p.get('contributor') || false,
        from: year('from'),
        to: year('to'),
        initial: p.get('initial') || false,
        sort: oneOf('sort', SORTS),
        perPage: oneOf('perPage', PAGE_SIZES),
        page: Math.max(1, parseInt(p.get('page')) || 1)
    };
}
