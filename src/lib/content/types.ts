/**
 * Lesson content model.
 *
 * Lessons are data, not markup: an array of `Block` objects that one renderer turns into UI.
 * The union is discriminated on `kind`, and `BlockRenderer` exhausts it via `assertNever`, so
 * adding a block type here is a compile error until every renderer handles it (ADR-0003).
 *
 * Text fields support a small inline syntax handled by `parseInline`:
 *   `code`   **bold**   *italic*   [text](href)
 * That parser returns React nodes, never an HTML string — there is no `innerHTML` path for
 * lesson text (.claude/rules/security.md → XSS).
 */

/**
 * Languages the syntax highlighter is allowed to load. Keeping this closed keeps the Shiki
 * bundle bounded, and a curriculum integrity test fails if a lesson uses anything else.
 */
export const CODE_LANGUAGES = [
  'js',
  'jsx',
  'ts',
  'tsx',
  'html',
  'css',
  'json',
  'bash',
  'sql',
  'php',
  'yaml',
  'diff',
  // Added for the Data Science track, whose every sample is Python. Shiki ships the grammar, so
  // this costs one more grammar in the server-side highlighter and nothing in the client bundle.
  'python',
  // Added for Python Mahir 5, whose package is configured in pyproject.toml (K20 in
  // plans/jalur-python/planning.md). Shiki ships this grammar too, server side only.
  'toml',
  // Added for the Rust track, whose every program is Rust (K6 in plans/jalur-rust/planning.md).
  // Shiki ships this grammar too, server side only.
  'rust',
  'text',
] as const;

export type CodeLang = (typeof CODE_LANGUAGES)[number];

export type CalloutTone = 'info' | 'tip' | 'warning' | 'danger';

/**
 * Hosts a `references` block is allowed to point at.
 *
 * Without a closed list, "official documentation" degrades into "any link that looked credible
 * at the time". Every entry here is the vendor's or the standards body's own documentation
 * site — not a tutorial, a blog, or an aggregator. Adding a host is a deliberate decision that
 * shows up in the diff, which is the point (ADR-0006).
 *
 * Hostnames are matched exactly, including `www.`, because that is what `URL.hostname` returns
 * and a near-miss should fail loudly rather than be silently normalised.
 */
