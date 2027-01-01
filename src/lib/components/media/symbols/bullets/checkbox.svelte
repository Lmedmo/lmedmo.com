<script lang="ts">
    let {
        checked = false,
        color = "#303030",
        size = 20
    }: {
        checked?: boolean,
        color?: string,
        size?: number
    } = $props();
</script>


<!-- Accent rim over a thin accent tint, like the aside pane -->
<svg width={size} height={size} viewBox="0 0 20 20" fill="none" role="img" aria-label={checked ? "Done" : "Not done"} xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="2" width="16" height="16" rx="4.5" fill={color} fill-opacity={checked ? 0.16 : 0.06} stroke={color} stroke-width="1.75" />
  {#if checked}
    <path d="M6 10.4L8.9 13.2L14 7.2" stroke={color} stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" />
  {/if}
</svg>


<style>
    svg { display: block; }
</style>
