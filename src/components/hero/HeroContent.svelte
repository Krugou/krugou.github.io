<script lang="ts">
  import {t} from '../../lib/i18n.js';

  let {visible = false, scrollY = 0}: {visible?: boolean; scrollY?: number} = $props();
</script>

<div class="relative z-10 mt-28 sm:mt-20" style="transform: translateY({scrollY * 0.1}px)">
  {#if visible}
    <h1
      class="bg-gradient-to-r from-purple-200 to-blue-400 bg-clip-text text-4xl font-bold text-transparent"
    >
      {$t.hero.title}
    </h1>
    <p class="mx-auto max-w-2xl py-4 text-base leading-relaxed text-zinc-300">
      {$t.hero.description}
    </p>
  {:else}
    <div class="bg-white-10 mx-auto mb-4 h-8 w-64 animate-pulse rounded"></div>
    <div class="bg-white-10 mx-auto h-20 w-96 animate-pulse rounded"></div>
  {/if}
</div>