export const OFFICIAL_DOC_HOSTS = [
  // Web platform & language standards
  'developer.mozilla.org',
  'html.spec.whatwg.org',
  'dom.spec.whatwg.org',
  'fetch.spec.whatwg.org',
  'www.w3.org',
  'www.ecma-international.org',
  'tc39.es',
  'developer.chrome.com',
  'web.dev',
  // JavaScript / TypeScript tooling
  'nodejs.org',
  'docs.npmjs.com',
  'www.typescriptlang.org',
  'vitest.dev',
  'vite.dev',
  'eslint.org',
  'typescript-eslint.io',
  'prettier.io',
  'babeljs.io',
  // Frontend frameworks
  'react.dev',
  'nextjs.org',
  'tailwindcss.com',
  // React ecosystem libraries — each entry is the library's own docs site, published by its
  // maintainers. They are here for the same reason `react.dev` is: a lesson that teaches a
  // library must be able to point at that library's primary reference.
  'tanstack.com',
  'zustand.docs.pmnd.rs',
  'redux.js.org',
  'redux-toolkit.js.org',
  'jotai.org',
  'zod.dev',
  // Backend libraries — each entry is the library's own docs site
  'www.prisma.io',
  'docs.bullmq.io',
  'pestphp.com',
  'socket.io',
  // Backend
  'expressjs.com',
  'laravel.com',
  'www.php.net',
  'getcomposer.org',
  'jwt.io',
  // Databases
  'www.postgresql.org',
  'dev.mysql.com',
  'www.sqlite.org',
  'redis.io',
  // Infrastructure, delivery & operations
  'docs.docker.com',
  'git-scm.com',
  'docs.github.com',
  'vercel.com',
  'nginx.org',
  'httpd.apache.org',
  // Distributed data stores & streaming platforms — each is the project's own documentation.
  // Added for the System Design category, which must be able to point at the primary reference
  // for a storage or messaging model it compares rather than at a summary of one.
  'kafka.apache.org',
  'cassandra.apache.org',
  'www.mongodb.com',
  // Operations & observability — the projects that define these formats and probes
  'kubernetes.io',
  'prometheus.io',
  'opentelemetry.io',
  // Methodology & specification bodies that ARE the primary source for their concept
  '12factor.net',
  'spec.openapis.org',
  // Google's SRE books are the primary source for SLO, error budgets, and the four golden
  // signals. Nothing else defines those terms first-hand.
  'sre.google',
  // AI coding assistants & agent formats — each is the publisher's own documentation site.
  // Added for the Prompt Engineering category, which teaches how to work with these tools and
  // must be able to point at the vendor's primary reference rather than at a summary of one.
  // Both vendors moved their docs during 2026, so these are the hosts that actually serve the
  // pages today, verified by fetching them rather than recalled from memory.
  'platform.claude.com',
  'code.claude.com',
  'developers.openai.com',
  'learn.chatgpt.com',
  'agents.md',
  'modelcontextprotocol.io',
  // Software architecture methods & pattern catalogues. Each entry is the primary home of the
  // method itself or the vendor's own architecture documentation, which is the same
  // justification `12factor.net` and `agents.md` already carry. Added for the Architecture
  // Design category, which must be able to point at where a pattern is actually defined rather
  // than at someone's summary of it. Personal sites were rejected on purpose, however
  // well-regarded, because the allow-list would then have no edge left to defend.
  'c4model.com',
  'adr.github.io',
  'arc42.org',
  'learn.microsoft.com',
  'docs.aws.amazon.com',
  // Software testing — added for the QA Engineer track. ISTQB is the certification body whose
  // glossary and syllabus define the vocabulary the track teaches (defect vs failure, boundary
  // value analysis, severity vs priority), the same primary-source justification `sre.google`
  // carries for SLOs. The glossary is a single-page app that answers 200 for any path, so its
  // links are verified against its own API rather than by status code
  // (plans/jalur-qa-engineer/verifikasi-rujukan.mjs). curl.se is curl's own documentation, used
  // because the track tests APIs by hand with curl.
  'istqb.org',
  'glossary.istqb.org',
  'curl.se',
  // Test automation tools taught by the QA Automation category, each the vendor's own
  // documentation and the only primary reference for its API, CLI, and configuration options.
  'playwright.dev',
  'docs.cypress.io',
  // Spreadsheet applications taught by the Spreadsheet track. Each is the vendor's own help site
  // and the only primary reference for its function syntax, menus, and limits: Microsoft Support
  // for Excel, the Google Docs Editors Help for Sheets, and The Document Foundation's help, Calc
  // Guide, release notes, and download page for LibreOffice Calc. Tutorial sites were rejected
  // for the same reason personal sites were rejected above. The TDF wiki answers browser user
  // agents with a bot challenge, so its links are verified with curl's own user agent
  // (plans/kategori-spreadsheet/alat/cek-url.py).
  'support.microsoft.com',
  'support.google.com',
  'help.libreoffice.org',
  'books.libreoffice.org',
  'wiki.documentfoundation.org',
  'www.libreoffice.org',
  // Data Science track (plans/jalur-data-science/planning.md, K9). Each entry is the project's own
  // documentation and the only primary reference for its API and behaviour: Python's docs,
  // downloads, and packaging guides, the Python Package Index that names every installable
  // package, the libraries the track teaches, and the Jupyter projects that run the notebooks.
  // research.google.com is here for exactly one page, Google's own Colab FAQ, because the track
  // mentions Colab only as far as its vendor documents it. Tutorial sites were rejected for the
  // same reason personal sites were rejected above.
  'docs.python.org',
  'www.python.org',
  'packaging.python.org',
  'pypi.org',
  'pandas.pydata.org',
  'numpy.org',
  'matplotlib.org',
  // SciPy's own reference, added with the first lesson that calls it (Analisis Data 4.5). The
  // statistical tests there are documented nowhere else by their maintainers.
  'docs.scipy.org',
  'scikit-learn.org',
  // joblib's own reference, added with the lesson that saves a model (Machine Learning 4.5).
  // dump and load are documented by their maintainers only there.
  'joblib.readthedocs.io',
  'jupyterlab.readthedocs.io',
  'docs.jupyter.org',
  'jupyter-server.readthedocs.io',
  'ipython.readthedocs.io',
  'research.google.com',
  // Python track (plans/jalur-python/planning.md, K11), added with the first lesson that cites each.
  // Both are the Python Software Foundation's own sites, the same publisher as docs.python.org:
  // peps.python.org is where PEPs, including PEP 20 and PEP 8, are published, and
  // devguide.python.org is the only primary source for the support status of each Python series
  // and for the packages a source build on Ubuntu needs.
  'peps.python.org',
  'devguide.python.org',
  // Python Mahir 3 (type hints), added with the first lesson that cites each. typing.python.org is
  // the Python typing council's own documentation and specification of the type system, and
  // mypy.readthedocs.io is the reference of mypy 2.4.1, the type checker the lessons run (K3).
  'typing.python.org',
  'mypy.readthedocs.io',
  // Python Mahir 4 (testing), pytest's own documentation for pytest 9.2.0, the release the lessons
  // run (K3). Fixtures, parametrize, monkeypatch, and the exit codes are documented nowhere else.
  'docs.pytest.org',
  // Python Mahir 5 (packaging). build.pypa.io and pip.pypa.io are the Python Packaging Authority's
  // documentation of build 1.6.1 and pip, the frontends the lessons run, and hatch.pypa.io is the
  // only reference for Hatchling 1.33.0, the build backend the user chose (K20).
  'build.pypa.io',
  'hatch.pypa.io',
  'pip.pypa.io',
  // Economics track (plans/jalur-ekonomi/planning.md, K3 and K16), added with the first lesson that
  // cites each. Economics has no single "official documentation", so the user chose three kinds of
  // primary source, and each host below is the publisher of the thing a lesson states:
  //   - openstax.org publishes Principles of Economics 3e (Rice University, CC BY 4.0), the open
  //     textbook whose definitions and chapter order the track follows. Its pages are a JavaScript
  //     application, so links are verified by rendering them in headless Chromium, not with curl.
  //   - www.bps.go.id is Statistics Indonesia, the only publisher of the official labour, price,
  //     and output figures the lessons quote with their release date.
  //   - www.bi.go.id is Bank Indonesia, the only primary source for its own monetary objectives.
  //     It answers curl only over IPv4 with a browser user agent.
  //   - peraturan.bpk.go.id is the Audit Board's legal database (JDIH BPK), which serves the
  //     official PDF of every law and ministerial regulation the lessons cite, from UUD 1945 to the
  //     excise tariffs.
  //   - www.nobelprize.org is the Nobel Foundation's own account of the laureates' work, the
  //     primary source for theories that became prize-winning research.
  // News sites, Wikipedia, and Investopedia were rejected for the same reason personal sites were
  // rejected above.
  'openstax.org',
  'www.bps.go.id',
  'www.bi.go.id',
  'peraturan.bpk.go.id',
  'www.nobelprize.org',
  // Pengantar Ekonomi Bab 2. www.mkri.id is the Constitutional Court's own site, the only primary
  // source for its rulings, including the 2004 electricity ruling that interprets "dikuasai oleh
  // negara" in Pasal 33. www.worldbank.org is the World Bank's own country overview, cited for
  // China's reform since 1978 as the Bank states it.
  'www.mkri.id',
  'www.worldbank.org',
  // Pengantar Ekonomi Bab 4. documents1.worldbank.org is where the World Bank serves the PDF of
  // its own policy notes, here the April 2019 note on tobacco taxation that reports cigarette price
  // elasticities for Indonesia. The publication page links to this host for the document itself.
  'documents1.worldbank.org',
  // Pengantar Ekonomi Bab 5. peraturan.go.id is the Ministry of Law's national regulation database,
  // which serves the official PDF of each Peraturan Badan Pangan Nasional, including the rice ceiling
  // price table. jdih.badanpangan.go.id is the food agency's own legal database, the only official
  // copy found of its decisions such as the farm-gate paddy purchase price. www.esdm.go.id and
  // migas.esdm.go.id are the Ministry of Energy's press releases and the decree setting the
  // subsidised fuel price in September 2022.
  'peraturan.go.id',
  'jdih.badanpangan.go.id',
  'www.esdm.go.id',
  'migas.esdm.go.id',
  // Mikroekonomi Bab 3. www.eia.gov is the U.S. Energy Information Administration, the federal
  // statistics agency for energy, cited for its own production figures and its account of wells
  // shut in when prices fell in 2020. www.dallasfed.org is the Federal Reserve Bank of Dallas, whose
  // quarterly energy survey asks producers the oil price they need to cover operating costs and to
  // drill a new well, the shutdown and break-even prices of a real industry.
  'www.eia.gov',
  'www.dallasfed.org',
  // Mikroekonomi Bab 4. putusan.kppu.go.id is the competition commission's own database of rulings,
  // which serves the official copy of each decision; the commission's main site refuses automated
  // reads, so its rulings are cited from here. www.fda.gov is the U.S. Food and Drug Administration,
  // cited for its own study of generic drug prices by number of competitors.
  'putusan.kppu.go.id',
  'www.fda.gov',
  // Makroekonomi Bab 1. datahelpdesk.worldbank.org serves the World Bank's own page "World Bank
  // Country and Lending Groups", the official statement of the GNI per capita thresholds and of the
  // income group each economy belongs to for the current fiscal year.
  'datahelpdesk.worldbank.org',
  // Makroekonomi Bab 4. www.bundesbank.de is the Deutsche Bundesbank, Germany's central bank, cited for
  // its own page on the history of inflation in Germany: war finance through the Reichsbank, the 1923
  // hyperinflation, and the war debt of 154 billion Mark that was worth 15.4 Pfennig on the day the
  // Rentenmark was introduced.
  'www.bundesbank.de',
  // Makroekonomi Bab 6. lps.go.id is Lembaga Penjamin Simpanan, Indonesia's deposit insurer, the only primary source
  // for its own guarantee limit, the conditions a claim must meet, and the guarantee rate it sets each period.
  // www.bankofengland.co.uk is the UK central bank, cited for its 2014 Quarterly Bulletin article on how commercial
  // banks create money by lending, the central bank's own account of the process.
  'lps.go.id',
  'www.bankofengland.co.uk',
  // Makroekonomi Bab 7. www.federalreserve.gov is the Board of Governors of the Federal Reserve System, the
  // primary source for the FOMC's own composition, its dual mandate and 2 percent goal, the history of its target
  // range, and the text of each FOMC statement.
  'www.federalreserve.gov',
  // Makroekonomi Bab 8. media.kemenkeu.go.id is where the Ministry of Finance serves its own PDFs: the monthly APBN
  // KiTa presentations with the budget outturn, and the financial notes (Nota Keuangan) with deficit, financing, and
  // debt tables. mediakeuangan.kemenkeu.go.id is the ministry's own magazine, cited for its definition of the primary
  // balance. economy-finance.ec.europa.eu is the European Commission's own economic governance site, cited for the 3 and
  // 60 percent of GDP thresholds that open an excessive deficit procedure. EUR-Lex is not used: it answers automated
  // requests with an AWS WAF challenge.
  'media.kemenkeu.go.id',
  'mediakeuangan.kemenkeu.go.id',
  'economy-finance.ec.europa.eu',
  // Makroekonomi Bab 9. www.wto.org for the principles of the trading system and safeguards, history.state.gov (the
  // U.S. State Department's Office of the Historian) for the Smoot-Hawley tariff, www.hkma.gov.hk for Hong Kong's
  // Linked Exchange Rate System, and api.worldbank.org for the official exchange rate and PPP conversion factor
  // series. data.worldbank.org, the usual front end for those series, answers automated requests with 403.
  'www.wto.org',
  'history.state.gov',
  'www.hkma.gov.hk',
  'api.worldbank.org',
  // Teori dan Aliran Pemikiran Ekonomi. gutenberg.pglaf.org is the official mirror run by the Project Gutenberg Literary
  // Archive Foundation, cited for public domain works such as The Wealth of Nations while gutenberg.org was down for
  // maintenance (planning.md, K19). www.unesco.org for the Memory of the World record of Ibn Khaldun's Kitab al-Ibar.
  'gutenberg.pglaf.org',
  'www.unesco.org',
  // Teori Bab 4. Marshall's Principles is not on the PGLAF mirror, so his place in Cambridge and one quotation come from
  // the University of Cambridge itself: the Faculty of Economics history page, the Marshall Library, and the Cambridge
  // Digital Library collection of the library's papers.
  'www.econ.cam.ac.uk',
  'www.marshall.econ.cam.ac.uk',
  'cudl.lib.cam.ac.uk',
  // Teori Bab 8. ojk.go.id is the Financial Services Authority, which publishes the national financial literacy and
  // inclusion survey (SNLIK) jointly with BPS and LPS; the joint press release with the method notes is only on its site.
  'ojk.go.id',
  // Teori Bab 9. jdih.kemenkeu.go.id is the Ministry of Finance's legal database; it holds a clean text of the original
  // Elucidation of the 1945 Constitution, compared in the lesson with the copy on www.mkri.id.
  'jdih.kemenkeu.go.id',
  // Security & specifications
  'owasp.org',
  'cheatsheetseries.owasp.org',
  'www.rfc-editor.org',
  'datatracker.ietf.org',
  // Setting up a working environment — added for the Backend Basic chapter that installs the
  // tools before anything else is taught. Each is the primary source for exactly one claim the
  // chapter makes, verified against the page content rather than assumed:
  //   - Microsoft's WSL install guide, because Windows readers are sent to WSL (MDN itself calls
  //     it "the best option for Windows in the modern day").
  //   - GNU's Bash reference, the defining source for exit statuses 126, 127 and 128+n.
  //   - Docker Hub's page for the official postgres image, the only primary documentation of
  //     POSTGRES_PASSWORD and of the data path that changed in PostgreSQL 18.
  //   - Xdebug's own docs, the step debugger PHP has no equivalent of in its manual.
  'learn.microsoft.com',
  'www.gnu.org',
  'hub.docker.com',
  'xdebug.org',
  // Rust track (plans/jalur-rust/planning.md, K11). doc.rust-lang.org serves the Rust Book, the
  // standard library, the Cargo book, rustc's own book, and the compiler error index.
  // rust-lang.org is the project's install page. rust-lang.github.io hosts many unrelated
  // project sites, so the integrity test limits it to the rustup book.
  'doc.rust-lang.org',
  'rust-lang.org',
  'rust-lang.github.io',
  // docs.rs builds the documentation of every crate published on crates.io from its own source.
  // Rust Menengah Bab 3 cites rand there, and the integrity test limits it to the installed release.
  'docs.rs',
] as const;

