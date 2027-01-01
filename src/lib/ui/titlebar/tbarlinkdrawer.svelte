<!-- The titlebar's links rolled up into a "more" button, for when the window is too narrow to show them side by side.
     The button is at the window's right edge, so the drawer lines up with it on the right and extends to the left. -->
<script lang="ts">
    import type { LinkTemp } from '#lib/data';
    import { AppState, MORE_LOD_ICON, MORE_DOL_ICON, MORE_D_NOFILL_ICON, MORE_L_NOFILL_ICON } from '#lib/config';
    import TbarDrawer from './tbardrawer.svelte';
    import TbarLinkBtn from './tbarlinkbtn.svelte';

    let { links }: { links: LinkTemp[] } = $props();

    let lightmode: boolean = $derived(AppState.theme === 'light');
</script>


<TbarDrawer
    icon={lightmode ? MORE_D_NOFILL_ICON : MORE_L_NOFILL_ICON}
    selicon={lightmode ? MORE_LOD_ICON : MORE_DOL_ICON}
    label="Links"
    align="right"
>
  {#each links as link}
    <TbarLinkBtn type={link.type} url={link.url} />
  {/each}
</TbarDrawer>
