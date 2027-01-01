<!-- The end of every page: a site map, and the site's version at the very bottom -->
<script lang="ts">
    import { ABOUT_PAGECFGS, AppConfig, AppState, HOME_PAGECFG } from '#lib/config';
    import { BASIC_INFO } from '#lib/data';
    import { version } from '../../../../package.json';

    const name = `${BASIC_INFO.first_name} ${BASIC_INFO.last_name}`;
    const year = new Date().getFullYear();

    const columns = [
        { title: "Site", pages: [HOME_PAGECFG] },
        { title: "Resumé", pages: ABOUT_PAGECFGS },
    ];

    let darkmode: boolean = $derived(AppState.theme === 'dark');
</script>


<footer class="sitefooter" class:dark={darkmode}>
    <div class="content" style:max-width="{AppConfig.contentmaxwidth}px">
        <nav class="sitemap" aria-label="Site map">
          {#each columns as column (column.title)}
            <div>
                <h2>{column.title}</h2>
                <ul>
                  {#each column.pages as pg (pg.id)}
                    <li><a href={pg.url} aria-current={AppState.page.url === pg.url ? "page" : undefined}>{pg.name}</a></li>
                  {/each}
                </ul>
            </div>
          {/each}
        </nav>

        <div class="colophon">
            <span>© {year} {name}</span>
            <span>v{version}</span>
        </div>
    </div>
</footer>


<style>
    /* Desktop: the same side padding as .section, to clear the floating sidebar */
    .sitefooter {
        --text: #202020;
        --muted: #606060;
        --line: rgba(48, 48, 48, 0.14);
        display: flex;
        box-sizing: border-box;
        justify-content: center;
        align-self: stretch;
        padding: 48px 25px 16px 85px;
        color: var(--text);
        font-family: 'Mulish', sans-serif;
    }
    .sitefooter.dark {
        --text: #FFFFFF;
        --muted: #A8A8A8;
        --line: rgba(255, 255, 255, 0.14);
    }
    .content {
        display: flex;
        box-sizing: border-box;
        flex-direction: column;
        align-items: center;
        gap: 28px;
        width: 100%;
        padding-top: 28px;
        border-top: 1px solid var(--line);
    }
    .sitemap {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 32px 80px;
    }
    h2 {
        margin: 0 0 8px;
        color: var(--muted);
        font-size: 14px;
        font-weight: 600;
        letter-spacing: 0.06em;
        text-transform: uppercase;
    }
    ul { margin: 0; padding: 0; list-style: none; }
    .sitemap ul { columns: 2; column-gap: 32px; }
    .sitemap div:first-child ul { columns: 1; }
    a {
        display: block;
        padding: 6px 0;
        color: inherit;
        font-size: 16px;
        text-decoration: none;
    }
    a:hover, a:focus-visible, a[aria-current="page"] { text-decoration: underline; text-underline-offset: 4px; }
    .colophon {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        color: var(--muted);
        font-size: 13px;
    }
    @media (max-width: 719px) {
        .sitefooter { padding: 40px 16px 12px; }
    }
</style>
