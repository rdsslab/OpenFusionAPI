import { S as escape_html, a as derived, d as stringify, n as attr_style, o as ensure_array_like, s as head, t as attr_class, v as attr } from "../../chunks/server.js";
import { ut as resolve } from "../../chunks/internal.js";
import { t as onDestroy } from "../../chunks/index-server.js";
// src/routes/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const logo = "/android-chrome-192x192.png";
		/** @type {'en' | 'es'} */
		let lang = "en";
		const screenshots = [
			{
				src: "/admin-ui/dashboard.png",
				alt: {
					en: "Dashboard",
					es: "Panel de control"
				},
				caption: {
					en: "Dashboard — real-time metrics",
					es: "Dashboard — métricas en tiempo real"
				}
			},
			{
				src: "/admin-ui/basic.png",
				alt: {
					en: "Basic",
					es: "Básico"
				},
				caption: {
					en: "Basic — app overview",
					es: "Basic — vista general de la app"
				}
			},
			{
				src: "/admin-ui/endpoints.png",
				alt: {
					en: "Endpoints",
					es: "Endpoints"
				},
				caption: {
					en: "Endpoints — list, create, test, promote",
					es: "Endpoints — listar, crear, probar, promover"
				}
			},
			{
				src: "/admin-ui/variables.png",
				alt: {
					en: "Variables",
					es: "Variables"
				},
				caption: {
					en: "Variables — per-environment config",
					es: "Variables — config por entorno"
				}
			},
			{
				src: "/admin-ui/apikeys.png",
				alt: {
					en: "API Keys",
					es: "API Keys"
				},
				caption: {
					en: "API Keys — external client access",
					es: "API Keys — acceso de clientes externos"
				}
			},
			{
				src: "/admin-ui/bots.png",
				alt: {
					en: "Bots",
					es: "Bots"
				},
				caption: {
					en: "Bots — Telegram bots management",
					es: "Bots — gestión de bots de Telegram"
				}
			},
			{
				src: "/admin-ui/tasks.png",
				alt: {
					en: "Tasks",
					es: "Tareas"
				},
				caption: {
					en: "Tasks — scheduled executions",
					es: "Tasks — ejecuciones programadas"
				}
			},
			{
				src: "/admin-ui/logs.png",
				alt: {
					en: "Logs",
					es: "Logs"
				},
				caption: {
					en: "Logs — trace search & errors",
					es: "Logs — búsqueda de trazas y errores"
				}
			},
			{
				src: "/admin-ui/system-users.png",
				alt: {
					en: "System Users",
					es: "Usuarios de Sistema"
				},
				caption: {
					en: "System Users — RBAC management",
					es: "Usuarios de Sistema — gestión RBAC"
				}
			},
			{
				src: "/admin-ui/apiclients.png",
				alt: {
					en: "API Clients",
					es: "Clientes API"
				},
				caption: {
					en: "API Clients — JWT auth & rate limits",
					es: "Clientes API — auth JWT y rate limiting"
				}
			}
		];
		let currentSlide = 0;
		onDestroy(() => {});
		const t = derived(() => ({
			langLabel: "Español",
			nav: {
				docs: "Documentation",
				features: "Features",
				utilities: "Utilities",
				app: "Enter",
				github: "GitHub"
			},
			hero: {
				badge: "Open source · Production-proven · AI-friendly",
				title: "Ship production-ready API endpoints in minutes.",
				subtitle: "OpenFusion API is a low-code, AI-friendly platform that lets humans and AI agents create, govern, and deploy REST endpoints from a clean web interface — without repetitive backend boilerplate.",
				ctaPrimary: "View on GitHub",
				ctaSecondary: "Read the docs (libOpenFusionAPI)",
				stats: [
					{
						value: "11",
						label: "Handlers"
					},
					{
						value: "9",
						label: "Databases"
					},
					{
						value: "3",
						label: "Environments"
					},
					{
						value: "14.3.1",
						label: "Latest release"
					}
				]
			},
			strip: [
				"Version 14.3.1",
				"MIT License",
				"Docker + PM2 runtime",
				"JSON Schema contracts",
				"MCP tooling",
				"Hive / Impala support"
			],
			problem: {
				kicker: "The problem it solves",
				title: "Stop rebuilding the same API plumbing for every service.",
				text: "Building APIs is full of repetitive, error-prone work: environment setup, access control, database connections, validation, and caching. OpenFusion API centralizes and standardizes all of it so your team — or an AI agent — can focus on describing the service instead of re-assembling infrastructure.",
				colA: "Traditional approach",
				rows: [
					"Write boilerplate for every new endpoint",
					"Manage DB connections per service",
					"Rebuild validation logic each time",
					"Manual environment promotion",
					"No standard for AI-assisted delivery",
					"Duplicate credentials across services"
				],
				colB: "With OpenFusion API",
				rowsB: [
					"Select a handler and configure in minutes",
					"One centralized, reusable connection config",
					"JSON Schema validation built in per endpoint",
					"dev / qa / prd environments built-in",
					"Native MCP support — agents build endpoints autonomously",
					"App-level variables shared across endpoints"
				],
				imgAlt: "OpenFusion API control panel"
			},
			features: {
				kicker: "Key features",
				title: "Everything you need to deliver APIs fast and safely.",
				items: [
					{
						title: "Handler-based architecture",
						desc: "Pick the right handler per endpoint — SQL, REST, SOAP, MongoDB, HANA, custom JS — with no custom wiring."
					},
					{
						title: "Multi-database support",
						desc: "PostgreSQL, MySQL, MS SQL Server, MariaDB, Oracle, SQLite, SAP HANA, MongoDB, Apache Hive / Cloudera Impala from a single platform."
					},
					{
						title: "JSON Schema validation",
						desc: "Define and enforce the exact shape of input/output data, and make endpoints predictable for AI tools."
					},
					{
						title: "MCP & AI-native",
						desc: "Expose any endpoint as an MCP tool with name, title and description so AI agents can build and deploy services."
					},
					{
						title: "dev / qa / prd environments",
						desc: "First-class environment isolation with independent toggles and variable sets per stage."
					},
					{
						title: "App-level variables",
						desc: "Define credentials, hosts and reusable values once, and reference them from any endpoint in the app."
					},
					{
						title: "Caching & JWT auth",
						desc: "Per-endpoint response caching with TTL, plus built-in JWT generation and validation."
					},
					{
						title: "Interval tasks (v13.13.0)",
						desc: "Recurring schedules with automatic suspension when max_failed_attempts is reached; disabled_by and disabled_reason distinguish system suspension from manual disable."
					}
				]
			},
			handlers: {
				kicker: "Available handlers",
				title: "One platform, every integration pattern.",
				text: "Handlers cover the full spectrum of modern and legacy integration. Each handler ships its own documentation and a machine-readable contract.",
				list: [
					{
						code: "SQL",
						desc: "Parameterized queries against any Sequelize-compatible database"
					},
					{
						code: "SQL_BULK_I",
						desc: "Bulk inserts for high-volume data ingestion"
					},
					{
						code: "FETCH",
						desc: "Call external REST APIs and relay or transform responses"
					},
					{
						code: "SOAP",
						desc: "Turn legacy SOAP/WSDL services into REST endpoints; resolves $_VAR_* AppVars inside the JSON config at any depth"
					},
					{
						code: "JS",
						desc: "Run custom JavaScript logic server-side in a sandbox"
					},
					{
						code: "FUNCTION",
						desc: "Call reusable functions from your backend src/fn folder"
					},
					{
						code: "MONGODB",
						desc: "Query and mutate MongoDB collections"
					},
					{
						code: "HANA",
						desc: "Connect to SAP HANA databases"
					},
					{
						code: "HIVE_DRIVER",
						desc: "Query Apache Hive / Cloudera Impala via pure JS Thrift (no native deps); worker-thread isolated, TLS, array binds, pagination"
					},
					{
						code: "MCP",
						desc: "Expose endpoints as MCP tools consumable by AI agents"
					},
					{
						code: "TEXT",
						desc: "Return static or dynamically generated text/file responses"
					}
				]
			},
			how: {
				kicker: "How it works",
				title: "From requirement to live endpoint in minutes.",
				steps: [
					{
						title: "Select your application",
						desc: "Choose or create an app from the top dropdown — each app isolates endpoints, variables, and keys."
					},
					{
						title: "Build via the sidebar",
						desc: "Use the left navigation: Dashboard → Endpoints → Variables → API Keys → Bots → Tasks → Logs → System Users → API Clients."
					},
					{
						title: "Publish endpoints",
						desc: "Pick a handler (SQL, FETCH, JS, MCP, etc.), set method, access level, and schema — deploy instantly."
					}
				],
				agentTitle: "Built for AI agents too",
				agentText: "Agents create and publish endpoints autonomously through MCP tooling: create the application, define shared variables, add endpoints with handler and schema, then validate and publish — no infrastructure code required."
			},
			ecosystem: {
				kicker: "OpenFusion ecosystem",
				title: "Three libraries, one delivery model.",
				items: [
					{
						name: "libOpenFusionAPI",
						role: "Core platform engine",
						desc: "Endpoint model, handlers, validation, governance and runtime. This is where the most detailed and up-to-date documentation lives.",
						cta: "Read the detailed docs",
						highlight: true,
						url: "https://github.com/rdsslab/libOpenFusionAPI"
					},
					{
						name: "libOpenFusionAPIGUI",
						role: "Management interface",
						desc: "Svelte-based admin UI that powers fast onboarding for technical and non-specialist teams.",
						cta: "View repo",
						highlight: false,
						url: "https://github.com/rdsslab/libOpenFusionAPIGUI"
					},
					{
						name: "@rdsslab/uFetch",
						role: "Universal HTTP layer",
						desc: "Resilient HTTP execution for Node/browser and fail-safe batch requests in integration-heavy workloads.",
						cta: "View repo",
						highlight: false,
						url: "https://github.com/rdsslab/uFetch"
					}
				]
			},
			functionVars: {
				kicker: "Server-side utilities",
				title: "What your JS handlers can call.",
				text: "Every FUNCTION and JS handler has access to a curated set of server-side libraries — no extra installs, no build step. Pick the right tool for the integration.",
				groups: [
					{
						label: "Runtime & Auth",
						items: [
							{
								name: "ofapi",
								desc: "Runtime helpers: server info, JWT tokens, structured errors, async logging"
							},
							{
								name: "jwt",
								desc: "JWT signing with process JWT_KEY"
							},
							{
								name: "crypto",
								desc: "Node.js crypto (hash, sign, HMAC, encrypt, random bytes)"
							},
							{
								name: "uuid",
								desc: "Generate UUIDs (v1/v4)"
							}
						]
					},
					{
						label: "AI & Agents",
						items: [
							{
								name: "OpenAI",
								desc: "Official SDK for language/reasoning/multimodal models"
							},
							{
								name: "askIAWithProviderMCP",
								desc: "AI chat with provider config and MCP tools"
							},
							{
								name: "enhancedAskAgent",
								desc: "Opt-in decomposition, guided profiles and tool fallback"
							},
							{
								name: "listMcpTools",
								desc: "List available MCP tools"
							}
						]
					},
					{
						label: "Data & Files",
						items: [
							{
								name: "mongoose",
								desc: "MongoDB ODM for modeling collections"
							},
							{
								name: "sequelize",
								desc: "Multi-database ORM (PostgreSQL, MySQL, SQLite, etc.)"
							},
							{
								name: "dnsPromises",
								desc: "DNS resolution and lookup"
							},
							{
								name: "sftpClient",
								desc: "SFTP/SSH file transfers"
							}
						]
					},
					{
						label: "XML & Documents",
						items: [
							{
								name: "xmlCrypto",
								desc: "XML digital signatures (sign / verify)"
							},
							{
								name: "xmldom",
								desc: "W3C DOM parser/manipulator for XML"
							},
							{
								name: "xmlFormatter",
								desc: "Pretty-print XML strings"
							},
							{
								name: "xml2js",
								desc: "XML ↔ JavaScript object conversion"
							},
							{
								name: "pdfjs",
								desc: "PDF parsing and rendering"
							},
							{
								name: "createImageFromHTML / createPDFFromHTML",
								desc: "Render HTML to image or PDF"
							},
							{
								name: "QRCodeStyling",
								desc: "Generate styled QR codes"
							}
						]
					},
					{
						label: "Spreadsheets & Canvas",
						items: [
							{
								name: "xlsx / xlsx_style",
								desc: "Build/read Excel workbooks with styling"
							},
							{
								name: "canvas",
								desc: "Node canvas (images, charts, drawing)"
							},
							{
								name: "json_to_xlsx_buffer",
								desc: "Convert JSON arrays directly to XLSX buffers"
							}
						]
					},
					{
						label: "Network & Messaging",
						items: [
							{
								name: "ldap / ldapts",
								desc: "Active Directory / LDAP client (bind, search, modify)"
							},
							{
								name: "nodemailer",
								desc: "Send email via SMTP"
							},
							{
								name: "uFetch / uFetchAutoEnv",
								desc: "Resilient HTTP requests with environment-aware URLs"
							},
							{
								name: "URLAutoEnvironment",
								desc: "Build environment-aware endpoint URLs"
							},
							{
								name: "PromiseSequence / sequentialPromises",
								desc: "Run promises in sequence, with results"
							}
						]
					},
					{
						label: "Utilities",
						items: [
							{
								name: "forge",
								desc: "TLS / X.509 certificate and key operations"
							},
							{
								name: "luxon",
								desc: "Modern date/time library with time zones"
							},
							{
								name: "z",
								desc: "Zod schema validation"
							},
							{
								name: "console / Date / Math / JSON / URL",
								desc: "Standard JS built-ins"
							},
							{
								name: "setTimeout / setInterval / AbortController",
								desc: "Timers and cancellation"
							}
						]
					}
				]
			},
			adminUi: {
				kicker: "Admin UI overview",
				title: "Real admin interface — built for humans and AI.",
				text: "The admin console is a Svelte-based SPA with a persistent left sidebar, top app selector, and context-aware main panel. All sections are accessible via the sidebar:",
				sections: [
					{
						title: "Core workflow",
						desc: "Day-to-day endpoint management",
						items: [
							"New — create application/endpoint/variable/key/bot/task",
							"Dashboard — real-time CPU, memory, response time, request volume, status codes, top endpoints, errors",
							"Basic — app overview and settings",
							"Endpoints — list, create, edit, test, clone, promote across dev/qa/prd",
							"Variables — app-level config per environment (credentials, hosts, reusable values)",
							"API Keys — manage external client access with scopes and expiration"
						]
					},
					{
						title: "Automation & observability",
						desc: "Recurring tasks, bots, and logs",
						items: [
							"Bots — Telegram bots with grammY, webhook/polling, auto-recovery",
							"Tasks — interval/cron scheduled endpoint execution with history",
							"Logs — trace search, error filtering, slow-query analysis, per-request timeline"
						]
					},
					{
						title: "System administration",
						desc: "User and client management",
						items: ["System Users — internal platform users with role-based env permissions", "API Clients — external consumers with JWT auth and rate limiting"]
					}
				]
			},
			quickstart: {
				kicker: "Quick start",
				title: "Run it with Docker and publish your first endpoint in under 15 minutes.",
				steps: [
					"docker compose up -d",
					"Open http://localhost:3000/openfusionapi",
					"Log in and create an application"
				],
				defaultCreds: "Default credentials:",
				user: "superopenfusionapi",
				pass: "Sup3r@0penFusion!",
				local: {
					title: "Or run locally",
					code: "git clone https://github.com/rdsslab/OpenFusionAPI.git\ncd OpenFusionAPI\nnpm install\nnpm run build\nnpm run start"
				}
			},
			cta: {
				title: "Ready to publish your next endpoint?",
				text: "Explore the docs, star the repo, spin up the Docker image, or open the live console.",
				github: "OpenFusionAPI on GitHub",
				docs: "Core library docs",
				console: "Enter"
			},
			footer: {
				tagline: "Low-code, AI-friendly API platform.",
				rights: "Released under the MIT License.",
				links: {
					docs: "Documentation",
					handlers: "Handler reference",
					compose: "Docker Compose",
					license: "License"
				},
				open: "OpenFusionAPI · production instance"
			}
		}));
		const githubUrl = "https://github.com/rdsslab/OpenFusionAPI";
		const libUrl = "https://github.com/rdsslab/libOpenFusionAPI";
		const appUrl = "/openfusionapi";
		head("1uha8ag", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>OpenFusion API | Low-Code, AI-Friendly API Platform</title>`);
			});
		});
		$$renderer.push(`<div class="landing svelte-1uha8ag"><header class="nav svelte-1uha8ag"><a class="brand svelte-1uha8ag"${attr("href", resolve("/"))} aria-label="OpenFusion API"><img${attr("src", logo)} alt="OpenFusion API logo" width="36" height="36" class="svelte-1uha8ag"/> <span class="svelte-1uha8ag">OpenFusion API</span></a> <nav class="nav-links svelte-1uha8ag"><a href="#docs" class="svelte-1uha8ag">${escape_html(t().nav.docs)}</a> <a href="#features" class="svelte-1uha8ag">${escape_html(t().nav.features)}</a> <a href="#functionVars" class="svelte-1uha8ag">${escape_html(t().nav.utilities)}</a> <div class="lang svelte-1uha8ag"><button${attr("aria-pressed", true)} type="button"${attr_class("svelte-1uha8ag", void 0, { "active": true })}>EN</button> <button${attr("aria-pressed", false)} type="button"${attr_class("svelte-1uha8ag", void 0, { "active": false })}>ES</button></div> <a class="btn btn-ghost btn-enter svelte-1uha8ag"${attr("href", resolve(appUrl))}>${escape_html(t().nav.app)}</a> <a class="btn btn-primary svelte-1uha8ag"${attr("href", githubUrl)} target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true" class="svelte-1uha8ag"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" class="svelte-1uha8ag"></path></svg> ${escape_html(t().nav.github)}</a></nav></header> <main class="svelte-1uha8ag"><section class="hero svelte-1uha8ag"><div class="hero-grid svelte-1uha8ag"><div class="hero-lead svelte-1uha8ag"><span class="hero-badge svelte-1uha8ag"><span style="width: 6px; height: 6px; border-radius: 50%; background: var(--accent); display: inline-block;" aria-hidden="true" class="svelte-1uha8ag"></span> ${escape_html(t().hero.badge)}</span> <h1 class="svelte-1uha8ag">${escape_html(t().hero.title)}</h1> <p class="hero-sub svelte-1uha8ag">${escape_html(t().hero.subtitle)}</p> <div class="hero-cta svelte-1uha8ag"><a class="btn btn-primary btn-lg svelte-1uha8ag"${attr("href", githubUrl)} target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden="true" class="svelte-1uha8ag"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" class="svelte-1uha8ag"></path></svg> ${escape_html(t().hero.ctaPrimary)}</a> <a class="btn btn-ghost btn-lg svelte-1uha8ag"${attr("href", libUrl)} target="_blank" rel="noopener noreferrer">${escape_html(t().hero.ctaSecondary)} <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="svelte-1uha8ag"><path d="M5 12h14" class="svelte-1uha8ag"></path><path d="m12 5 7 7-7 7" class="svelte-1uha8ag"></path></svg></a></div></div> <div class="hero-wire svelte-1uha8ag" aria-label="API wire trace example"><div class="wire-label svelte-1uha8ag">Live endpoint response</div> <div class="wire-method svelte-1uha8ag">POST</div> <div class="wire-path svelte-1uha8ag">/api/app/dev/orders/v1</div> <div class="wire-body svelte-1uha8ag"><pre class="svelte-1uha8ag"><code class="svelte-1uha8ag">{
  "status": 200,
  "handler": "SQL",
  "elapsed_ms": 12,
  "data": [
    { "id": 41, "total": 124.50 }
  ]
}</code></pre></div></div></div> <div class="hero-stats svelte-1uha8ag"><!--[-->`);
		const each_array = ensure_array_like(t().hero.stats);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let stat = each_array[$$index];
			$$renderer.push(`<div class="stat svelte-1uha8ag"><span class="stat-value svelte-1uha8ag">${escape_html(stat.value)}</span> <span class="stat-label svelte-1uha8ag">${escape_html(stat.label)}</span></div>`);
		}
		$$renderer.push(`<!--]--></div> <div class="hero-shot svelte-1uha8ag"><img src="/landing/screenshot.png"${attr("alt", t().problem.imgAlt)} class="svelte-1uha8ag"/></div></section> <section class="strip svelte-1uha8ag" aria-label="Highlights"><!--[-->`);
		const each_array_1 = ensure_array_like(t().strip);
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let item = each_array_1[$$index_1];
			$$renderer.push(`<span class="chip svelte-1uha8ag">${escape_html(item)}</span>`);
		}
		$$renderer.push(`<!--]--></section> <section class="section svelte-1uha8ag" id="problem"><div class="section-head svelte-1uha8ag"><span class="kicker svelte-1uha8ag">${escape_html(t().problem.kicker)}</span> <h2 class="svelte-1uha8ag">${escape_html(t().problem.title)}</h2> <p class="svelte-1uha8ag">${escape_html(t().problem.text)}</p></div> <div class="compare svelte-1uha8ag"><div class="compare-col svelte-1uha8ag"><h3 class="compare-title muted svelte-1uha8ag">${escape_html(t().problem.colA)}</h3> <ul class="svelte-1uha8ag"><!--[-->`);
		const each_array_2 = ensure_array_like(t().problem.rows);
		for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
			let row = each_array_2[$$index_2];
			$$renderer.push(`<li class="svelte-1uha8ag">${escape_html(row)}</li>`);
		}
		$$renderer.push(`<!--]--></ul></div> <div class="compare-col highlight svelte-1uha8ag"><h3 class="compare-title svelte-1uha8ag">${escape_html(t().problem.colB)}</h3> <ul class="svelte-1uha8ag"><!--[-->`);
		const each_array_3 = ensure_array_like(t().problem.rowsB);
		for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
			let row = each_array_3[$$index_3];
			$$renderer.push(`<li class="svelte-1uha8ag">${escape_html(row)}</li>`);
		}
		$$renderer.push(`<!--]--></ul></div></div></section> <section class="section svelte-1uha8ag" id="features"><div class="section-head svelte-1uha8ag"><span class="kicker svelte-1uha8ag">${escape_html(t().features.kicker)}</span> <h2 class="svelte-1uha8ag">${escape_html(t().features.title)}</h2></div> <div class="feature-ledger svelte-1uha8ag"><!--[-->`);
		const each_array_4 = ensure_array_like(t().features.items);
		for (let i = 0, $$length = each_array_4.length; i < $$length; i++) {
			let feature = each_array_4[i];
			$$renderer.push(`<div class="feature-row svelte-1uha8ag"><div class="feature-num svelte-1uha8ag">${escape_html(String(i + 1).padStart(2, "0"))}</div> <div class="svelte-1uha8ag"><h3 class="svelte-1uha8ag">${escape_html(feature.title)}</h3> <p class="svelte-1uha8ag">${escape_html(feature.desc)}</p></div></div>`);
		}
		$$renderer.push(`<!--]--></div></section> <section class="section svelte-1uha8ag" id="handlers"><div class="section-head svelte-1uha8ag"><span class="kicker svelte-1uha8ag">${escape_html(t().handlers.kicker)}</span> <h2 class="svelte-1uha8ag">${escape_html(t().handlers.title)}</h2> <p class="svelte-1uha8ag">${escape_html(t().handlers.text)}</p></div> <div class="handler-grid svelte-1uha8ag"><!--[-->`);
		const each_array_5 = ensure_array_like(t().handlers.list);
		for (let $$index_5 = 0, $$length = each_array_5.length; $$index_5 < $$length; $$index_5++) {
			let handler = each_array_5[$$index_5];
			$$renderer.push(`<div class="handler-chip svelte-1uha8ag"><code class="svelte-1uha8ag">${escape_html(handler.code)}</code> <span class="svelte-1uha8ag">${escape_html(handler.desc)}</span></div>`);
		}
		$$renderer.push(`<!--]--></div></section> <section class="section svelte-1uha8ag" id="functionVars"><div class="section-head svelte-1uha8ag"><span class="kicker svelte-1uha8ag">${escape_html(t().functionVars.kicker)}</span> <h2 class="svelte-1uha8ag">${escape_html(t().functionVars.title)}</h2> <p class="svelte-1uha8ag">${escape_html(t().functionVars.text)}</p></div> <div class="fnvar-grid svelte-1uha8ag"><!--[-->`);
		const each_array_6 = ensure_array_like(t().functionVars.groups);
		for (let $$index_7 = 0, $$length = each_array_6.length; $$index_7 < $$length; $$index_7++) {
			let group = each_array_6[$$index_7];
			$$renderer.push(`<article class="fnvar-group svelte-1uha8ag"><h3 class="svelte-1uha8ag">${escape_html(group.label)}</h3> <div class="fnvar-list svelte-1uha8ag"><!--[-->`);
			const each_array_7 = ensure_array_like(group.items);
			for (let $$index_6 = 0, $$length = each_array_7.length; $$index_6 < $$length; $$index_6++) {
				let item = each_array_7[$$index_6];
				$$renderer.push(`<div class="fnvar-item svelte-1uha8ag"><code class="svelte-1uha8ag">${escape_html(item.name)}</code> <span class="svelte-1uha8ag">${escape_html(item.desc)}</span></div>`);
			}
			$$renderer.push(`<!--]--></div></article>`);
		}
		$$renderer.push(`<!--]--></div></section> <section class="section svelte-1uha8ag" id="how"><div class="section-head svelte-1uha8ag"><span class="kicker svelte-1uha8ag">${escape_html(t().how.kicker)}</span> <h2 class="svelte-1uha8ag">${escape_html(t().how.title)}</h2></div> <div class="steps svelte-1uha8ag"><!--[-->`);
		const each_array_8 = ensure_array_like(t().how.steps);
		for (let i = 0, $$length = each_array_8.length; i < $$length; i++) {
			let step = each_array_8[i];
			$$renderer.push(`<article class="step svelte-1uha8ag"><span class="step-num svelte-1uha8ag">${escape_html(i + 1)}</span> <h3 class="svelte-1uha8ag">${escape_html(step.title)}</h3> <p class="svelte-1uha8ag">${escape_html(step.desc)}</p></article>`);
		}
		$$renderer.push(`<!--]--></div> <div class="agent svelte-1uha8ag"><div class="svelte-1uha8ag"><h3 class="svelte-1uha8ag">${escape_html(t().how.agentTitle)}</h3> <p class="svelte-1uha8ag">${escape_html(t().how.agentText)}</p></div> <div class="agent-flow svelte-1uha8ag"><!--[-->`);
		const each_array_9 = ensure_array_like(t().how.steps);
		for (let i = 0, $$length = each_array_9.length; i < $$length; i++) {
			let step = each_array_9[i];
			$$renderer.push(`<span class="svelte-1uha8ag">${escape_html(i + 1)}. ${escape_html(step.title)}</span>`);
		}
		$$renderer.push(`<!--]--></div></div></section> <section class="section svelte-1uha8ag" id="admin-ui"><div class="section-head svelte-1uha8ag"><span class="kicker svelte-1uha8ag">${escape_html(t().adminUi.kicker)}</span> <h2 class="svelte-1uha8ag">${escape_html(t().adminUi.title)}</h2> <p class="svelte-1uha8ag">${escape_html(t().adminUi.text)}</p></div> <div class="admin-ui-grid svelte-1uha8ag"><!--[-->`);
		const each_array_10 = ensure_array_like(t().adminUi.sections);
		for (let $$index_11 = 0, $$length = each_array_10.length; $$index_11 < $$length; $$index_11++) {
			let section = each_array_10[$$index_11];
			$$renderer.push(`<article class="admin-ui-card svelte-1uha8ag"><h3 class="svelte-1uha8ag">${escape_html(section.title)}</h3> <p class="svelte-1uha8ag">${escape_html(section.desc)}</p> <ul class="svelte-1uha8ag"><!--[-->`);
			const each_array_11 = ensure_array_like(section.items);
			for (let $$index_10 = 0, $$length = each_array_11.length; $$index_10 < $$length; $$index_10++) {
				let item = each_array_11[$$index_10];
				$$renderer.push(`<li class="svelte-1uha8ag">${escape_html(item)}</li>`);
			}
			$$renderer.push(`<!--]--></ul></article>`);
		}
		$$renderer.push(`<!--]--></div> <div class="admin-ui-screenshots svelte-1uha8ag"><h3 class="screenshots-title svelte-1uha8ag">${escape_html("Admin UI Screenshots")}</h3> <div class="carousel svelte-1uha8ag" role="region" aria-label="Admin UI screenshots carousel"><div class="carousel-track svelte-1uha8ag"${attr_style(`transform: translateX(${stringify(-0)}%);`)}><!--[-->`);
		const each_array_12 = ensure_array_like(screenshots);
		for (let i = 0, $$length = each_array_12.length; i < $$length; i++) {
			let screenshot = each_array_12[i];
			$$renderer.push(`<div class="carousel-slide svelte-1uha8ag" style="width: 100%;"><figure class="carousel-figure svelte-1uha8ag"><button type="button" class="carousel-figure-btn svelte-1uha8ag"${attr("aria-label", `Enlarge: ${screenshot.alt.en}`)}><img${attr("src", screenshot.src)}${attr("alt", screenshot.alt[lang])}${attr("loading", i === 0 ? "eager" : "lazy")} class="svelte-1uha8ag"/></button> <figcaption class="svelte-1uha8ag">${escape_html(screenshot.caption[lang])}</figcaption></figure></div>`);
		}
		$$renderer.push(`<!--]--></div> <button class="carousel-btn carousel-prev svelte-1uha8ag"${attr("aria-label", "Previous screenshot")}><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svelte-1uha8ag"><path d="M15 18l-6-6 6-6" class="svelte-1uha8ag"></path></svg></button> <button class="carousel-btn carousel-next svelte-1uha8ag"${attr("aria-label", "Next screenshot")}><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svelte-1uha8ag"><path d="M9 18l6-6-6-6" class="svelte-1uha8ag"></path></svg></button> <div class="carousel-indicators svelte-1uha8ag" aria-label="Slide indicators"><!--[-->`);
		const each_array_13 = ensure_array_like(screenshots);
		for (let i = 0, $$length = each_array_13.length; i < $$length; i++) {
			each_array_13[i];
			$$renderer.push(`<button${attr_class(`carousel-indicator ${i === currentSlide ? "active" : ""}`, "svelte-1uha8ag")}${attr("aria-label", `Go to slide ${i + 1}`)}${attr("aria-current", i === currentSlide ? "true" : "false")}></button>`);
		}
		$$renderer.push(`<!--]--></div></div> <p class="carousel-hint svelte-1uha8ag">${escape_html("Click image to enlarge • Auto-advances every 5s")}</p> `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div></section> <section class="section svelte-1uha8ag" id="docs"><div class="section-head svelte-1uha8ag"><span class="kicker svelte-1uha8ag">${escape_html(t().ecosystem.kicker)}</span> <h2 class="svelte-1uha8ag">${escape_html(t().ecosystem.title)}</h2></div> <div class="ecosystem svelte-1uha8ag"><!--[-->`);
		const each_array_14 = ensure_array_like(t().ecosystem.items);
		for (let $$index_14 = 0, $$length = each_array_14.length; $$index_14 < $$length; $$index_14++) {
			let item = each_array_14[$$index_14];
			$$renderer.push(`<article${attr_class("eco-card svelte-1uha8ag", void 0, { "highlight": item.highlight })}><span class="eco-role svelte-1uha8ag">${escape_html(item.role)}</span> <h3 class="svelte-1uha8ag">${escape_html(item.name)}</h3> <p class="svelte-1uha8ag">${escape_html(item.desc)}</p> <a${attr_class("btn btn-sm svelte-1uha8ag", void 0, {
				"btn-primary": item.highlight,
				"btn-ghost": !item.highlight
			})}${attr("href", item.url)} target="_blank" rel="noopener noreferrer">${escape_html(item.cta)}</a></article>`);
		}
		$$renderer.push(`<!--]--></div></section> <section class="section svelte-1uha8ag" id="quickstart"><div class="section-head svelte-1uha8ag"><span class="kicker svelte-1uha8ag">${escape_html(t().quickstart.kicker)}</span> <h2 class="svelte-1uha8ag">${escape_html(t().quickstart.title)}</h2></div> <div class="quickstart svelte-1uha8ag"><div class="quick-col svelte-1uha8ag"><ol class="svelte-1uha8ag"><!--[-->`);
		const each_array_15 = ensure_array_like(t().quickstart.steps);
		for (let $$index_15 = 0, $$length = each_array_15.length; $$index_15 < $$length; $$index_15++) {
			let step = each_array_15[$$index_15];
			$$renderer.push(`<li class="svelte-1uha8ag"><code class="svelte-1uha8ag">${escape_html(step)}</code></li>`);
		}
		$$renderer.push(`<!--]--></ol> <p class="creds svelte-1uha8ag">${escape_html(t().quickstart.defaultCreds)} <code class="svelte-1uha8ag">${escape_html(t().quickstart.user)}</code> / <code class="svelte-1uha8ag">${escape_html(t().quickstart.pass)}</code></p></div> <div class="quick-col svelte-1uha8ag"><h3 class="svelte-1uha8ag">${escape_html(t().quickstart.local.title)}</h3> <pre class="svelte-1uha8ag"><code class="svelte-1uha8ag">${escape_html(t().quickstart.local.code)}</code></pre></div></div></section> <section class="cta svelte-1uha8ag"><h2 class="svelte-1uha8ag">${escape_html(t().cta.title)}</h2> <p class="svelte-1uha8ag">${escape_html(t().cta.text)}</p> <div class="cta-buttons svelte-1uha8ag"><a class="btn btn-primary btn-lg svelte-1uha8ag"${attr("href", githubUrl)} target="_blank" rel="noopener noreferrer">${escape_html(t().cta.github)}</a> <a class="btn btn-ghost btn-lg svelte-1uha8ag"${attr("href", libUrl)} target="_blank" rel="noopener noreferrer">${escape_html(t().cta.docs)}</a> <a class="btn btn-ghost btn-lg btn-enter svelte-1uha8ag"${attr("href", resolve(appUrl))}>${escape_html(t().cta.console)}</a></div></section></main> <footer class="footer svelte-1uha8ag"><div class="footer-top svelte-1uha8ag"><a class="brand svelte-1uha8ag"${attr("href", resolve("/"))}><img${attr("src", logo)} alt="OpenFusion API logo" width="32" height="32" class="svelte-1uha8ag"/> <span class="svelte-1uha8ag">OpenFusion API</span></a> <p class="svelte-1uha8ag">${escape_html(t().footer.tagline)}</p> <p class="footer-open svelte-1uha8ag">${escape_html(t().footer.open)} · <a href="https://www.openfusionapi.com" target="_blank" rel="noopener noreferrer" class="svelte-1uha8ag">openfusionapi.com</a></p></div> <div class="footer-links svelte-1uha8ag"><a${attr("href", libUrl)} target="_blank" rel="noopener noreferrer" class="svelte-1uha8ag">${escape_html(t().footer.links.docs)}</a> <a${attr("href", libUrl)} target="_blank" rel="noopener noreferrer" class="svelte-1uha8ag">${escape_html(t().footer.links.handlers)}</a> <a${attr("href", githubUrl)} target="_blank" rel="noopener noreferrer" class="svelte-1uha8ag">${escape_html(t().footer.links.compose)}</a> <a${attr("href", githubUrl)} target="_blank" rel="noopener noreferrer" class="svelte-1uha8ag">${escape_html(t().footer.links.license)}</a></div> <p class="footer-rights svelte-1uha8ag">${escape_html(t().footer.rights)}</p></footer></div>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map