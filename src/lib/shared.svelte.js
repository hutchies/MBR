import { derived, writable } from 'svelte/store';
import { pb } from './pb.js';

export let tags = ['General','Monophony to 1300','Polyphony to 1300','1300s','1400s','1500s','1600s','1700s','1800s','1900s','2000s','Jazz','Popular','Film']
//export let data = $state([...localData]);
export let data = writable([]);
// Where "back to results" on a record page goes: the last Browse view, filters included.
export let lastBrowseUrl = writable('/browse');
export let localDataLoaded = writable(false);
export let params = writable({
    logged_in: pb.authStore.isValid, // SDK persists auth in localStorage; don't ask again on reload
    editRecord: false,
    admin: false
});
export let contributors = derived(data, (data) => Array.from(new Set(data.filter(d => d.contributors).flatMap(d => d.contributors))));

export const localDataReady = import('./data.json').then(({ default: localData }) => {
    data.set([...localData]);
    localDataLoaded.set(true);
    return localData;
});
