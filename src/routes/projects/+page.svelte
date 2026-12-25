<script lang="ts">
  import {featuredProject, listingSites, projectGroups} from '../../lib/links.js';
  import {language} from '../../lib/stores.js';
  import {t} from '../../lib/i18n.js';

  // AuroraWatcher is featured on the home page, so it leads the last group here
  const groups = projectGroups.map((group) =>
    group.id === 'other' ? {...group, projects: [featuredProject, ...group.projects]} : group,
  );
</script>

<svelte:head>
  <title>{$t.projectsPage.pageTitle}</title>
  <meta name="description" content={$t.projectsPage.pageDescription} />
</svelte:head>

<div class="mx-auto max-w-5xl px-4 py-10 text-white">
  <h1 class="text-3xl font-bold">{$t.projectsPage.heading}</h1>

  <ul class="mt-4 flex flex-wrap gap-2">
    {#each groups as group (group.id)}
      <li>
        <a href="#{group.id}" class="block rounded-full border border-white/30 px-3 py-1 text-sm">
          {$t.groups[group.id].name} ({group.projects.length})
        </a>
      </li>
    {/each}
  </ul>

  {#each groups as group (group.id)}
    <section id={group.id} aria-labelledby="{group.id}-heading" class="scroll-mt-20 pt-10">
      <h2 id="{group.id}-heading" class="text-2xl font-semibold">{$t.groups[group.id].name}</h2>
      <p class="mt-1">{$t.groups[group.id].intro}</p>
      {#if listingSites[group.id]}
        <a
          href={listingSites[group.id]}
          class="mt-3 inline-block rounded-full border border-white/50 px-4 py-2 text-sm font-semibold"
        >
          {$t.projectsPage.ownSite}: {$t.groups[group.id].name} →
        </a>
      {/if}

      <ul class="mt-4 grid gap-4 md:grid-cols-2">
        {#each group.projects as project (project.title)}
          <li class="bg-card/80 border-border flex flex-col rounded-xl border p-5">
            <div class="flex items-center gap-3">
              <img
                src={project.icon}
                alt=""
                width="48"
                height="48"
                class="h-12 w-12 shrink-0 rounded-md"
                loading="lazy"
              />
              <h3 class="text-lg font-semibold">{project.title}</h3>
            </div>
            <p class="mt-3">{project.description[$language]}</p>
            {#if project.details}
              <p class="mt-2 text-sm">{project.details[$language]}</p>
            {/if}
            <p class="mt-3 text-xs">{project.tags.join(' · ')}</p>
            <div class="mt-auto flex gap-4 pt-4 text-sm font-semibold underline">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="{$t.projectsPage.open}: {project.title}"
              >
                {$t.projectsPage.open}
              </a>
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="{$t.links.sourceCode}: {project.title}"
              >
                {$t.links.source}
              </a>
            </div>
          </li>
        {/each}
      </ul>
    </section>
  {/each}
</div>
