<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import ErrorFallback from '#lib/components/ErrorFallback.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>AQA Interview Dashboard & Cheat Sheet</title>
</svelte:head>

<!-- Перший елемент сторінки: Tab, Enter, і бічне меню пройдено (A11Y-SKIP-LINK) -->
<a
	href="#main-content"
	class="no-print sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-cyan-400 focus:text-[#050a12] focus:text-sm focus:font-bold"
>
	Перейти до вмісту
</a>

<svelte:boundary>
	{@render children()}
	{#snippet failed(error, reset)}
		<ErrorFallback {error} {reset} />
	{/snippet}
</svelte:boundary>
