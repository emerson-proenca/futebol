<script lang="ts">
	import { type Player, Membership, Position } from '$lib/types';
	import { Search, ArrowUp, ArrowDown, ArrowUpDown } from '@lucide/svelte';

	// Svelte 5 props
	let { players = [] as Player[] } = $props();

	// --- Local State ---
	let searchQuery = $state('');
	let sortKey = $state<keyof Player>('name');
	let sortDirection = $state<'asc' | 'desc'>('asc');

	// --- Sorting Logic ---
	function toggleSort(key: keyof Player) {
		if (sortKey === key) {
			sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
		} else {
			sortKey = key;
			sortDirection = 'asc';
		}
	}

	// --- Derived Data (The "Engine") ---
	// This automatically updates whenever searchQuery, sortKey, or sortDirection changes
	const processedPlayers = $derived(
		players
			.filter((p) => {
				const searchLower = searchQuery.toLowerCase();
				return (
					p.name.toLowerCase().includes(searchLower) ||
					p.position.toLowerCase().includes(searchLower) ||
					p.shirt.toString().includes(searchLower)
				);
			})
			.sort((a, b) => {
				const valA = a[sortKey];
				const valB = b[sortKey];

				if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
				if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
				return 0;
			})
	);

	const SortIcon = $derived(sortDirection === 'asc' ? ArrowUp : ArrowDown);
</script>

<div class="mb-4">
	<div
		class="input-group grid-cols-[auto_1fr_auto] divide-x divide-surface-200-800 border border-surface-200-800 bg-surface-50-950"
	>
		<div class="input-group-cell flex items-center px-3">
			<Search size={18} class="opacity-50" />
		</div>
		<input
			type="search"
			bind:value={searchQuery}
			placeholder="Buscar jogador..."
			class="border-none bg-transparent focus:ring-0"
		/>
	</div>
</div>

<div class="table-container shadow-xl">
	<table class="table-hover table w-full table-fixed bg-surface-50-950">
		<thead>
			<tr>
				<th class="w-20" onclick={() => toggleSort('shirt')}>
					<div class="flex items-center gap-1">
						Nº {#if sortKey === 'shirt'}
							<SortIcon size={16} />
						{:else}
							<ArrowUpDown size={16} class="opacity-30" />
						{/if}
					</div>
				</th>

				<th onclick={() => toggleSort('name')}>
					<div class="flex items-center gap-1">
						Nome {#if sortKey === 'name'}
							<SortIcon size={16} />
						{:else}
							<ArrowUpDown size={16} class="opacity-30" />
						{/if}
					</div>
				</th>

				<th onclick={() => toggleSort('position')}>
					<div class="flex items-center gap-1">
						Posição {#if sortKey === 'position'}
							<SortIcon size={16} />
						{:else}
							<ArrowUpDown size={16} class="opacity-30" />
						{/if}
					</div>
				</th>

				<th onclick={() => toggleSort('membership')}>
					<div class="flex items-center gap-1">
						Tipo {#if sortKey === 'membership'}
							<SortIcon size={16} />
						{:else}
							<ArrowUpDown size={16} class="opacity-30" />
						{/if}
					</div>
				</th>
			</tr>
		</thead>
		<tbody>
			{#each processedPlayers as player (player.id)}
				<tr class="cursor-pointer">
					<td class="truncate font-medium">#{player.shirt}</td>
					<td class="truncate font-medium">{player.name}</td>
					<td class="truncate font-medium">{player.position}</td>
					<td class="truncate font-medium">{player.membership}</td>
				</tr>
			{:else}
				<tr>
					<td colspan="4" class="text-center py-10 opacity-50 italic">
						Nenhum jogador encontrado.
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>
