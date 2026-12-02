<script lang="ts">
	import type { GlossaryTerm } from '../data/glossary.js';
	import { computePopoverCoords, type TargetRect } from '../utils/popoverPosition.js';
	import { X, Sparkles, Pin } from '@lucide/svelte';

	interface Props {
		term: GlossaryTerm | null;
		targetRect: DOMRect | TargetRect | null;
		isPinned: boolean;
		onClose: () => void;
		onMouseEnter?: () => void;
		onMouseLeave?: () => void;
	}

	let { term, targetRect, isPinned, onClose, onMouseEnter, onMouseLeave }: Props = $props();

	let windowWidth = $state(typeof window !== 'undefined' ? window.innerWidth : 1200);
	let windowHeight = $state(typeof window !== 'undefined' ? window.innerHeight : 800);
	let popoverElem: HTMLDivElement | null = $state(null);

	// Compute strictly bounded, anti-overlap coordinates
	let coords = $derived.by(() => {
		if (!targetRect || typeof window === 'undefined') {
			return {
				placement: 'below' as const,
				left: 0,
				width: 360,
				maxHeight: 280,
				top: 0,
				styleString: 'display: none;'
			};
		}

		return computePopoverCoords(
			targetRect,
			{ innerWidth: windowWidth, innerHeight: windowHeight },
			{ gap: 10, margin: 12, preferredWidth: 380, preferredHeight: 260 }
		);
	});
</script>

<svelte:window bind:innerWidth={windowWidth} bind:innerHeight={windowHeight} />

{#if term && targetRect}
	<div
		bind:this={popoverElem}
		role="dialog"
		tabindex="-1"
		aria-label={term.name}
		class="popover-container fixed z-50 rounded-2xl bg-[#030712]/95 backdrop-blur-xl border-2 border-cyan-400 text-white p-3 shadow-[0_0_30px_rgba(0,240,255,0.35)] transition-opacity duration-150 select-text overflow-y-auto"
		style={coords.styleString}
		onmouseenter={onMouseEnter}
		onmouseleave={onMouseLeave}
	>
		<!-- Top Bar: Title, Category Badge, Pin & Close -->
		<div class="flex items-start justify-between gap-2 pb-2 mb-2.5 border-b border-cyan-900/60">
			<div class="flex-1 min-w-0">
				<div class="flex items-center gap-2 flex-wrap mb-1">
					<h3
						class="font-extrabold text-sm md:text-base text-cyan-200 tracking-tight leading-tight flex items-center gap-1.5"
					>
						<Sparkles class="w-3.5 h-3.5 text-cyan-400 shrink-0" />
						<span>{term.name}</span>
					</h3>
					<span
						class="text-[9px] font-mono px-2 py-0.5 rounded-full bg-cyan-950/90 text-cyan-300 border border-cyan-500/50"
					>
						{term.category}
					</span>
				</div>
			</div>

			<div class="flex items-center gap-1 shrink-0">
				{#if isPinned}
					<span
						class="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-950/90 text-emerald-300 border border-emerald-500/50 flex items-center gap-1"
						title="Тултип зафіксовано. Натисніть Esc або хрестик, щоб закрити"
					>
						<Pin class="w-2.5 h-2.5" /> Зафіксовано
					</span>
				{/if}
				<button
					type="button"
					onclick={onClose}
					class="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-cyan-950/80 border border-transparent hover:border-cyan-500/50 transition-colors"
					aria-label="Закрити тултип"
				>
					<X class="w-4 h-4" />
				</button>
			</div>
		</div>

		<!-- Body: Що це & Як працює -->
		<div class="space-y-2.5 text-xs">
			<div class="p-2 rounded-xl bg-cyan-950/20 border border-cyan-500/20">
				<p class="text-[11px] font-bold text-cyan-300 mb-0.5 flex items-center gap-1">
					<span>📌</span> Що це:
				</p>
				<p class="text-[11px] text-slate-200 leading-relaxed">
					{term.whatIsIt}
				</p>
			</div>

			<div class="p-2 rounded-xl bg-[#091526]/80 border border-cyan-900/40">
				<p class="text-[11px] font-bold text-emerald-300 mb-0.5 flex items-center gap-1">
					<span>⚙️</span> Як працює:
				</p>
				<p class="text-[11px] text-slate-300 leading-relaxed">
					{term.howItWorks}
				</p>
			</div>
		</div>

		<!-- Footer micro-hint -->
		<div
			class="mt-2.5 pt-1.5 border-t border-cyan-950/40 flex items-center justify-between text-[10px] text-slate-400 font-mono"
		>
			<span>
				{isPinned ? 'Клікніть поза вікном або Esc' : 'Клікніть на слово, щоб зафіксувати'}
			</span>
			<span class="text-cyan-500">AQA Cheatsheet</span>
		</div>
	</div>
{/if}

<style>
	.popover-container::-webkit-scrollbar {
		width: 4px;
	}
	.popover-container::-webkit-scrollbar-track {
		background: rgba(8, 51, 68, 0.3);
		border-radius: 4px;
	}
	.popover-container::-webkit-scrollbar-thumb {
		background: rgba(34, 211, 238, 0.5);
		border-radius: 4px;
	}
	.popover-container::-webkit-scrollbar-thumb:hover {
		background: rgba(34, 211, 238, 0.8);
	}
</style>
