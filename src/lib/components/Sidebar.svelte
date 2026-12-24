<script lang="ts">
	import { ChevronLeft } from '@lucide/svelte';

	interface Props {
		activeCategory: 'M' | 'A' | 'C' | 'F' | 'S';
		onCategoryChange: (cat: 'M' | 'A' | 'C' | 'F' | 'S') => void;
		activeSlideId: string;
		onSelectSlide: (slideId: string) => void;
		isMobileOpen: boolean;
		onCloseMobile: () => void;
		isCollapsed: boolean;
		onToggleCollapse: () => void;
	}

	let {
		activeCategory,
		onCategoryChange,
		activeSlideId,
		onSelectSlide,
		isMobileOpen,
		onCloseMobile,
		isCollapsed,
		onToggleCollapse
	}: Props = $props();

	function handleSlideClick(id: string) {
		onSelectSlide(id);
		onCloseMobile();
	}
</script>

<!-- Mobile Overlay Backdrop -->
{#if isMobileOpen}
	<div
		class="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
		onclick={onCloseMobile}
		role="button"
		tabindex="0"
		onkeydown={(e) => e.key === 'Escape' && onCloseMobile()}
	></div>
{/if}

<!-- Sidebar Container -->
<aside
	class="fixed top-0 bottom-0 left-0 z-50 w-72 md:w-80 bg-black border-r border-cyan-950 flex flex-col justify-between transition-[translate,visibility] duration-300 ease-in-out {isCollapsed
		? 'lg:-translate-x-full lg:invisible'
		: 'lg:translate-x-0 lg:visible'} {isMobileOpen
		? 'translate-x-0 visible'
		: '-translate-x-full invisible'}"
