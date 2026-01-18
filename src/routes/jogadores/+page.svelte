<script lang="ts">
	import PlayersTable from '$lib/components/PlayersTable.svelte';
	import { type Player, Membership, Position } from '$lib/types';

	// Mock Data using Svelte 5 state
	let players = $state<Player[]>([
		{
			id: '1',
			shirt: 10,
			name: 'Pelé',
			membership: Membership.Mensalista,
			position: Position.Atacante
		},
		{
			id: '2',
			shirt: 5,
			name: 'Casemiro',
			membership: Membership.Avulso,
			position: Position.Volante
		},
		{
			id: '3',
			shirt: 1,
			name: 'Alisson',
			membership: Membership.Convidado,
			position: Position.Goleiro
		}
	]);
</script>

<div class="space-y-4 p-4">
	<header class="flex items-center justify-between">
		<h1 class="h2">Jogadores</h1>
	</header>

	<PlayersTable {players} />
</div>
