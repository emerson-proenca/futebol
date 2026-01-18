<script lang="ts">
	import { Dialog } from '@skeletonlabs/skeleton-svelte';
	import { type Player, Membership, Position } from '$lib/types';
	import { X } from '@lucide/svelte';

	// Svelte 5 Props: open state and the player data
	let { open = $bindable(false), player = $state<Player | null>(null) } = $props();

	// Create an array of enums for the select inputs
	const positions = Object.values(Position);
	const memberships = Object.values(Membership);
</script>

<Dialog bind:open positioner="items-end justify-center">
	<Dialog.Backdrop class="bg-surface-backdrop-token" />

	<Dialog.Content class="pb-safe w-full max-w-xl rounded-t-3xl bg-surface-50-950 p-6 shadow-2xl">
		<div class="mb-6 flex items-center justify-between">
			<Dialog.Title class="h3">Editar Jogador</Dialog.Title>
			<button class="hover:bg-surface-hover-token btn-icon" onclick={() => (open = false)}>
				<X />
			</button>
		</div>

		{#if player}
			<form class="space-y-4">
				<label class="label">
					<span>Nome</span>
					<input class="input" type="text" bind:value={player.name} />
				</label>

				<div class="grid grid-cols-2 gap-4">
					<label class="label">
						<span>Nº Camisa</span>
						<input class="input" type="number" bind:value={player.shirt} />
					</label>

					<label class="label">
						<span>Posição</span>
						<select class="select" bind:value={player.position}>
							{#each positions as pos}
								<option value={pos}>{pos}</option>
							{/each}
						</select>
					</label>
				</div>

				<label class="label">
					<span>Mensalidade</span>
					<select class="select" bind:value={player.membership}>
						{#each memberships as member}
							<option value={member}>{member}</option>
						{/each}
					</select>
				</label>

				<div class="flex flex-col gap-2 pt-4">
					<button
						type="button"
						class="btn w-full preset-filled-primary-500"
						onclick={() => (open = false)}
					>
						Salvar Alterações
					</button>
				</div>
			</form>
		{/if}
	</Dialog.Content>
</Dialog>
