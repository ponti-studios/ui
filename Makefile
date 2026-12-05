.DEFAULT_GOAL := check

PNPM ?= pnpm
STYLE_DICTIONARY := $(PNPM) exec style-dictionary
VITEST := $(PNPM) exec vitest --run --config vitest.config.ts

.PHONY: check build test test-consumers storybook format format-check

build:
	$(STYLE_DICTIONARY) build --config src/styles/tokens/style-dictionary.foundations.json
	$(STYLE_DICTIONARY) build --config src/styles/tokens/style-dictionary.light.json
	$(STYLE_DICTIONARY) build --config src/styles/tokens/style-dictionary.dark.json
	$(STYLE_DICTIONARY) build --config src/styles/tokens/style-dictionary.dark-class.json
	$(STYLE_DICTIONARY) build --config src/styles/tokens/style-dictionary.light-class.json
	$(STYLE_DICTIONARY) build --config src/styles/tokens/style-dictionary.light-storybook.json
	$(STYLE_DICTIONARY) build --config src/styles/tokens/style-dictionary.dark-storybook.json
	$(PNPM) run build:styles
	$(PNPM) exec vite build --config vite.library.config.ts
	$(PNPM) exec tsc --noEmit
	$(PNPM) exec tsc --project tsconfig.build.json
	# Metro resolves the mark at bundle time, so the asset ships beside the code.
	mkdir -p dist/native/assets && cp -R src/native/assets/. dist/native/assets/
	$(PNPM) exec node registry/scripts/build-registry.mjs

check: build
	$(PNPM) exec node src/styles/tokens/scripts/check-foundations.mjs
	$(PNPM) exec node src/styles/tokens/scripts/check-colors.mjs
	$(PNPM) exec node src/styles/tokens/scripts/check-parity.mjs
	$(PNPM) exec node src/styles/tokens/scripts/check-source.mjs
	$(PNPM) exec oxlint src
	$(PNPM) exec oxfmt src --check
	$(PNPM) exec node registry/scripts/build-registry.mjs --check
	$(PNPM) exec node test/native/check-worklets.mjs

test-consumers: build
	$(PNPM) exec node test/consumers/check.mjs

test: test-consumers
	$(VITEST)
	VITE_STORYBOOK_THEME=dark $(VITEST)

storybook: build
	$(PNPM) exec storybook dev -p 6006

format:
	$(PNPM) exec oxfmt src --write