export type OfficialDocHost = (typeof OFFICIAL_DOC_HOSTS)[number];

/**
 * One unfamiliar token explained where it is used.
 *
 * Aimed at the abbreviations a beginner cannot decode from context — `fn`, `arr`, `req`/`res` —
 * which appear in almost every code sample and are never spelled out anywhere.
 */
export type TermEntry = {
  /** The token exactly as it appears in code or prose, e.g. `fn`. Rendered as code. */
  term: string;
  /** What it stands for and why it is written that way. Supports the inline syntax. */
  meaning: string;
};

/** One pointer to primary documentation, so the reader knows where to go deeper. */
export type DocReference = {
  /** What the page is called, e.g. `Array.prototype.map()`. */
  label: string;
  /** Absolute `https` URL whose hostname is in `OFFICIAL_DOC_HOSTS`. */
  href: string;
  /** Who publishes it, e.g. 'MDN'. Shown before the click, not after. */
  source: string;
  /** Optional one-line reason to open it, when the label alone is not enough. */
  note?: string;
};

export type QuizQuestion = {
  /** Stable id — quiz answers are stored per question, so this must not change casually. */
  id: string;
  question: string;
  options: string[];
  /** Index into `options`. Validated against `options.length` by the integrity test. */
  answerIndex: number;
  /** Why the correct option is correct. Shown for every question after submitting. */
  explanation: string;
};

