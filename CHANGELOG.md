# Changelog

## [8.2.0](https://github.com/ponti-studios/ui/compare/ui-v8.1.1...ui-v8.2.0) (2027-01-01)


### Features

* **tokens:** document numeric typography usage ([#120](https://github.com/ponti-studios/ui/issues/120)) ([985c457](https://github.com/ponti-studios/ui/commit/985c4579710cbf682532660f2ab90b91cb091f33))

## [8.1.1](https://github.com/ponti-studios/ui/compare/ui-v8.1.0...ui-v8.1.1) (2027-01-01)


### Bug Fixes

* **native:** use point line heights in list rows ([#117](https://github.com/ponti-studios/ui/issues/117)) ([78ace02](https://github.com/ponti-studios/ui/commit/78ace02ff522d8b6601095deca81e344f0dcf847))

## [8.1.0](https://github.com/ponti-studios/ui/compare/ui-v8.0.1...ui-v8.1.0) (2026-12-31)


### Features

* **native:** add list primitives ([#116](https://github.com/ponti-studios/ui/issues/116)) ([e436407](https://github.com/ponti-studios/ui/commit/e43640782f3510f8379f98e5907a22a0437fcc91))


### Bug Fixes

* **stories:** settle the menu before a11y checks ([#114](https://github.com/ponti-studios/ui/issues/114)) ([e99a643](https://github.com/ponti-studios/ui/commit/e99a643896bbe057df7c17a65e161accd9152350))

## [8.0.1](https://github.com/ponti-studios/ui/compare/ui-v8.0.0...ui-v8.0.1) (2026-12-29)


### Bug Fixes

* **build:** externalize motion from the library bundle ([#112](https://github.com/ponti-studios/ui/issues/112)) ([3f4e5c2](https://github.com/ponti-studios/ui/commit/3f4e5c23905cd20e692ec031a144ca10c4f89c9c))

## [8.0.0](https://github.com/ponti-studios/ui/compare/ui-v7.1.0...ui-v8.0.0) (2026-12-29)


### ⚠ BREAKING CHANGES

* Progress, SurfacePanel, SectionIntro, EmptyState, SegmentedControl and form field styling now follow the Hominem design variants.

### Features

* adopt Hominem design components ([#110](https://github.com/ponti-studios/ui/issues/110)) ([c2ab8dc](https://github.com/ponti-studios/ui/commit/c2ab8dcd138d3ec4d59cbc34382e73b23bfa6c17))

## [7.1.0](https://github.com/ponti-studios/ui/compare/ui-v7.0.0...ui-v7.1.0) (2026-12-29)


### Features

* **forms:** restyle form field labels ([#108](https://github.com/ponti-studios/ui/issues/108)) ([5cce72b](https://github.com/ponti-studios/ui/commit/5cce72b7ffd15a0880d97897292192f7657c7f0b))

## [7.0.0](https://github.com/ponti-studios/ui/compare/ui-v6.7.0...ui-v7.0.0) (2026-12-12)


### ⚠ BREAKING CHANGES

* **native:** ChoiceOption `detail` is now `note` plus `value`; `valueLabel` is the one column caption. Removed `checkPosition`, `renderClose`, `CloseButton`, `CloseControlProps` and `card` in ChoiceListColors. ChoicePickerView and ChoicePicker now call onClose after onSelect.

### Features

* **native:** redesign the picker sheet ([#106](https://github.com/ponti-studios/ui/issues/106)) ([327ba2d](https://github.com/ponti-studios/ui/commit/327ba2d157188ca9f51d85e0ea819fcca70871fa))

## [6.7.0](https://github.com/ponti-studios/ui/compare/ui-v6.6.0...ui-v6.7.0) (2026-12-12)


### Features

* **native:** add a detail line to ChoiceList rows ([#104](https://github.com/ponti-studios/ui/issues/104)) ([714efa1](https://github.com/ponti-studios/ui/commit/714efa133c9d2a860171bc2e0346b3542f6e8078))

## [6.6.0](https://github.com/ponti-studios/ui/compare/ui-v6.5.0...ui-v6.6.0) (2026-12-10)


### Features

* **forms:** make DatePicker a single line ([#102](https://github.com/ponti-studios/ui/issues/102)) ([b13b1cd](https://github.com/ponti-studios/ui/commit/b13b1cda075fb1856b232908e8ba5382a8d70050))

## [6.5.0](https://github.com/ponti-studios/ui/compare/ui-v6.4.2...ui-v6.5.0) (2026-12-08)


### Features

* **feedback:** add Toast ([#100](https://github.com/ponti-studios/ui/issues/100)) ([3a6a997](https://github.com/ponti-studios/ui/commit/3a6a99732b42ed5b4055effefba4e2458b616aa6))

## [6.4.2](https://github.com/ponti-studios/ui/compare/ui-v6.4.1...ui-v6.4.2) (2026-12-06)


### Bug Fixes

* **native:** center the caret in the OTP tiles ([#98](https://github.com/ponti-studios/ui/issues/98)) ([598fe65](https://github.com/ponti-studios/ui/commit/598fe65abe262a9304afce2223459ab92a7c95bc))

## [6.4.1](https://github.com/ponti-studios/ui/compare/ui-v6.4.0...ui-v6.4.1) (2026-12-06)


### Bug Fixes

* **layout:** keep ScrollArea fades right when its content changes ([#96](https://github.com/ponti-studios/ui/issues/96)) ([0a9f476](https://github.com/ponti-studios/ui/commit/0a9f47622e134264f8930b6b19f079eb312d6899))

## [6.4.0](https://github.com/ponti-studios/ui/compare/ui-v6.3.2...ui-v6.4.0) (2026-12-06)


### Features

* **layout:** fade ScrollArea edges that hide content ([#94](https://github.com/ponti-studios/ui/issues/94)) ([295cc49](https://github.com/ponti-studios/ui/commit/295cc497a8c7ea80945d410b43650af505fb0677))

## [6.3.2](https://github.com/ponti-studios/ui/compare/ui-v6.3.1...ui-v6.3.2) (2026-12-05)


### Bug Fixes

* **native:** keep Reanimated hook names in the published build ([#92](https://github.com/ponti-studios/ui/issues/92)) ([438fd01](https://github.com/ponti-studios/ui/commit/438fd01dc77d65436799c4030af2d3eca6241b73))

## [6.3.1](https://github.com/ponti-studios/ui/compare/ui-v6.3.0...ui-v6.3.1) (2026-12-04)


### Bug Fixes

* **navigation:** the dock is a floating pill ([#90](https://github.com/ponti-studios/ui/issues/90)) ([6dc3681](https://github.com/ponti-studios/ui/commit/6dc36812640b983b8d0686511a3f84c3069b1cc6))

## [6.3.0](https://github.com/ponti-studios/ui/compare/ui-v6.2.1...ui-v6.3.0) (2026-12-04)


### Features

* **data-display:** add ListHeader ([#88](https://github.com/ponti-studios/ui/issues/88)) ([d4fe7f5](https://github.com/ponti-studios/ui/commit/d4fe7f5030d8ac75e8de7399a05b81bd81101de7))

## [6.2.1](https://github.com/ponti-studios/ui/compare/ui-v6.2.0...ui-v6.2.1) (2026-12-04)


### Bug Fixes

* **navigation:** key the dock's items ([#85](https://github.com/ponti-studios/ui/issues/85)) ([91615df](https://github.com/ponti-studios/ui/commit/91615df313cdc6823503f5e93a8a8aa4b9fd95e1))

## [6.2.0](https://github.com/ponti-studios/ui/compare/ui-v6.1.1...ui-v6.2.0) (2026-12-04)


### Features

* **navigation:** let the app own the dock's search ([#83](https://github.com/ponti-studios/ui/issues/83)) ([9fd83cc](https://github.com/ponti-studios/ui/commit/9fd83cc50e4f38a75ad0dcea9c498ac58442c788))

## [6.1.1](https://github.com/ponti-studios/ui/compare/ui-v6.1.0...ui-v6.1.1) (2026-12-04)


### Bug Fixes

* **styles:** keep the default border colour in the base layer ([#81](https://github.com/ponti-studios/ui/issues/81)) ([02d3f8e](https://github.com/ponti-studios/ui/commit/02d3f8e251f9d587ade99525f0b19a3e1db54ff6))

## [6.1.0](https://github.com/ponti-studios/ui/compare/ui-v6.0.0...ui-v6.1.0) (2026-12-04)


### Features

* **navigation:** the dock is the navigation ([#79](https://github.com/ponti-studios/ui/issues/79)) ([0ebe896](https://github.com/ponti-studios/ui/commit/0ebe896d50767a1ec2e565f3048d87b73ec8200d))

## [6.0.0](https://github.com/ponti-studios/ui/compare/ui-v5.1.0...ui-v6.0.0) (2026-12-04)


### ⚠ BREAKING CHANGES

* **navigation:** the navigation changes shape, type and spacing visually.
* **tokens:** control radii and the status/chart values change visually.

### Features

* **navigation:** island bar, editorial wordmark, full-banner search ([#77](https://github.com/ponti-studios/ui/issues/77)) ([72645c5](https://github.com/ponti-studios/ui/commit/72645c5324f201439d32407d349f00077c121f0e))
* **navigation:** three navigation concepts for review ([#76](https://github.com/ponti-studios/ui/issues/76)) ([5754be7](https://github.com/ponti-studios/ui/commit/5754be7d7fd7f318af6f2c8c9a365b56e34d3903))
* **primitives:** capsule badges and a segmented control on the identity ([#74](https://github.com/ponti-studios/ui/issues/74)) ([b4ef4a2](https://github.com/ponti-studios/ui/commit/b4ef4a225b949e77cb552f0a113dffbd1b38dcf7))
* **tokens:** one 12px control radius, brand statuses, categorical charts ([#72](https://github.com/ponti-studios/ui/issues/72)) ([0d9b218](https://github.com/ponti-studios/ui/commit/0d9b21894584655d4f8dc407718a36bd6b762bb8))


### Bug Fixes

* **styles:** default borders to the border role; tabs at 12 ([#75](https://github.com/ponti-studios/ui/issues/75)) ([fb27cfd](https://github.com/ponti-studios/ui/commit/fb27cfd3c69bf799e471137a7e1f13d4ee9b5857))

## [5.1.0](https://github.com/ponti-studios/ui/compare/ui-v5.0.2...ui-v5.1.0) (2026-12-04)


### Features

* **tokens:** enforce the colour contract ([#69](https://github.com/ponti-studios/ui/issues/69)) ([c9ff31a](https://github.com/ponti-studios/ui/commit/c9ff31a6fa6910254be21c6912861774b5609eae))

## [5.0.2](https://github.com/ponti-studios/ui/compare/ui-v5.0.1...ui-v5.0.2) (2026-12-04)


### Bug Fixes

* **native:** take safe-area insets on the sign-in screen ([#67](https://github.com/ponti-studios/ui/issues/67)) ([3c899ce](https://github.com/ponti-studios/ui/commit/3c899ce270cabb48283e6c4a875a0b178bcb5d0e))

## [5.0.1](https://github.com/ponti-studios/ui/compare/ui-v5.0.0...ui-v5.0.1) (2026-12-04)


### Bug Fixes

* **native:** let products override copy and the wordmark ([#65](https://github.com/ponti-studios/ui/issues/65)) ([43bb936](https://github.com/ponti-studios/ui/commit/43bb9366dba768683172e75a138d3047065cd4fe))

## [5.0.0](https://github.com/ponti-studios/ui/compare/ui-v4.1.0...ui-v5.0.0) (2026-12-03)


### ⚠ BREAKING CHANGES

* **native:** `SignInScreen`'s `resendLabel` and `resendDisabled` props are replaced by `resendSeconds`; the screen renders the contract's layout and copy rather than whatever the product passed.

### Features

* **native:** rebuild SignInScreen on the theme and the auth contract ([#63](https://github.com/ponti-studios/ui/issues/63)) ([1efad46](https://github.com/ponti-studios/ui/commit/1efad46b0ccaf6a47999d5cfb4e1ba2c0eaad1fb))

## [4.1.0](https://github.com/ponti-studios/ui/compare/ui-v4.0.0...ui-v4.1.0) (2026-12-03)


### Features

* **native:** move the rnkit components into the native entry ([#60](https://github.com/ponti-studios/ui/issues/60)) ([883ad19](https://github.com/ponti-studios/ui/commit/883ad195a2720fc77f8958fca9b039765bbacb58))


### Bug Fixes

* **tokens:** alias text-destructive to the identity's danger ink ([#62](https://github.com/ponti-studios/ui/issues/62)) ([b9bb397](https://github.com/ponti-studios/ui/commit/b9bb397cd2e9ba3994f5ec042b11578b478280f8))

## [4.0.0](https://github.com/ponti-studios/ui/compare/ui-v3.2.0...ui-v4.0.0) (2026-12-03)


### ⚠ BREAKING CHANGES

* **tokens:** every consumer's colours change on upgrade. apps/web is the only in-repo consumer of this package; the auth surfaces in Omiro, the hosted login and the native clients move onto the same values next.

### Features

* **tokens:** adopt the sand identity as the studio palette ([#58](https://github.com/ponti-studios/ui/issues/58)) ([069a62a](https://github.com/ponti-studios/ui/commit/069a62ac57cfb2d951143027d326ba5f961c4432))

## [3.2.0](https://github.com/ponti-studios/ui/compare/ui-v3.1.0...ui-v3.2.0) (2026-11-28)


### Features

* **ui:** add a Tailwind entry so apps can [@import](https://github.com/import) "@ponti-studios/ui" ([#56](https://github.com/ponti-studios/ui/issues/56)) ([eff980f](https://github.com/ponti-studios/ui/commit/eff980f9b25948d03021ca85d23a230f3578fc74))

## [3.1.0](https://github.com/ponti-studios/ui/compare/ui-v3.0.1...ui-v3.1.0) (2026-11-27)


### Features

* **navigation:** add DockNav, a floating glass pill nav ([#39](https://github.com/ponti-studios/ui/issues/39)) ([4d7fe00](https://github.com/ponti-studios/ui/commit/4d7fe007cb85eccd46c11a593f625a88038d5f88))


### Bug Fixes

* **ci:** backfill historical versions under a non-latest dist-tag ([f980ed4](https://github.com/ponti-studios/ui/commit/f980ed49b8062db897cdb80d5286f5afd30b498b))
* **ci:** pass GITHUB_TOKEN via env so npmrc auth interpolates ([8b917f3](https://github.com/ponti-studios/ui/commit/8b917f392a8b07edaed8d4105ad77200cacba0e6))
* **navigation:** rework DockNav per design review ([#47](https://github.com/ponti-studios/ui/issues/47)) ([97acba5](https://github.com/ponti-studios/ui/commit/97acba5b4ba610d7a05d5cf3d81ae6553f3fd2f9))
* **renovate:** make 0.x minor bumps manual in the preset ([#37](https://github.com/ponti-studios/ui/issues/37)) ([1a0930b](https://github.com/ponti-studios/ui/commit/1a0930b76a5cb7face4cbb4968c407b4788ce6b8))
* **ui:** stop the JS entries importing the stylesheet ([#55](https://github.com/ponti-studios/ui/issues/55)) ([7d6d203](https://github.com/ponti-studios/ui/commit/7d6d203e5773ed420e4a06316bf6ce8d4e9af47c))

## [3.0.1](https://github.com/ponti-studios/ui/compare/ui-v3.0.0...ui-v3.0.1) (2026-11-04)


### Bug Fixes

* **overlays:** compose alert dialog with matching primitives ([#18](https://github.com/ponti-studios/ui/issues/18)) ([e5bc165](https://github.com/ponti-studios/ui/commit/e5bc16504842273c8085ae990d621a589c73cdd2))

## [3.0.0](https://github.com/ponti-studios/ui/compare/ui-v2.0.2...ui-v3.0.0) (2026-10-23)


### ⚠ BREAKING CHANGES

* **ui:** useApiClient no longer reads Vite environment configuration for the API origin or credentials. Configure baseUrl and credentials explicitly when using a cross-origin API.

### Features

* **ui:** harden library distribution and accessibility ([#30](https://github.com/ponti-studios/ui/issues/30)) ([70a90c1](https://github.com/ponti-studios/ui/commit/70a90c1d87b858f996b83852cea49000e4fddc41))

## [2.0.2](https://github.com/ponti-studios/ui/compare/ui-v2.0.1...ui-v2.0.2) (2026-10-23)


### Bug Fixes

* **ui:** preserve root stylesheet imports ([#28](https://github.com/ponti-studios/ui/issues/28)) ([0ced939](https://github.com/ponti-studios/ui/commit/0ced93991f18bbf47498b9de34c6ba39e041dbd7))

## [2.0.1](https://github.com/ponti-studios/ui/compare/ui-v2.0.0...ui-v2.0.1) (2026-10-23)


### Bug Fixes

* **ui:** align generated starter with published version ([3c51a54](https://github.com/ponti-studios/ui/commit/3c51a5456f8e2e3c20c02b10027879b3b35ee691))
* **ui:** match starter dependency to cli release ([183a383](https://github.com/ponti-studios/ui/commit/183a38352488c9274b273ea04a04aad028f1a3d0))

## [2.0.0](https://github.com/ponti-studios/ui/compare/ui-v1.8.0...ui-v2.0.0) (2026-10-23)


### ⚠ BREAKING CHANGES

* default theme values are replaced (Ink & Docket is gone); tertiary now references text-secondary; light success/warning foregrounds are dark-on-fill; dark destructive matches light.

### Features

* add Checkbox, Label, Separator, and Tooltip with registry items ([a9b629c](https://github.com/ponti-studios/ui/commit/a9b629ce4d73ef5d4a50b8bd74bc677b2b01c27a))
* Enhance mobile UI components with new styles and native support ([8b2298f](https://github.com/ponti-studios/ui/commit/8b2298f757f239813ef2ba8b739ce90b367e38dc))
* Mono identity system with shadcn registry and new components ([6a35740](https://github.com/ponti-studios/ui/commit/6a357409748d17d7f5deec9ddc8d9ce1fe9942f7))
* **ui:** add reusable web project starter ([dee39d5](https://github.com/ponti-studios/ui/commit/dee39d5c844e3fbb1332d0b6f32396099e597d22))
* **ui:** load compiled styles from the package entry ([80798db](https://github.com/ponti-studios/ui/commit/80798db534e2576b2336fca0e10bf50e06aef8b8))
* **ui:** ship precompiled styles with the web entry ([3fd0072](https://github.com/ponti-studios/ui/commit/3fd0072e5f661ea67c6dabd3f709427818a3ed67))


### Bug Fixes

* **tokens:** address semantic color review ([41667fd](https://github.com/ponti-studios/ui/commit/41667fdc1e6002d8d4e5cedff6535065ad4ccccc))

## [1.8.0](https://github.com/ponti-studios/ui/compare/ui-v1.7.0...ui-v1.8.0) (2026-09-17)


### Features

* **tokens:** clarify semantic color roles ([b597f7f](https://github.com/ponti-studios/ui/commit/b597f7f0c842b4d576e67181d8bdf899c7be2224))

## [1.7.0](https://github.com/ponti-studios/ui/compare/ui-v1.6.0...ui-v1.7.0) (2026-08-20)


### Features

* add avatar placeholder SVG for improved user experience ([298d3e1](https://github.com/ponti-studios/ui/commit/298d3e1c6ff864908d46e4d62d7b74ddc0692259))
* enhance DropZone component with progress indication and improved styles ([298d3e1](https://github.com/ponti-studios/ui/commit/298d3e1c6ff864908d46e4d62d7b74ddc0692259))
* **feedback:** merge ProgressBar into Progress with animated shimmer ([dd9522d](https://github.com/ponti-studios/ui/commit/dd9522de46ec6586d0c99cf7ef33cc9a313b5a55))
* **layout:** add ParticleBackground, migrated from labs ([c2d92b0](https://github.com/ponti-studios/ui/commit/c2d92b0557d8c48e46ba295114b448dd4988144a))
* **layout:** redesign ScrollArea with animated overlay scrollbar ([69fbd55](https://github.com/ponti-studios/ui/commit/69fbd55a74d48baa74debb65fedc481c348cf654))
* **overlays:** merge AlertDialog into Dialog, add bottom-sheet mobile layout ([01951a1](https://github.com/ponti-studios/ui/commit/01951a1ad8f96a339f3492122ca125718309e92f))


### Bug Fixes

* **forms:** parse two-digit years correctly in parseDateInput ([4732a48](https://github.com/ponti-studios/ui/commit/4732a487ac5935e7f551ba818f461187d850e7da))
* **primitives:** remove stray semicolon from CardTitle; make avatar story network-free ([2672bb6](https://github.com/ponti-studios/ui/commit/2672bb644a957be27adc2bd93163a2edee31644c))
* update PasskeyManagement component to handle delete errors and improve UI ([298d3e1](https://github.com/ponti-studios/ui/commit/298d3e1c6ff864908d46e4d62d7b74ddc0692259))

## [1.6.0](https://github.com/ponti-studios/ui/compare/ui-v1.5.1...ui-v1.6.0) (2026-08-14)


### Features

* **forms:** support dropdown month/year captions on Calendar, DatePicker, and DateField ([75f0401](https://github.com/ponti-studios/ui/commit/75f0401fa8e4c8444d029f2b4081f589ee98ae43))

## [1.5.1](https://github.com/ponti-studios/ui/compare/ui-v1.5.0...ui-v1.5.1) (2026-08-12)


### Bug Fixes

* select field value ([0c1531f](https://github.com/ponti-studios/ui/commit/0c1531fe8473747478cf10010a7590b2576090f0))

## [1.5.0](https://github.com/ponti-studios/ui/compare/ui-v1.4.0...ui-v1.5.0) (2026-08-12)


### Features

* **forms:** add DateField with hidden-input date and range support ([9a1be49](https://github.com/ponti-studios/ui/commit/9a1be49584c317582751ec50aaee82161c24481b))


### Bug Fixes

* **forms:** make calendar month navigation clickable and open on the selected month ([c176174](https://github.com/ponti-studios/ui/commit/c1761746c8f9770840b631ba7f0b57f27e3ee476))

## [1.4.0](https://github.com/ponti-studios/ui/compare/ui-v1.3.0...ui-v1.4.0) (2026-08-12)


### Features

* **navigation:** add undocumented nokia LCD variant ([6b4d71f](https://github.com/ponti-studios/ui/commit/6b4d71ffb30ce7f7434ad52edb02dc6d545a2cde))

## [1.3.0](https://github.com/ponti-studios/ui/compare/ui-v1.2.0...ui-v1.3.0) (2026-08-10)


### Features

* **forms:** improve drop zone and form controls ([d4a7c43](https://github.com/ponti-studios/ui/commit/d4a7c4367b3ad377ad2858d91fe7ed69192b0b6e))

## [1.2.0](https://github.com/ponti-studios/ui/compare/ui-v1.1.0...ui-v1.2.0) (2026-08-09)


### Features

* add native motion tokens ([1631c18](https://github.com/ponti-studios/ui/commit/1631c18758cdcfaf9fe05a2888a51a7ea9da7a5f))

## [1.1.0](https://github.com/ponti-studios/ui/compare/ui-v1.0.1...ui-v1.1.0) (2026-08-07)


### Features

* add Card component and related subcomponents for UI structure ([24714ce](https://github.com/ponti-studios/ui/commit/24714cef8b97e0664c4d288ee59cd6bc82b90e9d))
* create IconButton component for interactive icons ([24714ce](https://github.com/ponti-studios/ui/commit/24714cef8b97e0664c4d288ee59cd6bc82b90e9d))
* implement TextField component for user input ([24714ce](https://github.com/ponti-studios/ui/commit/24714cef8b97e0664c4d288ee59cd6bc82b90e9d))


### Bug Fixes

* sheet animation ([6354ad9](https://github.com/ponti-studios/ui/commit/6354ad9087bc9211cc5c132e426edb3145b412f3))

## [1.0.1](https://github.com/ponti-studios/ui/compare/ui-v1.0.0...ui-v1.0.1) (2026-08-04)


### Bug Fixes

* **pagination-controls:** stop the pill stretching in flex-col parents ([fa70506](https://github.com/ponti-studios/ui/commit/fa705061c7f76e93f25d84779405eafb3571fb73))
* **sort-controls:** make sort rows keyboard-navigable, fix popover background ([2e3ed5e](https://github.com/ponti-studios/ui/commit/2e3ed5e83cc6366e7325d75137c374b164e95aa9))

## [1.0.0](https://github.com/ponti-studios/ui/compare/ui-v0.8.0...ui-v1.0.0) (2026-08-04)


### ⚠ BREAKING CHANGES

* **navigation:** Navigation's brand/links/cta/endContent props are gone. Compose Navigation.Brand/Navigation.List+Navigation.Item/Navigation.Action as children instead. Navigation.Link/Navigation.Cta (introduced in the immediately preceding commit) are also gone — use Navigation.Item and a plain Button respectively. See docs/primitives.md for the composition example.
* **navigation:** AppNavigationProps' `links`/`cta` are now ReactNode (compose Navigation.Link/Navigation.Cta elements yourself) instead of AppNavigationLink[]/AppNavigationCta data objects, and `activeHref` is removed — pass `active` directly to each Navigation.Link. See docs/primitives.md for the new composition example.

### Features

* **navigation:** children-first composition, drop brand/links/cta props ([7f327ec](https://github.com/ponti-studios/ui/commit/7f327ecb1772c44e5aaa8e77e55c8342cf00e956))
* **navigation:** compound Navigation.Link/Cta composition, drop link data props ([53691e5](https://github.com/ponti-studios/ui/commit/53691e517f0bf4e2064349c52e7835fa295d0270))

## [0.8.0](https://github.com/ponti-studios/ui/compare/ui-v0.7.1...ui-v0.8.0) (2026-08-04)


### Features

* enhance development workflow with Makefile and update documentation ([95188b7](https://github.com/ponti-studios/ui/commit/95188b7d2437e26e6615cd7660ff04a51f78f5e4))
* remove field and group-by ([68ac7fd](https://github.com/ponti-studios/ui/commit/68ac7fd61549da0c5bc99d03edb81c08a5bed9f2))


### Bug Fixes

* update chart color variables to use correct CSS variable names ([f7b1f2c](https://github.com/ponti-studios/ui/commit/f7b1f2c9d70c28a3eec208d33e3abd024c46518f))
* update import path for utility function in date-month-select component ([721e280](https://github.com/ponti-studios/ui/commit/721e280ca80b0d8178006610632a1b9a8def39df))
* update styling in AccordionTrigger and DropZone components ([95188b7](https://github.com/ponti-studios/ui/commit/95188b7d2437e26e6615cd7660ff04a51f78f5e4))

## [0.7.1](https://github.com/ponti-studios/ui/compare/ui-v0.7.0...ui-v0.7.1) (2026-07-31)


### Bug Fixes

* stabilize getServerSnapshot references in useSyncExternalStore calls ([7bb473f](https://github.com/ponti-studios/ui/commit/7bb473f3526139db54b1be34368ee3c77eb48297))

## [0.7.0](https://github.com/ponti-studios/ui/compare/ui-v0.6.0...ui-v0.7.0) (2026-07-31)


### Features

* add filters module with FilterSelect, Filters, SearchFilterBar ([160ec85](https://github.com/ponti-studios/ui/commit/160ec854caddc9c5e37c12856748a3a3a632bda8))


### Bug Fixes

* resolve aria-required-children violation in ActiveFiltersBar ([a4eba9b](https://github.com/ponti-studios/ui/commit/a4eba9bc9f887abd391f2a66fd0d17d59148fe24))

## [0.6.0](https://github.com/ponti-studios/ui/compare/ui-v0.5.0...ui-v0.6.0) (2026-07-29)


### Features

* update publish workflow to trigger on CI completion and streamline job dependencies ([3bb2bd8](https://github.com/ponti-studios/ui/commit/3bb2bd8c37e99dd7e15b825c1715a70fbf2274bb))

## [0.5.0](https://github.com/ponti-studios/ui/compare/ui-v0.4.4...ui-v0.5.0) (2026-07-29)


### Features

* add preview.css for Tailwind CSS imports and update input component styles ([3a79524](https://github.com/ponti-studios/ui/commit/3a7952470f745473e5e96a6e01f46b274af3f2d0))

## [0.4.4](https://github.com/ponti-studios/ui/compare/ui-v0.4.3...ui-v0.4.4) (2026-07-28)


### Bug Fixes

* rename publish workflow to match Trusted Publisher config ([d439add](https://github.com/ponti-studios/ui/commit/d439add1d67e2dda799701782f3feccdea75524f))

## [0.4.3](https://github.com/ponti-studios/ui/compare/ui-v0.4.2...ui-v0.4.3) (2026-07-28)


### Bug Fixes

* add missing ui- utility classes (flat-card, data-label, data-value, eyebrow) ([81c1fc5](https://github.com/ponti-studios/ui/commit/81c1fc51695b827db673da1f71c6dc6e1960faea))

## [0.4.2](https://github.com/ponti-studios/labs/compare/ui-v0.4.1...ui-v0.4.2) (2026-07-27)


### Bug Fixes

* **ui:** fix destructive-red contrast regression from the 0.4 palette ([1949a76](https://github.com/ponti-studios/labs/commit/1949a7663221e49ddf0b4d6a439f285321817efb))
* **ui:** forward Button's type prop instead of forcing type="button" ([2358e0d](https://github.com/ponti-studios/labs/commit/2358e0db9c84f469ab3a83e2019742d1bf7abac9))

## [0.4.1](https://github.com/ponti-studios/labs/compare/ui-v0.4.0...ui-v0.4.1) (2026-07-27)


### Bug Fixes

* **ui:** resync generated foundations.css with style-dictionary output ([800c16f](https://github.com/ponti-studios/labs/commit/800c16f81e2ef9bac51c72d3e1f8651732718bda))

## [0.4.0](https://github.com/ponti-studios/labs/compare/ui-v0.3.0...ui-v0.4.0) (2026-07-24)


### Features

* add design rationale and implementation brief template ([4dfae32](https://github.com/ponti-studios/labs/commit/4dfae32c33d496e4f620a393a041e15db690b103))
* **ui:** give packages/ui a distinctive visual identity — "Ink & Docket" ([b909d65](https://github.com/ponti-studios/labs/commit/b909d65f3dee38ec35df3647d9817340c613c52e))


### Bug Fixes

* merge caller className into Accordion instead of overwriting it ([029a107](https://github.com/ponti-studios/labs/commit/029a107d38aadcb361bc665923acb4980eab6eef))
* update color variables and references across components and styles ([866d315](https://github.com/ponti-studios/labs/commit/866d31535412478292b8c969e4a09f568912d07b))

## [0.3.0](https://github.com/ponti-studios/labs/compare/ui-v0.2.0...ui-v0.3.0) (2026-07-22)


### Features

* add dynamic work routes and improve translations ([99e75eb](https://github.com/ponti-studios/labs/commit/99e75eb1e706e73821c60206dee27dc19e6cbb35))
* add new images and update button styles ([d1586e3](https://github.com/ponti-studios/labs/commit/d1586e3acb10fc7f009dc7ef93d377f35082e11d))
* Add software engineering curriculum and lessons ([a5b5621](https://github.com/ponti-studios/labs/commit/a5b56215801da84a9549fea838bfce7d02f91db7))
* **api:** implement token provider for authentication ([3a5bf5b](https://github.com/ponti-studios/labs/commit/3a5bf5b9809894b026c8e046cf8f792a813bc3e9))
* **apps/web:** add NotFound Invite cases ([5adbde8](https://github.com/ponti-studios/labs/commit/5adbde8ad15d9f834b20b7bb3c8e1e8f74f4f2eb))
* **apps/web:** collapse LinkButton into NavLink ([784ad1d](https://github.com/ponti-studios/labs/commit/784ad1dc28f524b544945477209878826e86489a))
* **apps/web:** handle invalid user API value ([dd3d8e8](https://github.com/ponti-studios/labs/commit/dd3d8e8738e7216961543bb8d3f595105b974737))
* **apps/web:** rename FeedbackBlock to Alert ([00fb346](https://github.com/ponti-studios/labs/commit/00fb346db219c0991d6c3e784e8b06cd8a4f59f9))
* **apps/web:** upgrade to react-query v5 ([#70](https://github.com/ponti-studios/labs/issues/70)) ([c5e02d5](https://github.com/ponti-studios/labs/commit/c5e02d5f4bd7e59d76a5069752b9e63fdc79a166))
* **apps/web:** use LoadingScreen for component loading state ([425def7](https://github.com/ponti-studios/labs/commit/425def7dc62dcd1bc946dfd379971b97ec062ee3))
* **auth:** add AuthProvider to manage authentication state ([3a5bf5b](https://github.com/ponti-studios/labs/commit/3a5bf5b9809894b026c8e046cf8f792a813bc3e9))
* **challenges:** replace chart-hop route with anagrams and add anagrams component ([909574c](https://github.com/ponti-studios/labs/commit/909574c5ab03d955c8140c306bc2f629ea008eab))
* enhance project detail view with solution section and improved links ([7e68e5b](https://github.com/ponti-studios/labs/commit/7e68e5b2c561f9df81163244b6165d5767ff8268))
* enhance UI components and styles ([374367b](https://github.com/ponti-studios/labs/commit/374367b33e35d0334b506741f250559e6969e433))
* **experiments:** implement glass effect experiment with draggable overlay ([60d7c61](https://github.com/ponti-studios/labs/commit/60d7c61d061b5222d91fc90dc6d5d649347b3b04))
* **games:** create card game with player vs house mechanics and scoring ([60d7c61](https://github.com/ponti-studios/labs/commit/60d7c61d061b5222d91fc90dc6d5d649347b3b04))
* implement layout rhythm and media components for improved UI consistency ([b393bbc](https://github.com/ponti-studios/labs/commit/b393bbca8add8b677baa2b4baacc62c1e4d64e16))
* migrate to react router v7 ([#81](https://github.com/ponti-studios/labs/issues/81)) ([3a5bf5b](https://github.com/ponti-studios/labs/commit/3a5bf5b9809894b026c8e046cf8f792a813bc3e9))
* **packages:** rename ui to @hominem/components ([1096e1b](https://github.com/ponti-studios/labs/commit/1096e1ba33a73327deba61e05455074362a693ea))
* realitea ([#110](https://github.com/ponti-studios/labs/issues/110)) ([f635cdd](https://github.com/ponti-studios/labs/commit/f635cdda946ea7723c7f7e7ee5fc7582cf5d6027))
* refactor UI components and remove unused files ([cf304d2](https://github.com/ponti-studios/labs/commit/cf304d2ce65bedc3df80f890ce07d092bc69d4c4))
* refine labyrinth portfolio experience ([6912ff4](https://github.com/ponti-studios/labs/commit/6912ff49348599e65a9065e9cb428f1c0f89eb61))
* **routes:** add infinite-scroll route and remove unused route entry ([bd04482](https://github.com/ponti-studios/labs/commit/bd044824386db07fe4bb5b7fc3c1af71357b1c0f))
* **routes:** add new cards game route and update challenges route ([60d7c61](https://github.com/ponti-studios/labs/commit/60d7c61d061b5222d91fc90dc6d5d649347b3b04))
* **storage:** implement S3 image upload functionality ([696e931](https://github.com/ponti-studios/labs/commit/696e931463f6a4f1b68388b721ca3b9ad32dd366))
* **styles:** update color palette to luxury matte inspired by LV/Hermès ([bd04482](https://github.com/ponti-studios/labs/commit/bd044824386db07fe4bb5b7fc3c1af71357b1c0f))
* **ui:** add Tag component for better UI consistency ([60d7c61](https://github.com/ponti-studios/labs/commit/60d7c61d061b5222d91fc90dc6d5d649347b3b04))
* **ui:** elevate 18 finance-app components ahead of finance shutdown ([#190](https://github.com/ponti-studios/labs/issues/190)) ([f838676](https://github.com/ponti-studios/labs/commit/f8386761762233af1374f557aaaa312a3547ca20))
* **ui:** publish canonical package ([1585f72](https://github.com/ponti-studios/labs/commit/1585f72b145b10147fad6bb56bdd61f2911dead5))
* update translations, add new animations, and enhance UI components ([b5f9eed](https://github.com/ponti-studios/labs/commit/b5f9eed4a3890dd286b9dac4b142769013b767e5))


### Bug Fixes

* address UI review findings ([#203](https://github.com/ponti-studios/labs/issues/203)) ([3cc000c](https://github.com/ponti-studios/labs/commit/3cc000cc633ee3420007f2f4dad3e10cb7d1f2b7))
* **api:** update request interceptor to include auth token ([3a5bf5b](https://github.com/ponti-studios/labs/commit/3a5bf5b9809894b026c8e046cf8f792a813bc3e9))
* **App:** adjust layout styling for improved visual consistency ([bd04482](https://github.com/ponti-studios/labs/commit/bd044824386db07fe4bb5b7fc3c1af71357b1c0f))
* **ci:** consolidate and unblock open PRs ([227b159](https://github.com/ponti-studios/labs/commit/227b1593fec45f67c6694c14c66ecb992bbb57d2))
* **ci:** consolidate and unblock open PRs ([b8467f1](https://github.com/ponti-studios/labs/commit/b8467f1d7c257a60f34f28faadd110f78f9e52a5))
* fix tsconfigs ([#75](https://github.com/ponti-studios/labs/issues/75)) ([c826435](https://github.com/ponti-studios/labs/commit/c826435aee004b6fefd158823d8695557b5787dc))
* **packages/ui:** wrap error in flex 1 ([3450f36](https://github.com/ponti-studios/labs/commit/3450f36b072d87ca1a66115d0b2230b77dec6136))
* standardize config - pnpm Dockerfiles, Node 24, packageManager fields ([c222166](https://github.com/ponti-studios/labs/commit/c222166486eac80d0323dc846f348ed1042af8ec))
* **ui:** align package scope with registry ([513acb0](https://github.com/ponti-studios/labs/commit/513acb0deaf5c50b33c1cc6e8435634ffd32f013))
* **ui:** validate release tags ([233bd26](https://github.com/ponti-studios/labs/commit/233bd2639c45b39646331fef7f73e062e1f06832))
* wordle ([#122](https://github.com/ponti-studios/labs/issues/122)) ([6d2c230](https://github.com/ponti-studios/labs/commit/6d2c23089380d185bc410fd027e6e551a3830d65))
