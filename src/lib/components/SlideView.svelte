<script lang="ts">
	import type { Slide } from '#lib/data/slidesData';
	import GlossaryPopover from './GlossaryPopover.svelte';
	import { glossaryData, type GlossaryTerm } from '#lib/data/glossary';
	import { onDestroy } from 'svelte';

	interface Props {
		slide: Slide;
		searchQuery: string;
		fontScale?: number;
	}

	let { slide, searchQuery, fontScale = 100 }: Props = $props();

	let activeTerm = $state<GlossaryTerm | null>(null);
	let activeTargetElem = $state<HTMLElement | null>(null);
	let targetRect = $state<DOMRect | null>(null);
	let isPinned = $state(false);
	let closeTimeout: ReturnType<typeof setTimeout> | null = null;
	let openTimeout: ReturnType<typeof setTimeout> | null = null;

	// Reset tooltip when slide changes
	$effect(() => {
		const _ = slide.id;
		closePopover();
	});

	function closePopover() {
		if (openTimeout) {
			clearTimeout(openTimeout);
			openTimeout = null;
		}
		if (closeTimeout) {
			clearTimeout(closeTimeout);
			closeTimeout = null;
		}
		activeTerm = null;
		activeTargetElem = null;
		targetRect = null;
		isPinned = false;
	}

	function updateTargetPosition() {
		if (activeTargetElem && activeTerm) {
			const rect = activeTargetElem.getBoundingClientRect();
			if (rect.bottom < 0 || rect.top > window.innerHeight) {
				closePopover();
			} else {
				targetRect = rect;
			}
		}
	}

	function handlePointerOver(e: MouseEvent) {
		if (isPinned) return;
		const target = (e.target as HTMLElement)?.closest('[data-term]') as HTMLElement | null;
		if (target) {
			const termId = target.getAttribute('data-term');
			if (termId && glossaryData[termId]) {
				if (closeTimeout) {
					clearTimeout(closeTimeout);
					closeTimeout = null;
				}
				if (activeTerm?.id === termId) {
					return;
				}
				if (openTimeout) {
					clearTimeout(openTimeout);
					openTimeout = null;
				}
				openTimeout = setTimeout(() => {
					if (!isPinned) {
						activeTerm = glossaryData[termId];
						activeTargetElem = target;
						targetRect = target.getBoundingClientRect();
					}
					openTimeout = null;
				}, 500);
			}
		}
	}

	function handlePointerOut(e: MouseEvent) {
		if (openTimeout) {
			clearTimeout(openTimeout);
			openTimeout = null;
		}
		if (isPinned) return;
		const target = (e.target as HTMLElement)?.closest('[data-term]');
		if (target) {
			closeTimeout = setTimeout(() => {
				if (!isPinned) {
					activeTerm = null;
					activeTargetElem = null;
					targetRect = null;
				}
			}, 250);
		}
	}

	function handleClick(e: MouseEvent) {
		const target = (e.target as HTMLElement)?.closest('[data-term]') as HTMLElement | null;
		if (target) {
			const termId = target.getAttribute('data-term');
			if (termId && glossaryData[termId]) {
				if (openTimeout) {
					clearTimeout(openTimeout);
					openTimeout = null;
				}
				if (closeTimeout) {
					clearTimeout(closeTimeout);
					closeTimeout = null;
				}
				if (isPinned && activeTerm?.id === termId) {
					closePopover();
					return;
				}
				activeTerm = glossaryData[termId];
				activeTargetElem = target;
				targetRect = target.getBoundingClientRect();
				isPinned = true;
			}
		}
	}

	function handlePopoverMouseEnter() {
		if (openTimeout) {
			clearTimeout(openTimeout);
			openTimeout = null;
		}
		if (closeTimeout) {
			clearTimeout(closeTimeout);
			closeTimeout = null;
		}
	}

	function handlePopoverMouseLeave() {
		if (!isPinned) {
			closeTimeout = setTimeout(() => {
				if (!isPinned) {
					activeTerm = null;
					activeTargetElem = null;
					targetRect = null;
				}
			}, 250);
		}
	}

	onDestroy(() => {
		if (openTimeout) clearTimeout(openTimeout);
		if (closeTimeout) clearTimeout(closeTimeout);
	});

	function highlightText(html: string, query: string) {
		if (!query || !query.trim()) return html;
		const cleanQuery = query.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
		const regex = new RegExp(`(?![^<]*>)(${cleanQuery})`, 'gi');
		return html.replace(
			regex,
			'<mark class="bg-cyan-500/40 text-cyan-200 px-0.5 rounded font-bold shadow-[0_0_8px_#00f0ff]">$1</mark>'
		);
	}
