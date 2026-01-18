<script>
	import Navbar from '$lib/components/Navbar.svelte';

	import './layout.css';
	import '@skeletonlabs/skeleton/styles/all.css';
	let { children } = $props();
</script>

<div class="flex h-screen flex-col overflow-hidden">
	<main class="flex-1 overflow-y-auto pb-20">
		{@render children()}
	</main>

	<div class="fixed right-0 bottom-0 left-0 z-50">
		<Navbar />
	</div>
</div>