export type ComparePane = {
  title: string;
  lang: CodeLang;
  code: string;
  notes?: string[];
};

export type Block =
  | { kind: 'heading'; level: 2 | 3; text: string; id?: string }
  | { kind: 'paragraph'; text: string }
  | { kind: 'list'; ordered?: boolean; items: string[] }
  | {
      kind: 'code';
      lang: CodeLang;
      code: string;
      filename?: string;
      caption?: string;
    }
  | { kind: 'callout'; tone: CalloutTone; title?: string; body: string[] }
  // Both carry no title: the renderer supplies a fixed one, so the reader learns to recognise
  // these two boxes by shape across every lesson instead of reading a different heading each
  // time.
  | { kind: 'terms'; items: TermEntry[] }
  | { kind: 'references'; items: DocReference[] }
  | { kind: 'table'; head: string[]; rows: string[][]; caption?: string }
  // A chart exactly as the reader's kernel drew it (ADR-0011): a local PNG copied byte for byte,
  // with its real pixel size so the browser reserves the box before the file arrives.
  | { kind: 'image'; src: string; alt: string; width: number; height: number; caption?: string }
  | { kind: 'steps'; items: { title: string; body: string }[] }
  | { kind: 'compare'; left: ComparePane; right: ComparePane }
  | { kind: 'quiz'; id: string; questions: QuizQuestion[] }
  | { kind: 'checklist'; id: string; title: string; items: string[] }
  | {
      kind: 'playground';
      template: 'vanilla' | 'react';
      files: Record<string, string>;
      title?: string;
    }
  | { kind: 'divider' };

export type BlockKind = Block['kind'];

/**
 * Compile-time exhaustiveness guard. Reaching this at runtime means a `Block` variant was added
 * without a renderer, which the type system should already have caught.
 */
export function assertNever(value: never, context: string): never {
  throw new Error(`Unhandled ${context}: ${JSON.stringify(value)}`);
}