</script>

<svelte:window
	onkeydown={(e) => {
		if (e.key === 'Escape' && activeTerm) {
			closePopover();
		}
	}}
	onpointerdown={(e) => {
		if (activeTerm) {
			const el = e.target as HTMLElement | null;
			if (!el?.closest('[data-term]') && !el?.closest('[role="dialog"]')) {
				closePopover();
			}
		}
	}}
	onscrollcapture={updateTargetPosition}
	onresize={updateTargetPosition}
/>

<!-- svelte-ignore a11y_mouse_events_have_key_events -->
<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<div
	role="region"
	aria-label="Слайд презентації"
	class="slide-viewport h-full flex flex-col justify-between p-2 lg:p-3 overflow-y-auto xl:overflow-hidden select-text transition-all duration-150"
	style="--font-scale: {fontScale / 100}; font-size: calc(12px * var(--font-scale, 1));"
	onmouseover={handlePointerOver}
	onmouseout={handlePointerOut}
	onclick={handleClick}
>
	{#if slide.layout === 'custom-m1'}
		<!-- 3-column layout matching Screenshot 102050 -->
		<div class="grid grid-cols-1 md:grid-cols-3 gap-2.5 h-full items-stretch">
			<!-- Column 1 -->
			<div class="flex flex-col gap-2 justify-between">
				<!-- Card 0: Що таке тестування -->
				<div class="border border-cyan-400 bg-black/80 rounded-lg p-2.5 text-xs text-white">
					{#if slide.cards[0]?.title}
						<h3 class="font-bold text-sm text-cyan-300 mb-1 leading-tight">
							{@html highlightText(slide.cards[0].title, searchQuery)}
						</h3>
					{/if}
					{@html highlightText(slide.cards[0]?.contentHtml || '', searchQuery)}
				</div>

				<!-- Card 1: Software Quality -->
				<div class="border border-cyan-400 bg-black/80 rounded-lg p-2.5 text-xs text-white">
					{#if slide.cards[1]?.title}
						<h3 class="font-bold text-sm text-cyan-300 mb-1 leading-tight">
							{@html highlightText(slide.cards[1].title, searchQuery)}
						</h3>
					{/if}
					{@html highlightText(slide.cards[1]?.contentHtml || '', searchQuery)}
				</div>

				<!-- Card 2: Testing goals -->
				<div class="border border-cyan-400 bg-black/80 rounded-lg p-2.5 text-xs text-white">
					{#if slide.cards[2]?.title}
						<h3 class="font-bold text-sm text-cyan-300 mb-1 leading-tight">
							{@html highlightText(slide.cards[2].title, searchQuery)}
						</h3>
					{/if}
					{@html highlightText(slide.cards[2]?.contentHtml || '', searchQuery)}
				</div>

				<!-- Card 3: Testing stages -->
				<div class="border border-cyan-400 bg-black/80 rounded-lg p-2.5 text-xs text-white">
					{#if slide.cards[3]?.title}
						<h3 class="font-bold text-sm text-cyan-300 mb-1 leading-tight">
							{@html highlightText(slide.cards[3].title, searchQuery)}
						</h3>
					{/if}
					{@html highlightText(slide.cards[3]?.contentHtml || '', searchQuery)}
				</div>
			</div>

			<!-- Column 2 -->
			<div class="flex flex-col gap-2 justify-between">
				<!-- Card 4: STLC -->
				<div class="border border-cyan-400 bg-black/80 rounded-lg p-2.5 text-xs text-white flex-1">
					{#if slide.cards[4]?.title}
						<h3 class="font-bold text-sm text-cyan-300 mb-1 leading-tight">
							{@html highlightText(slide.cards[4].title, searchQuery)}
						</h3>
					{/if}
					{@html highlightText(slide.cards[4]?.contentHtml || '', searchQuery)}
				</div>

				<!-- Card 5: Тест дизайн -->
				<div class="border border-cyan-400 bg-black/80 rounded-lg p-2.5 text-xs text-white">
					{#if slide.cards[5]?.title}
						<h3 class="font-bold text-sm text-cyan-300 mb-1 leading-tight">
							{@html highlightText(slide.cards[5].title, searchQuery)}
						</h3>
					{/if}
					{@html highlightText(slide.cards[5]?.contentHtml || '', searchQuery)}
				</div>
			</div>

			<!-- Column 3 -->
			<div class="flex flex-col gap-2 justify-between">
				<!-- Card 6: Основні пункти тест плану -->
				<div class="border border-cyan-400 bg-black/80 rounded-lg p-2.5 text-xs text-white flex-1">
					{#if slide.cards[6]?.title}
						<h3 class="font-bold text-sm text-cyan-300 mb-1 leading-tight">
							{@html highlightText(slide.cards[6].title, searchQuery)}
						</h3>
					{/if}
					{@html highlightText(slide.cards[6]?.contentHtml || '', searchQuery)}
				</div>

				<!-- Card 7: Test Plan -->
				<div class="border border-cyan-400 bg-black/80 rounded-lg p-2.5 text-xs text-white">
					{#if slide.cards[7]?.title}
						<h3 class="font-bold text-sm text-cyan-300 mb-1 leading-tight">
							{@html highlightText(slide.cards[7].title, searchQuery)}
						</h3>
					{/if}
					{@html highlightText(slide.cards[7]?.contentHtml || '', searchQuery)}
				</div>
			</div>
		</div>
	{:else if slide.layout === 'custom-m3'}
		<!-- 3-column layout matching Screenshot 102104 -->
		<div class="grid grid-cols-1 md:grid-cols-3 gap-2.5 h-full items-stretch">
			<!-- Col 1: V & V -->
			<div class="flex flex-col gap-2.5 justify-between">
				<div class="border border-cyan-400 bg-black/80 rounded-lg p-3 text-xs text-white flex-1">
					<h3 class="font-bold text-sm text-cyan-300 mb-1.5">{slide.cards[0]?.title}</h3>
					{@html highlightText(slide.cards[0]?.contentHtml || '', searchQuery)}
				</div>
				<div class="border border-cyan-400 bg-black/80 rounded-lg p-3 text-xs text-white flex-1">
					<h3 class="font-bold text-sm text-cyan-300 mb-1.5">{slide.cards[1]?.title}</h3>
					{@html highlightText(slide.cards[1]?.contentHtml || '', searchQuery)}
				</div>
			</div>

			<!-- Col 2: Test Design Techniques -->
			<div
				class="border border-cyan-400 bg-black/80 rounded-lg p-3 text-xs text-white flex flex-col"
			>
				<h3 class="font-bold text-sm text-cyan-300 mb-2">{slide.cards[2]?.title}</h3>
				{@html highlightText(slide.cards[2]?.contentHtml || '', searchQuery)}
			</div>

			<!-- Col 3: Severity vs Priority -->
			<div
				class="border border-cyan-400 bg-black/80 rounded-lg p-3 text-xs text-white flex flex-col"
			>
				<h3 class="font-bold text-sm text-cyan-300 mb-2">{slide.cards[3]?.title}</h3>
				{@html highlightText(slide.cards[3]?.contentHtml || '', searchQuery)}
			</div>
		</div>
	{:else if slide.layout === 'custom-m4'}
		<!-- 3-column layout matching Screenshot 102107 -->
		<div class="grid grid-cols-1 md:grid-cols-3 gap-2.5 h-full items-stretch">
			<!-- Col 1: Test Case & Check list -->
			<div class="flex flex-col gap-2.5 justify-between">
				<div class="border border-cyan-400 bg-black/80 rounded-lg p-3 text-xs text-white flex-1">
					<h3 class="font-bold text-sm text-cyan-300 mb-1.5">{slide.cards[0]?.title}</h3>
					{@html highlightText(slide.cards[0]?.contentHtml || '', searchQuery)}
				</div>
				<div class="border border-cyan-400 bg-black/80 rounded-lg p-3 text-xs text-white">
					<h3 class="font-bold text-sm text-cyan-300 mb-1.5">{slide.cards[1]?.title}</h3>
					{@html highlightText(slide.cards[1]?.contentHtml || '', searchQuery)}
				</div>
			</div>

			<!-- Col 2: Defect / Error / Bug / Failure -->
			<div
				class="border border-cyan-400 bg-black/80 rounded-lg p-3 text-xs text-white flex flex-col"
			>
				<h3 class="font-bold text-sm text-cyan-300 mb-2">{slide.cards[2]?.title}</h3>
				{@html highlightText(slide.cards[2]?.contentHtml || '', searchQuery)}
			</div>

			<!-- Col 3: Bug Report -->
			<div
				class="border border-cyan-400 bg-black/80 rounded-lg p-3 text-xs text-white flex flex-col"
			>
				<h3 class="font-bold text-sm text-cyan-300 mb-2">{slide.cards[3]?.title}</h3>
				{@html highlightText(slide.cards[3]?.contentHtml || '', searchQuery)}
			</div>
		</div>
	{:else if slide.layout === 'custom-solid'}
		<!-- 2-column layout matching Screenshot 102131 (SOLID) -->
		<div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 h-full items-stretch">
			<!-- Col 1: SRP + OCP -->
			<div class="flex flex-col gap-2.5 justify-between">
				<div class="border border-cyan-400 bg-black/80 rounded-lg p-3 text-xs text-white flex-1">
					<h3 class="font-bold text-sm text-cyan-300 mb-1.5">{slide.cards[0]?.title}</h3>
					{@html highlightText(slide.cards[0]?.contentHtml || '', searchQuery)}
				</div>
				<div class="border border-cyan-400 bg-black/80 rounded-lg p-3 text-xs text-white flex-1">
					<h3 class="font-bold text-sm text-cyan-300 mb-1.5">{slide.cards[1]?.title}</h3>
					{@html highlightText(slide.cards[1]?.contentHtml || '', searchQuery)}
				</div>
			</div>

			<!-- Col 2: LSP + ISP + DIP -->
			<div class="flex flex-col gap-2.5 justify-between">
				<div class="border border-cyan-400 bg-black/80 rounded-lg p-2.5 text-xs text-white flex-1">
					<h3 class="font-bold text-xs text-cyan-300 mb-1">{slide.cards[2]?.title}</h3>
					{@html highlightText(slide.cards[2]?.contentHtml || '', searchQuery)}
				</div>
				<div class="border border-cyan-400 bg-black/80 rounded-lg p-2.5 text-xs text-white flex-1">
					<h3 class="font-bold text-xs text-cyan-300 mb-1">{slide.cards[3]?.title}</h3>
					{@html highlightText(slide.cards[3]?.contentHtml || '', searchQuery)}
				</div>
				<div class="border border-cyan-400 bg-black/80 rounded-lg p-2.5 text-xs text-white flex-1">
					<h3 class="font-bold text-xs text-cyan-300 mb-1">{slide.cards[4]?.title}</h3>
					{@html highlightText(slide.cards[4]?.contentHtml || '', searchQuery)}
				</div>
			</div>
		</div>
	{:else if slide.layout === 'grid-3'}
		<!-- 3-column layout for 3-card slides -->
		<div
			class="grid grid-cols-1 md:grid-cols-3 gap-2.5 h-full items-stretch overflow-y-auto xl:overflow-hidden"
		>
			{#each slide.cards as card}
				<div
					class="border border-cyan-400 bg-black/80 rounded-lg p-3 lg:p-3.5 text-xs text-white flex flex-col justify-between overflow-y-auto"
				>
					{#if card.title}
						<h3 class="font-bold text-sm text-cyan-300 mb-2 leading-tight">
							{@html highlightText(card.title, searchQuery)}
						</h3>
					{/if}
					<div class="flex-1">
						{@html highlightText(card.contentHtml || '', searchQuery)}
					</div>
				</div>
			{/each}
		</div>
	{:else if slide.layout === 'grid-2'}
		<!-- 2-column layout for standard 2-card slides -->
		<div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 h-full items-stretch">
			{#each slide.cards as card}
				<div
					class="border border-cyan-400 bg-black/80 rounded-lg p-3 lg:p-4 text-xs text-white flex flex-col"
				>
					{#if card.title}
						<h3 class="font-bold text-sm text-cyan-300 mb-2 leading-tight">
							{@html highlightText(card.title, searchQuery)}
						</h3>
					{/if}
					<div class="flex-1">
						{@html highlightText(card.contentHtml || '', searchQuery)}
					</div>
				</div>
			{/each}
		</div>
	{:else}
		<!-- 1-card full slide (grid-1) -->
		<div class="h-full flex flex-col">
			{#each slide.cards as card}
				<div
					class="border border-cyan-400 bg-black/80 rounded-lg p-3 lg:p-4 text-xs text-white h-full flex flex-col"
				>
					{#if card.title}
						<h3 class="font-bold text-base text-cyan-300 mb-2 leading-tight">
							{@html highlightText(card.title, searchQuery)}
						</h3>
					{/if}
					<div class="flex-1">
						{@html highlightText(card.contentHtml || '', searchQuery)}
					</div>
				</div>
			{/each}
		</div>
	{/if}
</div>

<!-- Global Glossary Tooltip Popover -->
<GlossaryPopover
	term={activeTerm}
	{targetRect}
	{isPinned}
	onClose={closePopover}
	onMouseEnter={handlePopoverMouseEnter}
	onMouseLeave={handlePopoverMouseLeave}
/>

<style>
	.slide-viewport {
		font-size: calc(12px * var(--font-scale, 1));
	}
	.slide-viewport :global(h3) {
		font-size: calc(13.5px * var(--font-scale, 1));
	}
	.slide-viewport :global(h4) {
		font-size: calc(12.5px * var(--font-scale, 1));
	}
	.slide-viewport :global(p),
	.slide-viewport :global(li),
	.slide-viewport :global(span) {
		font-size: calc(11.5px * var(--font-scale, 1));
		line-height: 1.35;
	}
	.slide-viewport :global(pre),
	.slide-viewport :global(code) {
		font-size: calc(11px * var(--font-scale, 1));
	}
	.slide-viewport :global(.term-tip) {
		border-bottom: 1.5px dashed rgba(34, 211, 238, 0.75);
		cursor: help;
		color: #a5f3fc;
		display: inline-block;
		transition:
			color 0.15s ease,
			border-color 0.15s ease,
			text-shadow 0.15s ease;
	}
	.slide-viewport :global(.term-tip:hover),
	.slide-viewport :global(.term-tip:focus-visible) {
		color: #ffffff;
		border-bottom-color: #38bdf8;
		text-shadow: 0 0 10px rgba(0, 240, 255, 0.8);
		outline: none;
	}

	/* UI / UX Stylized Tag Badges */
	.slide-viewport :global(.badge-tag) {
		display: inline-flex;
		align-items: center;
		padding: 1.5px 6px;
		border-radius: 6px;
		font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
		font-size: 9px;
		line-height: 1.2;
		font-weight: 600;
		white-space: nowrap;
		vertical-align: middle;
	}
	.slide-viewport :global(.badge-commercial) {
		background-color: rgba(6, 78, 59, 0.7);
		color: #6ee7b7;
		border: 1px solid rgba(16, 185, 129, 0.6);
		box-shadow: 0 0 8px rgba(16, 185, 129, 0.2);
	}
	.slide-viewport :global(.badge-pet) {
		background-color: rgba(59, 7, 100, 0.7);
		color: #d8b4fe;
		border: 1px solid rgba(168, 85, 247, 0.6);
		box-shadow: 0 0 8px rgba(168, 85, 247, 0.2);
	}
	.slide-viewport :global(.badge-daily) {
		background-color: rgba(8, 51, 68, 0.7);
		color: #67e8f9;
		border: 1px solid rgba(6, 182, 212, 0.6);
		box-shadow: 0 0 8px rgba(6, 182, 212, 0.2);
	}
	.slide-viewport :global(.badge-legacy) {
		background-color: rgba(30, 41, 59, 0.7);
		color: #cbd5e1;
		border: 1px solid rgba(100, 116, 139, 0.6);
	}
</style>
