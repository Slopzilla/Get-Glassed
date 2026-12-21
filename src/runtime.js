window.__ModuleLoader__.load({
  id: '@local/get-glassed',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const SCHEMA = __GET_GLASSED_SCHEMA__;
    const GET_GLASSED_VERSION = SCHEMA.version;
    try {
      if (typeof module !== 'undefined' && module.exports) {
        module.exports.GET_GLASSED_VERSION = GET_GLASSED_VERSION;
      }
    } catch (_) {}
    const CSS = "__GET_GLASSED_CSS__";
    const DARK_TOKENS = __DARK_TOKENS__;
    const LIGHT_TOKENS = __LIGHT_TOKENS__;

    const LOCALE_NS = SCHEMA.localeNamespace;
    const TOKEN_SOURCE = SCHEMA.tokenSource;

    // The host keeps the durable light/dark/system preference. We layer our
    // glass palette over whichever native scheme is resolved: dark for dark,
    // light for light. This survives settings hydration and font writes,
    // and native Appearance keeps working as the palette switch.
    const GLASS_TOKENS = Object.freeze(Object.fromEntries(
      [...new Set([...Object.keys(DARK_TOKENS), ...Object.keys(LIGHT_TOKENS)])].map((name) => [
        name,
        {
          light: LIGHT_TOKENS[name] ?? DARK_TOKENS[name],
          dark: DARK_TOKENS[name] ?? LIGHT_TOKENS[name],
        },
      ]),
    ));

    // -----------------------------------------------------------------------
    // Backdrop constants and policy. Tune the scrim floors here; the sliders
    // always retain and display the raw user-selected dim percentage.
    // -----------------------------------------------------------------------
    const BACKDROP_SETTINGS_KEY = SCHEMA.settings.key;
    // The previous settings key is reconstructed from base64 so no retired
    // branding appears anywhere in this module. It is read only when the new
    // key is absent, then migrated once into the new key and left untouched.
    const LEGACY_BACKDROP_SETTINGS_KEY_B64 = SCHEMA.settings.legacyKeyBase64;
    // Version 1-5 profiles were keyed by the retired palette ids; decode those
    // two keys at runtime without embedding the retired words in source.
    const LEGACY_PROFILE_KEYS = Object.freeze({
      dark: decodeBase64Text(SCHEMA.settings.legacyProfileKeys.darkBase64),
      light: decodeBase64Text(SCHEMA.settings.legacyProfileKeys.lightBase64),
    });
    // Version 6 is the gemstone-accent and Dark/Light schema. Versions 1-5
    // migrate in memory; the new key intentionally stays stable for upgrades.
    const CORRUPT_BACKDROP_BACKUP_KEY = SCHEMA.settings.corruptBackupKey;
    const MAX_CORRUPT_BACKUP_LENGTH = SCHEMA.settings.maxCorruptBackupLength;
    const BACKDROP_SETTINGS_VERSION = SCHEMA.settings.version;
    const M4_BACKDROP_SETTINGS_VERSION = SCHEMA.settings.legacyVersions.m4;
    const M32_BACKDROP_SETTINGS_VERSION = SCHEMA.settings.legacyVersions.m32;
    const M31_BACKDROP_SETTINGS_VERSION = SCHEMA.settings.legacyVersions.m31;
    const M3_BACKDROP_SETTINGS_VERSION = SCHEMA.settings.legacyVersions.m3;
    const LEGACY_BACKDROP_SETTINGS_VERSION = SCHEMA.settings.legacyVersions.initial;
    const DEFAULT_CUSTOM_ACCENT_HEX = SCHEMA.defaults.customAccentHex;
    const BACKDROP_DEFAULTS = Object.freeze({ version: BACKDROP_SETTINGS_VERSION, ...SCHEMA.defaults });
    const DEFAULT_ACCENT_PRESET = BACKDROP_DEFAULTS.accentPreset;
    const PROFILE_IDS = Object.freeze(['dark', 'light']);
    const PROFILE_FIELD_MAP = Object.freeze(Object.fromEntries(SCHEMA.profileFields.map((field) => [field.key, field])));
    const PROFILE_DEFAULTS = Object.freeze(Object.fromEntries(SCHEMA.profileFields.map((field) => [field.key, field.default])));
    // M3.1 tiers: surfaceOpacity is the structural-pane opacity. CSS derives
    // a higher floating-overlay tier (composer, dock, popovers) from it.
    const GLASS_DENSITY_PRESETS = SCHEMA.glassDensityPresets;
    // Saved M3 v2 presets used a different scalar. Migrate only untouched
    // preset tuples; custom mixes and manually tuned blur/dim stay intact.
    const LEGACY_GLASS_SURFACES = SCHEMA.legacyDensitySurfaces;
    const DENSITY_TUNING_KEYS = Object.freeze(SCHEMA.profileFields.filter((field) => field.densityTuned).map((field) => field.key));
    const GLASS_DENSITY_IDS = PROFILE_FIELD_MAP.glassDensity.allowed;
    // UI / persistence order is the rainbow order; the raw curated identities
    // remain available for every id except custom, which derives from the
    // persisted customAccentHex through the same polarity HSL tuning.
    const ACCENT_PRESET_IDS = SCHEMA.accents.presets;
    const LEGACY_ACCENT_ID_MAP = SCHEMA.accents.legacyMap;
    const BAR_STYLE_IDS = PROFILE_FIELD_MAP.barStyle.allowed;
    // Visible Progress Bars control: a two-way one-click pill. The persisted
    // barStyle values stay cut-prism/off so host attributes, schema and saved
    // profiles remain unchanged; cut-prism is presented as Animated and off as
    // Static. This model is pure so the mapping and disabled semantics can be
    // verified without a DOM or host build.
    const BAR_MODE_OPTIONS = Object.freeze([
      Object.freeze({ id: 'cut-prism', mode: 'animated', labelKey: 'barStyle.cut-prism' }),
      Object.freeze({ id: 'off', mode: 'static', labelKey: 'barStyle.off' }),
    ]);
    function barModeControlModel(value) {
      const selected = value === 'off' ? 'off' : 'cut-prism';
      return {
        value: selected,
        mode: selected === 'off' ? 'static' : 'animated',
        motionDisabled: selected === 'off',
        options: BAR_MODE_OPTIONS.map((option) => ({
          id: option.id,
          mode: option.mode,
          labelKey: option.labelKey,
          checked: option.id === selected,
        })),
      };
    }
    const LEGACY_BAR_STYLE_MAP = SCHEMA.legacyBarStyles || Object.freeze({});
    const LEGACY_BAR_MODE_MAP = SCHEMA.legacyBarModes || Object.freeze({});
    const TINT_CAST_IDS = PROFILE_FIELD_MAP.tintCast.allowed;
    const LEGACY_TINT_CAST_MAP = SCHEMA.legacyTintCasts || Object.freeze({});
    const COMPLETION_CUE_IDS = PROFILE_FIELD_MAP.completionCue.allowed;
    const NUMERIC_PROFILE_RANGES = Object.freeze(Object.fromEntries(
      SCHEMA.profileFields.filter((field) => field.kind === 'integer')
        .map((field) => [field.key, Object.freeze({ min: field.min, max: field.max })]),
    ));
    const BOOLEAN_PROFILE_FIELDS = Object.freeze(SCHEMA.profileFields.filter((field) => field.kind === 'boolean').map((field) => field.key));
    const FLOW_DURATION_SLOW_SECONDS = SCHEMA.motion.durationSlowSeconds;
    const FLOW_DURATION_BRISK_SECONDS = SCHEMA.motion.durationBriskSeconds;
    const SLOW_ACCENT_DURATION_DEFAULT_SECONDS = 2.2;
    const BAR_MOTION_BASE_SECONDS = SCHEMA.motion.barBaseSeconds;
    // M5 gemstone identities: thirteen distinct curated raw triples for the
    // smoked-jewel Dark and frosted Light materials. The polarity tuning below
    // uses each resolved palette's middle raw hex as the HSL seed and emits
    // low-glare jewel stops in Dark and airy frosted tints in Light.
    const ACCENT_PALETTES = Object.freeze({
      ruby: Object.freeze({
        dark: Object.freeze(['#7F1D1D', '#DC2626', '#FCA5A5']),
        light: Object.freeze(['#991B1B', '#DC2626', '#F87171']),
      }),
      carnelian: Object.freeze({
        dark: Object.freeze(['#9A3412', '#EA580C', '#FDBA74']),
        light: Object.freeze(['#C2410C', '#EA580C', '#FB923C']),
      }),
      amber: Object.freeze({
        dark: Object.freeze(['#B45309', '#F59E0B', '#FCD34D']),
        light: Object.freeze(['#B45309', '#D97706', '#F59E0B']),
      }),
      citrine: Object.freeze({
        dark: Object.freeze(['#A16207', '#EAB308', '#FDE047']),
        light: Object.freeze(['#A16207', '#CA8A04', '#FDE047']),
      }),
      peridot: Object.freeze({
        dark: Object.freeze(['#4D7C0F', '#84CC16', '#BEF264']),
        light: Object.freeze(['#3F6212', '#65A30D', '#A3E635']),
      }),
      emerald: Object.freeze({
        dark: Object.freeze(['#047857', '#10B981', '#6EE7B7']),
        light: Object.freeze(['#047857', '#059669', '#34D399']),
      }),
      turquoise: Object.freeze({
        dark: Object.freeze(['#0F766E', '#14B8A6', '#5EEAD4']),
        light: Object.freeze(['#0F766E', '#0D9488', '#2DD4BF']),
      }),
      aquamarine: Object.freeze({
        dark: Object.freeze(['#0284C7', '#38BDF8', '#7DD3FC']),
        light: Object.freeze(['#0284C7', '#0EA5E9', '#38BDF8']),
      }),
      sapphire: Object.freeze({
        dark: Object.freeze(['#1D4ED8', '#3B82F6', '#93C5FD']),
        light: Object.freeze(['#1D4ED8', '#2563EB', '#60A5FA']),
      }),
      tanzanite: Object.freeze({
        dark: Object.freeze(['#312E81', '#4F46E5', '#A5B4FC']),
        light: Object.freeze(['#3730A3', '#4338CA', '#818CF8']),
      }),
      amethyst: Object.freeze({
        dark: Object.freeze(['#6D28D9', '#8B5CF6', '#C4B5FD']),
        light: Object.freeze(['#6D28D9', '#7C3AED', '#A78BFA']),
      }),
      tourmaline: Object.freeze({
        dark: Object.freeze(['#9D174D', '#DB2777', '#F9A8D4']),
        light: Object.freeze(['#9D174D', '#BE185D', '#F472B6']),
      }),
      quartz: Object.freeze({
        dark: Object.freeze(['#525252', '#8A8A8A', '#C4C4C4']),
        light: Object.freeze(['#404040', '#737373', '#A3A3A3']),
      }),
    });
    // HSL polarity anchors: [deep / ink, mid, light / sheen]. Lightness and
    // caps are percentages; saturationFactor scales the source chroma-derived
    // saturation before clamping to saturationCap. Grayscale (S=0) stays gray.
    const ACCENT_POLARITY_STOPS = Object.freeze({
      dark: Object.freeze([
        Object.freeze({ lightness: 26, saturationFactor: 0.62, saturationCap: 62 }),
        Object.freeze({ lightness: 40, saturationFactor: 0.78, saturationCap: 70 }),
        Object.freeze({ lightness: 52, saturationFactor: 0.64, saturationCap: 60 }),
      ]),
      light: Object.freeze([
        Object.freeze({ lightness: 34, saturationFactor: 0.72, saturationCap: 68 }),
        Object.freeze({ lightness: 58, saturationFactor: 0.68, saturationCap: 64 }),
        Object.freeze({ lightness: 76, saturationFactor: 0.56, saturationCap: 56 }),
      ]),
    });
    const APPEARANCE_CSS_PROPERTIES = SCHEMA.appearance.cssProperties;
    const APPEARANCE_DATASET_KEYS = SCHEMA.appearance.datasetKeys;
    const APPEARANCE_ERROR = Object.freeze({
      SAVE_FAILED: 'appearance.saveFailed',
    });
    const BACKDROP_KINDS = Object.freeze(['none', 'local', 'url']);
    const BACKDROP_MIME_TYPES = Object.freeze(['image/png', 'image/jpeg', 'image/webp']);
    const BACKDROP_MAX_FILE_BYTES = 12 * 1024 * 1024;
    const BACKDROP_MAX_PIXELS = 40000000;
    const BACKDROP_PROBE_TIMEOUT_MS = 15000;
    const BACKDROP_MAX_URL_LENGTH = 2048;
    const BACKDROP_MAX_NAME_LENGTH = 120;
    const BACKDROP_BLUR_RANGE = NUMERIC_PROFILE_RANGES.blur;
    const BACKDROP_DIM_RANGE = NUMERIC_PROFILE_RANGES.dim;
    const BACKDROP_DB_NAME = 'dsh-get-glassed-backdrop';
    const BACKDROP_DB_VERSION = 1;
    const BACKDROP_DB_STORE = 'images';
    const BACKDROP_DB_KEY = 'background';
    const BACKDROP_DB_TIMEOUT_MS = 12000;
    // Custom completion chime: separate on-device IndexedDB, independent from
    // wallpaper storage. Only small metadata lives in settings.
    const CHIME_DB_NAME = 'dsh-gg-custom-chime';
    const CHIME_DB_VERSION = 1;
    const CHIME_DB_STORE = 'audio';
    const CHIME_DB_KEY = 'custom-chime:v1';
    const CHIME_DB_TIMEOUT_MS = 8000;
    const CHIME_MAX_BYTES = 2 * 1024 * 1024;
    const CHIME_MAX_NAME_LENGTH = 120;
    const CHIME_MAX_PLAY_SECONDS = 8;
    const CHIME_MIME_TYPES = Object.freeze(['audio/mpeg', 'audio/wav', 'audio/x-wav', 'audio/ogg', 'audio/webm']);
    const CHIME_SOUND_IDS = SCHEMA.chimeSounds.all;
    const BUILTIN_CHIME_IDS = SCHEMA.chimeSounds.builtIn;
    const PRIMARY_CHIME_SOUND = SCHEMA.chimeSounds.primary;
    const LEGACY_CHIME_SOUND = SCHEMA.chimeSounds.legacySynthesized;
    // Build-time placeholders: scripts/build.cjs replaces each quoted marker
    // with the base64 of the immutable WAV in assets/chimes. The generated
    // client is self-contained: no network, fetch, or filesystem paths.
    const EMBEDDED_CHIME_BASE64 = Object.freeze({
      'nova-blip': "__GET_GLASSED_CHIME_NOVA_BLIP_B64__",
      'pulse-courier': "__GET_GLASSED_CHIME_PULSE_COURIER_B64__",
    });
    const embeddedChimeBytes = new Map();
    function getEmbeddedChimeArrayBuffer(id) {
      if (!BUILTIN_CHIME_IDS.includes(id)) return null;
      try {
        let bytes = embeddedChimeBytes.get(id);
        if (!bytes) {
          const encoded = EMBEDDED_CHIME_BASE64[id];
          if (typeof encoded !== 'string' || !encoded || encoded.startsWith('__GET_GLASSED_')) return null;
          if (typeof atob === 'function') {
            const binary = atob(encoded);
            bytes = new Uint8Array(binary.length);
            for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
          } else if (typeof Buffer !== 'undefined') {
            bytes = new Uint8Array(Buffer.from(encoded, 'base64'));
          } else return null;
          embeddedChimeBytes.set(id, bytes);
        }
        return bytes.slice().buffer;
      } catch (_) { return null; }
    }
    const CHIME_ERROR = Object.freeze({
      BAD_TYPE: 'cues.chimeBadType',
      BAD_SIZE: 'cues.chimeBadSize',
      DECODE_FAILED: 'cues.chimeDecodeFailed',
      SAVE_FAILED: 'cues.chimeSaveFailed',
      LOAD_FAILED: 'cues.chimeLoadFailed',
    });
    function validateChimeFile(file) {
      if (!file || typeof file !== 'object') return CHIME_ERROR.BAD_TYPE;
      const type = typeof file.type === 'string' ? file.type.toLowerCase() : '';
      if (!CHIME_MIME_TYPES.includes(type)) return CHIME_ERROR.BAD_TYPE;
      const size = typeof file.size === 'number' ? file.size : -1;
      if (!Number.isFinite(size) || size <= 0 || size > CHIME_MAX_BYTES) return CHIME_ERROR.BAD_SIZE;
      return null;
    }
    function openChimeDb() {
      return new Promise((resolve, reject) => {
        let request;
        try {
          if (typeof indexedDB === 'undefined' || !indexedDB) { reject(new Error('unavailable')); return; }
          request = indexedDB.open(CHIME_DB_NAME, CHIME_DB_VERSION);
        } catch (error) { reject(error); return; }
        let settled = false;
        const timer = setTimeout(() => {
          if (settled) return;
          settled = true;
          try { if (request.transaction) request.transaction.abort(); } catch (_) {}
          reject(new Error('timeout'));
        }, CHIME_DB_TIMEOUT_MS);
        request.onupgradeneeded = () => {
          try {
            const db = request.result;
            if (!db.objectStoreNames.contains(CHIME_DB_STORE)) db.createObjectStore(CHIME_DB_STORE);
          } catch (_) {}
        };
        request.onerror = () => { if (settled) return; settled = true; clearTimeout(timer); reject(request.error || new Error('open')); };
        request.onblocked = () => { if (settled) return; settled = true; clearTimeout(timer); reject(new Error('blocked')); };
        request.onsuccess = () => {
          if (settled) { try { request.result.close(); } catch (_) {} return; }
          settled = true; clearTimeout(timer); resolve(request.result);
        };
      });
    }
    async function chimeDbRequest(mode, makeRequest) {
      let db = null;
      try {
        db = await openChimeDb();
        return await new Promise((resolve, reject) => {
          let transaction; let request; let result; let failure = null;
          try {
            transaction = db.transaction(CHIME_DB_STORE, mode);
            const store = transaction.objectStore(CHIME_DB_STORE);
            request = makeRequest(store);
            request.onsuccess = () => { result = request.result; };
            request.onerror = () => { failure = request.error || new Error('request'); };
            transaction.oncomplete = () => resolve(result);
            transaction.onerror = () => reject(failure || transaction.error || new Error('transaction'));
            transaction.onabort = () => reject(failure || transaction.error || new Error('aborted'));
          } catch (error) { reject(error); }
        });
      } finally { if (db) { try { db.close(); } catch (_) {} } }
    }
    function readStoredChime() { return chimeDbRequest('readonly', (store) => store.get(CHIME_DB_KEY)); }
    function writeStoredChime(record) { return chimeDbRequest('readwrite', (store) => store.put(record, CHIME_DB_KEY)); }
    function deleteStoredChime() { return chimeDbRequest('readwrite', (store) => store.delete(CHIME_DB_KEY)); }
    // Transactional persistence helpers for the custom chime. Settings remain
    // the commit point: a replacement stages the previous IndexedDB record and
    // restores it if the settings write fails; removal writes settings before
    // deleting audio so a failed write never discards the saved sound.
    async function persistChimeReplacement(store, record, commitSettings) {
      let previous;
      try { previous = await store.read(); } catch (_) {
        return { ok: false, stage: 'read', rollback: 'none', hadPrevious: false };
      }
      const hadPrevious = previous !== undefined && previous !== null;
      try { await store.write(record); } catch (_) {
        return { ok: false, stage: 'write', rollback: 'none', hadPrevious };
      }
      let committed = false;
      try { committed = commitSettings() === true; } catch (_) { committed = false; }
      if (committed) return { ok: true, stage: 'committed', rollback: 'none', hadPrevious };
      let rollback = 'none';
      if (hadPrevious) {
        try { await store.write(previous); rollback = 'restored'; } catch (_) { rollback = 'failed'; }
      } else {
        try { await store.remove(); rollback = 'removed'; } catch (_) { rollback = 'failed'; }
      }
      return { ok: false, stage: 'settings', rollback, hadPrevious };
    }
    async function persistChimeRemoval(store, commitSettings) {
      let committed = false;
      try { committed = commitSettings() === true; } catch (_) { committed = false; }
      if (!committed) return { ok: false, stage: 'settings', deleted: false };
      let deleted = true;
      try { await store.remove(); } catch (_) { deleted = false; }
      return { ok: true, stage: 'committed', deleted };
    }
    const BACKDROP_ERROR = Object.freeze({
      BAD_TYPE: 'background.badType',
      BAD_SIZE: 'background.badSize',
      BAD_DECODE: 'background.badDecode',
      BAD_URL: 'background.badUrl',
      TOO_MANY_PIXELS: 'background.tooManyPixels',
      SAVE_FAILED: 'background.saveFailed',
      LOAD_FAILED: 'background.loadFailed',
      READ_FAILED: 'background.readFailed',
      URL_UNAVAILABLE: 'background.urlUnavailable',
    });
    // Absolute-alpha floors before the light-scheme attenuation. A null
    // brightness means the image was not sampled (remote URL, or a failed
    // local canvas read), so it uses the conservative "unknown" floor.
    const BACKDROP_SCRIM = Object.freeze({
      dark: Object.freeze({
        unknown: 48,
        high: 60,
        mid: 34,
        highThreshold: 0.55,
        midThreshold: 0.30,
        scale: 1,
      }),
      light: Object.freeze({
        unknown: 24,
        high: 32,
        mid: 16,
        highThreshold: 0.70,
        midThreshold: 0.50,
        scale: 0.58,
      }),
    });
    // Extra host-token layer, active only while a backdrop image is visible.
    // It keeps native code, menus, cards and dialogs readable over photos.
    // Both modes stay explicit here so the host can switch schemes live.
    const BACKDROP_TOKENS_SOURCE = SCHEMA.backdropTokenSource;
    const WALLPAPER_TOKENS = Object.freeze({
      '--dsw-alias-bg-base': Object.freeze({
        light: 'rgba(247, 249, 252, 0.58)', dark: 'rgba(8, 12, 19, 0.30)',
      }),
      '--dsw-alias-bg-layer-1': Object.freeze({
        light: 'rgba(163, 163, 163, 0.94)', dark: 'rgba(31, 31, 31, 0.94)',
      }),
      '--dsw-alias-bg-layer-2': Object.freeze({
        light: 'rgba(190, 190, 190, 0.97)', dark: 'rgba(19, 19, 19, 0.975)',
      }),
      '--dsw-alias-bg-layer-3': Object.freeze({
        light: 'rgba(190, 190, 190, 0.94)', dark: 'rgba(46, 46, 46, 0.90)',
      }),
      '--dsw-alias-bg-layer-4': Object.freeze({
        light: 'rgba(145, 145, 145, 0.88)', dark: 'rgba(46, 46, 46, 0.96)',
      }),
      '--dsw-alias-bg-overlay': Object.freeze({
        light: 'rgba(190, 190, 190, 0.97)', dark: 'rgba(19, 19, 19, 0.975)',
      }),
      '--dsw-alias-bg-module-platform': Object.freeze({
        light: 'rgba(163, 163, 163, 0.94)', dark: 'rgba(31, 31, 31, 0.94)',
      }),
      '--dsw-alias-card-fill': Object.freeze({
        light: 'rgba(190, 190, 190, 0.94)', dark: 'rgba(46, 46, 46, 0.92)',
      }),
      '--dsw-alias-card-fill-hover': Object.freeze({
        light: 'rgba(200, 200, 200, 0.94)', dark: 'rgba(67, 67, 67, 0.96)',
      }),
      '--dsw-alias-card-tile-fill': Object.freeze({
        light: 'rgba(255, 255, 255, 0.52)', dark: 'rgba(255, 255, 255, 0.10)',
      }),
      '--dsw-alias-markdown-code-block': Object.freeze({
        light: 'rgba(240, 245, 250, 0.92)', dark: 'rgba(8, 14, 24, 0.94)',
      }),
      '--dsw-alias-markdown-code-block-banner': Object.freeze({
        light: 'rgba(227, 236, 246, 0.94)', dark: 'rgba(22, 33, 48, 0.96)',
      }),
      '--dsw-alias-markdown-inline-code': Object.freeze({
        light: 'rgba(80, 105, 135, 0.11)', dark: 'rgba(180, 210, 235, 0.14)',
      }),
      '--dsw-alias-markdown-code-segment-selected': Object.freeze({
        light: 'rgba(210, 225, 240, 0.86)', dark: 'rgba(48, 64, 84, 0.90)',
      }),
      '--dsw-alias-markdown-code-segment-unselected': Object.freeze({
        light: 'rgba(241, 246, 251, 0.78)', dark: 'rgba(19, 29, 43, 0.84)',
      }),
      '--dsw-alias-markdown-placeholder': Object.freeze({
        light: 'rgba(225, 235, 246, 0.82)', dark: 'rgba(16, 25, 38, 0.88)',
      }),
      '--dsw-alias-markdown-tag': Object.freeze({
        light: 'rgba(80, 110, 145, 0.12)', dark: 'rgba(80, 110, 140, 0.28)',
      }),
      '--dsw-alias-hovercard-bg': Object.freeze({
        light: 'rgba(190, 190, 190, 0.985)', dark: 'rgba(46, 46, 46, 0.985)',
      }),
      '--dsw-alias-toast-bg': Object.freeze({
        light: 'rgba(190, 190, 190, 0.985)', dark: 'rgba(46, 46, 46, 0.985)',
      }),
      '--dsw-alias-tooltip-bg': Object.freeze({
        light: 'rgba(190, 190, 190, 0.985)', dark: 'rgba(46, 46, 46, 0.985)',
      }),
      '--dsw-alias-button-tool-bar-fill': Object.freeze({
        light: 'rgba(255, 255, 255, 0.72)', dark: 'rgba(21, 31, 45, 0.72)',
      }),
      '--dsw-alias-button-tool-bar-hover': Object.freeze({
        light: 'rgba(255, 255, 255, 0.9)', dark: 'rgba(39, 54, 73, 0.82)',
      }),
      '--dsw-alias-button-floating-fill': Object.freeze({
        light: 'rgba(247, 250, 253, 0.82)', dark: 'rgba(17, 26, 40, 0.80)',
      }),
      '--dsw-alias-button-floating-hover': Object.freeze({
        light: 'rgba(255, 255, 255, 0.92)', dark: 'rgba(30, 44, 62, 0.86)',
      }),
      '--dsw-alias-button-elevated-fill': Object.freeze({
        light: 'rgba(255, 255, 255, 0.78)', dark: 'rgba(29, 40, 56, 0.76)',
      }),
      '--dsw-alias-button-ghost-active-fill': Object.freeze({
        light: 'rgba(148, 163, 184, 0.16)', dark: 'rgba(180, 205, 230, 0.13)',
      }),
      '--dsw-menu-surface-fill': Object.freeze({
        light: 'rgba(190, 190, 190, 0.985)', dark: 'rgba(46, 46, 46, 0.985)',
      }),
      '--dsw-specific-menu': Object.freeze({
        light: 'rgba(190, 190, 190, 0.985)', dark: 'rgba(46, 46, 46, 0.985)',
      }),
      '--dsw-specific-sidebar-fill': Object.freeze({
        light: 'rgba(244, 248, 253, 0.72)', dark: 'rgba(10, 16, 25, 0.62)',
      }),
      '--dsw-alias-menu-group-header-fill': Object.freeze({
        light: 'rgba(190, 190, 190, 0.985)', dark: 'rgba(46, 46, 46, 0.985)',
      }),
      '--dsw-specific-tip': Object.freeze({
        light: 'rgba(190, 190, 190, 0.985)', dark: 'rgba(46, 46, 46, 0.985)',
      }),
      '--dsw-specific-input-major': Object.freeze({
        light: 'rgba(255, 255, 255, 0.72)', dark: 'rgba(9, 15, 25, 0.72)',
      }),
    });
    // Host theme.overrideTokens() applies WALLPAPER_TOKENS as inline body
    // custom properties, so the raw fallback itself must carry the active tint.
    // WALLPAPER_TOKENS stays the neutral base. Cool swaps the eight shared
    // native surfaces plus seven dense shared popup surfaces to the same
    // tint-aware RGB ramps; inline values must carry the real numeric density.
    const COOL_WALLPAPER_SURFACES = Object.freeze({
      '--dsw-alias-bg-layer-1': Object.freeze({ light: 'rgba(162, 173, 186, 0.94)', dark: 'rgba(25, 33, 45, 0.94)' }),
      '--dsw-alias-bg-layer-2': Object.freeze({ light: 'rgba(186, 196, 206, 0.97)', dark: 'rgba(15, 21, 31, 0.975)' }),
      '--dsw-alias-bg-layer-3': Object.freeze({ light: 'rgba(186, 196, 206, 0.94)', dark: 'rgba(40, 48, 60, 0.90)' }),
      '--dsw-alias-bg-layer-4': Object.freeze({ light: 'rgba(146, 158, 172, 0.88)', dark: 'rgba(40, 48, 60, 0.96)' }),
      '--dsw-alias-bg-overlay': Object.freeze({ light: 'rgba(186, 196, 206, 0.97)', dark: 'rgba(15, 21, 31, 0.975)' }),
      '--dsw-alias-bg-module-platform': Object.freeze({ light: 'rgba(162, 173, 186, 0.94)', dark: 'rgba(25, 33, 45, 0.94)' }),
      '--dsw-alias-card-fill': Object.freeze({ light: 'rgba(186, 196, 206, 0.94)', dark: 'rgba(40, 48, 60, 0.92)' }),
      '--dsw-alias-card-fill-hover': Object.freeze({ light: 'rgba(196, 205, 213, 0.94)', dark: 'rgba(62, 69, 80, 0.96)' }),
      '--dsw-menu-surface-fill': Object.freeze({ light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' }),
      '--dsw-specific-menu': Object.freeze({ light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' }),
      '--dsw-alias-hovercard-bg': Object.freeze({ light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' }),
      '--dsw-alias-toast-bg': Object.freeze({ light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' }),
      '--dsw-alias-tooltip-bg': Object.freeze({ light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' }),
      '--dsw-specific-tip': Object.freeze({ light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' }),
      '--dsw-alias-menu-group-header-fill': Object.freeze({ light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' }),
    });
    function wallpaperTokensForTint(tint) {
      if (tint !== 'cool') return WALLPAPER_TOKENS;
      return Object.freeze(Object.fromEntries(Object.entries(WALLPAPER_TOKENS).map(([name, modes]) => [
        name,
        COOL_WALLPAPER_SURFACES[name]
          ? Object.freeze({ light: COOL_WALLPAPER_SURFACES[name].light, dark: COOL_WALLPAPER_SURFACES[name].dark })
          : modes,
      ])));
    }
    // Pure read-only host state probe. The right workbench is maximized only
    // while the same host panel reports fullscreen and open; attributes from
    // different elements are never combined. Absent/malformed DOM reads false.
    function workbenchMaximizedIn(doc) {
      try {
        if (!doc || typeof doc.querySelectorAll !== 'function') return false;
        const panels = doc.querySelectorAll('[data-sidebar-right-panel="fullscreen"]');
        if (!panels || typeof panels.length !== 'number') return false;
        for (let index = 0; index < panels.length; index += 1) {
          const panel = panels[index];
          if (!panel || typeof panel.getAttribute !== 'function') continue;
          if (panel.getAttribute('data-sidebar-right-panel') !== 'fullscreen') continue;
          if (panel.getAttribute('data-sidebar-right-open') === 'true') return true;
        }
      } catch (_) {}
      return false;
    }
    const ACCENT_LABEL_COPY_KEYS = Object.freeze({
      ruby: 'accent.ruby', carnelian: 'accent.carnelian', amber: 'accent.amber', citrine: 'accent.citrine',
      peridot: 'accent.peridot', emerald: 'accent.emerald', turquoise: 'accent.turquoise',
      aquamarine: 'accent.aquamarine', sapphire: 'accent.sapphire', tanzanite: 'accent.tanzanite',
      amethyst: 'accent.amethyst', tourmaline: 'accent.tourmaline', quartz: 'accent.quartz', custom: 'accent.custom',
    });
    // Accent options keep the gemstone name as their only visible option text.
    // Hue stays in COPY for accessibility and tooltip metadata only.
    function accentOptionPresentation(id) {
      const labelKey = ACCENT_LABEL_COPY_KEYS[id];
      const gemstone = labelKey && Object.prototype.hasOwnProperty.call(COPY.en, labelKey) ? COPY.en[labelKey] : String(id);
      const hueKey = `accent.note.${id}`;
      const hue = Object.prototype.hasOwnProperty.call(COPY.en, hueKey) ? COPY.en[hueKey] : '';
      const title = hue ? `${gemstone} (${hue})` : gemstone;
      return { id, label: gemstone, title, ariaLabel: title, note: null };
    }
    // Complete shared-picker option model for Accent. Presentation metadata is
    // deliberately separate from the selectable value: every entry must keep
    // its stable React key and the preset id consumed by onChoose/setAccentPreset.
    function accentSelectOption(id) {
      return { kind: 'option', key: id, value: id, ...accentOptionPresentation(id) };
    }
    function selectOptionPresentation(entry) {
      const source = entry && typeof entry === 'object' ? entry : {};
      const note = typeof source.note === 'string' && source.note.length > 0 ? source.note : null;
      return {
        label: source.label,
        note,
        noteClass: note ? (source.noteClass || null) : null,
        title: typeof source.title === 'string' && source.title ? source.title : null,
        ariaLabel: typeof source.ariaLabel === 'string' && source.ariaLabel ? source.ariaLabel : null,
      };
    }
    function isSupportedWallpaperType(type) {
      return typeof type === 'string' && BACKDROP_MIME_TYPES.includes(type.toLowerCase());
    }
    function clipboardImageCandidates(clipboardData) {
      const candidates = [];
      if (!clipboardData) return candidates;
      const consider = (file, declaredType) => {
        if (!file || typeof file !== 'object') return;
        const ownType = typeof file.type === 'string' ? file.type : '';
        const type = (ownType || (typeof declaredType === 'string' ? declaredType : '')).toLowerCase();
        if (!type.startsWith('image/')) return;
        candidates.push({ file, supported: isSupportedWallpaperType(type) });
      };
      try {
        const items = clipboardData.items;
        if (items && typeof items.length === 'number') {
          for (let index = 0; index < items.length; index += 1) {
            const item = items[index];
            if (!item || item.kind !== 'file' || typeof item.getAsFile !== 'function') continue;
            let file = null;
            try { file = item.getAsFile(); } catch (_) { file = null; }
            consider(file, item.type);
          }
        }
      } catch (_) {}
      try {
        const files = clipboardData.files;
        if (files && typeof files.length === 'number') {
          for (let index = 0; index < files.length; index += 1) consider(files[index], '');
        }
      } catch (_) {}
      return candidates;
    }
    function wallpaperFileFromClipboardData(clipboardData, FileCtor) {
      // FileCtor is an optional test convenience; accepted candidates come
      // from the transfer itself. Supported MIME always wins over unsupported.
      const candidates = clipboardImageCandidates(clipboardData);
      const supported = candidates.find((candidate) => candidate.supported);
      return supported ? supported.file : null;
    }
    function wallpaperFileFromDataTransfer(dataTransfer, FileCtor) {
      if (!dataTransfer) return null;
      try {
        const files = dataTransfer.files;
        if (files && typeof files.length === 'number') {
          for (let index = 0; index < files.length; index += 1) {
            const file = files[index];
            if (file && typeof file === 'object' && isSupportedWallpaperType(file.type)) return file;
          }
        }
      } catch (_) {}
      try {
        const items = dataTransfer.items;
        if (items && typeof items.length === 'number') {
          for (let index = 0; index < items.length; index += 1) {
            const item = items[index];
            if (!item || item.kind !== 'file' || typeof item.getAsFile !== 'function') continue;
            let file = null;
            try { file = item.getAsFile(); } catch (_) { file = null; }
            if (file && typeof file === 'object' && isSupportedWallpaperType(file.type)) return file;
          }
        }
      } catch (_) {}
      return null;
    }
    function wallpaperDataTransferHasFiles(dataTransfer) {
      if (!dataTransfer) return false;
      try {
        const files = dataTransfer.files;
        if (files && typeof files.length === 'number' && files.length > 0) return true;
      } catch (_) {}
      try {
        const types = dataTransfer.types;
        if (typeof types === 'string') return types.split(/\s+/).includes('Files');
        if (types && typeof types.length === 'number') {
          for (let index = 0; index < types.length; index += 1) if (types[index] === 'Files') return true;
        }
      } catch (_) {}
      return false;
    }
    function firstTransferFile(dataTransfer) {
      if (!dataTransfer) return null;
      try {
        const files = dataTransfer.files;
        if (files && typeof files.length === 'number' && files.length > 0 && files[0]) return files[0];
      } catch (_) {}
      return null;
    }
    function backgroundPasteTargetKind(target) {
      try {
        if (!target) return 'other';
        const closest = typeof target.closest === 'function' ? target.closest.bind(target) : null;
        if (closest) {
          if (closest('.dsh-gg-url-input')) return 'wallpaper-url-input';
          if (closest('.dsh-gg-backdrop-banner')) return 'wallpaper-banner';
          if (closest('.dsh-gg-backdrop-accordion')) return 'wallpaper';
        }
        const classes = target.classList;
        if (classes && typeof classes.contains === 'function') {
          if (classes.contains('dsh-gg-url-input')) return 'wallpaper-url-input';
          if (classes.contains('dsh-gg-backdrop-banner')) return 'wallpaper-banner';
          if (classes.contains('dsh-gg-backdrop-accordion')) return 'wallpaper';
        }
      } catch (_) {}
      return 'other';
    }
    // Pure clipboard planning. Only explicit wallpaper target kinds can route
    // work; composer/other-input/other return {type:'none'} even when the
    // clipboard holds an image. MIME and size validation stay in chooseFile,
    // and URL validation stays in applyUrl (the URL planner only trims).
    function backgroundPasteAction(input) {
      const spec = input && typeof input === 'object' ? input : {};
      const targetKind = typeof spec.targetKind === 'string' ? spec.targetKind : 'other';
      if (!['wallpaper-banner', 'wallpaper-url-input', 'wallpaper'].includes(targetKind)) return { type: 'none' };
      const clipboardData = spec.clipboardData || null;
      const candidates = clipboardImageCandidates(clipboardData);
      const chosen = candidates.find((candidate) => candidate.supported) || candidates[0] || null;
      if (chosen) return { type: 'file', file: chosen.file };
      if (targetKind === 'wallpaper-url-input' || targetKind === 'wallpaper') return { type: 'default' };
      let text = '';
      try { text = typeof clipboardData.getData === 'function' ? clipboardData.getData('text/plain') : ''; } catch (_) { text = ''; }
      const trimmed = typeof text === 'string' ? text.trim() : '';
      return trimmed ? { type: 'url', text: trimmed } : { type: 'none' };
    }
    function backgroundDropAction(input) {
      const spec = input && typeof input === 'object' ? input : {};
      const targetKind = typeof spec.targetKind === 'string' ? spec.targetKind : 'other';
      if (!['wallpaper-banner', 'wallpaper-url-input', 'wallpaper'].includes(targetKind)) return { type: 'none' };
      const file = firstTransferFile(spec.dataTransfer);
      return file ? { type: 'file', file } : { type: 'none' };
    }
    const MOTION_SELECTOR = '.timeline-progress';

    const COPY = {
      en: {
        'title': 'Get Glassed!',
        'palette': 'Get Glassed! palette',
        'dark.name': 'Dark',
        'light.name': 'Light',
        'background.title': 'Background',
        'background.active': 'Active',
        'background.none': 'None',
        'background.reset': 'Reset',
        'background.choose': 'Choose Image',
        'background.chooseHint': 'Drop, paste, or choose PNG, JPEG, WebP · up to 12 MB',
        'background.dropLabel': 'Drop or paste wallpaper image or link',
        'background.urlPlaceholder': 'Paste image URL...',
        'background.urlLabel': 'Image URL',
        'background.apply': 'Apply',
        'background.loading': 'Loading background…',
        'background.checking': 'Checking image…',
        'background.saving': 'Saving image…',
        'background.localSource': 'Local image',
        'background.blur': 'Blur',
        'background.dim': 'Dim',
        'background.badType': 'Unsupported file type. Choose a PNG, JPEG or WebP image.',
        'background.badSize': 'The image must be larger than 0 bytes and no more than 12 MB.',
        'background.badDecode': 'The image could not be loaded or decoded. Try another image.',
        'background.badUrl': 'Enter a valid HTTPS image URL without a username or password.',
        'background.tooManyPixels': 'The image is too large to use safely (more than 40 megapixels).',
        'background.saveFailed': 'Could not save the background change. Your previous setting was kept.',
        'background.loadFailed': 'The saved background image could not be loaded. Choose or reset it.',
        'background.readFailed': 'Could not read saved background settings. Using defaults for now.',
        'background.urlUnavailable': 'The saved image link could not be loaded. Check your connection, then Retry or Clear it.',
        'background.retry': 'Retry',
        'background.clear': 'Clear',
        'status.off': 'Get Glassed! is off — native appearance restored.',
        'enable.label': 'Enabled',
        'appearance.saveFailed': 'Could not save this change. Your previous setting was kept.',
        'appearance.reset': 'Reset Appearance Defaults',
        'density.label': 'Density',
        'density.clear': 'Clear',
        'density.standard': 'Standard',
        'density.frosted': 'Frosted',
        'density.custom': 'Custom',
        'accent.label': 'Accent',
        'accent.ruby': 'Ruby',
        'accent.carnelian': 'Carnelian',
        'accent.amber': 'Amber',
        'accent.citrine': 'Citrine',
        'accent.peridot': 'Peridot',
        'accent.emerald': 'Emerald',
        'accent.turquoise': 'Turquoise',
        'accent.aquamarine': 'Aquamarine',
        'accent.sapphire': 'Sapphire',
        'accent.tanzanite': 'Tanzanite',
        'accent.amethyst': 'Amethyst',
        'accent.tourmaline': 'Tourmaline',
        'accent.quartz': 'Quartz',
        'accent.custom': 'Custom',
        'accent.note.ruby': 'Red',
        'accent.note.carnelian': 'Orange',
        'accent.note.amber': 'Gold',
        'accent.note.citrine': 'Yellow',
        'accent.note.peridot': 'Lime',
        'accent.note.emerald': 'Green',
        'accent.note.turquoise': 'Teal',
        'accent.note.aquamarine': 'Sky',
        'accent.note.sapphire': 'Blue',
        'accent.note.tanzanite': 'Indigo',
        'accent.note.amethyst': 'Purple',
        'accent.note.tourmaline': 'Pink',
        'accent.note.quartz': 'Neutral',
        'accent.note.custom': 'Hex',
        'accent.customPickerLabel': 'Choose custom color',
        'accent.customHexLabel': 'Custom hex color',
        'accent.customError': 'Enter a valid hex color in #RRGGBB format.',
        'section.tuning': 'Glass & Surface',
        'section.progress': 'Progress Bars',
        'section.cues': 'Completion Alerts',
        'tuning.surfaceOpacity': 'Opacity',
        'tuning.vignette': 'Edge Vignette',
        'tuning.tintCast': 'Tint',
        'tint.cool': 'Cool',
        'tint.neutral': 'Neutral',
        'progress.barStyle': 'Style',
        'barStyle.cut-prism': 'Animated',
        'barStyle.off': 'Static',
        'progress.flowSpeed': 'Motion Speed',
        'progress.flowSlow': 'Slow',
        'progress.flowBrisk': 'Fast',
        'progress.heroGlow': 'Active Glow',
        'cards.readingProtection': 'Reading Protection',
        'cards.unifiedCommandIsland': 'Unified Command Island',
        'cues.completion': 'Alert Mode',
        'cues.off': 'Off',
        'cues.pulse': 'Light Pulse',
        'cues.chime': 'Muted Chime',
        'cues.both': 'Both',
        'cues.chimeVolume': 'Volume',
        'cues.chimeSound': 'Sound',
        'cues.chimeNova': 'Nova',
        'cues.chimePulse': 'Pulse',
        'cues.chimeMuted': 'Muted Chime',
        'cues.chimeCustomFallback': 'Custom Chime',
        'cues.chimeChoose': 'Choose custom sound…',
        'cues.chimeHint': 'MP3, WAV, OGG or WebM · up to 2 MB',
        'cues.chimeRemove': 'Remove custom sound',
        'cues.chimeBadType': 'Unsupported audio type. Choose an MP3, WAV, OGG or WebM file.',
        'cues.chimeBadSize': 'The sound must be larger than 0 bytes and no more than 2 MB.',
        'cues.chimeDecodeFailed': 'The sound could not be decoded. Pulse will be used.',
        'cues.chimeSaveFailed': 'Could not save the sound. Your current chime is unchanged.',
        'cues.chimeLoadFailed': 'The saved sound could not be loaded. Pulse is in use.',
        'cues.minDuration': 'Minimum Duration',
        'cues.test': 'Test',
      },
    };

    // -----------------------------------------------------------------------
    // Backdrop helpers: settings validation/persistence, stored record shape,
    // scrim math, and local-only brightness sampling.
    // -----------------------------------------------------------------------
    function makeDefaultProfile() {
      return { ...PROFILE_DEFAULTS };
    }

    function makeDefaultProfiles() {
      return {
        dark: makeDefaultProfile(),
        light: makeDefaultProfile(),
      };
    }

    function makeDefaultBackdropSettings() {
      return { ...BACKDROP_DEFAULTS, profiles: makeDefaultProfiles() };
    }
    // Reset Appearance restores visual/profile appearance only. Completion,
    // volume, duration, preferred chime and custom-chime metadata/audio stay
    // exactly as they were.
    function resetAppearanceSettings(settings) {
      const defaults = makeDefaultBackdropSettings();
      const preserved = ['completionCue', 'chimeVolume', 'minRunDuration'];
      const profiles = {};
      for (const id of PROFILE_IDS) {
        const current = settings && settings.profiles && settings.profiles[id];
        const profile = { ...defaults.profiles[id] };
        if (current && typeof current === 'object') {
          for (const key of preserved) {
            if (Object.prototype.hasOwnProperty.call(current, key)) profile[key] = current[key];
          }
        }
        profiles[id] = profile;
      }
      return {
        ...settings,
        accentPreset: defaults.accentPreset,
        customAccentHex: defaults.customAccentHex,
        separateProfiles: defaults.separateProfiles,
        profiles,
      };
    }

    function clampInteger(value, min, max) {
      return Math.min(max, Math.max(min, Math.round(value)));
    }

    function sanitizeInteger(value, fallback, range) {
      if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
      return clampInteger(value, range.min, range.max);
    }

    function sanitizeBoolean(value, fallback) {
      return typeof value === 'boolean' ? value : fallback;
    }

    function sanitizeEnum(value, allowed, fallback) {
      return typeof value === 'string' && allowed.includes(value) ? value : fallback;
    }

    function normalizeHexColor(value) {
      if (typeof value !== 'string') return null;
      const trimmed = value.trim();
      if (!/^#[0-9a-fA-F]{6}$/.test(trimmed)) return null;
      return `#${trimmed.slice(1).toUpperCase()}`;
    }
    // Pure state helpers shared by the custom hex editor and behavior tests.
    // A remount/entry/busy transition always restores the valid persisted hex
    // and clears any stale draft error; draft input only reports validity.
    function customHexEditorReset(persistedHex) {
      return {
        value: normalizeHexColor(persistedHex) || DEFAULT_CUSTOM_ACCENT_HEX,
        error: false,
      };
    }
    function customHexInputState(raw) {
      const normalized = normalizeHexColor(raw == null ? '' : String(raw));
      return { normalized, error: normalized === null };
    }

    function decodeBase64Text(encoded) {
      try {
        if (typeof atob === 'function') return atob(encoded);
      } catch (_) {}
      try {
        if (typeof Buffer !== 'undefined') return Buffer.from(encoded, 'base64').toString('utf8');
      } catch (_) {}
      return '';
    }

    function normalizeAccentPreset(value) {
      if (typeof value !== 'string') return DEFAULT_ACCENT_PRESET;
      const mapped = LEGACY_ACCENT_ID_MAP[value] || value;
      return ACCENT_PRESET_IDS.includes(mapped) ? mapped : DEFAULT_ACCENT_PRESET;
    }

    function inferGlassDensity(surfaceOpacity) {
      for (const id of Object.keys(GLASS_DENSITY_PRESETS)) {
        if (GLASS_DENSITY_PRESETS[id].surfaceOpacity === surfaceOpacity) return id;
      }
      return 'custom';
    }

    function sanitizeProfile(raw, migrateM3Density) {
      const defaults = makeDefaultProfile();
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return defaults;
      try {
        let glassDensity;
        if (typeof raw.glassDensity === 'string' && GLASS_DENSITY_IDS.includes(raw.glassDensity)) {
          glassDensity = raw.glassDensity;
        } else if (typeof raw.surfaceOpacity === 'number' && Number.isFinite(raw.surfaceOpacity)) {
          // A partial record without glassDensity can still be classified from
          // its custom-mix value rather than silently claiming a preset.
          glassDensity = inferGlassDensity(
            clampInteger(
              raw.surfaceOpacity,
              NUMERIC_PROFILE_RANGES.surfaceOpacity.min,
              NUMERIC_PROFILE_RANGES.surfaceOpacity.max,
            ),
          );
        } else {
          glassDensity = defaults.glassDensity;
        }
        const presetDefaults = GLASS_DENSITY_PRESETS[glassDensity];
        let source = raw;
        if (migrateM3Density && presetDefaults
          && raw.surfaceOpacity === LEGACY_GLASS_SURFACES[glassDensity]) {
          source = { ...raw, surfaceOpacity: presetDefaults.surfaceOpacity };
          if (raw.blur === PROFILE_DEFAULTS.blur && raw.dim === PROFILE_DEFAULTS.dim) {
            source = { ...source, blur: presetDefaults.blur, dim: presetDefaults.dim };
          }
        }
        // Schema-driven projection: defaults, ranges, enums and the serializer
        // below all read the same manifest, so adding a field cannot drift.
        const result = { glassDensity };
        for (const field of SCHEMA.profileFields) {
          if (field.key === 'glassDensity') continue;
          let fallback = defaults[field.key];
          if (presetDefaults && (field.key === 'surfaceOpacity' || field.key === 'rimLight')) {
            fallback = presetDefaults[field.key];
          }
          let value;
          if (field.kind === 'integer') {
            value = sanitizeInteger(source[field.key], fallback, { min: field.min, max: field.max });
          } else if (field.kind === 'boolean') {
            value = sanitizeBoolean(raw[field.key], fallback);
          } else if (field.key === 'barStyle') {
            // The retired Bar Animation Mode Off switch becomes the static
            // barStyle 'off' value even when an older style id was also stored.
            // Otherwise all retired optical ids fold to the animated cut-prism
            // value; valid persisted values are preserved unchanged.
            const legacyMode = raw.barMode === 'off'
              ? LEGACY_BAR_MODE_MAP.off
              : (raw.barMode === undefined && raw.flowEnabled === false ? LEGACY_BAR_MODE_MAP.off : null);
            if (legacyMode) {
              value = sanitizeEnum(legacyMode, field.allowed, fallback);
            } else {
              const mappedBarStyle = LEGACY_BAR_STYLE_MAP[raw.barStyle] || raw.barStyle;
              value = sanitizeEnum(mappedBarStyle, field.allowed, fallback);
            }
          } else if (field.key === 'tintCast') {
            // Retired Warm tint migrates to the Neutral default without
            // disturbing any other saved profile preference.
            const mappedTint = LEGACY_TINT_CAST_MAP[raw.tintCast] || raw.tintCast;
            value = sanitizeEnum(mappedTint, field.allowed, fallback);
          } else {
            value = sanitizeEnum(raw[field.key], field.allowed, fallback);
          }
          result[field.key] = value;
        }
        return result;
      } catch (_) {
        return defaults;
      }
    }

    function validateBackdropUrl(value) {
      if (typeof value !== 'string') return null;
      const trimmed = value.trim();
      if (trimmed.length === 0 || trimmed.length > BACKDROP_MAX_URL_LENGTH) return null;
      let parsed;
      try {
        parsed = new URL(trimmed);
      } catch (_) {
        return null;
      }
      if (parsed.protocol !== 'https:') return null;
      if (parsed.username !== '' || parsed.password !== '') return null;
      if (!parsed.hostname) return null;
      if (parsed.href.length > BACKDROP_MAX_URL_LENGTH) return null;
      return parsed.href;
    }

    function sanitizeBackdropSettings(raw, preferredProfile) {
      const defaults = makeDefaultBackdropSettings();
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return defaults;
      try {
        const legacy = raw.version === LEGACY_BACKDROP_SETTINGS_VERSION;
        const fromM3 = raw.version === M3_BACKDROP_SETTINGS_VERSION;
        const fromM31 = raw.version === M31_BACKDROP_SETTINGS_VERSION;
        const fromM32 = raw.version === M32_BACKDROP_SETTINGS_VERSION;
        const fromM4 = raw.version === M4_BACKDROP_SETTINGS_VERSION;
        if (raw.version !== BACKDROP_SETTINGS_VERSION && !fromM4 && !fromM32 && !fromM3 && !fromM31 && !legacy) return defaults;
        let kind = BACKDROP_KINDS.includes(raw.kind) ? raw.kind : 'none';
        let url = null;
        if (kind === 'url') {
          url = validateBackdropUrl(raw.url);
          if (url === null) kind = 'none';
        }
        if (legacy) {
          // M2 stored one global blur/dim pair. Apply it to both palettes so
          // the look is retained whichever native scheme is active after
          // upgrade; the stored IndexedDB blob is untouched and still loaded
          // for kind "local".
          const legacyBlur = sanitizeInteger(raw.blur, PROFILE_DEFAULTS.blur, BACKDROP_BLUR_RANGE);
          const legacyDim = sanitizeInteger(raw.dim, PROFILE_DEFAULTS.dim, BACKDROP_DIM_RANGE);
          return {
            ...defaults,
            kind,
            url,
            profiles: {
              dark: { ...makeDefaultProfile(), blur: legacyBlur, dim: legacyDim },
              light: { ...makeDefaultProfile(), blur: legacyBlur, dim: legacyDim },
            },
          };
        }
        const rawProfiles = raw.profiles && typeof raw.profiles === 'object' && !Array.isArray(raw.profiles)
          ? raw.profiles
          : {};
        const legacyDark = rawProfiles[LEGACY_PROFILE_KEYS.dark];
        const legacyLight = rawProfiles[LEGACY_PROFILE_KEYS.light];
        const sourceDark = rawProfiles.dark !== undefined ? rawProfiles.dark : legacyDark;
        const sourceLight = rawProfiles.light !== undefined ? rawProfiles.light : legacyLight;
        // v2.0.8 uses one unified profile. Legacy split configs choose the
        // currently active mode (Dark unless the caller resolves Light) and
        // mirror it into both retained internal profile slots.
        const preferLight = preferredProfile === 'light';
        const chosenRaw = preferLight
          ? (sourceLight !== undefined ? sourceLight : sourceDark)
          : (sourceDark !== undefined ? sourceDark : sourceLight);
        const unified = sanitizeProfile(chosenRaw, fromM3);
        const savedHasCustom = sanitizeBoolean(raw.hasCustom, defaults.hasCustom);
        const explicitChimeSound = typeof raw.chimeSound === 'string' && CHIME_SOUND_IDS.includes(raw.chimeSound);
        const chimeSound = explicitChimeSound
          ? raw.chimeSound
          : (raw.chimeSound === undefined && savedHasCustom ? 'custom' : defaults.chimeSound);
        return {
          version: BACKDROP_SETTINGS_VERSION,
          kind,
          url,
          enabled: sanitizeBoolean(raw.enabled, defaults.enabled),
          accentPreset: normalizeAccentPreset(raw.accentPreset),
          customAccentHex: normalizeHexColor(raw.customAccentHex) || defaults.customAccentHex,
          customChimeName: typeof raw.customChimeName === 'string'
            ? raw.customChimeName.slice(0, 120)
            : defaults.customChimeName,
          hasCustom: savedHasCustom,
          chimeSound,
          separateProfiles: sanitizeBoolean(raw.separateProfiles, defaults.separateProfiles),
          profiles: {
            dark: { ...unified },
            light: { ...unified },
          },
        };
      } catch (_) {
        return defaults;
      }
    }

    function preserveCorruptBackdrop(raw) {
      try {
        if (typeof raw !== 'string') return false;
        window.localStorage.setItem(CORRUPT_BACKDROP_BACKUP_KEY, raw.slice(0, MAX_CORRUPT_BACKUP_LENGTH));
        return true;
      } catch (_) {
        return false;
      }
    }

    function isValidBackdropRecordShape(parsed) {
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return false;
      return [BACKDROP_SETTINGS_VERSION, M4_BACKDROP_SETTINGS_VERSION, M32_BACKDROP_SETTINGS_VERSION,
        M31_BACKDROP_SETTINGS_VERSION, M3_BACKDROP_SETTINGS_VERSION, LEGACY_BACKDROP_SETTINGS_VERSION]
        .includes(parsed.version);
    }

    function readBackdropSettings(preferredProfile) {
      let raw;
      let migratedFromLegacyKey = false;
      try {
        raw = window.localStorage.getItem(BACKDROP_SETTINGS_KEY);
        if (raw == null) {
          const legacyKey = decodeBase64Text(LEGACY_BACKDROP_SETTINGS_KEY_B64);
          if (legacyKey) {
            raw = window.localStorage.getItem(legacyKey);
            migratedFromLegacyKey = raw != null;
          }
        }
      } catch (_) {
        return { settings: makeDefaultBackdropSettings(), error: BACKDROP_ERROR.READ_FAILED };
      }
      if (raw == null) return { settings: makeDefaultBackdropSettings(), error: null };
      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch (_) {
        preserveCorruptBackdrop(raw);
        return { settings: makeDefaultBackdropSettings(), error: BACKDROP_ERROR.READ_FAILED };
      }
      try {
        if (!isValidBackdropRecordShape(parsed)) {
          preserveCorruptBackdrop(raw);
          return { settings: makeDefaultBackdropSettings(), error: BACKDROP_ERROR.READ_FAILED };
        }
        const settings = sanitizeBackdropSettings(parsed, preferredProfile);
        if (migratedFromLegacyKey) {
          // One-time forward migration into the new key. The retired key is
          // deliberately left untouched; a failed write keeps the migrated
          // in-memory settings and the next real commit retries persistence.
          try { writeBackdropSettings(settings); } catch (_) {}
        }
        return { settings, error: null };
      } catch (_) {
        preserveCorruptBackdrop(raw);
        return { settings: makeDefaultBackdropSettings(), error: BACKDROP_ERROR.READ_FAILED };
      }
    }

    function serializeProfile(input) {
      const p = input || PROFILE_DEFAULTS;
      const out = {};
      for (const field of SCHEMA.profileFields) out[field.key] = p[field.key];
      return out;
    }

    function writeBackdropSettings(next) {
      try {
        const profiles = next.profiles || makeDefaultProfiles();
        const payload = {
          version: BACKDROP_SETTINGS_VERSION,
          kind: next.kind,
          url: next.kind === 'url' ? next.url : null,
          enabled: next.enabled !== false,
          accentPreset: next.accentPreset,
          customAccentHex: normalizeHexColor(next.customAccentHex) || DEFAULT_CUSTOM_ACCENT_HEX,
          customChimeName: typeof next.customChimeName === 'string' ? next.customChimeName.slice(0, 120) : '',
          hasCustom: next.hasCustom === true,
          chimeSound: CHIME_SOUND_IDS.includes(next.chimeSound) ? next.chimeSound : BACKDROP_DEFAULTS.chimeSound,
          separateProfiles: next.separateProfiles !== false,
          profiles: {
            dark: serializeProfile(profiles.dark),
            light: serializeProfile(profiles.light),
          },
        };
        window.localStorage.setItem(BACKDROP_SETTINGS_KEY, JSON.stringify(payload));
        return true;
      } catch (_) {
        return false;
      }
    }

    function createBackdropRecord(file) {
      return {
        blob: file,
        name: typeof file.name === 'string' ? file.name.slice(0, BACKDROP_MAX_NAME_LENGTH) : '',
        type: file.type,
        updatedAt: Date.now(),
      };
    }

    function backdropRecordName(record) {
      return record && typeof record.name === 'string'
        ? record.name.slice(0, BACKDROP_MAX_NAME_LENGTH)
        : '';
    }

    function isUsableBackdropRecord(record) {
      if (!record || typeof record !== 'object') return false;
      const blob = record.blob;
      if (typeof Blob === 'undefined' || !(blob instanceof Blob)) return false;
      if (!BACKDROP_MIME_TYPES.includes(blob.type)) return false;
      return blob.size > 0 && blob.size <= BACKDROP_MAX_FILE_BYTES;
    }

    function computeBackdropScrimAlpha(brightness, colorScheme, dim) {
      const policy = colorScheme === 'dark' ? BACKDROP_SCRIM.dark : BACKDROP_SCRIM.light;
      let floor;
      if (typeof brightness !== 'number' || !Number.isFinite(brightness)) floor = policy.unknown;
      else if (brightness > policy.highThreshold) floor = policy.high;
      else if (brightness > policy.midThreshold) floor = policy.mid;
      else floor = 0;
      const rawDim = typeof dim === 'number' && Number.isFinite(dim)
        ? dim
        : PROFILE_DEFAULTS.dim;
      return (Math.max(rawDim, floor) / 100) * policy.scale;
    }

    function srgbChannelToLinear(channel) {
      const normalized = channel / 255;
      return normalized <= 0.04045
        ? normalized / 12.92
        : Math.pow((normalized + 0.055) / 1.055, 2.4);
    }

    function sampleLocalBackdropBrightness(image) {
      try {
        if (typeof document === 'undefined') return null;
        const canvas = document.createElement('canvas');
        canvas.width = 16;
        canvas.height = 16;
        const context = canvas.getContext('2d', { willReadFrequently: true });
        if (!context) return null;
        context.drawImage(image, 0, 0, 16, 16);
        const pixels = context.getImageData(0, 0, 16, 16).data;
        let weightedLuminance = 0;
        let totalAlpha = 0;
        for (let offset = 0; offset < pixels.length; offset += 4) {
          const alpha = pixels[offset + 3] / 255;
          if (alpha <= 0) continue;
          const luminance =
            0.2126 * srgbChannelToLinear(pixels[offset]) +
            0.7152 * srgbChannelToLinear(pixels[offset + 1]) +
            0.0722 * srgbChannelToLinear(pixels[offset + 2]);
          weightedLuminance += luminance * alpha;
          totalAlpha += alpha;
        }
        if (totalAlpha <= 0) return null;
        const brightness = weightedLuminance / totalAlpha;
        return Number.isFinite(brightness) ? Math.min(1, Math.max(0, brightness)) : null;
      } catch (_) {
        // Tainted canvas, unavailable 2D context, or a failed draw all degrade
        // conservatively to the "unknown brightness" scrim floor.
        return null;
      }
    }

    // -----------------------------------------------------------------------
    // Motion visibility: a shared IntersectionObserver gates the CSS water
    // current on foreground capsules. document.hidden writes our page-hidden
    // marker; window blur/focus toggles .dsh-gg-paused on <body>. Both must
    // be clear before any active share is allowed to run.
    // -----------------------------------------------------------------------
    function collectProgressElements(node, output) {
      if (!node) return;
      try {
        if (typeof node.matches === 'function' && node.matches(MOTION_SELECTOR)) output.push(node);
      } catch (_) {}
      try {
        if (typeof node.querySelectorAll === 'function') {
          const nested = node.querySelectorAll(MOTION_SELECTOR);
          for (let index = 0; index < nested.length; index += 1) output.push(nested[index]);
        }
      } catch (_) {}
    }

    // Narrow host roots that can contain timeline progress. Observers attach
    // only to these; the body fallback is used solely until one appears.
    const SCOPED_PROGRESS_ROOTS = Object.freeze(['.timeline-dock', '.dsh-timeline', '.an3WzG_composerStack']);

    function findScopedProgressRoots(doc) {
      const roots = [];
      for (const selector of SCOPED_PROGRESS_ROOTS) {
        let found = [];
        try { found = doc.querySelectorAll(selector); } catch (_) {}
        for (const node of found) if (node && !roots.includes(node)) roots.push(node);
      }
      return roots;
    }

    // v2.1.4 composer isolation: the chat scrollBody carries the readability
    // alpha mask, so its sticky composerSeat must not remain its descendant.
    // Relocate the real seat into the already-relative host body as its last
    // child, expose measurements as custom properties and let CSS own layout.
    // Every step is tracked and reversed on disable/dispose.
    function installComposerIsolation(options) {
      const opts = options || {};
      const doc = opts.document || (typeof document !== 'undefined' ? document : null);
      const win = opts.window || (typeof window !== 'undefined' ? window : null);
      if (!doc || typeof doc.querySelectorAll !== 'function') return () => {};
      const SEAT_CLASS = 'an3WzG_composerSeat';
      const SCROLL_CLASS = 'an3WzG_scrollBody';
      const BODY_CLASS = 'an3WzG_body';
      const ISOLATED_ATTR = 'data-gg-composer-isolated';
      const VAR_LEFT = '--gg-composer-isolated-left';
      const VAR_WIDTH = '--gg-composer-isolated-width';
      const VAR_HEIGHT = '--gg-composer-isolated-height';
      const VAR_NAMES = [VAR_LEFT, VAR_WIDTH, VAR_HEIGHT];
      const VAR_DOCK_CLEARANCE = '--dsh-gg-dock-clearance';
      const DOCK_CLEARANCE_GAP = 10;
      const records = new Map();
      let active = true;
      let frame = null;
      let frameFallback = false;
      let mutationObserver = null;
      let resizeObserver = null;
      let dockRoot = null;
      let priorDockClearance = null;
      let dockClearanceWritten = false;

      const formatPx = (value) => `${Math.round(value * 100) / 100}px`;
      const classHas = (node, name) => Boolean(node && node.classList && node.classList.contains(name));
      function setVar(record, name, value) {
        try {
          if (record.seat.style.getPropertyValue(name) !== value) record.seat.style.setProperty(name, value);
        } catch (_) {}
      }
      function restoreDockClearance() {
        if (!dockClearanceWritten) return;
        dockClearanceWritten = false;
        const root = dockRoot || doc.documentElement;
        const saved = priorDockClearance;
        dockRoot = null;
        priorDockClearance = null;
        if (!root || !root.style) return;
        try {
          if (saved && saved.value) root.style.setProperty(VAR_DOCK_CLEARANCE, saved.value, saved.priority || '');
          else root.style.removeProperty(VAR_DOCK_CLEARANCE);
        } catch (_) {}
      }
      function publishDockClearance(seatHeight) {
        const root = doc.documentElement;
        if (!root || !root.style) return;
        try {
          if (!dockClearanceWritten) {
            priorDockClearance = {
              value: root.style.getPropertyValue(VAR_DOCK_CLEARANCE),
              priority: root.style.getPropertyPriority(VAR_DOCK_CLEARANCE),
            };
            dockRoot = root;
            dockClearanceWritten = true;
          }
          const clearance = `${Math.ceil(seatHeight + DOCK_CLEARANCE_GAP)}px`;
          if (root.style.getPropertyValue(VAR_DOCK_CLEARANCE) !== clearance) {
            root.style.setProperty(VAR_DOCK_CLEARANCE, clearance);
          }
        } catch (_) {}
      }
      function applyMetrics(record) {
        const { seat, hostBody } = record;
        if (!seat.isConnected || seat.parentElement !== hostBody) return;
        try {
          const bodyRect = hostBody.getBoundingClientRect();
          if (!bodyRect || !(bodyRect.width > 0)) return;
          const width = Math.max(0, bodyRect.width - record.left - record.rightInset);
          setVar(record, VAR_LEFT, formatPx(record.left));
          setVar(record, VAR_WIDTH, formatPx(width));
          const seatRect = seat.getBoundingClientRect();
          if (seatRect && seatRect.height > 0) {
            setVar(record, VAR_HEIGHT, formatPx(seatRect.height));
            // Live dock-aware clearance: the host composer no longer occupies
            // flow inside the scroller, so reserve its full height plus 10px.
            publishDockClearance(seatRect.height);
          }
        } catch (_) {}
      }
      function releaseRecord(record, restorePosition) {
        if (!record) return;
        const { seat, originalParent, originalNextSibling, hostBody } = record;
        try {
          if (record.priorAttr === null) seat.removeAttribute(ISOLATED_ATTR);
          else seat.setAttribute(ISOLATED_ATTR, record.priorAttr);
        } catch (_) {}
        for (const saved of record.savedVars) {
          try {
            if (saved.value) seat.style.setProperty(saved.name, saved.value, saved.priority);
            else seat.style.removeProperty(saved.name);
          } catch (_) {}
        }
        if (restorePosition && originalParent && seat.parentElement === hostBody) {
          try {
            if (originalNextSibling && originalNextSibling.parentNode === originalParent) {
              originalParent.insertBefore(seat, originalNextSibling);
            } else {
              originalParent.appendChild(seat);
            }
          } catch (_) {}
        }
        try { if (resizeObserver) { resizeObserver.unobserve(seat); if (hostBody) resizeObserver.unobserve(hostBody); } } catch (_) {}
        records.delete(seat);
        if (records.size === 0) restoreDockClearance();
        else for (const remaining of records.values()) applyMetrics(remaining);
      }
      function adopt(seat, scrollBody, hostBody) {
        let seatRect;
        let bodyRect;
        try {
          seatRect = seat.getBoundingClientRect();
          bodyRect = hostBody.getBoundingClientRect();
        } catch (_) { return; }
        if (!seatRect || !bodyRect || !(seatRect.width > 0) || !(bodyRect.width > 0)) return;
        const record = {
          seat, hostBody,
          originalParent: scrollBody,
          originalNextSibling: seat.nextSibling,
          priorAttr: seat.hasAttribute(ISOLATED_ATTR) ? seat.getAttribute(ISOLATED_ATTR) : null,
          savedVars: VAR_NAMES.map((name) => {
            try { return { name, value: seat.style.getPropertyValue(name), priority: seat.style.getPropertyPriority(name) }; }
            catch (_) { return { name, value: '', priority: '' }; }
          }),
          left: Math.max(0, seatRect.left - bodyRect.left),
          rightInset: Math.max(0, bodyRect.right - seatRect.right),
        };
        records.set(seat, record);
        try {
          hostBody.appendChild(seat);
          seat.setAttribute(ISOLATED_ATTR, 'true');
          setVar(record, VAR_LEFT, formatPx(record.left));
          setVar(record, VAR_WIDTH, formatPx(seatRect.width));
          setVar(record, VAR_HEIGHT, formatPx(seatRect.height));
          if (resizeObserver) { try { resizeObserver.observe(hostBody); resizeObserver.observe(seat); } catch (_) {} }
          applyMetrics(record);
        } catch (_) {
          releaseRecord(record, true);
        }
      }
      function sync() {
        if (!active) return;
        for (const record of [...records.values()]) {
          if (!record.seat.isConnected || record.seat.parentElement !== record.hostBody) {
            releaseRecord(record, false);
            continue;
          }
          applyMetrics(record);
        }
        let seats = [];
        try { seats = doc.querySelectorAll(`.${SEAT_CLASS}`); } catch (_) { seats = []; }
        for (const seat of seats) {
          if (!active || records.has(seat) || !seat.isConnected) continue;
          const scrollBody = seat.parentElement;
          if (!classHas(scrollBody, SCROLL_CLASS)) continue;
          // Live host hierarchy inserts display:contents wrappers between the
          // scrollport and the real body; climb ancestors to that actual body.
          let hostBody = scrollBody.parentElement;
          while (hostBody && !classHas(hostBody, BODY_CLASS)) hostBody = hostBody.parentElement;
          if (!hostBody) continue;
          adopt(seat, scrollBody, hostBody);
        }
      }
      function cancelFrame() {
        if (frame === null) return;
        try {
          if (frameFallback) clearTimeout(frame);
          else if (win && typeof win.cancelAnimationFrame === 'function') win.cancelAnimationFrame(frame);
        } catch (_) {}
        frame = null;
        frameFallback = false;
      }
      function schedule() {
        if (!active || frame !== null) return;
        try {
          if (win && typeof win.requestAnimationFrame === 'function') {
            frameFallback = false;
            frame = win.requestAnimationFrame(() => { frame = null; sync(); });
          } else {
            frameFallback = true;
            frame = setTimeout(() => { frame = null; sync(); }, 16);
          }
        } catch (_) {
          try { frameFallback = true; frame = setTimeout(() => { frame = null; sync(); }, 16); } catch (_) { frame = null; }
        }
      }
      const MO = win && typeof win.MutationObserver === 'function' ? win.MutationObserver : null;
      if (MO) {
        try {
          mutationObserver = new MO(() => { schedule(); });
          const target = doc.documentElement || doc.body;
          if (target) mutationObserver.observe(target, { childList: true, subtree: true });
        } catch (_) { mutationObserver = null; }
      }
      const RO = win && typeof win.ResizeObserver === 'function' ? win.ResizeObserver : null;
      if (RO) {
        try {
          resizeObserver = new RO(() => {
            if (!active) return;
            // Event-driven: update measured variables and root clearance
            // synchronously; no extra timer or idle animation-frame loop.
            for (const record of records.values()) {
              if (record.seat.isConnected && record.seat.parentElement === record.hostBody) applyMetrics(record);
            }
          });
        } catch (_) { resizeObserver = null; }
      }
      const onResize = () => { schedule(); };
      try { if (win && typeof win.addEventListener === 'function') win.addEventListener('resize', onResize, { passive: true }); } catch (_) {}
      sync();
      schedule();
      function cleanup() {
        if (!active) return;
        active = false;
        cancelFrame();
        if (mutationObserver) { try { mutationObserver.disconnect(); } catch (_) {} mutationObserver = null; }
        if (resizeObserver) { try { resizeObserver.disconnect(); } catch (_) {} resizeObserver = null; }
        try { if (win && typeof win.removeEventListener === 'function') win.removeEventListener('resize', onResize); } catch (_) {}
        for (const record of [...records.values()]) releaseRecord(record, true);
        records.clear();
        restoreDockClearance();
      }
      return cleanup;
    }

    function installScopedMotionVisibility() {
      if (typeof document === 'undefined') return () => {};
      const doc = document;
      const root = doc.documentElement || null;
      const IO = typeof window !== 'undefined' && typeof window.IntersectionObserver === 'function'
        ? window.IntersectionObserver : null;
      const MO = typeof window !== 'undefined' && typeof window.MutationObserver === 'function'
        ? window.MutationObserver : null;
      const observedBars = new Set();
      const rootObservers = new Map();
      let fallbackObserver = null;
      let intersectionObserver = null;
      let active = true;
      let windowFocused = true;
      let frame = null;
      let pendingNodes = [];
      try { windowFocused = typeof doc.hasFocus === 'function' ? doc.hasFocus() : true; } catch (_) { windowFocused = true; }

      function markMotion(element, visible) {
        if (!element || typeof element.setAttribute !== 'function') return;
        try {
          if (visible) element.setAttribute('data-gg-motion', 'visible');
          else element.removeAttribute('data-gg-motion');
        } catch (_) {}
      }
      function syncPageHidden() {
        if (!active || !root) return;
        try { if (doc.hidden) root.dataset.ggPageHidden = 'true'; else delete root.dataset.ggPageHidden; } catch (_) {}
        try {
          const body = doc.body || null;
          if (body && body.classList) body.classList.toggle('dsh-gg-paused', Boolean(doc.hidden) || !windowFocused);
        } catch (_) {}
      }
      function onWindowBlur() { windowFocused = false; syncPageHidden(); }
      function onWindowFocus() { windowFocused = true; syncPageHidden(); rebind(); }

      if (IO) {
        try {
          intersectionObserver = new IO((entries) => {
            if (!active) return;
            for (const entry of entries) {
              if (!observedBars.has(entry.target)) { markMotion(entry.target, false); continue; }
              markMotion(entry.target, Boolean(entry.isIntersecting && entry.intersectionRatio > 0));
            }
          }, { threshold: [0, 0.01] });
        } catch (_) { intersectionObserver = null; }
      }
      function observeBar(element) {
        if (!active || !intersectionObserver || !element || observedBars.has(element)) return;
        observedBars.add(element);
        try { intersectionObserver.observe(element); } catch (_) { observedBars.delete(element); markMotion(element, false); }
      }
      function schedule() {
        if (frame !== null || !active) return;
        try { frame = window.requestAnimationFrame(flush); }
        catch (_) { frame = setTimeout(flush, 16); }
      }
      function flush() {
        frame = null;
        if (!active) return;
        const nodes = pendingNodes;
        pendingNodes = [];
        for (const node of nodes) collectProgressElements(node, pendingNodes);
        for (const element of pendingNodes) observeBar(element);
        pendingNodes = [];
        for (const element of [...observedBars]) {
          if (element.isConnected) continue;
          markMotion(element, false);
          try { intersectionObserver && intersectionObserver.unobserve(element); } catch (_) {}
          observedBars.delete(element);
        }
        rebind();
      }
      function onMutation(records) {
        if (!active) return;
        for (const record of records) {
          if (record.type !== 'childList' || !record.addedNodes) continue;
          for (let i = 0; i < record.addedNodes.length; i += 1) pendingNodes.push(record.addedNodes[i]);
        }
        if (pendingNodes.length) schedule();
        // A narrow root being replaced must trigger rediscovery even when no
        // progress node was added in the same batch.
        if (records.some((record) => record.removedNodes && record.removedNodes.length)) schedule();
      }
      function observeRoot(node) {
        if (!MO || !node) return;
        try {
          const observer = new MO(onMutation);
          observer.observe(node, { childList: true, subtree: true });
          rootObservers.set(node, observer);
        } catch (_) {}
      }
      function rebind() {
        if (!active || !MO) return;
        const roots = findScopedProgressRoots(doc);
        if (roots.length) {
          if (fallbackObserver) { try { fallbackObserver.disconnect(); } catch (_) {} fallbackObserver = null; }
          for (const [node, observer] of [...rootObservers]) {
            if (node.isConnected && roots.includes(node)) continue;
            try { observer.disconnect(); } catch (_) {}
            rootObservers.delete(node);
          }
          for (const node of roots) {
            if (rootObservers.has(node)) continue;
            observeRoot(node);
            try { for (const bar of node.querySelectorAll(MOTION_SELECTOR)) observeBar(bar); } catch (_) {}
          }
        } else if (!fallbackObserver) {
          for (const observer of rootObservers.values()) { try { observer.disconnect(); } catch (_) {} }
          rootObservers.clear();
          try {
            fallbackObserver = new MO(onMutation);
            fallbackObserver.observe(doc.body || doc.documentElement, { childList: true, subtree: true });
          } catch (_) { fallbackObserver = null; }
        }
      }

      try { doc.addEventListener('visibilitychange', syncPageHidden); } catch (_) {}
      try { window.addEventListener('blur', onWindowBlur); window.addEventListener('focus', onWindowFocus); } catch (_) {}
      syncPageHidden();
      try { for (const bar of doc.querySelectorAll(MOTION_SELECTOR)) observeBar(bar); } catch (_) {}
      rebind();
      return function cleanupScopedMotionVisibility() {
        if (!active) return;
        active = false;
        if (frame !== null) { try { window.cancelAnimationFrame ? window.cancelAnimationFrame(frame) : clearTimeout(frame); } catch (_) {} frame = null; }
        pendingNodes = [];
        try { doc.removeEventListener('visibilitychange', syncPageHidden); } catch (_) {}
        try { window.removeEventListener('blur', onWindowBlur); window.removeEventListener('focus', onWindowFocus); } catch (_) {}
        if (fallbackObserver) { try { fallbackObserver.disconnect(); } catch (_) {} fallbackObserver = null; }
        for (const observer of rootObservers.values()) { try { observer.disconnect(); } catch (_) {} }
        rootObservers.clear();
        if (intersectionObserver) { try { intersectionObserver.disconnect(); } catch (_) {} intersectionObserver = null; }
        for (const element of observedBars) markMotion(element, false);
        observedBars.clear();
        try {
          if (root) { if (root.dataset) delete root.dataset.ggPageHidden; else root.removeAttribute('data-gg-page-hidden'); }
          if (doc.body && doc.body.classList) doc.body.classList.remove('dsh-gg-paused');
        } catch (_) {}
      };
    }

    // -----------------------------------------------------------------------
    // Appearance handoff helpers. CSS variables stay unitless ratios in 0..1
    // (or seconds for the flow duration); the persisted sliders keep their
    // human percentage integers.
    // -----------------------------------------------------------------------
    function formatUnitRatio(percentValue) {
      return String(Number((percentValue / 100).toFixed(4)));
    }

    function flowDurationSeconds(flowSpeed) {
      const speed = clampInteger(flowSpeed, NUMERIC_PROFILE_RANGES.flowSpeed.min, NUMERIC_PROFILE_RANGES.flowSpeed.max);
      return FLOW_DURATION_SLOW_SECONDS
        - (speed / 100) * (FLOW_DURATION_SLOW_SECONDS - FLOW_DURATION_BRISK_SECONDS);
    }

    function formatFlowDuration(flowSpeed) {
      return `${Number(flowDurationSeconds(flowSpeed).toFixed(2))}s`;
    }

    function hexColorToRgbTriplet(hex) {
      const value = typeof hex === 'string' && /^#[0-9a-fA-F]{6}$/.test(hex) ? hex.slice(1) : '38BDF8';
      const red = Number.parseInt(value.slice(0, 2), 16);
      const green = Number.parseInt(value.slice(2, 4), 16);
      const blue = Number.parseInt(value.slice(4, 6), 16);
      return `${red}, ${green}, ${blue}`;
    }

    function relativeLuminance(hex) {
      const value = normalizeHexColor(hex) || '#000000';
      const channels = [1, 3, 5].map((i) => Number.parseInt(value.slice(i, i + 2), 16) / 255)
        .map((c) => c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
      return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
    }

    // Move an accent toward white (Dark) or black (Light) until it meets the
    // requested contrast ratio against the relevant card surface.
    function ensureContrastHex(hex, backgroundHex, minimum, lighten) {
      const source = normalizeHexColor(hex) || '#38BDF8';
      const bgLum = relativeLuminance(backgroundHex);
      const rgb = [1, 3, 5].map((i) => Number.parseInt(source.slice(i, i + 2), 16));
      for (let step = 0; step <= 100; step += 1) {
        const mix = step / 100;
        const candidate = rgb.map((c) => Math.round(lighten ? c + (255 - c) * mix : c * (1 - mix)));
        const value = '#' + candidate.map((c) => c.toString(16).padStart(2, '0')).join('');
        const lum = relativeLuminance(value);
        const ratio = (Math.max(lum, bgLum) + 0.05) / (Math.min(lum, bgLum) + 0.05);
        if (ratio >= minimum) return value.toUpperCase();
      }
      return lighten ? '#FFFFFF' : '#000000';
    }

      function formatSlowAccentDuration(flowSpeed) {
      const ratio = flowDurationSeconds(flowSpeed) / flowDurationSeconds(PROFILE_DEFAULTS.flowSpeed);
        return `${Number((SLOW_ACCENT_DURATION_DEFAULT_SECONDS * ratio).toFixed(2))}s`;
    }

    function formatBarMotionDuration(baseSeconds, flowSpeed) {
      const ratio = flowDurationSeconds(flowSpeed) / flowDurationSeconds(PROFILE_DEFAULTS.flowSpeed);
      return `${Number((baseSeconds * ratio).toFixed(2))}s`;
    }

    function rangeFillPercent(value, min, max) {
      const numericValue = typeof value === 'number' ? value : Number(value);
      const numericMin = typeof min === 'number' ? min : Number(min);
      const numericMax = typeof max === 'number' ? max : Number(max);
      if (!Number.isFinite(numericValue) || !Number.isFinite(numericMin)
        || !Number.isFinite(numericMax) || numericMax <= numericMin) return 0;
      return clampInteger(((numericValue - numericMin) / (numericMax - numericMin)) * 100, 0, 100);
    }

    // ---- Polarity-tuned accents -------------------------------------------
    // One HSL derivation handles every curated seed and arbitrary custom
    // picker colors. dark clamps to rich, low-glare jewel stops; light
    // clamps to deep ink, luminous mid and pale frosted light stops. Hue is
    // preserved; chroma-damped saturation keeps near-white/grayscale inputs
    // neutral instead of inventing saturated colors (pure black/white/gray
    // remain neutral gray at the clamped lightness anchors).
    function hexToHsl(hex) {
      const normalized = normalizeHexColor(hex) || DEFAULT_CUSTOM_ACCENT_HEX;
      const raw = normalized.slice(1);
      const red = Number.parseInt(raw.slice(0, 2), 16) / 255;
      const green = Number.parseInt(raw.slice(2, 4), 16) / 255;
      const blue = Number.parseInt(raw.slice(4, 6), 16) / 255;
      const max = Math.max(red, green, blue);
      const min = Math.min(red, green, blue);
      const chroma = max - min;
      const lightness = (max + min) / 2;
      let hue = 0;
      if (chroma > 1e-9) {
        if (max === red) hue = ((green - blue) / chroma) % 6;
        else if (max === green) hue = ((blue - red) / chroma) + 2;
        else hue = ((red - green) / chroma) + 4;
        hue *= 60;
        if (hue < 0) hue += 360;
      }
      let saturation = 0;
      if (chroma > 1e-9) {
        const denominator = 1 - Math.abs((2 * lightness) - 1);
        saturation = denominator > 1e-9 ? chroma / denominator : 0;
      }
      return {
        hue,
        saturation: Math.min(1, Math.max(0, saturation)),
        lightness,
        chroma,
      };
    }

    function hslToHex(hue, saturation, lightness) {
      const h = ((hue % 360) + 360) % 360;
      const s = Math.min(1, Math.max(0, saturation));
      const l = Math.min(1, Math.max(0, lightness));
      const c = (1 - Math.abs((2 * l) - 1)) * s;
      const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
      const m = l - (c / 2);
      let red = 0;
      let green = 0;
      let blue = 0;
      if (h < 60) { red = c; green = x; blue = 0; }
      else if (h < 120) { red = x; green = c; blue = 0; }
      else if (h < 180) { red = 0; green = c; blue = x; }
      else if (h < 240) { red = 0; green = x; blue = c; }
      else if (h < 300) { red = x; green = 0; blue = c; }
      else { red = c; green = 0; blue = x; }
      const channel = (value) => Math.round(Math.min(1, Math.max(0, value + m)) * 255)
        .toString(16)
        .padStart(2, '0')
        .toUpperCase();
      return `#${channel(red)}${channel(green)}${channel(blue)}`;
    }

    function tuneAccentColors(baseHex, palette) {
      const source = hexToHsl(baseHex);
      // HSL saturation alone can be high for a barely tinted near-white;
      // damping by absolute chroma keeps such picker colors neutral and robust.
      const effectiveSaturation = Math.min(1, source.saturation, source.chroma * 2.5);
      const stops = ACCENT_POLARITY_STOPS[palette] || ACCENT_POLARITY_STOPS.dark;
      return Object.freeze(stops.map((stop) => {
        const saturationPercent = Math.min(stop.saturationCap, effectiveSaturation * stop.saturationFactor * 100);
        return hslToHex(source.hue, saturationPercent / 100, stop.lightness / 100);
      }));
    }

    function resolveAccent(id, palette, customHex) {
      const resolvedPalette = palette === 'light' ? 'light' : 'dark';
      let rawBase;
      if (id === 'custom') {
        rawBase = normalizeHexColor(customHex) || DEFAULT_CUSTOM_ACCENT_HEX;
      } else {
        const curated = ACCENT_PALETTES[id] || ACCENT_PALETTES[DEFAULT_ACCENT_PRESET] || ACCENT_PALETTES.sapphire;
        const rawStops = curated[resolvedPalette] || curated.dark || curated.light;
        rawBase = rawStops[1];
      }
      return Object.freeze({
        raw: rawBase,
        colors: tuneAccentColors(rawBase, resolvedPalette),
      });
    }

    // Lightweight picker-drag preview for the two-element custom editor: the
      // native color input itself is the swatch, so its value/style is
    // updated together with the editable hex input's live DOM value. No React
    // state, no controller publish, no root/storage change during the drag.
    function previewAccentInControl(colorEl, hexEl, palette, hex) {
      const normalized = normalizeHexColor(hex);
      if (normalized === null) return false;
      const colors = resolveAccent('custom', palette, normalized).colors;
      if (colorEl) {
        try { colorEl.value = normalized.toLowerCase(); } catch (_) {}
        if (colorEl.style) {
          try {
            colorEl.style.backgroundColor = colors[1];
            colorEl.style.setProperty('--dsh-gg-swatch-1', colors[0]);
            colorEl.style.setProperty('--dsh-gg-swatch-2', colors[1]);
            colorEl.style.setProperty('--dsh-gg-swatch-3', colors[2]);
          } catch (_) {}
        }
      }
      if (hexEl) {
        try {
          hexEl.value = normalized;
        } catch (_) {}
      }
      return true;
    }

    // -----------------------------------------------------------------------
    // Run cue engine: isolated, disposable observation of the hero progress
    // capsule and native approval cards. Completion is a <100 -> done/100
    // crossing from an active run and obeys Minimum Run Duration. Pause /
    // approval is immediate amber and ignores the threshold. All state,
    // observers, listeners, timers and audio nodes live in this closure and
    // are released by stop(); nothing here runs while Get Glassed! is off.
    // -----------------------------------------------------------------------
    const CUE_ANIMATION_FALLBACK_MS = 1600;
    const PLAYBACK_RESUME_WAIT_MS = 400;
    const HERO_TRACK_SELECTORS = Object.freeze([
      '.timeline-overall .timeline-progress',
      '.timeline-overview .timeline-progress',
      '.timeline-dock .timeline-progress',
    ]);
    const APPROVAL_ATTENTION_STATUSES = new Set([
      'paused',
      'blocked',
      'waiting',
      'awaiting',
      'approval',
      'waiting-approval',
      'awaiting-approval',
      'pending-approval',
      'needs-approval',
      'requires-approval',
      'suspended',
      'on-hold',
    ]);
    const APPROVAL_ATTENTION_STATUS_PATTERN = /(?:^|-)(?:approval|awaiting|waiting|paused|blocked)(?:-|$)/;
    const APPROVAL_LABEL_PATTERN = /(?:\bpaused\b|\bapproval\b|\b(?:waiting|awaiting)\b[^.]{0,36}\b(?:approval|confirmation|permission|input|decision|user|review)\b)/i;
    const CUE_HERO_OBSERVED_ATTRIBUTES = Object.freeze([
      'data-status',
      'data-state',
      'aria-valuenow',
      'aria-valuetext',
      'aria-label',
      'aria-busy',
      'title',
    ]);

    function normalizeHeroStatus(rawStatus, percent) {
      let status = typeof rawStatus === 'string'
        ? rawStatus.trim().toLowerCase().replace(/[_\s]+/g, '-')
        : '';
      const aliases = {
        running: 'active',
        'in-progress': 'active',
        working: 'active',
        busy: 'active',
        complete: 'done',
        completed: 'done',
        finished: 'done',
        success: 'done',
        succeeded: 'done',
        idle: 'pending',
        queued: 'pending',
        'not-started': 'pending',
        suspend: 'paused',
        paused: 'paused',
      };
      if (aliases[status]) status = aliases[status];
      if (!status) {
        if (percent !== null && percent >= 100) status = 'done';
        else if (percent !== null && percent > 0) status = 'active';
        else if (percent !== null) status = 'pending';
        else status = 'unknown';
      }
      return status;
    }

    function readHeroState(track) {
      let rawStatus = '';
      try {
        rawStatus = track.getAttribute('data-status') || track.getAttribute('data-state') || '';
      } catch (_) {}
      let percent = null;
      try {
        const nowAttr = track.getAttribute('aria-valuenow');
        if (nowAttr !== null && nowAttr !== '') {
          const parsed = Number.parseFloat(String(nowAttr).replace(',', '.'));
          if (Number.isFinite(parsed)) percent = parsed;
        }
        if (percent === null) {
          const text = track.getAttribute('aria-valuetext');
          if (typeof text === 'string') {
            const match = text.match(/(-?\d+(?:[.,]\d+)?)\s*%/);
            if (match) {
              const parsed = Number.parseFloat(match[1].replace(',', '.'));
              if (Number.isFinite(parsed)) percent = parsed;
            }
          }
        }
        if (percent === null && track.firstElementChild && track.firstElementChild.style) {
          const width = track.firstElementChild.style.width;
          if (typeof width === 'string' && width.trim().endsWith('%')) {
            const parsed = Number.parseFloat(width);
            if (Number.isFinite(parsed)) percent = parsed;
          }
        }
      } catch (_) {}
      if (percent !== null) percent = Math.min(100, Math.max(0, percent));
      let rawStatusSafe = typeof rawStatus === 'string' ? rawStatus : '';
      let status = normalizeHeroStatus(rawStatusSafe, percent);
      // A paused/blocked/waiting status keeps its identity for attention
      // checks even if it is not one of the core task statuses.
      let labelText = '';
      try {
        labelText = [
          track.getAttribute('aria-label'),
          track.getAttribute('aria-valuetext'),
          track.getAttribute('title'),
        ].filter((value) => typeof value === 'string' && value.length > 0).join(' ');
      } catch (_) {}
      const attention = APPROVAL_ATTENTION_STATUSES.has(status)
        || APPROVAL_ATTENTION_STATUS_PATTERN.test(status)
        || APPROVAL_LABEL_PATTERN.test(labelText);
      const complete = !attention
        && status !== 'retired'
        && (status === 'done' || (percent !== null && percent >= 100));
      const ongoing = !attention && !complete
        && (status === 'active'
          || (status === 'unknown' && percent !== null && percent > 0 && percent < 100));
      return { rawStatus: rawStatusSafe, status, percent, attention, complete, ongoing };
    }

    // Pure deterministic per-session completion tracker. Production feeds the
    // authoritative SessionSnapshot.running bit; tests can drive it directly.
    // First observation is always a baseline and can never fire (boot, reload,
    // hydration or session switch). A fresh false->true transition starts one
    // turn, and only its first true->false transition can complete. Errors and
    // non-completed turn/end outcomes suppress that turn.
    function createCompletionStateMachine(options) {
      const opts = options && typeof options === 'object' ? options : {};
      const now = typeof opts.now === 'function' ? opts.now : () => Date.now();
      const states = new Map();
      const observations = [];
      const cleanOutcomes = new Set(['completed', 'max-tokens']);
      function observe(id, observation) {
        const key = typeof id === 'string' && id ? id : null;
        if (!key || !observation || typeof observation !== 'object') return null;
        observations.push({ id: key, running: observation.running === true, outcome: observation.outcome || null });
        if (observations.length > 200) observations.shift();
        const eligible = observation.eligible !== false && observation.removed !== true && observation.subagent !== true;
        if (!eligible) { states.delete(key); return null; }
        const running = observation.running === true;
        const errorToken = observation.error == null ? '' : String(observation.error);
        const outcome = typeof observation.outcome === 'string' ? observation.outcome : null;
        const minimumMs = Number.isFinite(observation.minimumMs) ? Math.max(0, observation.minimumMs) : 0;
        const at = now();
        let state = states.get(key);
        if (!state) {
          state = {
            phase: running ? 'active' : 'idle', baseline: running, activeSince: running ? at : null,
            errorBaseline: running ? errorToken : '', failed: false, outcome: null, lastAt: at,
          };
          states.set(key, state);
          if (running && outcome && !cleanOutcomes.has(outcome)) { state.failed = true; state.outcome = outcome; }
          return null;
        }
        state.lastAt = at;
        if (running) {
          if (state.phase !== 'active') {
            state.phase = 'active';
            state.baseline = false;
            state.activeSince = at;
            state.errorBaseline = errorToken;
            state.failed = Boolean(errorToken);
            state.outcome = null;
          } else {
            if (errorToken && errorToken !== state.errorBaseline) state.failed = true;
            if (outcome && !cleanOutcomes.has(outcome)) { state.failed = true; state.outcome = outcome; }
            else if (outcome && cleanOutcomes.has(outcome)) state.outcome = outcome;
          }
          return null;
        }
        if (state.phase !== 'active') {
          state.phase = 'idle';
          if (errorToken) state.errorBaseline = errorToken;
          return null;
        }
        // First observed run was already active at baseline (boot/reload): it
        // closes silently. Only a turn that began under our observation fires.
        const suppress = state.baseline || state.failed || Boolean(errorToken && errorToken !== state.errorBaseline)
          || (outcome !== null && !cleanOutcomes.has(outcome));
        const event = suppress ? null : {
          type: 'completion', sessionId: key, startedAt: state.activeSince, endedAt: at,
          elapsedMs: Math.max(0, at - state.activeSince), outcome: outcome || 'completed',
        };
        state.phase = 'idle';
        state.errorBaseline = errorToken;
        state.failed = false;
        state.outcome = null;
        if (!event) return null;
        if (minimumMs > 0 && event.elapsedMs < minimumMs) return null;
        // Keep a last event for deterministic diagnostics without firing twice.
        state.lastCompletion = event;
        return event;
      }
      return {
        observe,
        forget(id) { states.delete(id); },
        reset() { states.clear(); observations.length = 0; },
        snapshot(id) {
          const state = states.get(id);
          if (!state) return null;
          const copy = { ...state };
          if (state.lastCompletion) copy.lastCompletion = { ...state.lastCompletion };
          return copy;
        },
        getObserved() { return observations.map((entry) => ({ ...entry })); },
      };
    }

    function createCueEngine(options) {
      const opts = options || {};
      const win = opts.window || (typeof window !== 'undefined' ? window : null);
      const doc = opts.document || (typeof document !== 'undefined' ? document : null);
      const getProfile = typeof opts.getProfile === 'function' ? opts.getProfile : () => PROFILE_DEFAULTS;
      const isEnabled = typeof opts.isEnabled === 'function' ? opts.isEnabled : () => true;
      const MutationObserverCtor = win && typeof win.MutationObserver === 'function'
        ? win.MutationObserver
        : null;
      let active = false;
      const observers = new Map();
      let cueFrame = null;
      let fallbackObserver = null;
      let trackedHero = null;
      let lastComplete = null;
      let lastAttention = null;
      let runActive = false;
      let runStartedAt = null;
      let cueEl = null;
      let cueTimer = null;
      let rootCueTarget = null;
      let audioContext = null;
      let audioEra = 0;
      let audioGestureCleanup = null;
      let playbackResumeWait = null;
      const activeAudioNodes = new Set();
      let activeCustomSource = null;
      let activeCustomGain = null;
      let decodedChimeBlob = null;
      let decodedChimeBuffer = null;
      let failedChimeBlob = null;
      let chimeDecodeTask = null;
      let fallbackAudio = null;
      let fallbackAudioUrl = null;
      const decodedBuiltinBuffers = new Map();
      const failedBuiltinChimes = new Set();
      const builtinDecodeTasks = new Map();
      const getCustomChime = typeof opts.getCustomChime === 'function' ? opts.getCustomChime : () => null;
      const getChimeSound = typeof opts.getChimeSound === 'function' ? opts.getChimeSound : () => PRIMARY_CHIME_SOUND;
      const knownApprovalKeys = new Set();
      const knownApprovalNodes = new WeakSet();
      const nowMs = typeof opts.now === 'function' ? opts.now : () => Date.now();
      const getSessions = typeof opts.getSessions === 'function'
        ? opts.getSessions : () => (opts.sessions || null);
      const sessionTracker = createCompletionStateMachine({ now: nowMs });
      const SESSION_ATTACH_RETRY_MS = 100;
      const SESSION_ATTACH_MAX_MS = 30000;
      const nativeSessionExpected = typeof opts.getSessions === 'function'
        || Object.prototype.hasOwnProperty.call(opts, 'sessions');
      let sessionAttachTimer = null;
      let sessionAttachDeadline = 0;
      let sessionTracking = false;
      let sessionService = null;
      let sessionListCleanup = null;
      const watchedBindings = new Map();

      function currentProfile() {
        try {
          return getProfile() || PROFILE_DEFAULTS;
        } catch (_) {
          return PROFILE_DEFAULTS;
        }
      }

      function enabledNow() {
        try {
          return active && isEnabled() !== false;
        } catch (_) {
          return false;
        }
      }

      function latestTurnEnd(eventSource) {
        try {
          if (!eventSource || typeof eventSource.getSnapshot !== 'function') return null;
          const win = eventSource.getSnapshot();
          const entries = win && Array.isArray(win.entries) ? win.entries : [];
          for (let index = entries.length - 1; index >= 0; index -= 1) {
            const entry = entries[index];
            const event = entry && entry.type === 'event' ? entry.event : null;
            if (!event || event.type !== 'turn/end') continue;
            const kind = event.data && event.data.reason && typeof event.data.reason.kind === 'string'
              ? event.data.reason.kind : 'unknown';
            return { seq: event.seq, kind };
          }
        } catch (_) {}
        return null;
      }

      function observeSessionBinding(record) {
        if (!active || !record || !record.session) return;
        let snapshot;
        try { snapshot = record.session.getSnapshot(); } catch (_) { return; }
        if (!snapshot || typeof snapshot !== 'object') return;
        let outcome = record.appliedOutcome;
        const end = latestTurnEnd(record.eventSource);
        if (end && end.seq !== record.turnEndSeq) {
          record.turnEndSeq = end.seq;
          record.appliedOutcome = end.kind === 'completed' || end.kind === 'max-tokens'
            ? end.kind : (end.kind === 'error' ? 'error' : 'aborted');
          outcome = record.appliedOutcome;
        } else if (!end) outcome = null;
        let error = '';
        try {
          if (snapshot.lastAgentError) error = `agent:${String(snapshot.lastAgentError)}`;
          else if (snapshot.promptError) {
            const failure = snapshot.promptError.error || {};
            error = `prompt:${snapshot.promptError.op || 'send'}:${failure.code || ''}:${failure.message || ''}`;
          }
        } catch (_) { error = ''; }
        const profile = currentProfile();
        const minimum = typeof profile.minRunDuration === 'number' && Number.isFinite(profile.minRunDuration)
          ? clampInteger(profile.minRunDuration, NUMERIC_PROFILE_RANGES.minRunDuration.min, NUMERIC_PROFILE_RANGES.minRunDuration.max)
          : PROFILE_DEFAULTS.minRunDuration;
        const completed = sessionTracker.observe(record.id, {
          running: snapshot.running === true,
          error,
          outcome: snapshot.running === true ? outcome : (outcome || null),
          removed: snapshot.removed === true,
          subagent: Boolean(snapshot.subagent),
          eligible: true,
          minimumMs: minimum * 1000,
        });
        if (completed) fireCompletionCue();
      }

      function collectRetainedBindings(service) {
        const found = new Map();
        if (!service) return found;
        try {
          const scopes = service.scopes;
          if (scopes && typeof scopes.forEach === 'function') {
            scopes.forEach((record, mapId) => {
              if (!record || record.live === false || !record.session) return;
              const id = typeof record.sessionId === 'string' ? record.sessionId : mapId;
              if (typeof id === 'string' && id) found.set(id, record.session);
            });
          }
        } catch (_) {}
        if (found.size === 0) {
          try {
            const list = service.list;
            const snapshot = list && typeof list.getSnapshot === 'function' ? list.getSnapshot() : null;
            const ids = snapshot && Array.isArray(snapshot.ids) ? snapshot.ids : [];
            for (const id of ids) {
              const row = snapshot.byId && snapshot.byId[id];
              const retainedBy = row && row.retainedBy && typeof row.retainedBy === 'object' ? row.retainedBy : null;
              if (!retainedBy || !Object.values(retainedBy).some((count) => Number(count) > 0)) continue;
              const binding = typeof service.binding === 'function' ? service.binding(id) : null;
              if (binding && binding.session) found.set(id, binding.session);
            }
          } catch (_) {}
        }
        return found;
      }

      function syncRetainedSessions() {
        if (!active || !sessionTracking || !sessionService) return;
        let retained;
        try { retained = collectRetainedBindings(sessionService); } catch (_) { retained = new Map(); }
        for (const [id, record] of [...watchedBindings]) {
          if (retained.get(id) === record.session) continue;
          try { record.unsubscribeSession(); } catch (_) {}
          try { record.unsubscribeEvents(); } catch (_) {}
          watchedBindings.delete(id);
          sessionTracker.forget(id);
        }
        for (const [id, session] of retained) {
          if (watchedBindings.has(id)) continue;
          let eventSource = null;
          try { eventSource = session.eventSource || null; } catch (_) {}
          const record = {
            id, session, eventSource, turnEndSeq: null, appliedOutcome: null,
            unsubscribeSession: () => {}, unsubscribeEvents: () => {},
          };
          const end = latestTurnEnd(eventSource);
          if (end) record.turnEndSeq = end.seq;
          record.unsubscribeSession = typeof session.subscribe === 'function'
            ? session.subscribe(() => observeSessionBinding(record)) : () => {};
          record.unsubscribeEvents = eventSource && typeof eventSource.subscribe === 'function'
            ? eventSource.subscribe(() => observeSessionBinding(record)) : () => {};
          watchedBindings.set(id, record);
          observeSessionBinding(record);
        }
      }

      function attachSessionWatch() {
        if (sessionListCleanup || sessionTracking || !active) return;
        let service = null;
        try { service = getSessions(); } catch (error) {
          try { console.warn('[get-glassed] Could not access native session observation:', error); } catch (_) {}
        }
        if (!service || typeof service !== 'object') {
          // Optional services can register after plugins mount. Poll the
          // Cordis service slot with a bounded wall-clock timer only; once it
          // appears we attach subscriptions and never fall back to DOM cues.
          if (!nativeSessionExpected || !active) return;
          const at = nowMs();
          if (sessionAttachDeadline === 0) sessionAttachDeadline = at + SESSION_ATTACH_MAX_MS;
          const remaining = sessionAttachDeadline - at;
          if (remaining <= 0) {
            try { console.warn('[get-glassed] Native sessions service stayed unavailable; completion observation is inactive.'); } catch (_) {}
            return;
          }
          if (sessionAttachTimer === null) {
            sessionAttachTimer = setTimeout(() => {
              sessionAttachTimer = null;
              if (!active || sessionTracking) return;
              attachSessionWatch();
            }, Math.min(SESSION_ATTACH_RETRY_MS, remaining));
          }
          return;
        }
        sessionService = service;
        sessionTracking = true;
        sessionAttachDeadline = 0;
        if (sessionAttachTimer !== null) { clearTimeout(sessionAttachTimer); sessionAttachTimer = null; }
        try {
          if (service.list && typeof service.list.subscribe === 'function') {
            const off = service.list.subscribe(() => syncRetainedSessions());
            sessionListCleanup = typeof off === 'function' ? off : () => {};
          } else {
            sessionListCleanup = () => {};
          }
        } catch (error) {
          sessionListCleanup = () => {};
          try { console.warn('[get-glassed] Native session list subscription unavailable:', error); } catch (_) {}
        }
        syncRetainedSessions();
      }

      function detachSessionWatch() {
        if (sessionAttachTimer !== null) { clearTimeout(sessionAttachTimer); sessionAttachTimer = null; }
        sessionAttachDeadline = 0;
        if (sessionListCleanup) { try { sessionListCleanup(); } catch (_) {} }
        sessionListCleanup = null;
        for (const record of watchedBindings.values()) {
          try { record.unsubscribeSession(); } catch (_) {}
          try { record.unsubscribeEvents(); } catch (_) {}
        }
        watchedBindings.clear();
        sessionTracker.reset();
        sessionTracking = false;
        sessionService = null;
      }

      function findHeroTrack() {
        if (!doc) return null;
        const candidates = [];
        for (const selector of HERO_TRACK_SELECTORS) {
          try {
            const found = typeof doc.querySelectorAll === 'function'
              ? doc.querySelectorAll(selector)
              : (typeof doc.querySelector === 'function' ? [doc.querySelector(selector)] : []);
            for (let index = 0; index < found.length; index += 1) {
              const node = found[index];
              if (node && !candidates.includes(node)) candidates.push(node);
            }
          } catch (_) {}
        }
        if (candidates.length === 0) return null;
        // Prefer a track that is actually laid out: an overview panel can stay
        // mounted (display:none) while the always-visible dock is the live
        // hero. In non-layout environments every rect list is empty, so the
        // first matching track (the contract's primary hero) wins.
        for (const candidate of candidates) {
          try {
            if (typeof candidate.getClientRects === 'function' && candidate.getClientRects().length > 0) {
              return candidate;
            }
          } catch (_) {}
        }
        return candidates[0];
      }

      // ---- Visual run cue overlay ------------------------------------------
      function cueRootElement() {
        try { return doc && doc.documentElement ? doc.documentElement : null; } catch (_) { return null; }
      }

      function clearRootCuePulse() {
        const root = cueRootElement();
        if (!root) return;
        try { root.removeAttribute('data-gg-cue-pulse'); } catch (_) {}
      }

      function bindRootCueAnimationEnd() {
        const root = cueRootElement();
        if (!root || rootCueTarget === root || typeof root.addEventListener !== 'function') return;
        if (rootCueTarget) {
          try { rootCueTarget.removeEventListener('animationend', onCueAnimationEnd); } catch (_) {}
        }
        try {
          root.addEventListener('animationend', onCueAnimationEnd);
          rootCueTarget = root;
        } catch (_) { rootCueTarget = null; }
      }

      function unbindRootCueAnimationEnd() {
        const root = rootCueTarget;
        rootCueTarget = null;
        if (!root) return;
        try { root.removeEventListener('animationend', onCueAnimationEnd); } catch (_) {}
      }

      function finishVisualCue() {
        if (cueTimer !== null) {
          clearTimeout(cueTimer);
          cueTimer = null;
        }
        // The shared root rim attribute clears even if the overlay node was
        // already removed or creation failed.
        clearRootCuePulse();
        if (!cueEl) return;
        try { cueEl.setAttribute('data-gg-animating', 'false'); } catch (_) {}
      }

      function onCueAnimationEnd(event) {
        if (!event) return;
        const root = cueRootElement();
        if (cueEl && event.target === cueEl) {
          finishVisualCue();
          return;
        }
        if (root && event.target === root) {
          try {
            if (root.getAttribute('data-gg-cue-pulse') === 'running') finishVisualCue();
          } catch (_) {}
        }
      }

      function ensureCueElement() {
        if (cueEl && cueEl.isConnected) return cueEl;
        if (!doc || !doc.body) return null;
        try {
          const stale = typeof doc.getElementById === 'function' ? doc.getElementById('dsh-gg-run-cue') : null;
          if (stale && stale.parentNode) stale.parentNode.removeChild(stale);
        } catch (_) {}
        try {
          const node = doc.createElement('div');
          node.id = 'dsh-gg-run-cue';
          node.className = 'dsh-gg-run-cue';
          node.setAttribute('data-cue', 'completion');
          node.setAttribute('data-gg-animating', 'false');
          node.setAttribute('aria-hidden', 'true');
          const line = doc.createElement('span');
          line.className = 'dsh-gg-run-cue-line';
          node.appendChild(line);
          node.addEventListener('animationend', onCueAnimationEnd);
          doc.body.appendChild(node);
          cueEl = node;
          return node;
        } catch (_) {
          cueEl = null;
          return null;
        }
      }

      function fireVisualCue(kind) {
        if (!enabledNow()) return;
        const element = ensureCueElement();
        if (!element) return;
        const root = cueRootElement();
        const accentPulse = kind === 'completion' || kind === 'test';
        bindRootCueAnimationEnd();
        if (cueTimer !== null) {
          clearTimeout(cueTimer);
          cueTimer = null;
        }
        try {
          element.setAttribute('data-cue', kind);
          // Toggle through a flushed false state so repeating the same cue
          // restarts the CSS animation from the beginning.
          element.setAttribute('data-gg-animating', 'false');
          if (root) {
            // Accent pulses also echo on the shared root rim. Approval stays
            // amber-only and never receives that echo.
            if (accentPulse) root.setAttribute('data-gg-cue-pulse', 'false');
            else root.removeAttribute('data-gg-cue-pulse');
          }
          void element.offsetWidth;
          element.setAttribute('data-gg-animating', 'true');
          if (accentPulse && root) root.setAttribute('data-gg-cue-pulse', 'running');
        } catch (_) {
          return;
        }
        cueTimer = setTimeout(() => {
          cueTimer = null;
          finishVisualCue();
        }, CUE_ANIMATION_FALLBACK_MS);
      }

      // ---- Synthesized muted glass chime (Web Audio only) ------------------
      function getAudioContext() {
        if (!active) return null;
        if (audioContext && audioContext.state !== 'closed') return audioContext;
        const Ctor = win && (win.AudioContext || win.webkitAudioContext);
        if (typeof Ctor !== 'function') return null;
        try {
          audioContext = new Ctor();
        } catch (_) {
          audioContext = null;
        }
        return audioContext;
      }

      function cancelActiveCustomChime() {
        const source = activeCustomSource;
        const gain = activeCustomGain;
        activeCustomSource = null;
        activeCustomGain = null;
        if (!source && !gain) return;
        if (source) {
          try { source.onended = null; } catch (_) {}
          try { source.stop(); } catch (_) {}
          try { source.disconnect(); } catch (_) {}
        }
        if (gain) { try { gain.disconnect(); } catch (_) {} }
      }

      function scheduleCustomChime(context, buffer, volumePercent) {
        const mode = currentProfile().completionCue;
        if (!enabledNow() || (mode !== 'chime' && mode !== 'both')
          || context !== audioContext || context.state !== 'running' || !buffer) return false;
        const duration = typeof buffer.duration === 'number' && Number.isFinite(buffer.duration) ? buffer.duration : 0;
        if (duration <= 0) return false;
        cancelActiveChimeNodes();
        cancelActiveCustomChime();
        const volume = Math.min(1, Math.max(0.1, volumePercent / 100));
        const base = typeof context.currentTime === 'number' ? context.currentTime : 0;
        const length = Math.min(duration, CHIME_MAX_PLAY_SECONDS);
        const peak = Math.max(0.0002, 0.24 * volume);
        let source = null;
        let gain = null;
        try {
          source = context.createBufferSource();
          gain = context.createGain();
          source.buffer = buffer;
          const fadeIn = Math.min(0.02, length * 0.2);
          const fadeOutStart = Math.max(base + fadeIn + 0.01, base + length - Math.min(0.25, length * 0.3));
          gain.gain.setValueAtTime(0.0001, base);
          gain.gain.exponentialRampToValueAtTime(peak, base + fadeIn);
          gain.gain.setValueAtTime(peak, fadeOutStart);
          gain.gain.exponentialRampToValueAtTime(0.0001, base + length);
          source.connect(gain);
          gain.connect(context.destination);
          activeCustomSource = source;
          activeCustomGain = gain;
          source.onended = () => {
            if (activeCustomSource === source) { activeCustomSource = null; activeCustomGain = null; }
            try { source.disconnect(); } catch (_) {}
            try { gain.disconnect(); } catch (_) {}
          };
          source.start(base);
          source.stop(base + length + 0.03);
          return true;
        } catch (_) {
          try { if (source) source.disconnect(); } catch (_) {}
          try { if (gain) gain.disconnect(); } catch (_) {}
          if (activeCustomSource === source) { activeCustomSource = null; activeCustomGain = null; }
          return false;
        }
      }

      function decodeChimeBytes(context, bytes) {
        return new Promise((resolve, reject) => {
          try {
            const maybe = context.decodeAudioData(bytes, resolve, reject);
            if (maybe && typeof maybe.then === 'function') maybe.then(resolve, reject);
          } catch (error) { reject(error); }
        });
      }

      // Decode each embedded PCM built-in once per audio context lifetime and
      // keep its AudioBuffer in memory. Pending work is invalidated by era.
      function ensureBuiltinChimeBuffer(id, context) {
        if (!context) return Promise.resolve(null);
        if (decodedBuiltinBuffers.has(id)) return Promise.resolve(decodedBuiltinBuffers.get(id));
        if (failedBuiltinChimes.has(id)) return Promise.resolve(null);
        if (builtinDecodeTasks.has(id)) return builtinDecodeTasks.get(id);
        const eraAt = audioEra;
        let task;
        try {
          const bytes = getEmbeddedChimeArrayBuffer(id);
          task = bytes ? decodeChimeBytes(context, bytes).catch(() => null) : Promise.resolve(null);
        } catch (_) { task = Promise.resolve(null); }
        task = task.then((buffer) => {
          if (builtinDecodeTasks.get(id) === task) builtinDecodeTasks.delete(id);
          if (eraAt !== audioEra || context !== audioContext) return null;
          const valid = buffer && !(typeof buffer.duration === 'number' && buffer.duration <= 0);
          if (valid) { decodedBuiltinBuffers.set(id, buffer); return buffer; }
          failedBuiltinChimes.add(id);
          return null;
        });
        builtinDecodeTasks.set(id, task);
        return task;
      }

      function prewarmChime() {
        try {
          if (!active || !audioContext || audioContext.state === 'closed' || !enabledNow()) return;
          const mode = currentProfile().completionCue;
          if (mode !== 'chime' && mode !== 'both') return;
          const preference = getChimeSound();
          if (BUILTIN_CHIME_IDS.includes(preference)) void ensureBuiltinChimeBuffer(preference, audioContext);
          else if (preference === 'custom' && !chimeDecodeTask) {
            let blob = null;
            try { blob = getCustomChime(); } catch (_) { blob = null; }
            if (blob && validateChimeFile(blob) === null && decodedChimeBlob !== blob && failedChimeBlob !== blob) {
              const eraAt = audioEra;
              const context = audioContext;
              const task = { blob, buffer: null, prewarmed: true };
              chimeDecodeTask = task;
              try {
                task.buffer = Promise.resolve(blob.arrayBuffer())
                  .then((bytes) => decodeChimeBytes(context, bytes))
                  .catch(() => null);
              } catch (_) { task.buffer = Promise.resolve(null); }
              task.buffer.then((buffer) => {
                if (chimeDecodeTask === task) chimeDecodeTask = null;
                if (eraAt !== audioEra || context !== audioContext) return;
                const valid = buffer && !(typeof buffer.duration === 'number' && buffer.duration <= 0);
                if (!valid) { failedChimeBlob = blob; return; }
                decodedChimeBlob = blob;
                decodedChimeBuffer = buffer;
              });
            }
          }
        } catch (_) {}
      }

      function playBuiltinChime(id, context, volumePercent, era) {
        const sound = BUILTIN_CHIME_IDS.includes(id) ? id : PRIMARY_CHIME_SOUND;
        const cached = decodedBuiltinBuffers.get(sound);
        if (cached) {
          if (!scheduleCustomChime(context, cached, volumePercent)) scheduleChime(context, volumePercent);
          return;
        }
        ensureBuiltinChimeBuffer(sound, context).then((buffer) => {
          if (era !== audioEra || !enabledNow() || context !== audioContext || context.state !== 'running') return;
          const mode = currentProfile().completionCue;
          if (mode !== 'chime' && mode !== 'both') return;
          if (buffer) {
            if (!scheduleCustomChime(context, buffer, volumePercent)) scheduleChime(context, volumePercent);
          } else {
            // Both embedded WAVs failing to decode falls back to the legacy
            // synthesized chime; never throw into the host timeline.
            scheduleChime(context, volumePercent);
          }
        });
      }

      function playChimeSound(context, volumePercent, era) {
        let preference = PRIMARY_CHIME_SOUND;
        try { preference = getChimeSound() || PRIMARY_CHIME_SOUND; } catch (_) {}
        if (preference === LEGACY_CHIME_SOUND) {
          scheduleChime(context, volumePercent);
          return;
        }
        if (preference === 'custom') {
          const blob = (() => { try { return getCustomChime(); } catch (_) { return null; } })();
          if (blob && validateChimeFile(blob) === null) {
            if (decodedChimeBlob === blob && decodedChimeBuffer) {
              if (scheduleCustomChime(context, decodedChimeBuffer, volumePercent)) return;
              playBuiltinChime(PRIMARY_CHIME_SOUND, context, volumePercent, era);
              return;
            }
            if (failedChimeBlob !== blob) {
            if (chimeDecodeTask && chimeDecodeTask.blob === blob && chimeDecodeTask.prewarmed === true) {
              chimeDecodeTask.buffer.then((buffer) => {
                if (era !== audioEra || context !== audioContext || !enabledNow() || context.state !== 'running') return;
                const mode = currentProfile().completionCue;
                if (mode !== 'chime' && mode !== 'both') return;
                const valid = buffer && !(typeof buffer.duration === 'number' && buffer.duration <= 0);
                if (valid) {
                  if (!scheduleCustomChime(context, buffer, volumePercent)) {
                    playBuiltinChime(PRIMARY_CHIME_SOUND, context, volumePercent, era);
                  }
                } else playBuiltinChime(PRIMARY_CHIME_SOUND, context, volumePercent, era);
              });
              return;
            }
            if (!chimeDecodeTask || chimeDecodeTask.blob !== blob) {
                const task = { blob, buffer: null };
                chimeDecodeTask = task;
                try {
                  task.buffer = Promise.resolve(blob.arrayBuffer())
                    .then((bytes) => decodeChimeBytes(context, bytes))
                    .catch(() => null);
                } catch (_) { task.buffer = Promise.resolve(null); }
                task.buffer.then((buffer) => {
                  if (chimeDecodeTask === task) chimeDecodeTask = null;
                  if (era !== audioEra || context !== audioContext) return;
                  const valid = buffer && !(typeof buffer.duration === 'number' && buffer.duration <= 0);
                  if (!valid) failedChimeBlob = blob;
                  else { decodedChimeBlob = blob; decodedChimeBuffer = buffer; }
                  if (!enabledNow() || context.state !== 'running') return;
                  const mode = currentProfile().completionCue;
                  if (mode !== 'chime' && mode !== 'both') return;
                  if (valid) {
                    if (!scheduleCustomChime(context, decodedChimeBuffer, volumePercent)) {
                      playBuiltinChime(PRIMARY_CHIME_SOUND, context, volumePercent, era);
                    }
                  } else {
                    // A missing/unreadable custom blob prefers primary Nova;
                    // synthesized audio is only reached if Nova also fails.
                    playBuiltinChime(PRIMARY_CHIME_SOUND, context, volumePercent, era);
                  }
                });
              }
              return;
            }
          }
          // Custom preference without a usable stored blob: fall back to the
          // primary embedded built-in, then to the synthesized chime on failure.
          playBuiltinChime(PRIMARY_CHIME_SOUND, context, volumePercent, era);
          return;
        }
        playBuiltinChime(BUILTIN_CHIME_IDS.includes(preference) ? preference : PRIMARY_CHIME_SOUND,
          context, volumePercent, era);
      }

      function scheduleChime(context, volumePercent) {
        const mode = currentProfile().completionCue;
        if (!enabledNow() || (mode !== 'chime' && mode !== 'both')
          || context !== audioContext || context.state !== 'running') return;
        const volume = Math.min(1, Math.max(0.1, volumePercent / 100));
        const base = typeof context.currentTime === 'number' ? context.currentTime : 0;
        const partials = [
          { type: 'sine', frequency: 880, peak: 0.085 * volume, attack: 0.012, duration: 0.62, delay: 0 },
          { type: 'triangle', frequency: 1318.51, peak: 0.032 * volume, attack: 0.018, duration: 0.46, delay: 0.008 },
        ];
        for (const partial of partials) {
          let oscillator = null;
          let gain = null;
          let handle = null;
          try {
            oscillator = context.createOscillator();
            gain = context.createGain();
            oscillator.type = partial.type;
            oscillator.frequency.setValueAtTime(partial.frequency, base + partial.delay);
            const start = base + partial.delay;
            const end = start + partial.duration;
            const peak = Math.max(0.0002, partial.peak);
            gain.gain.setValueAtTime(0.0001, start);
            gain.gain.exponentialRampToValueAtTime(peak, start + partial.attack);
            gain.gain.exponentialRampToValueAtTime(0.0001, end);
            oscillator.connect(gain);
            gain.connect(context.destination);
            handle = { oscillator, gain };
            activeAudioNodes.add(handle);
            oscillator.onended = () => {
              try { oscillator.disconnect(); } catch (_) {}
              try { gain.disconnect(); } catch (_) {}
              activeAudioNodes.delete(handle);
            };
            oscillator.start(start);
            oscillator.stop(end + 0.03);
          } catch (_) {
            if (handle) activeAudioNodes.delete(handle);
            if (oscillator) {
              try { oscillator.onended = null; } catch (_) {}
              try { oscillator.disconnect(); } catch (_) {}
            }
            if (gain) {
              try { gain.disconnect(); } catch (_) {}
            }
          }
        }
      }

      function stopHtmlAudioFallback() {
        const audio = fallbackAudio;
        const url = fallbackAudioUrl;
        fallbackAudio = null;
        fallbackAudioUrl = null;
        if (audio) {
          try { audio.onended = null; } catch (_) {}
          try { audio.onerror = null; } catch (_) {}
          try { audio.pause(); } catch (_) {}
          try { audio.removeAttribute('src'); audio.load(); } catch (_) {}
        }
        if (url) {
          try {
            const Url = (win && win.URL) || (typeof URL !== 'undefined' ? URL : null);
            if (Url && typeof Url.revokeObjectURL === 'function') Url.revokeObjectURL(url);
          } catch (_) {}
        }
      }

      function playHtmlAudioFallback(volumePercent, era, allowCustom = true) {
        if (!enabledNow()) return false;
        const mode = currentProfile().completionCue;
        if (mode !== 'chime' && mode !== 'both') return false;
        let audio = null;
        let objectUrl = null;
        let usedCustomUrl = false;
        try {
          const Ctor = win && (typeof win.Audio === 'function' ? win.Audio : null);
          if (!Ctor) return false;
          stopHtmlAudioFallback();
          let src = '';
          let preference = PRIMARY_CHIME_SOUND;
          try { preference = getChimeSound() || PRIMARY_CHIME_SOUND; } catch (_) {}
          if (preference === 'custom' && allowCustom) {
            let blob = null;
            try { blob = getCustomChime(); } catch (_) {}
            if (blob && validateChimeFile(blob) === null) {
              try {
                if (win.URL && typeof win.URL.createObjectURL === 'function') {
                  const made = win.URL.createObjectURL(blob);
                  if (typeof made === 'string' && made) { objectUrl = made; src = made; usedCustomUrl = true; }
                }
              } catch (error) {
                try { console.warn('[get-glassed] Custom chime blob URL unavailable; using built-in Pulse:', error); } catch (_) {}
              }
            }
          }
          if (!src) {
            const id = allowCustom && BUILTIN_CHIME_IDS.includes(preference) ? preference : PRIMARY_CHIME_SOUND;
            const encoded = EMBEDDED_CHIME_BASE64[id];
            if (typeof encoded !== 'string' || !encoded || encoded.startsWith('__GET_GLASSED_')) return false;
            src = `data:audio/wav;base64,${encoded}`;
          }
          audio = new Ctor();
          audio.preload = 'auto';
          // HTMLMediaElement.volume is direct linear amplitude, matching the
        // clamped Sound Volume percentage without extra attenuation.
          audio.volume = Math.min(1, Math.max(0.1, volumePercent / 100));
          audio.onended = () => { if (fallbackAudio === audio) stopHtmlAudioFallback(); };
          audio.onerror = () => { if (fallbackAudio === audio) stopHtmlAudioFallback(); };
          fallbackAudio = audio;
          fallbackAudioUrl = objectUrl;
          audio.src = src;
          const started = audio.play();
          if (started && typeof started.catch === 'function') {
            started.catch((error) => {
              if (era !== audioEra) return;
              try { console.warn('[get-glassed] Completion chime HTMLAudio fallback could not play:', error); } catch (_) {}
              if (fallbackAudio === audio) stopHtmlAudioFallback();
              if (usedCustomUrl && era === audioEra) playHtmlAudioFallback(volumePercent, era, false);
            });
          }
          return true;
        } catch (error) {
          try { console.warn('[get-glassed] Completion chime HTMLAudio fallback failed:', error); } catch (_) {}
          if (fallbackAudio === audio) stopHtmlAudioFallback();
          else if (objectUrl) { try { (win.URL || URL).revokeObjectURL(objectUrl); } catch (_) {} }
          return false;
        }
      }

      function playChime(rawVolume) {
        if (!enabledNow()) return;
        const era = audioEra;
        const context = getAudioContext();
        const volume = typeof rawVolume === 'number' && Number.isFinite(rawVolume)
          ? clampInteger(rawVolume, NUMERIC_PROFILE_RANGES.chimeVolume.min, NUMERIC_PROFILE_RANGES.chimeVolume.max)
          : PROFILE_DEFAULTS.chimeVolume;
        if (!context) { playHtmlAudioFallback(volume, era); return; }
        if (context.state === 'running') {
          playChimeSound(context, volume, era);
          return;
        }
        if (context.state === 'suspended' && typeof context.resume === 'function') {
          // Browsers only allow resume after a user gesture. A rejected or
          // pending resume simply previews nothing; it must never throw into
          // the host timeline or retry in a loop.
          let activationAllowed = true;
          try {
            const activation = win && win.navigator && win.navigator.userActivation;
            if (activation && activation.hasBeenActive === false) activationAllowed = false;
          } catch (_) {}
          if (!activationAllowed) { playHtmlAudioFallback(volume, era); return; }
          if (playbackResumeWait) playbackResumeWait.cancel();
          const wait = { settled: false, timer: null };
          const finishResume = (error) => {
            if (wait.settled) return;
            wait.cancel();
            if (era !== audioEra || context !== audioContext) return;
            if (error) {
              try { console.warn('[get-glassed] Completion chime audio resume did not settle running:', error); } catch (_) {}
            }
            const mode = currentProfile().completionCue;
            if (!enabledNow() || (mode !== 'chime' && mode !== 'both')) return;
            if (context.state === 'running') { playChimeSound(context, volume, era); return; }
            try { console.warn('[get-glassed] Completion chime audio context is not running; trying HTMLAudio fallback.'); } catch (_) {}
            playHtmlAudioFallback(volume, era);
          };
          wait.cancel = () => {
            if (wait.settled) { if (playbackResumeWait === wait) playbackResumeWait = null; return; }
            wait.settled = true;
            if (wait.timer !== null) { clearTimeout(wait.timer); wait.timer = null; }
            if (playbackResumeWait === wait) playbackResumeWait = null;
          };
          playbackResumeWait = wait;
          wait.timer = setTimeout(() => { finishResume(null); }, PLAYBACK_RESUME_WAIT_MS);
          try {
            const resumed = context.resume();
            if (resumed && typeof resumed.then === 'function') {
              resumed.then(() => finishResume(null), (error) => finishResume(error || new Error('resume rejected')));
            } else finishResume(null);
          } catch (error) { finishResume(error || new Error('resume threw')); }
        }
      }

      function stopAudio() {
        audioEra += 1;
        if (playbackResumeWait) playbackResumeWait.cancel();
        stopHtmlAudioFallback();
        cancelActiveChimeNodes();
        decodedChimeBlob = null;
        decodedChimeBuffer = null;
        failedChimeBlob = null;
        chimeDecodeTask = null;
        decodedBuiltinBuffers.clear();
        failedBuiltinChimes.clear();
        builtinDecodeTasks.clear();
        const context = audioContext;
        audioContext = null;
        if (!context) return;
        try {
          const closed = context.close();
          if (closed && typeof closed.catch === 'function') closed.catch(() => {});
        } catch (_) {}
      }

      function cancelActiveChimeNodes() {
        for (const handle of [...activeAudioNodes]) {
          try { handle.oscillator.onended = null; } catch (_) {}
          try { handle.oscillator.stop(); } catch (_) {}
          try { handle.oscillator.disconnect(); } catch (_) {}
          try { handle.gain.disconnect(); } catch (_) {}
        }
        activeAudioNodes.clear();
        cancelActiveCustomChime();
      }

      function armPassiveAudioUnlock() {
        if (audioGestureCleanup || !win || typeof win.addEventListener !== 'function') return;
        const unlock = () => {
          const context = getAudioContext();
          if (!context) return;
          const finish = () => {
            if (!active || context !== audioContext || context.state !== 'running') return;
            prewarmChime();
            if (audioGestureCleanup) { audioGestureCleanup(); audioGestureCleanup = null; }
          };
          if (context.state === 'running') { finish(); return; }
          if (context.state !== 'suspended' || typeof context.resume !== 'function') return;
          let pending = null;
          try { pending = context.resume(); } catch (_) { return; }
          if (pending && typeof pending.then === 'function') {
            // A rejected or still-pending resume is not an unlock. Keep the
            // passive listeners armed so a later real gesture can retry; only
            // a context that actually reached 'running' disarms them.
            pending.then(finish, () => {});
          } else {
            finish();
          }
        };
        try {
          win.addEventListener('pointerdown', unlock, { passive: true, capture: true });
          win.addEventListener('keydown', unlock, { passive: true, capture: true });
          audioGestureCleanup = () => {
            try { win.removeEventListener('pointerdown', unlock, true); } catch (_) {}
            try { win.removeEventListener('keydown', unlock, true); } catch (_) {}
          };
        } catch (_) { audioGestureCleanup = null; }
      }

      function syncAudioPreferences() {
        const mode = currentProfile().completionCue;
        if (enabledNow() && (mode === 'chime' || mode === 'both')) {
          armPassiveAudioUnlock();
          return;
        }
        audioEra += 1;
        cancelActiveChimeNodes();
      }

      // ---- Cue dispatch -----------------------------------------------------
      function fireCompletionCue() {
        if (!enabledNow()) return;
        const profile = currentProfile();
        const mode = profile.completionCue;
        if (mode === 'pulse' || mode === 'both') fireVisualCue('completion');
        if (mode === 'chime' || mode === 'both') playChime(profile.chimeVolume);
      }

      function fireApprovalCue() {
        if (!enabledNow()) return;
        // Approval / pause is always an immediate amber visual, independent of
        // the completion selector and the minimum-duration anti-spam.
        fireVisualCue('approval');
      }

      function preview() {
        if (!enabledNow()) return false;
        const profile = currentProfile();
        const mode = profile.completionCue;
        if (mode === 'off') return false;
        if (mode === 'pulse' || mode === 'both') fireVisualCue('test');
        if (mode === 'chime' || mode === 'both') playChime(profile.chimeVolume);
        return true;
      }

      // ---- Hero transition tracking ----------------------------------------
      function resetHeroTracking() {
        trackedHero = null;
        lastComplete = null;
        lastAttention = null;
        runActive = false;
        runStartedAt = null;
      }

      function syncHero() {
        if (!active) return;
        const hero = findHeroTrack();
        if (!hero) {
          if (trackedHero !== null) resetHeroTracking();
          return;
        }
        let observed;
        try {
          observed = readHeroState(hero);
        } catch (_) {
          return;
        }
        if (hero !== trackedHero) {
          // Initial hydration, a session switch or a remounted hero: record a
          // fresh baseline and never cue from it.
          trackedHero = hero;
          lastComplete = observed.complete;
          lastAttention = observed.attention;
          runActive = observed.ongoing;
          runStartedAt = runActive ? Date.now() : null;
          return;
        }
        const now = Date.now();
        const previouslyComplete = lastComplete === true;
        const previouslyAttention = lastAttention === true;
        if (observed.ongoing && !runActive) {
          runActive = true;
          runStartedAt = now;
        }
        if (observed.attention) {
          if (!previouslyAttention) fireApprovalCue();
          runActive = false;
          runStartedAt = null;
        } else if (observed.complete) {
          if (runActive && !previouslyComplete && runStartedAt !== null) {
            const profile = currentProfile();
            const minimum = typeof profile.minRunDuration === 'number' && Number.isFinite(profile.minRunDuration)
              ? clampInteger(profile.minRunDuration, NUMERIC_PROFILE_RANGES.minRunDuration.min, NUMERIC_PROFILE_RANGES.minRunDuration.max)
              : PROFILE_DEFAULTS.minRunDuration;
            const elapsed = Math.max(0, now - runStartedAt);
            if (elapsed >= minimum * 1000) fireCompletionCue();
          }
          runActive = false;
          runStartedAt = null;
        } else if (!observed.ongoing) {
          runActive = false;
          runStartedAt = null;
        }
        lastComplete = observed.complete;
        lastAttention = observed.attention;
      }

      // Native approval takeovers carry data-approval-key. Existing cards at
      // startup form the baseline; only a newly appearing request cues.
      function syncApprovals(baseline) {
        if (!active || !doc || typeof doc.querySelectorAll !== 'function') return;
        let nodes;
        try {
          nodes = doc.querySelectorAll('[data-approval-key]');
        } catch (_) {
          return;
        }
        let newlyObserved = false;
        for (let index = 0; index < nodes.length; index += 1) {
          const node = nodes[index];
          let key = '';
          try { key = node.getAttribute('data-approval-key') || ''; } catch (_) {}
          if (key) {
            if (!knownApprovalKeys.has(key)) {
              knownApprovalKeys.add(key);
              newlyObserved = true;
            }
          } else if (node && typeof node === 'object' && !knownApprovalNodes.has(node)) {
            knownApprovalNodes.add(node);
            newlyObserved = true;
          }
        }
        if (!baseline && newlyObserved) fireApprovalCue();
      }

      function handleMutations() {
        if (!active) return;
        if (cueFrame !== null) return;
        const run = () => {
          cueFrame = null;
          if (!active) return;
          if (!nativeSessionExpected && !sessionTracking) syncHero();
          syncApprovals(false);
        };
        try { cueFrame = win.requestAnimationFrame(run); }
        catch (_) { cueFrame = setTimeout(run, 16); }
      }

      function cueRoots() {
        const roots = [];
        for (const selector of ['.an3WzG_root', ...SCOPED_PROGRESS_ROOTS]) {
          let found = [];
          try { found = doc.querySelectorAll(selector); } catch (_) {}
          for (const node of found) if (node && !roots.includes(node)) roots.push(node);
        }
        return roots;
      }
      function bindCueObservers() {
        if (!active || !MutationObserverCtor) return;
        const roots = cueRoots();
        if (roots.length) {
          if (fallbackObserver) { try { fallbackObserver.disconnect(); } catch (_) {} fallbackObserver = null; }
          for (const [node, obs] of [...observers]) {
            if (node.isConnected && roots.includes(node)) continue;
            try { obs.disconnect(); } catch (_) {}
            observers.delete(node);
          }
          for (const node of roots) {
            if (observers.has(node)) continue;
            try {
              const obs = new MutationObserverCtor(handleMutations);
              obs.observe(node, {
                childList: true, subtree: true, attributes: true,
                attributeFilter: [...CUE_HERO_OBSERVED_ATTRIBUTES, 'style', 'class', 'data-approval-key'],
              });
              observers.set(node, obs);
            } catch (_) {}
          }
        } else if (!fallbackObserver) {
          try {
            fallbackObserver = new MutationObserverCtor(handleMutations);
            fallbackObserver.observe(doc.body || doc.documentElement, {
              childList: true, subtree: true, attributes: true,
              attributeFilter: [...CUE_HERO_OBSERVED_ATTRIBUTES, 'style', 'class', 'data-approval-key'],
            });
          } catch (_) { fallbackObserver = null; }
        }
      }
      function onCueFocus() {
        if (!active) return;
        bindCueObservers();
        handleMutations();
      }

      function start() {
        if (active || !doc) return;
        active = true;
        attachSessionWatch();
        syncAudioPreferences();
        bindCueObservers();
        try { win.addEventListener('focus', onCueFocus); } catch (_) {}
        if (!nativeSessionExpected && !sessionTracking) syncHero();
        syncApprovals(true);
      }

      function stop() {
        if (!active) return;
        active = false;
        detachSessionWatch();
        unbindRootCueAnimationEnd();
        clearRootCuePulse();
        if (cueFrame !== null) {
          try { win.cancelAnimationFrame ? win.cancelAnimationFrame(cueFrame) : clearTimeout(cueFrame); } catch (_) {}
          cueFrame = null;
        }
        for (const obs of observers.values()) { try { obs.disconnect(); } catch (_) {} }
        observers.clear();
        if (fallbackObserver) { try { fallbackObserver.disconnect(); } catch (_) {} fallbackObserver = null; }
        try { win.removeEventListener('focus', onCueFocus); } catch (_) {}
        if (cueTimer !== null) {
          clearTimeout(cueTimer);
          cueTimer = null;
        }
        const cue = cueEl;
        cueEl = null;
        if (cue) {
          try { cue.removeEventListener('animationend', onCueAnimationEnd); } catch (_) {}
          try { if (cue.parentNode) cue.parentNode.removeChild(cue); } catch (_) {}
        }
        stopAudio();
        if (audioGestureCleanup) { audioGestureCleanup(); audioGestureCleanup = null; }
        trackedHero = null;
        lastComplete = null;
        lastAttention = null;
        runActive = false;
        runStartedAt = null;
        knownApprovalKeys.clear();
      }

      return {
        start, stop, preview, syncPreferences: syncAudioPreferences, prewarm: prewarmChime,
        isTrackingSessions: () => sessionTracking,
        getCompletionState: (id) => sessionTracker.snapshot(id),
      };
    }

    // -----------------------------------------------------------------------
    // Backdrop controller: owns the optional layer, its object URL, async
    // validation, IndexedDB/localStorage commits, and rollback. All browser
    // resources are created by start() inside ctx.effect and released by its
    // cleanup; dispose never removes persisted settings or the stored blob.
    // -----------------------------------------------------------------------
    function createBackdropController(ctx) {
      const listeners = new Set();
      const openDbs = new Set();
      let settings = makeDefaultBackdropSettings();
      let active = null;
      let busy = null;
      let error = null;
      let revision = 0;
      let generation = 0;
      let mounted = false;
      let disposed = false;
      let pendingProbe = null;
      let wrapper = null;
      let imageEl = null;
      let canvasEl = null;
      let resizeListener = null;
      let backdropRenderTimer = null;
      let backdropRenderKey = '';
      let wallpaperTokenDispose = null;
      let wallpaperTokenApplying = false;
      let wallpaperTokenKey = '';
      let glassTokenDispose = null;
      let glassTokenApplying = false;
      let motionCleanup = null;
      let composerIsolationCleanup = null;
      let workbenchObserver = null;
      let cueEngine = null;
      let appearanceError = null;
      // Ephemeral picker-drag preview: never stored in settings, never
      // persisted and never published. Cleared by the next real publish.
      let accentPreview = null;
      let customChimeBlob = null;
      let customChimeUnavailable = false;
      let chimeBusy = false;
      let chimeError = null;
      // Production Cordis contexts are proxies that may throw on unknown
      // property reads. Only accept an explicitly shaped test store; every
      // real context falls back to the built-in IndexedDB helpers.
      let chimeStore = null;
      try {
        const injected = ctx ? ctx.chimeStore : null;
        if (injected && typeof injected.read === 'function'
          && typeof injected.write === 'function' && typeof injected.remove === 'function') {
          chimeStore = injected;
        }
      } catch (_) { chimeStore = null; }
      if (!chimeStore) {
        chimeStore = { read: readStoredChime, write: writeStoredChime, remove: deleteStoredChime };
      }

      function makeSnapshot() {
        const resolvedPalette = resolvedProfileId();
        const profiles = Object.freeze({
          dark: Object.freeze({ ...settings.profiles.dark }),
          light: Object.freeze({ ...settings.profiles.light }),
        });
        const profile = profiles[resolvedPalette];
        return Object.freeze({
          version: settings.version,
          kind: settings.kind,
          url: settings.url,
          enabled: settings.enabled,
          accentPreset: settings.accentPreset,
          customAccentHex: settings.customAccentHex,
          customChimeName: settings.customChimeName,
          hasCustom: settings.hasCustom,
          customChimeUnavailable,
          chimeSound: settings.chimeSound,
          chimeBusy,
          chimeError,
          separateProfiles: settings.separateProfiles,
          resolvedPalette,
          profiles,
          profile,
          blur: profile.blur,
          dim: profile.dim,
          ...profile,
          active: Boolean(active && active.displayUrl),
          displayUrl: active ? active.displayUrl : null,
          sourceName: active && active.kind === 'local' ? active.sourceName : null,
          busy,
          error,
          appearanceError,
        });
      }

      let snapshot = makeSnapshot();

      function subscribe(listener) {
        if (typeof listener !== 'function') return () => {};
        listeners.add(listener);
        return () => { listeners.delete(listener); };
      }

      function getSnapshot() {
        return snapshot;
      }

      function getRevision() {
        return revision;
      }

      function publish() {
        if (disposed) return;
        syncRuntimeEffects();
        if (cueEngine) { try { cueEngine.syncPreferences(); } catch (_) {} }
        syncWallpaperTokens(false);
        syncLayer();
        revision += 1;
        snapshot = makeSnapshot();
        for (const listener of [...listeners]) {
          try {
            listener();
          } catch (_) {
            // A subscriber must not interrupt a persistence commit or rollback.
          }
        }
      }

      function canAct() {
        return mounted && !disposed && !busy;
      }

      function isCurrent(token) {
        return mounted && !disposed && token === generation;
      }

      function beginOperation() {
        generation += 1;
        cancelPendingProbe();
        return generation;
      }

      function revokeObjectUrl(value) {
        if (typeof value !== 'string' || !value) return;
        try {
          URL.revokeObjectURL(value);
        } catch (_) {}
      }

      function releaseReplacedObjectUrl(previous, next) {
        if (!previous || !previous.objectUrl || !previous.displayUrl) return;
        if (next && next.displayUrl === previous.displayUrl) return;
        revokeObjectUrl(previous.displayUrl);
      }

      function currentColorScheme() {
        try {
          const theme = ctx.theme.getTheme();
          return theme && theme.active && theme.active.colorScheme === 'dark' ? 'dark' : 'light';
        } catch (_) {
          return 'light';
        }
      }

      function resolvedProfileId() {
        return currentColorScheme() === 'dark' ? 'dark' : 'light';
      }

      function currentProfile() {
        return settings.profiles[resolvedProfileId()];
      }

      function writeAccentToRoot(root, resolved, accentId, customHex) {
        const tunedAccent = resolveAccent(accentId, resolved, customHex);
        const colors = tunedAccent.colors;
        if (root.style) {
          root.style.setProperty('--gg-accent-1', colors[0]);
          root.style.setProperty('--gg-accent-2', colors[1]);
          root.style.setProperty('--gg-accent-3', colors[2]);
          root.style.setProperty('--gg-accent-rgb', hexColorToRgbTriplet(colors[1]));
          root.style.setProperty('--gg-accent-raw', tunedAccent.raw);
          // Dedicated readable roles: vivid accent stays on fills/rims while
          // focus rings meet >=3:1 against the card surface in either palette.
          root.style.setProperty('--gg-accent-focus', ensureContrastHex(colors[1], resolved === 'dark' ? '#14171d' : '#B0BAC6', 3, resolved === 'dark'));
          root.style.setProperty('--gg-accent-ink', ensureContrastHex(colors[1], resolved === 'dark' ? '#14171d' : '#B0BAC6', 4.5, resolved === 'dark'));
        }
        if (typeof root.setAttribute === 'function') root.setAttribute('data-gg-accent', accentId);
        return tunedAccent;
      }

      // ---- Runtime -> DOM/CSS handoff --------------------------------------
      // All custom properties live on document.documentElement. Turning the
      // theme off removes them and every optional data-gg-* attribute (except
      // data-gg-enabled="off") so CSS cannot leak themed styling while off.
      function applyAppearanceDom() {
        if (typeof document === 'undefined') return;
        const root = document.documentElement;
        if (!root) return;
        // Compact Single-Row Header was removed from M4. Strip the former live
        // attribute so a document that previously ran the old runtime returns
        // to the native two-row header immediately, including on Off/dispose.
        try { root.removeAttribute('data-gg-compact-header'); } catch (_) {}
        const enabled = mounted && !disposed && settings.enabled === true;
        try { if (document.body && document.body.classList) document.body.classList.toggle('dsh-gg-active', enabled); } catch (_) {}
        // Any real publish (state, theme, locale-independent handoff, enable,
        // reset or teardown) supersedes an unfinished non-persisting preview.
        accentPreview = null;
        try {
          if (!enabled) {
            if (root.style) {
              for (const property of APPEARANCE_CSS_PROPERTIES) root.style.removeProperty(property);
            }
            if (root.dataset) {
              root.dataset.ggEnabled = 'off';
              for (const key of APPEARANCE_DATASET_KEYS) {
                if (key !== 'ggEnabled') delete root.dataset[key];
              }
            } else if (typeof root.setAttribute === 'function') {
              root.setAttribute('data-gg-enabled', 'off');
              for (const key of APPEARANCE_DATASET_KEYS) {
                if (key === 'ggEnabled') continue;
                root.removeAttribute(`data-${key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`);
              }
            }
            return;
          }
          const resolved = resolvedProfileId();
          const profile = settings.profiles[resolved];
          const barStyle = BAR_STYLE_IDS.includes(profile.barStyle) ? profile.barStyle : 'cut-prism';
          const motionSpeed = clampInteger(profile.flowSpeed, NUMERIC_PROFILE_RANGES.flowSpeed.min, NUMERIC_PROFILE_RANGES.flowSpeed.max);
          if (root.style) {
            root.style.setProperty('--gg-surface-opacity', formatUnitRatio(profile.surfaceOpacity));
            // Legacy wallpaperOpacity remains persisted but no longer drives
            // the layer. Wallpaper opacity is always full; Dim is the single
            // live readability control exposed as a 0..1 root variable.
            root.style.setProperty('--gg-background-opacity', '1');
            root.style.setProperty('--gg-background-dim', formatUnitRatio(profile.dim));
            root.style.setProperty('--gg-vignette', formatUnitRatio(profile.vignette));
            root.style.setProperty('--gg-motion-duration', formatFlowDuration(motionSpeed));
            root.style.setProperty('--gg-motion-slow', formatSlowAccentDuration(motionSpeed));
            root.style.setProperty('--gg-bar-active-duration', formatBarMotionDuration(BAR_MOTION_BASE_SECONDS.active, motionSpeed));
          }
          writeAccentToRoot(root, resolved, settings.accentPreset, settings.customAccentHex);
          const attributes = {
            'data-gg-enabled': 'on',
            'data-gg-palette': resolved,
            'data-gg-accent': settings.accentPreset,
            'data-gg-reading-protection': profile.readingProtection ? 'on' : 'off',
            'data-gg-bar-style': barStyle,
            'data-gg-motion-speed': String(motionSpeed),
            'data-gg-hero-glow': profile.heroGlow ? 'on' : 'off',
            'data-gg-tint': TINT_CAST_IDS.includes(profile.tintCast) ? profile.tintCast : PROFILE_DEFAULTS.tintCast,
            'data-gg-command-island': profile.unifiedCommandIsland ? 'on' : 'off',
          };
          for (const [name, value] of Object.entries(attributes)) {
            root.setAttribute(name, value);
          }
        } catch (_) {
          // DOM failures must never interrupt persistence or teardown.
        }
      }

      // Non-persisting trailing picker preview. Updates ONLY the tuned accent
      // root variables (and the current accent id) so bars/sliders/controls
      // reflect the native picker during a drag. It does not touch settings,
      // snapshot, subscribers, localStorage or any other CSS variable.
      function previewCustomAccentHex(input) {
        const normalized = normalizeHexColor(input);
        if (normalized === null) return false;
        if (!mounted || disposed || settings.enabled !== true || settings.accentPreset !== 'custom') {
          return false;
        }
        if (typeof document === 'undefined' || !document.documentElement) return false;
        try {
          accentPreview = normalized;
          writeAccentToRoot(document.documentElement, resolvedProfileId(), 'custom', normalized);
          return true;
        } catch (_) {
          return false;
        }
      }

      // Cleanup companion for previewCustomAccentHex: restores the persisted
      // custom accent on :root if a preview is still outstanding. No publish,
      // no storage, no snapshot change. Safe no-op after a real publish.
      function clearCustomAccentPreview() {
        if (accentPreview === null) return;
        accentPreview = null;
        if (!mounted || disposed || settings.enabled !== true || settings.accentPreset !== 'custom') return;
        if (typeof document === 'undefined' || !document.documentElement) return;
        try {
          writeAccentToRoot(document.documentElement, resolvedProfileId(), 'custom', settings.customAccentHex);
        } catch (_) {}
      }

      // Register the base glass token override only while enabled. The
      // override layer emits theme/change synchronously; isTokenLayerSyncing()
      // keeps the apply-level listener from treating our own registration or
      // disposal as a host theme switch.
      function syncGlassTokens(shouldApply) {
        if (glassTokenApplying) return;
        const apply = Boolean(shouldApply) && mounted && !disposed && settings.enabled === true;
        if (!apply) {
          const release = glassTokenDispose;
          glassTokenDispose = null;
          if (!release) return;
          glassTokenApplying = true;
          try {
            release();
          } catch (_) {} finally {
            glassTokenApplying = false;
          }
          return;
        }
        if (glassTokenDispose) return;
        glassTokenApplying = true;
        try {
          const nextDispose = ctx.theme.overrideTokens(TOKEN_SOURCE, GLASS_TOKENS);
          glassTokenDispose = typeof nextDispose === 'function' ? nextDispose : () => {};
        } catch (_) {
          glassTokenDispose = null;
        } finally {
          glassTokenApplying = false;
        }
      }

      // Owned, read-only host observation for the maximized workbench layout:
      // attributes only on body's subtree, never childList or host DOM writes.
      function syncWorkbenchMaximizedAttribute() {
        let root = null;
        try {
          root = typeof document !== 'undefined' && document.documentElement ? document.documentElement : null;
          if (!root) return false;
          const active = mounted && !disposed && settings.enabled === true;
          if (active && workbenchMaximizedIn(document)) {
            root.setAttribute('data-gg-workbench-maximized', 'true');
            return true;
          }
          root.removeAttribute('data-gg-workbench-maximized');
          return false;
        } catch (_) {
          try { if (root) root.removeAttribute('data-gg-workbench-maximized'); } catch (_) {}
          return false;
        }
      }

      function startWorkbenchWatch() {
        if (!workbenchObserver) {
          let body = null;
          let Ctor = null;
          try {
            body = typeof document !== 'undefined' && document.body ? document.body : null;
            if (typeof window !== 'undefined' && typeof window.MutationObserver === 'function') Ctor = window.MutationObserver;
            else if (typeof MutationObserver === 'function') Ctor = MutationObserver;
          } catch (_) { body = null; Ctor = null; }
          if (body && Ctor) {
            try {
              const observer = new Ctor(() => {
                if (!mounted || disposed || settings.enabled !== true) return;
                syncWorkbenchMaximizedAttribute();
              });
              observer.observe(body, {
                subtree: true,
                attributes: true,
                attributeFilter: ['data-sidebar-right-panel', 'data-sidebar-right-open'],
              });
              workbenchObserver = observer;
            } catch (_) { workbenchObserver = null; }
          }
        }
        // Initial value and graceful no-MutationObserver behavior.
        syncWorkbenchMaximizedAttribute();
      }

      function stopWorkbenchWatch() {
        const observer = workbenchObserver;
        workbenchObserver = null;
        if (observer) { try { observer.disconnect(); } catch (_) {} }
        try {
          if (typeof document !== 'undefined' && document.documentElement) {
            document.documentElement.removeAttribute('data-gg-workbench-maximized');
          }
        } catch (_) {}
      }

      function stopMotionAndCues() {
        stopWorkbenchWatch();
        if (composerIsolationCleanup) {
          const cleanup = composerIsolationCleanup;
          composerIsolationCleanup = null;
          try { cleanup(); } catch (_) {}
        }
        if (cueEngine) {
          const engine = cueEngine;
          cueEngine = null;
          try { engine.stop(); } catch (_) {}
        }
        if (motionCleanup) {
          const cleanup = motionCleanup;
          motionCleanup = null;
          try { cleanup(); } catch (_) {}
        }
      }

      function startMotionAndCues() {
        if (!composerIsolationCleanup) {
          try {
            const cleanup = installComposerIsolation();
            composerIsolationCleanup = typeof cleanup === 'function' ? cleanup : null;
          } catch (_) {
            composerIsolationCleanup = null;
          }
        }
        if (!motionCleanup) {
          try {
            const cleanup = installScopedMotionVisibility();
            motionCleanup = typeof cleanup === 'function' ? cleanup : null;
          } catch (_) {
            motionCleanup = null;
          }
        }
        if (!cueEngine) {
          const engine = createCueEngine({
            getProfile: () => currentProfile(),
            isEnabled: () => mounted && !disposed && settings.enabled === true,
            getCustomChime: () => customChimeBlob,
            getChimeSound: () => settings.chimeSound,
            getSessions: () => {
              try { return ctx && typeof ctx.get === 'function' ? ctx.get('sessions') : null; } catch (_) { return null; }
            },
          });
          try {
            engine.start();
            cueEngine = engine;
          } catch (_) {
            try { engine.stop(); } catch (_) {}
            cueEngine = null;
          }
        }
        startWorkbenchWatch();
      }

      function syncRuntimeEffects() {
        const enabled = mounted && !disposed && settings.enabled === true;
        if (enabled) {
          startMotionAndCues();
          syncGlassTokens(true);
        } else {
          stopMotionAndCues();
          syncGlassTokens(false);
        }
        applyAppearanceDom();
      }

      // ---- One-shot wallpaper bake -----------------------------------------
      // The wallpaper is scenery, not a live effect. Blur is drawn once into
      // a small opaque canvas; afterward Chromium only composites that static
      // texture. No CSS filter or backdrop-filter exists on the layer.
      const BACKDROP_BAKE_SCALE = 0.4;

      function cancelBackdropRender() {
        if (backdropRenderTimer !== null) {
          clearTimeout(backdropRenderTimer);
          backdropRenderTimer = null;
        }
      }

      function releaseBakedBitmap() {
        backdropRenderKey = '';
        if (!canvasEl) return;
        try {
          if (canvasEl.width !== 0) canvasEl.width = 0;
          if (canvasEl.height !== 0) canvasEl.height = 0;
        } catch (_) {}
      }

      function bakeBackdrop() {
        if (disposed || !mounted || !active || !wrapper || !imageEl || !canvasEl) return;
        const blur = currentProfile().blur;
        if (blur <= 0) {
          cancelBackdropRender();
          releaseBakedBitmap();
          wrapper.dataset.ggRenderMode = 'original';
          return;
        }
        if (!imageEl.complete || !imageEl.naturalWidth || !imageEl.naturalHeight) return;
        let viewportWidth = 1280;
        let viewportHeight = 720;
        try {
          viewportWidth = Math.max(1, Math.round(window.innerWidth || document.documentElement.clientWidth || viewportWidth));
          viewportHeight = Math.max(1, Math.round(window.innerHeight || document.documentElement.clientHeight || viewportHeight));
        } catch (_) {}
        const width = Math.max(1, Math.round(viewportWidth * BACKDROP_BAKE_SCALE));
        const height = Math.max(1, Math.round(viewportHeight * BACKDROP_BAKE_SCALE));
        const key = `${active.displayUrl}|${blur}|${width}x${height}`;
        if (key === backdropRenderKey && canvasEl.width === width && canvasEl.height === height) {
          wrapper.dataset.ggRenderMode = 'blurred';
          return;
        }
        try {
          if (canvasEl.width !== width) canvasEl.width = width;
          if (canvasEl.height !== height) canvasEl.height = height;
          const context = canvasEl.getContext('2d', { alpha: false });
          if (!context || !('filter' in context)) {
            wrapper.dataset.ggRenderMode = 'original';
            return;
          }
          const radius = blur * BACKDROP_BAKE_SCALE;
          // Overscan by three blur radii so the Gaussian never fades at the
          // canvas edge; only the opaque center is ever displayed.
          const margin = Math.ceil(radius * 3) + 2;
          const drawWidth = width + margin * 2;
          const drawHeight = height + margin * 2;
          const cover = Math.max(drawWidth / imageEl.naturalWidth, drawHeight / imageEl.naturalHeight);
          const paintedWidth = imageEl.naturalWidth * cover;
          const paintedHeight = imageEl.naturalHeight * cover;
          const left = -margin + (drawWidth - paintedWidth) / 2;
          const top = -margin + (drawHeight - paintedHeight) / 2;
          context.save();
          context.fillStyle = '#11151c';
          context.fillRect(0, 0, width, height);
          context.imageSmoothingEnabled = true;
          context.imageSmoothingQuality = 'medium';
          // This canvas-context filter runs only for this single draw. It is
          // not a CSS filter and is reset immediately after the bake.
          context.filter = `blur(${radius.toFixed(2)}px)`;
          context.drawImage(imageEl, left, top, paintedWidth, paintedHeight);
          context.filter = 'none';
          context.restore();
          backdropRenderKey = key;
          wrapper.dataset.ggRenderMode = 'blurred';
          wrapper.dataset.ggBakeWidth = String(width);
          wrapper.dataset.ggBakeHeight = String(height);
          wrapper.dataset.ggBakeScale = String(BACKDROP_BAKE_SCALE);
        } catch (_) {
          // Unsupported canvas filters fall back to the unfiltered original;
          // never restore a live CSS blur.
          releaseBakedBitmap();
          wrapper.dataset.ggRenderMode = 'original';
        }
      }

      function scheduleBackdropRender(delay) {
        if (disposed || !mounted || !active || !wrapper) return;
        cancelBackdropRender();
        if (currentProfile().blur <= 0) {
          releaseBakedBitmap();
          wrapper.dataset.ggRenderMode = 'original';
          return;
        }
        backdropRenderTimer = setTimeout(() => {
          backdropRenderTimer = null;
          bakeBackdrop();
        }, typeof delay === 'number' ? delay : 48);
      }

      function createLayer() {
        const root = document.createElement('div');
        root.id = 'dsh-gg-backdrop';
        root.className = 'dsh-gg-backdrop';
        root.setAttribute('aria-hidden', 'true');
        root.dataset.ggRenderMode = 'original';

        const image = document.createElement('img');
        image.className = 'dsh-gg-backdrop-image';
        image.alt = '';
        image.setAttribute('aria-hidden', 'true');
        image.decoding = 'async';
        image.setAttribute('decoding', 'async');
        image.draggable = false;
        image.setAttribute('draggable', 'false');
        image.referrerPolicy = 'no-referrer';
        image.setAttribute('referrerpolicy', 'no-referrer');
        root.appendChild(image);

        const canvas = document.createElement('canvas');
        canvas.className = 'dsh-gg-backdrop-canvas';
        canvas.setAttribute('aria-hidden', 'true');
        root.appendChild(canvas);

        const scrim = document.createElement('div');
        scrim.className = 'dsh-gg-backdrop-scrim';
        scrim.setAttribute('aria-hidden', 'true');
        root.appendChild(scrim);

        wrapper = root;
        imageEl = image;
        canvasEl = canvas;
        if (typeof window !== 'undefined') {
          resizeListener = () => {
            backdropRenderKey = '';
            scheduleBackdropRender(110);
          };
          window.addEventListener('resize', resizeListener, { passive: true });
          image.addEventListener('load', resizeListener);
        }
      }

      function removeLayer() {
        cancelBackdropRender();
        releaseBakedBitmap();
        backdropRenderKey = '';
        if (resizeListener && typeof window !== 'undefined') {
          window.removeEventListener('resize', resizeListener);
          if (imageEl) imageEl.removeEventListener('load', resizeListener);
          resizeListener = null;
        }
        const owned = wrapper;
        wrapper = null;
        imageEl = null;
        canvasEl = null;
        if (owned && owned.parentNode) owned.parentNode.removeChild(owned);
        try {
          if (typeof document !== 'undefined' && document.documentElement) {
            document.documentElement.removeAttribute('data-gg-backdrop');
          }
        } catch (_) {}
      }

      function syncLayer() {
        if (disposed || settings.enabled !== true || !active || typeof active.displayUrl !== 'string') {
          removeLayer();
          return;
        }
        try {
          if (typeof document === 'undefined' || !document.documentElement) return;
          if (!wrapper) createLayer();
          const scheme = currentColorScheme();
          const alpha = computeBackdropScrimAlpha(active.brightness, scheme, currentProfile().dim);
          wrapper.style.setProperty('--gg-backdrop-scrim-alpha', alpha.toFixed(4));
          if (imageEl.getAttribute('src') !== active.displayUrl) {
            backdropRenderKey = '';
            wrapper.dataset.ggRenderMode = 'original';
            imageEl.referrerPolicy = 'no-referrer';
            imageEl.setAttribute('referrerpolicy', 'no-referrer');
            imageEl.src = active.displayUrl;
          }
          const body = document.body;
          if (body && !wrapper.isConnected) {
            if (typeof body.prepend === 'function') body.prepend(wrapper);
            else body.appendChild(wrapper);
          }
          if (wrapper.isConnected) document.documentElement.dataset.ggBackdrop = 'active';
          scheduleBackdropRender();
        } catch (_) {
          // A DOM failure must never reject a storage operation. Drop the
          // owned nodes and retry attaching on the next publish.
          removeLayer();
        }
      }

      function refreshTheme() {
        if (!mounted || disposed) return;
        // ThemeRuntime may rebuild its composed layers on a theme change, so
        // replace our conditional token layer before repainting the scrim.
        syncWallpaperTokens(true);
        publish();
      }

      function isTokenLayerSyncing() {
        return wallpaperTokenApplying || glassTokenApplying;
      }

      // Register the readability token layer only while an image is active.
      // overrideTokens() and its disposer may emit theme/change synchronously;
      // the apply-level listener ignores those while this guard is set, just
      // as it ignores a teardown-triggered event while the controller unmounts.
      function syncWallpaperTokens(forceReplace) {
        if (wallpaperTokenApplying) return;
        const shouldApply = mounted && !disposed && settings.enabled === true
          && Boolean(active && active.displayUrl);
        if (!shouldApply) {
          const release = wallpaperTokenDispose;
          wallpaperTokenDispose = null;
          wallpaperTokenKey = '';
          if (!release) return;
          wallpaperTokenApplying = true;
          try {
            release();
          } catch (_) {} finally {
            wallpaperTokenApplying = false;
          }
          return;
        }
        const tint = currentProfile().tintCast === 'cool' ? 'cool' : 'neutral';
        if (wallpaperTokenDispose && !forceReplace && wallpaperTokenKey === tint) return;
        wallpaperTokenApplying = true;
        try {
          const release = wallpaperTokenDispose;
          wallpaperTokenDispose = null;
          wallpaperTokenKey = '';
          if (release) {
            try {
              release();
            } catch (_) {}
          }
          if (!mounted || disposed || settings.enabled !== true || !active
            || typeof active.displayUrl !== 'string') return;
          const nextDispose = ctx.theme.overrideTokens(BACKDROP_TOKENS_SOURCE, wallpaperTokensForTint(tint));
          wallpaperTokenDispose = typeof nextDispose === 'function' ? nextDispose : () => {};
          wallpaperTokenKey = tint;
        } catch (_) {
          wallpaperTokenDispose = null;
          wallpaperTokenKey = '';
        } finally {
          wallpaperTokenApplying = false;
        }
      }

      // ---- IndexedDB (one short-lived connection per transaction) ----------
      function closeDb(db) {
        if (!db) return;
        openDbs.delete(db);
        try { db.close(); } catch (_) {}
      }

      function openDb() {
        return new Promise((resolve, reject) => {
          let request;
          try {
            if (typeof indexedDB === 'undefined' || !indexedDB) {
              reject(new Error('IndexedDB is unavailable'));
              return;
            }
            request = indexedDB.open(BACKDROP_DB_NAME, BACKDROP_DB_VERSION);
          } catch (openError) {
            reject(openError);
            return;
          }
          let settled = false;
          let timer = null;
          const failOpen = (reason) => {
            if (settled) return;
            settled = true;
            if (timer !== null) {
              clearTimeout(timer);
              timer = null;
            }
            reject(reason instanceof Error ? reason : new Error('IndexedDB open failed'));
          };
          timer = setTimeout(() => {
            timer = null;
            try {
              if (request.transaction) request.transaction.abort();
            } catch (_) {}
            failOpen(new Error('IndexedDB open timed out'));
          }, BACKDROP_DB_TIMEOUT_MS);
          request.onupgradeneeded = () => {
            try {
              const db = request.result;
              if (!db.objectStoreNames.contains(BACKDROP_DB_STORE)) {
                db.createObjectStore(BACKDROP_DB_STORE);
              }
            } catch (upgradeError) {
              try { if (request.transaction) request.transaction.abort(); } catch (_) {}
              // Even an abandoned (timed-out) open must create its store if
              // the browser later delivers the upgrade, otherwise a version-1
              // database without the store would poison every retry.
              if (!settled) failOpen(upgradeError);
            }
          };
          request.onerror = () => {
            failOpen(request.error || new Error('IndexedDB open failed'));
          };
          request.onblocked = () => {
            failOpen(new Error('IndexedDB open was blocked'));
          };
          request.onsuccess = () => {
            const db = request.result;
            // A blocked request may still succeed later. Close the abandoned
            // handle instead of leaving it open without an owner.
            if (settled) {
              closeDb(db);
              return;
            }
            settled = true;
            if (timer !== null) {
              clearTimeout(timer);
              timer = null;
            }
            try {
              db.onversionchange = () => { closeDb(db); };
              db.onerror = () => { closeDb(db); };
              db.onclose = () => { openDbs.delete(db); };
            } catch (_) {}
            openDbs.add(db);
            resolve(db);
          };
        });
      }

      async function runDbTransaction(mode, makeRequest) {
        let db = null;
        try {
          db = await openDb();
          return await new Promise((resolve, reject) => {
            let transaction = null;
            let timer = null;
            let finished = false;
            const settle = (handler, value) => {
              if (finished) return;
              finished = true;
              if (timer !== null) {
                clearTimeout(timer);
                timer = null;
              }
              handler(value);
            };
            try {
              transaction = db.transaction(BACKDROP_DB_STORE, mode);
              const store = transaction.objectStore(BACKDROP_DB_STORE);
              const request = makeRequest(store);
              let result;
              let requestError = null;
              request.onsuccess = () => { result = request.result; };
              request.onerror = () => {
                requestError = request.error || new Error('IndexedDB request failed');
              };
              timer = setTimeout(() => {
                settle(reject, new Error('IndexedDB transaction timed out'));
                try {
                  transaction.abort();
                } catch (_) {}
                closeDb(db);
              }, BACKDROP_DB_TIMEOUT_MS);
              transaction.oncomplete = () => { settle(resolve, result); };
              transaction.onerror = () => {
                settle(reject, transaction.error || requestError || new Error('IndexedDB transaction failed'));
              };
              transaction.onabort = () => {
                settle(reject, transaction.error || requestError || new Error('IndexedDB transaction aborted'));
              };
            } catch (transactionError) {
              settle(reject, transactionError);
            }
          });
        } finally {
          closeDb(db);
        }
      }

      function readStoredBackdropRecord() {
        return runDbTransaction('readonly', (store) => store.get(BACKDROP_DB_KEY));
      }

      async function writeStoredBackdropRecord(record) {
        await runDbTransaction('readwrite', (store) => store.put(record, BACKDROP_DB_KEY));
      }

      async function deleteStoredBackdropRecord() {
        await runDbTransaction('readwrite', (store) => store.delete(BACKDROP_DB_KEY));
      }

      async function restoreStoredBackdropRecord(previousRecord) {
        try {
          if (previousRecord) await writeStoredBackdropRecord(previousRecord);
          else await deleteStoredBackdropRecord();
          return true;
        } catch (_) {
          return false;
        }
      }

      // ---- Image decode probes --------------------------------------------
      function cancelPendingProbe() {
        const pending = pendingProbe;
        pendingProbe = null;
        if (pending) {
          try { pending.cancel(); } catch (_) {}
        }
      }

      function probeImage(src, options) {
        cancelPendingProbe();
        return new Promise((resolve) => {
          let image;
          let settled = false;
          let timer = null;
          let handle = null;
          const finish = (result) => {
            if (settled) return;
            settled = true;
            if (timer !== null) {
              clearTimeout(timer);
              timer = null;
            }
            if (image) {
              image.onload = null;
              image.onerror = null;
              if (!result || !result.ok) {
                // Detach first, then actively release an in-flight or failed
                // probe. Clearing these attributes lets the browser abort it.
                try { image.srcset = ''; } catch (_) {}
                try { image.removeAttribute('srcset'); } catch (_) {}
                try { image.src = ''; } catch (_) {}
                try { image.removeAttribute('src'); } catch (_) {}
              }
            }
            if (pendingProbe === handle) pendingProbe = null;
            resolve(result);
          };
          handle = { cancel: () => { finish({ ok: false, reason: 'cancelled' }); } };
          pendingProbe = handle;
          try {
            image = new Image();
            image.referrerPolicy = 'no-referrer';
            image.setAttribute('referrerpolicy', 'no-referrer');
            image.decoding = 'async';
          } catch (_) {
            finish({ ok: false, reason: 'decode' });
            return;
          }
          image.onload = () => {
            if (settled) return;
            const width = image.naturalWidth;
            const height = image.naturalHeight;
            if (!(typeof width === 'number' && typeof height === 'number'
              && Number.isFinite(width) && Number.isFinite(height) && width > 0 && height > 0)) {
              finish({ ok: false, reason: 'decode' });
              return;
            }
            if (options && options.maxPixels && width * height > options.maxPixels) {
              finish({ ok: false, reason: 'tooManyPixels' });
              return;
            }
            const brightness = options && options.sampleBrightness
              ? sampleLocalBackdropBrightness(image)
              : null;
            finish({ ok: true, width, height, brightness });
          };
          image.onerror = () => { finish({ ok: false, reason: 'decode' }); };
          timer = setTimeout(() => {
            timer = null;
            finish({ ok: false, reason: 'timeout' });
          }, BACKDROP_PROBE_TIMEOUT_MS);
          try {
            image.src = src;
          } catch (_) {
            finish({ ok: false, reason: 'decode' });
          }
        });
      }

      // Binary header dimension reader: rejects oversized local images before
      // any Image/ImageBitmap decode can allocate the full bitmap.
      async function readImageHeaderDimensions(blob) {
        try {
          const bytes = new Uint8Array(await blob.slice(0, 262144).arrayBuffer());
          const view = new DataView(bytes.buffer);
          const ascii = (offset, length) => String.fromCharCode(...bytes.subarray(offset, offset + length));
          if (bytes.length >= 24 && bytes[0] === 0x89 && ascii(1, 3) === 'PNG'
            && ascii(12, 4) === 'IHDR') {
            return { type: 'png', width: view.getUint32(16, false), height: view.getUint32(20, false) };
          }
          if (bytes.length >= 30 && ascii(0, 4) === 'RIFF' && ascii(8, 4) === 'WEBP') {
            const chunk = ascii(12, 4);
            if (chunk === 'VP8X') {
              return {
                type: 'webp', width: 1 + (bytes[24] | (bytes[25] << 8) | (bytes[26] << 16)),
                height: 1 + (bytes[27] | (bytes[28] << 8) | (bytes[29] << 16)),
              };
            }
            if (chunk === 'VP8 ' && bytes[23] === 0x9d && bytes[24] === 0x01 && bytes[25] === 0x2a) {
              return { type: 'webp', width: view.getUint16(26, true) & 0x3fff, height: view.getUint16(28, true) & 0x3fff };
            }
            if (chunk === 'VP8L' && bytes[20] === 0x2f) {
              const bits = view.getUint32(21, true);
              return { type: 'webp', width: 1 + (bits & 0x3fff), height: 1 + ((bits >>> 14) & 0x3fff) };
            }
          }
          if (bytes.length >= 4 && bytes[0] === 0xff && bytes[1] === 0xd8) {
            let offset = 2;
            while (offset + 9 < bytes.length) {
              if (bytes[offset] !== 0xff) { offset += 1; continue; }
              let marker = bytes[offset + 1];
              while (marker === 0xff && offset + 2 < bytes.length) { offset += 1; marker = bytes[offset + 1]; }
              offset += 2;
              if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) continue;
              if (marker === 0xda || marker === 0xd9) break;
              if (offset + 2 > bytes.length) break;
              const length = view.getUint16(offset, false);
              const isSof = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
              if (isSof && offset + 7 <= bytes.length) {
                return { type: 'jpeg', height: view.getUint16(offset + 3, false), width: view.getUint16(offset + 5, false) };
              }
              if (length < 2) break;
              offset += length;
            }
          }
        } catch (_) {}
        return null;
      }

      async function probeLocalBlob(blob) {
        const header = await readImageHeaderDimensions(blob);
        if (header && header.width > 0 && header.height > 0
          && header.width * header.height > BACKDROP_MAX_PIXELS) {
          return { ok: false, reason: 'tooManyPixels' };
        }
        let temporaryUrl;
        try {
          temporaryUrl = URL.createObjectURL(blob);
        } catch (_) {
          return { ok: false, reason: 'decode' };
        }
        try {
          return await probeImage(temporaryUrl, {
            maxPixels: BACKDROP_MAX_PIXELS,
            sampleBrightness: true,
          });
        } finally {
          revokeObjectUrl(temporaryUrl);
        }
      }

      // ---- Startup restoration ---------------------------------------------
      async function initialize() {
        const token = beginOperation();
        busy = 'loading';
        error = null;
        try {
        const loaded = readBackdropSettings(resolvedProfileId());
          if (!isCurrent(token)) return;
          settings = loaded.settings;
          error = loaded.error || null;
          if (error) {
            busy = null;
            publish();
            return;
          }
          // Apply the saved appearance before any wallpaper await. Reading the
          // local blob is asynchronous, but the control state, enabled marker,
          // token layers and root variables are live from this first publish.
          publish();
          if (settings.kind === 'none') {
            busy = null;
            active = null;
            publish();
            return;
          }
          if (settings.kind === 'url') {
            if (!settings.url) {
              busy = null;
              error = BACKDROP_ERROR.LOAD_FAILED;
              publish();
              return;
            }
            // The persisted URL is HTTPS-validated by sanitize. Health-check
            // it before calling it Active; offline/404/blocked images remain
            // saved so the card can offer Retry or Clear instead of lying.
            busy = 'checking';
            publish();
            const urlProbe = await probeImage(settings.url, {
              maxPixels: BACKDROP_MAX_PIXELS,
              sampleBrightness: false,
            });
            if (!isCurrent(token)) return;
            if (!urlProbe.ok) {
              busy = null;
              active = null;
              error = BACKDROP_ERROR.URL_UNAVAILABLE;
              publish();
              return;
            }
            active = {
              kind: 'url',
              displayUrl: settings.url,
              objectUrl: false,
              brightness: null,
              sourceName: null,
            };
            busy = null;
            error = null;
            publish();
            return;
          }

          let record;
          try {
            record = await readStoredBackdropRecord();
          } catch (_) {
            if (!isCurrent(token)) return;
            busy = null;
            active = null;
            error = BACKDROP_ERROR.LOAD_FAILED;
            publish();
            return;
          }
          if (!isCurrent(token)) return;
          if (!isUsableBackdropRecord(record)) {
            busy = null;
            active = null;
            error = BACKDROP_ERROR.LOAD_FAILED;
            publish();
            return;
          }
          const probe = await probeLocalBlob(record.blob);
          if (!isCurrent(token)) return;
          if (!probe.ok) {
            busy = null;
            active = null;
            error = BACKDROP_ERROR.LOAD_FAILED;
            publish();
            return;
          }
          let displayUrl;
          try {
            displayUrl = URL.createObjectURL(record.blob);
          } catch (_) {
            busy = null;
            active = null;
            error = BACKDROP_ERROR.LOAD_FAILED;
            publish();
            return;
          }
          active = {
            kind: 'local',
            displayUrl,
            objectUrl: true,
            brightness: typeof probe.brightness === 'number' && Number.isFinite(probe.brightness)
              ? probe.brightness
              : null,
            sourceName: backdropRecordName(record),
          };
          busy = null;
          error = null;
          publish();
        } catch (_) {
          if (!isCurrent(token)) return;
          busy = null;
          active = null;
          error = BACKDROP_ERROR.LOAD_FAILED;
          publish();
        }
      }

      // ---- Local image choice ----------------------------------------------
      async function chooseFile(file) {
        if (!canAct()) return false;
        const token = beginOperation();
        error = null;
        try {
          if (!file || typeof file.type !== 'string' || typeof file.size !== 'number'
            || !BACKDROP_MIME_TYPES.includes(file.type)) {
            error = BACKDROP_ERROR.BAD_TYPE;
            publish();
            return false;
          }
          if (!(file.size > 0 && file.size <= BACKDROP_MAX_FILE_BYTES)) {
            error = BACKDROP_ERROR.BAD_SIZE;
            publish();
            return false;
          }

          busy = 'checking';
          publish();
          const probe = await probeLocalBlob(file);
          if (!isCurrent(token)) return false;
          if (!probe.ok) {
            busy = null;
            error = probe.reason === 'tooManyPixels'
              ? BACKDROP_ERROR.TOO_MANY_PIXELS
              : BACKDROP_ERROR.BAD_DECODE;
            publish();
            return false;
          }

          busy = 'saving';
          publish();
          let previousRecord;
          try {
            previousRecord = await readStoredBackdropRecord();
          } catch (_) {
            if (isCurrent(token)) {
              busy = null;
              error = BACKDROP_ERROR.SAVE_FAILED;
              publish();
            }
            return false;
          }
          if (!isCurrent(token)) return false;
          if (previousRecord === undefined) previousRecord = null;

          const record = createBackdropRecord(file);
          try {
            await writeStoredBackdropRecord(record);
          } catch (_) {
            if (isCurrent(token)) {
              busy = null;
              error = BACKDROP_ERROR.SAVE_FAILED;
              publish();
            }
            return false;
          }
          if (!isCurrent(token)) {
            // Teardown or a superseding attempt arrived while the Blob was
            // committing. Settings were not written, so restore the prior record.
            await restoreStoredBackdropRecord(previousRecord);
            return false;
          }

          const previousSettings = settings;
          const nextSettings = {
            ...previousSettings,
            kind: 'local',
            url: null,
          };
          if (!writeBackdropSettings(nextSettings)) {
            await restoreStoredBackdropRecord(previousRecord);
            if (isCurrent(token)) {
              busy = null;
              error = BACKDROP_ERROR.SAVE_FAILED;
              publish();
            }
            return false;
          }

          let displayUrl;
          try {
            // The active layer uses the Blob just persisted in IndexedDB.
            displayUrl = URL.createObjectURL(record.blob);
          } catch (_) {
            writeBackdropSettings(previousSettings);
            await restoreStoredBackdropRecord(previousRecord);
            if (isCurrent(token)) {
              // Keep the snapshot on the still-valid previous image even if a
              // best-effort rollback write or restore failed. Reset/retry stays
              // available, and the error below reports the failed save.
              settings = previousSettings;
              busy = null;
              error = BACKDROP_ERROR.SAVE_FAILED;
              publish();
            }
            return false;
          }
          if (!isCurrent(token)) {
            writeBackdropSettings(previousSettings);
            await restoreStoredBackdropRecord(previousRecord);
            if (!mounted) settings = previousSettings;
            return false;
          }

          const previousActive = active;
          settings = nextSettings;
          active = {
            kind: 'local',
            displayUrl,
            objectUrl: true,
            brightness: typeof probe.brightness === 'number' && Number.isFinite(probe.brightness)
              ? probe.brightness
              : null,
            sourceName: backdropRecordName(record),
          };
          busy = null;
          error = null;
          publish();
          releaseReplacedObjectUrl(previousActive, active);
          return true;
        } catch (_) {
          if (isCurrent(token)) {
            busy = null;
            error = BACKDROP_ERROR.SAVE_FAILED;
            publish();
          }
          return false;
        }
      }

      // ---- Explicit HTTPS URL apply ----------------------------------------
      async function applyUrl(rawValue) {
        if (!canAct()) return false;
        const token = beginOperation();
        error = null;
        try {
          const url = validateBackdropUrl(rawValue);
          if (url === null) {
            error = BACKDROP_ERROR.BAD_URL;
            publish();
            return false;
          }
          const previousSettings = settings;
          busy = 'checking';
          publish();
          const probe = await probeImage(url, {
            maxPixels: BACKDROP_MAX_PIXELS,
            sampleBrightness: false,
          });
          if (!isCurrent(token)) return false;
          if (!probe.ok) {
            busy = null;
            error = probe.reason === 'tooManyPixels'
              ? BACKDROP_ERROR.TOO_MANY_PIXELS
              : BACKDROP_ERROR.BAD_DECODE;
            publish();
            return false;
          }

          busy = 'saving';
          publish();
          const nextSettings = {
            ...previousSettings,
            kind: 'url',
            url,
          };
          if (!writeBackdropSettings(nextSettings)) {
            busy = null;
            error = BACKDROP_ERROR.SAVE_FAILED;
            publish();
            return false;
          }

          if (previousSettings.kind === 'local') {
            let deleted = false;
            try {
              await deleteStoredBackdropRecord();
              deleted = true;
            } catch (_) {}
            if (!isCurrent(token)) return false;
            if (!deleted) {
              writeBackdropSettings(previousSettings);
              if (isCurrent(token)) {
                // Whether or not the rollback write succeeds, keep showing the
                // previous image and its settings together rather than a new
                // snapshot with an old active layer. Reset/retry remains usable.
                settings = previousSettings;
                busy = null;
                error = BACKDROP_ERROR.SAVE_FAILED;
                publish();
              }
              return false;
            }
          }
          if (!isCurrent(token)) return false;

          const previousActive = active;
          settings = nextSettings;
          active = {
            kind: 'url',
            displayUrl: url,
            objectUrl: false,
            brightness: null,
            sourceName: null,
          };
          busy = null;
          error = null;
          publish();
          releaseReplacedObjectUrl(previousActive, active);
          return true;
        } catch (_) {
          if (isCurrent(token)) {
            busy = null;
            error = BACKDROP_ERROR.SAVE_FAILED;
            publish();
          }
          return false;
        }
      }

      // ---- Explicit reset / clear ------------------------------------------
      async function reset() {
        if (!canAct()) return false;
        const token = beginOperation();
        error = null;
        try {
          const previousSettings = settings;
          // Reset removes the wallpaper everywhere, but Blur and Dim are now
          // profile tuning: restore their defaults in the edited profile, or
          // in both profiles while Separate Profiles is Off (synced).
          const resetPreset = GLASS_DENSITY_PRESETS[currentProfile().glassDensity] || PROFILE_DEFAULTS;
          const resetPatch = { blur: resetPreset.blur, dim: resetPreset.dim };
          const nextProfiles = {
            dark: { ...settings.profiles.dark, ...resetPatch },
            light: { ...settings.profiles.light, ...resetPatch },
          };
          const nextSettings = {
            ...previousSettings,
            kind: 'none',
            url: null,
            profiles: nextProfiles,
          };
          busy = 'saving';
          publish();
          if (!writeBackdropSettings(nextSettings)) {
            busy = null;
            error = BACKDROP_ERROR.SAVE_FAILED;
            publish();
            return false;
          }
          // Reset is the recovery path. Only a local blob needs an IDB delete,
          // and even that deletion is best-effort: a broken/unavailable IDB
          // must never trap the user with an un-clearable wallpaper. The
          // settings commit above already removes every visible reference.
          if (previousSettings.kind === 'local') {
            try { await deleteStoredBackdropRecord(); } catch (_) {}
          }
          if (!isCurrent(token)) return false;
          const previousActive = active;
          settings = nextSettings;
          active = null;
          busy = null;
          error = null;
          publish();
          releaseReplacedObjectUrl(previousActive, null);
          return true;
        } catch (_) {
          if (isCurrent(token)) {
            busy = null;
            error = BACKDROP_ERROR.SAVE_FAILED;
            publish();
          }
          return false;
        }
      }

      // ---- Controlled appearance / tuning commits --------------------------
      // Every setter computes an immutable next document, writes the whole v4
      // payload, and publishes. A failed write leaves the in-memory state at
      // the previous value (rollback) and exposes an appearance error.
      function profilesEqual(left, right) {
        for (const id of PROFILE_IDS) {
          const a = left && left[id];
          const b = right && right[id];
          if (!a || !b) return false;
          for (const key of Object.keys(b)) {
            if (a[key] !== b[key]) return false;
          }
        }
        return true;
      }

      function profilesWithPatch(patch) {
        const profiles = settings.profiles;
        // v2.0.8: one unified profile for both native schemes. The resolved
        // slot is the live source; both retained internal slots mirror it.
        const resolved = resolvedProfileId();
        const base = { ...profiles[resolved], ...patch };
        return { dark: { ...base }, light: { ...base } };
      }

      function commitAppearance(nextSettings, changed) {
        if (!changed) {
          if (appearanceError) {
            appearanceError = null;
            publish();
          }
          return true;
        }
        if (!writeBackdropSettings(nextSettings)) {
          appearanceError = APPEARANCE_ERROR.SAVE_FAILED;
          publish();
          return false;
        }
        settings = nextSettings;
        appearanceError = null;
        publish();
        return true;
      }

      function setProfileSetting(key, input) {
        if (!canAct()) return false;
        let patch = null;
        if (Object.prototype.hasOwnProperty.call(NUMERIC_PROFILE_RANGES, key)) {
          const numeric = typeof input === 'number' ? input : Number(input);
          if (!Number.isFinite(numeric)) return false;
          const range = NUMERIC_PROFILE_RANGES[key];
          const value = clampInteger(numeric, range.min, range.max);
          patch = { [key]: value };
          // Any manual edit to a density-governed slider is a custom mix and
          // never snaps back to a nearby preset value.
          if (DENSITY_TUNING_KEYS.includes(key)) patch.glassDensity = 'custom';
        } else if (BOOLEAN_PROFILE_FIELDS.includes(key)) {
          if (typeof input !== 'boolean') return false;
          patch = { [key]: input };
        } else if (key === 'completionCue') {
          if (!COMPLETION_CUE_IDS.includes(input)) return false;
          patch = { completionCue: input };
        } else if (key === 'barStyle') {
          if (!BAR_STYLE_IDS.includes(input)) return false;
          patch = { barStyle: input };
        } else if (key === 'tintCast') {
          if (!TINT_CAST_IDS.includes(input)) return false;
          patch = { tintCast: input };
        } else {
          return false;
        }
        const nextProfiles = profilesWithPatch(patch);
        const changed = !profilesEqual(settings.profiles, nextProfiles);
        return commitAppearance({ ...settings, profiles: nextProfiles }, changed);
      }

      // Zero-lag slider preview: writes only the single CSS property that
      // controls the dragged field. No storage, snapshot, React or wallpaper
      // work occurs here; commit happens once on release/key-up/blur.
      function previewProfileSetting(key, input) {
        if (!mounted || disposed || settings.enabled !== true) return false;
        const range = NUMERIC_PROFILE_RANGES[key];
        if (!range) return false;
        const numeric = typeof input === 'number' ? input : Number(input);
        if (!Number.isFinite(numeric)) return false;
        const value = clampInteger(numeric, range.min, range.max);
        const root = document.documentElement;
        try {
          if (key === 'surfaceOpacity') root.style.setProperty('--gg-surface-opacity', formatUnitRatio(value));
          else if (key === 'dim') root.style.setProperty('--gg-background-dim', formatUnitRatio(value));
          else if (key === 'vignette') root.style.setProperty('--gg-vignette', formatUnitRatio(value));
          else if (key === 'flowSpeed') {
            root.style.setProperty('--gg-motion-duration', formatFlowDuration(value));
            root.style.setProperty('--gg-motion-slow', formatSlowAccentDuration(value));
            root.style.setProperty('--gg-bar-active-duration', formatBarMotionDuration(BAR_MOTION_BASE_SECONDS.active, value));
          }
          return true;
        } catch (_) { return false; }
      }

      function setGlassDensity(presetId) {
        if (!canAct()) return false;
        if (!Object.prototype.hasOwnProperty.call(GLASS_DENSITY_PRESETS, presetId)) return false;
        const preset = GLASS_DENSITY_PRESETS[presetId];
        const nextProfiles = profilesWithPatch({
          glassDensity: preset.glassDensity,
          surfaceOpacity: preset.surfaceOpacity,
          rimLight: preset.rimLight,
          blur: preset.blur,
          dim: preset.dim,
        });
        const changed = !profilesEqual(settings.profiles, nextProfiles);
        return commitAppearance({ ...settings, profiles: nextProfiles }, changed);
      }

      function setAccentPreset(id) {
        if (!canAct()) return false;
        if (!ACCENT_PRESET_IDS.includes(id)) return false;
        return commitAppearance({ ...settings, accentPreset: id }, settings.accentPreset !== id);
      }

      function setCustomAccentHex(input) {
        if (!canAct()) return false;
        const normalized = normalizeHexColor(input);
        if (normalized === null) return false;
        // A committed value supersedes any trailing non-persisting preview,
        // including the unchanged-value fast path that does not publish.
        accentPreview = null;
        return commitAppearance(
          { ...settings, customAccentHex: normalized },
          settings.customAccentHex !== normalized,
        );
      }

      function setSeparateProfiles(flag) {
        if (!canAct()) return false;
        if (typeof flag !== 'boolean') return false;
        const base = { ...settings.profiles[resolvedProfileId()] };
        const profiles = { dark: { ...base }, light: { ...base } };
        const changed = settings.separateProfiles !== true || !profilesEqual(settings.profiles, profiles);
        return commitAppearance({ ...settings, separateProfiles: true, profiles }, changed);
      }

      function setEnabled(flag) {
        if (!canAct()) return false;
        if (typeof flag !== 'boolean') return false;
        return commitAppearance({ ...settings, enabled: flag }, settings.enabled !== flag);
      }

      function resetAppearance() {
        if (!canAct()) return false;
        // Master enable and every audio/completion preference are intentionally
        // left untouched; only visual/profile appearance is reset.
        const nextSettings = resetAppearanceSettings(settings);
        const changed = settings.accentPreset !== nextSettings.accentPreset
          || settings.customAccentHex !== nextSettings.customAccentHex
          || settings.separateProfiles !== nextSettings.separateProfiles
          || !profilesEqual(settings.profiles, nextSettings.profiles);
        return commitAppearance(nextSettings, changed);
      }

      async function decodeChimeForValidation(blob) {
        const Ctor = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
        if (typeof Ctor !== 'function') return true;
        let context = null;
        try {
          context = new Ctor();
          const bytes = await blob.arrayBuffer();
          await new Promise((resolve, reject) => {
            try {
              const maybe = context.decodeAudioData(bytes, resolve, reject);
              if (maybe && typeof maybe.then === 'function') maybe.then(resolve, reject);
            } catch (error) { reject(error); }
          });
          return true;
        } catch (_) {
          return false;
        } finally {
          if (context) { try { const closed = context.close(); if (closed && closed.catch) closed.catch(() => {}); } catch (_) {} }
        }
      }

      function setChimeSound(input) {
        if (!mounted || disposed || chimeBusy) return false;
        const choosingCustom = input === 'custom';
        if (choosingCustom) {
          if (settings.hasCustom !== true || !customChimeBlob
            || validateChimeFile(customChimeBlob) !== null) return false;
        } else if (!BUILTIN_CHIME_IDS.includes(input)) return false;
        if (settings.chimeSound === input) {
          if (chimeError) { chimeError = null; publish(); }
          return true;
        }
        const nextSettings = { ...settings, chimeSound: input };
        if (!writeBackdropSettings(nextSettings)) {
          chimeError = CHIME_ERROR.SAVE_FAILED;
          publish();
          return false;
        }
        settings = nextSettings;
        chimeError = null;
        publish();
        if (cueEngine && typeof cueEngine.prewarm === 'function') {
          try { cueEngine.prewarm(); } catch (_) {}
        }
        return true;
      }

      async function chooseChimeFile(file) {
        if (!mounted || disposed || chimeBusy) return false;
        chimeError = null;
        const invalid = validateChimeFile(file);
        if (invalid) { chimeError = invalid; publish(); return false; }
        chimeBusy = true;
        publish();
        try {
          const decoded = await decodeChimeForValidation(file);
          if (!mounted || disposed) return false;
          if (!decoded) { chimeError = CHIME_ERROR.DECODE_FAILED; chimeBusy = false; publish(); return false; }
          const rawName = typeof file.name === 'string' ? file.name.trim() : '';
          const name = (rawName || 'Custom Chime').slice(0, CHIME_MAX_NAME_LENGTH);
          const record = { blob: file, name, type: file.type, updatedAt: Date.now() };
          const nextSettings = { ...settings, hasCustom: true, customChimeName: name, chimeSound: 'custom' };
          let persisted;
          try {
            persisted = await persistChimeReplacement(chimeStore, record, () => {
              if (!mounted || disposed) return false;
              return writeBackdropSettings(nextSettings);
            });
          } catch (_) { persisted = { ok: false, stage: 'write', rollback: 'none', hadPrevious: false }; }
          if (!persisted.ok) {
            if (!mounted || disposed) return false;
            chimeError = CHIME_ERROR.SAVE_FAILED; chimeBusy = false; publish(); return false;
          }
          if (!mounted || disposed) return false;
          settings = nextSettings;
          customChimeBlob = file;
          customChimeUnavailable = false;
          chimeError = null;
          chimeBusy = false;
          publish();
          return true;
        } catch (_) {
          if (mounted && !disposed) { chimeError = CHIME_ERROR.SAVE_FAILED; chimeBusy = false; publish(); }
          return false;
        }
      }

      async function resetChime() {
        if (!mounted || disposed || chimeBusy) return false;
        chimeBusy = true;
        publish();
        const nextSettings = { ...settings, hasCustom: false, customChimeName: '', chimeSound: PRIMARY_CHIME_SOUND };
        let removed;
        try {
          removed = await persistChimeRemoval(chimeStore, () => {
            if (!mounted || disposed) return false;
            return writeBackdropSettings(nextSettings);
          });
        } catch (_) { removed = { ok: false, stage: 'settings', deleted: false }; }
        if (!removed.ok) {
          if (mounted && !disposed) {
            chimeBusy = false; chimeError = CHIME_ERROR.SAVE_FAILED; publish();
          }
          return false;
        }
        if (!mounted || disposed) return false;
        settings = nextSettings;
        customChimeBlob = null;
        customChimeUnavailable = false;
        chimeError = removed.deleted ? null : CHIME_ERROR.SAVE_FAILED;
        chimeBusy = false;
        publish();
        return true;
      }

      async function initializeChime() {
        if (!mounted || disposed || !settings.hasCustom) {
          customChimeBlob = null;
          customChimeUnavailable = false;
          return;
        }
        try {
          const record = await chimeStore.read();
          if (!mounted || disposed) return;
          if (!record || typeof Blob === 'undefined' || !(record.blob instanceof Blob)
            || validateChimeFile(record.blob) !== null) {
            // The store answered but no usable audio exists. Reconcile the
            // stale metadata so the menu cannot offer an unplayable custom
            // entry. If the preferred sound was custom, fall back to Pulse
            // with the existing load-failed explanation.
            customChimeBlob = null;
            customChimeUnavailable = true;
            const wantedCustom = settings.chimeSound === 'custom';
            const nextSettings = {
              ...settings, hasCustom: false, customChimeName: '',
              chimeSound: wantedCustom ? PRIMARY_CHIME_SOUND : settings.chimeSound,
            };
            try { writeBackdropSettings(nextSettings); } catch (_) {}
            if (!mounted || disposed) return;
            settings = nextSettings;
            chimeError = wantedCustom ? CHIME_ERROR.LOAD_FAILED : null;
            publish();
            return;
          }
          customChimeBlob = record.blob;
          customChimeUnavailable = false;
          if (typeof record.name === 'string' && record.name && record.name !== settings.customChimeName) {
            const nextSettings = { ...settings, customChimeName: record.name.slice(0, CHIME_MAX_NAME_LENGTH) };
            if (writeBackdropSettings(nextSettings)) settings = nextSettings;
          }
          chimeError = null;
          publish();
        } catch (_) {
          if (!mounted || disposed) return;
          customChimeBlob = null;
          // A read failure may be transient. Keep the metadata so Remove is
          // available and a later reload can recover, but do not offer the
          // unavailable entry in the menu during this session.
          customChimeUnavailable = true;
          chimeError = settings.chimeSound === 'custom' ? CHIME_ERROR.LOAD_FAILED : null;
          publish();
        }
      }

      function testCue() {
        if (!cueEngine) return false;
        try {
          return cueEngine.preview();
        } catch (_) {
          return false;
        }
      }

      // ---- Immediate wallpaper slider commits ------------------------------
      // Blur and Dim now edit the resolved profile and are written to both
      // profiles in synced mode. They keep the M2 wallpaper error channel.
      function setAdjustment(field, input) {
        if (!canAct()) return false;
        let range;
        if (field === 'blur') range = BACKDROP_BLUR_RANGE;
        else if (field === 'dim') range = BACKDROP_DIM_RANGE;
        else return false;
        const numeric = typeof input === 'number' ? input : Number(input);
        if (!Number.isFinite(numeric)) return false;
        const value = clampInteger(numeric, range.min, range.max);
        const patch = { [field]: value };
        if (DENSITY_TUNING_KEYS.includes(field) && currentProfile().glassDensity !== 'custom') {
          patch.glassDensity = 'custom';
        }
        const nextProfiles = profilesWithPatch(patch);
        if (profilesEqual(settings.profiles, nextProfiles)) {
          if (error) {
            error = null;
            publish();
          }
          return true;
        }
        const nextSettings = { ...settings, profiles: nextProfiles };
        if (!writeBackdropSettings(nextSettings)) {
          error = BACKDROP_ERROR.SAVE_FAILED;
          publish();
          return false;
        }
        settings = nextSettings;
        error = null;
        appearanceError = null;
        publish();
        return true;
      }

      // ---- Lifecycle --------------------------------------------------------
      function start() {
        if (mounted) return;
        mounted = true;
        disposed = false;
        active = null;
        busy = null;
        error = null;
        appearanceError = null;
        chimeBusy = false;
        chimeError = null;
        customChimeBlob = null;
        customChimeUnavailable = false;
        settings = makeDefaultBackdropSettings();
        void initialize();
        void initializeChime();
      }

      function dispose() {
        if (disposed && !mounted) return;
        disposed = true;
        mounted = false;
        generation += 1;
        cancelPendingProbe();
        const previousActive = active;
        active = null;
        busy = null;
        appearanceError = null;
        customChimeBlob = null;
        customChimeUnavailable = false;
        chimeBusy = false;
        chimeError = null;
        stopMotionAndCues();
        syncGlassTokens(false);
        syncWallpaperTokens(false);
        removeLayer();
        applyAppearanceDom();
        try {
          if (typeof document !== 'undefined' && document.documentElement
            && document.documentElement.dataset) {
            delete document.documentElement.dataset.ggEnabled;
          }
        } catch (_) {}
        releaseReplacedObjectUrl(previousActive, null);
        for (const db of [...openDbs]) closeDb(db);
      }

      return {
        start,
        dispose,
        refreshTheme,
        isTokenLayerSyncing,
        getSnapshot,
        getRevision,
        subscribe,
        chooseFile,
        applyUrl,
        reset,
        setAdjustment,
        previewProfileSetting,
        setProfileSetting,
        setGlassDensity,
        setAccentPreset,
        setCustomAccentHex,
        previewCustomAccentHex,
        clearCustomAccentPreview,
        setSeparateProfiles,
        setEnabled,
        resetAppearance,
        chooseChimeFile,
        resetChime,
        setChimeSound,
        testCue,
      };
    }

    return {
      inject: ['theme', 'slots', 'locale'],

      apply(ctx) {
        let themeRevision = 0;
        const themeListeners = new Set();
        const backdrop = createBackdropController(ctx);

        // Legacy diagnostic shield is now owned by an effect and exists only
        // while the theme is enabled; teardown removes it completely.
        ctx.effect(() => {
          let shield = null;
          const syncShield = () => {
            const enabled = backdrop.getSnapshot().enabled === true;
            if (enabled) {
              if (!shield || !shield.isConnected) {
                shield = document.getElementById('dsh-gg-diagnostic-shield');
                if (!shield && document.head) {
                  shield = document.createElement('style');
                  shield.id = 'dsh-gg-diagnostic-shield';
                  shield.textContent = '#lg-m41-geom,#lg-m4-pacing{display:none!important;visibility:hidden!important;opacity:0!important;pointer-events:none!important}';
                  document.head.appendChild(shield);
                }
              }
            } else if (shield) {
              try { if (shield.parentNode) shield.parentNode.removeChild(shield); } catch (_) {}
              shield = null;
            }
          };
          const unsubscribe = backdrop.subscribe(syncShield);
          syncShield();
          return () => {
            try { unsubscribe(); } catch (_) {}
            if (shield) { try { if (shield.parentNode) shield.parentNode.removeChild(shield); } catch (_) {} shield = null; }
          };
        }, 'get-glassed: owned diagnostic shield');

        ctx.effect(() => ctx.on('theme/change', () => {
          // Our own token-layer registration/disposal emits theme/change.
          // Ignore it here so it can neither recurse nor resurrect a layer
          // during shutdown; real theme changes fall through exactly once.
          if (backdrop.isTokenLayerSyncing()) return;
          themeRevision += 1;
          for (const listener of [...themeListeners]) listener();
          backdrop.refreshTheme();
        }), 'get-glassed: theme subscription');

        const themeStore = {
          subscribe(listener) {
            themeListeners.add(listener);
            return () => { themeListeners.delete(listener); };
          },
          getRevision() { return themeRevision; },
        };

        ctx.effect(() => ctx.locale.register(LOCALE_NS, 'en', COPY.en), 'get-glassed: English copy');
        const t = ctx.locale.bind(LOCALE_NS);

        // The backdrop controller is created once per apply and owns every
        // layer node, URL, probe timer, DB handle and async callback it starts.
        // It also owns the enabled-gated material token layer, foreground
        // motion observers, run cue engine and root appearance handoff, so a
        // live Off switch disposes every one of them and On rebuilds them.
        ctx.effect(() => {
          backdrop.start();
          return () => { backdrop.dispose(); };
        }, 'get-glassed: backdrop controller');

        // Selecting a palette means selecting the matching durable built-in
        // scheme. The host writes it to user settings for us.
        const choose = (colorScheme) => {
          ctx.theme.setTheme(colorScheme === 'dark' ? 'dark' : 'light');
        };

        // The stylesheet can stay mounted while Get Glassed! is off; it is the
        // data-get-glass-active attribute that activates every scoped
        // declaration. The controller's external store flips that marker live
        // and unregisters/registers the host token override alongside it.
        function GlassOverlay() {
          React.useSyncExternalStore(backdrop.subscribe, backdrop.getSnapshot);
          const enabled = backdrop.getSnapshot().enabled === true;
          if (!enabled) return null;
          return h('style', {
            'data-dsh-get-glass': '',
            'data-get-glass-active': '',
          }, CSS);
        }

        function PaletteCard() {
          React.useSyncExternalStore(themeStore.subscribe, themeStore.getRevision);
          React.useSyncExternalStore(
            (listener) => ctx.locale.subscribe(listener),
            () => ctx.locale.getSnapshot().revision,
          );
          React.useSyncExternalStore(backdrop.subscribe, backdrop.getSnapshot);
          const theme = ctx.theme.getTheme();
          const bg = backdrop.getSnapshot();
          const active = theme.active.colorScheme === 'dark' ? 'dark' : 'light';
          const enabled = bg.enabled === true;
          const busy = Boolean(bg.busy);
          const profile = bg.profiles[active] || bg.profile;
          const isLight = active === 'light';
          const selectedAccent = ACCENT_PRESET_IDS.includes(bg.accentPreset) ? bg.accentPreset : DEFAULT_ACCENT_PRESET;
          const option = (id, badge, name) => h('button', {
            type: 'button',
            className: 'dsh-gg-palette',
            'data-palette': badge,
            'aria-pressed': active === id ? 'true' : 'false',
            onClick: () => { choose(id === 'dark' ? 'dark' : 'light'); },
          },
          h('span', { className: 'dsh-gg-orb', 'data-palette': badge, 'aria-hidden': 'true' }),
          h('span', { className: 'dsh-gg-palette-name' }, t(name)));

          const surfaceOpacityId = React.useId();
          const vignetteId = React.useId();
          const flowSpeedId = React.useId();
          const barStyleId = React.useId();
          const completionCueId = React.useId();
          const chimeVolumeId = React.useId();
          const minRunDurationId = React.useId();
          const blurId = React.useId();
          const dimId = React.useId();
          const accentListId = React.useId();
          const accentHexInputId = React.useId();
          const accentHexErrorId = React.useId();
          const chimeListId = React.useId();
          const fileInputRef = React.useRef(null);
          const chimeInputRef = React.useRef(null);
          const hexTimerRef = React.useRef(null);
          const colorInputRef = React.useRef(null);
          const hexInputRef = React.useRef(null);
          const barModeButtonsRef = React.useRef({});
          const pickerRafRef = React.useRef(null);
          const pickerPreviewTimerRef = React.useRef(null);
          const pickerPendingHexRef = React.useRef(null);
          const pickerContextRef = React.useRef({ active, busy, persisted: bg.customAccentHex });
          pickerContextRef.current = { active, busy, persisted: bg.customAccentHex };
          const [urlDraft, setUrlDraft] = React.useState('');
          const [dropActive, setDropActive] = React.useState(false);
          const [openMenu, setOpenMenu] = React.useState(null);
          const [hexError, setHexError] = React.useState(false);
          const cancelPendingHexCommit = () => {
            if (hexTimerRef.current !== null) {
              clearTimeout(hexTimerRef.current);
              hexTimerRef.current = null;
            }
          };
          React.useEffect(() => {
            if (bg.chimeBusy) setOpenMenu((current) => (current === 'chimeSound' ? null : current));
          }, [bg.chimeBusy]);
          React.useEffect(() => {
            setOpenMenu((current) => (current === 'chimeSound' ? null : current));
          }, [bg.hasCustom, bg.customChimeName, bg.chimeSound]);
          React.useEffect(() => {
            // A persisted change, entering/leaving Custom or a busy transition
            // resets the editable text to the current valid persisted colour.
            // Cancel stale pending commits and clear any obsolete draft error
            // when the custom editor is remounted or disabled.
            cancelPendingHexCommit();
            const resetState = customHexEditorReset(bg.customAccentHex);
            setHexError(resetState.error);
            try {
              if (hexInputRef.current) hexInputRef.current.value = resetState.value;
            } catch (_) {}
          }, [selectedAccent, busy, bg.customAccentHex]);
          React.useEffect(() => () => { cancelPendingHexCommit(); }, []);
          // M4 native color picker: React only renders the controlled node.
          // Native input/change/blur listeners are owned here so continuous
          // drag input does rAF-only local preview DOM writes (no React state,
          // no publish, no persistence). A trailing 150ms pauses applies a
          // non-persisting :root accent preview; change/blur commit persist.
          React.useEffect(() => {
            if (selectedAccent !== 'custom') return undefined;
            const input = colorInputRef.current;
            if (!input || typeof input.addEventListener !== 'function') return undefined;
            let disposed = false;
            let rafFallback = false;
            const hasRaf = typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function';
            const cancelRaf = () => {
              const handle = pickerRafRef.current;
              if (handle === null) return;
              pickerRafRef.current = null;
              try {
                if (hasRaf && !rafFallback) window.cancelAnimationFrame(handle);
                else clearTimeout(handle);
              } catch (_) {}
            };
            const clearTrailing = () => {
              const timer = pickerPreviewTimerRef.current;
              if (timer === null) return;
              pickerPreviewTimerRef.current = null;
              clearTimeout(timer);
            };
            const clearPending = () => {
              cancelRaf();
              clearTrailing();
              pickerPendingHexRef.current = null;
            };
            const resetLocalPreview = () => {
              const ctx = pickerContextRef.current;
              previewAccentInControl(colorInputRef.current, hexInputRef.current, ctx.active, ctx.persisted);
            };
            const onNativeInput = (event) => {
              const ctx = pickerContextRef.current;
              if (ctx.busy) return;
              const normalized = normalizeHexColor(
                event && event.target ? event.target.value : input.value,
              );
              if (normalized === null) return;
              // Picker interaction supersedes an unfinished text debounce.
              cancelPendingHexCommit();
              pickerPendingHexRef.current = normalized;
              clearTrailing();
              pickerPreviewTimerRef.current = setTimeout(() => {
                pickerPreviewTimerRef.current = null;
                if (disposed) return;
                const pending = pickerPendingHexRef.current;
                if (pending === null) return;
                backdrop.previewCustomAccentHex(pending);
              }, 150);
              if (pickerRafRef.current !== null) return;
              const paint = () => {
                pickerRafRef.current = null;
                if (disposed) return;
                const pending = pickerPendingHexRef.current;
                if (pending === null) return;
                const live = pickerContextRef.current;
                if (live.busy) return;
                previewAccentInControl(
                  colorInputRef.current,
                  hexInputRef.current,
                  live.active,
                  pending,
                );
              };
              if (hasRaf) {
                try {
                  pickerRafRef.current = window.requestAnimationFrame(paint);
                } catch (_) {
                  rafFallback = true;
                  pickerRafRef.current = setTimeout(paint, 16);
                }
              } else {
                rafFallback = true;
                pickerRafRef.current = setTimeout(paint, 16);
              }
            };
            const commitPicker = (event) => {
              const ctx = pickerContextRef.current;
              if (ctx.busy) return;
              let normalized = null;
              if (event && event.type === 'change' && event.target) {
                normalized = normalizeHexColor(event.target.value);
              }
              if (normalized === null) normalized = pickerPendingHexRef.current;
              clearPending();
              cancelPendingHexCommit();
              if (normalized === null) return;
              const applied = backdrop.setCustomAccentHex(normalized);
              if (applied) {
                setHexError(false);
                try { if (hexInputRef.current) hexInputRef.current.value = normalized; } catch (_) {}
              } else {
                resetLocalPreview();
              }
            };
            input.addEventListener('input', onNativeInput);
            input.addEventListener('change', commitPicker);
            input.addEventListener('blur', commitPicker);
            // A committed hex publishes a new snapshot and React may replace
            // both custom inputs while reconciling this editor. Native
            // listeners belong to the DOM node, not to the component: rebind
            // them whenever the persisted colour changes, otherwise the
            // replacement swatch looks interactive but silently ignores every
            // later pick. The first selection worked; the second did not.
            return () => {
              disposed = true;
              clearPending();
              try { input.removeEventListener('input', onNativeInput); } catch (_) {}
              try { input.removeEventListener('change', commitPicker); } catch (_) {}
              try { input.removeEventListener('blur', commitPicker); } catch (_) {}
              try { backdrop.clearCustomAccentPreview(); } catch (_) {}
              try { resetLocalPreview(); } catch (_) {}
            };
          }, [selectedAccent, bg.customAccentHex]);

          // Disabled state: the theme stylesheet is intentionally unmounted,
          // so never leave the host's Settings page with raw unstyled plugin
          // controls. Render one self-contained native-token card whose only
          // action is the master switch; enabling mounts the full appearance
          // editor and its scoped styles immediately.
          if (!enabled) {
            const ink = 'var(--dsw-alias-label-primary, #e6e9ef)';
            const ink2 = 'var(--dsw-alias-label-secondary, #b6bdc9)';
            const line = 'var(--dsw-alias-border-l2, rgba(127, 137, 153, 0.34))';
            const surface = 'var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-layer-1, #1c2028))';
            const radius = '999px';
            return h('div', {
              className: 'dsh-gg-row dsh-gg-off-row',
              style: { minWidth: 0, padding: '16px 0', borderBottom: `0.5px solid ${line}` },
            }, h('section', {
              className: 'dsh-gg-card dsh-gg-off-card',
              'aria-labelledby': 'dsh-get-glassed-title',
              style: {
                position: 'relative', boxSizing: 'border-box', minWidth: 0, overflow: 'hidden',
                padding: '16px 18px', border: `1px solid ${line}`, borderRadius: '22px',
                color: ink, background: surface, boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.14), var(--dsw-elevation-soft)',
                fontFamily: 'var(--dsw-font-family)',
              },
            }, h('div', {
              style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px 12px', minWidth: 0 },
            }, h('div', { style: { display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 } },
              h('span', {
                'aria-hidden': 'true',
                style: {
                  position: 'relative', flex: 'none', boxSizing: 'border-box', width: '34px', height: '34px', borderRadius: '12px',
                  background: 'radial-gradient(circle at 30% 24%, rgba(255,255,255,0.9) 0 5%, transparent 22%), conic-gradient(from 215deg, #fafafa, #b4bac3, #555b65, #d9dde3, #808994, #fafafa)',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.72), inset 0 -5px 10px rgba(15,18,24,0.28), 0 6px 14px -8px rgba(15,18,24,0.46)',
                },
              }),
              h('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 8px', minWidth: 0 } },
                h('h3', {
                  id: 'dsh-get-glassed-title',
                  style: { margin: 0, color: ink, fontFamily: 'inherit', fontSize: '14px', fontWeight: 600, lineHeight: '22px', letterSpacing: '0.01em' },
                }, t('title')),
                h('span', {
                  style: {
                    display: 'inline-flex', alignItems: 'center', boxSizing: 'border-box', height: '20px', padding: '0 7px',
                    border: `1px solid ${line}`, borderRadius: radius, color: ink2,
                    fontFamily: 'var(--ds-font-family-code, ui-monospace, "Cascadia Code", Consolas, monospace)',
                    fontSize: '10.5px', fontVariantNumeric: 'tabular-nums', fontWeight: 600, letterSpacing: '0.035em', lineHeight: '18px', whiteSpace: 'nowrap',
                  },
                }, `v${GET_GLASSED_VERSION}`),
              ),
            ), h('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', marginLeft: 'auto' } },
              h('span', { style: { color: ink2, fontSize: '12px', fontWeight: 500 } }, t('enable.label')),
              h('button', {
                type: 'button', role: 'switch', 'aria-checked': 'false', 'aria-label': t('enable.label'),
                className: 'dsh-gg-off-toggle',
                onClick: () => { if (!busy) backdrop.setEnabled(true); },
                style: {
                  boxSizing: 'border-box', display: 'inline-flex', alignItems: 'center', width: '38px', height: '22px', padding: '2px',
                  margin: 0, border: `1px solid ${line}`, borderRadius: radius,
                  background: `color-mix(in srgb, ${ink} 14%, ${surface})`, cursor: 'pointer', outline: 'none',
                  boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.26)',
                },
              }, h('span', {
                'aria-hidden': 'true',
                style: {
                  display: 'block', width: '16px', height: '16px', borderRadius: '50%',
                  background: 'linear-gradient(145deg, #f8fafc, #d5dde8)',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.92)',
                },
              })),
            ))));
          }

          const flowDurationText = formatFlowDuration(profile.flowSpeed);
          const blurText = `${bg.blur}px`;
          const dimText = `${bg.dim}%`;
          const resetDisabled = busy
            || (bg.kind === 'none'
              && bg.blur === PROFILE_DEFAULTS.blur
              && bg.dim === PROFILE_DEFAULTS.dim
              && !bg.active);

          let hintText;
          if (busy) hintText = t(`background.${bg.busy}`);
          else if (bg.active && bg.kind === 'local') hintText = bg.sourceName || t('background.localSource');
          else if (bg.error) hintText = t(bg.error);
          else hintText = null;

          const handleFileChange = (event) => {
            const input = event.target;
            const file = input && input.files && input.files[0];
            if (file && !busy) void backdrop.chooseFile(file);
            // Clear after handing the File off so selecting it again fires change.
            try { if (input) input.value = ''; } catch (_) {}
          };

          const handleUrlSubmit = (event) => {
            event.preventDefault();
            if (busy) return;
            void backdrop.applyUrl(urlDraft);
          };

          // Wallpaper drag/drop and paste live only on the Background section
          // below. There are no document/window listeners and no host writes.
          const handleBackgroundDragEnter = (event) => {
            if (busy || !wallpaperDataTransferHasFiles(event && event.dataTransfer)) {
              if (busy) setDropActive(false);
              return;
            }
            event.preventDefault();
            try { event.dataTransfer.dropEffect = 'copy'; } catch (_) {}
            setDropActive(true);
          };
          const handleBackgroundDragOver = (event) => {
            if (busy || !wallpaperDataTransferHasFiles(event && event.dataTransfer)) {
              if (busy) setDropActive(false);
              return;
            }
            event.preventDefault();
            try { event.dataTransfer.dropEffect = 'copy'; } catch (_) {}
            setDropActive(true);
          };
          const handleBackgroundDragLeave = (event) => {
            try {
              const related = event && event.relatedTarget;
              const current = event && event.currentTarget;
              if (related && current && typeof current.contains === 'function' && current.contains(related)) return;
            } catch (_) {}
            setDropActive(false);
          };
          const handleBackgroundDrop = (event) => {
            const dataTransfer = event && event.dataTransfer;
            const fileDrag = wallpaperDataTransferHasFiles(dataTransfer);
            if (fileDrag) {
              event.preventDefault();
              try { dataTransfer.dropEffect = 'copy'; } catch (_) {}
            }
            setDropActive(false);
            if (busy || !fileDrag) return;
            const action = backgroundDropAction({ dataTransfer, targetKind: 'wallpaper' });
            if (action.type === 'file' && action.file) void backdrop.chooseFile(action.file);
          };
          const handleBackgroundPaste = (event) => {
            const targetKind = backgroundPasteTargetKind(event && event.target);
            const action = backgroundPasteAction({ clipboardData: event && event.clipboardData, targetKind });
            if (action.type === 'file') {
              event.preventDefault();
              if (!busy && action.file) void backdrop.chooseFile(action.file);
            } else if (action.type === 'url') {
              event.preventDefault();
              if (busy) return;
              setUrlDraft(action.text);
              void backdrop.applyUrl(action.text);
            }
            // 'default' keeps normal URL-input text insertion/onChange;
            // 'none' ignores unrelated targets and empty clipboards.
          };

          const handleChimeFileChange = (event) => {
            const input = event.target;
            const file = input && input.files && input.files[0];
            if (file) void backdrop.chooseChimeFile(file);
            try { if (input) input.value = ''; } catch (_) {}
          };

          const handleCustomHexChange = (event) => {
            if (busy) return;
            const raw = event && event.target ? String(event.target.value) : '';
            cancelPendingHexCommit();
            const { normalized, error: invalidHex } = customHexInputState(raw);
            setHexError(invalidHex);
            if (normalized === null) return;
            hexTimerRef.current = setTimeout(() => {
              hexTimerRef.current = null;
              const applied = backdrop.setCustomAccentHex(normalized);
              if (applied) {
                try { if (hexInputRef.current) hexInputRef.current.value = normalized; } catch (_) {}
              }
            }, 180);
          };

          const commitCustomHexNow = (rawValue) => {
            if (busy) return false;
            cancelPendingHexCommit();
            const raw = rawValue == null ? '' : String(rawValue);
            const { normalized, error: invalidHex } = customHexInputState(raw);
            setHexError(invalidHex);
            if (normalized === null) return false;
            const applied = backdrop.setCustomAccentHex(normalized);
            if (applied) {
              try { if (hexInputRef.current) hexInputRef.current.value = normalized; } catch (_) {}
            }
            return applied;
          };

          const handleCustomHexKeyDown = (event) => {
            if (!event || event.key !== 'Enter') return;
            event.preventDefault();
            commitCustomHexNow(event.target ? event.target.value : '');
          };

          const handleCustomHexBlur = (event) => {
            commitCustomHexNow(event && event.target ? event.target.value : '');
          };

          // ---- Small controlled-control helpers ----------------------------
          const previewText = (field, numeric) => {
            const fieldDef = PROFILE_FIELD_MAP[field];
            const format = fieldDef && fieldDef.ui ? fieldDef.ui.format : 'percent';
            if (format === 'speed') return formatFlowDuration(numeric);
            if (format === 'px') return `${numeric}px`;
            if (format === 'seconds') return `${numeric}s`;
            return `${numeric}%`;
          };
          // rAF-throttled preview then one commit on release/key-up/blur.
          // Mirrors the native color picker's zero-lag interaction model.
          const SliderControl = (props) => {
            const { id, labelKey, min, max, value, valueText, field, disabledNow, commit } = props;
            const inputRef = React.useRef(null);
            const outputRef = React.useRef(null);
            const rafRef = React.useRef(null);
            const pendingRef = React.useRef(null);
            const commitRef = React.useRef(commit);
            commitRef.current = commit;
            const paint = (numeric) => {
              const input = inputRef.current;
              const output = outputRef.current;
              if (input) {
                input.value = String(numeric);
                input.style.setProperty('--gg-range-fill', `${rangeFillPercent(numeric, min, max)}%`);
                input.setAttribute('aria-valuetext', previewText(field, numeric));
              }
              if (output) output.textContent = previewText(field, numeric);
            };
            React.useEffect(() => {
              paint(value);
              return () => {
                if (rafRef.current !== null) {
                  try { window.cancelAnimationFrame ? window.cancelAnimationFrame(rafRef.current) : clearTimeout(rafRef.current); } catch (_) {}
                  rafRef.current = null;
                }
              };
            }, [value]);
            const flushPreview = () => {
              rafRef.current = null;
              const numeric = pendingRef.current;
              if (numeric === null) return;
              paint(numeric);
              try { backdrop.previewProfileSetting(field, numeric); } catch (_) {}
            };
            const onInput = (event) => {
              if (disabledNow) return;
              pendingRef.current = Number(event.target.value);
              paint(pendingRef.current);
              if (rafRef.current !== null) return;
              try { rafRef.current = window.requestAnimationFrame(flushPreview); }
              catch (_) { rafRef.current = setTimeout(flushPreview, 16); }
            };
            const finish = () => {
              if (pendingRef.current === null) return;
              const numeric = pendingRef.current;
              pendingRef.current = null;
              if (rafRef.current !== null) {
                try { window.cancelAnimationFrame ? window.cancelAnimationFrame(rafRef.current) : clearTimeout(rafRef.current); } catch (_) {}
                rafRef.current = null;
              }
              paint(numeric);
              commitRef.current(numeric);
            };
            const onPointerDown = () => {
              if (disabledNow || typeof window === 'undefined') return;
              const release = () => {
                try { window.removeEventListener('pointerup', release, true); window.removeEventListener('pointercancel', release, true); } catch (_) {}
                finish();
              };
              try { window.addEventListener('pointerup', release, true); window.addEventListener('pointercancel', release, true); } catch (_) {}
            };
            return h('div', {
              className: disabledNow ? 'dsh-gg-slider-row dsh-gg-slider-row--disabled' : 'dsh-gg-slider-row',
              'data-disabled': disabledNow ? 'true' : undefined,
              'aria-disabled': disabledNow ? 'true' : undefined,
            },
              h('label', { htmlFor: id, className: 'dsh-gg-slider-label' }, t(labelKey)),
              h('input', {
                type: 'range', className: 'dsh-gg-range', id, ref: inputRef, min, max, step: 1, value,
                'aria-valuetext': valueText,
                disabled: Boolean(disabledNow),
                onChange: onInput,
                onPointerDown,
                onKeyUp: finish,
                onBlur: finish,
              }),
              h('output', { htmlFor: id, className: 'dsh-gg-value', ref: outputRef }, valueText));
          };
          const sliderRow = (id, labelKey, min, max, value, valueText, field, commit, disabledNow) => h(SliderControl, {
            key: id, id, labelKey, min, max, value, valueText, field, commit, disabledNow,
          });
          const profileSlider = (field, id, labelKey, min, max, value, valueText, disabledNow = busy) => sliderRow(
            id, labelKey, min, max, value, valueText, field,
            (next) => {
              if (field === 'blur' || field === 'dim') backdrop.setAdjustment(field, next);
              else backdrop.setProfileSetting(field, next);
            },
            disabledNow,
          );

          const toggleRow = (field, labelKey, checked, onToggle) => h('div', {
            className: 'dsh-gg-switch-row',
            'data-setting': field,
          },
          h('span', { className: 'dsh-gg-switch-label' }, t(labelKey)),
          h('button', {
            type: 'button',
            className: 'dsh-gg-toggle',
            role: 'switch',
            'aria-checked': checked ? 'true' : 'false',
            'aria-label': t(labelKey),
            disabled: busy,
            onClick: () => {
              if (!busy) onToggle(!checked);
            },
          }, h('span', { className: 'dsh-gg-toggle-knob', 'aria-hidden': 'true' })));

          // Reusable glass listbox for enum settings. It follows the accent /
          // chime keyboard model while leaving each caller's persistence
          // handler, option order and displayed COPY untouched.
          // One shared glass listbox powers Accent, Alert Mode and Sound.
          // All open/close, ARIA, keyboard, typeahead, outside
          // dismissal and focus restoration live here; callers supply only
          // their option/action rows and persistence callback.
          const GlassSelect = (props) => {
            const {
              controlKey, controlId, modifier, setting, rowClass, labelKey, labelClass,
              valueLabel, entries, disabled, onChoose, open, setOpen, triggerPrefix,
              footer, after, trailingWrap, menuPalette,
            } = props;
            const wrapRef = React.useRef(null);
            const triggerRef = React.useRef(null);
            const typeRef = React.useRef({ buffer: '', at: 0 });
            const navigable = entries.filter((entry) => entry.kind !== 'divider');
            const selectedIndex = Math.max(0, navigable.findIndex((entry) => entry.selected));
            const [active, setActive] = React.useState(selectedIndex);
            const selectedEntry = navigable[selectedIndex] || navigable[0];
            const activeEntry = navigable[active] || selectedEntry;
            const labelId = `${controlId}-label`;
            const valueId = `${controlId}-value`;
            const menuId = `${controlId}-menu`;
            const entryId = (entry) => entry.id || `${controlId}-${entry.kind}-${entry.key}`;
            React.useEffect(() => {
              if (!open || typeof document === 'undefined') return undefined;
              const closeOutside = (event) => {
                const wrap = wrapRef.current;
                if (wrap && event && event.target && !wrap.contains(event.target)) setOpen(false);
              };
              document.addEventListener('pointerdown', closeOutside, true);
              return () => { document.removeEventListener('pointerdown', closeOutside, true); };
            }, [open]);
            React.useEffect(() => {
              if (disabled && open) setOpen(false);
            }, [disabled, open]);
            const closeMenu = (restoreFocus) => {
              setOpen(false);
              if (restoreFocus) {
                try { if (triggerRef.current) triggerRef.current.focus(); } catch (_) {}
              }
            };
            const openMenu = (index) => {
              if (disabled) return;
              const count = navigable.length;
              if (!count) return;
              const chosen = typeof index === 'number' ? Math.max(0, Math.min(count - 1, index)) : selectedIndex;
              setActive(chosen);
              typeRef.current = { buffer: '', at: 0 };
              setOpen(true);
            };
            const chooseEntry = (entry) => {
              if (!entry || disabled || entry.disabled) return;
              onChoose(entry);
              closeMenu(true);
            };
            const onKeyDown = (event, isTrigger) => {
              if (!event || disabled) return;
              const key = event.key;
              const count = navigable.length;
              if (!count) return;
              if (!open) {
                if (isTrigger && (key === 'ArrowDown' || key === 'ArrowUp' || key === 'Enter' || key === ' ' || key === 'Home' || key === 'End')) {
                  event.preventDefault();
                  if (key === 'Home') openMenu(0);
                  else if (key === 'End') openMenu(count - 1);
                  else openMenu(selectedIndex);
                }
                return;
              }
              if (key === 'ArrowDown') {
                event.preventDefault();
                setActive((index) => (Math.min(index, count - 1) + 1) % count);
                return;
              }
              if (key === 'ArrowUp') {
                event.preventDefault();
                setActive((index) => (Math.min(index, count - 1) - 1 + count) % count);
                return;
              }
              if (key === 'Home') { event.preventDefault(); setActive(0); return; }
              if (key === 'End') { event.preventDefault(); setActive(count - 1); return; }
              if (key === 'Escape') {
                event.preventDefault();
                if (typeof event.stopPropagation === 'function') event.stopPropagation();
                closeMenu(true);
                return;
              }
              if (key === 'Tab') { setOpen(false); return; }
              if (key === 'Enter' || key === ' ') {
                if (isTrigger) {
                  event.preventDefault();
                  chooseEntry(activeEntry);
                }
                return;
              }
              if (isTrigger && key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
                const now = Date.now();
                const typed = typeRef.current;
                typed.buffer = (now - typed.at > 600 ? key : typed.buffer + key).toLowerCase();
                typed.at = now;
                const match = navigable.findIndex((entry, index) => index > active
                  && String(entry.label || '').toLowerCase().startsWith(typed.buffer));
                if (match >= 0) { event.preventDefault(); setActive(match); }
              }
            };
            const menu = open
              ? h('div', {
                className: `dsh-gg-select-menu dsh-gg-select-menu--${modifier}`,
                id: menuId,
                role: 'listbox',
                'aria-labelledby': labelId,
                'data-palette': menuPalette,
              }, entries.map((entry) => {
                if (entry.kind === 'divider') {
                  return h('div', { key: entry.key, className: 'dsh-gg-select-divider', role: 'separator' });
                }
                const navIndex = navigable.indexOf(entry);
                const activeNow = activeEntry && activeEntry.key === entry.key;
                const common = {
                  key: entry.key,
                  id: entryId(entry),
                  type: 'button',
                  tabIndex: -1,
                  'data-active': activeNow ? 'true' : 'false',
                  disabled: Boolean(entry.disabled),
                  onMouseEnter: () => setActive(navIndex),
                  onMouseDown: (event) => { try { event.preventDefault(); } catch (_) {} },
                  onClick: () => { chooseEntry(entry); },
                  onKeyDown: (event) => { onKeyDown(event, false); },
                };
                if (entry.kind === 'action') {
                  const children = [h('span', { key: 'label', className: 'dsh-gg-select-action-label' }, entry.label)];
                  if (entry.hint) children.push(h('span', { key: 'hint', className: 'dsh-gg-select-action-hint' }, entry.hint));
                  return h('button', {
                    ...common,
                    className: `dsh-gg-select-action dsh-gg-select-action--${modifier}`,
                    'data-action': entry.action,
                  }, ...children);
                }
                const view = selectOptionPresentation(entry);
                const children = [];
                if (entry.prefix) children.push(entry.prefix);
                children.push(h('span', { key: 'name', className: 'dsh-gg-select-option-name' }, view.label));
                if (view.note) {
                  children.push(h('span', {
                    key: 'note',
                    className: 'dsh-gg-select-option-note' + (view.noteClass ? ` ${view.noteClass}` : ''),
                  }, view.note));
                }
                if (entry.selected) children.push(h('span', { key: 'check', className: 'dsh-gg-select-check', 'aria-hidden': 'true' }, '✓'));
                return h('button', {
                  ...common,
                  className: `dsh-gg-select-option dsh-gg-select-option--${modifier}`,
                  role: 'option',
                  style: entry.style,
                  'data-value': entry.value,
                  'aria-selected': entry.selected ? 'true' : 'false',
                  title: view.title || undefined,
                  'aria-label': view.ariaLabel || undefined,
                }, ...children);
              }))
              : null;
            const picker = h('div', { className: 'dsh-gg-select-picker', ref: wrapRef },
              h('button', {
                type: 'button',
                ref: triggerRef,
                className: `dsh-gg-select-trigger dsh-gg-select-trigger--${modifier}`,
                id: `${controlId}-trigger`,
                disabled: Boolean(disabled),
                'aria-haspopup': 'listbox',
                'aria-expanded': open ? 'true' : 'false',
                'aria-controls': open ? menuId : undefined,
                'aria-labelledby': `${labelId} ${valueId}`,
                'aria-activedescendant': open && activeEntry ? entryId(activeEntry) : undefined,
                'aria-autocomplete': 'none',
                onClick: () => {
                  if (disabled) return;
                  if (open) closeMenu(true);
                  else openMenu(selectedIndex);
                },
                onKeyDown: (event) => { onKeyDown(event, true); },
              },
              triggerPrefix || null,
              h('span', { className: 'dsh-gg-select-value', id: valueId }, valueLabel),
              h('span', { className: 'dsh-gg-select-caret', 'aria-hidden': 'true' })),
              menu,
              footer || null);
            // Inline row actions (Completion Sound + Test) share one right-side
            // group so the picker and action align to the same control column
            // as every other slider, select and segmented pill.
            const groupedAfter = trailingWrap && after
              ? h('div', { className: trailingWrap }, picker, after)
              : null;
            return h('div', {
              className: rowClass,
              'data-setting': setting,
              'data-control': controlKey,
              'data-trailing-group': groupedAfter ? 'true' : undefined,
            },
            h('span', { className: labelClass || 'dsh-gg-select-label', id: labelId }, labelKey),
            groupedAfter || picker,
            groupedAfter ? null : (after || null));
          };

          const rangeScale = (lowKey, highKey, disabledNow) => h('div', {
            className: disabledNow ? 'dsh-gg-range-scale dsh-gg-range-scale--disabled' : 'dsh-gg-range-scale',
            'data-disabled': disabledNow ? 'true' : undefined,
            'aria-disabled': disabledNow ? 'true' : undefined,
          },
            h('span', { className: 'dsh-gg-range-end' }, t(lowKey)),
            h('span', { className: 'dsh-gg-range-end' }, t(highKey)));

          const segmentButton = (setting, id, labelKey, pressed, onSelect) => h('button', {
            key: id,
            type: 'button',
            className: 'dsh-gg-segment-btn',
            'data-setting': setting,
            'data-value': id,
            'aria-pressed': pressed ? 'true' : 'false',
            disabled: busy,
            onClick: () => {
              if (!busy) onSelect(id);
            },
          }, t(labelKey));

          const disclosure = (id, titleKey, children, hintText) => h('details', {
            className: 'dsh-gg-disclosure',
            'data-disclosure': id,
          },
          h('summary', { className: 'dsh-gg-disclosure-summary' },
            h('span', { className: 'dsh-gg-disclosure-title' }, t(titleKey)),
            hintText ? h('span', { className: 'dsh-gg-acc-hint' }, hintText) : null,
            h('span', { className: 'dsh-gg-chevron', 'aria-hidden': 'true' }),
          ),
          h('div', { className: 'dsh-gg-disclosure-body' }, ...children));

          const cueOptions = [
            ['off', 'cues.off'],
            ['pulse', 'cues.pulse'],
            ['chime', 'cues.chime'],
            ['both', 'cues.both'],
          ];
          const chimeSelected = profile.completionCue === 'chime' || profile.completionCue === 'both';
          const densityIds = ['clear', 'standard', 'frosted'];
          const accentKeys = {
            ruby: 'accent.ruby',
            carnelian: 'accent.carnelian',
            amber: 'accent.amber',
            citrine: 'accent.citrine',
            peridot: 'accent.peridot',
            emerald: 'accent.emerald',
            turquoise: 'accent.turquoise',
            aquamarine: 'accent.aquamarine',
            sapphire: 'accent.sapphire',
            tanzanite: 'accent.tanzanite',
            amethyst: 'accent.amethyst',
            tourmaline: 'accent.tourmaline',
            quartz: 'accent.quartz',
            custom: 'accent.custom',
          };
          const accentColors = (id) => {
            // Swatches mirror exactly what the root handoff emits for this
            // resolved palette, including polarity tuning and Custom's hex.
            return resolveAccent(id, active, bg.customAccentHex).colors;
          };
          const customAccentColors = accentColors('custom');
          const swatchStyle = (colors) => ({
            '--dsh-gg-swatch-1': colors[0],
            '--dsh-gg-swatch-2': colors[1],
            '--dsh-gg-swatch-3': colors[2],
          });
          const densityKeys = {
            clear: 'density.clear',
            standard: 'density.standard',
            frosted: 'density.frosted',
            custom: 'density.custom',
          };

          const densitySegment = h('div', { className: 'dsh-gg-segment-row', 'data-setting': 'glassDensity' },
            h('span', { className: 'dsh-gg-control-label dsh-gg-slider-label' }, t('density.label')),
            h('div', {
              className: 'dsh-gg-segment',
              role: 'group',
              'aria-label': t('density.label'),
            },
            densityIds.map((id) => segmentButton(
              'glassDensity',
              id,
              densityKeys[id],
              profile.glassDensity === id,
              (selected) => { backdrop.setGlassDensity(selected); },
            )),
            profile.glassDensity === 'custom'
              ? segmentButton('glassDensity', 'custom', densityKeys.custom, true, () => {})
              : null));

          const accentDropdown = h(GlassSelect, {
            controlKey: 'accent',
            controlId: accentListId,
            modifier: 'accent',
            rowClass: 'dsh-gg-segment-row dsh-gg-accent-row',
            labelClass: 'dsh-gg-select-label dsh-gg-control-label dsh-gg-slider-label',
            setting: 'accentPreset',
            labelKey: t('accent.label'),
            valueLabel: t(accentKeys[selectedAccent]),
            menuPalette: active,
            entries: ACCENT_PRESET_IDS.map((id) => {
              const colors = accentColors(id);
              return {
                ...accentSelectOption(id),
                selected: selectedAccent === id, style: swatchStyle(colors),
                prefix: h('span', { key: 'swatch', className: 'dsh-gg-accent-swatch', 'aria-hidden': 'true' }),
              };
            }),
            disabled: busy,
            onChoose: (entry) => { backdrop.setAccentPreset(entry.value); },
            open: openMenu === 'accent',
            setOpen: (next) => setOpenMenu((current) => (next ? 'accent' : (current === 'accent' ? null : current))),
            triggerPrefix: h('span', {
              className: 'dsh-gg-accent-swatch',
              style: swatchStyle(accentColors(selectedAccent)),
              'aria-hidden': 'true',
            }),
            after: selectedAccent === 'custom'
              ? h('div', {
                className: 'dsh-gg-accent-custom dsh-gg-accent-custom-row',
                'data-setting': 'customAccentHex',
              },
              h('input', {
                type: 'color',
                className: 'dsh-gg-accent-color',
                ref: colorInputRef,
                value: bg.customAccentHex.toLowerCase(),
                style: {
                  backgroundColor: customAccentColors[1],
                  '--dsh-gg-swatch-1': customAccentColors[0],
                  '--dsh-gg-swatch-2': customAccentColors[1],
                  '--dsh-gg-swatch-3': customAccentColors[2],
                },
                'aria-label': t('accent.customPickerLabel'),
                title: t('accent.customPickerLabel'),
                disabled: busy,
                readOnly: true,
              }),
              h('input', {
                type: 'text',
                className: 'dsh-gg-accent-hex',
                id: accentHexInputId,
                ref: hexInputRef,
                defaultValue: bg.customAccentHex,
                placeholder: '#RRGGBB',
                'aria-label': t('accent.customHexLabel'),
                'aria-invalid': hexError ? 'true' : 'false',
                'aria-describedby': hexError ? accentHexErrorId : undefined,
                autoComplete: 'off',
                autoCapitalize: 'off',
                spellCheck: false,
                maxLength: 16,
                disabled: busy,
                onChange: handleCustomHexChange,
                onKeyDown: handleCustomHexKeyDown,
                onBlur: handleCustomHexBlur,
              }),
              hexError
                ? h('span', {
                  className: 'dsh-gg-accent-hex-error dsh-gg-accent-error',
                  id: accentHexErrorId,
                  role: 'alert',
                }, t('accent.customError'))
                : null)
              : null,
          });

          const tintSegment = h('div', {
            className: 'dsh-gg-segment-row',
            'data-setting': 'tintCast',
          },
          h('span', { className: 'dsh-gg-control-label dsh-gg-slider-label' }, t('tuning.tintCast')),
          h('div', {
            className: 'dsh-gg-segment',
            role: 'group',
            'aria-label': t('tuning.tintCast'),
          }, TINT_CAST_IDS.map((id) => segmentButton(
            'tintCast',
            id,
            `tint.${id}`,
            profile.tintCast === id,
            (selected) => { backdrop.setProfileSetting('tintCast', selected); },
          ))));

          const tuningBody = [
            h('div', { className: 'dsh-gg-controls' },
              densitySegment,
              tintSegment,
              profileSlider(
                'surfaceOpacity', surfaceOpacityId, 'tuning.surfaceOpacity', 0, 100,
                profile.surfaceOpacity, `${profile.surfaceOpacity}%`,
              ),
              profileSlider(
                'vignette', vignetteId, 'tuning.vignette', 0, 60,
                profile.vignette, `${profile.vignette}%`,
              ),
              h('div', { className: 'dsh-gg-controls-divider', 'aria-hidden': 'true' }),
              toggleRow(
                'unifiedCommandIsland',
                'cards.unifiedCommandIsland',
                profile.unifiedCommandIsland,
                (next) => { backdrop.setProfileSetting('unifiedCommandIsland', next); },
              ),
              toggleRow(
                'readingProtection',
                'cards.readingProtection',
                profile.readingProtection,
                (next) => { backdrop.setProfileSetting('readingProtection', next); },
              ),
            ),
          ];

          const barMode = barModeControlModel(profile.barStyle);
          const motionDisabled = busy || barMode.motionDisabled;
          const chooseBarMode = (value) => {
            if (busy || value === barMode.value) return;
            backdrop.setProfileSetting('barStyle', value);
          };
          const onBarModeKeyDown = (event, index) => {
            if (!event || busy) return;
            const key = event.key;
            let next = null;
            if (key === 'ArrowRight' || key === 'ArrowDown') next = (index + 1) % barMode.options.length;
            else if (key === 'ArrowLeft' || key === 'ArrowUp') next = (index - 1 + barMode.options.length) % barMode.options.length;
            else if (key === 'Home') next = 0;
            else if (key === 'End') next = barMode.options.length - 1;
            if (next === null) return;
            event.preventDefault();
            const option = barMode.options[next];
            chooseBarMode(option.id);
            const target = barModeButtonsRef.current[option.id];
            if (target && typeof target.focus === 'function') {
              try { target.focus(); } catch (_) {}
            }
          };
          const barModeSegment = h('div', {
            className: 'dsh-gg-segment-row dsh-gg-bar-mode-row',
            'data-setting': 'barStyle',
            'data-mode': barMode.mode,
          },
          h('span', {
            className: 'dsh-gg-control-label dsh-gg-slider-label',
            id: `${barStyleId}-label`,
          }, t('progress.barStyle')),
          h('div', {
            className: 'dsh-gg-segment dsh-gg-bar-mode',
            role: 'radiogroup',
            'aria-labelledby': `${barStyleId}-label`,
            'data-setting': 'barStyle',
            'data-value': barMode.value,
            'data-mode': barMode.mode,
          }, barMode.options.map((option, index) => h('button', {
            key: option.id,
            id: `${barStyleId}-${option.mode}`,
            ref: (node) => { barModeButtonsRef.current[option.id] = node; },
            type: 'button',
            className: 'dsh-gg-segment-btn dsh-gg-bar-mode-btn',
            role: 'radio',
            'aria-checked': option.checked ? 'true' : 'false',
            'data-setting': 'barStyle',
            'data-value': option.id,
            'data-mode': option.mode,
            disabled: busy,
            tabIndex: option.checked ? 0 : -1,
            onClick: () => { chooseBarMode(option.id); },
            onKeyDown: (event) => { onBarModeKeyDown(event, index); },
          }, t(option.labelKey)))));

          const progressBody = [
            h('div', { className: 'dsh-gg-controls' },
              barModeSegment,
              h('div', {
                className: motionDisabled ? 'dsh-gg-flow-speed dsh-gg-flow-speed--disabled' : 'dsh-gg-flow-speed',
                'data-disabled': motionDisabled ? 'true' : undefined,
                'aria-disabled': motionDisabled ? 'true' : undefined,
              },
                profileSlider(
                  'flowSpeed', flowSpeedId, 'progress.flowSpeed', 0, 100,
                  profile.flowSpeed, flowDurationText, motionDisabled,
                ),
                rangeScale('progress.flowSlow', 'progress.flowBrisk', motionDisabled)),
              toggleRow(
                'heroGlow',
                'progress.heroGlow',
                profile.heroGlow,
                (next) => { backdrop.setProfileSetting('heroGlow', next); },
              ),
            ),
          ];

          const chimeHasCustom = bg.hasCustom === true;
          const chimeCustomName = chimeHasCustom && bg.customChimeName
            ? bg.customChimeName.slice(0, 40)
            : t('cues.chimeCustomFallback');
          const chimeStoredPreference = CHIME_SOUND_IDS.includes(bg.chimeSound) ? bg.chimeSound : PRIMARY_CHIME_SOUND;
          const chimeEffective = chimeStoredPreference === 'custom' && (!chimeHasCustom || bg.customChimeUnavailable === true)
            ? PRIMARY_CHIME_SOUND
            : chimeStoredPreference;
          const chimeNovaLabel = t('cues.chimeNova');
          const chimePulseLabel = t('cues.chimePulse');
          const chimeDisplayName = chimeEffective === 'custom'
            ? chimeCustomName
            : (chimeEffective === 'pulse-courier'
              ? chimePulseLabel
              : (chimeEffective === 'muted-chime' ? t('cues.chimeMuted') : chimeNovaLabel));

          const completionValue = cueOptions.some(([value]) => value === profile.completionCue) ? profile.completionCue : 'both';
          const completionLabelKey = (cueOptions.find(([value]) => value === completionValue) || ['both', 'cues.both'])[1];
          const chimeEntries = [
            { kind: 'option', key: 'pulse-courier', value: 'pulse-courier', label: chimePulseLabel, selected: chimeEffective === 'pulse-courier' },
            { kind: 'option', key: 'nova-blip', value: 'nova-blip', label: chimeNovaLabel, selected: chimeEffective === 'nova-blip' },
          ];
          if (chimeHasCustom && bg.customChimeUnavailable !== true) {
            chimeEntries.push({ kind: 'option', key: 'custom', value: 'custom', label: chimeCustomName, selected: chimeEffective === 'custom' });
          }
          chimeEntries.push({ kind: 'divider', key: 'divider' });
          chimeEntries.push({ kind: 'action', key: 'choose', action: 'choose', label: t('cues.chimeChoose'), hint: t('cues.chimeHint') });
          if (chimeHasCustom) {
            chimeEntries.push({ kind: 'action', key: 'remove', action: 'remove', label: t('cues.chimeRemove') });
          }
          const chooseChimeEntry = (entry) => {
            if (entry.kind === 'action' && entry.action === 'choose') {
              try { if (chimeInputRef.current) chimeInputRef.current.click(); } catch (_) {}
              return;
            }
            if (entry.kind === 'action' && entry.action === 'remove') {
              if (chimeHasCustom) void backdrop.resetChime();
              return;
            }
            if (entry.kind === 'option' && entry.value === 'custom') {
              backdrop.setChimeSound('custom');
            } else if (entry.kind === 'option' && BUILTIN_CHIME_IDS.includes(entry.value)) {
              backdrop.setChimeSound(entry.value);
            }
          };
          const chimeTriggerIcon = h('svg', {
            className: 'dsh-gg-chime-icon', viewBox: '0 0 16 16', width: 14, height: 14,
            fill: 'none', stroke: 'currentColor', strokeWidth: 1.4,
            strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', focusable: 'false',
          },
          h('path', { d: 'M2.5 6h2.2L8 3.4v9.2L4.7 10H2.5z' }),
          h('path', { d: 'M10.5 5.6a3.5 3.5 0 0 1 0 4.8' }),
          h('path', { d: 'M12.4 3.8a6 6 0 0 1 0 8.4' }));
          const testCueButton = h('button', {
            type: 'button',
            className: 'dsh-gg-test-cue dsh-gg-chime-test',
            disabled: !enabled || profile.completionCue === 'off',
            onClick: () => { backdrop.testCue(); },
          }, t('cues.test'));
          const cuesBody = [
            h('div', { className: 'dsh-gg-controls' },
              h(GlassSelect, {
                key: 'completionCue',
                controlKey: 'completionCue',
                controlId: completionCueId,
                modifier: 'completion-cue',
                rowClass: 'dsh-gg-select-row dsh-gg-select-row--completion-cue',
                setting: 'completionCue',
                labelKey: t('cues.completion'),
                valueLabel: t(completionLabelKey),
                entries: cueOptions.map(([value, key]) => ({
                  kind: 'option', key: value, value, label: t(key), selected: completionValue === value,
                })),
                disabled: busy,
                onChoose: (entry) => { if (!busy) backdrop.setProfileSetting('completionCue', entry.value); },
                open: openMenu === 'completionCue',
                setOpen: (next) => setOpenMenu((current) => (next ? 'completionCue' : (current === 'completionCue' ? null : current))),
              }),
              chimeSelected
                ? h(GlassSelect, {
                  key: 'chimeSound',
                  controlKey: 'chimeSound',
                  controlId: chimeListId,
                  modifier: 'chime-sound',
                  rowClass: 'dsh-gg-chime-row',
                  labelClass: 'dsh-gg-select-label dsh-gg-chime-label',
                  setting: 'chimeSound',
                  labelKey: t('cues.chimeSound'),
                  valueLabel: chimeDisplayName,
                  entries: chimeEntries,
                  disabled: Boolean(bg.chimeBusy),
                  onChoose: chooseChimeEntry,
                  open: openMenu === 'chimeSound',
                  setOpen: (next) => setOpenMenu((current) => (next ? 'chimeSound' : (current === 'chimeSound' ? null : current))),
                  triggerPrefix: chimeTriggerIcon,
                  footer: h('input', {
                    type: 'file',
                    className: 'dsh-gg-file',
                    accept: CHIME_MIME_TYPES.join(','),
                    ref: chimeInputRef,
                    tabIndex: -1,
                    disabled: Boolean(bg.chimeBusy),
                    onChange: handleChimeFileChange,
                  }),
                  trailingWrap: 'dsh-gg-chime-controls',
                  after: testCueButton,
                })
                : h('div', {
                  className: 'dsh-gg-chime-row dsh-gg-chime-row--test-only',
                  'data-setting': 'chimeSound',
                  'data-control': 'chimeSound',
                  'data-trailing-group': 'true',
                }, h('div', { className: 'dsh-gg-chime-controls dsh-gg-chime-controls--test-only' }, testCueButton)),
              chimeSelected && bg.chimeError
                ? h('p', { className: 'dsh-gg-chime-error dsh-gg-backdrop-error', role: 'alert' }, t(bg.chimeError))
                : null,
              chimeSelected
                ? profileSlider(
                  'chimeVolume', chimeVolumeId, 'cues.chimeVolume', 10, 100,
                  profile.chimeVolume, `${profile.chimeVolume}%`,
                )
                : null,
              profileSlider(
                'minRunDuration', minRunDurationId, 'cues.minDuration', 0, 60,
                profile.minRunDuration, `${profile.minRunDuration}s`,
              ),
            ),
          ];

          return h('div', { className: 'dsh-gg-row' },
            h('section', {
              className: openMenu !== null ? 'dsh-gg-card dsh-gg-accent-open' : 'dsh-gg-card',
              'data-get-glassed-card': 'active',
              'aria-labelledby': 'dsh-get-glassed-title',
            },
            h('div', { className: 'dsh-gg-head' },
              h('div', { className: 'dsh-gg-heading' },
                h('span', { className: 'dsh-gg-mark', 'aria-hidden': 'true' }),
                h('div', { className: 'dsh-gg-heading-copy' },
                  h('h3', { className: 'dsh-gg-title', id: 'dsh-get-glassed-title' }, t('title')),
                  h('span', { className: 'dsh-gg-version' }, `v${GET_GLASSED_VERSION}`),
                ),
              ),
              h('div', { className: 'dsh-gg-actions' },
                toggleRow(
                  'enabled',
                  'enable.label',
                  enabled,
                  (next) => { backdrop.setEnabled(next); },
                ),
              ),
            ),
            h('div', { className: 'dsh-gg-palettes', role: 'group', 'aria-label': t('palette') },
              option('dark', 'dark', 'dark.name'),
              option('light', 'light', 'light.name'),
            ),
            h('div', { className: 'dsh-gg-controls dsh-gg-appearance-controls' },
              accentDropdown,
            ),
            bg.appearanceError
              ? h('p', {
                className: 'dsh-gg-backdrop-error dsh-gg-appearance-error',
                role: 'alert',
              }, t(bg.appearanceError))
              : null,
            disclosure('background', 'background.title', [
            h('section', {
              className: 'dsh-gg-backdrop dsh-gg-backdrop-accordion',
              'aria-label': t('background.title'),
              'aria-busy': busy ? 'true' : 'false',
              onDragEnter: handleBackgroundDragEnter,
              onDragOver: handleBackgroundDragOver,
              onDragLeave: handleBackgroundDragLeave,
              onDrop: handleBackgroundDrop,
              onPaste: handleBackgroundPaste,
            },
            h('div', {
              className: 'dsh-gg-backdrop-head dsh-gg-backdrop-banner',
              'data-gg-drop-active': dropActive ? 'true' : undefined,
              tabIndex: 0,
              role: 'group',
              'aria-label': t('background.dropLabel'),
            },
              bg.active && bg.displayUrl
                ? h('div', { className: 'dsh-gg-backdrop-preview' },
                  h('img', {
                    src: bg.displayUrl,
                    alt: '',
                    referrerPolicy: 'no-referrer',
                    decoding: 'async',
                    draggable: false,
                  }))
                : null,
              h('button', {
                type: 'button',
                className: 'dsh-gg-reset dsh-gg-backdrop-reset',
                disabled: resetDisabled,
                onClick: () => { if (!busy) void backdrop.reset(); },
              }, t('background.reset')),
            ),
            h('div', { className: 'dsh-gg-backdrop-actions' },
              h('button', {
                type: 'button',
                className: 'dsh-gg-choose',
                disabled: busy,
                onClick: () => {
                  if (!busy && fileInputRef.current) fileInputRef.current.click();
                },
              }, t('background.choose')),
              h('input', {
                type: 'file',
                className: 'dsh-gg-file',
                accept: BACKDROP_MIME_TYPES.join(','),
                ref: fileInputRef,
                disabled: busy,
                tabIndex: -1,
                onChange: handleFileChange,
              }),
              h('span', { className: 'dsh-gg-choose-hint' }, t('background.chooseHint')),
            ),
            h('form', {
              className: 'dsh-gg-url-form',
              noValidate: true,
              onSubmit: handleUrlSubmit,
            },
            h('input', {
              type: 'url',
              className: 'dsh-gg-url-input',
              value: urlDraft,
              placeholder: t('background.urlPlaceholder'),
              'aria-label': t('background.urlLabel'),
              autoComplete: 'off',
              spellCheck: false,
              inputMode: 'url',
              disabled: busy,
              onChange: (event) => { setUrlDraft(event.target.value); },
            }),
            h('button', {
              type: 'submit',
              className: 'dsh-gg-url-apply',
              disabled: busy,
            }, t('background.apply'))),
            hintText
              ? h('p', {
                className: 'dsh-gg-backdrop-hint',
                role: 'status',
                'aria-live': 'polite',
              }, hintText)
              : null,
            bg.error
              ? h('p', { className: 'dsh-gg-backdrop-error', role: 'alert' }, t(bg.error))
              : null,
            bg.kind === 'url' && bg.url && (bg.error || !bg.active)
              ? h('div', { className: 'dsh-gg-backdrop-recovery' },
                h('button', {
                  type: 'button', className: 'dsh-gg-url-apply dsh-gg-url-retry', disabled: busy,
                  onClick: () => { if (!busy) void backdrop.applyUrl(bg.url); },
                }, t('background.retry')),
                h('button', {
                  type: 'button', className: 'dsh-gg-reset dsh-gg-url-clear', disabled: busy,
                  onClick: () => { if (!busy) void backdrop.reset(); },
                }, t('background.clear')))
              : null,
            h('div', { className: 'dsh-gg-controls' },
              sliderRow(
                blurId, 'background.blur', BACKDROP_BLUR_RANGE.min, BACKDROP_BLUR_RANGE.max,
                bg.blur, blurText, 'blur', (next) => { backdrop.setAdjustment('blur', next); }, busy,
              ),
              sliderRow(
                dimId, 'background.dim', BACKDROP_DIM_RANGE.min, BACKDROP_DIM_RANGE.max,
                bg.dim, dimText, 'dim', (next) => { backdrop.setAdjustment('dim', next); }, busy,
              ),
            ),
            ),
            ], bg.active ? t('background.active') : t('background.none')),
            disclosure('tuning', 'section.tuning', tuningBody),
            disclosure('progress', 'section.progress', progressBody),
            disclosure('cues', 'section.cues', cuesBody),
            h('div', { className: 'dsh-gg-footer' },
              h('button', {
                type: 'button',
                className: 'dsh-gg-reset-appearance',
                disabled: busy,
                onClick: () => { if (!busy) backdrop.resetAppearance(); },
              }, t('appearance.reset')),
            ),
          ));
        }

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'get-glassed-overlay',
          order: 0,
        }, GlassOverlay));

        ctx.slots.inject('settings.general.item', () => ctx.slots.register({
          name: 'settings.general.item',
          id: 'get-glassed',
          order: 9,
        }, PaletteCard));

      },
      GET_GLASSED_VERSION,
      // Internal, non-enumerable-style test hooks (no UI, no host injection).
      __test: {
        SCHEMA, PROFILE_DEFAULTS, NUMERIC_PROFILE_RANGES, GLASS_DENSITY_PRESETS, WALLPAPER_TOKENS, wallpaperTokensForTint,
        workbenchMaximizedIn,
        accentOptionPresentation, accentSelectOption, selectOptionPresentation,
        wallpaperFileFromClipboardData, wallpaperFileFromDataTransfer, wallpaperDataTransferHasFiles,
        backgroundPasteTargetKind, backgroundPasteAction, backgroundDropAction,
        makeDefaultBackdropSettings, sanitizeProfile, sanitizeBackdropSettings,
        createCompletionStateMachine, BAR_MODE_OPTIONS, barModeControlModel,
        serializeProfile, readBackdropSettings, writeBackdropSettings, resetAppearanceSettings,
        normalizeHexColor, customHexEditorReset, customHexInputState, validateBackdropUrl, preserveCorruptBackdrop,
        persistChimeReplacement, persistChimeRemoval,
        readStoredChime, writeStoredChime, deleteStoredChime,
        createBackdropController, createCueEngine, readHeroState, installComposerIsolation,
        validateChimeFile, CHIME_ERROR, CHIME_MAX_BYTES, CHIME_MIME_TYPES,
        CHIME_DB_NAME, CHIME_DB_STORE, CHIME_DB_KEY, CHIME_MAX_PLAY_SECONDS,
        EMBEDDED_CHIME_BASE64, CHIME_SOUND_IDS, BUILTIN_CHIME_IDS, PRIMARY_CHIME_SOUND,
      },
    };
  },
});