>
	<!-- Top M / A / C Mode Switcher Bar -->
	<div class="p-3 border-b border-cyan-950/60 bg-black relative">
		<!-- Collapse Button for Desktop -->
		<button
			type="button"
			onclick={onToggleCollapse}
			class="hidden lg:flex absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-lg border border-cyan-950/80 bg-[#060c18] text-slate-400 hover:text-cyan-300 hover:border-cyan-500/80 cursor-pointer transition-colors"
			title="Згорнути меню (Ctrl+B або [)"
		>
			<ChevronLeft class="w-3.5 h-3.5" />
		</button>

		<div class="flex items-center justify-center gap-2 pr-5 lg:pr-6">
			<!-- Manual QA Button 'M' -->
			<button
				type="button"
				onclick={() => onCategoryChange('M')}
				title="Manual QA"
				class="relative group cursor-pointer"
			>
				<div
					class="w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center text-lg md:text-xl font-bold font-mono transition-all duration-300 {activeCategory ===
					'M'
						? 'border-2 border-cyan-400 text-white shadow-[0_0_15px_#00f0ff]'
						: 'border border-cyan-900/60 text-slate-400 hover:border-cyan-500 hover:text-cyan-300'}"
				>
					M
				</div>
			</button>

			<!-- Automation QA Button 'A' -->
			<button
				type="button"
				onclick={() => onCategoryChange('A')}
				title="Automation QA (.NET)"
				class="relative group cursor-pointer"
			>
				<div
					class="w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center text-lg md:text-xl font-bold font-mono transition-all duration-300 {activeCategory ===
					'A'
						? 'border-2 border-cyan-400 text-white shadow-[0_0_15px_#00f0ff]'
						: 'border border-cyan-900/60 text-slate-400 hover:border-cyan-500 hover:text-cyan-300'}"
				>
					A
				</div>
			</button>

			<!-- Senior Consultant Button 'C' -->
			<button
				type="button"
				onclick={() => onCategoryChange('C')}
				title="Senior AQA Consultant (Desktop / Electron)"
				class="relative group cursor-pointer"
			>
				<div
					class="w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center text-lg md:text-xl font-bold font-mono transition-all duration-300 {activeCategory ===
					'C'
						? 'border-2 border-emerald-400 text-white shadow-[0_0_15px_#10b981]'
						: 'border border-cyan-900/60 text-slate-400 hover:border-emerald-500 hover:text-emerald-300'}"
				>
					C
				</div>
			</button>

			<!-- Flutter QA Button 'F' -->
			<button
				type="button"
				onclick={() => onCategoryChange('F')}
				title="Middle Manual QA (Flutter / Nayax)"
				class="relative group cursor-pointer"
			>
				<div
					class="w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center text-lg md:text-xl font-bold font-mono transition-all duration-300 {activeCategory ===
					'F'
						? 'border-2 border-sky-400 text-white shadow-[0_0_15px_#38bdf8]'
						: 'border border-cyan-900/60 text-slate-400 hover:border-sky-500 hover:text-sky-300'}"
				>
					F
				</div>
			</button>

			<!-- C# QA Button 'S' -->
			<button
				type="button"
				onclick={() => onCategoryChange('S')}
				title="C# Core & Advanced (.NET)"
				class="relative group cursor-pointer"
			>
				<div
					class="w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center text-xs md:text-sm font-bold font-mono transition-all duration-300 {activeCategory ===
					'S'
						? 'border-2 border-purple-400 text-white shadow-[0_0_15px_#c084fc]'
						: 'border border-cyan-900/60 text-slate-400 hover:border-purple-500 hover:text-purple-300'}"
				>
					C#
				</div>
			</button>
		</div>
	</div>

	<!-- Quick Access: Skills Cheatsheet Button (CV / Skills Mode) -->
	<div class="px-3 pt-2 pb-0.5 border-b border-cyan-950/40">
		<button
			type="button"
			onclick={() => {
				onCategoryChange('A');
				handleSlideClick('a-skills-cheatsheet');
			}}
			class="w-full text-left p-2 rounded-xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
			'a-skills-cheatsheet'
				? 'border-2 border-cyan-400 bg-cyan-950/50 shadow-[0_0_14px_rgba(0,240,255,0.45)]'
				: 'border-cyan-500/40 bg-[#061426] hover:border-cyan-400 hover:bg-[#0a203b]'}"
			title="Переглянути шпаргалку вмінь та стеку (CV / Skills)"
		>
			<div class="flex items-center justify-between">
				<span class="font-bold text-white text-xs flex items-center gap-1.5">
					<span
						class="w-2 h-2 rounded-full bg-cyan-400 {activeSlideId === 'a-skills-cheatsheet'
							? 'animate-ping'
							: ''}"
					></span>
					Skills Cheatsheet
				</span>
				<span
					class="text-[9px] font-mono px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/50"
				>
					CV / Skills
				</span>
			</div>
			<p class="text-cyan-300/90 text-[10px] mt-0.5">Всі вміння, пріоритет та стек</p>
		</button>
	</div>

	<!-- Navigation Items by Category -->
	<nav class="flex-1 overflow-y-auto px-3 py-3 space-y-2.5 text-xs text-white">
		{#if activeCategory === 'M'}
			<!-- ================= MANUAL QA NAVIGATION ================= -->

			<!-- Group 1: Basics -->
			<button
				type="button"
				onclick={() => handleSlideClick('m-basics')}
				class="w-full text-left p-3 rounded-2xl border transition-all duration-200 block group cursor-pointer {activeSlideId ===
				'm-basics'
					? 'border-2 border-cyan-400 bg-cyan-950/20 shadow-[0_0_15px_rgba(0,240,255,0.25)]'
					: 'border-slate-800 bg-[#060910] hover:border-cyan-700 hover:bg-[#09111c]'}"
			>
				<div class="space-y-1.5 text-[11px] leading-tight">
					<p class="font-bold text-white group-hover:text-cyan-300">Що таке тестування?</p>
					<p class="text-slate-400">Тестування програмного забезпечення ПЗ</p>
					<p class="text-slate-400">Software Quality | Якість програмного забезпечення</p>
					<p class="text-slate-400">Testing goals | Цілі тестування</p>
					<p class="text-slate-400">Testing stages | Етапи тестування</p>
					<p class="text-slate-400">Життєвий цикл тестування (STLC)</p>
					<p class="text-slate-400">Test Plan | Тест план</p>
					<p class="text-slate-400">Основні пункти тест плану</p>
					<p class="text-slate-400">Тест-дизайн</p>
				</div>
			</button>

			<!-- Group 2: Test Types -->
			<button
				type="button"
				onclick={() => handleSlideClick('m-types')}
				class="w-full text-left p-3 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'm-types'
					? 'border-2 border-cyan-400 bg-cyan-950/20 shadow-[0_0_15px_rgba(0,240,255,0.25)]'
					: 'border-slate-800 bg-[#060910] hover:border-cyan-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Test Types</p>
				<p class="text-slate-400 text-[11px]">Типи (види) тестування</p>
			</button>

			<!-- Group 3: V&V and Techniques -->
			<button
				type="button"
				onclick={() => handleSlideClick('m-techniques')}
				class="w-full text-left p-3 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'm-techniques'
					? 'border-2 border-cyan-400 bg-cyan-950/20 shadow-[0_0_15px_rgba(0,240,255,0.25)]'
					: 'border-slate-800 bg-[#060910] hover:border-cyan-700 hover:bg-[#09111c]'}"
			>
				<div class="space-y-1 text-[11px] leading-tight">
					<p class="font-bold text-white">Верифікація / Валідація</p>
					<p class="text-slate-400">Verification / Validation</p>
					<p class="font-bold text-white pt-1">Техніки тест-дизайну</p>
					<p class="text-slate-400">Design test techniques</p>
					<p class="font-bold text-white pt-1">Severity vs Priority</p>
				</div>
			</button>

			<!-- Group 4: Test Case, Check list, Defects, Bug Report -->
			<button
				type="button"
				onclick={() => handleSlideClick('m-defects')}
				class="w-full text-left p-3 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'm-defects'
					? 'border-2 border-cyan-400 bg-cyan-950/20 shadow-[0_0_15px_rgba(0,240,255,0.25)]'
					: 'border-slate-800 bg-[#060910] hover:border-cyan-700 hover:bg-[#09111c]'}"
			>
				<div class="space-y-1 text-[11px] leading-tight">
					<p class="font-bold text-white">Test Case | Тестовий сценарій</p>
					<p class="font-bold text-white">Check list | список перевірок</p>
					<p class="font-bold text-white">Bug / Error / Failure</p>
					<p class="font-bold text-white">Bug Report</p>
				</div>
			</button>

			<!-- Group 5: Levels of testing -->
			<button
				type="button"
				onclick={() => handleSlideClick('m-levels')}
				class="w-full text-left p-3 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'm-levels'
					? 'border-2 border-cyan-400 bg-cyan-950/20 shadow-[0_0_15px_rgba(0,240,255,0.25)]'
					: 'border-slate-800 bg-[#060910] hover:border-cyan-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Рівні тестування</p>
				<p class="text-slate-400 text-[11px]">Levels of testing</p>
			</button>
		{:else if activeCategory === 'A'}
			<!-- ================= AUTOMATION QA NAVIGATION ================= -->

			<!-- 0. Skills Cheatsheet -->
			<button
				type="button"
				onclick={() => handleSlideClick('a-skills-cheatsheet')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'a-skills-cheatsheet'
					? 'border-2 border-cyan-400 bg-cyan-950/20 shadow-[0_0_15px_rgba(0,240,255,0.25)]'
					: 'border-slate-800 bg-[#060910] hover:border-cyan-700 hover:bg-[#09111c]'}"
			>
				<div class="flex items-center justify-between">
					<p class="font-bold text-white text-xs">Skills Cheatsheet</p>
					<span
						class="text-[9px] font-mono px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/40"
					>
						CV
					</span>
				</div>
				<p class="text-slate-400 text-[10px]">Шпаргалка вмінь та стеку</p>
			</button>

			<!-- 1. CI/CD Practices -->
			<button
				type="button"
				onclick={() => handleSlideClick('a-cicd')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'a-cicd'
					? 'border-2 border-cyan-400 bg-cyan-950/20 shadow-[0_0_15px_rgba(0,240,255,0.25)]'
					: 'border-slate-800 bg-[#060910] hover:border-cyan-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">CI/CD Practices</p>
			</button>

			<!-- 2. Design Principles and Approaches -->
			<button
				type="button"
				onclick={() => handleSlideClick('a-design-principles')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'a-design-principles'
					? 'border-2 border-cyan-400 bg-cyan-950/20 shadow-[0_0_15px_rgba(0,240,255,0.25)]'
					: 'border-slate-800 bg-[#060910] hover:border-cyan-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Design Principles and Approaches</p>
				<p class="text-slate-400 text-[10px]">Принципи та підходи до проектування</p>
			</button>

			<!-- 3. Platform Specific Test Automation -->
			<button
				type="button"
				onclick={() => handleSlideClick('a-platform-specific')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'a-platform-specific'
					? 'border-2 border-cyan-400 bg-cyan-950/20 shadow-[0_0_15px_rgba(0,240,255,0.25)]'
					: 'border-slate-800 bg-[#060910] hover:border-cyan-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Platform Specific Test Automation</p>
				<p class="text-slate-400 text-[10px]">Автоматизація тестування для конкретної платформи</p>
			</button>

			<!-- 4. Refactoring -->
			<button
				type="button"
				onclick={() => handleSlideClick('a-refactoring')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'a-refactoring'
					? 'border-2 border-cyan-400 bg-cyan-950/20 shadow-[0_0_15px_rgba(0,240,255,0.25)]'
					: 'border-slate-800 bg-[#060910] hover:border-cyan-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Refactoring</p>
				<p class="text-slate-400 text-[10px]">Рефакторинг</p>
			</button>

			<!-- 5. Test Automation Framework -->
			<button
				type="button"
				onclick={() => handleSlideClick('a-framework')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'a-framework'
					? 'border-2 border-cyan-400 bg-cyan-950/20 shadow-[0_0_15px_rgba(0,240,255,0.25)]'
					: 'border-slate-800 bg-[#060910] hover:border-cyan-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Test Automation Framework</p>
				<p class="text-slate-400 text-[10px]">Фреймворк для автоматизації тестування</p>
			</button>

			<!-- 6. Test Automation Infrastructure -->
			<button
				type="button"
				onclick={() => handleSlideClick('a-infrastructure')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'a-infrastructure'
					? 'border-2 border-cyan-400 bg-cyan-950/20 shadow-[0_0_15px_rgba(0,240,255,0.25)]'
					: 'border-slate-800 bg-[#060910] hover:border-cyan-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Test Automation Infrastructure</p>
				<p class="text-slate-400 text-[10px]">Інфраструктура для автоматизації тестування</p>
			</button>

			<!-- 7. Test Automation Patterns -->
			<button
				type="button"
				onclick={() => handleSlideClick('a-patterns')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'a-patterns'
					? 'border-2 border-cyan-400 bg-cyan-950/20 shadow-[0_0_15px_rgba(0,240,255,0.25)]'
					: 'border-slate-800 bg-[#060910] hover:border-cyan-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Test Automation Patterns</p>
				<p class="text-slate-400 text-[10px]">Шаблони для автоматизації тестування</p>
			</button>

			<!-- 8. Version Control Systems -->
			<button
				type="button"
				onclick={() => handleSlideClick('a-vcs')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'a-vcs'
					? 'border-2 border-cyan-400 bg-cyan-950/20 shadow-[0_0_15px_rgba(0,240,255,0.25)]'
					: 'border-slate-800 bg-[#060910] hover:border-cyan-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Version Control Systems</p>
				<p class="text-slate-400 text-[10px]">Системи контролю версій</p>
			</button>

			<!-- 9. Data Storages + SQL pill row -->
			<div class="flex items-center gap-1.5">
				<button
					type="button"
					onclick={() => handleSlideClick('a-data-storages')}
					class="flex-1 text-left p-2.5 rounded-2xl border transition-all duration-200 cursor-pointer {activeSlideId ===
					'a-data-storages'
						? 'border-2 border-cyan-400 bg-cyan-950/20 shadow-[0_0_15px_rgba(0,240,255,0.25)]'
						: 'border-slate-800 bg-[#060910] hover:border-cyan-700 hover:bg-[#09111c]'}"
				>
					<p class="font-bold text-white text-xs">Data Storages</p>
					<p class="text-slate-400 text-[10px]">Сховища даних</p>
				</button>

				<button
					type="button"
					onclick={() => handleSlideClick('a-sql')}
					class="px-3.5 py-3 rounded-2xl border font-bold text-xs font-mono transition-all duration-200 cursor-pointer {activeSlideId ===
					'a-sql'
						? 'border-2 border-cyan-400 bg-cyan-950 text-cyan-200 shadow-[0_0_15px_rgba(0,240,255,0.35)]'
						: 'border-slate-800 bg-[#060910] text-cyan-400 hover:border-cyan-700 hover:bg-[#09111c]'}"
					title="SQL Команди"
				>
					SQL
				</button>
			</div>

			<!-- 10. SOLID -->
			<button
				type="button"
				onclick={() => handleSlideClick('a-solid')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'a-solid'
					? 'border-2 border-cyan-400 bg-cyan-950/20 shadow-[0_0_15px_rgba(0,240,255,0.25)]'
					: 'border-slate-800 bg-[#060910] hover:border-cyan-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">SOLID</p>
			</button>
		{:else if activeCategory === 'C'}
			<!-- ================= SENIOR CONSULTANT NAVIGATION ================= -->

			<!-- 1. Strategy & PoC -->
			<button
				type="button"
				onclick={() => handleSlideClick('c-strategy')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'c-strategy'
					? 'border-2 border-emerald-400 bg-emerald-950/30 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-emerald-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Consulting Strategy & PoC</p>
				<p class="text-emerald-400/80 text-[10px]">План 4-тижневого консалтингу</p>
			</button>

			<!-- 2. Electron vs Native Windows -->
			<button
				type="button"
				onclick={() => handleSlideClick('c-electron-vs-native')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'c-electron-vs-native'
					? 'border-2 border-emerald-400 bg-emerald-950/30 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-emerald-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Electron vs Native Windows</p>
				<p class="text-emerald-400/80 text-[10px]">Демаркація меж Playwright vs OS</p>
			</button>

			<!-- 3. Minimal Toolset Architecture -->
			<button
				type="button"
				onclick={() => handleSlideClick('c-toolset')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'c-toolset'
					? 'border-2 border-emerald-400 bg-emerald-950/30 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-emerald-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Minimal Toolset Architecture</p>
				<p class="text-emerald-400/80 text-[10px]">Playwright TS + C#/.NET FlaUI</p>
			</button>

			<!-- 4. Visual Regression & OCR -->
			<button
				type="button"
				onclick={() => handleSlideClick('c-visual-ocr')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'c-visual-ocr'
					? 'border-2 border-emerald-400 bg-emerald-950/30 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-emerald-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Visual Regression & OCR</p>
				<p class="text-emerald-400/80 text-[10px]">Тестування скріншотами й OCR</p>
			</button>

			<!-- 5. Upgrades, Installers & Services -->
			<button
				type="button"
				onclick={() => handleSlideClick('c-upgrades-installers')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'c-upgrades-installers'
					? 'border-2 border-emerald-400 bg-emerald-950/30 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-emerald-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Upgrades, Installers & Services</p>
				<p class="text-emerald-400/80 text-[10px]">MSI/NSIS, апдейти та служби</p>
			</button>

			<!-- 6. Multi-Monitor & DPI Matrix -->
			<button
				type="button"
				onclick={() => handleSlideClick('c-matrix-monitors')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'c-matrix-monitors'
					? 'border-2 border-emerald-400 bg-emerald-950/30 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-emerald-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Multi-Monitor & DPI Matrix</p>
				<p class="text-emerald-400/80 text-[10px]">Per-Monitor DPI & Dedicated стенди</p>
			</button>

			<!-- 7. CI/CD on Windows Runners -->
			<button
				type="button"
				onclick={() => handleSlideClick('c-windows-ci')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'c-windows-ci'
					? 'border-2 border-emerald-400 bg-emerald-950/30 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-emerald-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">CI/CD on Windows Runners</p>
				<p class="text-emerald-400/80 text-[10px]">Session 0, фікстури та логи</p>
			</button>

			<!-- 8. Architecture & Handover -->
			<button
				type="button"
				onclick={() => handleSlideClick('c-handover-adr')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'c-handover-adr'
					? 'border-2 border-emerald-400 bg-emerald-950/30 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-emerald-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Architecture & Handover</p>
				<p class="text-emerald-400/80 text-[10px]">Структура коду, ADR та інструкції</p>
			</button>

			<!-- 9. Senior Consultant Interview Q&A -->
			<button
				type="button"
				onclick={() => handleSlideClick('c-interview-qa')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'c-interview-qa'
					? 'border-2 border-emerald-400 bg-emerald-950/30 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-emerald-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Senior Consultant Interview Q&A</p>
				<p class="text-emerald-400/80 text-[10px]">Топ питань та готові відповіді</p>
			</button>
		{:else if activeCategory === 'F'}
			<!-- ================= FLUTTER NAYAX QA NAVIGATION ================= -->

			<!-- 1. Nayax Domain & Vending CRM -->
			<button
				type="button"
				onclick={() => handleSlideClick('f-vending-crm')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'f-vending-crm'
					? 'border-2 border-sky-400 bg-sky-950/30 shadow-[0_0_15px_rgba(56,189,248,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-sky-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Nayax Domain & Vending CRM</p>
				<p class="text-sky-400/80 text-[10px]">Бізнес-домен та CRM вендингу</p>
			</button>

			<!-- 2. Flutter Architecture & QA Specifics -->
			<button
				type="button"
				onclick={() => handleSlideClick('f-flutter-arch')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'f-flutter-arch'
					? 'border-2 border-sky-400 bg-sky-950/30 shadow-[0_0_15px_rgba(56,189,248,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-sky-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Flutter Architecture & Specifics</p>
				<p class="text-sky-400/80 text-[10px]">Архітектура Flutter та зони ризику</p>
			</button>

			<!-- 3. Android Testing & Studio Toolset -->
			<button
				type="button"
				onclick={() => handleSlideClick('f-android-tools')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'f-android-tools'
					? 'border-2 border-sky-400 bg-sky-950/30 shadow-[0_0_15px_rgba(56,189,248,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-sky-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Android Testing & Studio Toolset</p>
				<p class="text-sky-400/80 text-[10px]">Android Studio, Logcat & ADB</p>
			</button>

			<!-- 4. iOS Testing & Xcode Toolset -->
			<button
				type="button"
				onclick={() => handleSlideClick('f-ios-tools')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'f-ios-tools'
					? 'border-2 border-sky-400 bg-sky-950/30 shadow-[0_0_15px_rgba(56,189,248,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-sky-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">iOS Testing & Xcode Toolset</p>
				<p class="text-sky-400/80 text-[10px]">Xcode, TestFlight & Crash Logs</p>
			</button>

			<!-- 5. Client-Server, Postman & Sniffing -->
			<button
				type="button"
				onclick={() => handleSlideClick('f-api-network')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'f-api-network'
					? 'border-2 border-sky-400 bg-sky-950/30 shadow-[0_0_15px_rgba(56,189,248,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-sky-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Client-Server & Sniffing</p>
				<p class="text-sky-400/80 text-[10px]">REST API, Postman & Charles Proxy</p>
			</button>

			<!-- 6. Mobile Test Design & Matrix -->
			<button
				type="button"
				onclick={() => handleSlideClick('f-mobile-matrix')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'f-mobile-matrix'
					? 'border-2 border-sky-400 bg-sky-950/30 shadow-[0_0_15px_rgba(56,189,248,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-sky-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Mobile Test Design & Matrix</p>
				<p class="text-sky-400/80 text-[10px]">Тест-матриця та мобільні чек-листи</p>
			</button>

			<!-- 7. QA Process: Jira, Xray & Git -->
			<button
				type="button"
				onclick={() => handleSlideClick('f-qa-process-xray')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'f-qa-process-xray'
					? 'border-2 border-sky-400 bg-sky-950/30 shadow-[0_0_15px_rgba(56,189,248,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-sky-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">QA Process: Jira, Xray & Git</p>
				<p class="text-sky-400/80 text-[10px]">Jira JQL, Xray TMS & Git</p>
			</button>

			<!-- 8. Performance Testing & Profiling -->
			<button
				type="button"
				onclick={() => handleSlideClick('f-performance')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'f-performance'
					? 'border-2 border-sky-400 bg-sky-950/30 shadow-[0_0_15px_rgba(56,189,248,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-sky-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Performance Testing & Profiling</p>
				<p class="text-sky-400/80 text-[10px]">Клієнтський перформанс & API KPI</p>
			</button>

			<!-- 9. Nayax Middle QA Interview Q&A -->
			<button
				type="button"
				onclick={() => handleSlideClick('f-interview-qa')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				'f-interview-qa'
					? 'border-2 border-sky-400 bg-sky-950/30 shadow-[0_0_15px_rgba(56,189,248,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-sky-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Nayax Middle QA Interview Q&A</p>
				<p class="text-sky-400/80 text-[10px]">Топ питань та готові відповіді</p>
			</button>
		{:else if activeCategory === 'S'}
			<!-- ================= C# CORE & ADVANCED (.NET) NAVIGATION ================= -->

			<!-- 1. Data Types & Basic Syntax -->
			<button
				type="button"
				onclick={() => handleSlideClick('s-types-syntax')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				's-types-syntax'
					? 'border-2 border-purple-400 bg-purple-950/30 shadow-[0_0_15px_rgba(192,132,252,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-purple-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Типи даних & Базовий синтаксис</p>
				<p class="text-purple-400/80 text-[10px]">CTS типи, розрядність, & vs &&, ++i</p>
			</button>

			<!-- 2. Control Flow, Loops & Arrays -->
			<button
				type="button"
				onclick={() => handleSlideClick('s-control-flow-arrays')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				's-control-flow-arrays'
					? 'border-2 border-purple-400 bg-purple-950/30 shadow-[0_0_15px_rgba(192,132,252,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-purple-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Керування потоком, цикли & Масиви</p>
				<p class="text-purple-400/80 text-[10px]">if/else, switch expressions, масиви, ^1 та ..</p>
			</button>

			<!-- 3. Methods, Parameters & Recursion -->
			<button
				type="button"
				onclick={() => handleSlideClick('s-methods-params')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				's-methods-params'
					? 'border-2 border-purple-400 bg-purple-950/30 shadow-[0_0_15px_rgba(192,132,252,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-purple-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Методи, параметри & Рекурсія</p>
				<p class="text-purple-400/80 text-[10px]">ref, out, in, params, optional, рекурсія</p>
			</button>

			<!-- 4. Value vs Reference & Null -->
			<button
				type="button"
				onclick={() => handleSlideClick('s-types-memory-null')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				's-types-memory-null'
					? 'border-2 border-purple-400 bg-purple-950/30 shadow-[0_0_15px_rgba(192,132,252,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-purple-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Value vs Reference & Null</p>
				<p class="text-purple-400/80 text-[10px]">Stack/Heap, struct/class, ??, ??=, ?., checked</p>
			</button>

			<!-- 5. 4 Pillars of OOP -->
			<button
				type="button"
				onclick={() => handleSlideClick('s-oop-pillars')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				's-oop-pillars'
					? 'border-2 border-purple-400 bg-purple-950/30 shadow-[0_0_15px_rgba(192,132,252,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-purple-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">4 Принципи ООП (Фундамент)</p>
				<p class="text-purple-400/80 text-[10px]">
					Інкапсуляція, Абстракція, Наслідування, Поліморфізм
				</p>
			</button>

			<!-- 6. OOP: Classes, Constructors & Properties -->
			<button
				type="button"
				onclick={() => handleSlideClick('s-oop-classes')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				's-oop-classes'
					? 'border-2 border-purple-400 bg-purple-950/30 shadow-[0_0_15px_rgba(192,132,252,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-purple-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">ООП: Класи, Конструктори & Властивості</p>
				<p class="text-purple-400/80 text-[10px]">інкапсуляція, конструктори, this, init, record</p>
			</button>

			<!-- 7. static, const vs readonly & Extension -->
			<button
				type="button"
				onclick={() => handleSlideClick('s-static-const-advanced')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				's-static-const-advanced'
					? 'border-2 border-purple-400 bg-purple-950/30 shadow-[0_0_15px_rgba(192,132,252,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-purple-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">static, const vs readonly & Extension</p>
				<p class="text-purple-400/80 text-[10px]">
					статичний конструктор, extension методи, partial
				</p>
			</button>

			<!-- 8. Inheritance, Polymorphism & Interfaces -->
			<button
				type="button"
				onclick={() => handleSlideClick('s-oop-inheritance-polymorphism')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				's-oop-inheritance-polymorphism'
					? 'border-2 border-purple-400 bg-purple-950/30 shadow-[0_0_15px_rgba(192,132,252,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-purple-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Наслідування, Поліморфізм & Інтерфейси</p>
				<p class="text-purple-400/80 text-[10px]">
					: base, virtual, override, abstract vs interface
				</p>
			</button>

			<!-- 9. Memory CLR, GC & Equality -->
			<button
				type="button"
				onclick={() => handleSlideClick('s-memory-gc-equality')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				's-memory-gc-equality'
					? 'border-2 border-purple-400 bg-purple-950/30 shadow-[0_0_15px_rgba(192,132,252,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-purple-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Пам'ять CLR, GC & Рівність</p>
				<p class="text-purple-400/80 text-[10px]">
					Покоління GC, LOH, Mark-Sweep, == vs Equals & HashCode
				</p>
			</button>

			<!-- 10. Generics, Delegates, Events & Lambdas -->
			<button
				type="button"
				onclick={() => handleSlideClick('s-generics-delegates-events')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				's-generics-delegates-events'
					? 'border-2 border-purple-400 bg-purple-950/30 shadow-[0_0_15px_rgba(192,132,252,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-purple-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Generics, Делегати, Події & Лямбди</p>
				<p class="text-purple-400/80 text-[10px]">where T, Action, Func, Predicate, event, =></p>
			</button>

			<!-- 11. Collections, Exceptions & LINQ -->
			<button
				type="button"
				onclick={() => handleSlideClick('s-collections-linq')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				's-collections-linq'
					? 'border-2 border-purple-400 bg-purple-950/30 shadow-[0_0_15px_rgba(192,132,252,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-purple-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Колекції, Обробка винятків & LINQ</p>
				<p class="text-purple-400/80 text-[10px]">List, Dictionary, try-when, LINQ Left Join</p>
			</button>

			<!-- 12. Async, IDisposable & Reflection for AQA -->
			<button
				type="button"
				onclick={() => handleSlideClick('s-async-reflection-qa')}
				class="w-full text-left p-2.5 rounded-2xl border transition-all duration-200 block cursor-pointer {activeSlideId ===
				's-async-reflection-qa'
					? 'border-2 border-purple-400 bg-purple-950/30 shadow-[0_0_15px_rgba(192,132,252,0.3)]'
					: 'border-slate-800 bg-[#060910] hover:border-purple-700 hover:bg-[#09111c]'}"
			>
				<p class="font-bold text-white text-xs">Асинхронність & Reflection для AQA</p>
				<p class="text-purple-400/80 text-[10px]">
					async/await, Task, IDisposable, using, NUnit/xUnit
				</p>
			</button>
		{/if}
	</nav>

	<!-- Sidebar Footer -->
	<div
		class="p-2 border-t border-cyan-950/60 bg-black text-[10px] font-mono text-cyan-600 text-center"
	>
		<span>QA Presentation Dashboard</span>
	</div>
</aside>
