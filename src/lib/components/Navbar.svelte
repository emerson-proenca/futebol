<script lang="ts">
	import { page } from '$app/state';
	import { Table, Volleyball, Users } from '@lucide/svelte';
	import { Navigation } from '@skeletonlabs/skeleton-svelte';

	const links = [
		{ label: 'Times', href: '/times', icon: Table },
		{ label: 'Jogos', href: '/jogos', icon: Volleyball },
		{ label: 'Jogadores', href: '/jogadores', icon: Users }
	];

	const isActive = (path: string) => page.url.pathname.startsWith(path);
</script>

<Navigation
	layout="bar"
	class="pb-safe w-full border-t border-surface-200-800 bg-surface-50-950 shadow-2xl"
>
	<Navigation.Menu class="grid w-full grid-cols-3 items-center">
		{#each links as link (link.href)}
			{@const active = isActive(link.href)}
			{@const Icon = link.icon}

			<Navigation.TriggerAnchor
				href={link.href}
				class="flex flex-col items-center justify-center py-3 transition-all
                {active ? 'text-primary-500' : 'text-surface-600-300'}"
			>
				<Icon class="size-6 transition-transform {active ? 'scale-110' : 'scale-100'}" />

				<Navigation.TriggerText class="mt-1 text-[10px] font-bold tracking-wider uppercase">
					{link.label}
				</Navigation.TriggerText>
			</Navigation.TriggerAnchor>
		{/each}
	</Navigation.Menu>
</Navigation>
