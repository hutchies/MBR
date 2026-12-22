<script>
    // @ts-nocheck
    import { goto } from 'elegua';
    import { data, tags } from './lib/shared.svelte.js';

    let query = '';

    $: records = $data.filter(d => !d.deleted);
    $: annotated = records.filter(d => d.annotation).length;

    function search(){
        let q = query.trim();
        goto(q ? `/browse?${new URLSearchParams({search: q})}` : '/browse');
    }
</script>

<section class="finder noprint" aria-label="Find records">
    <form role="search" on:submit|preventDefault={search}>
        <input type="search" aria-label="Search the bibliography" placeholder="Author, title, composer, piece or topic" bind:value={query} />
        <button type="submit">Search</button>
    </form>
    <p class="stats">
        {#if records.length}
            {records.length.toLocaleString('en')} records, {annotated.toLocaleString('en')} with annotations. <a href="/browse">Browse them all</a>
        {:else}
            <a href="/browse">Browse all records</a>
        {/if}
    </p>
    <nav class="tag_nav" aria-label="Browse by period or tradition">
        {#each tags as t}
            <a href={`/browse?${new URLSearchParams({tag: t})}`}>{t}</a>
        {/each}
    </nav>
</section>
<div id="borrowingHome">
<p>For centuries, from medieval chant to today’s classical, jazz, popular, and film music, musicians in the Western musical tradition have reworked existing music into something new. This bibliography represents the current fruits of an ongoing effort to create a comprehensive, indexed, and annotated bibliography of books, articles, and theses that describe these uses of existing music.</p><p>This is a wide field, embracing borrowing, transcription, variations, quotation, paraphrase, parody, modeling, allusion, sampling, and many other ways to rework existing music, from troping and organum to collage and electronic manipulation. We mean our title to encompass the entire range of borrowing and reworking, from creating a new version of something—such as adding counterpoint, arranging a piece for a new medium, or producing a cover of an earlier recording—to making a new piece out of elements drawn from other musical works. In assembling this bibliography, our focus is on published writings that consider the reworking of one or more particular pieces into new compositions or new versions (as opposed to general stylistic allusion or resemblance). We also include sources that consider some aspect of borrowing and reworking as a whole or that assemble lists of borrowings.</p>
<p>The number of books, articles, theses, and other published sources that treat these issues is large and growing. Our aim is to help scholars and others interested in this topic find relevant materials quickly through this searchable database. We hope you will browse as well as search; having materials on all branches of the field side by side makes it possible to see connections between types of borrowing, or similarities between reworking in different eras and repertoires, or tools and methods that have been used in one area of research that could be usefully applied to another. By bringing together all the scholarship on the subject we can find, we also hope to demonstrate how pervasive such borrowing and reworking have been throughout all branches of the Western musical tradition.</p>
</div>

<style>
    .finder {
        margin: 0.4rem 0 1.8rem;
        padding-bottom: 1.5rem;
        border-bottom: 1px solid #ded2c0;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    form {
        display: flex;
        gap: 0.5rem;
    }

    input {
        flex: 1 1 auto;
        min-width: 0;
        min-height: 3rem;
        padding: 0 0.9rem;
        font-size: 1.05rem;
    }

    button {
        padding: 0 1.3rem;
        font-size: 0.95rem;
        font-weight: 700;
    }

    .stats {
        margin: 0.7rem 0 1rem;
        color: #63594c;
        font-size: 0.88rem;
    }

    .tag_nav {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
    }

    .tag_nav a {
        border: 1px solid #d8c8b2;
        border-radius: 6px;
        background: #fffdf8;
        padding: 0.3rem 0.7rem;
        font-size: 0.88rem;
        text-decoration: none;
    }

    .tag_nav a:hover {
        background: #f3e5d2;
    }

    @media (max-width: 700px) {
        .tag_nav a {
            padding: 0.55rem 0.8rem;
        }
    }
</style>
