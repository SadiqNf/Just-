
        (function initMicRecordingAndUndoRedoApp() {
            'use strict';

            // --- 1. Core DOM References ---
            const micButton = document.getElementById('micButton');
            const recPing = document.getElementById('recPing');
            const recDot = document.getElementById('recDot');
            const recLabelText = document.getElementById('recLabelText');
            const recWaveBarsBox = document.getElementById('recWaveBarsBox');
            const timeSigBtn = document.getElementById('timeSigBtn');
            const timeSigBtnLabel = document.getElementById('timeSigBtnLabel');
            const timeSigModal = document.getElementById('timeSigModal');
            const tsBeatsMinusBtn = document.getElementById('tsBeatsMinusBtn');
            const tsBeatsPlusBtn = document.getElementById('tsBeatsPlusBtn');
            const tsBeatsValDisplay = document.getElementById('tsBeatsValDisplay');
            const tsNoteMinusBtn = document.getElementById('tsNoteMinusBtn');
            const tsNotePlusBtn = document.getElementById('tsNotePlusBtn');
            const tsNoteValDisplay = document.getElementById('tsNoteValDisplay');
            const tsCancelBtn = document.getElementById('tsCancelBtn');
            const tsOkBtn = document.getElementById('tsOkBtn');
            const countInToggleBtn = document.getElementById('countInToggleBtn');
            const countInBtnLabel = document.getElementById('countInBtnLabel');
            const countInMenu = document.getElementById('countInMenu');
            const countInOverlay = document.getElementById('countInOverlay');
            const countInNumber = document.getElementById('countInNumber');
            const countInDotsRow = document.getElementById('countInDotsRow');
            const waveformScrollArea = document.getElementById('waveformScrollArea');
            const waveformCanvas = document.getElementById('waveformCanvas');
            const rulerCanvas = document.getElementById('rulerCanvas');
            const playBtn = document.getElementById('play-btn');
            const playPauseSvgIcon = document.getElementById('play-pause-svg-icon');
            const restartBtn = document.getElementById('restart-btn');
            const undoTimelineBtn = document.getElementById('undo-timeline-btn');
            const redoTimelineBtn = document.getElementById('redo-timeline-btn');
            const timeDisplay = document.getElementById('time-display');
            const trackModePill = document.getElementById('trackModePill');
            const leftTakeCountLabel = document.getElementById('leftTakeCountLabel');
            const toast = document.getElementById('toast');
            const playTrackWhileRecBtn = document.getElementById('playTrackWhileRecBtn');
            const playTrackWhileRecDot = document.getElementById('playTrackWhileRecDot');
            const playTrackWhileRecLbl = document.getElementById('playTrackWhileRecLbl');

            // Bottom-Left Three-Dots Audio Workstation References (Replaces Old Multi-Track Dashboard)
            const openTakesDashboardBtn = document.getElementById('openTakesDashboardBtn');
            const takesDashboardDotBadge = document.getElementById('takesDashboardDotBadge');
            const takesDashboardModal = document.getElementById('takesDashboardModal');
            const closeTakesDashboardBtn = document.getElementById('closeTakesDashboardBtn');
            const dashTotalTakesLbl = document.getElementById('dashTotalTakesLbl');

            const dawWorkspace = document.getElementById('dawWorkspace');
            const dawGlobalPlayhead = document.getElementById('dawGlobalPlayhead');
            const dawRulerRow = document.getElementById('dawRulerRow');
            const dawRulerCanvas = document.getElementById('dawRulerCanvas');
            const dawTracksViewport = document.getElementById('dawTracksViewport');
            const dawTracksCanvas = document.getElementById('dawTracksCanvas');
            const dawTrackHeadersList = document.getElementById('dawTrackHeadersList');
            const dawTimecodeBadge = document.getElementById('dawTimecodeBadge');
            const dawScaleMenuBtn = document.getElementById('dawScaleMenuBtn');
            const dawScaleLabel = document.getElementById('dawScaleLabel');
            const dawScaleDropdown = document.getElementById('dawScaleDropdown');
            const dawHoverTooltip = document.getElementById('dawHoverTooltip');
            const dawLoopToggleBtn = document.getElementById('dawLoopToggleBtn');
            const dawUploadLoader = document.getElementById('dawUploadLoader');
            const addTrackBtn = document.getElementById('addTrackBtn');
            const audioUploadInput = document.getElementById('audioUploadInput');
            const newTrackModal = document.getElementById('newTrackModal');
            const closeNewTrackModalBtn = document.getElementById('closeNewTrackModalBtn');
            const newVoiceTrackBtn = document.getElementById('newVoiceTrackBtn');
            const importAudioTrackBtn = document.getElementById('importAudioTrackBtn');
            const dawRulerCtx = dawRulerCanvas ? dawRulerCanvas.getContext('2d') : null;
            const dawTracksCtx = dawTracksCanvas ? dawTracksCanvas.getContext('2d') : null;

            // FL Studio Audio Settings Modal References
            const openAudioSettingsBtn = document.getElementById('openAudioSettingsBtn');
            const audioSettingsModal = document.getElementById('audioSettingsModal');
            const closeAudioSettingsBtn = document.getElementById('closeAudioSettingsBtn');
            const flAudioDriverSelect = document.getElementById('flAudioDriverSelect');
            const flMicDeviceSelect = document.getElementById('flMicDeviceSelect');
            const refreshMicDevicesBtn = document.getElementById('refreshMicDevicesBtn');
            const flBufferLengthSelect = document.getElementById('flBufferLengthSelect');
            const flSampleRateSelect = document.getElementById('flSampleRateSelect');
            const flMixBufferSwitchToggle = document.getElementById('flMixBufferSwitchToggle');
            const flTripleBufferToggle = document.getElementById('flTripleBufferToggle');
            const flPlaybackTrackingSelect = document.getElementById('flPlaybackTrackingSelect');
            const flPlaybackOffsetSlider = document.getElementById('flPlaybackOffsetSlider');
            const flPlaybackOffsetLbl = document.getElementById('flPlaybackOffsetLbl');
            const flAudioStatusLbl = document.getElementById('flAudioStatusLbl');

            // FL Studio Recording Setup Modal References
            const openRecSetupBtn = document.getElementById('openRecSetupBtn');
            const recSetupModal = document.getElementById('recSetupModal');
            const closeRecSetupBtn = document.getElementById('closeRecSetupBtn');
            const flAudioTrackSelect = document.getElementById('flAudioTrackSelect');
            const flInputSourceSelect = document.getElementById('flInputSourceSelect');
            const flRecLocationSelect = document.getElementById('flRecLocationSelect');
            const flMonitorModeSelect = document.getElementById('flMonitorModeSelect');
            const flMonitorOutputModeSelect = document.getElementById('flMonitorOutputModeSelect');
            const flProjectBpmInput = document.getElementById('flProjectBpmInput');
            const flSongKeySelect = document.getElementById('flSongKeySelect');
            const flMonitorVolSlider = document.getElementById('flMonitorVolSlider');
            const flMonitorVolLbl = document.getElementById('flMonitorVolLbl');
            const flLiveMonitorStatusLbl = document.getElementById('flLiveMonitorStatusLbl');
            const flRecordBothSoundToggle = document.getElementById('flRecordBothSoundToggle');
            const flRecordDeviceSoundToggle = document.getElementById('flRecordDeviceSoundToggle');
            const flRecordMicSoundToggle = document.getElementById('flRecordMicSoundToggle');
            const flRecSoundsModeLbl = document.getElementById('flRecSoundsModeLbl');
            const flArmDiskToggle = document.getElementById('flArmDiskToggle');
            const flPeakMeterBar = document.getElementById('flPeakMeterBar');
            const flPeakMeterDbLbl = document.getElementById('flPeakMeterDbLbl');
            const flInputGainSlider = document.getElementById('flInputGainSlider');
            const flInputGainLbl = document.getElementById('flInputGainLbl');
            const flOverlapModeSelect = document.getElementById('flOverlapModeSelect');
            const flDeclickModeSelect = document.getElementById('flDeclickModeSelect');
            const flNormalizeTakeBtn = document.getElementById('flNormalizeTakeBtn');
            const flExportWavBtn = document.getElementById('flExportWavBtn');

            // FL Studio Vocal Chain Modal References
            const openVocalChainBtn = document.getElementById('openVocalChainBtn');
            const vocalChainModal = document.getElementById('vocalChainModal');
            const closeVocalChainBtn = document.getElementById('closeVocalChainBtn');
            const vocalChainBadge = document.getElementById('vocalChainBadge');
            const flLoadBeginnerChainBtn = document.getElementById('flLoadBeginnerChainBtn');
            const flBypassChainBtn = document.getElementById('flBypassChainBtn');
            const vcPitcherToggle = document.getElementById('vcPitcherToggle');
            const vcPitcherKey = document.getElementById('vcPitcherKey');
            const vcPitcherScale = document.getElementById('vcPitcherScale');
            const vcPitcherSpeed = document.getElementById('vcPitcherSpeed');
            const vcEqToggle = document.getElementById('vcEqToggle');
            const vcEqHpSlider = document.getElementById('vcEqHpSlider');
            const vcEqHpLbl = document.getElementById('vcEqHpLbl');
            const vcEqMudSlider = document.getElementById('vcEqMudSlider');
            const vcEqMudLbl = document.getElementById('vcEqMudLbl');
            const vcEqAirSlider = document.getElementById('vcEqAirSlider');
            const vcEqAirLbl = document.getElementById('vcEqAirLbl');
            const vcCompToggle = document.getElementById('vcCompToggle');
            const vcCompThreshSlider = document.getElementById('vcCompThreshSlider');
            const vcCompThreshLbl = document.getElementById('vcCompThreshLbl');
            const vcCompRatioSlider = document.getElementById('vcCompRatioSlider');
            const vcCompRatioLbl = document.getElementById('vcCompRatioLbl');
            const vcCompGainSlider = document.getElementById('vcCompGainSlider');
            const vcCompGainLbl = document.getElementById('vcCompGainLbl');
            const vcRevToggle = document.getElementById('vcRevToggle');
            const vcRevWetSlider = document.getElementById('vcRevWetSlider');
            const vcRevWetLbl = document.getElementById('vcRevWetLbl');
            const vcRevToneSlider = document.getElementById('vcRevToneSlider');
            const vcRevToneLbl = document.getElementById('vcRevToneLbl');
            const vcDlyToggle = document.getElementById('vcDlyToggle');
            const vcDlyWetSlider = document.getElementById('vcDlyWetSlider');
            const vcDlyWetLbl = document.getElementById('vcDlyWetLbl');
            const vcDlyTimeSlider = document.getElementById('vcDlyTimeSlider');
            const vcDlyTimeLbl = document.getElementById('vcDlyTimeLbl');
            const vcDlyFeedSlider = document.getElementById('vcDlyFeedSlider');
            const vcDlyFeedLbl = document.getElementById('vcDlyFeedLbl');

            // Unified Fruity Limiter Modal References
            const openFruityLimiterBtn = document.getElementById('openFruityLimiterBtn');
            const fruityLimiterModal = document.getElementById('fruityLimiterModal');
            const closeFruityLimiterBtn = document.getElementById('closeFruityLimiterBtn');
            const fruityLimiterBadge = document.getElementById('fruityLimiterBadge');
            const flLimMasterToggle = document.getElementById('flLimMasterToggle');
            const flLimGraphCanvas = document.getElementById('flLimGraphCanvas');
            const flLimGrReadout = document.getElementById('flLimGrReadout');
            const flLimMasterAmountSlider = document.getElementById('flLimMasterAmountSlider');
            const flLimMasterAmountLbl = document.getElementById('flLimMasterAmountLbl');
            const flLimLoudSlider = document.getElementById('flLimLoudSlider');
            const flLimLoudLbl = document.getElementById('flLimLoudLbl');
            const flLimQuietSlider = document.getElementById('flLimQuietSlider');
            const flLimQuietLbl = document.getElementById('flLimQuietLbl');
            const flLimThresReadout = document.getElementById('flLimThresReadout');
            const flLimRatioReadout = document.getElementById('flLimRatioReadout');
            const flLimKneeReadout = document.getElementById('flLimKneeReadout');
            const flLimGainReadout = document.getElementById('flLimGainReadout');
            const flLimCeilReadout = document.getElementById('flLimCeilReadout');
            const flLimSatReadout = document.getElementById('flLimSatReadout');
            const flLimAttReadout = document.getElementById('flLimAttReadout');
            const flLimRelReadout = document.getElementById('flLimRelReadout');
            const flLimAheadReadout = document.getElementById('flLimAheadReadout');
            const flLimResetBtn = document.getElementById('flLimResetBtn');
            const flLimApplyTakeBtn = document.getElementById('flLimApplyTakeBtn');

            // FL Studio Latency Fix Modal References (CDAFj03ZdHk)
            const openLatencyFixBtn = document.getElementById('openLatencyFixBtn');
            const latencyFixModal = document.getElementById('latencyFixModal');
            const closeLatencyFixBtn = document.getElementById('closeLatencyFixBtn');
            const latencyFixBadge = document.getElementById('latencyFixBadge');
            const latTotalReadout = document.getElementById('latTotalReadout');
            const latHwReadout = document.getElementById('latHwReadout');
            const latDiskCompToggle = document.getElementById('latDiskCompToggle');
            const latAutoPdcToggle = document.getElementById('latAutoPdcToggle');
            const latCompAutoToggle = document.getElementById('latCompAutoToggle');
            const latSwitch48kBtn = document.getElementById('latSwitch48kBtn');
            const latAdjustPosToggle = document.getElementById('latAdjustPosToggle');
            const latUnitSelect = document.getElementById('latUnitSelect');
            const latManualSlider = document.getElementById('latManualSlider');
            const latManualValLbl = document.getElementById('latManualValLbl');
            const latResetManualBtn = document.getElementById('latResetManualBtn');
            const latAlignTakeBtn = document.getElementById('latAlignTakeBtn');

            // OBS Pro Mic Filters Modal References (7H1r1fC_HMY — Cpaws Music)
            const openObsMicBtn = document.getElementById('openObsMicBtn');
            const obsMicModal = document.getElementById('obsMicModal');
            const closeObsMicBtn = document.getElementById('closeObsMicBtn');
            const obsMicBadge = document.getElementById('obsMicBadge');
            const obsMeterBar = document.getElementById('obsMeterBar');
            const obsMeterDbLbl = document.getElementById('obsMeterDbLbl');
            const obsApplyProPresetBtn = document.getElementById('obsApplyProPresetBtn');
            const obsBypassAllBtn = document.getElementById('obsBypassAllBtn');
            const obsBakeTakeBtn = document.getElementById('obsBakeTakeBtn');
            const obsExportSvgBtn = document.getElementById('obsExportSvgBtn');
            const obsNsToggle = document.getElementById('obsNsToggle');
            const obsNsMethodSelect = document.getElementById('obsNsMethodSelect');
            const obsNsLevelSlider = document.getElementById('obsNsLevelSlider');
            const obsNsLevelLbl = document.getElementById('obsNsLevelLbl');
            const obsGateToggle = document.getElementById('obsGateToggle');
            const obsGateCloseSlider = document.getElementById('obsGateCloseSlider');
            const obsGateCloseLbl = document.getElementById('obsGateCloseLbl');
            const obsGateOpenSlider = document.getElementById('obsGateOpenSlider');
            const obsGateOpenLbl = document.getElementById('obsGateOpenLbl');
            const obsGateAtkSlider = document.getElementById('obsGateAtkSlider');
            const obsGateAtkLbl = document.getElementById('obsGateAtkLbl');
            const obsGateHoldSlider = document.getElementById('obsGateHoldSlider');
            const obsGateHoldLbl = document.getElementById('obsGateHoldLbl');
            const obsGateRelSlider = document.getElementById('obsGateRelSlider');
            const obsGateRelLbl = document.getElementById('obsGateRelLbl');
            const obsEqToggle = document.getElementById('obsEqToggle');
            const obsEqB1Slider = document.getElementById('obsEqB1Slider');
            const obsEqB1Lbl = document.getElementById('obsEqB1Lbl');
            const obsEqB2Slider = document.getElementById('obsEqB2Slider');
            const obsEqB2Lbl = document.getElementById('obsEqB2Lbl');
            const obsEqB3Slider = document.getElementById('obsEqB3Slider');
            const obsEqB3Lbl = document.getElementById('obsEqB3Lbl');
            const obsEqB4Slider = document.getElementById('obsEqB4Slider');
            const obsEqB4Lbl = document.getElementById('obsEqB4Lbl');
            const obsCompToggle = document.getElementById('obsCompToggle');
            const obsCompRatioSlider = document.getElementById('obsCompRatioSlider');
            const obsCompRatioLbl = document.getElementById('obsCompRatioLbl');
            const obsCompThresSlider = document.getElementById('obsCompThresSlider');
            const obsCompThresLbl = document.getElementById('obsCompThresLbl');
            const obsCompGainSlider = document.getElementById('obsCompGainSlider');
            const obsCompGainLbl = document.getElementById('obsCompGainLbl');
            const obsCompAtkSlider = document.getElementById('obsCompAtkSlider');
            const obsCompAtkLbl = document.getElementById('obsCompAtkLbl');
            const obsCompRelSlider = document.getElementById('obsCompRelSlider');
            const obsCompRelLbl = document.getElementById('obsCompRelLbl');
            const obsGainToggle = document.getElementById('obsGainToggle');
            const obsGainDbSlider = document.getElementById('obsGainDbSlider');
            const obsGainDbLbl = document.getElementById('obsGainDbLbl');
            const obsLimToggle = document.getElementById('obsLimToggle');
            const obsLimThresSlider = document.getElementById('obsLimThresSlider');
            const obsLimThresLbl = document.getElementById('obsLimThresLbl');

            // Pro Voice Cleaner (FL Studio + BandLab Edition) Modal References
            const openVoiceCleanerBtn = document.getElementById('openVoiceCleanerBtn');
            const voiceCleanerModal = document.getElementById('voiceCleanerModal');
            const closeVoiceCleanerBtn = document.getElementById('closeVoiceCleanerBtn');
            const voiceCleanerBadge = document.getElementById('voiceCleanerBadge');
            const vcMasterAutoToggle = document.getElementById('vcMasterAutoToggle');
            const vcAudioFileInput = document.getElementById('vcAudioFileInput');
            const vcUploadBtn = document.getElementById('vcUploadBtn');
            const vcDownloadWavBtn = document.getElementById('vcDownloadWavBtn');
            const vcTrackNameLbl = document.getElementById('vcTrackNameLbl');
            const vcWaveformCanvas = document.getElementById('vcWaveformCanvas');
            const vcAcquireProfileBtn = document.getElementById('vcAcquireProfileBtn');
            const vcNoiseProfileBadge = document.getElementById('vcNoiseProfileBadge');
            const vcNoiseSlider = document.getElementById('vcNoiseSlider');
            const vcNoiseValLbl = document.getElementById('vcNoiseValLbl');
            const vcEdisonThreshSlider = document.getElementById('vcEdisonThreshSlider');
            const vcEdisonThreshLbl = document.getElementById('vcEdisonThreshLbl');
            const vcGateThreshSlider = document.getElementById('vcGateThreshSlider');
            const vcGateThreshLbl = document.getElementById('vcGateThreshLbl');
            const vcGateRelSlider = document.getElementById('vcGateRelSlider');
            const vcGateRelLbl = document.getElementById('vcGateRelLbl');
            const vcHpFreqSlider = document.getElementById('vcHpFreqSlider');
            const vcHpFreqLbl = document.getElementById('vcHpFreqLbl');
            const vcBreathDepthSlider = document.getElementById('vcBreathDepthSlider');
            const vcBreathDepthLbl = document.getElementById('vcBreathDepthLbl');
            const vcRoomCleanSlider = document.getElementById('vcRoomCleanSlider');
            const vcRoomCleanLbl = document.getElementById('vcRoomCleanLbl');
            const vcBreathModeBadge = document.getElementById('vcBreathModeBadge');
            const vcStatusReadout = document.getElementById('vcStatusReadout');
            const vcPreviewCleanBtn = document.getElementById('vcPreviewCleanBtn');
            const vcPreviewOrigBtn = document.getElementById('vcPreviewOrigBtn');
            const vcPreviewNoiseOnlyBtn = document.getElementById('vcPreviewNoiseOnlyBtn');
            const vcApplyCleanBtn = document.getElementById('vcApplyCleanBtn');
            const vcRestoreOrigBtn = document.getElementById('vcRestoreOrigBtn');

            const waveCtx = waveformCanvas.getContext('2d');
            const rulerCtx = rulerCanvas.getContext('2d');

            // --- 2. Application State ---
            const DEFAULT_SAMPLE_RATE = 48000;
            const LIVE_PEAK_BUCKET_SIZE = 64;
            const BASE_PPS = 72;
            const VALID_NOTE_VALUES = [1, 2, 4, 8, 16];

            const flState = {
                driver: 'NS Studio',
                micDeviceId: 'default',
                bufferSamples: 256,
                sampleRate: 48000,
                mixInBufferSwitch: false,
                tripleBuffer: false,
                playbackTracking: 'Driver',
                playbackOffsetPct: 0,
                audioTrack: 'Insert 1',
                inputSource: 'In 1 (Mono)',
                recLocation: 'External input only',
                monitorMode: 'Off',
                monitorOutputMode: 'speaker',
                monitorVolume: 1.0,
                tempoBpm: 96,
                songKey: 'C',
                recordDeviceSound: false,
                recordMicSound: true,
                playTrackWhileRec: true,
                armDisk: true,
                inputGainScale: 1.0,
                overlapMode: 'overwrite',
                declickMode: 'Generic (bleeding)'
            };

            const latencyState = {
                diskComp: true,
                autoPdc: true,
                compAutomations: true,
                adjustPos: true,
                unit: 'ms',
                manualOffsetMs: 0,
                lastAppliedSliderMs: 0
            };

            const vocalChain = {
                pitcher: { on: false, key: 'C', scale: 'Major', speed: 'Fast' },
                eq: { on: false, hp: 100, mud: -4, air: 4 },
                comp: { on: false, thresh: -18, ratio: 4.0, gain: 3 },
                reverb: { on: false, wet: 22, tone: 4200 },
                delay: { on: false, wet: 16, time: 310, feed: 28 }
            };

            const fruityLimiter = {
                on: false,
                masterPct: 0,
                loudPct: 0,
                quietPct: 0,
                thresDb: 0,
                ratio: 1.0,
                kneePct: 0,
                gainDb: 0,
                ceilDb: -0.3,
                satPct: 0,
                attMs: 5.0,
                relMs: 120,
                aheadMs: 2.0
            };

            const obsMicFilters = {
                ns: { on: false, method: 'RNNoise', levelDb: -30 },
                gate: { on: false, closeDb: -32, openDb: -26, attackMs: 25, holdMs: 200, releaseMs: 150 },
                eq: { on: false, b1: 3.0, b2: -3.0, b3: 2.5, b4: 3.0 },
                comp: { on: false, ratio: 4.0, thresDb: -18, gainDb: 3.0, attackMs: 6, releaseMs: 60 },
                gain: { on: false, db: 2.0 },
                limiter: { on: false, thresDb: -3.0, releaseMs: 60 }
            };

            const voiceCleanerState = {
                enabled: false,
                noisePct: 85,
                edisonThreshDb: -36,
                gateThreshDb: -40,
                gateReleaseMs: 85,
                hpFreqHz: 85,
                breathMode: 'remove_all',
                breathDepthPct: 100,
                roomCleanPct: 65,
                acquiredNoiseProfile: null,
                acquiredNoiseFloorDb: null,
                previewSrc: null,
                previewMode: null
            };

            let timelineRegions = [];
            let activeRecRegion = null;
            let playheadTime = 0;
            let recordStartTime = 0;
            let waveZoom = 1.0;
            let selectedRegionId = null;

            // Time Signature & Count-In State
            let beatsPerBar = 4;
            let noteValue = 4;
            let tempBeatsPerBar = 4;
            let tempNoteValue = 4;
            let countInBars = 0;
            let isCountingIn = false;
            let countInRafId = null;
            let countInAudioCtx = null;
            let preRollSources = [];

            // Mic Recording & Zero-Echo / Zero-Shake Live Monitoring State
            let isRecording = false;
            let activeSampleRate = DEFAULT_SAMPLE_RATE;
            let micStream = null;
            let recAudioCtx = null;
            let analyser = null;
            let liveRecPreGain = null;
            let liveMonInputGain = null;
            let liveRecDspChain = null;
            let liveMonitorHp = null;
            let liveMonitorNotch1 = null;
            let liveMonitorNotch2 = null;
            let liveMonitorNotch3 = null;
            let liveMonitorLp = null;
            let liveMonitorGain = null;
            let liveMonitorShaper = null;
            let liveOutAnalyser = null;
            let isLiveMonitorRoutedToSpeaker = false;
            let micStreamConstraintKey = '';
            let liveMeterRafId = null;
            let recWorkletNode = null;
            let recWorkletLoaded = false;
            let liveVcWorkletNode = null;
            let liveVcWorkletLoaded = false;
            let liveVcFallbackNode = null;
            let scriptProcessorNode = null;
            let recMixBus = null;
            let recStreamDest = null;
            let recInternalSources = [];
            let mediaRecorderInstance = null;
            let recordedMediaChunks = [];
            let lastOverwriteTickPerf = 0;
            let currentPcmBuffers = [];
            let recRafId = null;
            let nextTakeNum = 1;

            // Playback & Live Rise Analyser State
            let playAudioCtx = null;
            let playDspChain = null;
            let playAnalyser = null;
            let playAnalyserData = null;
            let isPlaying = false;
            let playStartCtxTime = 0;
            let playStartOffset = 0;
            let playRafId = null;
            let activePlaySources = [];
            let voicePulse = 0;

            // Undo / Redo History Stacks
            const timelineUndoStack = [];
            const timelineRedoStack = [];

            // Pointer / Scrub / Shift / Pinch-Zoom State (with Touch/Mouse Deduplication)
            let isScrubbing = false;
            let draggingRegionId = null;
            let dragStartX = 0;
            let dragOrigPlayhead = 0;
            let dragOrigRegionStart = 0;
            let didDragMove = false;
            let holdTimer = null;
            let holdTargetRegId = null;
            let pinchStartDist = null;
            let pinchStartZoom = 1.0;
            let lastTouchEventTime = 0;

            // Audio Workstation Synchronized State (Fast Cached Peak Engine + Loop Region)
            const DAW_TRACK_ROW_HEIGHT = 120;
            const DAW_MIN_PX_PER_SEC = 1.2;
            const DAW_MAX_PX_PER_SEC = 12000;
            const DAW_RULER_MAX_SEC = 1800;
            const DAW_TRACK_COLORS = ['#ef4444', '#3b82f6', '#a855f7', '#10b981', '#f97316', '#06b6d4', '#ec4899', '#ac8e0f'];
            const dawState = {
                pxPerSec: 28,
                playheadScreenX: 180,
                loopEnabled: false,
                loopStartSec: 0,
                loopEndSec: 12,
                loopActiveDrag: false,
                dirty: true,
                lastTrackSig: '',
                lastRenderedTime: -1,
                lastRenderedPx: -1,
                activeDecodes: 0
            };
            const dawPcmPeakCache = new WeakMap();

            // --- 3. Utility Helpers ---
            function formatClockTime(sec) {
                const isNeg = sec < -0.04;
                const val = Math.abs(Number(sec) || 0);
                const total = Math.floor(val);
                const tenths = Math.floor((val - total) * 10);
                const m = String(Math.floor(total / 60)).padStart(2, '0');
                const s = String(total % 60).padStart(2, '0');
                return `${isNeg ? '-' : ''}${m}:${s}.${tenths}`;
            }

            function showToast(msg) {
                if (!toast) return;
                toast.textContent = msg;
                toast.classList.remove('opacity-0');
                toast.classList.add('opacity-100');
                clearTimeout(toast._t);
                toast._t = setTimeout(() => {
                    toast.classList.remove('opacity-100');
                    toast.classList.add('opacity-0');
                }, 2200);
            }

            function getPixelsPerSecond() {
                return BASE_PPS * waveZoom;
            }

            function getPlayheadAnchorX(width) {
                return width * 0.5;
            }

            function getMaxTimelineEnd() {
                let maxEnd = 0;
                for (let i = 0; i < timelineRegions.length; i++) {
                    const r = timelineRegions[i];
                    if (r.muted) continue;
                    maxEnd = Math.max(maxEnd, (Number(r.startTime) || 0) + (Number(r.duration) || 0));
                }
                if (maxEnd === 0 && timelineRegions.length > 0) {
                    for (let i = 0; i < timelineRegions.length; i++) {
                        const r = timelineRegions[i];
                        maxEnd = Math.max(maxEnd, (Number(r.startTime) || 0) + (Number(r.duration) || 0));
                    }
                }
                return maxEnd;
            }

            function updateTransportButtonsUI() {
                const hasTakes = timelineRegions.length > 0;
                if (playBtn) playBtn.disabled = !hasTakes || isRecording || isCountingIn;
                if (restartBtn) restartBtn.disabled = !hasTakes || isRecording || isCountingIn;
                if (leftTakeCountLabel) {
                    const n = timelineRegions.length;
                    leftTakeCountLabel.textContent = `${n} ${n === 1 ? 'take' : 'takes'}`;
                }
                if (takesDashboardDotBadge) {
                    const n = timelineRegions.length;
                    takesDashboardDotBadge.textContent = String(n);
                    takesDashboardDotBadge.classList.toggle('hidden', n === 0);
                }
                if (dashTotalTakesLbl) {
                    const n = timelineRegions.length;
                    dashTotalTakesLbl.textContent = `${n} Track${n === 1 ? '' : 's'}`;
                }
                if (dawTimecodeBadge) {
                    dawTimecodeBadge.textContent = formatClockTime(playheadTime);
                }
            }

            function syncPlayPauseIcon(playingNow) {
                if (!playPauseSvgIcon) return;
                playPauseSvgIcon.innerHTML = playingNow
                    ? '<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />'
                    : '<path d="M8 5v14l11-7z" />';
            }

            function updatePlayTrackWhileRecUI() {
                if (!playTrackWhileRecBtn || !playTrackWhileRecDot || !playTrackWhileRecLbl) return;
                if (flState.playTrackWhileRec) {
                    playTrackWhileRecBtn.className = 'absolute right-1.5 top-1/2 -translate-y-1/2 z-20 px-2 py-0.5 rounded-full bg-emerald-900/90 border border-emerald-400/80 text-[10px] font-extrabold text-emerald-200 flex items-center gap-1.5 cursor-pointer hover:brightness-110 transition-all';
                    playTrackWhileRecDot.className = 'w-2 h-2 rounded-full bg-emerald-400';
                    playTrackWhileRecLbl.textContent = 'Play Track: ON';
                } else {
                    playTrackWhileRecBtn.className = 'absolute right-1.5 top-1/2 -translate-y-1/2 z-20 px-2 py-0.5 rounded-full bg-slate-900/95 border border-slate-600 text-[10px] font-extrabold text-slate-400 flex items-center gap-1.5 cursor-pointer hover:brightness-110 transition-all';
                    playTrackWhileRecDot.className = 'w-2 h-2 rounded-full bg-slate-500';
                    playTrackWhileRecLbl.textContent = 'Play Track: OFF';
                }
            }

            function updateTrackModePill() {
                if (trackModePill) {
                    trackModePill.textContent = `${flState.audioTrack} • ${flState.inputSource}`;
                }
                if (flAudioStatusLbl) {
                    const baseMs = (flState.bufferSamples / (flState.sampleRate || 48000)) * 1000;
                    const mult = flState.tripleBuffer ? 1.5 : 1.0;
                    const ms = Math.round(baseMs * mult);
                    flAudioStatusLbl.textContent = `● Status: ${flState.driver} • ${flState.bufferSamples} smp (${ms}ms) • ${flState.sampleRate} Hz • ${flState.playbackTracking}`;
                }
                if (latSwitch48kBtn) {
                    latSwitch48kBtn.textContent = flState.sampleRate === 48000 ? '48000 Hz ✓' : 'Switch to 48000 Hz';
                }
                updateLatencySvgAndReadout();
            }

            function computeEffectiveLatencyCompMs() {
                if (!latencyState.diskComp && !latencyState.adjustPos) return 0;
                const bufMs = (flState.bufferSamples / (flState.sampleRate || 48000)) * 1000 * (flState.tripleBuffer ? 1.5 : 1.0);
                const pdcMs = latencyState.autoPdc ? (fruityLimiter.on ? fruityLimiter.aheadMs : 0) : 0;
                const trackOffsetMs = (flState.playbackOffsetPct / 100) * 15;
                const baseComp = latencyState.diskComp ? (bufMs + pdcMs + trackOffsetMs) : 0;
                const manualComp = latencyState.adjustPos ? latencyState.manualOffsetMs : 0;
                return +(baseComp + manualComp).toFixed(1);
            }

            function updateLatencySvgAndReadout() {
                const totalMs = computeEffectiveLatencyCompMs();
                if (latTotalReadout) latTotalReadout.textContent = `Total Comp: ${totalMs >= 0 ? '+' : ''}${totalMs.toFixed(1)} ms`;
                if (latHwReadout) {
                    const hwLatMs = recAudioCtx && typeof recAudioCtx.baseLatency === 'number'
                        ? Math.round(((recAudioCtx.baseLatency || 0) + (recAudioCtx.outputLatency || 0)) * 1000)
                        : Math.round((flState.bufferSamples / (flState.sampleRate || 48000)) * 1000);
                    latHwReadout.textContent = `Hardware Rate: ${flState.sampleRate} Hz • Est. Latency: ~${hwLatMs} ms • ${flState.playbackTracking}`;
                }
                if (latencyFixBadge) {
                    if (latencyState.manualOffsetMs !== 0) {
                        latencyFixBadge.textContent = `${latencyState.manualOffsetMs > 0 ? '+' : ''}${latencyState.manualOffsetMs}ms`;
                    } else {
                        latencyFixBadge.textContent = latencyState.autoPdc ? 'AUTO' : 'OFF';
                    }
                }
                if (latManualValLbl) {
                    const m = latencyState.manualOffsetMs;
                    if (latencyState.unit === 'samples') {
                        const smp = Math.round((m / 1000) * (flState.sampleRate || 48000));
                        latManualValLbl.textContent = `${smp >= 0 ? '+' : ''}${smp} smp`;
                    } else if (latencyState.unit === 'beats') {
                        const beats = (m / 1000) / Math.max(0.1, 60 / (flState.tempoBpm || 96));
                        latManualValLbl.textContent = `${beats >= 0 ? '+' : ''}${beats.toFixed(3)} beats`;
                    } else {
                        latManualValLbl.textContent = `${m >= 0 ? '+' : ''}${m.toFixed(1)} ms`;
                    }
                }
                const alignedPath = document.getElementById('svgLatWaveAligned');
                const origPath = document.getElementById('svgLatWaveOrig');
                const node = document.getElementById('svgLatNode');
                if (alignedPath && origPath && node) {
                    const shiftPx = Math.max(-70, Math.min(70, (totalMs / 200) * 70));
                    const cx = 160 + shiftPx;
                    origPath.setAttribute('d', `M 100 32 Q 120 12, 140 32 T 180 32 T 220 32`);
                    alignedPath.setAttribute('d', `M ${(100 + shiftPx).toFixed(1)} 32 Q ${(120 + shiftPx).toFixed(1)} 12, ${(140 + shiftPx).toFixed(1)} 32 T ${(180 + shiftPx).toFixed(1)} 32 T ${(220 + shiftPx).toFixed(1)} 32`);
                    node.setAttribute('cx', cx.toFixed(1));
                }
            }

            function buildVisualPcmBuffer(pcmData) {
                if (!pcmData || pcmData.length === 0) return new Float32Array(0);
                let peak = 0.001;
                for (let i = 0; i < pcmData.length; i += 2) {
                    const a = Math.abs(pcmData[i]);
                    if (a > peak) peak = a;
                }
                const gain = Math.min(2.2, 0.94 / peak);
                const vis = new Float32Array(pcmData.length);
                for (let i = 0; i < pcmData.length; i++) {
                    vis[i] = Math.max(-1, Math.min(1, pcmData[i] * gain));
                }
                return vis;
            }

            function applyDeclickingToPcm(pcmData, sr) {
                if (!pcmData || pcmData.length < 64) return pcmData;
                const out = new Float32Array(pcmData);
                let fadeInMs = 12;
                let fadeOutMs = 12;
                if (flState.declickMode === 'Smooth (bleeding)') {
                    fadeInMs = 35;
                    fadeOutMs = 35;
                } else if (flState.declickMode === 'Transient (no bleeding)') {
                    fadeInMs = 2;
                    fadeOutMs = 6;
                } else if (flState.declickMode === 'Out only') {
                    fadeInMs = 0;
                    fadeOutMs = 18;
                }
                const inSamples = Math.min(Math.floor(out.length / 4), Math.round((fadeInMs / 1000) * sr));
                const outSamples = Math.min(Math.floor(out.length / 4), Math.round((fadeOutMs / 1000) * sr));
                for (let i = 0; i < inSamples; i++) {
                    out[i] *= 0.5 * (1 - Math.cos(Math.PI * i / inSamples));
                }
                for (let i = 0; i < outSamples; i++) {
                    out[out.length - 1 - i] *= 0.5 * (1 - Math.cos(Math.PI * i / outSamples));
                }
                return out;
            }

            function encodePcmToWavBlob(pcm, sr) {
                const dataSize = pcm.length * 2;
                const buffer = new ArrayBuffer(44 + dataSize);
                const view = new DataView(buffer);
                const writeStr = (off, str) => {
                    for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
                };
                writeStr(0, 'RIFF');
                view.setUint32(4, 36 + dataSize, true);
                writeStr(8, 'WAVE');
                writeStr(12, 'fmt ');
                view.setUint32(16, 16, true);
                view.setUint16(20, 1, true);
                view.setUint16(22, 1, true);
                view.setUint32(24, sr, true);
                view.setUint32(28, sr * 2, true);
                view.setUint16(32, 2, true);
                view.setUint16(34, 16, true);
                writeStr(36, 'data');
                view.setUint32(40, dataSize, true);
                let offset = 44;
                for (let i = 0; i < pcm.length; i++, offset += 2) {
                    const s = Math.max(-1, Math.min(1, pcm[i]));
                    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
                }
                return new Blob([buffer], { type: 'audio/wav' });
            }

            // --- 4. Undo / Redo History Engine ---
            function cloneRegion(r) {
                return {
                    id: r.id,
                    label: r.label,
                    color: r.color || DAW_TRACK_COLORS[0],
                    volume: typeof r.volume === 'number' ? r.volume : 1.0,
                    startTime: r.startTime,
                    baseStartTime: typeof r.baseStartTime === 'number' ? r.baseStartTime : r.startTime,
                    appliedLatencyMs: Number(r.appliedLatencyMs) || 0,
                    duration: r.duration,
                    loopCount: Math.max(1, parseInt(r.loopCount, 10) || 1),
                    muted: Boolean(r.muted),
                    soloed: Boolean(r.soloed),
                    isEmptyTrack: Boolean(r.isEmptyTrack),
                    isVoiceCleaned: Boolean(r.isVoiceCleaned),
                    sampleRate: r.sampleRate || DEFAULT_SAMPLE_RATE,
                    origPcmBackup: r.origPcmBackup || r.pcmData || new Float32Array(0),
                    rawPcmData: r.rawPcmData || r.pcmData || new Float32Array(0),
                    pcmData: r.pcmData || new Float32Array(0),
                    visualPcm: r.visualPcm || new Float32Array(0),
                    trackId: r.trackId || r.id,
                    pan: typeof r.pan === "number" ? r.pan : 0,
                    _gainDb: Number(r._gainDb) || 0,
                    _transposeSt: Number(r._transposeSt) || 0,
                    stretchRate: Number(r.stretchRate) || 1.0,
                    fadeInSec: Number(r.fadeInSec) || 0,
                    fadeOutSec: Number(r.fadeOutSec) || 0,
                    _rtOrigPcmBackup: r._rtOrigPcmBackup || null,
                    _rtOrigDurBackup: typeof r._rtOrigDurBackup === "number" ? r._rtOrigDurBackup : undefined,
                    _rtOrigStartBackup: typeof r._rtOrigStartBackup === "number" ? r._rtOrigStartBackup : undefined,
                    _pvVisPeaks: r._pvVisPeaks || null,
                    _pvVisPeaksSrc: r._pvVisPeaksSrc || null,
                    _audioBuffer: r._audioBuffer || null
                };
            }

            function applyLatencyOffsetToRegion(reg, compMs) {
                if (!reg) return;
                if (!reg.rawPcmData || reg.rawPcmData.length === 0) {
                    reg.rawPcmData = new Float32Array(reg.pcmData || 0);
                }
                if (typeof reg.baseStartTime !== 'number') {
                    reg.baseStartTime = reg.startTime;
                }
                const sr = reg.sampleRate || DEFAULT_SAMPLE_RATE;
                const shiftSec = (Number(compMs) || 0) / 1000;
                const desiredStart = reg.baseStartTime - shiftSec;

                let nextPcm = reg.rawPcmData;
                if (desiredStart >= 0) {
                    reg.startTime = +desiredStart.toFixed(3);
                    nextPcm = new Float32Array(reg.rawPcmData);
                } else {
                    reg.startTime = 0;
                    const trimSamples = Math.min(
                        Math.max(0, reg.rawPcmData.length - Math.floor(sr * 0.1)),
                        Math.floor(Math.abs(desiredStart) * sr)
                    );
                    nextPcm = reg.rawPcmData.slice(trimSamples);
                    const fadeSmp = Math.min(nextPcm.length, Math.floor(sr * 0.004));
                    for (let i = 0; i < fadeSmp; i++) {
                        nextPcm[i] *= (i / fadeSmp);
                    }
                }

                reg.appliedLatencyMs = Number(compMs) || 0;
                reg.pcmData = nextPcm;
                reg.visualPcm = buildVisualPcmBuffer(nextPcm);
                reg.duration = Math.max(0.1, nextPcm.length / sr);
                reg._audioBuffer = null;
            }

            function updateUndoRedoButtonsUI() {
                if (undoTimelineBtn) undoTimelineBtn.disabled = timelineUndoStack.length === 0;
                if (redoTimelineBtn) redoTimelineBtn.disabled = timelineRedoStack.length === 0;
            }

            function pushHistorySnapshot() {
                timelineUndoStack.push({
                    playheadTime,
                    selectedRegionId,
                    regions: timelineRegions.map(cloneRegion)
                });
                if (timelineUndoStack.length > 40) timelineUndoStack.shift();
                timelineRedoStack.length = 0;
                updateUndoRedoButtonsUI();
            }

            function applyHistorySnapshot(snap) {
                if (!snap) return;
                const wasPlayingSnap = isPlaying;
                if (!wasPlayingSnap) stopPlayback(false);
                timelineRegions = snap.regions.map(cloneRegion);
                playheadTime = Math.max(0, Number(snap.playheadTime) || 0);
                selectedRegionId = snap.selectedRegionId || null;
                timeDisplay.textContent = formatClockTime(playheadTime);
                updateTransportButtonsUI();
                updateUndoRedoButtonsUI();
                drawTimeline();
                renderTakesDashboard();
                if (wasPlayingSnap) {
                    if (timelineRegions.length > 0 && getMaxTimelineEnd() > 0.05) startPlayback(playheadTime);
                    else stopPlayback(false);
                }
            }

            if (undoTimelineBtn) {
                undoTimelineBtn.addEventListener('click', () => {
                    if (timelineUndoStack.length === 0) return;
                    timelineRedoStack.push({
                        playheadTime,
                        selectedRegionId,
                        regions: timelineRegions.map(cloneRegion)
                    });
                    const prev = timelineUndoStack.pop();
                    applyHistorySnapshot(prev);
                    showToast('Undo applied');
                });
            }

            if (redoTimelineBtn) {
                redoTimelineBtn.addEventListener('click', () => {
                    if (timelineRedoStack.length === 0) return;
                    timelineUndoStack.push({
                        playheadTime,
                        selectedRegionId,
                        regions: timelineRegions.map(cloneRegion)
                    });
                    const next = timelineRedoStack.pop();
                    applyHistorySnapshot(next);
                    showToast('Redo applied');
                });
            }

            // --- 5. Zero-Lookahead Live Vocal Chain DSP + Unified Fruity Limiter + Independent SVG Generators ---
            function createVocalChainNodes(ctx, destNode, isLiveSpeakerBus = false) {
                const input = ctx.createGain();
                input.gain.value = 1.0;

                const pitcherFilter = ctx.createBiquadFilter();
                pitcherFilter.type = 'peaking';
                pitcherFilter.frequency.value = 2800;
                pitcherFilter.Q.value = 1.1;
                pitcherFilter.gain.value = 0;

                const eqHp = ctx.createBiquadFilter();
                eqHp.type = 'highpass';
                eqHp.frequency.value = 80;
                eqHp.Q.value = 0.707;

                const eqMud = ctx.createBiquadFilter();
                eqMud.type = 'peaking';
                eqMud.frequency.value = 290;
                eqMud.Q.value = 1.3;
                eqMud.gain.value = 0;

                const eqAir = ctx.createBiquadFilter();
                eqAir.type = 'highshelf';
                eqAir.frequency.value = 10500;
                eqAir.gain.value = 0;

                let comp = null;
                let limComp = null;
                let limCeil = null;
                const compMakeup = ctx.createGain();
                compMakeup.gain.value = 1.0;
                const limMakeup = ctx.createGain();
                limMakeup.gain.value = 1.0;

                const revTone = ctx.createBiquadFilter();
                revTone.type = 'lowpass';
                revTone.frequency.value = 4200;

                const revDelayL = ctx.createDelay(0.5);
                const revDelayR = ctx.createDelay(0.5);
                revDelayL.delayTime.value = 0.043;
                revDelayR.delayTime.value = 0.067;

                const revWet = ctx.createGain();
                revWet.gain.value = 0;

                const dlyNode = ctx.createDelay(1.0);
                dlyNode.delayTime.value = 0.31;
                const dlyFb = ctx.createGain();
                dlyFb.gain.value = 0;
                const dlyWet = ctx.createGain();
                dlyWet.gain.value = 0;

                const masterOut = ctx.createGain();
                masterOut.gain.value = 1.0;

                // OBS Pro Mic Filters Stage (7H1r1fC_HMY: Noise Suppression HPF + 4-Band ReaEQ + OBS Comp + OBS Gain + OBS Limiter)
                const obsNsHp = ctx.createBiquadFilter();
                obsNsHp.type = 'highpass';
                obsNsHp.frequency.value = 20;
                obsNsHp.Q.value = 0.707;

                // Pro Voice Cleaner Real-Time Live Stage (Rumble/Wind HPF + Electrical Hum Notch + Room Echo Cut + Mic Hiss Cut + Vocal Clarity)
                const vcLiveHp = ctx.createBiquadFilter();
                vcLiveHp.type = 'highpass';
                vcLiveHp.frequency.value = 20;
                vcLiveHp.Q.value = 0.707;

                const vcLiveHumNotch = ctx.createBiquadFilter();
                vcLiveHumNotch.type = 'notch';
                vcLiveHumNotch.frequency.value = 50;
                vcLiveHumNotch.Q.value = 8.0;

                const vcLiveRoomCut = ctx.createBiquadFilter();
                vcLiveRoomCut.type = 'peaking';
                vcLiveRoomCut.frequency.value = 450;
                vcLiveRoomCut.Q.value = 1.2;
                vcLiveRoomCut.gain.value = 0;

                const vcLiveHissCut = ctx.createBiquadFilter();
                vcLiveHissCut.type = 'highshelf';
                vcLiveHissCut.frequency.value = 8200;
                vcLiveHissCut.gain.value = 0;

                const vcLiveClarity = ctx.createBiquadFilter();
                vcLiveClarity.type = 'peaking';
                vcLiveClarity.frequency.value = 3000;
                vcLiveClarity.Q.value = 1.1;
                vcLiveClarity.gain.value = 0;

                const obsEqB1 = ctx.createBiquadFilter();
                obsEqB1.type = 'lowshelf';
                obsEqB1.frequency.value = 95;
                obsEqB1.gain.value = 0;

                const obsEqB2 = ctx.createBiquadFilter();
                obsEqB2.type = 'peaking';
                obsEqB2.frequency.value = 320;
                obsEqB2.Q.value = 1.4;
                obsEqB2.gain.value = 0;

                const obsEqB3 = ctx.createBiquadFilter();
                obsEqB3.type = 'peaking';
                obsEqB3.frequency.value = 3200;
                obsEqB3.Q.value = 1.2;
                obsEqB3.gain.value = 0;

                const obsEqB4 = ctx.createBiquadFilter();
                obsEqB4.type = 'highshelf';
                obsEqB4.frequency.value = 10000;
                obsEqB4.gain.value = 0;

                const obsGainNode = ctx.createGain();
                obsGainNode.gain.value = 1.0;

                let obsComp = null;
                let obsLim = null;

                input.connect(vcLiveHp);
                vcLiveHp.connect(vcLiveHumNotch);
                vcLiveHumNotch.connect(vcLiveRoomCut);
                vcLiveRoomCut.connect(vcLiveHissCut);
                vcLiveHissCut.connect(vcLiveClarity);
                vcLiveClarity.connect(obsNsHp);
                obsNsHp.connect(obsEqB1);
                obsEqB1.connect(obsEqB2);
                obsEqB2.connect(obsEqB3);
                obsEqB3.connect(obsEqB4);

                if (isLiveSpeakerBus) {
                    obsEqB4.connect(obsGainNode);
                    obsGainNode.connect(pitcherFilter);
                } else {
                    obsComp = ctx.createDynamicsCompressor();
                    obsComp.threshold.value = 0;
                    obsComp.knee.value = 12;
                    obsComp.ratio.value = 1.0;
                    obsComp.attack.value = 0.006;
                    obsComp.release.value = 0.06;

                    obsLim = ctx.createDynamicsCompressor();
                    obsLim.threshold.value = -0.3;
                    obsLim.knee.value = 2;
                    obsLim.ratio.value = 20;
                    obsLim.attack.value = 0.002;
                    obsLim.release.value = 0.06;

                    obsEqB4.connect(obsComp);
                    obsComp.connect(obsGainNode);
                    obsGainNode.connect(obsLim);
                    obsLim.connect(pitcherFilter);
                }

                pitcherFilter.connect(eqHp);
                eqHp.connect(eqMud);
                eqMud.connect(eqAir);

                if (isLiveSpeakerBus) {
                    eqAir.connect(compMakeup);
                    compMakeup.connect(limMakeup);
                    limMakeup.connect(masterOut);

                    limMakeup.connect(revTone);
                    revTone.connect(revDelayL);
                    revTone.connect(revDelayR);
                    revDelayL.connect(revWet);
                    revDelayR.connect(revWet);
                    revWet.connect(masterOut);

                    limMakeup.connect(dlyNode);
                    dlyNode.connect(dlyFb);
                    dlyFb.connect(dlyNode);
                    dlyNode.connect(dlyWet);
                    dlyWet.connect(masterOut);
                } else {
                    comp = ctx.createDynamicsCompressor();
                    comp.threshold.value = -18;
                    comp.knee.value = 14;
                    comp.ratio.value = 1.0;
                    comp.attack.value = 0.01;
                    comp.release.value = 0.16;

                    limComp = ctx.createDynamicsCompressor();
                    limComp.threshold.value = 0;
                    limComp.knee.value = 10;
                    limComp.ratio.value = 1.0;
                    limComp.attack.value = 0.008;
                    limComp.release.value = 0.15;

                    limCeil = ctx.createDynamicsCompressor();
                    limCeil.threshold.value = -1.0;
                    limCeil.knee.value = 8;
                    limCeil.ratio.value = 10;
                    limCeil.attack.value = 0.005;
                    limCeil.release.value = 0.10;

                    eqAir.connect(comp);
                    comp.connect(compMakeup);
                    compMakeup.connect(limComp);
                    limComp.connect(limMakeup);
                    limMakeup.connect(limCeil);
                    limCeil.connect(masterOut);

                    limCeil.connect(revTone);
                    revTone.connect(revDelayL);
                    revTone.connect(revDelayR);
                    revDelayL.connect(revWet);
                    revDelayR.connect(revWet);
                    revWet.connect(masterOut);

                    limCeil.connect(dlyNode);
                    dlyNode.connect(dlyFb);
                    dlyFb.connect(dlyNode);
                    dlyNode.connect(dlyWet);
                    dlyWet.connect(masterOut);
                }

                masterOut.connect(destNode);

                return {
                    isLiveSpeakerBus,
                    input, vcLiveHp, vcLiveHumNotch, vcLiveRoomCut, vcLiveHissCut, vcLiveClarity,
                    obsNsHp, obsEqB1, obsEqB2, obsEqB3, obsEqB4, obsComp, obsGainNode, obsLim,
                    pitcherFilter, eqHp, eqMud, eqAir, comp, compMakeup,
                    limComp, limMakeup, limCeil, revTone, revWet, dlyNode, dlyFb, dlyWet, masterOut
                };
            }

            function applyVocalChainToNodes(chainNodes, ctx) {
                if (!chainNodes || !ctx) return;
                const now = ctx.currentTime;
                const t = 0.035;
                const isOpenSpeaker = Boolean(chainNodes.isLiveSpeakerBus && flState.monitorOutputMode === 'speaker');

                // Apply Pro Voice Cleaner Real-Time Live Stage (Active on live monitoring bus; playback takes are already cleaned offline to prevent duplicate processing)
                if (chainNodes.vcLiveHp) {
                    const liveVcActive = Boolean(voiceCleanerState.enabled);
                    const nNorm = liveVcActive ? (voiceCleanerState.noisePct / 100) : 0;
                    const rNorm = liveVcActive ? (voiceCleanerState.roomCleanPct / 100) : 0;
                    const spkScale = isOpenSpeaker ? 0.65 : 1.0;

                    // Rumble, wind & air low-cut filter
                    chainNodes.vcLiveHp.frequency.setTargetAtTime(liveVcActive ? Math.max(40, Math.min(180, voiceCleanerState.hpFreqHz)) : 20, now, t);
                    // Electrical hum suppression notch (50/60Hz region)
                    chainNodes.vcLiveHumNotch.Q.setTargetAtTime(liveVcActive && nNorm > 0.1 ? 6.0 : 40.0, now, t);
                    // Room echo & boxiness cut
                    chainNodes.vcLiveRoomCut.gain.setTargetAtTime(-rNorm * 4.2 * spkScale, now, t);
                    // Microphone hiss reduction (gentle high-shelf attenuation preserving natural voice)
                    chainNodes.vcLiveHissCut.gain.setTargetAtTime(-nNorm * 3.8 * spkScale, now, t);
                    // Natural vocal clarity lift
                    chainNodes.vcLiveClarity.gain.setTargetAtTime(liveVcActive ? (2.2 * spkScale) : 0, now, t);
                }

                // Apply OBS Pro Mic Filters (7H1r1fC_HMY)
                if (chainNodes.obsNsHp) {
                    const nsCutHz = obsMicFilters.ns.on
                        ? (obsMicFilters.ns.method === 'RNNoise' ? 95 : 80 + Math.min(60, Math.abs(obsMicFilters.ns.levelDb)))
                        : 20;
                    chainNodes.obsNsHp.frequency.setTargetAtTime(nsCutHz, now, t);
                }
                if (chainNodes.obsEqB1) {
                    const eqScale = isOpenSpeaker ? 0.5 : 1.0;
                    chainNodes.obsEqB1.gain.setTargetAtTime(obsMicFilters.eq.on ? obsMicFilters.eq.b1 * eqScale : 0, now, t);
                    chainNodes.obsEqB2.gain.setTargetAtTime(obsMicFilters.eq.on ? obsMicFilters.eq.b2 * eqScale : 0, now, t);
                    chainNodes.obsEqB3.gain.setTargetAtTime(obsMicFilters.eq.on ? obsMicFilters.eq.b3 * eqScale : 0, now, t);
                    chainNodes.obsEqB4.gain.setTargetAtTime(obsMicFilters.eq.on ? obsMicFilters.eq.b4 * eqScale : 0, now, t);
                }
                if (chainNodes.obsComp) {
                    chainNodes.obsComp.threshold.setTargetAtTime(obsMicFilters.comp.on ? obsMicFilters.comp.thresDb : 0, now, t);
                    chainNodes.obsComp.ratio.setTargetAtTime(obsMicFilters.comp.on ? obsMicFilters.comp.ratio : 1.0, now, t);
                    chainNodes.obsComp.attack.setTargetAtTime(Math.max(0.001, obsMicFilters.comp.attackMs / 1000), now, t);
                    chainNodes.obsComp.release.setTargetAtTime(Math.max(0.02, obsMicFilters.comp.releaseMs / 1000), now, t);
                }
                if (chainNodes.obsGainNode) {
                    const compBoostDb = obsMicFilters.comp.on ? obsMicFilters.comp.gainDb : 0;
                    const manualGainDb = obsMicFilters.gain.on ? obsMicFilters.gain.db : 0;
                    const totalObsDb = (compBoostDb + manualGainDb) * (isOpenSpeaker ? 0.3 : 1.0);
                    chainNodes.obsGainNode.gain.setTargetAtTime(Math.pow(10, totalObsDb / 20), now, t);
                }
                if (chainNodes.obsLim) {
                    chainNodes.obsLim.threshold.setTargetAtTime(obsMicFilters.limiter.on ? obsMicFilters.limiter.thresDb : -0.3, now, t);
                    chainNodes.obsLim.ratio.setTargetAtTime(obsMicFilters.limiter.on ? 20 : 1.0, now, t);
                    chainNodes.obsLim.release.setTargetAtTime(Math.max(0.01, obsMicFilters.limiter.releaseMs / 1000), now, t);
                }

                const pitcherBoost = vocalChain.pitcher.on
                    ? (vocalChain.pitcher.speed === 'Fast' ? (isOpenSpeaker ? 1.4 : 2.4) : (vocalChain.pitcher.speed === 'Medium' ? 1.1 : 0.7))
                    : 0;
                chainNodes.pitcherFilter.gain.setTargetAtTime(pitcherBoost, now, t);

                chainNodes.eqHp.frequency.setTargetAtTime(vocalChain.eq.on ? vocalChain.eq.hp : (isOpenSpeaker ? 120 : 40), now, t);
                chainNodes.eqMud.gain.setTargetAtTime(vocalChain.eq.on ? vocalChain.eq.mud : 0, now, t);
                chainNodes.eqAir.gain.setTargetAtTime(vocalChain.eq.on ? (isOpenSpeaker ? Math.min(2.2, vocalChain.eq.air * 0.45) : vocalChain.eq.air) : 0, now, t);

                if (chainNodes.comp) {
                    chainNodes.comp.threshold.setTargetAtTime(vocalChain.comp.on ? vocalChain.comp.thresh : 0, now, t);
                    chainNodes.comp.ratio.setTargetAtTime(vocalChain.comp.on ? vocalChain.comp.ratio : 1.0, now, t);
                }
                const compLin = vocalChain.comp.on ? Math.pow(10, (vocalChain.comp.gain * (isOpenSpeaker ? 0.18 : 0.6)) / 20) : 1.0;
                chainNodes.compMakeup.gain.setTargetAtTime(compLin, now, t);

                if (chainNodes.limComp && chainNodes.limCeil) {
                    chainNodes.limComp.threshold.setTargetAtTime(fruityLimiter.on ? fruityLimiter.thresDb : 0, now, t);
                    chainNodes.limComp.ratio.setTargetAtTime(fruityLimiter.on ? fruityLimiter.ratio : 1.0, now, t);
                    chainNodes.limComp.knee.setTargetAtTime(fruityLimiter.on ? (fruityLimiter.kneePct * 0.25) : 10, now, t);
                    chainNodes.limComp.attack.setTargetAtTime(Math.max(0.005, fruityLimiter.attMs / 1000), now, t);
                    chainNodes.limComp.release.setTargetAtTime(Math.max(0.06, fruityLimiter.relMs / 1000), now, t);
                    chainNodes.limCeil.threshold.setTargetAtTime(fruityLimiter.on ? Math.min(-0.8, fruityLimiter.ceilDb) : -1.0, now, t);
                }
                const limGainLin = fruityLimiter.on ? Math.pow(10, (fruityLimiter.gainDb * (isOpenSpeaker ? 0.20 : 1.0)) / 20) : 1.0;
                chainNodes.limMakeup.gain.setTargetAtTime(limGainLin, now, t);

                chainNodes.revTone.frequency.setTargetAtTime(vocalChain.reverb.tone, now, t);
                const revScale = isOpenSpeaker ? 0.0 : 0.45;
                chainNodes.revWet.gain.setTargetAtTime(vocalChain.reverb.on ? (vocalChain.reverb.wet / 100) * revScale : 0, now, t);

                chainNodes.dlyNode.delayTime.setTargetAtTime(Math.max(0.08, vocalChain.delay.time / 1000), now, 0.05);
                const maxFb = isOpenSpeaker ? 0.0 : 0.60;
                chainNodes.dlyFb.gain.setTargetAtTime(vocalChain.delay.on ? Math.min(maxFb, vocalChain.delay.feed / 100) : 0, now, t);
                const dlyScale = isOpenSpeaker ? 0.0 : 0.45;
                chainNodes.dlyWet.gain.setTargetAtTime(vocalChain.delay.on ? (vocalChain.delay.wet / 100) * dlyScale : 0, now, t);
            }

            function syncAllActiveDspChains() {
                if (typeof pvSaveCurrentEffectsToSelectedTrack === "function") pvSaveCurrentEffectsToSelectedTrack();
                else if (playDspChain && playAudioCtx) applyVocalChainToNodes(playDspChain, playAudioCtx);
                if (liveRecDspChain && recAudioCtx) applyVocalChainToNodes(liveRecDspChain, recAudioCtx);
                syncLiveVcProcessorParams();
                updateVocalChainSvgGenerators();
                updateVocalChainBadgeUI();
                updateObsMicSvgGenerators();
                updateObsMicBadgeUI();
                updateProVoiceCleanerBadgeUI();
            }

            // --- 5A. Real-Time Live Pro Voice Cleaner Processor (Linked Directly to Speaker Monitor) ---
            function syncLiveVcProcessorParams() {
                const payload = {
                    type: 'params',
                    enabled: Boolean(voiceCleanerState.enabled),
                    noisePct: Number(voiceCleanerState.noisePct) || 0,
                    edisonThreshDb: Number(voiceCleanerState.edisonThreshDb) || -36,
                    gateThreshDb: Number(voiceCleanerState.gateThreshDb) || -40,
                    gateReleaseMs: Number(voiceCleanerState.gateReleaseMs) || 85,
                    breathMode: voiceCleanerState.breathMode || 'remove_all',
                    breathDepthPct: Number(voiceCleanerState.breathDepthPct) || 0,
                    roomCleanPct: Number(voiceCleanerState.roomCleanPct) || 0
                };
                if (liveVcWorkletNode && liveVcWorkletNode.port) {
                    try { liveVcWorkletNode.port.postMessage(payload); } catch (e) {}
                }
                if (liveVcFallbackNode) {
                    liveVcFallbackNode._vcParams = payload;
                }
            }

            async function ensureLiveVcWorkletLoaded(ctx) {
                if (!ctx || !ctx.audioWorklet || typeof Blob === 'undefined') return false;
                if (liveVcWorkletLoaded && ctx._pureVoiceLiveVcReady) return true;
                try {
                    const workletCode = `
                        class PureVoiceLiveCleanerProcessor extends AudioWorkletProcessor {
                            constructor() {
                                super();
                                this.p = {
                                    enabled: false,
                                    noisePct: 85,
                                    edisonThreshDb: -36,
                                    gateThreshDb: -40,
                                    gateReleaseMs: 85,
                                    breathMode: 'remove_all',
                                    breathDepthPct: 100,
                                    roomCleanPct: 65
                                };
                                this.gain = 1.0;
                                this.lpState = 0.0;
                                this.fastEnv = 0.0;
                                this.slowEnv = 0.0;
                                this.breathFrames = 0;
                                this.port.onmessage = (ev) => {
                                    if (ev.data && ev.data.type === 'params') {
                                        this.p = ev.data;
                                    }
                                };
                            }
                            process(inputs, outputs) {
                                const input = inputs && inputs[0] && inputs[0][0];
                                const output = outputs && outputs[0] && outputs[0][0];
                                if (!output) return true;
                                if (!input || input.length === 0) {
                                    output.fill(0);
                                    return true;
                                }
                                if (!this.p.enabled) {
                                    for (let i = 0; i < input.length; i++) output[i] = input[i];
                                    this.gain = 1.0;
                                    return true;
                                }
                                const n = input.length;
                                const sr = sampleRate || 48000;
                                const lpAlpha = Math.exp(-2 * Math.PI * 750 / sr);
                                let sumSq = 0, lowSq = 0, highSq = 0, zc = 0;
                                let lp = this.lpState;
                                let prev = input[0];
                                for (let i = 0; i < n; i++) {
                                    const x = input[i];
                                    sumSq += x * x;
                                    lp = lpAlpha * lp + (1 - lpAlpha) * x;
                                    const hi = x - lp;
                                    lowSq += lp * lp;
                                    highSq += hi * hi;
                                    if (i > 0 && ((x >= 0) !== (prev >= 0))) zc++;
                                    prev = x;
                                }
                                this.lpState = lp;
                                const rms = Math.sqrt(sumSq / n);
                                const lowRms = Math.sqrt(lowSq / n);
                                const highRms = Math.sqrt(highSq / n);
                                const zcr = zc / n;

                                const noiseNorm = Math.max(0, Math.min(1, this.p.noisePct / 100));
                                const gateLin = Math.pow(10, this.p.gateThreshDb / 20);
                                const edisonLin = Math.pow(10, this.p.edisonThreshDb / 20);
                                const effThresh = Math.max(gateLin, edisonLin * (0.35 + 0.65 * noiseNorm));

                                let targetGain = 1.0;

                                // 1. Edison Denoise + Fruity Limiter Noise Gate
                                if (rms < effThresh) {
                                    const ratio = Math.max(0, rms / Math.max(1e-6, effThresh));
                                    const floorGain = Math.max(0.0005, 1.0 - noiseNorm * 0.999);
                                    targetGain = Math.max(floorGain, Math.pow(ratio, 2.2 + noiseNorm * 3.0));
                                } else if (noiseNorm > 0.05 && rms < effThresh * 1.6) {
                                    const t = (rms - effThresh) / Math.max(1e-6, effThresh * 0.6);
                                    const softFloor = Math.max(0.25, 1.0 - noiseNorm * 0.55);
                                    targetGain = softFloor + (1.0 - softFloor) * t;
                                }

                                // 2. Real-Time Mouth Breath & Air-Blowing Suppression
                                const breathDepth = this.p.breathMode === 'keep' ? 0 : Math.max(0, Math.min(1, this.p.breathDepthPct / 100));
                                if (breathDepth > 0.01 && rms >= effThresh * 0.35) {
                                    const isAiryBreath = (zcr > 0.12 && highRms > lowRms * 0.80) || (zcr > 0.20 && rms < 0.32);
                                    if (isAiryBreath) {
                                        this.breathFrames = Math.min(12, this.breathFrames + 1);
                                    } else {
                                        this.breathFrames = Math.max(0, this.breathFrames - 2);
                                    }
                                    if (this.breathFrames >= 2) {
                                        const bGain = this.p.breathMode === 'soften'
                                            ? Math.max(0.18, 1.0 - breathDepth * 0.78)
                                            : Math.max(0.001, 1.0 - breathDepth * 0.998);
                                        targetGain = Math.min(targetGain, bGain);
                                    }
                                } else {
                                    this.breathFrames = 0;
                                }

                                // 3. Room Echo Tail Tightening
                                const roomNorm = Math.max(0, Math.min(1, this.p.roomCleanPct / 100));
                                this.fastEnv = rms > this.fastEnv ? (0.45 * this.fastEnv + 0.55 * rms) : (0.85 * this.fastEnv + 0.15 * rms);
                                this.slowEnv = rms > this.slowEnv ? (0.80 * this.slowEnv + 0.20 * rms) : (0.975 * this.slowEnv + 0.025 * rms);
                                if (roomNorm > 0.1 && this.slowEnv > 1e-4 && this.fastEnv < this.slowEnv * 0.45) {
                                    targetGain *= Math.max(0.25, 1.0 - roomNorm * 0.55);
                                }

                                const atkCoeff = Math.exp(-1.0 / (sr * 0.004));
                                const relSec = Math.max(0.02, Math.min(0.35, this.p.gateReleaseMs / 1000));
                                const relCoeff = Math.exp(-1.0 / (sr * relSec));
                                let g = this.gain;
                                for (let i = 0; i < n; i++) {
                                    g = targetGain > g ? (atkCoeff * g + (1 - atkCoeff) * targetGain) : (relCoeff * g + (1 - relCoeff) * targetGain);
                                    output[i] = input[i] * g;
                                }
                                this.gain = g;
                                return true;
                            }
                        }
                        registerProcessor('pure-voice-live-cleaner', PureVoiceLiveCleanerProcessor);
                    `;
                    const blob = new Blob([workletCode], { type: 'application/javascript' });
                    const url = URL.createObjectURL(blob);
                    await ctx.audioWorklet.addModule(url);
                    URL.revokeObjectURL(url);
                    ctx._pureVoiceLiveVcReady = true;
                    liveVcWorkletLoaded = true;
                    return true;
                } catch (e) {
                    return false;
                }
            }

            function createLiveVcFallbackNode(ctx) {
                const node = ctx.createScriptProcessor(512, 1, 1);
                node._vcParams = {
                    enabled: Boolean(voiceCleanerState.enabled),
                    noisePct: voiceCleanerState.noisePct,
                    edisonThreshDb: voiceCleanerState.edisonThreshDb,
                    gateThreshDb: voiceCleanerState.gateThreshDb,
                    gateReleaseMs: voiceCleanerState.gateReleaseMs,
                    breathMode: voiceCleanerState.breathMode,
                    breathDepthPct: voiceCleanerState.breathDepthPct,
                    roomCleanPct: voiceCleanerState.roomCleanPct
                };
                let gain = 1.0, lpState = 0.0, fastEnv = 0.0, slowEnv = 0.0, breathFrames = 0;
                node.onaudioprocess = (ev) => {
                    const inp = ev.inputBuffer.getChannelData(0);
                    const out = ev.outputBuffer.getChannelData(0);
                    const p = node._vcParams;
                    if (!p || !p.enabled) {
                        out.set(inp);
                        gain = 1.0;
                        return;
                    }
                    const n = inp.length;
                    const sr = ctx.sampleRate || 48000;
                    const lpAlpha = Math.exp(-2 * Math.PI * 750 / sr);
                    let sumSq = 0, lowSq = 0, highSq = 0, zc = 0;
                    let lp = lpState, prev = inp[0];
                    for (let i = 0; i < n; i++) {
                        const x = inp[i];
                        sumSq += x * x;
                        lp = lpAlpha * lp + (1 - lpAlpha) * x;
                        const hi = x - lp;
                        lowSq += lp * lp;
                        highSq += hi * hi;
                        if (i > 0 && ((x >= 0) !== (prev >= 0))) zc++;
                        prev = x;
                    }
                    lpState = lp;
                    const rms = Math.sqrt(sumSq / n);
                    const lowRms = Math.sqrt(lowSq / n);
                    const highRms = Math.sqrt(highSq / n);
                    const zcr = zc / n;

                    const noiseNorm = Math.max(0, Math.min(1, p.noisePct / 100));
                    const gateLin = Math.pow(10, p.gateThreshDb / 20);
                    const edisonLin = Math.pow(10, p.edisonThreshDb / 20);
                    const effThresh = Math.max(gateLin, edisonLin * (0.35 + 0.65 * noiseNorm));

                    let targetGain = 1.0;
                    if (rms < effThresh) {
                        const ratio = Math.max(0, rms / Math.max(1e-6, effThresh));
                        const floorGain = Math.max(0.0005, 1.0 - noiseNorm * 0.999);
                        targetGain = Math.max(floorGain, Math.pow(ratio, 2.2 + noiseNorm * 3.0));
                    } else if (noiseNorm > 0.05 && rms < effThresh * 1.6) {
                        const t = (rms - effThresh) / Math.max(1e-6, effThresh * 0.6);
                        const softFloor = Math.max(0.25, 1.0 - noiseNorm * 0.55);
                        targetGain = softFloor + (1.0 - softFloor) * t;
                    }

                    const breathDepth = p.breathMode === 'keep' ? 0 : Math.max(0, Math.min(1, p.breathDepthPct / 100));
                    if (breathDepth > 0.01 && rms >= effThresh * 0.35) {
                        const isAiryBreath = (zcr > 0.12 && highRms > lowRms * 0.80) || (zcr > 0.20 && rms < 0.32);
                        breathFrames = isAiryBreath ? Math.min(12, breathFrames + 1) : Math.max(0, breathFrames - 2);
                        if (breathFrames >= 1) {
                            const bGain = p.breathMode === 'soften'
                                ? Math.max(0.18, 1.0 - breathDepth * 0.78)
                                : Math.max(0.001, 1.0 - breathDepth * 0.998);
                            targetGain = Math.min(targetGain, bGain);
                        }
                    } else {
                        breathFrames = 0;
                    }

                    const roomNorm = Math.max(0, Math.min(1, p.roomCleanPct / 100));
                    fastEnv = rms > fastEnv ? (0.45 * fastEnv + 0.55 * rms) : (0.85 * fastEnv + 0.15 * rms);
                    slowEnv = rms > slowEnv ? (0.80 * slowEnv + 0.20 * rms) : (0.975 * slowEnv + 0.025 * rms);
                    if (roomNorm > 0.1 && slowEnv > 1e-4 && fastEnv < slowEnv * 0.45) {
                        targetGain *= Math.max(0.25, 1.0 - roomNorm * 0.55);
                    }

                    const atkCoeff = Math.exp(-1.0 / (sr * 0.004));
                    const relSec = Math.max(0.02, Math.min(0.35, p.gateReleaseMs / 1000));
                    const relCoeff = Math.exp(-1.0 / (sr * relSec));
                    for (let i = 0; i < n; i++) {
                        gain = targetGain > gain ? (atkCoeff * gain + (1 - atkCoeff) * targetGain) : (relCoeff * gain + (1 - relCoeff) * targetGain);
                        out[i] = inp[i] * gain;
                    }
                };
                return node;
            }

            // --- 5B. Pro Voice Cleaner (FL Studio Edison + Fruity Limiter Gate + BandLab Breath Clean) DSP Engine ---
            function getActiveVoiceCleanerRegion() {
                return timelineRegions.find(r => r.id === selectedRegionId) || timelineRegions[timelineRegions.length - 1] || null;
            }

            function updateProVoiceCleanerBadgeUI() {
                if (vcMasterAutoToggle) vcMasterAutoToggle.checked = voiceCleanerState.enabled;
                if (voiceCleanerBadge) {
                    if (voiceCleanerState.enabled) {
                        voiceCleanerBadge.textContent = isLiveMonitoringEnabled() ? `AUTO ${voiceCleanerState.noisePct}%` : `${voiceCleanerState.noisePct}%`;
                        voiceCleanerBadge.className = 'text-[9px] font-mono px-1 rounded bg-emerald-600 text-white font-bold';
                    } else {
                        voiceCleanerBadge.textContent = 'OFF';
                        voiceCleanerBadge.className = 'text-[9px] font-mono px-1 rounded bg-slate-800 text-slate-400';
                    }
                }
            }

            function syncVcBreathModeUI() {
                const badgeMap = {
                    remove_all: 'AUTO REMOVE ALL',
                    soften: 'SOFTEN (-12 dB)',
                    keep: 'KEEP BREATHS'
                };
                if (vcBreathModeBadge) {
                    vcBreathModeBadge.textContent = badgeMap[voiceCleanerState.breathMode] || 'AUTO REMOVE ALL';
                }
                document.querySelectorAll('#vcBreathModeGroup button[data-vc-breath-mode]').forEach(btn => {
                    const m = btn.getAttribute('data-vc-breath-mode');
                    if (m === voiceCleanerState.breathMode) {
                        btn.className = 'px-2 py-1.5 rounded-lg text-[10px] font-extrabold bg-emerald-600 text-white border border-emerald-300 cursor-pointer transition-all';
                    } else {
                        btn.className = 'px-2 py-1.5 rounded-lg text-[10px] font-extrabold bg-slate-800 text-slate-300 hover:text-white border border-slate-700 cursor-pointer transition-all';
                    }
                });
            }

            function drawVcWaveformPreview() {
                if (!vcWaveformCanvas) return;
                const rect = vcWaveformCanvas.getBoundingClientRect();
                const w = Math.max(200, Math.floor(rect.width || 360));
                const h = Math.max(48, Math.floor(rect.height || 64));
                const dpr = window.devicePixelRatio || 1;
                if (vcWaveformCanvas.width !== w * dpr || vcWaveformCanvas.height !== h * dpr) {
                    vcWaveformCanvas.width = w * dpr;
                    vcWaveformCanvas.height = h * dpr;
                }
                const ctx = vcWaveformCanvas.getContext('2d');
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                ctx.clearRect(0, 0, w, h);

                const midY = h / 2;
                ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(0, midY);
                ctx.lineTo(w, midY);
                ctx.stroke();

                const reg = getActiveVoiceCleanerRegion();
                if (!reg || !reg.pcmData || reg.pcmData.length < 32) {
                    if (vcTrackNameLbl) vcTrackNameLbl.textContent = 'No audio loaded yet (Record or Load Audio)';
                    if (vcDownloadWavBtn) vcDownloadWavBtn.disabled = true;
                    ctx.fillStyle = 'rgba(148, 163, 184, 0.55)';
                    ctx.font = '600 11px Inter, sans-serif';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText('Record a take or click "Load Audio" to inspect and clean', w / 2, midY);
                    return;
                }

                if (vcTrackNameLbl) {
                    vcTrackNameLbl.textContent = `${reg.label || 'Vocal Take'} (${(Number(reg.duration) || 0).toFixed(1)}s)${reg.isVoiceCleaned ? ' • Cleaned' : ''}`;
                }
                if (vcDownloadWavBtn) vcDownloadWavBtn.disabled = false;

                const pcm = reg.pcmData;
                const totalBars = 180;
                const blockSize = Math.max(1, Math.floor(pcm.length / totalBars));
                const step = w / totalBars;
                const barW = Math.max(1.5, step * 0.65);
                for (let i = 0; i < totalBars; i++) {
                    let sum = 0;
                    const s0 = i * blockSize;
                    const s1 = Math.min(pcm.length, s0 + blockSize);
                    for (let j = s0; j < s1; j += 2) sum += pcm[j] * pcm[j];
                    const rms = Math.sqrt(sum / Math.max(1, (s1 - s0) / 2));
                    const amp = Math.max(0.04, Math.min(1, rms * 3.8));
                    const barH = Math.max(2, amp * (h * 0.84));
                    ctx.fillStyle = '#10b981';
                    ctx.fillRect(i * step, midY - barH / 2, barW, barH);
                }
            }

            function stopVoiceCleanerPreview() {
                if (voiceCleanerState.previewSrc) {
                    try { voiceCleanerState.previewSrc.stop(); } catch (e) {}
                    try { voiceCleanerState.previewSrc.disconnect(); } catch (e) {}
                    voiceCleanerState.previewSrc = null;
                }
                voiceCleanerState.previewMode = null;
                if (vcPreviewCleanBtn) vcPreviewCleanBtn.textContent = '▶ Clean';
                if (vcPreviewOrigBtn) vcPreviewOrigBtn.textContent = '🎧 Original';
                if (vcPreviewNoiseOnlyBtn) vcPreviewNoiseOnlyBtn.textContent = '🔇 Noise Only';
            }

            function vcRadix2FFT(re, im, inverse = false) {
                const n = re.length;
                for (let i = 1, j = 0; i < n; i++) {
                    let bit = n >> 1;
                    for (; j & bit; bit >>= 1) j ^= bit;
                    j ^= bit;
                    if (i < j) {
                        let tr = re[i]; re[i] = re[j]; re[j] = tr;
                        let ti = im[i]; im[i] = im[j]; im[j] = ti;
                    }
                }
                for (let len = 2; len <= n; len <<= 1) {
                    const ang = (inverse ? 2 : -2) * Math.PI / len;
                    const wlenR = Math.cos(ang), wlenI = Math.sin(ang);
                    for (let i = 0; i < n; i += len) {
                        let wR = 1, wI = 0;
                        const half = len >> 1;
                        for (let j = 0; j < half; j++) {
                            const uR = re[i + j], uI = im[i + j];
                            const vR = re[i + j + half] * wR - im[i + j + half] * wI;
                            const vI = re[i + j + half] * wI + im[i + j + half] * wR;
                            re[i + j] = uR + vR; im[i + j] = uI + vI;
                            re[i + j + half] = uR - vR; im[i + j + half] = uI - vI;
                            const nxtR = wR * wlenR - wI * wlenI;
                            wI = wR * wlenI + wI * wlenR;
                            wR = nxtR;
                        }
                    }
                }
                if (inverse) {
                    for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
                }
            }

            function runBandLabVoiceCleanerOnPcm(inputPcm, sr, opts = {}) {
                const len = inputPcm.length;
                if (!inputPcm || len < 512) return { pcm: new Float32Array(inputPcm || 0), breathsRemoved: 0, noiseFloorDb: -90 };

                const noiseStrength = Math.max(0, Math.min(1, (opts.noisePct ?? 85) / 100));
                const edisonThreshDb = opts.edisonThreshDb ?? -36;
                const gateThreshDb = opts.gateThreshDb ?? -40;
                const gateReleaseSec = Math.max(0.015, Math.min(0.35, (opts.gateReleaseMs ?? 85) / 1000));
                const breathMode = opts.breathMode || 'remove_all';
                const breathStrength = breathMode === 'keep' ? 0 : Math.max(0, Math.min(1, (opts.breathDepthPct ?? 100) / 100));
                const roomClean = Math.max(0, Math.min(1, (opts.roomCleanPct ?? 65) / 100));

                // Stage 1: Zero-Phase Parametric EQ High-Pass Rumble Filter (40Hz - 160Hz)
                const hpOut = new Float32Array(len);
                const hpCutoff = Math.max(40, Math.min(180, opts.hpFreqHz ?? (80 + noiseStrength * 20)));
                const rc = 1.0 / (2.0 * Math.PI * hpCutoff);
                const dt = 1.0 / sr;
                const hpAlpha = rc / (rc + dt);
                const fwd = new Float32Array(len);
                let prevX = inputPcm[0], prevY = 0;
                for (let i = 0; i < len; i++) {
                    const y = hpAlpha * (prevY + inputPcm[i] - prevX);
                    fwd[i] = y;
                    prevX = inputPcm[i];
                    prevY = y;
                }
                prevX = fwd[len - 1]; prevY = 0;
                for (let i = len - 1; i >= 0; i--) {
                    const y = hpAlpha * (prevY + fwd[i] - prevX);
                    hpOut[i] = y;
                    prevX = fwd[i];
                    prevY = y;
                }

                // Stage 2: Edison 512-Point Spectral Noise Profile & Smooth Wiener Subtraction
                const N = 512;
                const hop = 128;
                const halfN = (N >> 1) + 1;
                const hann = new Float32Array(N);
                for (let i = 0; i < N; i++) hann[i] = 0.5 * (1 - Math.cos(2 * Math.PI * i / N));

                const numSpecFrames = Math.max(1, Math.floor((len - N) / hop) + 1);
                const frameEnergies = new Float32Array(numSpecFrames);
                for (let f = 0; f < numSpecFrames; f++) {
                    const s0 = f * hop;
                    let e = 0;
                    for (let i = 0; i < N; i += 4) { const v = hpOut[s0 + i]; e += v * v; }
                    frameEnergies[f] = e / (N / 4);
                }

                const re = new Float32Array(N);
                const im = new Float32Array(N);
                const noiseProfile = new Float32Array(halfN);
                const threshSensitivity = Math.max(0.65, Math.min(2.2, 1.0 + ((edisonThreshDb + 36) / 30)));

                if (opts.acquiredNoiseProfile && opts.acquiredNoiseProfile.length === halfN) {
                    for (let k = 0; k < halfN; k++) {
                        noiseProfile[k] = opts.acquiredNoiseProfile[k] * (1.05 + noiseStrength * 1.15) * threshSensitivity;
                    }
                } else {
                    const sortedIdx = Array.from({ length: numSpecFrames }, (_, idx) => idx)
                        .sort((a, b) => frameEnergies[a] - frameEnergies[b]);
                    const noiseFrameCount = Math.max(3, Math.min(80, Math.floor(numSpecFrames * 0.22)));
                    for (let nf = 0; nf < noiseFrameCount; nf++) {
                        const s0 = sortedIdx[nf] * hop;
                        for (let i = 0; i < N; i++) { re[i] = hpOut[s0 + i] * hann[i]; im[i] = 0; }
                        vcRadix2FFT(re, im, false);
                        for (let k = 0; k < halfN; k++) {
                            noiseProfile[k] += Math.hypot(re[k], im[k]);
                        }
                    }
                    for (let k = 0; k < halfN; k++) {
                        noiseProfile[k] = (noiseProfile[k] / noiseFrameCount) * (1.05 + noiseStrength * 1.15) * threshSensitivity;
                    }
                }

                const out = new Float32Array(len);
                const normBuf = new Float32Array(len);
                if (noiseStrength > 0.02 && numSpecFrames >= 3) {
                    const prevGain = new Float32Array(halfN);
                    prevGain.fill(1.0);
                    const minSpecGain = Math.max(0.015, 1.0 - noiseStrength * 0.96);
                    const overSub = 0.95 + noiseStrength * 1.55 + roomClean * 0.40;

                    for (let f = 0; f < numSpecFrames; f++) {
                        const s0 = f * hop;
                        for (let i = 0; i < N; i++) { re[i] = hpOut[s0 + i] * hann[i]; im[i] = 0; }
                        vcRadix2FFT(re, im, false);

                        for (let k = 0; k < halfN; k++) {
                            const mag = Math.hypot(re[k], im[k]) + 1e-9;
                            const nMag = noiseProfile[k];
                            const snrRatio = (nMag * overSub) / mag;
                            const rawG = Math.max(minSpecGain, 1.0 - Math.min(1.0, snrRatio * snrRatio));
                            const smoothG = 0.62 * prevGain[k] + 0.38 * rawG;
                            prevGain[k] = smoothG;

                            re[k] *= smoothG;
                            im[k] *= smoothG;
                            if (k > 0 && k < N >> 1) {
                                re[N - k] = re[k];
                                im[N - k] = -im[k];
                            }
                        }
                        vcRadix2FFT(re, im, true);
                        for (let i = 0; i < N && (s0 + i) < len; i++) {
                            const w = hann[i];
                            out[s0 + i] += re[i] * w;
                            normBuf[s0 + i] += w * w;
                        }
                    }
                    for (let i = 0; i < len; i++) {
                        out[i] = normBuf[i] > 1e-5 ? (out[i] / normBuf[i]) : hpOut[i];
                    }
                } else {
                    out.set(hpOut);
                }

                // Stage 3: Fruity Limiter Noise Gate + Voiced Singing Guard + Precision Mouth Breath Detector
                const frameLen = Math.max(256, Math.round(sr * 0.015));
                const numFrames = Math.ceil(len / frameLen);
                const frameRms = new Float32Array(numFrames);
                const frameZcr = new Float32Array(numFrames);
                const frameVoiced = new Uint8Array(numFrames);

                const sortedRms = [];
                let peakRms = 0;
                const minLag = Math.max(20, Math.floor(sr / 540));
                const maxLag = Math.min(frameLen - 2, Math.ceil(sr / 75));

                for (let f = 0; f < numFrames; f++) {
                    const s0 = f * frameLen;
                    const s1 = Math.min(len, s0 + frameLen);
                    const fl = s1 - s0;
                    if (fl < 32) continue;

                    let sumSq = 0, zc = 0;
                    for (let i = s0; i < s1; i++) {
                        const v = out[i];
                        sumSq += v * v;
                        if (i > s0 && ((v >= 0) !== (out[i - 1] >= 0))) zc++;
                    }
                    const rms = Math.sqrt(sumSq / fl);
                    const zcr = zc / fl;
                    frameRms[f] = rms;
                    frameZcr[f] = zcr;
                    if (rms > peakRms) peakRms = rms;
                    if (rms > 0.0001) sortedRms.push(rms);

                    let isPeriodicVoice = false;
                    if (rms > Math.max(0.004, peakRms * 0.025) && zcr < 0.24 && fl > maxLag + 8) {
                        let bestCorr = 0;
                        for (let lag = minLag; lag <= maxLag; lag += 3) {
                            let num = 0, d1 = 0, d2 = 0;
                            for (let j = 0; j < fl - lag; j += 2) {
                                const a = out[s0 + j];
                                const b = out[s0 + j + lag];
                                num += a * b;
                                d1 += a * a;
                                d2 += b * b;
                            }
                            const denom = Math.sqrt(d1 * d2);
                            if (denom > 1e-8) {
                                const c = num / denom;
                                if (c > bestCorr) bestCorr = c;
                            }
                        }
                        if (bestCorr > 0.44) isPeriodicVoice = true;
                    }
                    frameVoiced[f] = isPeriodicVoice ? 1 : 0;
                }

                sortedRms.sort((a, b) => a - b);
                const noiseFloor = sortedRms.length > 0
                    ? sortedRms[Math.floor(sortedRms.length * 0.18)]
                    : 0.002;
                const userGateLinear = Math.pow(10, gateThreshDb / 20);
                const noiseGateThresh = Math.max(userGateLinear, noiseFloor * (1.8 + noiseStrength * 2.2));

                const frameGainTarget = new Float32Array(numFrames);
                frameGainTarget.fill(1.0);

                for (let f = 0; f < numFrames; f++) {
                    const rms = frameRms[f];
                    if (!frameVoiced[f] && rms < noiseGateThresh) {
                        const ratio = Math.max(0, rms / Math.max(1e-6, noiseGateThresh));
                        const atten = Math.pow(ratio, 2.0 + noiseStrength * 3.0);
                        const floorGain = Math.max(0.0005, 1.0 - noiseStrength * 0.999);
                        frameGainTarget[f] = Math.max(floorGain, Math.min(1.0, atten));
                    } else if (!frameVoiced[f] && roomClean > 0.1 && rms < noiseGateThresh * 1.7) {
                        frameGainTarget[f] = Math.max(0.14, 1.0 - roomClean * 0.70);
                    }
                }

                let breathsRemoved = 0;
                if (breathStrength > 0.01) {
                    const minBreathFrames = Math.max(3, Math.round(0.055 / 0.015));
                    const maxBreathFrames = Math.round(1.40 / 0.015);
                    const breathMaxRms = peakRms * 0.46;
                    const breathMinRms = Math.max(noiseFloor * 0.8, peakRms * 0.008);

                    let f = 0;
                    while (f < numFrames) {
                        const isBreathCandidate = !frameVoiced[f] &&
                            frameRms[f] >= breathMinRms &&
                            frameRms[f] <= breathMaxRms &&
                            frameZcr[f] >= 0.065;

                        if (isBreathCandidate) {
                            let endF = f;
                            while (
                                endF < numFrames &&
                                !frameVoiced[endF] &&
                                frameRms[endF] <= breathMaxRms &&
                                frameZcr[endF] >= 0.055
                            ) {
                                endF++;
                            }
                            const segLen = endF - f;
                            if (segLen >= minBreathFrames && segLen <= maxBreathFrames) {
                                breathsRemoved++;
                                const targetBreathGain = breathMode === 'soften'
                                    ? Math.max(0.15, 1.0 - breathStrength * 0.80)
                                    : Math.max(0.0005, 1.0 - breathStrength * 0.999);
                                for (let k = f; k < endF; k++) {
                                    frameGainTarget[k] = Math.min(frameGainTarget[k], targetBreathGain);
                                }
                            }
                            f = endF;
                        } else {
                            f++;
                        }
                    }
                }

                for (let f = 1; f < numFrames - 1; f++) {
                    if (frameVoiced[f]) {
                        frameGainTarget[f] = 1.0;
                        if (frameGainTarget[f - 1] < 0.78) frameGainTarget[f - 1] = Math.max(frameGainTarget[f - 1], 0.75);
                        if (frameGainTarget[f + 1] < 0.78) frameGainTarget[f + 1] = Math.max(frameGainTarget[f + 1], 0.75);
                    }
                }

                // Stage 4: Ultra-Smooth Sample-Level Attack/Release Gate Envelope
                const atkCoeff = Math.exp(-1.0 / (sr * 0.006));
                const relCoeff = Math.exp(-1.0 / (sr * gateReleaseSec));
                let envGain = frameGainTarget[0] ?? 1.0;

                for (let i = 0; i < len; i++) {
                    const fIdx = Math.min(numFrames - 1, Math.floor(i / frameLen));
                    const tgt = frameGainTarget[fIdx];
                    if (tgt > envGain) {
                        envGain = atkCoeff * envGain + (1 - atkCoeff) * tgt;
                    } else {
                        envGain = relCoeff * envGain + (1 - relCoeff) * tgt;
                    }
                    out[i] = Math.max(-0.96, Math.min(0.96, out[i] * envGain));
                }

                let peakOut = 0;
                for (let i = 0; i < len; i++) {
                    const a = Math.abs(out[i]);
                    if (a > peakOut) peakOut = a;
                }
                if (peakOut > 0.94) {
                    const sc = 0.94 / peakOut;
                    for (let i = 0; i < len; i++) out[i] *= sc;
                }

                const noiseFloorDb = Math.round(20 * Math.log10(Math.max(1e-5, noiseFloor)));
                return { pcm: out, breathsRemoved, noiseFloorDb };
            }

            function acquireEdisonNoiseProfileFromActiveTrack() {
                const reg = getActiveVoiceCleanerRegion();
                if (!reg || !reg.pcmData || reg.pcmData.length < 1024) {
                    showToast('Record or load a vocal audio file first to acquire its noise profile.');
                    return;
                }
                const src = reg.origPcmBackup || reg.pcmData;
                const N = 512, hop = 128, halfN = (N >> 1) + 1;
                const hann = new Float32Array(N);
                for (let i = 0; i < N; i++) hann[i] = 0.5 * (1 - Math.cos(2 * Math.PI * i / N));
                const numSpecFrames = Math.max(1, Math.floor((src.length - N) / hop) + 1);
                const energies = new Float32Array(numSpecFrames);
                for (let f = 0; f < numSpecFrames; f++) {
                    const s0 = f * hop;
                    let e = 0;
                    for (let i = 0; i < N; i += 4) { const v = src[s0 + i]; e += v * v; }
                    energies[f] = e / (N / 4);
                }
                const sortedIdx = Array.from({ length: numSpecFrames }, (_, idx) => idx)
                    .sort((a, b) => energies[a] - energies[b]);
                const nCount = Math.max(4, Math.min(90, Math.floor(numSpecFrames * 0.18)));
                const profile = new Float32Array(halfN);
                const re = new Float32Array(N), im = new Float32Array(N);
                let rmsSum = 0;
                for (let nf = 0; nf < nCount; nf++) {
                    const idx = sortedIdx[nf];
                    rmsSum += Math.sqrt(Math.max(1e-10, energies[idx]));
                    const s0 = idx * hop;
                    for (let i = 0; i < N; i++) { re[i] = src[s0 + i] * hann[i]; im[i] = 0; }
                    vcRadix2FFT(re, im, false);
                    for (let k = 0; k < halfN; k++) profile[k] += Math.hypot(re[k], im[k]);
                }
                for (let k = 0; k < halfN; k++) profile[k] /= nCount;
                const floorDb = Math.round(20 * Math.log10(Math.max(1e-5, rmsSum / nCount)));
                voiceCleanerState.acquiredNoiseProfile = profile;
                voiceCleanerState.acquiredNoiseFloorDb = floorDb;

                const suggestedGateDb = Math.max(-60, Math.min(-22, floorDb + 6));
                voiceCleanerState.gateThreshDb = suggestedGateDb;
                if (vcGateThreshSlider) vcGateThreshSlider.value = String(suggestedGateDb);
                if (vcGateThreshLbl) vcGateThreshLbl.textContent = `${suggestedGateDb} dB`;

                if (vcNoiseProfileBadge) {
                    vcNoiseProfileBadge.textContent = `✔ Profile Acquired (${nCount} quiet frames • Floor: ${floorDb} dB • Auto Gate: ${suggestedGateDb} dB)`;
                }
                if (vcStatusReadout) {
                    vcStatusReadout.textContent = `🎯 Edison noise fingerprint locked (${floorDb} dB floor). Press ▶ Clean or 🔇 Noise Only to audition!`;
                }
                showToast(`Edison Noise Profile acquired (${floorDb} dB room floor)`);
            }

            function startVoiceCleanerAudition(mode) {
                if (voiceCleanerState.previewMode === mode) {
                    stopVoiceCleanerPreview();
                    return;
                }
                stopVoiceCleanerPreview();
                stopPlayback(false);
                const reg = getActiveVoiceCleanerRegion();
                if (!reg || !reg.pcmData || reg.pcmData.length < 512) {
                    showToast('Record or load a vocal audio file first.');
                    return;
                }
                const ctx = ensurePlayAudioCtx();
                if (!ctx) return;

                const origPcm = reg.origPcmBackup || reg.pcmData;
                const sr = reg.sampleRate || DEFAULT_SAMPLE_RATE;
                let playPcm = origPcm;

                if (mode === 'clean' || mode === 'noise_only') {
                    const res = runBandLabVoiceCleanerOnPcm(origPcm, sr, voiceCleanerState);
                    if (mode === 'clean') {
                        playPcm = res.pcm;
                    } else {
                        const diff = new Float32Array(origPcm.length);
                        for (let i = 0; i < origPcm.length; i++) {
                            diff[i] = Math.max(-0.95, Math.min(0.95, origPcm[i] - res.pcm[i]));
                        }
                        playPcm = diff;
                    }
                }

                const buf = ctx.createBuffer(1, playPcm.length, sr);
                buf.getChannelData(0).set(playPcm);
                const src = ctx.createBufferSource();
                src.buffer = buf;
                src.loop = true;

                const g = ctx.createGain();
                const now = ctx.currentTime;
                g.gain.setValueAtTime(0.0001, now);
                g.gain.linearRampToValueAtTime(0.94, now + 0.012);

                src.connect(g);
                g.connect(ctx.destination);
                src.start(now + 0.01);

                voiceCleanerState.previewSrc = src;
                voiceCleanerState.previewMode = mode;
                if (vcPreviewCleanBtn) vcPreviewCleanBtn.textContent = mode === 'clean' ? '■ Stop Clean' : '▶ Clean';
                if (vcPreviewOrigBtn) vcPreviewOrigBtn.textContent = mode === 'orig' ? '■ Stop Orig' : '🎧 Original';
                if (vcPreviewNoiseOnlyBtn) vcPreviewNoiseOnlyBtn.textContent = mode === 'noise_only' ? '■ Stop Noise' : '🔇 Noise Only';
                if (vcStatusReadout) {
                    vcStatusReadout.textContent = mode === 'clean'
                        ? '▶ Auditioning CLEANED Vocal (Edison + Limiter Gate + EQ + Breath Clean)...'
                        : (mode === 'orig'
                            ? '▶ Auditioning ORIGINAL Untouched Vocal...'
                            : '▶ Auditioning REMOVED NOISE ONLY (Verify 0% singing voice is being cut)...');
                }
            }

            function applyVoiceCleanerToActiveTrack() {
                stopVoiceCleanerPreview();
                const reg = getActiveVoiceCleanerRegion();
                if (!reg || !reg.pcmData || reg.pcmData.length < 512) {
                    showToast('Record or load a vocal audio file first to use Voice Cleaner.');
                    return;
                }
                pushHistorySnapshot();
                if (!reg.origPcmBackup) reg.origPcmBackup = new Float32Array(reg.pcmData);
                const origSrc = reg.origPcmBackup;
                const sr = reg.sampleRate || DEFAULT_SAMPLE_RATE;
                const result = runBandLabVoiceCleanerOnPcm(origSrc, sr, voiceCleanerState);
                reg.pcmData = result.pcm;
                reg.rawPcmData = new Float32Array(result.pcm);
                reg.visualPcm = buildVisualPcmBuffer(result.pcm);
                reg.isVoiceCleaned = true;
                reg._audioBuffer = null;

                drawTimeline();
                renderTakesDashboard();
                drawVcWaveformPreview();

                const breathTxt = voiceCleanerState.breathMode === 'keep'
                    ? 'Breaths kept natural'
                    : `${result.breathsRemoved} mouth breath${result.breathsRemoved === 1 ? '' : 's'} ${voiceCleanerState.breathMode === 'soften' ? 'softened' : 'removed'}`;
                const summaryMsg = `✔ Voice Cleaned: Edison ${voiceCleanerState.noisePct}% • Gate ${voiceCleanerState.gateThreshDb}dB • HP ${voiceCleanerState.hpFreqHz}Hz • ${breathTxt}`;
                if (vcStatusReadout) vcStatusReadout.textContent = summaryMsg;
                showToast(summaryMsg);
            }

            function updateObsMicBadgeUI() {
                const count = [
                    obsMicFilters.ns.on,
                    obsMicFilters.gate.on,
                    obsMicFilters.eq.on,
                    obsMicFilters.comp.on,
                    obsMicFilters.gain.on,
                    obsMicFilters.limiter.on
                ].filter(Boolean).length;
                if (obsMicBadge) {
                    obsMicBadge.textContent = String(count);
                    obsMicBadge.className = count > 0
                        ? 'text-[9px] font-mono px-1 rounded bg-[#ac8e0f] text-white font-bold'
                        : 'text-[9px] font-mono px-1 rounded bg-slate-800 text-slate-400';
                }
            }

            function updateObsMicSvgGenerators() {
                // 1. Noise Suppression SVG
                const nsPath = document.getElementById('obsSvgNsPath');
                if (nsPath) {
                    const depth = obsMicFilters.ns.on ? Math.min(22, Math.abs(obsMicFilters.ns.levelDb) * 0.35) : 2;
                    const yFloor = 30 - (obsMicFilters.ns.on ? 0 : 14);
                    const d = `M 0 ${yFloor} Q 40 ${Math.max(6, 26 - depth * 0.6)}, 95 ${yFloor - 2} T 205 ${yFloor - 4} T 320 ${yFloor}`;
                    nsPath.setAttribute('d', d);
                    nsPath.setAttribute('opacity', obsMicFilters.ns.on ? '1' : '0.35');
                }

                // 2. Noise Gate Hysteresis SVG
                const gPath = document.getElementById('obsSvgGatePath');
                const gClose = document.getElementById('obsSvgGateCloseNode');
                const gOpen = document.getElementById('obsSvgGateOpenNode');
                if (gPath && gClose && gOpen) {
                    const cNorm = (obsMicFilters.gate.closeDb + 70) / 70;
                    const oNorm = (obsMicFilters.gate.openDb + 70) / 70;
                    const cx = Math.max(24, Math.min(260, 24 + cNorm * 240));
                    const ox = Math.max(cx + 12, Math.min(290, 24 + oNorm * 240));
                    const oy = Math.max(6, 34 - oNorm * 28);
                    gPath.setAttribute('d', `M 0 34 L ${cx.toFixed(1)} 34 L ${ox.toFixed(1)} ${oy.toFixed(1)} L 320 4`);
                    gClose.setAttribute('cx', cx.toFixed(1));
                    gOpen.setAttribute('cx', ox.toFixed(1));
                    gOpen.setAttribute('cy', oy.toFixed(1));
                    gPath.setAttribute('opacity', obsMicFilters.gate.on ? '1' : '0.35');
                }

                // 3. ReaEQ 4-Band SVG Frequency Curve
                const eqPath = document.getElementById('obsSvgReaEqPath');
                const eqArea = document.getElementById('obsSvgReaEqArea');
                const n1 = document.getElementById('obsEqNode1');
                const n2 = document.getElementById('obsEqNode2');
                const n3 = document.getElementById('obsEqNode3');
                const n4 = document.getElementById('obsEqNode4');
                if (eqPath && eqArea && n1 && n2 && n3 && n4) {
                    const sc = obsMicFilters.eq.on ? 1.8 : 0;
                    const y1 = 28 - obsMicFilters.eq.b1 * sc;
                    const y2 = 28 - obsMicFilters.eq.b2 * sc;
                    const y3 = 28 - obsMicFilters.eq.b3 * sc;
                    const y4 = 28 - obsMicFilters.eq.b4 * sc;
                    const d = `M 0 ${y1.toFixed(1)} C 28 ${y1.toFixed(1)}, 42 ${y1.toFixed(1)}, 55 ${y1.toFixed(1)} C 82 ${y1.toFixed(1)}, 98 ${y2.toFixed(1)}, 120 ${y2.toFixed(1)} C 155 ${y2.toFixed(1)}, 175 ${y3.toFixed(1)}, 205 ${y3.toFixed(1)} C 238 ${y3.toFixed(1)}, 258 ${y4.toFixed(1)}, 280 ${y4.toFixed(1)} L 320 ${y4.toFixed(1)}`;
                    eqPath.setAttribute('d', d);
                    eqArea.setAttribute('d', `${d} L 320 56 L 0 56 Z`);
                    n1.setAttribute('cy', y1.toFixed(1));
                    n2.setAttribute('cy', y2.toFixed(1));
                    n3.setAttribute('cy', y3.toFixed(1));
                    n4.setAttribute('cy', y4.toFixed(1));
                    eqPath.setAttribute('opacity', obsMicFilters.eq.on ? '1' : '0.35');
                }

                // 4. OBS Compressor SVG
                const ocPath = document.getElementById('obsSvgCompPath');
                const ocNode = document.getElementById('obsSvgCompNode');
                if (ocPath && ocNode) {
                    const tNorm = (obsMicFilters.comp.thresDb + 40) / 40;
                    const kx = 36 + tNorm * 200;
                    const ky = 34 - tNorm * 28;
                    const slope = obsMicFilters.comp.on ? (1 / Math.max(1, obsMicFilters.comp.ratio)) : 1;
                    const ey = Math.max(4, ky - (320 - kx) * 0.12 * slope);
                    ocPath.setAttribute('d', `M 0 34 L ${kx.toFixed(1)} ${ky.toFixed(1)} L 320 ${ey.toFixed(1)}`);
                    ocNode.setAttribute('cx', kx.toFixed(1));
                    ocNode.setAttribute('cy', ky.toFixed(1));
                    ocPath.setAttribute('opacity', obsMicFilters.comp.on ? '1' : '0.35');
                }
            }

            function applyObsChainToPcmOffline(pcmData, sr) {
                if (!pcmData || pcmData.length < 64) return pcmData;
                const out = new Float32Array(pcmData);

                // 1. Noise Gate (Open/Close Hysteresis with Attack/Hold/Release)
                if (obsMicFilters.gate.on) {
                    const openLin = Math.pow(10, obsMicFilters.gate.openDb / 20);
                    const closeLin = Math.pow(10, obsMicFilters.gate.closeDb / 20);
                    const holdSamples = Math.max(1, Math.round((obsMicFilters.gate.holdMs / 1000) * sr));
                    const atkStep = 1 / Math.max(1, Math.round((obsMicFilters.gate.attackMs / 1000) * sr));
                    const relStep = 1 / Math.max(1, Math.round((obsMicFilters.gate.releaseMs / 1000) * sr));
                    let gateOpen = false;
                    let holdCount = 0;
                    let env = 0;
                    let gain = 0;
                    for (let i = 0; i < out.length; i++) {
                        const a = Math.abs(out[i]);
                        env = 0.992 * env + 0.008 * a;
                        if (env >= openLin) {
                            gateOpen = true;
                            holdCount = holdSamples;
                        } else if (gateOpen) {
                            if (env < closeLin) {
                                if (holdCount > 0) holdCount--;
                                else gateOpen = false;
                            } else {
                                holdCount = holdSamples;
                            }
                        }
                        gain = gateOpen ? Math.min(1, gain + atkStep) : Math.max(0.02, gain - relStep);
                        out[i] *= gain;
                    }
                }

                // 2. OBS Compressor + Gain + Brickwall Limiter
                const thresLin = Math.pow(10, obsMicFilters.comp.thresDb / 20);
                const ratio = obsMicFilters.comp.on ? Math.max(1, obsMicFilters.comp.ratio) : 1;
                const totalGainDb = (obsMicFilters.comp.on ? obsMicFilters.comp.gainDb : 0) + (obsMicFilters.gain.on ? obsMicFilters.gain.db : 0);
                const totalGainLin = Math.pow(10, totalGainDb / 20);
                const limLin = obsMicFilters.limiter.on ? Math.pow(10, obsMicFilters.limiter.thresDb / 20) : 0.98;
                const atk = Math.exp(-1 / (Math.max(0.001, obsMicFilters.comp.attackMs / 1000) * sr));
                const rel = Math.exp(-1 / (Math.max(0.02, obsMicFilters.comp.releaseMs / 1000) * sr));
                let env = 0;
                for (let i = 0; i < out.length; i++) {
                    const x = out[i];
                    const a = Math.abs(x);
                    env = a > env ? (atk * env + (1 - atk) * a) : (rel * env + (1 - rel) * a);
                    let cGain = 1;
                    if (obsMicFilters.comp.on && env > thresLin && env > 1e-6) {
                        const overDb = 20 * Math.log10(env / thresLin);
                        const redDb = overDb / ratio;
                        cGain = Math.pow(10, (redDb - overDb) / 20);
                    }
                    let y = x * cGain * totalGainLin;
                    if (Math.abs(y) > limLin) {
                        y = Math.sign(y) * limLin;
                    }
                    out[i] = Math.max(-0.98, Math.min(0.98, y));
                }
                return out;
            }

            function updateVocalChainBadgeUI() {
                const count = [
                    vocalChain.pitcher.on,
                    vocalChain.eq.on,
                    vocalChain.comp.on,
                    vocalChain.reverb.on,
                    vocalChain.delay.on
                ].filter(Boolean).length;
                if (vocalChainBadge) vocalChainBadge.textContent = String(count);
            }

            function updateVocalChainSvgGenerators() {
                const pPath = document.getElementById('svgGenPitcherPath');
                const pArea = document.getElementById('svgGenPitcherArea');
                const pNode = document.getElementById('svgGenPitcherNode');
                if (pPath && pArea && pNode) {
                    const depth = vocalChain.pitcher.on
                        ? (vocalChain.pitcher.speed === 'Fast' ? 14 : (vocalChain.pitcher.speed === 'Medium' ? 9 : 5))
                        : 1;
                    const d = `M 0 22 Q 40 ${22 - depth}, 80 22 T 160 ${22 - depth * 0.6} T 240 22 T 320 ${22 - depth * 0.4}`;
                    pPath.setAttribute('d', d);
                    pArea.setAttribute('d', `${d} L 320 44 L 0 44 Z`);
                    pNode.setAttribute('cy', String(22 - depth * 0.6));
                    pPath.setAttribute('opacity', vocalChain.pitcher.on ? '1' : '0.35');
                }

                const ePath = document.getElementById('svgGenEqPath');
                const eArea = document.getElementById('svgGenEqArea');
                const eN1 = document.getElementById('svgGenEqNode1');
                const eN2 = document.getElementById('svgGenEqNode2');
                const eN3 = document.getElementById('svgGenEqNode3');
                if (ePath && eArea && eN1 && eN2 && eN3) {
                    const hpX = 20 + ((vocalChain.eq.hp - 50) / 130) * 55;
                    const mudY = 22 - (vocalChain.eq.on ? vocalChain.eq.mud * 1.4 : 0);
                    const airY = 22 - (vocalChain.eq.on ? vocalChain.eq.air * 1.8 : 0);
                    const startY = vocalChain.eq.on ? 40 : 22;
                    const d = `M 0 ${startY} Q ${hpX * 0.6} 22, ${hpX} 22 C 95 22, 115 ${mudY}, 135 ${mudY} C 170 ${mudY}, 220 ${airY}, 275 ${airY} L 320 ${airY}`;
                    ePath.setAttribute('d', d);
                    eArea.setAttribute('d', `${d} L 320 44 L 0 44 Z`);
                    eN1.setAttribute('cx', hpX.toFixed(1));
                    eN2.setAttribute('cy', mudY.toFixed(1));
                    eN3.setAttribute('cy', airY.toFixed(1));
                    ePath.setAttribute('opacity', vocalChain.eq.on ? '1' : '0.35');
                }

                const cPath = document.getElementById('svgGenCompPath');
                const cArea = document.getElementById('svgGenCompArea');
                const cNode = document.getElementById('svgGenCompNode');
                if (cPath && cArea && cNode) {
                    const tNorm = (vocalChain.comp.thresh + 35) / 35;
                    const kneeX = 40 + tNorm * 200;
                    const kneeY = 40 - tNorm * 32;
                    const slope = vocalChain.comp.on ? (1 / Math.max(1, vocalChain.comp.ratio)) : 1;
                    const endY = Math.max(4, kneeY - (320 - kneeX) * 0.14 * slope - (vocalChain.comp.on ? vocalChain.comp.gain * 0.6 : 0));
                    const d = `M 0 40 L ${kneeX.toFixed(1)} ${kneeY.toFixed(1)} L 320 ${endY.toFixed(1)}`;
                    cPath.setAttribute('d', d);
                    cArea.setAttribute('d', `${d} L 320 44 L 0 44 Z`);
                    cNode.setAttribute('cx', kneeX.toFixed(1));
                    cNode.setAttribute('cy', kneeY.toFixed(1));
                    cPath.setAttribute('opacity', vocalChain.comp.on ? '1' : '0.35');
                }

                const rPath = document.getElementById('svgGenRevPath');
                const rArea = document.getElementById('svgGenRevArea');
                const rNode = document.getElementById('svgGenRevNode');
                if (rPath && rArea && rNode) {
                    const h = vocalChain.reverb.on ? Math.max(6, 36 - (vocalChain.reverb.wet / 60) * 30) : 34;
                    const tailX = 140 + ((vocalChain.reverb.tone - 1800) / 7200) * 170;
                    const d = `M 10 38 Q 65 ${h.toFixed(1)}, ${tailX.toFixed(1)} 38`;
                    rPath.setAttribute('d', d);
                    rArea.setAttribute('d', `${d} Z`);
                    rNode.setAttribute('cy', (h + 5).toFixed(1));
                    rPath.setAttribute('opacity', vocalChain.reverb.on ? '1' : '0.35');
                }

                const dGroup = document.getElementById('svgGenDlyTaps');
                if (dGroup) {
                    const gap = 22 + ((vocalChain.delay.time - 100) / 550) * 44;
                    const fb = Math.max(0.2, vocalChain.delay.feed / 100);
                    const wetScale = vocalChain.delay.on ? Math.max(0.25, vocalChain.delay.wet / 50) : 0.15;
                    let bars = '';
                    let amp = 32 * wetScale;
                    for (let i = 0; i < 6; i++) {
                        const x = 18 + i * gap;
                        if (x > 312) break;
                        const bh = Math.max(3, amp);
                        bars += `<rect x="${x.toFixed(1)}" y="${(40 - bh).toFixed(1)}" width="6" height="${bh.toFixed(1)}" rx="2" fill="#22d3ee" opacity="${vocalChain.delay.on ? (1 - i * 0.12).toFixed(2) : '0.25'}" />`;
                        amp *= fb;
                    }
                    dGroup.innerHTML = bars;
                }
            }

            // --- 6. Unified Fruity Limiter Math, Visualizer & Offline Bake ---
            function updateFruityLimiterDerivedParams(source = 'master') {
                if (source === 'master') {
                    fruityLimiter.loudPct = fruityLimiter.masterPct;
                    fruityLimiter.quietPct = fruityLimiter.masterPct;
                } else {
                    fruityLimiter.masterPct = Math.round((fruityLimiter.loudPct + fruityLimiter.quietPct) * 0.5);
                }

                const lNorm = fruityLimiter.loudPct / 100;
                const qNorm = fruityLimiter.quietPct / 100;

                fruityLimiter.thresDb = +(-lNorm * 28).toFixed(1);
                fruityLimiter.ratio = +(1.0 + lNorm * 5.0).toFixed(1);
                fruityLimiter.kneePct = Math.round(lNorm * 45);
                fruityLimiter.gainDb = +(qNorm * 10.5).toFixed(1);
                fruityLimiter.ceilDb = +(-0.3 - lNorm * 0.9).toFixed(1);
                fruityLimiter.satPct = Math.round(qNorm * 22);
                fruityLimiter.attMs = +(5.0 - lNorm * 3.0).toFixed(1);
                fruityLimiter.relMs = Math.round(120 - lNorm * 40);
                fruityLimiter.aheadMs = +(2.0 + lNorm * 1.5).toFixed(1);

                if (flLimMasterAmountSlider) flLimMasterAmountSlider.value = String(fruityLimiter.masterPct);
                if (flLimMasterAmountLbl) flLimMasterAmountLbl.textContent = `${fruityLimiter.masterPct}%`;
                if (flLimLoudSlider) flLimLoudSlider.value = String(fruityLimiter.loudPct);
                if (flLimLoudLbl) flLimLoudLbl.textContent = `${fruityLimiter.loudPct}%`;
                if (flLimQuietSlider) flLimQuietSlider.value = String(fruityLimiter.quietPct);
                if (flLimQuietLbl) flLimQuietLbl.textContent = `${fruityLimiter.quietPct}%`;

                if (flLimThresReadout) flLimThresReadout.textContent = `THRES: ${fruityLimiter.thresDb.toFixed(1)} dB`;
                if (flLimRatioReadout) flLimRatioReadout.textContent = `RATIO: ${fruityLimiter.ratio.toFixed(1)}:1`;
                if (flLimKneeReadout) flLimKneeReadout.textContent = `KNEE: ${fruityLimiter.kneePct}%`;
                if (flLimGainReadout) flLimGainReadout.textContent = `GAIN: +${fruityLimiter.gainDb.toFixed(1)} dB`;
                if (flLimCeilReadout) flLimCeilReadout.textContent = `CEIL: ${fruityLimiter.ceilDb.toFixed(1)} dB`;
                if (flLimSatReadout) flLimSatReadout.textContent = `SAT: ${fruityLimiter.satPct}%`;
                if (flLimAttReadout) flLimAttReadout.textContent = `ATT: ${fruityLimiter.attMs.toFixed(1)} ms`;
                if (flLimRelReadout) flLimRelReadout.textContent = `REL: ${fruityLimiter.relMs} ms`;
                if (flLimAheadReadout) flLimAheadReadout.textContent = `AHEAD: ${fruityLimiter.aheadMs.toFixed(1)} ms`;

                if (flLimMasterToggle) flLimMasterToggle.checked = fruityLimiter.on;
                if (fruityLimiterBadge) {
                    fruityLimiterBadge.textContent = fruityLimiter.on ? `${fruityLimiter.masterPct}%` : 'OFF';
                    fruityLimiterBadge.className = fruityLimiter.on
                        ? 'text-[9px] font-mono px-1 rounded bg-[#ac8e0f] text-white font-bold'
                        : 'text-[9px] font-mono px-1 rounded bg-slate-800 text-slate-400';
                }

                drawFruityLimiterGraph();
                updateLatencySvgAndReadout();
                syncAllActiveDspChains();
            }

            function drawFruityLimiterGraph() {
                if (!flLimGraphCanvas) return;
                const rect = flLimGraphCanvas.getBoundingClientRect();
                const w = Math.max(240, Math.floor(rect.width || 320));
                const h = Math.max(72, Math.floor(rect.height || 96));
                const dpr = window.devicePixelRatio || 1;
                if (flLimGraphCanvas.width !== w * dpr || flLimGraphCanvas.height !== h * dpr) {
                    flLimGraphCanvas.width = w * dpr;
                    flLimGraphCanvas.height = h * dpr;
                }
                const ctx = flLimGraphCanvas.getContext('2d');
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                ctx.clearRect(0, 0, w, h);

                ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
                ctx.lineWidth = 1;
                for (let i = 1; i < 4; i++) {
                    const y = (h / 4) * i;
                    ctx.beginPath();
                    ctx.moveTo(0, y);
                    ctx.lineTo(w, y);
                    ctx.stroke();
                }

                const thresY = Math.max(8, Math.min(h - 8, h * (0.14 + (Math.abs(fruityLimiter.thresDb) / 32) * 0.72)));
                ctx.strokeStyle = '#f59e0b';
                ctx.setLineDash([4, 3]);
                ctx.beginPath();
                ctx.moveTo(0, thresY);
                ctx.lineTo(w, thresY);
                ctx.stroke();

                const ceilY = Math.max(6, Math.min(h - 10, h * (0.10 + (Math.abs(fruityLimiter.ceilDb) / 12) * 0.4)));
                ctx.strokeStyle = '#34d399';
                ctx.setLineDash([]);
                ctx.beginPath();
                ctx.moveTo(0, ceilY);
                ctx.lineTo(w, ceilY);
                ctx.stroke();

                ctx.beginPath();
                ctx.moveTo(0, h - 6);
                for (let x = 0; x <= w; x += 4) {
                    const t = x / w;
                    const rawEnv = 0.22 + 0.65 * Math.pow(Math.abs(Math.sin(t * Math.PI * 3.5)), 1.6);
                    let y = h - rawEnv * (h - 14);
                    if (fruityLimiter.on) {
                        const lift = (fruityLimiter.gainDb / 14) * 24;
                        y -= lift;
                        if (y < thresY) {
                            y = thresY - (thresY - y) / Math.max(1, fruityLimiter.ratio);
                        }
                        if (y < ceilY) y = ceilY;
                    }
                    ctx.lineTo(x, Math.max(4, Math.min(h - 4, y)));
                }
                ctx.lineTo(w, h - 4);
                ctx.closePath();
                ctx.fillStyle = fruityLimiter.on ? 'rgba(172, 142, 15, 0.35)' : 'rgba(100, 116, 139, 0.22)';
                ctx.fill();
                ctx.strokeStyle = fruityLimiter.on ? '#fde047' : '#94a3b8';
                ctx.lineWidth = 1.6;
                ctx.stroke();
            }

            function applyFruityLimiterToPcm(pcmData, sr) {
                if (!pcmData || pcmData.length < 64) return pcmData;
                const out = new Float32Array(pcmData.length);
                const thresLin = Math.pow(10, fruityLimiter.thresDb / 20);
                const ratio = Math.max(1.0, fruityLimiter.ratio);
                const makeupLin = Math.pow(10, fruityLimiter.gainDb / 20);
                const ceilLin = Math.pow(10, fruityLimiter.ceilDb / 20);
                const atk = Math.exp(-1 / (Math.max(0.002, fruityLimiter.attMs / 1000) * sr));
                const rel = Math.exp(-1 / (Math.max(0.03, fruityLimiter.relMs / 1000) * sr));

                let env = 0;
                for (let i = 0; i < pcmData.length; i++) {
                    const x = pcmData[i];
                    const a = Math.abs(x);
                    env = a > env ? (atk * env + (1 - atk) * a) : (rel * env + (1 - rel) * a);

                    let compGain = 1.0;
                    if (env > thresLin && env > 1e-6) {
                        const overDb = 20 * Math.log10(env / thresLin);
                        const reducedDb = overDb / ratio;
                        compGain = Math.pow(10, (reducedDb - overDb) / 20);
                    }

                    let y = x * compGain * makeupLin;
                    if (Math.abs(y) > ceilLin) {
                        y = Math.sign(y) * (ceilLin + 0.04 * Math.tanh((Math.abs(y) - ceilLin) / 0.1));
                    }
                    out[i] = Math.max(-0.98, Math.min(0.98, y));
                }
                return out;
            }

            // --- 7. Clean Zero-Echo / Zero-Shake Live Speaker Monitoring (Hard-Disconnect on OFF!) ---
            function isLiveMonitoringEnabled() {
                if (flState.monitorMode === 'On') return true;
                if (flState.monitorMode === 'When armed' && flState.armDisk) return true;
                return false;
            }

            function shouldMuteMonitorForCleanExternalRec() {
                if (!isRecording) return false;
                if (!flState.recordDeviceSound) return true;
                if (flState.monitorOutputMode === 'speaker') return true;
                if (flState.recLocation === 'External vocal only (No internal audio)') return true;
                return false;
            }

            function updateRecordSoundsModeUI() {
                const bothOn = Boolean(flState.recordDeviceSound && flState.recordMicSound);
                if (flRecordBothSoundToggle) flRecordBothSoundToggle.checked = bothOn;
                if (flRecordDeviceSoundToggle) flRecordDeviceSoundToggle.checked = Boolean(flState.recordDeviceSound && !bothOn);
                if (flRecordMicSoundToggle) flRecordMicSoundToggle.checked = Boolean(flState.recordMicSound && !bothOn);
                if (flRecSoundsModeLbl) {
                    if (bothOn) {
                        flRecSoundsModeLbl.textContent = 'Inside + Outside (Both)';
                        flRecSoundsModeLbl.className = 'text-[9.5px] font-mono font-bold text-amber-300';
                    } else if (flState.recordMicSound && !flState.recordDeviceSound) {
                        flRecSoundsModeLbl.textContent = 'Outside Mic Only';
                        flRecSoundsModeLbl.className = 'text-[9.5px] font-mono font-bold text-emerald-300';
                    } else if (flState.recordDeviceSound && !flState.recordMicSound) {
                        flRecSoundsModeLbl.textContent = 'Inside Device Sound Only';
                        flRecSoundsModeLbl.className = 'text-[9.5px] font-mono font-bold text-sky-300';
                    } else {
                        flRecSoundsModeLbl.textContent = 'All Sources OFF';
                        flRecSoundsModeLbl.className = 'text-[9.5px] font-mono font-bold text-red-400';
                    }
                }
                syncLiveMonitorGain();
            }

            function createSoftClipCurve(amount = 1.4) {
                const n = 1024;
                const curve = new Float32Array(n);
                for (let i = 0; i < n; i++) {
                    const x = (i * 2) / n - 1;
                    curve[i] = Math.tanh(x * amount) / Math.tanh(amount);
                }
                return curve;
            }

            function syncLiveMonitorGain() {
                const active = isLiveMonitoringEnabled();
                const mutedForRec = shouldMuteMonitorForCleanExternalRec();
                const effectiveActive = active && !mutedForRec;
                const isSpeakerMode = (flState.monitorOutputMode === 'speaker');

                if (flLiveMonitorStatusLbl) {
                    if (mutedForRec) {
                        flLiveMonitorStatusLbl.textContent = '● RECORDING EXTERNAL VOICE ONLY — Internal speaker muted during take so zero speaker sound records';
                        flLiveMonitorStatusLbl.className = 'text-[9.5px] font-mono text-amber-300 font-bold';
                    } else if (active) {
                        const modeTxt = isSpeakerMode ? 'Raised Volume • Clean Speaker' : 'Headphones Full Raw Studio';
                        flLiveMonitorStatusLbl.textContent = `● LIVE MONITOR ACTIVE (${Math.round(flState.monitorVolume * 100)}% • ${modeTxt}) — Speak & adjust any plugin live!`;
                        flLiveMonitorStatusLbl.className = 'text-[9.5px] font-mono text-emerald-300 font-bold';
                    } else {
                        flLiveMonitorStatusLbl.textContent = 'Speaker Monitor: OFF — Permanently muted (0% speaker output)';
                        flLiveMonitorStatusLbl.className = 'text-[9.5px] font-mono text-slate-400';
                    }
                }

                if (!recAudioCtx) return;
                const now = recAudioCtx.currentTime;

                if (liveRecPreGain) {
                    liveRecPreGain.gain.setTargetAtTime(flState.inputGainScale || 1.0, now, 0.025);
                }

                if (!effectiveActive) {
                    if (liveMonInputGain) {
                        liveMonInputGain.gain.cancelScheduledValues(now);
                        liveMonInputGain.gain.setValueAtTime(0.0, now);
                        try { liveMonInputGain.disconnect(); } catch (e) {}
                    }
                    if (liveMonitorGain) {
                        liveMonitorGain.gain.cancelScheduledValues(now);
                        liveMonitorGain.gain.setValueAtTime(0.0, now);
                    }
                    if (liveOutAnalyser && isLiveMonitorRoutedToSpeaker) {
                        try { liveOutAnalyser.disconnect(recAudioCtx.destination); } catch (e) {}
                    }
                    isLiveMonitorRoutedToSpeaker = false;
                    return;
                }

                if (recAudioCtx.state === 'suspended') {
                    recAudioCtx.resume().catch(() => {});
                }
                const liveVcNode = liveVcWorkletNode || liveVcFallbackNode;
                if (liveMonInputGain && liveRecDspChain && !isLiveMonitorRoutedToSpeaker) {
                    try {
                        if (liveVcNode) {
                            liveMonInputGain.connect(liveVcNode);
                            liveVcNode.connect(liveRecDspChain.input);
                        } else {
                            liveMonInputGain.connect(liveRecDspChain.input);
                        }
                    } catch (e) {}
                }
                if (liveOutAnalyser && !isLiveMonitorRoutedToSpeaker) {
                    try { liveOutAnalyser.connect(recAudioCtx.destination); } catch (e) {}
                    isLiveMonitorRoutedToSpeaker = true;
                }
                syncLiveVcProcessorParams();

                if (liveMonInputGain) {
                    const monIn = isSpeakerMode
                        ? Math.max(1.0, Math.min(1.6, flState.inputGainScale || 1.0))
                        : Math.max(1.0, Math.min(1.8, flState.inputGainScale || 1.0));
                    liveMonInputGain.gain.setTargetAtTime(monIn, now, 0.025);
                }
                if (liveMonitorHp && liveMonitorNotch1 && liveMonitorNotch2 && liveMonitorNotch3 && liveMonitorLp) {
                    if (isSpeakerMode) {
                        liveMonitorHp.frequency.setTargetAtTime(140, now, 0.03);
                        liveMonitorNotch1.gain.setTargetAtTime(-5.5, now, 0.03);
                        liveMonitorNotch2.gain.setTargetAtTime(-6.0, now, 0.03);
                        liveMonitorNotch3.gain.setTargetAtTime(-5.5, now, 0.03);
                        liveMonitorLp.frequency.setTargetAtTime(7200, now, 0.03);
                    } else {
                        liveMonitorHp.frequency.setTargetAtTime(55, now, 0.03);
                        liveMonitorNotch1.gain.setTargetAtTime(0, now, 0.03);
                        liveMonitorNotch2.gain.setTargetAtTime(0, now, 0.03);
                        liveMonitorNotch3.gain.setTargetAtTime(0, now, 0.03);
                        liveMonitorLp.frequency.setTargetAtTime(18000, now, 0.03);
                    }
                }
                if (liveMonitorGain) {
                    const maxGain = isSpeakerMode ? 1.35 : 1.65;
                    const targetVol = Math.max(0, Math.min(maxGain, flState.monitorVolume * 1.15));
                    liveMonitorGain.gain.setTargetAtTime(targetVol, now, 0.015);
                }
            }

            async function populateMicDevicesList() {
                if (!flMicDeviceSelect || !navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
                try {
                    const devices = await navigator.mediaDevices.enumerateDevices();
                    const inputs = devices.filter(d => d.kind === 'audioinput');
                    const prev = flMicDeviceSelect.value || 'default';
                    flMicDeviceSelect.innerHTML = '<option value="default">Default System Microphone</option>' +
                        inputs.map((d, idx) => `<option value="${d.deviceId}">${d.label || ('Microphone #' + (idx + 1))}</option>`).join('');
                    if (Array.from(flMicDeviceSelect.options).some(o => o.value === prev)) {
                        flMicDeviceSelect.value = prev;
                    }
                } catch (e) {}
            }

            function startLivePeakMeterLoop() {
                cancelAnimationFrame(liveMeterRafId);
                if (!analyser) return;
                const buf = new Float32Array(analyser.fftSize);

                const tick = () => {
                    const recOpen = recSetupModal && !recSetupModal.classList.contains('hidden');
                    const obsOpen = obsMicModal && !obsMicModal.classList.contains('hidden');
                    if (!recOpen && !obsOpen) return;
                    if (!analyser) return;

                    analyser.getFloatTimeDomainData(buf);
                    let sumSq = 0;
                    for (let i = 0; i < buf.length; i++) sumSq += buf[i] * buf[i];
                    const rms = Math.sqrt(sumSq / buf.length);
                    const db = rms > 0.0001 ? Math.max(-60, Math.min(0, 20 * Math.log10(rms))) : -60;
                    const pct = Math.max(0, Math.min(100, ((db + 60) / 60) * 100));

                    if (flPeakMeterBar) flPeakMeterBar.style.width = `${pct.toFixed(1)}%`;
                    if (flPeakMeterDbLbl) {
                        flPeakMeterDbLbl.textContent = db <= -59 ? '-∞ dB' : `${db.toFixed(1)} dB`;
                        flPeakMeterDbLbl.className = db > -3
                            ? 'font-mono font-bold text-red-400'
                            : (db > -20 ? 'font-mono font-bold text-emerald-300' : 'font-mono font-bold text-amber-300');
                    }

                    // Update OBS Color-Zone Audio Mixer Meter (Green / Yellow -20..-9 dB / Red)
                    if (obsMeterBar) obsMeterBar.style.width = `${pct.toFixed(1)}%`;
                    if (obsMeterDbLbl) {
                        obsMeterDbLbl.textContent = db <= -59 ? '-∞ dB' : `${db.toFixed(1)} dB`;
                        obsMeterDbLbl.className = db > -9
                            ? 'font-bold text-red-400'
                            : (db >= -20 ? 'font-bold text-yellow-300' : 'font-bold text-emerald-300');
                    }

                    liveMeterRafId = requestAnimationFrame(tick);
                };
                liveMeterRafId = requestAnimationFrame(tick);
            }

            function releaseMicStream() {
                cancelAnimationFrame(liveMeterRafId);
                isLiveMonitorRoutedToSpeaker = false;
                [recWorkletNode, liveVcWorkletNode, liveVcFallbackNode, scriptProcessorNode, liveRecPreGain, liveMonInputGain, liveMonitorHp, liveMonitorNotch1, liveMonitorNotch2, liveMonitorNotch3, liveMonitorLp, liveMonitorGain, liveMonitorShaper, liveOutAnalyser].forEach(node => {
                    if (node) { try { node.disconnect(); } catch (e) {} }
                });
                recWorkletNode = null;
                recWorkletLoaded = false;
                liveVcWorkletNode = null;
                liveVcWorkletLoaded = false;
                liveVcFallbackNode = null;
                scriptProcessorNode = null;
                liveRecPreGain = null;
                liveMonInputGain = null;
                liveMonitorHp = null;
                liveMonitorNotch1 = null;
                liveMonitorNotch2 = null;
                liveMonitorNotch3 = null;
                liveMonitorLp = null;
                liveMonitorGain = null;
                liveMonitorShaper = null;
                liveOutAnalyser = null;
                liveRecDspChain = null;
                micStreamConstraintKey = '';
                if (micStream) {
                    micStream.getTracks().forEach(tr => { try { tr.stop(); } catch (e) {} });
                    micStream = null;
                }
                if (recAudioCtx) {
                    try { recAudioCtx.close().catch(() => {}); } catch (e) {}
                    recAudioCtx = null;
                    analyser = null;
                }
            }

            async function acquireMicStreamIfNeeded(forRecording = false) {
                const recordingNow = Boolean(isRecording || forRecording);
                const isSpeakerLive = !recordingNow && isLiveMonitoringEnabled() && flState.monitorOutputMode === 'speaker';
                const bothRecOnSpeaker = recordingNow && flState.recordDeviceSound && flState.recordMicSound && flState.monitorOutputMode === 'speaker';
                // Keep echoCancellation OFF when recording pure outside mic so mobile voice-call DSP never chops, shakes, or stops syllables
                const wantEchoCancel = isSpeakerLive || bothRecOnSpeaker || (!recordingNow && flState.recLocation === 'External vocal only (No internal audio)');
                const wantNoiseSuppress = false;
                const nextKey = `${flState.micDeviceId}|${flState.inputSource}|${wantEchoCancel}|${wantNoiseSuppress}`;

                if (micStream && recAudioCtx && micStreamConstraintKey !== nextKey) {
                    releaseMicStream();
                }

                if (micStream && recAudioCtx) {
                    if (recAudioCtx.state === 'suspended') {
                        try { await recAudioCtx.resume(); } catch (e) {}
                    }
                    syncLiveMonitorGain();
                    return true;
                }

                try {
                    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
                        const constraints = {
                            echoCancellation: wantEchoCancel,
                            noiseSuppression: wantNoiseSuppress,
                            autoGainControl: false,
                            channelCount: flState.inputSource === 'In 1 - In 2 (Stereo)' ? 2 : 1
                        };
                        if (flState.micDeviceId && flState.micDeviceId !== 'default') {
                            constraints.deviceId = { exact: flState.micDeviceId };
                        }
                        micStream = await navigator.mediaDevices.getUserMedia({ audio: constraints });
                        micStreamConstraintKey = nextKey;
                        // Use native hardware AudioContext sample rate to prevent Android resampling / robotic artifacts
                        recAudioCtx = new (window.AudioContext || window.webkitAudioContext)({
                            latencyHint: 'balanced'
                        });
                        if (recAudioCtx.state === 'suspended') {
                            await recAudioCtx.resume();
                        }
                        activeSampleRate = recAudioCtx.sampleRate || DEFAULT_SAMPLE_RATE;

                        const micSource = recAudioCtx.createMediaStreamSource(micStream);

                        liveRecPreGain = recAudioCtx.createGain();
                        liveRecPreGain.gain.value = flState.inputGainScale || 1.0;

                        analyser = recAudioCtx.createAnalyser();
                        analyser.fftSize = 512;
                        micSource.connect(liveRecPreGain);
                        liveRecPreGain.connect(analyser);

                        liveMonInputGain = recAudioCtx.createGain();
                        liveMonInputGain.gain.value = 0.0;
                        micSource.connect(liveMonInputGain);

                        liveMonitorHp = recAudioCtx.createBiquadFilter();
                        liveMonitorHp.type = 'highpass';
                        liveMonitorHp.frequency.value = 140;
                        liveMonitorHp.Q.value = 0.707;

                        liveMonitorNotch1 = recAudioCtx.createBiquadFilter();
                        liveMonitorNotch1.type = 'peaking';
                        liveMonitorNotch1.frequency.value = 1950;
                        liveMonitorNotch1.Q.value = 3.5;
                        liveMonitorNotch1.gain.value = -5.5;

                        liveMonitorNotch2 = recAudioCtx.createBiquadFilter();
                        liveMonitorNotch2.type = 'peaking';
                        liveMonitorNotch2.frequency.value = 3100;
                        liveMonitorNotch2.Q.value = 3.5;
                        liveMonitorNotch2.gain.value = -6.0;

                        liveMonitorNotch3 = recAudioCtx.createBiquadFilter();
                        liveMonitorNotch3.type = 'peaking';
                        liveMonitorNotch3.frequency.value = 4600;
                        liveMonitorNotch3.Q.value = 3.5;
                        liveMonitorNotch3.gain.value = -5.5;

                        liveMonitorLp = recAudioCtx.createBiquadFilter();
                        liveMonitorLp.type = 'lowpass';
                        liveMonitorLp.frequency.value = 7200;
                        liveMonitorLp.Q.value = 0.707;

                        liveMonitorGain = recAudioCtx.createGain();
                        liveMonitorGain.gain.value = 0.0;

                        liveMonitorShaper = recAudioCtx.createWaveShaper();
                        liveMonitorShaper.curve = createSoftClipCurve(1.35);
                        liveMonitorShaper.oversample = '2x';

                        liveOutAnalyser = recAudioCtx.createAnalyser();
                        liveOutAnalyser.fftSize = 256;

                        liveRecDspChain = createVocalChainNodes(recAudioCtx, liveMonitorHp, true);
                        applyVocalChainToNodes(liveRecDspChain, recAudioCtx);

                        // Attach real-time Pro Voice Cleaner processor (Edison Denoise + Limiter Gate + Breath Removal) to live monitor path
                        const vcWorkletOk = await ensureLiveVcWorkletLoaded(recAudioCtx);
                        if (vcWorkletOk) {
                            liveVcWorkletNode = new AudioWorkletNode(recAudioCtx, 'pure-voice-live-cleaner', {
                                numberOfInputs: 1,
                                numberOfOutputs: 1,
                                channelCount: 1
                            });
                            liveVcFallbackNode = null;
                        } else {
                            liveVcWorkletNode = null;
                            liveVcFallbackNode = createLiveVcFallbackNode(recAudioCtx);
                        }
                        syncLiveVcProcessorParams();

                        liveMonitorHp.connect(liveMonitorNotch1);
                        liveMonitorNotch1.connect(liveMonitorNotch2);
                        liveMonitorNotch2.connect(liveMonitorNotch3);
                        liveMonitorNotch3.connect(liveMonitorLp);
                        liveMonitorLp.connect(liveMonitorGain);
                        liveMonitorGain.connect(liveMonitorShaper);
                        liveMonitorShaper.connect(liveOutAnalyser);
                        isLiveMonitorRoutedToSpeaker = false;

                        syncLiveMonitorGain();
                        updateLatencySvgAndReadout();
                        recAudioCtx._micSource = micSource;
                        await populateMicDevicesList();
                        return true;
                    }
                } catch (err) {
                    return false;
                }
                return false;
            }

            // --- 8. High-Precision DAW Soundwave & Ruler Renderer (Clean Single-Lane Main Stage) ---
            function resizeCanvases() {
                const pvEstH = (typeof cssH === "number" && cssH > 0) ? cssH : ((typeof dawTracksCanvas !== "undefined" && dawTracksCanvas) ? (dawTracksCanvas.clientHeight || 0) : 0);
                const maxGpuH = 8192;
                const baseDpr = (pvEstH > 900) ? 1 : Math.min(window.devicePixelRatio || 1, 2);
                const dpr = (pvEstH * baseDpr > maxGpuH) ? Math.max(0.25, maxGpuH / Math.max(1, pvEstH)) : baseDpr;
                const wRect = waveformScrollArea.getBoundingClientRect();
                waveformCanvas.width = Math.max(300, Math.floor(wRect.width * dpr));
                waveformCanvas.height = Math.max(120, Math.floor(wRect.height * dpr));
                waveCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

                const rRect = rulerCanvas.getBoundingClientRect();
                rulerCanvas.width = Math.max(300, Math.floor(rRect.width * dpr));
                rulerCanvas.height = Math.max(24, Math.floor(rRect.height * dpr));
                rulerCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

                drawTimeline();
            }

            function drawTimeRuler(w, h) {
                rulerCtx.clearRect(0, 0, w, h);
                const anchorX = getPlayheadAnchorX(w);
                const pps = getPixelsPerSecond();

                let stepSec = 1;
                if (pps < 16) stepSec = 10;
                else if (pps < 32) stepSec = 5;
                else if (pps < 65) stepSec = 2;
                else if (pps > 280) stepSec = 0.5;
                else if (pps > 700) stepSec = 0.1;

                const minSec = Math.max(0, Math.floor((playheadTime - anchorX / pps) / stepSec) * stepSec);
                const maxSec = Math.ceil((playheadTime + (w - anchorX) / pps) / stepSec) * stepSec;

                rulerCtx.fillStyle = 'rgba(226, 232, 240, 0.72)';
                rulerCtx.font = '700 9.5px monospace';

                for (let s = minSec; s <= maxSec + 0.0001; s = +(s + stepSec).toFixed(3)) {
                    const x = anchorX + (s - playheadTime) * pps;
                    if (x < -12 || x > w + 12) continue;
                    const isMajor = stepSec >= 1 ? (Math.round(s / stepSec) % 2 === 0) : (Math.abs(s - Math.round(s)) < 0.01);
                    rulerCtx.fillRect(x, h - (isMajor ? 9 : 4), 1, isMajor ? 9 : 4);
                    if (isMajor && s >= 0 && x > 74) {
                        const lbl = s >= 60
                            ? `${Math.floor(s / 60)}m${Math.floor(s % 60)}s`
                            : (stepSec < 1 ? `${s.toFixed(1)}s` : `${Math.round(s)}s`);
                        rulerCtx.fillText(lbl, x + 3, 12);
                    }
                }
            }

            function drawRegionBlock(reg, anchorX, w, h, isLiveRec) {
                const pps = getPixelsPerSecond();
                const xStart = anchorX + (reg.startTime - playheadTime) * pps;
                const widthPx = Math.max(4, reg.duration * pps);
                const xEnd = xStart + widthPx;
                if (xEnd < -10 || xStart > w + 10) return;

                const isSelected = !isLiveRec && reg.id === selectedRegionId;
                const isDraggingThis = !isLiveRec && draggingRegionId === reg.id;
                const topPad = 10;
                const botPad = 10;
                const boxH = h - topPad - botPad;
                const midY = h * 0.5;
                const halfH = boxH * 0.45;

                if (isDraggingThis) {
                    waveCtx.fillStyle = 'rgba(255, 255, 255, 0.10)';
                    waveCtx.fillRect(xStart, 0, widthPx, h);
                }

                waveCtx.save();
                waveCtx.beginPath();
                waveCtx.roundRect(xStart, topPad, widthPx, boxH, 8);
                const pvTrackCol = isLiveRec ? "#ef4444" : (reg.color || "#ef4444");
                waveCtx.fillStyle = isLiveRec ? "rgba(239, 68, 68, 0.28)" : (pvTrackCol + "2e");
                waveCtx.fill();
                waveCtx.lineWidth = isSelected || isLiveRec ? 2.2 : 1.2;
                waveCtx.strokeStyle = isLiveRec ? "#ef4444" : (isSelected ? "#ffffff" : pvTrackCol);
                waveCtx.stroke();
                waveCtx.clip();

                waveCtx.strokeStyle = isLiveRec ? "rgba(239, 68, 68, 0.42)" : (pvTrackCol + "66");
                waveCtx.lineWidth = 1;
                waveCtx.beginPath();
                waveCtx.moveTo(xStart, midY);
                waveCtx.lineTo(xEnd, midY);
                waveCtx.stroke();

                const drawStartPx = Math.max(0, Math.floor(xStart));
                const drawEndPx = Math.min(w, Math.ceil(xEnd));
                const topPts = [];
                const botPts = [];

                if (isLiveRec && reg.liveMinPeaks && reg.liveMinPeaks.length > 0) {
                    const count = reg.liveMinPeaks.length;
                    for (let px = drawStartPx; px <= drawEndPx; px++) {
                        const tNorm = Math.max(0, Math.min(1, (px - xStart) / Math.max(1, widthPx)));
                        const idx0 = Math.min(count - 1, Math.floor(tNorm * count));
                        const idx1 = Math.min(count, Math.max(idx0 + 1, Math.ceil(((px + 1 - xStart) / Math.max(1, widthPx)) * count)));
                        let mn = 0, mx = 0;
                        for (let i = idx0; i < idx1; i++) {
                            if (reg.liveMinPeaks[i] < mn) mn = reg.liveMinPeaks[i];
                            if (reg.liveMaxPeaks[i] > mx) mx = reg.liveMaxPeaks[i];
                        }
                        topPts.push({ x: px, y: midY - mx * halfH });
                        botPts.push({ x: px, y: midY - mn * halfH });
                    }
                } else if (reg.visualPcm && reg.visualPcm.length > 0) {
                    const data = reg.visualPcm;
                    const total = data.length;
                    if (!reg._pvVisPeaks || reg._pvVisPeaksSrc !== data) {
                        const bins = Math.min(4096, Math.max(256, Math.ceil(total / 256)));
                        const mins = new Float32Array(bins);
                        const maxs = new Float32Array(bins);
                        const bSize = total / bins;
                        for (let b = 0; b < bins; b++) {
                            const i0 = Math.floor(b * bSize);
                            const i1 = Math.min(total, Math.max(i0 + 1, Math.floor((b + 1) * bSize)));
                            const step = Math.max(1, Math.floor((i1 - i0) / 32));
                            let mn = 0, mx = 0;
                            for (let k = i0; k < i1; k += step) {
                                const v = data[k];
                                if (v < mn) mn = v;
                                if (v > mx) mx = v;
                            }
                            mins[b] = mn; maxs[b] = mx;
                        }
                        reg._pvVisPeaks = { bins, mins, maxs };
                        reg._pvVisPeaksSrc = data;
                    }
                    const pk = reg._pvVisPeaks;
                    for (let px = drawStartPx; px <= drawEndPx; px++) {
                        const b0 = Math.max(0, Math.min(pk.bins - 1, Math.floor(((px - xStart) / Math.max(1, widthPx)) * pk.bins)));
                        const b1 = Math.min(pk.bins, Math.max(b0 + 1, Math.ceil(((px + 1 - xStart) / Math.max(1, widthPx)) * pk.bins)));
                        let minV = 0, maxV = 0;
                        for (let b = b0; b < b1; b++) {
                            if (pk.mins[b] < minV) minV = pk.mins[b];
                            if (pk.maxs[b] > maxV) maxV = pk.maxs[b];
                        }
                        let dyn = 1.0;
                        if (isPlaying && voicePulse > 0.002) {
                            const dist = Math.abs(px - anchorX);
                            const bell = Math.exp(-(dist * dist) / (2 * 90 * 90));
                            dyn = 1.0 + voicePulse * (0.18 + 0.55 * bell);
                        }
                        const pvAmp = (typeof pvGetVisualAmpMultiplierAtPx === "function") ? pvGetVisualAmpMultiplierAtPx(reg, px, xStart, widthPx) : 1.0;
                        topPts.push({ x: px, y: midY - maxV * halfH * dyn * pvAmp });
                        botPts.push({ x: px, y: midY - minV * halfH * dyn * pvAmp });
                    }
                }

                if (topPts.length > 0) {
                    waveCtx.fillStyle = isLiveRec ? "#ef4444" : (reg.color || "#ef4444");
                    waveCtx.beginPath();
                    waveCtx.moveTo(topPts[0].x, topPts[0].y);
                    for (let i = 1; i < topPts.length; i++) waveCtx.lineTo(topPts[i].x, topPts[i].y);
                    for (let i = botPts.length - 1; i >= 0; i--) waveCtx.lineTo(botPts[i].x, botPts[i].y);
                    waveCtx.closePath();
                    waveCtx.fill();
                }

                if (widthPx > 36) {
                    waveCtx.fillStyle = 'rgba(11, 14, 23, 0.8)';
                    waveCtx.fillRect(xStart + 6, topPad + 5, Math.min(widthPx - 12, 58), 16);
                    waveCtx.fillStyle = '#fde047';
                    waveCtx.font = '700 10px Inter, sans-serif';
                    waveCtx.fillText(reg.label || 'Take', xStart + 10, topPad + 16);
                }

                waveCtx.restore();

                if (isSelected && widthPx >= 12) {
                    waveCtx.fillStyle = '#ffffff';
                    waveCtx.beginPath();
                    waveCtx.arc(xStart, midY, 5.5, 0, Math.PI * 2);
                    waveCtx.arc(xEnd, midY, 5.5, 0, Math.PI * 2);
                    waveCtx.fill();
                }
            }

            // Get non-overlapping visible regions for the single-lane main stage
            // (All takes stay saved in timelineRegions & All Recordings Multi-Track Dashboard!)
            function getMainStageVisibleRegions() {
                if (activeRecRegion) {
                    if (flState.overlapMode === 'keep' && flState.playTrackWhileRec) {
                        return timelineRegions.filter(r => !r.muted);
                    }
                    const rStart = activeRecRegion.startTime;
                    const rEnd = activeRecRegion.startTime + activeRecRegion.duration;
                    return timelineRegions.filter(r => !r.muted && (r.startTime + r.duration <= rStart + 0.02 || r.startTime >= rEnd - 0.02));
                }
                const selRef = selectedRegionId ? timelineRegions.find(r => r.id === selectedRegionId) : null;
                const selTid = selRef ? (selRef.trackId || selRef.id) : null;
                const unmuted = selTid ? timelineRegions.filter(r => !r.muted && (r.trackId || r.id) === selTid) : timelineRegions.filter(r => !r.muted);
                const result = [];
                for (let i = 0; i < unmuted.length; i++) {
                    const cur = unmuted[i];
                    const cStart = cur.startTime;
                    const cEnd = cur.startTime + cur.duration;
                    const isSelected = cur.id === selectedRegionId;
                    let coveredByNewerOrSelected = false;
                    for (let j = 0; j < unmuted.length; j++) {
                        if (i === j) continue;
                        const other = unmuted[j];
                        const oStart = other.startTime;
                        const oEnd = other.startTime + other.duration;
                        const overlaps = Math.min(cEnd, oEnd) - Math.max(cStart, oStart) > 0.05;
                        if (overlaps) {
                            if (other.id === selectedRegionId && !isSelected) {
                                coveredByNewerOrSelected = true;
                                break;
                            }
                            if (!isSelected && other.id !== selectedRegionId && j > i) {
                                coveredByNewerOrSelected = true;
                                break;
                            }
                        }
                    }
                    if (!coveredByNewerOrSelected) {
                        result.push(cur);
                    }
                }
                return result;
            }

            function drawTimeline() {
                if (typeof pvIsDawOpen === "function" && pvIsDawOpen()) {
                    if (dawTimecodeBadge) dawTimecodeBadge.textContent = formatClockTime(playheadTime);
                    dawState.dirty = true;
                    return;
                }
                const wRect = waveformScrollArea.getBoundingClientRect();
                const rRect = rulerCanvas.getBoundingClientRect();
                const w = wRect.width || 300;
                const h = wRect.height || 160;
                const anchorX = getPlayheadAnchorX(w);
                const pps = getPixelsPerSecond();

                drawTimeRuler(rRect.width || w, rRect.height || 28);
                waveCtx.clearRect(0, 0, w, h);

                waveCtx.save();
                waveCtx.strokeStyle = 'rgba(148, 163, 184, 0.10)';
                waveCtx.lineWidth = 1;
                const gridSec = pps < 30 ? 5 : (pps < 65 ? 2 : 1);
                const minS = Math.max(0, Math.floor((playheadTime - anchorX / pps) / gridSec) * gridSec);
                const maxS = Math.ceil((playheadTime + (w - anchorX) / pps) / gridSec) * gridSec;
                for (let s = minS; s <= maxS; s += gridSec) {
                    const gx = Math.round(anchorX + (s - playheadTime) * pps) + 0.5;
                    if (gx < 0 || gx > w) continue;
                    waveCtx.beginPath();
                    waveCtx.moveTo(gx, 0);
                    waveCtx.lineTo(gx, h);
                    waveCtx.stroke();
                }
                waveCtx.restore();

                const visibleMain = getMainStageVisibleRegions();
                for (let i = 0; i < visibleMain.length; i++) {
                    drawRegionBlock(visibleMain[i], anchorX, w, h, false);
                }
                if (activeRecRegion) {
                    drawRegionBlock(activeRecRegion, anchorX, w, h, true);
                }
                if (typeof pvDrawClipToolsOverlay === "function") {
                    pvDrawClipToolsOverlay(w, h, anchorX);
                }
                if (dawTimecodeBadge) {
                    dawTimecodeBadge.textContent = formatClockTime(playheadTime);
                }
                if (takesDashboardModal && !takesDashboardModal.classList.contains('hidden')) {
                    dawState.dirty = true;
                }
            }

            // --- 9. Web Audio Playback Engine ---
            function ensurePlayAudioCtx() {
                if (!playAudioCtx) {
                    playAudioCtx = new (window.AudioContext || window.webkitAudioContext)({
                        latencyHint: 'playback'
                    });
                    playAnalyser = playAudioCtx.createAnalyser();
                    playAnalyser.fftSize = 512;
                    playAnalyser.smoothingTimeConstant = 0.72;
                    playAnalyserData = new Uint8Array(playAnalyser.frequencyBinCount);
                    playAnalyser.connect(playAudioCtx.destination);

                    playDspChain = createVocalChainNodes(playAudioCtx, playAnalyser, false);
                    applyVocalChainToNodes(playDspChain, playAudioCtx);
                }
                if (playAudioCtx.state === 'suspended') {
                    playAudioCtx.resume().catch(() => {});
                }
                return playAudioCtx;
            }

            function stopPlayback(resetToZero = false) {
                cancelAnimationFrame(playRafId);
                isPlaying = false;
                voicePulse = 0;
                const now = playAudioCtx ? playAudioCtx.currentTime : 0;
                for (let i = 0; i < activePlaySources.length; i++) {
                    const item = activePlaySources[i];
                    try {
                        if (item.envGain && playAudioCtx) {
                            item.envGain.gain.cancelScheduledValues(now);
                            item.envGain.gain.setValueAtTime(Math.max(0.0001, item.envGain.gain.value), now);
                            item.envGain.gain.linearRampToValueAtTime(0.0001, now + 0.01);
                            item.src.stop(now + 0.015);
                        } else {
                            item.src.stop();
                        }
                    } catch (e) {}
                }
                activePlaySources = [];
                if (resetToZero) {
                    playheadTime = 0;
                    timeDisplay.textContent = formatClockTime(0);
                }
                syncPlayPauseIcon(false);
                if (flLimGrReadout) flLimGrReadout.textContent = 'GR: 0.0 dB';
                drawTimeline();
            }

            function startPlayback(fromSec = playheadTime) {
                if (timelineRegions.length === 0 || isRecording || isCountingIn) return;
                const prevActiveSources = activePlaySources.slice();
                activePlaySources = [];
                cancelAnimationFrame(playRafId);

                const ctx = ensurePlayAudioCtx();
                applyVocalChainToNodes(playDspChain, ctx);

                const maxEnd = getMaxTimelineEnd();
                let startOffset = (fromSec >= maxEnd - 0.04) ? 0 : Math.max(0, fromSec);
                if (dawState.loopEnabled && dawState.loopEndSec > dawState.loopStartSec + 0.15) {
                    if (startOffset < dawState.loopStartSec - 0.04 || startOffset >= dawState.loopEndSec - 0.04) {
                        startOffset = dawState.loopStartSec;
                    }
                }
                const now = ctx.currentTime + 0.015;
                for (let pi = 0; pi < prevActiveSources.length; pi++) {
                    const oldIt = prevActiveSources[pi];
                    try {
                        if (oldIt.envGain) {
                            const curVal = Math.max(0.0001, oldIt.envGain.gain.value);
                            oldIt.envGain.gain.cancelScheduledValues(now);
                            oldIt.envGain.gain.setValueAtTime(curVal, now);
                            oldIt.envGain.gain.linearRampToValueAtTime(0.0001, now + 0.018);
                            oldIt.src.stop(now + 0.024);
                        } else {
                            oldIt.src.stop(now + 0.012);
                        }
                    } catch (_) {}
                }

                playStartCtxTime = now;
                playStartOffset = startOffset;
                isPlaying = true;
                syncPlayPauseIcon(true);

                // Play all active unmuted/soloed tracks when Audio Workstation is open or Keep Both Takes is active
                const dashOpen = takesDashboardModal && !takesDashboardModal.classList.contains('hidden');
                const anySolo = timelineRegions.some(r => r.soloed);
                const baseRegions = timelineRegions;
                const playableRegions = baseRegions.filter(r => !r.muted && (!anySolo || r.soloed) && !r.isEmptyTrack);
                if (typeof pvUpdateAntiScratchHeadroom === "function") pvUpdateAntiScratchHeadroom(ctx, playableRegions.length);

                for (let i = 0; i < playableRegions.length; i++) {
                    const reg = playableRegions[i];
                    if (!reg.pcmData || reg.pcmData.length < 32) continue;
                    const trkVol = Math.max(0, Math.min(1.5, typeof reg.volume === 'number' ? reg.volume : 1.0));
                    if (trkVol <= 0.001) continue;

                    const rStart = Math.max(0, Number(reg.startTime) || 0);
                    const rDur = Math.max(0.05, Number(reg.duration) || 0);
                    const reps = Math.max(1, Math.min(16, parseInt(reg.loopCount, 10) || 1));

                    if (!reg._audioBuffer || reg._audioBuffer.length !== reg.pcmData.length) {
                        const buf = ctx.createBuffer(1, reg.pcmData.length, reg.sampleRate || DEFAULT_SAMPLE_RATE);
                        buf.getChannelData(0).set(reg.pcmData);
                        reg._audioBuffer = buf;
                    }

                    for (let rep = 0; rep < reps; rep++) {
                        const repStart = rStart + rep * rDur;
                        const repEnd = repStart + rDur;
                        if (startOffset >= repEnd - 0.01) continue;

                        const src = ctx.createBufferSource();
                        const playBuf = (typeof pvGetPreviewAudioBufferForRegion === "function") ? pvGetPreviewAudioBufferForRegion(ctx, reg) : reg._audioBuffer;
                        src.buffer = playBuf || reg._audioBuffer;
                        const pvStretch = Math.max(0.25, Math.min(4.0, Number(reg.stretchRate) || 1.0));
                        const pvPitch = Math.pow(2, (Number(reg._transposeSt) || 0) / 12);
                        const pvRate = Math.max(0.25, Math.min(4.0, pvStretch * pvPitch));
                        src.playbackRate.value = pvRate;
                        const envGain = ctx.createGain();
                        const pvGainLin = Math.max(0.0001, Math.min(4.0, trkVol * Math.pow(10, (Number(reg._gainDb) || 0) / 20)));
                        src.connect(envGain);
                        const pvDspIn = (typeof pvGetTrackDspInput === "function") ? pvGetTrackDspInput(ctx, reg) : playDspChain.input;
                        envGain.connect(pvDspIn);

                        if (startOffset < repStart) {
                            const when = now + (repStart - startOffset);
                            envGain.gain.setValueAtTime(0.0001, when);
                            envGain.gain.linearRampToValueAtTime(pvGainLin, when + 0.012);
                            src.start(when, 0, Math.max(0.02, rDur * pvRate + 0.02));
                        } else {
                            const into = Math.max(0, startOffset - repStart);
                            const remain = Math.max(0.02, rDur - into);
                            envGain.gain.setValueAtTime(0.0001, now);
                            envGain.gain.linearRampToValueAtTime(pvGainLin, now + 0.012);
                            src.start(now, Math.max(0, Math.min((src.buffer.duration || 0.02) - 0.01, into * pvRate)), remain * pvRate + 0.02);
                        }
                        activePlaySources.push({ src, envGain });
                    }
                }

                const tick = () => {
                    if (!isPlaying) return;
                    if (!window.__pvUserScrubbingDaw) {
                        const elapsed = Math.max(0, ctx.currentTime - playStartCtxTime);
                        playheadTime = playStartOffset + elapsed;
                        timeDisplay.textContent = formatClockTime(playheadTime);
                    }

                    if (playAnalyser && playAnalyserData) {
                        playAnalyser.getByteFrequencyData(playAnalyserData);
                        let sum = 0;
                        for (let i = 1; i < playAnalyserData.length; i++) sum += playAnalyserData[i];
                        const target = sum / Math.max(1, (playAnalyserData.length - 1) * 255);
                        voicePulse += (target - voicePulse) * 0.28;
                    }
                    const pvLimNode = (typeof pvGetSelectedTrackLimComp === "function") ? pvGetSelectedTrackLimComp() : (playDspChain ? playDspChain.limComp : null);
                    if (pvLimNode && flLimGrReadout) {
                        const gr = pvLimNode.reduction || 0;
                        flLimGrReadout.textContent = `GR: ${gr.toFixed(1)} dB`;
                    }

                    // Gold Loop Region wrap in Audio Workstation
                    if (dawState.loopEnabled && dawState.loopEndSec > dawState.loopStartSec + 0.15 && playheadTime >= dawState.loopEndSec) {
                        startPlayback(dawState.loopStartSec);
                        return;
                    }

                    drawTimeline();
                    if (!dawState.loopEnabled && playheadTime >= maxEnd + 0.05) {
                        stopPlayback(true);
                        return;
                    }
                    playRafId = requestAnimationFrame(tick);
                };
                playRafId = requestAnimationFrame(tick);
            }

            // --- 10. Time Signature & BandLab Count-In Engine ---
            function getBeatDurationSec() {
                const bpm = Math.max(40, Math.min(240, Number(flState.tempoBpm) || 96));
                const quarterSec = 60 / bpm;
                return quarterSec * (4 / (noteValue || 4));
            }

            function playCountInBeep(isDownbeat) {
                try {
                    if (!countInAudioCtx) {
                        countInAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
                    }
                    if (countInAudioCtx.state === 'suspended') {
                        countInAudioCtx.resume().catch(() => {});
                    }
                    const now = countInAudioCtx.currentTime;
                    const osc = countInAudioCtx.createOscillator();
                    const gain = countInAudioCtx.createGain();
                    osc.type = 'sine';
                    osc.frequency.value = isDownbeat ? 960 : 700;
                    gain.gain.setValueAtTime(0.16, now);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
                    osc.connect(gain);
                    gain.connect(countInAudioCtx.destination);
                    osc.start(now);
                    osc.stop(now + 0.1);
                } catch (e) {}
            }

            function stopPreRollAudio() {
                for (let i = 0; i < preRollSources.length; i++) {
                    try { preRollSources[i].stop(); } catch (e) {}
                }
                preRollSources = [];
            }

            function stopCountIn(announce = false) {
                if (!isCountingIn) return;
                isCountingIn = false;
                cancelAnimationFrame(countInRafId);
                stopPreRollAudio();
                countInOverlay.classList.add('hidden');
                playheadTime = Math.max(0, playheadTime);
                timeDisplay.textContent = formatClockTime(playheadTime);
                recLabelText.textContent = 'READY';
                updateTransportButtonsUI();
                drawTimeline();
                if (announce) showToast('Count-In cancelled');
            }

            function renderCountInBeatUI(beatInBar, totalInBar) {
                countInOverlay.classList.remove('hidden');
                countInNumber.textContent = String(beatInBar);
                countInNumber.classList.remove('animate-count-pop');
                void countInNumber.offsetWidth;
                countInNumber.classList.add('animate-count-pop');
                if (countInDotsRow) {
                    const dots = Math.min(8, totalInBar);
                    countInDotsRow.innerHTML = Array.from({ length: dots }, (_, i) => {
                        const active = (i + 1) <= beatInBar;
                        const col = active ? (i === 0 ? 'bg-red-500' : 'bg-[#e5c124]') : 'bg-slate-600';
                        return `<span class="w-1.5 h-1.5 rounded-full ${col}"></span>`;
                    }).join('');
                }
                playCountInBeep(beatInBar === 1);
            }

            function startCountInThenRecord() {
                if (!flState.armDisk) {
                    showToast('Enable "Arm Disk Recording" in 🎙 Recording Setup first');
                    return;
                }
                if (!flState.recordMicSound && !flState.recordDeviceSound) {
                    showToast('Turn ON Record Microphone Sound or Record Device Sound in 🎙 Recording Setup');
                    return;
                }
                if (flState.recordMicSound && flState.inputSource === '(none)') {
                    showToast('Select an Audio Input Source (In 1 Mono) in 🎙 Recording Setup');
                    return;
                }
                stopPlayback(false);
                if (flState.recordMicSound) {
                    acquireMicStreamIfNeeded(true);
                }

                if (countInBars <= 0) {
                    startRecording();
                    return;
                }

                isCountingIn = true;
                updateTransportButtonsUI();
                const targetStartSec = Math.max(0, playheadTime);
                const beatSec = getBeatDurationSec();
                const totalBeats = countInBars * beatsPerBar;
                const totalCountSec = totalBeats * beatSec;
                const preRollStart = targetStartSec - totalCountSec;
                const startPerf = performance.now();
                let lastBeatIdx = -1;

                if (timelineRegions.length > 0 && targetStartSec > 0.05) {
                    const ctx = ensurePlayAudioCtx();
                    const now = ctx.currentTime + 0.015;
                    for (let i = 0; i < timelineRegions.length; i++) {
                        const r = timelineRegions[i];
                        if (!r.pcmData || r.pcmData.length < 32) continue;
                        const rEnd = r.startTime + r.duration;
                        if (rEnd <= Math.max(0, preRollStart) || r.startTime >= targetStartSec) continue;
                        if (!r._audioBuffer) {
                            const b = ctx.createBuffer(1, r.pcmData.length, r.sampleRate || DEFAULT_SAMPLE_RATE);
                            b.getChannelData(0).set(r.pcmData);
                            r._audioBuffer = b;
                        }
                        const src = ctx.createBufferSource();
                        src.buffer = r._audioBuffer;
                        src.connect(playDspChain.input);
                        const playFrom = Math.max(0, preRollStart - r.startTime);
                        const delaySec = Math.max(0, r.startTime - preRollStart);
                        const maxDur = Math.max(0.02, Math.min(r.duration - playFrom, targetStartSec - Math.max(r.startTime, preRollStart)));
                        src.start(now + delaySec, playFrom, maxDur);
                        preRollSources.push(src);
                    }
                }

                recLabelText.textContent = `COUNT-IN (${countInBars} BAR${countInBars > 1 ? 'S' : ''})`;

                const step = (nowPerf) => {
                    if (!isCountingIn) return;
                    const elapsed = (nowPerf - startPerf) / 1000;
                    const beatIdx = Math.floor(elapsed / beatSec);
                    if (beatIdx !== lastBeatIdx && beatIdx < totalBeats) {
                        lastBeatIdx = beatIdx;
                        renderCountInBeatUI((beatIdx % beatsPerBar) + 1, beatsPerBar);
                    }
                    playheadTime = preRollStart + elapsed;
                    timeDisplay.textContent = formatClockTime(playheadTime);
                    drawTimeline();

                    if (elapsed >= totalCountSec) {
                        isCountingIn = false;
                        stopPreRollAudio();
                        countInOverlay.classList.add('hidden');
                        playheadTime = targetStartSec;
                        startRecording();
                        return;
                    }
                    countInRafId = requestAnimationFrame(step);
                };
                countInRafId = requestAnimationFrame(step);
            }

            // --- 11. Live Mic Recording with Off-Main-Thread Uncompressed PCM Capture & Clean Both-Source Mixing ---
            async function ensureRecWorkletLoaded(ctx) {
                if (!ctx || !ctx.audioWorklet || typeof Blob === 'undefined') return false;
                if (recWorkletLoaded && ctx._pureVoiceWorkletReady) return true;
                try {
                    const workletCode = `
                        class PureVoicePcmCaptureProcessor extends AudioWorkletProcessor {
                            constructor() {
                                super();
                                this._buf = new Float32Array(2048);
                                this._idx = 0;
                            }
                            process(inputs) {
                                const input = inputs && inputs[0] && inputs[0][0];
                                if (!input || input.length === 0) return true;
                                for (let i = 0; i < input.length; i++) {
                                    this._buf[this._idx++] = input[i];
                                    if (this._idx >= this._buf.length) {
                                        const out = this._buf.slice(0);
                                        this.port.postMessage(out, [out.buffer]);
                                        this._idx = 0;
                                    }
                                }
                                return true;
                            }
                        }
                        registerProcessor('pure-voice-pcm-capture', PureVoicePcmCaptureProcessor);
                    `;
                    const blob = new Blob([workletCode], { type: 'application/javascript' });
                    const url = URL.createObjectURL(blob);
                    await ctx.audioWorklet.addModule(url);
                    URL.revokeObjectURL(url);
                    ctx._pureVoiceWorkletReady = true;
                    recWorkletLoaded = true;
                    return true;
                } catch (e) {
                    return false;
                }
            }

            function pushCapturedPcmFrame(inp) {
                if (!isRecording || !activeRecRegion || !inp || inp.length === 0) return;
                const frame = new Float32Array(inp.length);
                for (let i = 0; i < inp.length; i++) {
                    const v = inp[i];
                    frame[i] = Math.abs(v) > 0.96
                        ? Math.sign(v) * (0.96 + 0.03 * Math.tanh((Math.abs(v) - 0.96) / 0.1))
                        : v;
                }
                currentPcmBuffers.push(frame);
                for (let i = 0; i < frame.length; i += LIVE_PEAK_BUCKET_SIZE) {
                    let mn = 0, mx = 0;
                    const end = Math.min(frame.length, i + LIVE_PEAK_BUCKET_SIZE);
                    for (let j = i; j < end; j++) {
                        const v = Math.max(-1, Math.min(1, frame[j] * 1.4));
                        if (v < mn) mn = v;
                        if (v > mx) mx = v;
                    }
                    activeRecRegion.liveMinPeaks.push(mn);
                    activeRecRegion.liveMaxPeaks.push(mx);
                }
            }

            function applyPunchInOverwrite(punchStart, punchEnd, keepId) {
                if (flState.overlapMode !== 'overwrite' || punchEnd <= punchStart + 0.02) return;
                const updated = [];
                for (let i = 0; i < timelineRegions.length; i++) {
                    const reg = timelineRegions[i];
                    const keepReg = timelineRegions.find(r => r.id === keepId);
                    const keepTid = keepReg ? (keepReg.trackId || keepReg.id) : null;
                    if (reg.id === keepId || (keepTid && (reg.trackId || reg.id) !== keepTid)) {
                        updated.push(reg);
                        continue;
                    }
                    const rStart = reg.startTime;
                    const rEnd = reg.startTime + reg.duration;
                    if (rEnd <= punchStart || rStart >= punchEnd) {
                        updated.push(reg);
                        continue;
                    }
                    if (rStart >= punchStart && rEnd <= punchEnd) {
                        continue;
                    }
                    if (rStart < punchStart) {
                        const leftDur = punchStart - rStart;
                        const ratio = Math.max(0.01, Math.min(1, leftDur / reg.duration));
                        const cutPcm = Math.max(1, Math.floor(reg.pcmData.length * ratio));
                        const leftPcm = reg.pcmData.slice(0, cutPcm);
                        updated.push({
                            ...reg,
                            id: reg.id + '_L',
                            duration: leftDur,
                            pcmData: leftPcm,
                            visualPcm: buildVisualPcmBuffer(leftPcm),
                            _audioBuffer: null
                        });
                    }
                    if (rEnd > punchEnd) {
                        const rightDur = rEnd - punchEnd;
                        const startRatio = Math.max(0, Math.min(0.99, (punchEnd - rStart) / reg.duration));
                        const cutPcm = Math.min(reg.pcmData.length, Math.floor(reg.pcmData.length * startRatio));
                        const rightPcm = reg.pcmData.slice(cutPcm);
                        updated.push({
                            ...reg,
                            id: reg.id + '_R',
                            startTime: punchEnd,
                            duration: rightDur,
                            pcmData: rightPcm,
                            visualPcm: buildVisualPcmBuffer(rightPcm),
                            _audioBuffer: null
                        });
                    }
                }
                timelineRegions = updated;
            }

            async function startRecording() {
                if (isRecording) return;
                stopPlayback(false);
                pushHistorySnapshot();

                isRecording = true;
                const selTarget = timelineRegions.find(r => r.id === selectedRegionId) || null;
                const armedEmpty = (selTarget && selTarget.isEmptyTrack) ? selTarget : null;
                const recTrackId = (typeof pvLockedRecTrackId === "string" && pvLockedRecTrackId) ? pvLockedRecTrackId : (selTarget ? (selTarget.trackId || selTarget.id) : null);
                const recColor = (selTarget && selTarget.color) || pvLockedRecColor || DAW_TRACK_COLORS[timelineRegions.length % DAW_TRACK_COLORS.length];
                const recVol = (selTarget && typeof selTarget.volume === "number") ? selTarget.volume : (typeof pvLockedRecVolume === "number" ? pvLockedRecVolume : 1.0);
                selectedRegionId = null;
                recordStartTime = Math.max(0, playheadTime);
                playheadTime = recordStartTime;
                currentPcmBuffers = [];
                recordedMediaChunks = [];

                const takeNum = nextTakeNum++;
                const recNewId = armedEmpty ? armedEmpty.id : ("take_" + Date.now());
                activeRecRegion = {
                    id: recNewId,
                    trackId: recTrackId || recNewId,
                    label: armedEmpty ? armedEmpty.label : (selTarget ? selTarget.label : `Take #${takeNum}`),
                    color: recColor,
                    volume: recVol,
                    startTime: recordStartTime,
                    duration: 0.05,
                    loopCount: 1,
                    muted: false,
                    soloed: armedEmpty ? armedEmpty.soloed : false,
                    isEmptyTrack: false,
                    sampleRate: activeSampleRate,
                    pcmData: new Float32Array(0),
                    visualPcm: new Float32Array(0),
                    liveMinPeaks: [],
                    liveMaxPeaks: []
                };

                micButton.classList.remove('animate-tap-shake');
                void micButton.offsetWidth;
                micButton.classList.add('animate-tap-shake', 'animate-live-shake', 'recording-active');
                if (recWaveBarsBox) recWaveBarsBox.classList.add('recording-active');
                recPing.classList.remove('hidden');
                recDot.classList.replace('bg-[#ac8e0f]', 'bg-red-500');
                recLabelText.textContent = `RECORDING TAKE #${takeNum}`;
                recLabelText.classList.replace('text-slate-300', 'text-red-400');
                updateTransportButtonsUI();

                const wantMic = Boolean(flState.recordMicSound);
                const wantDevice = Boolean(flState.recordDeviceSound);
                let ok = false;
                if (wantMic) {
                    ok = await acquireMicStreamIfNeeded(true);
                } else if (wantDevice) {
                    if (!recAudioCtx) {
                        recAudioCtx = new (window.AudioContext || window.webkitAudioContext)({
                            latencyHint: 'balanced'
                        });
                    }
                    if (recAudioCtx.state === 'suspended') {
                        try { await recAudioCtx.resume(); } catch (e) {}
                    }
                    activeSampleRate = recAudioCtx.sampleRate || DEFAULT_SAMPLE_RATE;
                    ok = true;
                }

                if (ok && recAudioCtx) {
                    syncLiveMonitorGain();
                    mediaRecorderInstance = null;
                    recStreamDest = null;

                    try {
                        const bothActive = wantMic && wantDevice;
                        recMixBus = recAudioCtx.createGain();
                        recMixBus.gain.value = bothActive ? 0.80 : 1.0;

                        if (wantMic && liveRecPreGain) {
                            liveRecPreGain.connect(recMixBus);
                        }

                        // Play backing tracks on the SAME unified recAudioCtx so mobile OS never triggers dual-context ducking/chopping
                        recInternalSources = [];
                        const shouldPlayBackingNow = Boolean(flState.playTrackWhileRec) && timelineRegions.length > 0;
                        if (shouldPlayBackingNow) {
                            const recInternalBus = recAudioCtx.createGain();
                            recInternalBus.gain.value = (flState.monitorOutputMode === 'speaker' && wantMic) ? 0.55 : 0.88;
                            recInternalBus.connect(recAudioCtx.destination);
                            if (wantDevice) {
                                recInternalBus.connect(recMixBus);
                            }

                            const nowCtx = recAudioCtx.currentTime + 0.015;
                            const backingTracks = timelineRegions.filter(r => !r.muted);
                            for (let i = 0; i < backingTracks.length; i++) {
                                const reg = backingTracks[i];
                                if (!reg.pcmData || reg.pcmData.length < 32) continue;
                                const rStart = Math.max(0, Number(reg.startTime) || 0);
                                const rEnd = rStart + (Number(reg.duration) || 0);
                                if (recordStartTime >= rEnd - 0.01) continue;

                                const buf = recAudioCtx.createBuffer(1, reg.pcmData.length, reg.sampleRate || DEFAULT_SAMPLE_RATE);
                                buf.getChannelData(0).set(reg.pcmData);
                                const src = recAudioCtx.createBufferSource();
                                src.buffer = buf;
                                src.connect(recInternalBus);
                                if (recordStartTime < rStart) {
                                    src.start(nowCtx + (rStart - recordStartTime), 0);
                                } else {
                                    src.start(nowCtx, Math.max(0, recordStartTime - rStart));
                                }
                                recInternalSources.push(src);
                            }
                        }

                        // Off-main-thread uncompressed Float32 AudioWorklet PCM capture (zero Opus VAD/DTX chopping)
                        const silentSink = recAudioCtx.createGain();
                        silentSink.gain.value = 0;
                        const workletReady = await ensureRecWorkletLoaded(recAudioCtx);
                        if (workletReady) {
                            recWorkletNode = new AudioWorkletNode(recAudioCtx, 'pure-voice-pcm-capture', {
                                numberOfInputs: 1,
                                numberOfOutputs: 1,
                                channelCount: 1
                            });
                            recWorkletNode.port.onmessage = (ev) => {
                                if (ev.data) pushCapturedPcmFrame(ev.data);
                            };
                            recMixBus.connect(recWorkletNode);
                            recWorkletNode.connect(silentSink);
                            silentSink.connect(recAudioCtx.destination);
                        } else {
                            // Clean uncompressed ScriptProcessor fallback
                            scriptProcessorNode = recAudioCtx.createScriptProcessor(4096, 1, 1);
                            scriptProcessorNode.onaudioprocess = (ev) => {
                                const out = ev.outputBuffer.getChannelData(0);
                                out.fill(0);
                                pushCapturedPcmFrame(ev.inputBuffer.getChannelData(0));
                            };
                            recMixBus.connect(scriptProcessorNode);
                            scriptProcessorNode.connect(silentSink);
                            silentSink.connect(recAudioCtx.destination);
                        }
                    } catch (e) {}
                }

                const recStartPerf = performance.now();
                lastOverwriteTickPerf = recStartPerf;

                const tick = (now) => {
                    if (!isRecording || !activeRecRegion) return;
                    const elapsed = Math.max(0.05, (now - recStartPerf) / 1000);
                    activeRecRegion.duration = elapsed;
                    playheadTime = recordStartTime + elapsed;
                    timeDisplay.textContent = formatClockTime(playheadTime);

                    drawTimeline();
                    recRafId = requestAnimationFrame(tick);
                };
                recRafId = requestAnimationFrame(tick);
            }

            async function stopRecording() {
                if (!isRecording) return;
                isRecording = false;
                cancelAnimationFrame(recRafId);

                micButton.classList.remove('animate-live-shake', 'recording-active');
                if (recWaveBarsBox) recWaveBarsBox.classList.remove('recording-active');
                recPing.classList.add('hidden');
                recDot.classList.replace('bg-red-500', 'bg-[#ac8e0f]');
                recLabelText.textContent = 'READY';
                recLabelText.classList.replace('text-red-400', 'text-slate-300');

                if (recWorkletNode) {
                    try {
                        recWorkletNode.port.onmessage = null;
                        recWorkletNode.disconnect();
                    } catch (e) {}
                    recWorkletNode = null;
                }
                if (scriptProcessorNode) {
                    try { scriptProcessorNode.disconnect(); } catch (e) {}
                    scriptProcessorNode = null;
                }
                if (recMixBus) {
                    try { recMixBus.disconnect(); } catch (e) {}
                    recMixBus = null;
                }
                if (recStreamDest) {
                    try { recStreamDest.disconnect(); } catch (e) {}
                    recStreamDest = null;
                }
                for (let i = 0; i < recInternalSources.length; i++) {
                    try { recInternalSources[i].stop(); } catch (e) {}
                }
                recInternalSources = [];

                const useSr = activeSampleRate;
                const total = currentPcmBuffers.reduce((acc, b) => acc + b.length, 0);
                let rawPcm = new Float32Array(total);
                let off = 0;
                for (let i = 0; i < currentPcmBuffers.length; i++) {
                    rawPcm.set(currentPcmBuffers[i], off);
                    off += currentPcmBuffers[i].length;
                }

                if (!isLiveMonitoringEnabled() && (!recSetupModal || recSetupModal.classList.contains('hidden'))) {
                    releaseMicStream();
                } else {
                    await acquireMicStreamIfNeeded(false);
                    syncLiveMonitorGain();
                    startLivePeakMeterLoop();
                }

                if (activeRecRegion) {
                    if (rawPcm.length < 64) {
                        rawPcm = new Float32Array(Math.max(256, Math.floor(activeRecRegion.duration * useSr)));
                    }
                    // Recover clean full voice clarity if mobile OS hardware-ducked the mic while Play Track: ON was playing
                    if (flState.recordMicSound && !flState.recordDeviceSound && rawPcm.length >= 64) {
                        let peak = 0;
                        for (let i = 0; i < rawPcm.length; i++) {
                            const a = Math.abs(rawPcm[i]);
                            if (a > peak) peak = a;
                        }
                        if (peak > 0.008 && peak < 0.72) {
                            const boost = Math.min(5.0, 0.84 / peak);
                            for (let i = 0; i < rawPcm.length; i++) {
                                const v = rawPcm[i] * boost;
                                rawPcm[i] = Math.abs(v) > 0.94
                                    ? Math.sign(v) * (0.94 + 0.04 * Math.tanh((Math.abs(v) - 0.94) / 0.1))
                                    : v;
                            }
                        }
                    }
                    let finalPcm = applyDeclickingToPcm(rawPcm, useSr);
                    if (flState.recLocation === 'Post effects' && fruityLimiter.on) {
                        finalPcm = applyFruityLimiterToPcm(finalPcm, useSr);
                    }

                    // Preserve untouched original backup for Pro Voice Cleaner A/B Audition & Restore Original
                    activeRecRegion.origPcmBackup = new Float32Array(finalPcm);
                    activeRecRegion.isVoiceCleaned = false;

                    // AUTOMATIC PRO VOICE CLEANER ON RECORDING OUTPUT (Runs automatically when Voice Cleaner / Live Monitoring is ON)
                    if (voiceCleanerState.enabled && flState.recordMicSound && finalPcm.length >= 512) {
                        const cleanRes = runBandLabVoiceCleanerOnPcm(finalPcm, useSr, voiceCleanerState);
                        finalPcm = cleanRes.pcm;
                        activeRecRegion.isVoiceCleaned = true;
                        if (vcStatusReadout) {
                            vcStatusReadout.textContent = `✔ Auto-Cleaned "${activeRecRegion.label}": Edison ${voiceCleanerState.noisePct}% • Gate ${voiceCleanerState.gateThreshDb}dB • HP ${voiceCleanerState.hpFreqHz}Hz`;
                        }
                    }

                    activeRecRegion.baseStartTime = activeRecRegion.startTime;
                    activeRecRegion.rawPcmData = new Float32Array(finalPcm);
                    activeRecRegion.sampleRate = useSr;
                    activeRecRegion.pcmData = finalPcm;
                    activeRecRegion.visualPcm = buildVisualPcmBuffer(finalPcm);
                    activeRecRegion.duration = Math.max(0.1, finalPcm.length / useSr);
                    delete activeRecRegion.liveMinPeaks;
                    delete activeRecRegion.liveMaxPeaks;

                    const compMs = computeEffectiveLatencyCompMs();
                    if (Math.abs(compMs) >= 1) {
                        applyLatencyOffsetToRegion(activeRecRegion, compMs);
                    }

                    const replaceIdx = timelineRegions.findIndex(r => r.id === activeRecRegion.id);
                    if (replaceIdx >= 0) {
                        timelineRegions[replaceIdx] = activeRecRegion;
                    } else {
                        timelineRegions.push(activeRecRegion);
                    }
                    if (flState.overlapMode === 'overwrite') {
                        applyPunchInOverwrite(activeRecRegion.startTime, activeRecRegion.startTime + activeRecRegion.duration, activeRecRegion.id);
                    }
                    selectedRegionId = activeRecRegion.id;
                    dawState.lastTrackSig = "";
                    const wasAutoCleaned = activeRecRegion.isVoiceCleaned;
                    activeRecRegion = null;
                    const srcModeLabel = (flState.recordDeviceSound && flState.recordMicSound)
                        ? 'Inside + Outside'
                        : (flState.recordDeviceSound ? 'Device Sound Only' : 'Outside Mic Only');
                    showToast(`Recorded ${timelineRegions.length} take${timelineRegions.length === 1 ? '' : 's'} (${srcModeLabel}${wasAutoCleaned ? ' • ✨ Auto-Cleaned' : ''})`);
                }

                updateTransportButtonsUI();
                drawTimeline();
                renderTakesDashboard();
                drawVcWaveformPreview();
            }

            // --- 11B. Pure Voice — Audio Workstation Engine (Replaces Old Multi-Track Takes Dashboard) ---
            function dawFormatMMSS(sec) {
                const s = Math.max(0, Number(sec) || 0);
                const m = Math.floor(s / 60);
                const r = Math.floor(s % 60);
                return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
            }

            function dawFormatPrecise(sec) {
                const s = Math.max(0, Number(sec) || 0);
                const m = Math.floor(s / 60);
                const r = Math.floor(s % 60);
                const h = Math.floor((s - Math.floor(s)) * 100);
                return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0') + '.' + String(h).padStart(2, '0');
            }

            function dawTimeToScreenX(t) {
                return dawState.playheadScreenX + (t - playheadTime) * dawState.pxPerSec;
            }

            function dawScreenXToTime(x) {
                return playheadTime + (x - dawState.playheadScreenX) / dawState.pxPerSec;
            }

            function dawMarkDirty() {
                dawState.dirty = true;
            }

            function dawGetMaxProjectDuration() {
                return Math.min(DAW_RULER_MAX_SEC, Math.max(30, getMaxTimelineEnd() + 10));
            }

            function dawGetRegionPeaks(reg) {
                if (!reg) return null;
                if (reg.liveMaxPeaks && reg.liveMaxPeaks.length > 0 && reg.duration > 0) {
                    return { peaks: reg.liveMaxPeaks, bucketsPerSec: reg.liveMaxPeaks.length / Math.max(0.05, reg.duration) };
                }
                if (reg.pcmData && reg.pcmData.length >= 32) {
                    const cached = dawPcmPeakCache.get(reg.pcmData);
                    if (cached) return cached;
                    const sr = reg.sampleRate || DEFAULT_SAMPLE_RATE;
                    const dur = Number(reg.duration) > 0.05 ? Number(reg.duration) : Math.max(0.05, reg.pcmData.length / sr);
                    const bucketsPerSec = 200;
                    const totalBuckets = Math.max(1, Math.min(200000, Math.ceil(dur * bucketsPerSec)));
                    const sampsPerBucket = reg.pcmData.length / totalBuckets;
                    const peaks = new Float32Array(totalBuckets);
                    const raw = reg.pcmData;
                    for (let i = 0; i < totalBuckets; i++) {
                        const s0 = Math.floor(i * sampsPerBucket);
                        const s1 = Math.min(raw.length, Math.floor((i + 1) * sampsPerBucket));
                        const stride = Math.max(1, Math.floor((s1 - s0) / 40));
                        let pk = 0;
                        for (let j = s0; j < s1; j += stride) {
                            const a = Math.abs(raw[j]);
                            if (a > pk) pk = a;
                        }
                        peaks[i] = pk;
                    }
                    const entry = { peaks, bucketsPerSec: totalBuckets / dur };
                    dawPcmPeakCache.set(reg.pcmData, entry);
                    return entry;
                }
                return null;
            }

            function dawGetRulerTickIntervals(pps) {
                const cands = [
                    { major: 0.01, minor: 0.002 },
                    { major: 0.02, minor: 0.005 },
                    { major: 0.05, minor: 0.01 },
                    { major: 0.1, minor: 0.02 },
                    { major: 0.2, minor: 0.05 },
                    { major: 0.5, minor: 0.1 },
                    { major: 1, minor: 0.2 },
                    { major: 2, minor: 0.5 },
                    { major: 5, minor: 1 },
                    { major: 10, minor: 2 },
                    { major: 15, minor: 5 },
                    { major: 30, minor: 5 },
                    { major: 60, minor: 10 },
                    { major: 120, minor: 30 },
                    { major: 300, minor: 60 }
                ];
                for (let i = 0; i < cands.length; i++) {
                    if (cands[i].major * pps >= 72) return cands[i];
                }
                return cands[cands.length - 1];
            }

            function dawUpdateZoomReadouts() {
                if (!dawScaleLabel || !dawScaleDropdown) return;
                const major = dawGetRulerTickIntervals(dawState.pxPerSec).major;
                dawScaleLabel.textContent = major >= 60 ? (Math.round(major / 60) + 'm') : (major < 1 ? (Math.round(major * 1000) + 'ms') : (major + 's'));
                dawScaleDropdown.querySelectorAll('.scale-opt-btn').forEach(btn => {
                    const z = Number(btn.getAttribute('data-zoom'));
                    const isAct = Math.abs(dawState.pxPerSec - z) / z < 0.14;
                    btn.classList.toggle('active', isAct);
                    const chk = btn.querySelector('.chk');
                    if (chk) chk.classList.toggle('hidden', !isAct);
                });
            }

            function dawSetZoomAnchored(nextPx) {
                dawState.pxPerSec = Math.max(DAW_MIN_PX_PER_SEC, Math.min(DAW_MAX_PX_PER_SEC, nextPx));
                dawUpdateZoomReadouts();
                dawMarkDirty();
            }

            function dawSetupHiDPI(canvas, cssW, cssH) {
                if (!canvas) return;
                const dpr = Math.min(window.devicePixelRatio || 1, 2);
                const tw = Math.max(1, Math.floor(cssW * dpr));
                const th = Math.max(1, Math.floor(cssH * dpr));
                if (canvas.width !== tw || canvas.height !== th) {
                    canvas.width = tw;
                    canvas.height = th;
                }
                canvas.style.width = cssW + 'px';
                canvas.style.height = cssH + 'px';
                const ctx = canvas.getContext('2d');
                if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            }

            function dawResizeCanvases() {
                if (!dawWorkspace || !dawRulerRow || !dawTracksViewport || !dawRulerCanvas || !dawTracksCanvas) return;
                const fullW = dawWorkspace.clientWidth || window.innerWidth;
                const sidebarW = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--pv-sidebar-w'), 10) || 120;
                dawState.playheadScreenX = Math.round(Math.max(sidebarW + 42, fullW * 0.42));
                if (dawGlobalPlayhead) dawGlobalPlayhead.style.left = dawState.playheadScreenX + 'px';

                dawSetupHiDPI(dawRulerCanvas, fullW, dawRulerRow.clientHeight || 36);
                const vpH = dawTracksViewport.clientHeight || 200;
                const isMxCount = (typeof window.pvIsDawMixerOpen === "function" && window.pvIsDawMixerOpen());
                const mxTargetH = (isMxCount && typeof window.pvGetDawMixerTargetHeight === "function") ? window.pvGetDawMixerTargetHeight() : DAW_TRACK_ROW_HEIGHT;
                const dawLaneCnt = isMxCount ? Math.max(1, Math.ceil(mxTargetH / DAW_TRACK_ROW_HEIGHT)) : ((typeof pvGetDawTrackLanes === "function") ? pvGetDawTrackLanes().length : timelineRegions.length);
                const trackCount = dawLaneCnt + (!isMxCount && isRecording && activeRecRegion && !timelineRegions.some(r => r.id === activeRecRegion.id) ? 1 : 0);
                const contentH = Math.max(vpH, trackCount * DAW_TRACK_ROW_HEIGHT + 90);
                dawSetupHiDPI(dawTracksCanvas, fullW, contentH);
                dawMarkDirty();
            }

            function dawPositionUploadLoader() {
                if (!dawUploadLoader || !dawTrackHeadersList || !dawTracksViewport) return;
                const cards = dawTrackHeadersList.querySelectorAll('.daw-track-card');
                const vpRect = dawTracksViewport.getBoundingClientRect();
                let topPx = 12;
                let leftPx = (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--pv-sidebar-w'), 10) || 120) + 14;
                if (cards.length > 0) {
                    const lastCard = cards[cards.length - 1];
                    const r = lastCard.getBoundingClientRect();
                    topPx = (r.bottom - vpRect.top) + dawTracksViewport.scrollTop + 4;
                    leftPx = (r.right - vpRect.left) + 14;
                }
                dawUploadLoader.style.top = Math.max(8, Math.round(topPx)) + 'px';
                dawUploadLoader.style.left = Math.max(112, Math.round(leftPx)) + 'px';
            }

            async function dawLoadAudioFiles(fileList) {
                const files = Array.from(fileList || []);
                if (!files.length) return;
                const ctx = ensurePlayAudioCtx();
                if (!ctx) {
                    showToast('Web Audio is unavailable in this browser.');
                    return;
                }
                pushHistorySnapshot();
                dawState.activeDecodes += files.length;
                dawPositionUploadLoader();
                if (dawUploadLoader) dawUploadLoader.classList.add('active');

                for (let i = 0; i < files.length; i++) {
                    const file = files[i];
                    try {
                        const arrBuf = await file.arrayBuffer();
                        const audioBuf = await ctx.decodeAudioData(arrBuf.slice(0));
                        const ch0 = audioBuf.getChannelData(0);
                        const pcm = new Float32Array(ch0.length);
                        if (audioBuf.numberOfChannels > 1) {
                            const ch1 = audioBuf.getChannelData(1);
                            for (let k = 0; k < ch0.length; k++) pcm[k] = 0.5 * (ch0[k] + ch1[k]);
                        } else {
                            pcm.set(ch0);
                        }
                        const dur = Math.max(0.1, audioBuf.duration);
                        const sr = audioBuf.sampleRate || DEFAULT_SAMPLE_RATE;
                        const regId = 'daw_' + Date.now() + '_' + i;
                        const newReg = {
                            id: regId,
                            label: file.name.replace(/\.[^/.]+$/, '') || ('Audio #' + (timelineRegions.length + 1)),
                            color: DAW_TRACK_COLORS[timelineRegions.length % DAW_TRACK_COLORS.length],
                            volume: 1.0,
                            startTime: 0,
                            baseStartTime: 0,
                            appliedLatencyMs: 0,
                            duration: dur,
                            loopCount: 1,
                            muted: false,
                            soloed: false,
                            isEmptyTrack: false,
                            isVoiceCleaned: false,
                            sampleRate: sr,
                            origPcmBackup: new Float32Array(pcm),
                            rawPcmData: new Float32Array(pcm),
                            pcmData: pcm,
                            visualPcm: buildVisualPcmBuffer(pcm),
                            _audioBuffer: audioBuf
                        };
                        timelineRegions.push(newReg);
                        selectedRegionId = newReg.id;
                        dawState.lastTrackSig = '';
                        renderTakesDashboard();
                        drawTimeline();
                        drawVcWaveformPreview();
                    } catch (err) {
                        console.error('Failed to decode audio file:', file.name, err);
                        showToast('Could not decode "' + file.name + '"');
                    } finally {
                        dawState.activeDecodes = Math.max(0, dawState.activeDecodes - 1);
                    }
                }

                if (dawState.activeDecodes === 0) {
                    setTimeout(() => { if (dawUploadLoader) dawUploadLoader.classList.remove('active'); }, 160);
                    showToast(`Loaded ${files.length} audio track${files.length === 1 ? '' : 's'}`);
                }
            }

            function dawCreateArmedVoiceTrack() {
                pushHistorySnapshot();
                const id = 'arm_' + Date.now();
                const newReg = {
                    id,
                    label: `Voice/Audio #${timelineRegions.length + 1}`,
                    color: DAW_TRACK_COLORS[timelineRegions.length % DAW_TRACK_COLORS.length],
                    volume: 1.0,
                    startTime: Math.max(0, playheadTime),
                    baseStartTime: Math.max(0, playheadTime),
                    appliedLatencyMs: 0,
                    duration: 0,
                    loopCount: 1,
                    muted: false,
                    soloed: false,
                    isEmptyTrack: true,
                    isVoiceCleaned: false,
                    sampleRate: activeSampleRate,
                    origPcmBackup: new Float32Array(0),
                    rawPcmData: new Float32Array(0),
                    pcmData: new Float32Array(0),
                    visualPcm: new Float32Array(0),
                    _audioBuffer: null
                };
                timelineRegions.push(newReg);
                selectedRegionId = newReg.id;
                dawState.lastTrackSig = '';
                renderTakesDashboard();
                drawTimeline();
                showToast(`Created ${newReg.label} — tap Gold Mic to record`);
            }

            function dawDrawRuler() {
                if (!dawRulerCtx || !dawRulerCanvas) return;
                const w = dawRulerCanvas.clientWidth;
                const h = dawRulerCanvas.clientHeight;
                if (w <= 0 || h <= 0) return;

                const zeroX = dawTimeToScreenX(0);
                dawRulerCtx.fillStyle = '#0b1120';
                dawRulerCtx.fillRect(0, 0, w, h);

                if (zeroX > 0) {
                    dawRulerCtx.fillStyle = '#020617';
                    dawRulerCtx.fillRect(0, 0, Math.min(w, zeroX), h);
                    dawRulerCtx.strokeStyle = 'rgba(51, 65, 85, 0.75)';
                    dawRulerCtx.lineWidth = 1;
                    dawRulerCtx.beginPath();
                    dawRulerCtx.moveTo(Math.floor(zeroX) + 0.5, 0);
                    dawRulerCtx.lineTo(Math.floor(zeroX) + 0.5, h);
                    dawRulerCtx.stroke();
                }

                // Gold Loop Region Background & Span Label
                if (dawState.loopEnabled) {
                    const bx1 = dawTimeToScreenX(dawState.loopStartSec);
                    const bx2 = dawTimeToScreenX(dawState.loopEndSec);
                    if (bx2 > 0 && bx1 < w && bx2 - bx1 > 2) {
                        const dx1 = Math.max(0, bx1);
                        const dx2 = Math.min(w, bx2);
                        const spanW = dx2 - dx1;
                        dawRulerCtx.fillStyle = dawState.loopActiveDrag ? 'rgba(172, 142, 15, 0.38)' : 'rgba(172, 142, 15, 0.25)';
                        dawRulerCtx.fillRect(dx1, 0, spanW, h);

                        if (spanW > 52) {
                            dawRulerCtx.save();
                            dawRulerCtx.beginPath();
                            dawRulerCtx.rect(dx1 + 6, 0, spanW - 12, h);
                            dawRulerCtx.clip();
                            dawRulerCtx.font = '700 9.5px ui-monospace, Menlo, monospace';
                            dawRulerCtx.fillStyle = '#fef08a';
                            dawRulerCtx.textAlign = 'center';
                            dawRulerCtx.textBaseline = 'middle';
                            dawRulerCtx.fillText(
                                dawFormatMMSS(dawState.loopStartSec) + ' – ' + dawFormatMMSS(dawState.loopEndSec),
                                (dx1 + dx2) * 0.5,
                                Math.round(h * 0.65)
                            );
                            dawRulerCtx.restore();
                        }
                    }
                }

                // Adaptive Ticks & Labels
                const iv = dawGetRulerTickIntervals(dawState.pxPerSec);
                const visStart = Math.max(0, Math.floor(dawScreenXToTime(0) / iv.minor) * iv.minor);
                const visEnd = Math.min(DAW_RULER_MAX_SEC, Math.ceil(dawScreenXToTime(w) / iv.minor) * iv.minor);
                const steps = Math.min(3500, Math.round((visEnd - visStart) / iv.minor));

                dawRulerCtx.strokeStyle = 'rgba(71, 85, 105, 0.65)';
                dawRulerCtx.lineWidth = 1;
                dawRulerCtx.beginPath();
                for (let i = 0; i <= steps; i++) {
                    const t = Number((visStart + i * iv.minor).toFixed(4));
                    if (t < 0 || t > DAW_RULER_MAX_SEC) continue;
                    const x = Math.round(dawTimeToScreenX(t)) + 0.5;
                    if (x < -30 || x > w + 30) continue;
                    const isMajor = Math.abs(t / iv.major - Math.round(t / iv.major)) < 1e-4;
                    if (!isMajor) {
                        dawRulerCtx.moveTo(x, h - 7);
                        dawRulerCtx.lineTo(x, h);
                    }
                }
                dawRulerCtx.stroke();

                dawRulerCtx.font = '600 9.5px ui-monospace, Menlo, monospace';
                dawRulerCtx.textAlign = 'left';
                dawRulerCtx.textBaseline = 'top';
                for (let i = 0; i <= steps; i++) {
                    const t = Number((visStart + i * iv.minor).toFixed(4));
                    if (t < 0 || t > DAW_RULER_MAX_SEC) continue;
                    const x = Math.round(dawTimeToScreenX(t)) + 0.5;
                    if (x < -30 || x > w + 30) continue;
                    const isMajor = Math.abs(t / iv.major - Math.round(t / iv.major)) < 1e-4;
                    if (!isMajor) continue;
                    const isMin = t >= 60 && Math.abs(t % 60) < 1e-4;
                    dawRulerCtx.strokeStyle = isMin ? 'rgba(56, 189, 248, 0.75)' : 'rgba(148, 163, 184, 0.55)';
                    dawRulerCtx.beginPath();
                    dawRulerCtx.moveTo(x, h - 13);
                    dawRulerCtx.lineTo(x, h);
                    dawRulerCtx.stroke();
                    dawRulerCtx.fillStyle = isMin ? '#38bdf8' : '#e2e8f0';
                    dawRulerCtx.fillText(iv.major < 1 ? dawFormatPrecise(t) : dawFormatMMSS(t), x + 3, 3);
                }

                // Gold Loop Region Left & Right Resize Handles
                if (dawState.loopEnabled) {
                    const bx1 = dawTimeToScreenX(dawState.loopStartSec);
                    const bx2 = dawTimeToScreenX(dawState.loopEndSec);
                    const handleY = Math.round(h * 0.64 - 7);
                    dawRulerCtx.fillStyle = dawState.loopActiveDrag ? '#fde047' : '#c2a114';
                    if (bx1 >= -8 && bx1 <= w + 8) dawRulerCtx.fillRect(Math.round(bx1 - 3), handleY, 6, 14);
                    if (bx2 >= -8 && bx2 <= w + 8) dawRulerCtx.fillRect(Math.round(bx2 - 3), handleY, 6, 14);
                }

                // Fixed Playhead Arrow Cap & White Line
                const px = dawState.playheadScreenX + 0.5;
                dawRulerCtx.strokeStyle = 'rgba(255, 255, 255, 0.94)';
                dawRulerCtx.lineWidth = 1.5;
                dawRulerCtx.beginPath();
                dawRulerCtx.moveTo(px, 11);
                dawRulerCtx.lineTo(px, h);
                dawRulerCtx.stroke();

                dawRulerCtx.fillStyle = '#ac8e0f';
                dawRulerCtx.beginPath();
                dawRulerCtx.moveTo(dawState.playheadScreenX - 6, 0);
                dawRulerCtx.lineTo(dawState.playheadScreenX + 6, 0);
                dawRulerCtx.lineTo(dawState.playheadScreenX + 6, 6);
                dawRulerCtx.lineTo(dawState.playheadScreenX, 11);
                dawRulerCtx.lineTo(dawState.playheadScreenX - 6, 6);
                dawRulerCtx.closePath();
                dawRulerCtx.fill();
            }

            function dawDrawRegionClip(ctx, reg, colorHex, yTop, clipH, isSelected, isLiveRec, isBottomStage = false) {
                if (reg.isEmptyTrack && !isLiveRec) return;
                const w = ctx.canvas.clientWidth;
                const rStart = Math.max(0, Number(reg.startTime) || 0);
                const rDur = Math.max(0.05, Number(reg.duration) || 0);
                const reps = isLiveRec ? 1 : Math.max(1, Math.min(16, parseInt(reg.loopCount, 10) || 1));
                const col = isLiveRec ? '#ef4444' : (colorHex || '#ef4444');
                const midY = yTop + clipH * 0.5;
                const halfH = clipH * 0.45;
                const anchorX = dawState.playheadScreenX;

                for (let rep = 0; rep < reps; rep++) {
                    const segStart = rStart + rep * rDur;
                    const x1 = dawTimeToScreenX(segStart);
                    const x2 = dawTimeToScreenX(segStart + rDur);
                    if (x2 < -10 || x1 > w + 10) continue;

                    const clipW = Math.max(4, x2 - x1);
                    const drawStartPx = Math.max(0, Math.floor(x1));
                    const drawEndPx = Math.min(w, Math.ceil(x2));

                    ctx.save();
                    ctx.beginPath();
                    if (typeof ctx.roundRect === 'function') ctx.roundRect(x1, yTop, clipW, clipH, isBottomStage ? 8 : 6);
                    else ctx.rect(x1, yTop, clipW, clipH);

                    ctx.fillStyle = isLiveRec
                        ? 'rgba(239, 68, 68, 0.28)'
                        : (isBottomStage ? 'rgba(239, 68, 68, 0.18)' : (rep === 0 ? (col + '2e') : (col + '1e')));
                    ctx.fill();
                    ctx.lineWidth = isSelected || isLiveRec ? (isBottomStage ? 2.2 : 1.8) : 1.2;
                    ctx.strokeStyle = isLiveRec ? '#ef4444' : (isSelected ? '#ffffff' : (isBottomStage ? '#ac8e0f' : col));
                    ctx.stroke();
                    ctx.clip();

                    // Center Axis Line
                    ctx.strokeStyle = isBottomStage ? 'rgba(239, 68, 68, 0.42)' : 'rgba(255, 255, 255, 0.18)';
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(x1, midY);
                    ctx.lineTo(x2, midY);
                    ctx.stroke();

                    // Exact Same Crisp Min/Max Peak Polygon Soundwave as Main Screen
                    const topPts = [];
                    const botPts = [];

                    if (isLiveRec && reg.liveMinPeaks && reg.liveMinPeaks.length > 0) {
                        const count = reg.liveMinPeaks.length;
                        for (let px = drawStartPx; px <= drawEndPx; px++) {
                            const tNorm = Math.max(0, Math.min(1, (px - x1) / Math.max(1, clipW)));
                            const idx0 = Math.min(count - 1, Math.floor(tNorm * count));
                            const idx1 = Math.min(count, Math.max(idx0 + 1, Math.ceil(((px + 1 - x1) / Math.max(1, clipW)) * count)));
                            let mn = 0, mx = 0;
                            for (let i = idx0; i < idx1; i++) {
                                if (reg.liveMinPeaks[i] < mn) mn = reg.liveMinPeaks[i];
                                if (reg.liveMaxPeaks[i] > mx) mx = reg.liveMaxPeaks[i];
                            }
                            topPts.push({ x: px, y: midY - mx * halfH });
                            botPts.push({ x: px, y: midY - mn * halfH });
                        }
                    } else if (reg.visualPcm && reg.visualPcm.length > 0) {
                        const data = reg.visualPcm;
                        const total = data.length;
                        if (!reg._pvVisPeaks || reg._pvVisPeaksSrc !== data) {
                            const bins = Math.min(4096, Math.max(256, Math.ceil(total / 256)));
                            const mins = new Float32Array(bins);
                            const maxs = new Float32Array(bins);
                            const bSize = total / bins;
                            for (let b = 0; b < bins; b++) {
                                const i0 = Math.floor(b * bSize);
                                const i1 = Math.min(total, Math.max(i0 + 1, Math.floor((b + 1) * bSize)));
                                const step = Math.max(1, Math.floor((i1 - i0) / 32));
                                let mn = 0, mx = 0;
                                for (let k = i0; k < i1; k += step) {
                                    const v = data[k];
                                    if (v < mn) mn = v;
                                    if (v > mx) mx = v;
                                }
                                mins[b] = mn; maxs[b] = mx;
                            }
                            reg._pvVisPeaks = { bins, mins, maxs };
                            reg._pvVisPeaksSrc = data;
                        }
                        const pk = reg._pvVisPeaks;
                        const pxStep = (dawState.pxPerSec < 80 && drawEndPx - drawStartPx > 200) ? 2 : 1;
                        for (let px = drawStartPx; px <= drawEndPx; px += pxStep) {
                            const b0 = Math.max(0, Math.min(pk.bins - 1, Math.floor(((px - x1) / Math.max(1, clipW)) * pk.bins)));
                            const b1 = Math.min(pk.bins, Math.max(b0 + 1, Math.ceil(((px + pxStep - x1) / Math.max(1, clipW)) * pk.bins)));
                            let minV = 0, maxV = 0;
                            for (let b = b0; b < b1; b++) {
                                if (pk.mins[b] < minV) minV = pk.mins[b];
                                if (pk.maxs[b] > maxV) maxV = pk.maxs[b];
                            }
                            let dyn = 1.0;
                            if (isPlaying && voicePulse > 0.002) {
                                const dist = Math.abs(px - anchorX);
                                const bell = Math.exp(-(dist * dist) / (2 * 90 * 90));
                                dyn = 1.0 + voicePulse * (0.18 + 0.55 * bell);
                            }
                            const pvDawAmp = (typeof pvGetVisualAmpMultiplierAtPx === "function") ? pvGetVisualAmpMultiplierAtPx(reg, px, x1, clipW) : 1.0;
                            topPts.push({ x: px, y: midY - maxV * halfH * dyn * pvDawAmp });
                            botPts.push({ x: px, y: midY - minV * halfH * dyn * pvDawAmp });
                        }
                    }

                    if (topPts.length > 0) {
                        ctx.fillStyle = isBottomStage ? '#ef4444' : col;
                        ctx.beginPath();
                        ctx.moveTo(topPts[0].x, topPts[0].y);
                        for (let i = 1; i < topPts.length; i++) ctx.lineTo(topPts[i].x, topPts[i].y);
                        for (let i = botPts.length - 1; i >= 0; i--) ctx.lineTo(botPts[i].x, botPts[i].y);
                        ctx.closePath();
                        ctx.fill();
                    }

                    if (isBottomStage && clipW > 36) {
                        ctx.fillStyle = 'rgba(11, 14, 23, 0.8)';
                        ctx.fillRect(x1 + 6, yTop + 5, Math.min(clipW - 12, 64), 16);
                        ctx.fillStyle = '#fde047';
                        ctx.font = '700 10px Inter, sans-serif';
                        ctx.fillText(reg.label || 'Take', x1 + 10, yTop + 16);
                    }

                    ctx.restore();

                    if (isBottomStage && isSelected && clipW >= 12) {
                        ctx.fillStyle = '#ffffff';
                        ctx.beginPath();
                        ctx.arc(x1, midY, 5.5, 0, Math.PI * 2);
                        ctx.arc(x2, midY, 5.5, 0, Math.PI * 2);
                        ctx.fill();
                    }
                }
            }

            function dawDrawTopTracks() {
                if (!dawTracksCtx || !dawTracksCanvas) return;
                const w = dawTracksCanvas.clientWidth;
                const h = dawTracksCanvas.clientHeight;
                if (w <= 0 || h <= 0) return;

                dawTracksCtx.clearRect(0, 0, w, h);
                dawTracksCtx.fillStyle = '#060608';
                dawTracksCtx.fillRect(0, 0, w, h);

                const zeroX = dawTimeToScreenX(0);
                if (zeroX > 0) {
                    dawTracksCtx.fillStyle = '#030304';
                    dawTracksCtx.fillRect(0, 0, zeroX, h);
                }

                const gridStep = dawState.pxPerSec < 35 ? 5 : (dawState.pxPerSec < 80 ? 2 : 1);
                const startT = Math.max(0, Math.floor(dawScreenXToTime(0) / gridStep) * gridStep);
                const endT = dawScreenXToTime(w) + gridStep;
                dawTracksCtx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
                dawTracksCtx.lineWidth = 1;
                dawTracksCtx.beginPath();
                for (let t = startT; t <= endT; t += gridStep) {
                    const gx = dawTimeToScreenX(t);
                    dawTracksCtx.moveTo(gx, 0);
                    dawTracksCtx.lineTo(gx, h);
                }
                dawTracksCtx.stroke();

                const anySolo = timelineRegions.some(r => r.soloed);
                const allDawLanes = (typeof pvGetDawTrackLanes === "function") ? pvGetDawTrackLanes() : timelineRegions.map(r => ({ trackId: r.id, regions: [r], primary: r }));
                const vpScrollTop = dawTracksViewport ? dawTracksViewport.scrollTop : 0;
                const vpVisH = dawTracksViewport ? (dawTracksViewport.clientHeight || h) : h;
                const isMixerView = (typeof window.pvIsDawMixerOpen === "function" && window.pvIsDawMixerOpen());
                let dawLanes = allDawLanes;
                let activeRowH = DAW_TRACK_ROW_HEIGHT;
                if (isMixerView && allDawLanes.length > 0) {
                    const selLane = allDawLanes.find(l => l.regions.some(r => r.id === selectedRegionId)) || allDawLanes[0];
                    dawLanes = [selLane];
                    activeRowH = (typeof window.pvGetDawMixerTargetHeight === "function") ? window.pvGetDawMixerTargetHeight() : Math.max(DAW_TRACK_ROW_HEIGHT, Math.floor(vpVisH - 8));
                }
                dawLanes.forEach((lane, laneIdx) => {
                    const top = laneIdx * activeRowH;
                    if (!isMixerView && (top + activeRowH < vpScrollTop - activeRowH || top > vpScrollTop + vpVisH + activeRowH)) return;
                    const laneHasSel = lane.regions.some(r => r.id === selectedRegionId);
                    if (laneHasSel) {
                        dawTracksCtx.fillStyle = "rgba(255, 255, 255, 0.025)";
                        dawTracksCtx.fillRect(0, top, w, activeRowH);
                    }
                    dawTracksCtx.strokeStyle = "rgba(255, 255, 255, 0.07)";
                    dawTracksCtx.beginPath();
                    dawTracksCtx.moveTo(0, top + activeRowH);
                    dawTracksCtx.lineTo(w, top + activeRowH);
                    dawTracksCtx.stroke();

                    const laneColor = lane.primary.color || DAW_TRACK_COLORS[laneIdx % DAW_TRACK_COLORS.length];
                    lane.regions.forEach((reg) => {
                        const isSel = reg.id === selectedRegionId && (typeof window.pvIsClipHighlightVisible !== "function" || window.pvIsClipHighlightVisible(reg.id));
                        const silenced = reg.muted || (anySolo && !reg.soloed);
                        const col = silenced ? "#64748b" : (reg.color || laneColor);
                        if (isRecording && activeRecRegion && activeRecRegion.id === reg.id) {
                            dawDrawRegionClip(dawTracksCtx, activeRecRegion, "#ef4444", top + 8, activeRowH - 16, true, true);
                        } else {
                            dawDrawRegionClip(dawTracksCtx, reg, col, top + 8, activeRowH - 16, isSel, false);
                        }
                    });
                });

                if (isRecording && activeRecRegion && !timelineRegions.some(r => r.id === activeRecRegion.id)) {
                    const top = timelineRegions.length * DAW_TRACK_ROW_HEIGHT;
                    dawDrawRegionClip(dawTracksCtx, activeRecRegion, '#ef4444', top + 8, DAW_TRACK_ROW_HEIGHT - 16, true, true);
                }
                if (typeof pvDrawDawClipToolsOverlay === "function") {
                    pvDrawDawClipToolsOverlay();
                }
            }

            function renderTakesDashboard() {
                updateTransportButtonsUI();
                const lanes = (typeof pvGetDawTrackLanes === "function") ? pvGetDawTrackLanes() : timelineRegions.map(r => ({ trackId: r.id, regions: [r], primary: r }));
                if (dashTotalTakesLbl) {
                    dashTotalTakesLbl.textContent = `${lanes.length} Track${lanes.length === 1 ? "" : "s"}`;
                }
                if (!dawTrackHeadersList) return;
                const sig = lanes.length === 0 ? "__EMPTY__" : lanes.map((lane, idx) => {
                    const t = lane.primary;
                    const vol = Math.round((typeof t.volume === "number" ? t.volume : 1.0) * 100);
                    const pan = Math.round((typeof t.pan === "number" ? t.pan : 0) * 100);
                    const col = t.color || DAW_TRACK_COLORS[idx % DAW_TRACK_COLORS.length];
                    const isSel = lane.regions.some(r => r.id === selectedRegionId);
                    return [lane.trackId, t.label, col, t.muted ? 1 : 0, t.soloed ? 1 : 0, vol, pan, isSel ? 1 : 0, lane.regions.length].join(":");
                }).join("|");

                if (sig !== dawState.lastTrackSig) {
                    dawState.lastTrackSig = sig;
                    dawTrackHeadersList.innerHTML = "";
                    lanes.forEach((lane, idx) => {
                        const trk = lane.primary;
                        if (!trk.color) trk.color = DAW_TRACK_COLORS[idx % DAW_TRACK_COLORS.length];
                        if (typeof trk.volume !== "number") trk.volume = 1.0;
                        if (typeof trk.pan !== "number") trk.pan = 0;
                        const panPct = Math.round(trk.pan * 100);
                        const panTxt = panPct === 0 ? "C" : (panPct < 0 ? ("L" + Math.abs(panPct)) : ("R" + panPct));
                        const isSel = lane.regions.some(r => r.id === selectedRegionId);
                        const card = document.createElement("div");
                        card.className = "daw-track-card" + (isSel ? " selected" : "");
                        card.innerHTML =
                            '<div class="flex items-center justify-between gap-1 min-w-0">' +
                                '<div class="flex items-center gap-1.5 min-w-0">' +
                                    '<span class="w-4 h-4 rounded-full text-[9px] font-black text-white flex items-center justify-center shrink-0" style="background:' + trk.color + ';">' + (idx + 1) + '</span>' +
                                    '<span class="text-[11px] font-extrabold truncate" style="color:' + trk.color + ';">' + (trk.label || ("Take #" + (idx + 1))) + '</span>' +
                                '</div>' +
                                '<button type="button" data-del-trk="' + lane.trackId + '" class="text-[10px] font-black text-slate-400 hover:text-red-400 px-1 cursor-pointer bg-transparent border-0" title="Remove Track">✕</button>' +
                            '</div>' +
                            '<div class="flex-1 flex items-center justify-center pt-1">' +
                                '<button type="button" data-rec-trk="' + lane.trackId + '" class="w-11 h-11 rounded-full flex items-center justify-center cursor-pointer transition-transform active:scale-95" style="background:' + trk.color + ';border:2px solid rgba(255,255,255,0.85);box-shadow:0 4px 14px ' + trk.color + '88;" title="Record on this Track">' +
                                    '<svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M12 14a3 3 0 003-3V6a3 3 0 10-6 0v5a3 3 0 003 3zm5-3a1 1 0 10-2 0 3 3 0 11-6 0 1 1 0 10-2 0 5 5 0 004 4.9V19H9a1 1 0 100 2h6a1 1 0 100-2h-2v-3.1A5 5 0 0017 11z"/></svg>' +
                                '</button>' +
                            '</div>';

                        card.addEventListener("click", (ev) => {
                            if (ev.target.closest("button, input")) return;
                            const curInLane = lane.regions.find(r => r.id === selectedRegionId) || trk;
                            selectedRegionId = curInLane.id;
                            if (typeof pvLoadEffectsForSelectedTrack === "function") pvLoadEffectsForSelectedTrack();
                            if (typeof pvOpenInlineToolsMenu === "function") pvOpenInlineToolsMenu(false);
                            dawState.lastTrackSig = "";
                            renderTakesDashboard();
                            if (typeof pvRefreshDawMixerStrip === "function") pvRefreshDawMixerStrip();
                            drawTimeline();
                            drawVcWaveformPreview();
                        });

                        const recTrkBtn = card.querySelector("[data-rec-trk]");
                        if (recTrkBtn) {
                            recTrkBtn.addEventListener("click", (ev) => {
                                ev.stopPropagation();
                                const curInLane = lane.regions.find(r => r.id === selectedRegionId) || trk;
                                selectedRegionId = curInLane.id;
                                pvLockedRecTrackId = lane.trackId;
                                pvLockedRecColor = trk.color || null;
                                pvLockedRecVolume = typeof trk.volume === "number" ? trk.volume : 1.0;
                                if (typeof pvLoadEffectsForSelectedTrack === "function") pvLoadEffectsForSelectedTrack();
                                dawState.lastTrackSig = "";
                                renderTakesDashboard();
                                if (typeof pvRefreshDawMixerStrip === "function") pvRefreshDawMixerStrip();
                                if (micButton) micButton.click();
                                else if (typeof pvSwitchToMicRecorder === "function") pvSwitchToMicRecorder();
                            });
                        }

                        card.querySelector("[data-del-trk]").addEventListener("click", (ev) => {
                            ev.stopPropagation();
                            pushHistorySnapshot();
                            if (typeof window.nsStopTrackCustomFrames === "function") window.nsStopTrackCustomFrames(lane.trackId);
                            if (pvLockedRecTrackId === lane.trackId) { pvLockedRecTrackId = null; pvLockedRecColor = null; }
                            timelineRegions = timelineRegions.filter(x => (x.trackId || x.id) !== lane.trackId);
                            if (!timelineRegions.some(x => x.id === selectedRegionId)) {
                                selectedRegionId = timelineRegions.length > 0 ? timelineRegions[timelineRegions.length - 1].id : null;
                            }
                            if (timelineRegions.length === 0) {
                                if (typeof pvOpenInlineToolsMenu === "function") pvOpenInlineToolsMenu(false);
                                if (pvFadeEditState.active && typeof pvExitFadeRangeMode === "function") pvExitFadeRangeMode(false);
                                if (pvInlineRegionToolDock) pvInlineRegionToolDock.classList.add("hidden");
                                stopPlayback(false);
                            }
                            dawState.lastTrackSig = "";
                            renderTakesDashboard();
                            if (typeof pvRefreshDawMixerStrip === "function") pvRefreshDawMixerStrip();
                            dawMarkDirty();
                            drawTimeline();
                            drawVcWaveformPreview();
                            if (isPlaying) {
                                if (timelineRegions.length > 0 && getMaxTimelineEnd() > 0.05) startPlayback(playheadTime);
                                else stopPlayback(false);
                            }
                        });

                        dawTrackHeadersList.appendChild(card);
                    });
                }
                if (typeof pvRefreshDawMixerStrip === "function") pvRefreshDawMixerStrip();

                if (takesDashboardModal && !takesDashboardModal.classList.contains('hidden')) {
                    dawResizeCanvases();
                }
                dawMarkDirty();
            }

            function dawHitTestLoopBox(x) {
                if (!dawState.loopEnabled) return null;
                const bx1 = dawTimeToScreenX(dawState.loopStartSec);
                const bx2 = dawTimeToScreenX(dawState.loopEndSec);
                if (Math.abs(x - bx1) <= 14) return 'loop-left';
                if (Math.abs(x - bx2) <= 14) return 'loop-right';
                if (x > bx1 && x < bx2) return 'loop-move';
                return null;
            }

            function attachDawGestures(el, mode) {
                if (!el) return;
                const pointers = new Map();
                let isDragging = false;
                let isPinching = false;
                let lastX = 0, lastY = 0, downX = 0, downY = 0;
                let dragAxis = null;
                let movedDist = 0;
                let initPinchDist = 1;
                let initPinchPx = dawState.pxPerSec;
                let loopDragMode = null;
                let origLoopStart = 0, origLoopEnd = 12;
                let shiftReg = null, origRegStart = 0;
                let wasPlayingOnDrag = false;

                el.addEventListener("pointerdown", (ev) => {
                    if (isRecording || isCountingIn) return;
                    try { el.setPointerCapture(ev.pointerId); } catch (e) {}
                    pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
                    if (dawScaleDropdown) dawScaleDropdown.classList.remove("open");

                    /* Keep audio playing continuously on touch/tap/scroll — never stop on pointerdown */
                    wasPlayingOnDrag = false;

                    if (pointers.size === 2) {
                        isPinching = true;
                        isDragging = false;
                        loopDragMode = null;
                        shiftReg = null;
                        const pts = Array.from(pointers.values());
                        initPinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
                        initPinchPx = dawState.pxPerSec;
                    } else if (pointers.size === 1) {
                        isDragging = true;
                        isPinching = false;
                        lastX = downX = ev.clientX;
                        lastY = downY = ev.clientY;
                        dragAxis = null;
                        movedDist = 0;
                        loopDragMode = null;
                        shiftReg = null;

                        if (mode === 'ruler') {
                            const rect = el.getBoundingClientRect();
                            const hit = dawHitTestLoopBox(ev.clientX - rect.left);
                            if (hit) {
                                loopDragMode = hit;
                                origLoopStart = dawState.loopStartSec;
                                origLoopEnd = dawState.loopEndSec;
                                dawState.loopActiveDrag = true;
                            }
                        } else if (mode === "tracks") {
                            const rect = el.getBoundingClientRect();
                            const lx = ev.clientX - rect.left;
                            const ly = ev.clientY - rect.top;
                            const hit = (typeof pvHitTestDawClipAt === "function") ? pvHitTestDawClipAt(lx, ly) : { region: null };
                            const trk = hit.region;
                            if (trk && !trk.isEmptyTrack && trk.id === selectedRegionId) {
                                const x1 = dawTimeToScreenX(trk.startTime);
                                const x2 = dawTimeToScreenX(trk.startTime + trk.duration);
                                if (lx >= x1 - 4 && lx <= x2 + 4) {
                                    shiftReg = trk;
                                    origRegStart = trk.startTime;
                                    pushHistorySnapshot();
                                }
                            }
                        }
                    }
                });

                el.addEventListener('pointermove', (ev) => {
                    if (!pointers.has(ev.pointerId)) {
                        if (mode === 'ruler' && !isDragging && dawHoverTooltip) {
                            const rect = el.getBoundingClientRect();
                            const lx = ev.clientX - rect.left;
                            const hit = dawHitTestLoopBox(lx);
                            el.style.cursor = (hit === 'loop-left' || hit === 'loop-right') ? 'ew-resize' : (hit === 'loop-move' ? 'move' : 'grab');
                            const t = dawScreenXToTime(lx);
                            if (t >= 0 && t <= DAW_RULER_MAX_SEC) {
                                dawHoverTooltip.textContent = dawFormatPrecise(t);
                                dawHoverTooltip.style.left = Math.max(36, Math.min(rect.width - 36, lx)) + 'px';
                                dawHoverTooltip.style.display = 'block';
                            } else {
                                dawHoverTooltip.style.display = 'none';
                            }
                        }
                        return;
                    }
                    pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });

                    if (isPinching && pointers.size === 2) {
                        const pts = Array.from(pointers.values());
                        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
                        dawSetZoomAnchored(initPinchPx * (dist / initPinchDist));
                        return;
                    }

                    if (!isDragging || pointers.size !== 1) return;
                    if (mode === 'ruler' && dawHoverTooltip) dawHoverTooltip.style.display = 'none';

                    const dx = ev.clientX - lastX;
                    const dy = ev.clientY - lastY;
                    lastX = ev.clientX;
                    lastY = ev.clientY;
                    movedDist += Math.hypot(dx, dy);
                    if (movedDist < 3) return;

                    if (loopDragMode) {
                        const totalDt = (ev.clientX - downX) / dawState.pxPerSec;
                        if (loopDragMode === 'loop-move') {
                            const span = origLoopEnd - origLoopStart;
                            const nextS = Math.max(0, Math.min(DAW_RULER_MAX_SEC - span, origLoopStart + totalDt));
                            dawState.loopStartSec = nextS;
                            dawState.loopEndSec = nextS + span;
                        } else if (loopDragMode === 'loop-left') {
                            dawState.loopStartSec = Math.max(0, Math.min(dawState.loopEndSec - 0.5, origLoopStart + totalDt));
                        } else if (loopDragMode === 'loop-right') {
                            dawState.loopEndSec = Math.max(dawState.loopStartSec + 0.5, Math.min(DAW_RULER_MAX_SEC, origLoopEnd + totalDt));
                        }
                        dawMarkDirty();
                        return;
                    }

                    if (mode === 'tracks' && !dragAxis) {
                        dragAxis = Math.abs(ev.clientY - downY) > Math.abs(ev.clientX - downX) ? 'y' : 'x';
                    }
                    if (mode === 'tracks' && dragAxis === 'y' && dawTracksViewport) {
                        if (shiftReg) {
                            timelineUndoStack.pop();
                            updateUndoRedoButtonsUI();
                            shiftReg = null;
                        }
                        dawTracksViewport.scrollTop -= dy;
                        return;
                    }

                    if (shiftReg) {
                        const totalDt = (ev.clientX - downX) / dawState.pxPerSec;
                        shiftReg.startTime = Math.max(0, +(origRegStart + totalDt).toFixed(2));
                        shiftReg.baseStartTime = shiftReg.startTime;
                        timeDisplay.textContent = formatClockTime(shiftReg.startTime);
                        dawMarkDirty();
                        drawTimeline();
                        return;
                    }

                    if (isPlaying) {
                        window.__pvUserScrubbingDaw = true;
                        wasPlayingOnDrag = true;
                    }
                    const dt = dx / dawState.pxPerSec;
                    playheadTime = Math.max(0, Math.min(dawGetMaxProjectDuration(), playheadTime - dt));
                    timeDisplay.textContent = formatClockTime(playheadTime);
                    dawMarkDirty();
                    drawTimeline();
                });

                if (mode === 'ruler') {
                    el.addEventListener('pointerleave', () => {
                        if (!isDragging && dawHoverTooltip) dawHoverTooltip.style.display = 'none';
                    });
                }

                function onEnd(ev) {
                    pointers.delete(ev.pointerId);
                    if (loopDragMode) {
                        loopDragMode = null;
                        dawState.loopActiveDrag = false;
                        dawMarkDirty();
                    } else if (shiftReg) {
                        const moved = shiftReg;
                        shiftReg = null;
                        if (movedDist >= 6) {
                            showToast(`Shifted ${moved.label} to ${formatClockTime(moved.startTime)}`);
                            if (isPlaying) startPlayback(playheadTime);
                        } else {
                            timelineUndoStack.pop();
                            updateUndoRedoButtonsUI();
                        }
                        dawMarkDirty();
                        drawTimeline();
                    } else if (movedDist < 6 && mode === "tracks") {
                        const rect = el.getBoundingClientRect();
                        const hit = (typeof pvHitTestDawClipAt === "function") ? pvHitTestDawClipAt(downX - rect.left, downY - rect.top) : { region: null };
                        if (hit.region) {
                            selectedRegionId = hit.region.id;
                            dawState.lastTrackSig = "";
                            renderTakesDashboard();
                            drawTimeline();
                            drawVcWaveformPreview();
                        }
                    }

                    if (pointers.size < 2) isPinching = false;
                    if (pointers.size === 0) {
                        isDragging = false;
                        dragAxis = null;
                        window.__pvUserScrubbingDaw = false;
                        if (wasPlayingOnDrag) {
                            wasPlayingOnDrag = false;
                            if (isPlaying) startPlayback(playheadTime);
                        }
                    }
                }

                el.addEventListener('pointerup', onEnd);
                el.addEventListener('pointercancel', onEnd);

                el.addEventListener('wheel', (ev) => {
                    ev.preventDefault();
                    if (mode === 'tracks' && !ev.ctrlKey && !ev.metaKey && Math.abs(ev.deltaY) >= Math.abs(ev.deltaX) && dawTracksViewport) {
                        dawTracksViewport.scrollTop += ev.deltaY;
                        return;
                    }
                    if (ev.ctrlKey || ev.metaKey || Math.abs(ev.deltaY) >= Math.abs(ev.deltaX)) {
                        dawSetZoomAnchored(dawState.pxPerSec * (ev.deltaY < 0 ? 1.12 : 0.89));
                    } else {
                        playheadTime = Math.max(0, Math.min(dawGetMaxProjectDuration(), playheadTime + ev.deltaX / dawState.pxPerSec));
                        timeDisplay.textContent = formatClockTime(playheadTime);
                        dawMarkDirty();
                        drawTimeline();
                    }
                }, { passive: false });
            }

            attachDawGestures(dawRulerCanvas, 'ruler');
            attachDawGestures(dawTracksCanvas, 'tracks');

            // High-Performance 60fps Audio Workstation Render Loop (Idle when closed, zero lag when open)
            function dawRenderLoop() {
                if (takesDashboardModal && !takesDashboardModal.classList.contains('hidden')) {
                    const tc = formatClockTime(playheadTime);
                    if (dawTimecodeBadge && dawTimecodeBadge.textContent !== tc) {
                        dawTimecodeBadge.textContent = tc;
                    }
                    if (dawState.dirty || isPlaying || isRecording || playheadTime !== dawState.lastRenderedTime || dawState.pxPerSec !== dawState.lastRenderedPx) {
                        dawState.dirty = false;
                        dawState.lastRenderedTime = playheadTime;
                        dawState.lastRenderedPx = dawState.pxPerSec;
                        dawDrawRuler();
                        dawDrawTopTracks();
                    }
                }
                requestAnimationFrame(dawRenderLoop);
            }
            requestAnimationFrame(dawRenderLoop);

            // --- 12. BandLab-Style Tap-Select, Smooth Clip Shifting, Scrubbing & 1x-100x Zoom (Mobile Touch-Safe) ---
            function getClientX(e) {
                if (e.touches && e.touches.length > 0) return e.touches[0].clientX;
                if (e.changedTouches && e.changedTouches.length > 0) return e.changedTouches[0].clientX;
                return e.clientX;
            }

            function hitTestRegionAtX(clientX) {
                const rect = waveformScrollArea.getBoundingClientRect();
                const localX = clientX - rect.left;
                const anchorX = getPlayheadAnchorX(rect.width);
                const t = playheadTime + (localX - anchorX) / getPixelsPerSecond();
                const visibleMain = getMainStageVisibleRegions();
                for (let i = visibleMain.length - 1; i >= 0; i--) {
                    const r = visibleMain[i];
                    if (t >= r.startTime && t <= r.startTime + r.duration) return r;
                }
                return null;
            }

            function clearHoldTimer() {
                if (holdTimer) {
                    clearTimeout(holdTimer);
                    holdTimer = null;
                }
                holdTargetRegId = null;
            }

            function onWavePointerDown(e) {
                if (e.type === 'mousedown' && Date.now() - lastTouchEventTime < 600) return;
                if (e.type === 'touchstart') lastTouchEventTime = Date.now();
                if (isRecording || isCountingIn) return;
                clearHoldTimer();

                if (e.touches && e.touches.length === 2) {
                    if (e.cancelable) e.preventDefault();
                    pinchStartDist = Math.hypot(
                        e.touches[0].clientX - e.touches[1].clientX,
                        e.touches[0].clientY - e.touches[1].clientY
                    );
                    pinchStartZoom = waveZoom;
                    isScrubbing = false;
                    draggingRegionId = null;
                    return;
                }

                const cx = getClientX(e);
                dragStartX = cx;
                dragOrigPlayhead = playheadTime;
                didDragMove = false;

                // Clip position is permanently locked on Mic Recorder page (scrub timeline only)
                draggingRegionId = null;
                isScrubbing = true;
            }

            function onWavePointerMove(e) {
                if (e.type === 'mousemove' && Date.now() - lastTouchEventTime < 600) return;
                if (e.touches && e.touches.length === 2 && pinchStartDist) {
                    if (e.cancelable) e.preventDefault();
                    clearHoldTimer();
                    const dist = Math.hypot(
                        e.touches[0].clientX - e.touches[1].clientX,
                        e.touches[0].clientY - e.touches[1].clientY
                    );
                    waveZoom = Math.max(0.25, Math.min(100, +(pinchStartZoom * (dist / Math.max(10, pinchStartDist))).toFixed(2)));
                    updateTransportButtonsUI();
                    drawTimeline();
                    return;
                }

                if (!isScrubbing && !draggingRegionId) return;
                const cx = getClientX(e);
                const dx = cx - dragStartX;
                if (Math.abs(dx) > 4) {
                    didDragMove = true;
                    clearHoldTimer();
                }
                if (!didDragMove) return;

                const pps = getPixelsPerSecond();
                if (draggingRegionId) {
                    if (e.cancelable) e.preventDefault();
                    const reg = timelineRegions.find(r => r.id === draggingRegionId);
                    if (reg) {
                        reg.startTime = Math.max(0, +(dragOrigRegionStart + dx / pps).toFixed(2));
                        reg.baseStartTime = reg.startTime;
                        timeDisplay.textContent = formatClockTime(reg.startTime);
                        drawTimeline();
                    }
                    return;
                }

                if (isScrubbing) {
                    if (e.cancelable) e.preventDefault();
                    const maxT = Math.max(getMaxTimelineEnd() + 10, 60);
                    playheadTime = Math.max(0, Math.min(maxT, dragOrigPlayhead - dx / pps));
                    timeDisplay.textContent = formatClockTime(playheadTime);
                    drawTimeline();
                }
            }

            function onWavePointerUp(e) {
                if (e.type === 'mouseup' && Date.now() - lastTouchEventTime < 600) return;
                if (e.type === 'touchend') lastTouchEventTime = Date.now();
                clearHoldTimer();
                if (e.touches && e.touches.length < 2) pinchStartDist = null;
                if (!isScrubbing && !draggingRegionId) return;

                const cx = getClientX(e);
                if (draggingRegionId) {
                    const finishedId = draggingRegionId;
                    draggingRegionId = null;
                    if (didDragMove) {
                        timelineRegions.sort((a, b) => a.startTime - b.startTime);
                        const moved = timelineRegions.find(r => r.id === finishedId);
                        if (moved) showToast(`Shifted ${moved.label} to ${formatClockTime(moved.startTime)} (Undo ready)`);
                        if (isPlaying) startPlayback(playheadTime);
                    } else {
                        timelineUndoStack.pop();
                        updateUndoRedoButtonsUI();
                    }
                    drawTimeline();
                    return;
                }

                isScrubbing = false;
                if (!didDragMove) {
                    const hit = hitTestRegionAtX(cx);
                    if (hit) {
                        selectedRegionId = hit.id;
                    }
                    drawTimeline();
                } else if (isPlaying) {
                    startPlayback(playheadTime);
                }
            }

            waveformScrollArea.addEventListener('mousedown', onWavePointerDown);
            waveformScrollArea.addEventListener('touchstart', onWavePointerDown, { passive: false });
            window.addEventListener('mousemove', onWavePointerMove);
            window.addEventListener('touchmove', onWavePointerMove, { passive: false });
            window.addEventListener('mouseup', onWavePointerUp);
            window.addEventListener('touchend', onWavePointerUp);

            waveformScrollArea.addEventListener('wheel', (e) => {
                e.preventDefault();
                if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
                    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
                    playheadTime = Math.max(0, playheadTime + delta / getPixelsPerSecond());
                    timeDisplay.textContent = formatClockTime(playheadTime);
                } else {
                    waveZoom = Math.max(0.25, Math.min(100, +(waveZoom * (e.deltaY < 0 ? 1.18 : 1 / 1.18)).toFixed(2)));
                    updateTransportButtonsUI();
                }
                drawTimeline();
            }, { passive: false });

            // --- 13. Transport, Modal & Control Event Bindings ---
            micButton.addEventListener('click', () => {
                if (isCountingIn) stopCountIn(true);
                else if (isRecording) stopRecording();
                else startCountInThenRecord();
            });

            playBtn.addEventListener('click', () => {
                if (isPlaying) stopPlayback(false);
                else startPlayback(playheadTime);
            });

            restartBtn.addEventListener('click', () => {
                const wasPlaying = isPlaying;
                stopPlayback(true);
                if (wasPlaying) startPlayback(0);
            });

            if (playTrackWhileRecBtn) {
                playTrackWhileRecBtn.addEventListener('click', () => {
                    flState.playTrackWhileRec = !flState.playTrackWhileRec;
                    updatePlayTrackWhileRecUI();
                    showToast(flState.playTrackWhileRec
                        ? 'Play Track While Recording: ON'
                        : 'Play Track While Recording: OFF');
                });
            }

            // Bottom-Left Three-Dots Audio Workstation Controls
            if (openTakesDashboardBtn) {
                openTakesDashboardBtn.addEventListener('click', () => {
                    if (takesDashboardModal) {
                        takesDashboardModal.classList.remove('hidden');
                        dawUpdateZoomReadouts();
                        if (dawLoopToggleBtn) dawLoopToggleBtn.classList.toggle('active', dawState.loopEnabled);
                        renderTakesDashboard();
                        setTimeout(dawResizeCanvases, 15);
                    }
                });
            }
            if (closeTakesDashboardBtn) {
                closeTakesDashboardBtn.addEventListener('click', () => {
                    if (takesDashboardModal) takesDashboardModal.classList.add('hidden');
                    if (dawScaleDropdown) dawScaleDropdown.classList.remove('open');
                });
            }
            if (dawScaleMenuBtn && dawScaleDropdown) {
                dawScaleMenuBtn.addEventListener('click', (ev) => {
                    ev.stopPropagation();
                    const isOpen = dawScaleDropdown.classList.contains('open');
                    if (!isOpen) {
                        const r = dawScaleMenuBtn.getBoundingClientRect();
                        dawScaleDropdown.style.left = Math.max(8, r.left) + 'px';
                        dawScaleDropdown.style.top = (r.bottom + 4) + 'px';
                        dawScaleDropdown.classList.add('open');
                    } else {
                        dawScaleDropdown.classList.remove('open');
                    }
                });
                dawScaleDropdown.querySelectorAll('.scale-opt-btn').forEach(btn => {
                    btn.addEventListener('click', (ev) => {
                        ev.stopPropagation();
                        dawSetZoomAnchored(Number(btn.getAttribute('data-zoom')));
                        dawScaleDropdown.classList.remove('open');
                    });
                });
                document.addEventListener('click', (ev) => {
                    if (!dawScaleDropdown.contains(ev.target) && !dawScaleMenuBtn.contains(ev.target)) {
                        dawScaleDropdown.classList.remove('open');
                    }
                });
            }
            if (dawLoopToggleBtn) {
                dawLoopToggleBtn.addEventListener('pointerdown', (ev) => ev.stopPropagation());
                dawLoopToggleBtn.addEventListener('click', (ev) => {
                    ev.stopPropagation();
                    dawState.loopEnabled = !dawState.loopEnabled;
                    if (dawState.loopEnabled && dawState.loopEndSec <= dawState.loopStartSec + 0.5) {
                        dawState.loopStartSec = Math.max(0, Math.floor(playheadTime));
                        dawState.loopEndSec = dawState.loopStartSec + 10;
                    }
                    dawLoopToggleBtn.classList.toggle('active', dawState.loopEnabled);
                    dawMarkDirty();
                    showToast(dawState.loopEnabled
                        ? `Loop ON (${dawFormatMMSS(dawState.loopStartSec)} – ${dawFormatMMSS(dawState.loopEndSec)})`
                        : 'Loop OFF');
                });
            }
            if (addTrackBtn && newTrackModal) {
                addTrackBtn.addEventListener('click', () => newTrackModal.classList.remove('hidden'));
            }
            if (closeNewTrackModalBtn && newTrackModal) {
                closeNewTrackModalBtn.addEventListener('click', () => newTrackModal.classList.add('hidden'));
            }
            if (newVoiceTrackBtn && newTrackModal) {
                newVoiceTrackBtn.addEventListener('click', () => {
                    newTrackModal.classList.add('hidden');
                    dawCreateArmedVoiceTrack();
                });
            }
            if (importAudioTrackBtn && newTrackModal && audioUploadInput) {
                importAudioTrackBtn.addEventListener('click', () => {
                    newTrackModal.classList.add('hidden');
                    audioUploadInput.click();
                });
            }
            if (audioUploadInput) {
                audioUploadInput.addEventListener('change', (ev) => {
                    if (ev.target.files && ev.target.files.length > 0) {
                        dawLoadAudioFiles(ev.target.files);
                    }
                    audioUploadInput.value = '';
                });
            }

            // Count-In Dropdown
            countInToggleBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                countInMenu.classList.toggle('hidden');
            });
            countInMenu.querySelectorAll('button[data-countin-bars]').forEach(btn => {
                btn.addEventListener('click', () => {
                    countInBars = parseInt(btn.getAttribute('data-countin-bars'), 10) || 0;
                    countInBtnLabel.textContent = countInBars === 0 ? 'Count-In: Off' : `Count-In: ${countInBars} bar${countInBars > 1 ? 's' : ''}`;
                    countInMenu.querySelectorAll('.countin-check').forEach((chk, i) => {
                        chk.classList.toggle('hidden', i !== countInBars);
                    });
                    countInMenu.classList.add('hidden');
                    showToast(countInBars === 0 ? 'Count-In: Off' : `Count-In: ${countInBars} bar${countInBars > 1 ? 's' : ''}`);
                });
            });
            document.addEventListener('click', (e) => {
                if (!countInMenu.contains(e.target) && !countInToggleBtn.contains(e.target)) {
                    countInMenu.classList.add('hidden');
                }
            });

            // Time Signature Modal
            timeSigBtn.addEventListener('click', () => {
                tempBeatsPerBar = beatsPerBar;
                tempNoteValue = noteValue;
                tsBeatsValDisplay.textContent = String(tempBeatsPerBar);
                tsNoteValDisplay.textContent = String(tempNoteValue);
                timeSigModal.classList.remove('hidden');
            });
            tsBeatsMinusBtn.addEventListener('click', () => {
                tempBeatsPerBar = Math.max(1, tempBeatsPerBar - 1);
                tsBeatsValDisplay.textContent = String(tempBeatsPerBar);
            });
            tsBeatsPlusBtn.addEventListener('click', () => {
                tempBeatsPerBar = Math.min(12, tempBeatsPerBar + 1);
                tsBeatsValDisplay.textContent = String(tempBeatsPerBar);
            });
            tsNoteMinusBtn.addEventListener('click', () => {
                const idx = VALID_NOTE_VALUES.indexOf(tempNoteValue);
                tempNoteValue = VALID_NOTE_VALUES[Math.max(0, idx - 1)];
                tsNoteValDisplay.textContent = String(tempNoteValue);
            });
            tsNotePlusBtn.addEventListener('click', () => {
                const idx = VALID_NOTE_VALUES.indexOf(tempNoteValue);
                tempNoteValue = VALID_NOTE_VALUES[Math.min(VALID_NOTE_VALUES.length - 1, idx + 1)];
                tsNoteValDisplay.textContent = String(tempNoteValue);
            });
            tsCancelBtn.addEventListener('click', () => timeSigModal.classList.add('hidden'));
            tsOkBtn.addEventListener('click', () => {
                beatsPerBar = tempBeatsPerBar;
                noteValue = tempNoteValue;
                timeSigBtnLabel.textContent = `${beatsPerBar}/${noteValue}`;
                timeSigModal.classList.add('hidden');
                showToast(`Time Signature set to ${beatsPerBar}/${noteValue}`);
            });

            // Audio Settings Modal
            openAudioSettingsBtn.addEventListener('click', async () => {
                audioSettingsModal.classList.remove('hidden');
                await populateMicDevicesList();
                updateTrackModePill();
            });
            closeAudioSettingsBtn.addEventListener('click', () => audioSettingsModal.classList.add('hidden'));
            refreshMicDevicesBtn.addEventListener('click', async () => {
                await acquireMicStreamIfNeeded();
                await populateMicDevicesList();
                showToast('Microphone list refreshed');
            });
            flAudioDriverSelect.addEventListener('change', () => { flState.driver = flAudioDriverSelect.value; updateTrackModePill(); });
            flMicDeviceSelect.addEventListener('change', async () => {
                flState.micDeviceId = flMicDeviceSelect.value;
                releaseMicStream();
                if (isLiveMonitoringEnabled()) {
                    await acquireMicStreamIfNeeded();
                    startLivePeakMeterLoop();
                }
                showToast('Microphone input updated');
            });
            flBufferLengthSelect.addEventListener('change', () => { flState.bufferSamples = parseInt(flBufferLengthSelect.value, 10) || 256; updateTrackModePill(); });
            flSampleRateSelect.addEventListener('change', async () => {
                flState.sampleRate = parseInt(flSampleRateSelect.value, 10) || 48000;
                updateTrackModePill();
                if (micStream) {
                    await acquireMicStreamIfNeeded();
                    startLivePeakMeterLoop();
                }
                showToast(`Sample rate set to ${flState.sampleRate} Hz`);
            });
            flMixBufferSwitchToggle.addEventListener('change', () => { flState.mixInBufferSwitch = flMixBufferSwitchToggle.checked; updateTrackModePill(); });
            flTripleBufferToggle.addEventListener('change', () => { flState.tripleBuffer = flTripleBufferToggle.checked; updateTrackModePill(); });
            flPlaybackTrackingSelect.addEventListener('change', () => { flState.playbackTracking = flPlaybackTrackingSelect.value; updateTrackModePill(); });
            flPlaybackOffsetSlider.addEventListener('input', () => {
                flState.playbackOffsetPct = parseInt(flPlaybackOffsetSlider.value, 10) || 0;
                flPlaybackOffsetLbl.textContent = `${flState.playbackOffsetPct >= 0 ? '+' : ''}${flState.playbackOffsetPct}%`;
                updateLatencySvgAndReadout();
            });

            // Recording Setup Modal
            openRecSetupBtn.addEventListener('click', async () => {
                recSetupModal.classList.remove('hidden');
                const ok = await acquireMicStreamIfNeeded();
                if (ok) startLivePeakMeterLoop();
                syncLiveMonitorGain();
            });
            closeRecSetupBtn.addEventListener('click', () => {
                recSetupModal.classList.add('hidden');
                if (!isRecording && !isLiveMonitoringEnabled()) {
                    releaseMicStream();
                }
            });
            flAudioTrackSelect.addEventListener('change', () => { flState.audioTrack = flAudioTrackSelect.value; updateTrackModePill(); });
            flInputSourceSelect.addEventListener('change', () => { flState.inputSource = flInputSourceSelect.value; updateTrackModePill(); });
            flRecLocationSelect.addEventListener('change', async () => {
                flState.recLocation = flRecLocationSelect.value;
                if (micStream) {
                    await acquireMicStreamIfNeeded();
                    startLivePeakMeterLoop();
                }
                showToast(`Recording Location: ${flState.recLocation}`);
            });
            flMonitorModeSelect.addEventListener('change', async () => {
                flState.monitorMode = flMonitorModeSelect.value;
                if (isLiveMonitoringEnabled()) {
                    // Automatically activate Pro Voice Cleaner whenever microphone monitoring is switched ON
                    voiceCleanerState.enabled = true;
                    const ok = await acquireMicStreamIfNeeded();
                    if (ok) startLivePeakMeterLoop();
                    if (vcStatusReadout) {
                        vcStatusReadout.textContent = `✨ Pro Voice Cleaner AUTO-ACTIVE with Live Monitoring (Edison ${voiceCleanerState.noisePct}% • HP ${voiceCleanerState.hpFreqHz}Hz • Room ${voiceCleanerState.roomCleanPct}%)`;
                    }
                    showToast(`Monitor ON • ✨ Pro Voice Cleaner Auto-Activated`);
                } else {
                    syncLiveMonitorGain();
                    if (!isRecording && (!recSetupModal || recSetupModal.classList.contains('hidden'))) {
                        releaseMicStream();
                    }
                    showToast(`Monitor External Input: ${flState.monitorMode}`);
                }
                syncLiveMonitorGain();
                syncAllActiveDspChains();
            });
            flMonitorOutputModeSelect.addEventListener('change', async () => {
                flState.monitorOutputMode = flMonitorOutputModeSelect.value;
                if (isLiveMonitoringEnabled()) {
                    const ok = await acquireMicStreamIfNeeded();
                    if (ok) startLivePeakMeterLoop();
                }
                syncLiveMonitorGain();
                syncAllActiveDspChains();
                showToast(flState.monitorOutputMode === 'speaker'
                    ? 'Phone Speaker Zero-Echo Safe Mode Active'
                    : 'Headphones Full Raw Studio Mode');
            });
            if (flMonitorVolSlider) {
                flMonitorVolSlider.addEventListener('input', () => {
                    const pct = parseInt(flMonitorVolSlider.value, 10) || 0;
                    flState.monitorVolume = pct / 100;
                    if (flMonitorVolLbl) flMonitorVolLbl.textContent = `${pct}%`;
                    syncLiveMonitorGain();
                });
            }
            flProjectBpmInput.addEventListener('change', () => {
                const bpm = Math.max(60, Math.min(200, parseInt(flProjectBpmInput.value, 10) || 96));
                flState.tempoBpm = bpm;
                flProjectBpmInput.value = String(bpm);
                updateLatencySvgAndReadout();
                showToast(`Project Tempo: ${bpm} BPM`);
            });
            flSongKeySelect.addEventListener('change', () => {
                flState.songKey = flSongKeySelect.value;
                vocalChain.pitcher.key = flState.songKey;
                if (vcPitcherKey) vcPitcherKey.value = flState.songKey;
                showToast(`Song Key synced to ${flState.songKey}`);
            });

            // Sounds (Inside / Outside / Both) Exclusive & Combined Switches
            if (flRecordBothSoundToggle) {
                flRecordBothSoundToggle.addEventListener('change', () => {
                    if (flRecordBothSoundToggle.checked) {
                        flState.recordDeviceSound = true;
                        flState.recordMicSound = true;
                        showToast('Record Both: ON (Inside + Outside)');
                    } else {
                        flState.recordDeviceSound = false;
                        flState.recordMicSound = true;
                        showToast('Outside Mic Only');
                    }
                    updateRecordSoundsModeUI();
                });
            }
            if (flRecordDeviceSoundToggle) {
                flRecordDeviceSoundToggle.addEventListener('change', () => {
                    if (flRecordDeviceSoundToggle.checked) {
                        flState.recordDeviceSound = true;
                        flState.recordMicSound = false;
                        showToast('Record Device Sound Only (Outside Mic OFF)');
                    } else {
                        flState.recordDeviceSound = false;
                        showToast('Record Device Sound: OFF');
                    }
                    updateRecordSoundsModeUI();
                });
            }
            if (flRecordMicSoundToggle) {
                flRecordMicSoundToggle.addEventListener('change', () => {
                    if (flRecordMicSoundToggle.checked) {
                        flState.recordMicSound = true;
                        flState.recordDeviceSound = false;
                        showToast('Record Microphone Sound Only (Device Sound OFF)');
                    } else {
                        flState.recordMicSound = false;
                        showToast('Record Microphone Sound: OFF');
                    }
                    updateRecordSoundsModeUI();
                });
            }

            flArmDiskToggle.addEventListener('change', async () => {
                flState.armDisk = flArmDiskToggle.checked;
                if (isLiveMonitoringEnabled()) {
                    voiceCleanerState.enabled = true;
                    const ok = await acquireMicStreamIfNeeded();
                    if (ok) startLivePeakMeterLoop();
                }
                syncLiveMonitorGain();
                syncAllActiveDspChains();
            });
            flInputGainSlider.addEventListener('input', () => {
                const pct = parseInt(flInputGainSlider.value, 10) || 100;
                flState.inputGainScale = pct / 100;
                flInputGainLbl.textContent = `${pct}%`;
                syncLiveMonitorGain();
            });
            flOverlapModeSelect.addEventListener('change', () => { flState.overlapMode = flOverlapModeSelect.value; });
            flDeclickModeSelect.addEventListener('change', () => { flState.declickMode = flDeclickModeSelect.value; });

            flNormalizeTakeBtn.addEventListener('click', () => {
                const target = timelineRegions.find(r => r.id === selectedRegionId) || timelineRegions[timelineRegions.length - 1];
                if (!target || !target.pcmData || target.pcmData.length < 32) {
                    showToast('Record a take first to normalize');
                    return;
                }
                pushHistorySnapshot();
                let peak = 0;
                for (let i = 0; i < target.pcmData.length; i++) {
                    const a = Math.abs(target.pcmData[i]);
                    if (a > peak) peak = a;
                }
                if (peak > 0.001) {
                    const scale = 0.92 / peak;
                    const normOut = new Float32Array(target.pcmData.length);
                    for (let i = 0; i < target.pcmData.length; i++) {
                        normOut[i] = Math.max(-0.98, Math.min(0.98, target.pcmData[i] * scale));
                    }
                    target.pcmData = normOut;
                    target.rawPcmData = new Float32Array(target.pcmData);
                    target.visualPcm = buildVisualPcmBuffer(target.pcmData);
                    target._audioBuffer = null;
                    drawTimeline();
                    renderTakesDashboard();
                    showToast(`Normalized ${target.label} to -0.7 dBFS`);
                }
            });

            flExportWavBtn.addEventListener('click', () => {
                if (timelineRegions.length === 0) {
                    showToast('Record a take first to export WAV');
                    return;
                }
                const sr = timelineRegions[0].sampleRate || DEFAULT_SAMPLE_RATE;
                const totalSec = getMaxTimelineEnd();
                const mix = new Float32Array(Math.max(1, Math.ceil(totalSec * sr)));
                for (let i = 0; i < timelineRegions.length; i++) {
                    const r = timelineRegions[i];
                    if (r.muted) continue;
                    const off = Math.floor(r.startTime * sr);
                    for (let j = 0; j < r.pcmData.length && off + j < mix.length; j++) {
                        mix[off + j] = Math.max(-1, Math.min(1, mix[off + j] + r.pcmData[j]));
                    }
                }
                const blob = encodePcmToWavBlob(mix, sr);
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `pure_voice_take_${Date.now()}.wav`;
                a.click();
                setTimeout(() => URL.revokeObjectURL(url), 2000);
                showToast('Exported WAV cleanly');
            });

            // Vocal Chain Modal & Presets
            openVocalChainBtn.addEventListener('click', () => {
                vocalChainModal.classList.remove('hidden');
                updateVocalChainSvgGenerators();
            });
            closeVocalChainBtn.addEventListener('click', () => vocalChainModal.classList.add('hidden'));

            function applyVocalChainPreset(presetName) {
                if (presetName === 'bypass') {
                    vocalChain.pitcher.on = false;
                    vocalChain.eq.on = false;
                    vocalChain.comp.on = false;
                    vocalChain.reverb.on = false;
                    vocalChain.delay.on = false;
                } else if (presetName === 'beginner' || presetName === 'trap') {
                    vocalChain.pitcher = { on: true, key: flState.songKey, scale: 'Minor', speed: 'Fast' };
                    vocalChain.eq = { on: true, hp: 110, mud: -4.5, air: 4.5 };
                    vocalChain.comp = { on: true, thresh: -18, ratio: 4.5, gain: 3.5 };
                    vocalChain.reverb = { on: true, wet: 20, tone: 4200 };
                    vocalChain.delay = { on: true, wet: 16, time: 310, feed: 28 };
                } else if (presetName === 'rnb') {
                    vocalChain.pitcher = { on: true, key: flState.songKey, scale: 'Major', speed: 'Medium' };
                    vocalChain.eq = { on: true, hp: 95, mud: -3.5, air: 5.0 };
                    vocalChain.comp = { on: true, thresh: -16, ratio: 3.5, gain: 3.0 };
                    vocalChain.reverb = { on: true, wet: 30, tone: 3600 };
                    vocalChain.delay = { on: true, wet: 20, time: 380, feed: 34 };
                } else if (presetName === 'pop') {
                    vocalChain.pitcher = { on: true, key: flState.songKey, scale: 'Major', speed: 'Medium' };
                    vocalChain.eq = { on: true, hp: 115, mud: -4.0, air: 6.0 };
                    vocalChain.comp = { on: true, thresh: -17, ratio: 4.0, gain: 3.5 };
                    vocalChain.reverb = { on: true, wet: 24, tone: 5200 };
                    vocalChain.delay = { on: true, wet: 14, time: 280, feed: 24 };
                } else if (presetName === 'warm') {
                    vocalChain.pitcher = { on: false, key: flState.songKey, scale: 'Major', speed: 'Slow' };
                    vocalChain.eq = { on: true, hp: 85, mud: -2.5, air: 2.0 };
                    vocalChain.comp = { on: true, thresh: -15, ratio: 3.0, gain: 2.5 };
                    vocalChain.reverb = { on: true, wet: 14, tone: 3200 };
                    vocalChain.delay = { on: false, wet: 10, time: 300, feed: 20 };
                }

                vcPitcherToggle.checked = vocalChain.pitcher.on;
                vcPitcherKey.value = vocalChain.pitcher.key;
                vcPitcherScale.value = vocalChain.pitcher.scale;
                vcPitcherSpeed.value = vocalChain.pitcher.speed;

                vcEqToggle.checked = vocalChain.eq.on;
                vcEqHpSlider.value = String(vocalChain.eq.hp);
                vcEqHpLbl.textContent = `${vocalChain.eq.hp}Hz`;
                vcEqMudSlider.value = String(vocalChain.eq.mud);
                vcEqMudLbl.textContent = `${vocalChain.eq.mud}dB`;
                vcEqAirSlider.value = String(vocalChain.eq.air);
                vcEqAirLbl.textContent = `+${vocalChain.eq.air}dB`;

                vcCompToggle.checked = vocalChain.comp.on;
                vcCompThreshSlider.value = String(vocalChain.comp.thresh);
                vcCompThreshLbl.textContent = `${vocalChain.comp.thresh}dB`;
                vcCompRatioSlider.value = String(vocalChain.comp.ratio);
                vcCompRatioLbl.textContent = `${vocalChain.comp.ratio.toFixed(1)}:1`;
                vcCompGainSlider.value = String(vocalChain.comp.gain);
                vcCompGainLbl.textContent = `+${vocalChain.comp.gain}dB`;

                vcRevToggle.checked = vocalChain.reverb.on;
                vcRevWetSlider.value = String(vocalChain.reverb.wet);
                vcRevWetLbl.textContent = `${vocalChain.reverb.wet}%`;
                vcRevToneSlider.value = String(vocalChain.reverb.tone);
                vcRevToneLbl.textContent = `${vocalChain.reverb.tone}Hz`;

                vcDlyToggle.checked = vocalChain.delay.on;
                vcDlyWetSlider.value = String(vocalChain.delay.wet);
                vcDlyWetLbl.textContent = `${vocalChain.delay.wet}%`;
                vcDlyTimeSlider.value = String(vocalChain.delay.time);
                vcDlyTimeLbl.textContent = `${vocalChain.delay.time}ms`;
                vcDlyFeedSlider.value = String(vocalChain.delay.feed);
                vcDlyFeedLbl.textContent = `${vocalChain.delay.feed}%`;

                syncAllActiveDspChains();
            }

            flLoadBeginnerChainBtn.addEventListener('click', () => {
                applyVocalChainPreset('beginner');
                showToast('Beginner Vocal Chain Enabled');
            });
            flBypassChainBtn.addEventListener('click', () => {
                applyVocalChainPreset('bypass');
                showToast('All Vocal Chain Slots Bypassed');
            });
            vocalChainModal.querySelectorAll('button[data-fl25-preset]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const p = btn.getAttribute('data-fl25-preset');
                    applyVocalChainPreset(p);
                    showToast(`Loaded FL 25 Preset: ${btn.textContent.trim()}`);
                });
            });

            vcPitcherToggle.addEventListener('change', () => { vocalChain.pitcher.on = vcPitcherToggle.checked; syncAllActiveDspChains(); });
            vcPitcherKey.addEventListener('change', () => { vocalChain.pitcher.key = vcPitcherKey.value; flState.songKey = vcPitcherKey.value; flSongKeySelect.value = flState.songKey; syncAllActiveDspChains(); });
            vcPitcherScale.addEventListener('change', () => { vocalChain.pitcher.scale = vcPitcherScale.value; syncAllActiveDspChains(); });
            vcPitcherSpeed.addEventListener('change', () => { vocalChain.pitcher.speed = vcPitcherSpeed.value; syncAllActiveDspChains(); });

            vcEqToggle.addEventListener('change', () => { vocalChain.eq.on = vcEqToggle.checked; syncAllActiveDspChains(); });
            vcEqHpSlider.addEventListener('input', () => { vocalChain.eq.hp = parseInt(vcEqHpSlider.value, 10); vcEqHpLbl.textContent = `${vocalChain.eq.hp}Hz`; syncAllActiveDspChains(); });
            vcEqMudSlider.addEventListener('input', () => { vocalChain.eq.mud = parseFloat(vcEqMudSlider.value); vcEqMudLbl.textContent = `${vocalChain.eq.mud}dB`; syncAllActiveDspChains(); });
            vcEqAirSlider.addEventListener('input', () => { vocalChain.eq.air = parseFloat(vcEqAirSlider.value); vcEqAirLbl.textContent = `+${vocalChain.eq.air}dB`; syncAllActiveDspChains(); });

            vcCompToggle.addEventListener('change', () => { vocalChain.comp.on = vcCompToggle.checked; syncAllActiveDspChains(); });
            vcCompThreshSlider.addEventListener('input', () => { vocalChain.comp.thresh = parseInt(vcCompThreshSlider.value, 10); vcCompThreshLbl.textContent = `${vocalChain.comp.thresh}dB`; syncAllActiveDspChains(); });
            vcCompRatioSlider.addEventListener('input', () => { vocalChain.comp.ratio = parseFloat(vcCompRatioSlider.value); vcCompRatioLbl.textContent = `${vocalChain.comp.ratio.toFixed(1)}:1`; syncAllActiveDspChains(); });
            vcCompGainSlider.addEventListener('input', () => { vocalChain.comp.gain = parseFloat(vcCompGainSlider.value); vcCompGainLbl.textContent = `+${vocalChain.comp.gain}dB`; syncAllActiveDspChains(); });

            vcRevToggle.addEventListener('change', () => { vocalChain.reverb.on = vcRevToggle.checked; syncAllActiveDspChains(); });
            vcRevWetSlider.addEventListener('input', () => { vocalChain.reverb.wet = parseInt(vcRevWetSlider.value, 10); vcRevWetLbl.textContent = `${vocalChain.reverb.wet}%`; syncAllActiveDspChains(); });
            vcRevToneSlider.addEventListener('input', () => { vocalChain.reverb.tone = parseInt(vcRevToneSlider.value, 10); vcRevToneLbl.textContent = `${vocalChain.reverb.tone}Hz`; syncAllActiveDspChains(); });

            vcDlyToggle.addEventListener('change', () => { vocalChain.delay.on = vcDlyToggle.checked; syncAllActiveDspChains(); });
            vcDlyWetSlider.addEventListener('input', () => { vocalChain.delay.wet = parseInt(vcDlyWetSlider.value, 10); vcDlyWetLbl.textContent = `${vocalChain.delay.wet}%`; syncAllActiveDspChains(); });
            vcDlyTimeSlider.addEventListener('input', () => { vocalChain.delay.time = parseInt(vcDlyTimeSlider.value, 10); vcDlyTimeLbl.textContent = `${vocalChain.delay.time}ms`; syncAllActiveDspChains(); });
            vcDlyFeedSlider.addEventListener('input', () => { vocalChain.delay.feed = parseInt(vcDlyFeedSlider.value, 10); vcDlyFeedLbl.textContent = `${vocalChain.delay.feed}%`; syncAllActiveDspChains(); });

            // Unified Fruity Limiter Modal
            openFruityLimiterBtn.addEventListener('click', () => {
                fruityLimiterModal.classList.remove('hidden');
                setTimeout(drawFruityLimiterGraph, 20);
            });
            closeFruityLimiterBtn.addEventListener('click', () => fruityLimiterModal.classList.add('hidden'));
            flLimMasterToggle.addEventListener('change', () => {
                fruityLimiter.on = flLimMasterToggle.checked;
                updateFruityLimiterDerivedParams('linked');
            });
            flLimMasterAmountSlider.addEventListener('input', () => {
                fruityLimiter.masterPct = parseInt(flLimMasterAmountSlider.value, 10) || 0;
                if (fruityLimiter.masterPct > 0 && !fruityLimiter.on) fruityLimiter.on = true;
                updateFruityLimiterDerivedParams('master');
            });
            flLimLoudSlider.addEventListener('input', () => {
                fruityLimiter.loudPct = parseInt(flLimLoudSlider.value, 10) || 0;
                if (fruityLimiter.loudPct > 0 && !fruityLimiter.on) fruityLimiter.on = true;
                updateFruityLimiterDerivedParams('linked');
            });
            flLimQuietSlider.addEventListener('input', () => {
                fruityLimiter.quietPct = parseInt(flLimQuietSlider.value, 10) || 0;
                if (fruityLimiter.quietPct > 0 && !fruityLimiter.on) fruityLimiter.on = true;
                updateFruityLimiterDerivedParams('linked');
            });
            flLimResetBtn.addEventListener('click', () => {
                fruityLimiter.on = false;
                fruityLimiter.masterPct = 0;
                fruityLimiter.loudPct = 0;
                fruityLimiter.quietPct = 0;
                updateFruityLimiterDerivedParams('master');
                showToast('Fruity Limiter reset');
            });
            flLimApplyTakeBtn.addEventListener('click', () => {
                const target = timelineRegions.find(r => r.id === selectedRegionId) || timelineRegions[timelineRegions.length - 1];
                if (!target || !target.pcmData || target.pcmData.length < 64) {
                    showToast('Record a take first to apply Fruity Limiter');
                    return;
                }
                pushHistorySnapshot();
                const processed = applyFruityLimiterToPcm(target.pcmData, target.sampleRate || DEFAULT_SAMPLE_RATE);
                target.pcmData = processed;
                target.rawPcmData = new Float32Array(processed);
                target.visualPcm = buildVisualPcmBuffer(processed);
                target._audioBuffer = null;
                drawTimeline();
                renderTakesDashboard();
                showToast(`Applied Fruity Limiter to ${target.label} (Undo ready)`);
            });

            // Latency Fix Modal (CDAFj03ZdHk — 48kHz Fix + Non-Destructive Real-Time Soundwave Alignment)
            function syncSelectedTakeLatencyLive() {
                if (timelineRegions.length === 0) return;
                const target = timelineRegions.find(r => r.id === selectedRegionId) || timelineRegions[timelineRegions.length - 1];
                if (!target) return;
                const compMs = computeEffectiveLatencyCompMs();
                applyLatencyOffsetToRegion(target, compMs);
                drawTimeline();
                renderTakesDashboard();
                if (isPlaying) startPlayback(playheadTime);
            }

            openLatencyFixBtn.addEventListener('click', () => {
                latencyFixModal.classList.remove('hidden');
                latencyState.lastAppliedSliderMs = latencyState.manualOffsetMs;
                updateLatencySvgAndReadout();
            });
            closeLatencyFixBtn.addEventListener('click', () => latencyFixModal.classList.add('hidden'));
            latDiskCompToggle.addEventListener('change', () => {
                latencyState.diskComp = latDiskCompToggle.checked;
                updateLatencySvgAndReadout();
                syncSelectedTakeLatencyLive();
            });
            latAutoPdcToggle.addEventListener('change', () => {
                latencyState.autoPdc = latAutoPdcToggle.checked;
                updateLatencySvgAndReadout();
                syncSelectedTakeLatencyLive();
            });
            latCompAutoToggle.addEventListener('change', () => { latencyState.compAutomations = latCompAutoToggle.checked; updateLatencySvgAndReadout(); });
            latSwitch48kBtn.addEventListener('click', async () => {
                flState.sampleRate = 48000;
                if (flSampleRateSelect) flSampleRateSelect.value = '48000';
                updateTrackModePill();
                if (micStream) {
                    await acquireMicStreamIfNeeded();
                    startLivePeakMeterLoop();
                }
                showToast('Project Sample Rate locked to 48000 Hz (Latency Fix)');
            });
            latAdjustPosToggle.addEventListener('change', () => {
                latencyState.adjustPos = latAdjustPosToggle.checked;
                updateLatencySvgAndReadout();
                syncSelectedTakeLatencyLive();
            });
            latUnitSelect.addEventListener('change', () => { latencyState.unit = latUnitSelect.value; updateLatencySvgAndReadout(); });
            latManualSlider.addEventListener('input', () => {
                const nextMs = parseInt(latManualSlider.value, 10) || 0;
                latencyState.manualOffsetMs = nextMs;
                latencyState.lastAppliedSliderMs = nextMs;
                updateLatencySvgAndReadout();
                if (latencyState.adjustPos) {
                    syncSelectedTakeLatencyLive();
                }
            });
            latResetManualBtn.addEventListener('click', () => {
                latencyState.manualOffsetMs = 0;
                latencyState.lastAppliedSliderMs = 0;
                latManualSlider.value = '0';
                updateLatencySvgAndReadout();
                syncSelectedTakeLatencyLive();
                showToast('Manual latency reset to 0.0 ms');
            });
            latAlignTakeBtn.addEventListener('click', () => {
                const target = timelineRegions.find(r => r.id === selectedRegionId) || timelineRegions[timelineRegions.length - 1];
                if (!target) {
                    showToast('Record a take first to align');
                    return;
                }
                const compMs = computeEffectiveLatencyCompMs();
                pushHistorySnapshot();
                applyLatencyOffsetToRegion(target, compMs);
                timelineRegions.sort((a, b) => a.startTime - b.startTime);
                drawTimeline();
                renderTakesDashboard();
                if (isPlaying) startPlayback(playheadTime);
                showToast(`Aligned ${target.label} (${compMs >= 0 ? '-' : '+'}${Math.abs(compMs).toFixed(1)} ms)`);
            });

            // OBS Pro Mic Filters Modal Bindings (7H1r1fC_HMY — Cpaws Music)
            if (openObsMicBtn) {
                openObsMicBtn.addEventListener('click', async () => {
                    obsMicModal.classList.remove('hidden');
                    updateObsMicSvgGenerators();
                    const ok = await acquireMicStreamIfNeeded(false);
                    if (ok) startLivePeakMeterLoop();
                });
            }
            if (closeObsMicBtn) {
                closeObsMicBtn.addEventListener('click', () => {
                    obsMicModal.classList.add('hidden');
                    if (!isRecording && !isLiveMonitoringEnabled() && (!recSetupModal || recSetupModal.classList.contains('hidden'))) {
                        releaseMicStream();
                    }
                });
            }
            function syncObsControlsFromState() {
                if (obsNsToggle) obsNsToggle.checked = obsMicFilters.ns.on;
                if (obsNsMethodSelect) obsNsMethodSelect.value = obsMicFilters.ns.method;
                if (obsNsLevelSlider) obsNsLevelSlider.value = String(obsMicFilters.ns.levelDb);
                if (obsNsLevelLbl) obsNsLevelLbl.textContent = `${obsMicFilters.ns.levelDb} dB`;

                if (obsGateToggle) obsGateToggle.checked = obsMicFilters.gate.on;
                if (obsGateCloseSlider) obsGateCloseSlider.value = String(obsMicFilters.gate.closeDb);
                if (obsGateCloseLbl) obsGateCloseLbl.textContent = `${obsMicFilters.gate.closeDb} dB`;
                if (obsGateOpenSlider) obsGateOpenSlider.value = String(obsMicFilters.gate.openDb);
                if (obsGateOpenLbl) obsGateOpenLbl.textContent = `${obsMicFilters.gate.openDb} dB`;
                if (obsGateAtkSlider) obsGateAtkSlider.value = String(obsMicFilters.gate.attackMs);
                if (obsGateAtkLbl) obsGateAtkLbl.textContent = `${obsMicFilters.gate.attackMs}ms`;
                if (obsGateHoldSlider) obsGateHoldSlider.value = String(obsMicFilters.gate.holdMs);
                if (obsGateHoldLbl) obsGateHoldLbl.textContent = `${obsMicFilters.gate.holdMs}ms`;
                if (obsGateRelSlider) obsGateRelSlider.value = String(obsMicFilters.gate.releaseMs);
                if (obsGateRelLbl) obsGateRelLbl.textContent = `${obsMicFilters.gate.releaseMs}ms`;

                if (obsEqToggle) obsEqToggle.checked = obsMicFilters.eq.on;
                if (obsEqB1Slider) obsEqB1Slider.value = String(obsMicFilters.eq.b1);
                if (obsEqB1Lbl) obsEqB1Lbl.textContent = `${obsMicFilters.eq.b1 >= 0 ? '+' : ''}${obsMicFilters.eq.b1.toFixed(1)}dB`;
                if (obsEqB2Slider) obsEqB2Slider.value = String(obsMicFilters.eq.b2);
                if (obsEqB2Lbl) obsEqB2Lbl.textContent = `${obsMicFilters.eq.b2 >= 0 ? '+' : ''}${obsMicFilters.eq.b2.toFixed(1)}dB`;
                if (obsEqB3Slider) obsEqB3Slider.value = String(obsMicFilters.eq.b3);
                if (obsEqB3Lbl) obsEqB3Lbl.textContent = `${obsMicFilters.eq.b3 >= 0 ? '+' : ''}${obsMicFilters.eq.b3.toFixed(1)}dB`;
                if (obsEqB4Slider) obsEqB4Slider.value = String(obsMicFilters.eq.b4);
                if (obsEqB4Lbl) obsEqB4Lbl.textContent = `${obsMicFilters.eq.b4 >= 0 ? '+' : ''}${obsMicFilters.eq.b4.toFixed(1)}dB`;

                if (obsCompToggle) obsCompToggle.checked = obsMicFilters.comp.on;
                if (obsCompRatioSlider) obsCompRatioSlider.value = String(obsMicFilters.comp.ratio);
                if (obsCompRatioLbl) obsCompRatioLbl.textContent = `${obsMicFilters.comp.ratio.toFixed(1)}:1`;
                if (obsCompThresSlider) obsCompThresSlider.value = String(obsMicFilters.comp.thresDb);
                if (obsCompThresLbl) obsCompThresLbl.textContent = `${obsMicFilters.comp.thresDb}dB`;
                if (obsCompGainSlider) obsCompGainSlider.value = String(obsMicFilters.comp.gainDb);
                if (obsCompGainLbl) obsCompGainLbl.textContent = `+${obsMicFilters.comp.gainDb.toFixed(1)}dB`;
                if (obsCompAtkSlider) obsCompAtkSlider.value = String(obsMicFilters.comp.attackMs);
                if (obsCompAtkLbl) obsCompAtkLbl.textContent = `${obsMicFilters.comp.attackMs} ms`;
                if (obsCompRelSlider) obsCompRelSlider.value = String(obsMicFilters.comp.releaseMs);
                if (obsCompRelLbl) obsCompRelLbl.textContent = `${obsMicFilters.comp.releaseMs} ms`;

                if (obsGainToggle) obsGainToggle.checked = obsMicFilters.gain.on;
                if (obsGainDbSlider) obsGainDbSlider.value = String(obsMicFilters.gain.db);
                if (obsGainDbLbl) obsGainDbLbl.textContent = `${obsMicFilters.gain.db >= 0 ? '+' : ''}${obsMicFilters.gain.db.toFixed(1)} dB`;

                if (obsLimToggle) obsLimToggle.checked = obsMicFilters.limiter.on;
                if (obsLimThresSlider) obsLimThresSlider.value = String(obsMicFilters.limiter.thresDb);
                if (obsLimThresLbl) obsLimThresLbl.textContent = `${obsMicFilters.limiter.thresDb.toFixed(1)} dB`;
                syncAllActiveDspChains();
            }

            if (obsApplyProPresetBtn) {
                obsApplyProPresetBtn.addEventListener('click', () => {
                    obsMicFilters.ns = { on: true, method: 'RNNoise', levelDb: -30 };
                    obsMicFilters.gate = { on: true, closeDb: -32, openDb: -26, attackMs: 25, holdMs: 200, releaseMs: 150 };
                    obsMicFilters.eq = { on: true, b1: 3.0, b2: -3.0, b3: 2.5, b4: 3.0 };
                    obsMicFilters.comp = { on: true, ratio: 4.0, thresDb: -18, gainDb: 3.0, attackMs: 6, releaseMs: 60 };
                    obsMicFilters.gain = { on: true, db: 2.0 };
                    obsMicFilters.limiter = { on: true, thresDb: -3.0, releaseMs: 60 };
                    syncObsControlsFromState();
                    showToast('Applied Cpaws OBS Pro Mic Preset (All 6 Filters Active)');
                });
            }
            if (obsBypassAllBtn) {
                obsBypassAllBtn.addEventListener('click', () => {
                    obsMicFilters.ns.on = false;
                    obsMicFilters.gate.on = false;
                    obsMicFilters.eq.on = false;
                    obsMicFilters.comp.on = false;
                    obsMicFilters.gain.on = false;
                    obsMicFilters.limiter.on = false;
                    syncObsControlsFromState();
                    showToast('All OBS Pro Mic Filters Bypassed');
                });
            }
            if (obsBakeTakeBtn) {
                obsBakeTakeBtn.addEventListener('click', () => {
                    const target = timelineRegions.find(r => r.id === selectedRegionId) || timelineRegions[timelineRegions.length - 1];
                    if (!target || !target.pcmData || target.pcmData.length < 64) {
                        showToast('Record a take first to apply OBS Pro Mic Chain');
                        return;
                    }
                    pushHistorySnapshot();
                    const processed = applyObsChainToPcmOffline(target.pcmData, target.sampleRate || DEFAULT_SAMPLE_RATE);
                    target.pcmData = processed;
                    target.rawPcmData = new Float32Array(processed);
                    target.visualPcm = buildVisualPcmBuffer(processed);
                    target._audioBuffer = null;
                    drawTimeline();
                    renderTakesDashboard();
                    showToast(`Applied OBS Pro Mic Chain to ${target.label} (Undo ready)`);
                });
            }
            if (obsExportSvgBtn) {
                obsExportSvgBtn.addEventListener('click', () => {
                    const svgEl = document.getElementById('obsSvgReaEq');
                    if (!svgEl) return;
                    const xml = new XMLSerializer().serializeToString(svgEl);
                    const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `obs_reaeq_curve_${Date.now()}.svg`;
                    a.click();
                    setTimeout(() => URL.revokeObjectURL(url), 2000);
                    showToast('Exported ReaEQ SVG curve');
                });
            }

            if (obsNsToggle) obsNsToggle.addEventListener('change', () => { obsMicFilters.ns.on = obsNsToggle.checked; syncAllActiveDspChains(); });
            if (obsNsMethodSelect) obsNsMethodSelect.addEventListener('change', () => { obsMicFilters.ns.method = obsNsMethodSelect.value; syncAllActiveDspChains(); });
            if (obsNsLevelSlider) obsNsLevelSlider.addEventListener('input', () => { obsMicFilters.ns.levelDb = parseInt(obsNsLevelSlider.value, 10); obsNsLevelLbl.textContent = `${obsMicFilters.ns.levelDb} dB`; syncAllActiveDspChains(); });

            if (obsGateToggle) obsGateToggle.addEventListener('change', () => { obsMicFilters.gate.on = obsGateToggle.checked; syncAllActiveDspChains(); });
            if (obsGateCloseSlider) obsGateCloseSlider.addEventListener('input', () => { obsMicFilters.gate.closeDb = parseInt(obsGateCloseSlider.value, 10); obsGateCloseLbl.textContent = `${obsMicFilters.gate.closeDb} dB`; syncAllActiveDspChains(); });
            if (obsGateOpenSlider) obsGateOpenSlider.addEventListener('input', () => { obsMicFilters.gate.openDb = parseInt(obsGateOpenSlider.value, 10); obsGateOpenLbl.textContent = `${obsMicFilters.gate.openDb} dB`; syncAllActiveDspChains(); });
            if (obsGateAtkSlider) obsGateAtkSlider.addEventListener('input', () => { obsMicFilters.gate.attackMs = parseInt(obsGateAtkSlider.value, 10); obsGateAtkLbl.textContent = `${obsMicFilters.gate.attackMs}ms`; });
            if (obsGateHoldSlider) obsGateHoldSlider.addEventListener('input', () => { obsMicFilters.gate.holdMs = parseInt(obsGateHoldSlider.value, 10); obsGateHoldLbl.textContent = `${obsMicFilters.gate.holdMs}ms`; });
            if (obsGateRelSlider) obsGateRelSlider.addEventListener('input', () => { obsMicFilters.gate.releaseMs = parseInt(obsGateRelSlider.value, 10); obsGateRelLbl.textContent = `${obsMicFilters.gate.releaseMs}ms`; });

            if (obsEqToggle) obsEqToggle.addEventListener('change', () => { obsMicFilters.eq.on = obsEqToggle.checked; syncAllActiveDspChains(); });
            if (obsEqB1Slider) obsEqB1Slider.addEventListener('input', () => { obsMicFilters.eq.b1 = parseFloat(obsEqB1Slider.value); obsEqB1Lbl.textContent = `${obsMicFilters.eq.b1 >= 0 ? '+' : ''}${obsMicFilters.eq.b1.toFixed(1)}dB`; syncAllActiveDspChains(); });
            if (obsEqB2Slider) obsEqB2Slider.addEventListener('input', () => { obsMicFilters.eq.b2 = parseFloat(obsEqB2Slider.value); obsEqB2Lbl.textContent = `${obsMicFilters.eq.b2 >= 0 ? '+' : ''}${obsMicFilters.eq.b2.toFixed(1)}dB`; syncAllActiveDspChains(); });
            if (obsEqB3Slider) obsEqB3Slider.addEventListener('input', () => { obsMicFilters.eq.b3 = parseFloat(obsEqB3Slider.value); obsEqB3Lbl.textContent = `${obsMicFilters.eq.b3 >= 0 ? '+' : ''}${obsMicFilters.eq.b3.toFixed(1)}dB`; syncAllActiveDspChains(); });
            if (obsEqB4Slider) obsEqB4Slider.addEventListener('input', () => { obsMicFilters.eq.b4 = parseFloat(obsEqB4Slider.value); obsEqB4Lbl.textContent = `${obsMicFilters.eq.b4 >= 0 ? '+' : ''}${obsMicFilters.eq.b4.toFixed(1)}dB`; syncAllActiveDspChains(); });

            if (obsCompToggle) obsCompToggle.addEventListener('change', () => { obsMicFilters.comp.on = obsCompToggle.checked; syncAllActiveDspChains(); });
            if (obsCompRatioSlider) obsCompRatioSlider.addEventListener('input', () => { obsMicFilters.comp.ratio = parseFloat(obsCompRatioSlider.value); obsCompRatioLbl.textContent = `${obsMicFilters.comp.ratio.toFixed(1)}:1`; syncAllActiveDspChains(); });
            if (obsCompThresSlider) obsCompThresSlider.addEventListener('input', () => { obsMicFilters.comp.thresDb = parseInt(obsCompThresSlider.value, 10); obsCompThresLbl.textContent = `${obsMicFilters.comp.thresDb}dB`; syncAllActiveDspChains(); });
            if (obsCompGainSlider) obsCompGainSlider.addEventListener('input', () => { obsMicFilters.comp.gainDb = parseFloat(obsCompGainSlider.value); obsCompGainLbl.textContent = `+${obsMicFilters.comp.gainDb.toFixed(1)}dB`; syncAllActiveDspChains(); });
            if (obsCompAtkSlider) obsCompAtkSlider.addEventListener('input', () => { obsMicFilters.comp.attackMs = parseInt(obsCompAtkSlider.value, 10); obsCompAtkLbl.textContent = `${obsMicFilters.comp.attackMs} ms`; syncAllActiveDspChains(); });
            if (obsCompRelSlider) obsCompRelSlider.addEventListener('input', () => { obsMicFilters.comp.releaseMs = parseInt(obsCompRelSlider.value, 10); obsCompRelLbl.textContent = `${obsMicFilters.comp.releaseMs} ms`; syncAllActiveDspChains(); });

            if (obsGainToggle) obsGainToggle.addEventListener('change', () => { obsMicFilters.gain.on = obsGainToggle.checked; syncAllActiveDspChains(); });
            if (obsGainDbSlider) obsGainDbSlider.addEventListener('input', () => { obsMicFilters.gain.db = parseFloat(obsGainDbSlider.value); obsGainDbLbl.textContent = `${obsMicFilters.gain.db >= 0 ? '+' : ''}${obsMicFilters.gain.db.toFixed(1)} dB`; syncAllActiveDspChains(); });

            if (obsLimToggle) obsLimToggle.addEventListener('change', () => { obsMicFilters.limiter.on = obsLimToggle.checked; syncAllActiveDspChains(); });
            if (obsLimThresSlider) obsLimThresSlider.addEventListener('input', () => { obsMicFilters.limiter.thresDb = parseFloat(obsLimThresSlider.value); obsLimThresLbl.textContent = `${obsMicFilters.limiter.thresDb.toFixed(1)} dB`; syncAllActiveDspChains(); });

            // Pro Voice Cleaner (FL Studio + BandLab Edition) Modal Bindings
            if (openVoiceCleanerBtn) {
                openVoiceCleanerBtn.addEventListener('click', () => {
                    voiceCleanerModal.classList.remove('hidden');
                    syncVcBreathModeUI();
                    updateProVoiceCleanerBadgeUI();
                    setTimeout(drawVcWaveformPreview, 20);
                });
            }
            if (closeVoiceCleanerBtn) {
                closeVoiceCleanerBtn.addEventListener('click', () => {
                    stopVoiceCleanerPreview();
                    voiceCleanerModal.classList.add('hidden');
                });
            }
            if (vcMasterAutoToggle) {
                vcMasterAutoToggle.addEventListener('change', () => {
                    voiceCleanerState.enabled = vcMasterAutoToggle.checked;
                    syncAllActiveDspChains();
                    showToast(voiceCleanerState.enabled
                        ? '✨ Pro Voice Cleaner Auto-Clean: ON (Live Monitor & Recordings)'
                        : 'Pro Voice Cleaner Auto-Clean: OFF');
                });
            }
            if (vcUploadBtn && vcAudioFileInput) {
                vcUploadBtn.addEventListener('click', () => vcAudioFileInput.click());
                vcAudioFileInput.addEventListener('change', async (e) => {
                    const file = e.target.files && e.target.files[0];
                    if (!file) return;
                    stopVoiceCleanerPreview();
                    stopPlayback(false);
                    try {
                        const ctx = ensurePlayAudioCtx();
                        if (vcStatusReadout) vcStatusReadout.textContent = `Decoding "${file.name}"...`;
                        const arrayBuf = await file.arrayBuffer();
                        const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
                        const ch0 = decoded.getChannelData(0);
                        const mono = new Float32Array(ch0.length);
                        if (decoded.numberOfChannels > 1) {
                            const ch1 = decoded.getChannelData(1);
                            for (let i = 0; i < ch0.length; i++) mono[i] = 0.5 * (ch0[i] + ch1[i]);
                        } else {
                            mono.set(ch0);
                        }

                        pushHistorySnapshot();
                        const label = file.name.replace(/\.[^/.]+$/, '');
                        const sr = decoded.sampleRate || DEFAULT_SAMPLE_RATE;
                        const newReg = {
                            id: 'load_' + Date.now(),
                            label,
                            startTime: Math.max(0, playheadTime),
                            baseStartTime: Math.max(0, playheadTime),
                            appliedLatencyMs: 0,
                            duration: Math.max(0.1, mono.length / sr),
                            muted: false,
                            isVoiceCleaned: false,
                            sampleRate: sr,
                            origPcmBackup: new Float32Array(mono),
                            rawPcmData: new Float32Array(mono),
                            pcmData: mono,
                            visualPcm: buildVisualPcmBuffer(mono),
                            _audioBuffer: null
                        };
                        timelineRegions.push(newReg);
                        timelineRegions.sort((a, b) => a.startTime - b.startTime);
                        selectedRegionId = newReg.id;
                        voiceCleanerState.acquiredNoiseProfile = null;
                        voiceCleanerState.acquiredNoiseFloorDb = null;

                        if (vcNoiseProfileBadge) vcNoiseProfileBadge.textContent = 'Noise Profile: Auto-Scan Quietest 22% Room Tone';
                        if (vcStatusReadout) vcStatusReadout.textContent = `Loaded "${label}" • Ready to acquire profile, audition, or clean.`;
                        updateTransportButtonsUI();
                        drawTimeline();
                        renderTakesDashboard();
                        drawVcWaveformPreview();
                        showToast(`Loaded "${label}" onto timeline`);
                    } catch (err) {
                        if (vcStatusReadout) vcStatusReadout.textContent = 'Error decoding audio file. Try WAV, MP3, M4A, or OGG.';
                        showToast('Could not decode audio file.');
                    } finally {
                        vcAudioFileInput.value = '';
                    }
                });
            }
            if (vcDownloadWavBtn) {
                vcDownloadWavBtn.addEventListener('click', () => {
                    const reg = getActiveVoiceCleanerRegion();
                    if (!reg || !reg.pcmData || reg.pcmData.length < 64) {
                        showToast('Record or load a vocal first to export WAV');
                        return;
                    }
                    const blob = encodePcmToWavBlob(reg.pcmData, reg.sampleRate || DEFAULT_SAMPLE_RATE);
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `${reg.label || 'vocal'}_cleaned.wav`;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    setTimeout(() => URL.revokeObjectURL(url), 2000);
                    showToast('Exported cleaned vocal as WAV');
                });
            }
            if (vcAcquireProfileBtn) {
                vcAcquireProfileBtn.addEventListener('click', acquireEdisonNoiseProfileFromActiveTrack);
            }
            if (vcNoiseSlider) {
                vcNoiseSlider.addEventListener("input", () => {
                    voiceCleanerState.noisePct = parseInt(vcNoiseSlider.value, 10) || 0;
                    if (voiceCleanerState.noisePct > 0 && !voiceCleanerState.enabled) voiceCleanerState.enabled = true;
                    if (vcNoiseValLbl) vcNoiseValLbl.textContent = `${voiceCleanerState.noisePct}%`;
                    syncAllActiveDspChains();
                });
            }
            [vcEdisonThreshSlider, vcGateThreshSlider, vcGateRelSlider, vcHpFreqSlider, vcRoomCleanSlider, vcBreathDepthSlider].forEach(function(sl) {
                if (sl) sl.addEventListener("input", function() {
                    if (!voiceCleanerState.enabled) {
                        voiceCleanerState.enabled = true;
                        syncAllActiveDspChains();
                    }
                });
            });
            if (vcEdisonThreshSlider) {
                vcEdisonThreshSlider.addEventListener('input', () => {
                    voiceCleanerState.edisonThreshDb = parseInt(vcEdisonThreshSlider.value, 10) || -36;
                    if (vcEdisonThreshLbl) vcEdisonThreshLbl.textContent = `${voiceCleanerState.edisonThreshDb} dB`;
                    syncAllActiveDspChains();
                });
            }
            if (vcGateThreshSlider) {
                vcGateThreshSlider.addEventListener('input', () => {
                    voiceCleanerState.gateThreshDb = parseInt(vcGateThreshSlider.value, 10) || -40;
                    if (vcGateThreshLbl) vcGateThreshLbl.textContent = `${voiceCleanerState.gateThreshDb} dB`;
                    syncAllActiveDspChains();
                });
            }
            if (vcGateRelSlider) {
                vcGateRelSlider.addEventListener('input', () => {
                    voiceCleanerState.gateReleaseMs = parseInt(vcGateRelSlider.value, 10) || 85;
                    if (vcGateRelLbl) vcGateRelLbl.textContent = `${voiceCleanerState.gateReleaseMs} ms`;
                    syncAllActiveDspChains();
                });
            }
            if (vcHpFreqSlider) {
                vcHpFreqSlider.addEventListener('input', () => {
                    voiceCleanerState.hpFreqHz = parseInt(vcHpFreqSlider.value, 10) || 85;
                    if (vcHpFreqLbl) vcHpFreqLbl.textContent = `${voiceCleanerState.hpFreqHz} Hz`;
                    syncAllActiveDspChains();
                });
            }
            if (vcBreathDepthSlider) {
                vcBreathDepthSlider.addEventListener('input', () => {
                    voiceCleanerState.breathDepthPct = parseInt(vcBreathDepthSlider.value, 10) || 0;
                    if (vcBreathDepthLbl) vcBreathDepthLbl.textContent = `${voiceCleanerState.breathDepthPct}%`;
                    syncAllActiveDspChains();
                });
            }
            if (vcRoomCleanSlider) {
                vcRoomCleanSlider.addEventListener('input', () => {
                    voiceCleanerState.roomCleanPct = parseInt(vcRoomCleanSlider.value, 10) || 0;
                    if (vcRoomCleanLbl) vcRoomCleanLbl.textContent = `${voiceCleanerState.roomCleanPct}%`;
                    syncAllActiveDspChains();
                });
            }
            document.querySelectorAll('#vcBreathModeGroup button[data-vc-breath-mode]').forEach(btn => {
                btn.addEventListener('click', () => {
                    voiceCleanerState.breathMode = btn.getAttribute('data-vc-breath-mode') || 'remove_all';
                    syncVcBreathModeUI();
                    syncAllActiveDspChains();
                });
            });
            if (vcPreviewCleanBtn) vcPreviewCleanBtn.addEventListener('click', () => startVoiceCleanerAudition('clean'));
            if (vcPreviewOrigBtn) vcPreviewOrigBtn.addEventListener('click', () => startVoiceCleanerAudition('orig'));
            if (vcPreviewNoiseOnlyBtn) vcPreviewNoiseOnlyBtn.addEventListener('click', () => startVoiceCleanerAudition('noise_only'));
            if (vcApplyCleanBtn) vcApplyCleanBtn.addEventListener("click", function() {
                if (vcApplyCleanBtn.disabled) return;
                vcApplyCleanBtn.disabled = true;
                const origTxt = vcApplyCleanBtn.textContent;
                vcApplyCleanBtn.textContent = "⏳ Cleaning Vocal...";
                if (vcStatusReadout) vcStatusReadout.textContent = "⏳ Running Edison Denoise + Limiter Gate + Breath Clean...";
                requestAnimationFrame(function() {
                    setTimeout(function() {
                        try { applyVoiceCleanerToActiveTrack(); }
                        finally {
                            vcApplyCleanBtn.disabled = false;
                            vcApplyCleanBtn.textContent = origTxt;
                        }
                    }, 30);
                });
            });
            if (vcRestoreOrigBtn) {
                vcRestoreOrigBtn.addEventListener('click', () => {
                    stopVoiceCleanerPreview();
                    const reg = getActiveVoiceCleanerRegion();
                    if (!reg || !reg.origPcmBackup) {
                        showToast('Original vocal is already active.');
                        return;
                    }
                    pushHistorySnapshot();
                    reg.pcmData = new Float32Array(reg.origPcmBackup);
                    reg.rawPcmData = new Float32Array(reg.origPcmBackup);
                    reg.visualPcm = buildVisualPcmBuffer(reg.pcmData);
                    reg.isVoiceCleaned = false;
                    reg._audioBuffer = null;
                    drawTimeline();
                    renderTakesDashboard();
                    drawVcWaveformPreview();
                    if (vcStatusReadout) vcStatusReadout.textContent = '↺ Restored original untouched vocal.';
                    showToast('Restored original vocal audio.');
                });
            }

            // === AUTO-ATTACH #9: COMPLETE 12-TOOL CLIP & REGION TOOLS ENGINE ===
const pvClipToolsQuickBtn = document.getElementById("pvClipToolsQuickBtn");
const pvInlineRegionToolsMenu = document.getElementById("pvInlineRegionToolsMenu");
const pvInlineMenuClipTitle = document.getElementById("pvInlineMenuClipTitle");
const pvFoldMenuBtn = document.getElementById("pvFoldMenuBtn");
const pvCloseInlineMenuBtn = document.getElementById("pvCloseInlineMenuBtn");
const pvCopyDownSelectPanel = document.getElementById("pvCopyDownSelectPanel");
const pvCopyDownCountBadge = document.getElementById("pvCopyDownCountBadge");
const pvConfirmCopyDownYesBtn = document.getElementById("pvConfirmCopyDownYesBtn");
const pvCancelCopyDownNoBtn = document.getElementById("pvCancelCopyDownNoBtn");
const pvRegionLoopControlBar = document.getElementById("pvRegionLoopControlBar");
const pvRegionLoopStatusLbl = document.getElementById("pvRegionLoopStatusLbl");
const pvCloseRegionLoopBarBtn = document.getElementById("pvCloseRegionLoopBarBtn");
const pvPasteClipFloatingBar = document.getElementById("pvPasteClipFloatingBar");
const pvPasteClipBtnLabel = document.getElementById("pvPasteClipBtnLabel");
const pvPasteClipHereBtn = document.getElementById("pvPasteClipHereBtn");
const pvDismissPasteBarBtn = document.getElementById("pvDismissPasteBarBtn");
const pvInlineRegionToolDock = document.getElementById("pvInlineRegionToolDock");
const pvInlineDockShowMenuBtn = document.getElementById("pvInlineDockShowMenuBtn");
const pvInlineDockActiveTitle = document.getElementById("pvInlineDockActiveTitle");
const pvInlineResetRegionBtn = document.getElementById("pvInlineResetRegionBtn");
const pvFoldDockArrowBtn = document.getElementById("pvFoldDockArrowBtn");
const pvCloseInlineDockBtn = document.getElementById("pvCloseInlineDockBtn");
const pvInlineToolPanelsHost = document.getElementById("pvInlineToolPanelsHost");

let pvCopiedRegionClipboard = null;
let pvIsCopyDownSelectMode = false;
const pvCopyDownSelectedIds = new Set();
let pvActiveInlineTool = "gain";
let pvDockFolded = false;
let pvMenuOpenedAt = 0;
let pvMenuReadyForClick = false;
let pvLockedRecTrackId = null;
let pvLockedRecColor = null;
let pvLockedRecVolume = 1.0;

const pvFadeEditState = {
    active: false,
    regionId: null,
    startSec: 0,
    endSec: 1.5,
    mode: "none",
    dipLevel: 0.35,
    smoothRamp: 0.28,
    draggingHandle: null,
    dragOriginX: 0,
    dragOriginY: 0,
    dragStartVal: 0
};

function pvGetSelectedRegion() {
    return timelineRegions.find(r => r.id === selectedRegionId) || timelineRegions[timelineRegions.length - 1] || null;
}

function pvGetDawTrackLanes() {
    const lanes = [];
    const byId = new Map();
    for (let i = 0; i < timelineRegions.length; i++) {
        const r = timelineRegions[i];
        const tid = r.trackId || r.id;
        if (!r.trackId) r.trackId = tid;
        let lane = byId.get(tid);
        if (!lane) {
            lane = { trackId: tid, regions: [], primary: r };
            byId.set(tid, lane);
            lanes.push(lane);
        }
        lane.regions.push(r);
    }
    return lanes;
}

function pvHitTestDawClipAt(lx, ly) {
    const lanes = pvGetDawTrackLanes();
    const isMx = (typeof window.pvIsDawMixerOpen === "function" && window.pvIsDawMixerOpen());
    let lane = null;
    let laneIdx = -1;
    if (isMx) {
        const mxH = (typeof window.pvGetDawMixerTargetHeight === "function") ? window.pvGetDawMixerTargetHeight() : DAW_TRACK_ROW_HEIGHT;
        if (ly < 0 || ly > mxH) return { laneIdx: -1, lane: null, region: null };
        laneIdx = lanes.findIndex(l => l.regions.some(r => r.id === selectedRegionId));
        if (laneIdx < 0 && lanes.length > 0) laneIdx = 0;
        lane = laneIdx >= 0 ? lanes[laneIdx] : null;
    } else {
        laneIdx = Math.floor(ly / DAW_TRACK_ROW_HEIGHT);
        if (laneIdx < 0 || laneIdx >= lanes.length) return { laneIdx: -1, lane: null, region: null };
        lane = lanes[laneIdx];
    }
    if (!lane) return { laneIdx: -1, lane: null, region: null };
    for (let i = lane.regions.length - 1; i >= 0; i--) {
        const r = lane.regions[i];
        if (r.isEmptyTrack) continue;
        const reps = Math.max(1, Math.min(16, parseInt(r.loopCount, 10) || 1));
        const x1 = dawTimeToScreenX(r.startTime);
        const x2 = dawTimeToScreenX(r.startTime + (Number(r.duration) || 0) * reps);
        if (lx >= x1 - 6 && lx <= x2 + 6) return { laneIdx, lane, region: r };
    }
    const fallback = lane.regions.find(r => r.id === selectedRegionId) || lane.regions[0] || null;
    return { laneIdx, lane, region: fallback };
}

function pvEnsureBackup(reg) {
    if (reg && !reg._rtOrigPcmBackup && reg.pcmData && reg.pcmData.length > 0) {
        reg._rtOrigPcmBackup = new Float32Array(reg.pcmData);
        reg._rtOrigDurBackup = reg.duration;
        reg._rtOrigStartBackup = reg.startTime;
    }
}

function pvComputeSmoothFadeGain(tLocal, startSec, endSec, mode, dipLevel, sOpts) {
    if (mode !== "in" && mode !== "out" && mode !== "dip" && mode !== "smoothDip") return 1.0;
    const span = Math.max(0.02, endSec - startSec);
    if (tLocal < startSec || tLocal > endSec) return 1.0;
    const u = Math.max(0, Math.min(1, (tLocal - startSec) / span));
    if (mode === "in") return 0.5 * (1 - Math.cos(Math.PI * u));
    if (mode === "out") return 0.5 * (1 + Math.cos(Math.PI * u));
    const lvl = Math.max(0, Math.min(0.95, Number(dipLevel) || 0));
    if (mode === "dip") {
        const edge = 0.02;
        if (u < edge) return lvl + (1 - lvl) * (1 - u / edge);
        if (u > 1 - edge) return lvl + (1 - lvl) * ((u - (1 - edge)) / edge);
        return lvl;
    }
    const ramp = Math.max(0.02, Math.min(0.5, sOpts && typeof sOpts.smoothRamp === "number" ? sOpts.smoothRamp : 0.28));
    if (u < ramp) return lvl + (1 - lvl) * 0.5 * (1 + Math.cos(Math.PI * (u / ramp)));
    if (u > 1 - ramp) return lvl + (1 - lvl) * 0.5 * (1 - Math.cos(Math.PI * ((u - (1 - ramp)) / ramp)));
    return lvl;
}

function pvApplyCurvedFadeToPcm(pcmData, durationSec, startSec, endSec, mode, dipLevel, sOpts) {
    const out = new Float32Array(pcmData);
    if ((mode !== "in" && mode !== "out" && mode !== "dip" && mode !== "smoothDip") || !out.length) return out;
    const dur = Math.max(0.05, Number(durationSec) || 1);
    const s0 = Math.max(0, Math.min(out.length - 1, Math.floor((startSec / dur) * out.length)));
    const s1 = Math.max(s0 + 1, Math.min(out.length, Math.ceil((endSec / dur) * out.length)));
    const spanSamples = Math.max(1, s1 - s0);
    for (let i = s0; i < s1; i++) {
        const tLocal = startSec + ((i - s0) / spanSamples) * Math.max(0.02, endSec - startSec);
        out[i] *= pvComputeSmoothFadeGain(tLocal, startSec, endSec, mode, dipLevel, sOpts);
    }
    return out;
}

function pvGetPreviewAudioBufferForRegion(ctx, reg) {
    if (pvFadeEditState.active && pvFadeEditState.mode !== "none" && reg.id === pvFadeEditState.regionId && reg.pcmData && reg.pcmData.length > 32) {
        const previewPcm = pvApplyCurvedFadeToPcm(reg.pcmData, reg.duration, pvFadeEditState.startSec, pvFadeEditState.endSec, pvFadeEditState.mode, pvFadeEditState.dipLevel, pvFadeEditState);
        const sr = reg.sampleRate || DEFAULT_SAMPLE_RATE;
        const tempBuf = ctx.createBuffer(1, previewPcm.length, sr);
        tempBuf.getChannelData(0).set(previewPcm);
        return tempBuf;
    }
    return reg._audioBuffer;
}

function pvGetVisualAmpMultiplierAtPx(reg, px, xStart, widthPx) {
    if (!reg || !pvFadeEditState.active || pvFadeEditState.mode === "none" || reg.id !== pvFadeEditState.regionId) return 1.0;
    const tLocal = ((px - xStart) / Math.max(1, widthPx)) * Math.max(0.05, reg.duration);
    return pvComputeSmoothFadeGain(tLocal, pvFadeEditState.startSec, pvFadeEditState.endSec, pvFadeEditState.mode, pvFadeEditState.dipLevel, pvFadeEditState);
}

function pvDrawClipToolsOverlay(w, h, anchorX) {
    const pps = getPixelsPerSecond();
    const topPad = 10;
    const botPad = 10;
    const boxH = h - topPad - botPad;
    const midY = h * 0.5;
    // Keep floating Clip Tools trigger hidden on Mic Recorder (tools are in the header bar)
    if (pvClipToolsQuickBtn) {
        pvClipToolsQuickBtn.classList.add("hidden");
    }
    const visibleMain = getMainStageVisibleRegions();
    for (let i = 0; i < visibleMain.length; i++) {
        const reg = visibleMain[i];
        const xStart = anchorX + (reg.startTime - playheadTime) * pps;
        const baseW = Math.max(4, reg.duration * pps);
        const reps = Math.max(1, Math.min(16, parseInt(reg.loopCount, 10) || 1));
        // Draw Looped Repeat Ghost Clips
        for (let rep = 1; rep < reps; rep++) {
            const rx = xStart + rep * baseW;
            if (rx + baseW < -10 || rx > w + 10) continue;
            waveCtx.save();
            waveCtx.beginPath();
            waveCtx.roundRect(rx, topPad, baseW, boxH, 8);
            waveCtx.fillStyle = "rgba(239, 68, 68, 0.14)";
            waveCtx.fill();
            waveCtx.lineWidth = 1.2;
            waveCtx.setLineDash([4, 3]);
            waveCtx.strokeStyle = "#fde047";
            waveCtx.stroke();
            waveCtx.setLineDash([]);
            waveCtx.fillStyle = "#fde047";
            waveCtx.font = "700 10px Inter, sans-serif";
            waveCtx.fillText((reg.label || "Take") + " (Loop " + (rep + 1) + "x)", rx + 8, topPad + 16);
            waveCtx.restore();
        }
        // Copy Down Multi-Select Highlight
        if (pvIsCopyDownSelectMode && pvCopyDownSelectedIds.has(reg.id)) {
            waveCtx.save();
            waveCtx.beginPath();
            waveCtx.roundRect(xStart, topPad, baseW, boxH, 8);
            waveCtx.fillStyle = "rgba(172, 142, 15, 0.28)";
            waveCtx.fill();
            waveCtx.lineWidth = 2.5;
            waveCtx.strokeStyle = "#fde047";
            waveCtx.stroke();
            waveCtx.restore();
        }
        // Interactive Fade & Dip Range Overlay + Handles
        if (pvFadeEditState.active && reg.id === pvFadeEditState.regionId) {
            const selX0 = xStart + (pvFadeEditState.startSec / Math.max(0.05, reg.duration)) * baseW;
            const selX1 = xStart + (pvFadeEditState.endSec / Math.max(0.05, reg.duration)) * baseW;
            waveCtx.save();
            waveCtx.fillStyle = "rgba(4, 6, 12, 0.58)";
            if (selX0 > xStart) waveCtx.fillRect(xStart, topPad, selX0 - xStart, boxH);
            if (selX1 < xStart + baseW) waveCtx.fillRect(selX1, topPad, (xStart + baseW) - selX1, boxH);
            if (pvFadeEditState.mode !== "none" && selX1 - selX0 > 4) {
                const maxHalfH = boxH * 0.45;
                const spanSec = Math.max(0.02, pvFadeEditState.endSec - pvFadeEditState.startSec);
                waveCtx.strokeStyle = "#ffffff";
                waveCtx.lineWidth = 1.8;
                for (let dir = -1; dir <= 1; dir += 2) {
                    waveCtx.beginPath();
                    for (let k = 0; k <= 44; k++) {
                        const u = k / 44;
                        const cx = selX0 + u * (selX1 - selX0);
                        const g = pvComputeSmoothFadeGain(pvFadeEditState.startSec + u * spanSec, pvFadeEditState.startSec, pvFadeEditState.endSec, pvFadeEditState.mode, pvFadeEditState.dipLevel, pvFadeEditState);
                        const cy = midY + dir * g * maxHalfH;
                        if (k === 0) waveCtx.moveTo(cx, cy);
                        else waveCtx.lineTo(cx, cy);
                    }
                    waveCtx.stroke();
                }
            }
            const drawHandle = function(hx, tVal, isTop) {
                if (hx < -30 || hx > w + 30) return;
                waveCtx.strokeStyle = "#ffffff";
                waveCtx.lineWidth = 2;
                waveCtx.beginPath();
                waveCtx.moveTo(hx, topPad - 4);
                waveCtx.lineTo(hx, topPad + boxH + 4);
                waveCtx.stroke();
                waveCtx.beginPath();
                waveCtx.arc(hx, midY, 5.5, 0, Math.PI * 2);
                waveCtx.fillStyle = "#ec4899";
                waveCtx.fill();
                waveCtx.lineWidth = 1.8;
                waveCtx.strokeStyle = "#ffffff";
                waveCtx.stroke();
                const txt = "◀ " + formatClockTime(tVal) + " ▶";
                waveCtx.font = "800 9.5px monospace";
                const pillW = Math.ceil(waveCtx.measureText(txt).width) + 12;
                const px = Math.max(4, Math.min(w - pillW - 4, hx - pillW / 2));
                const py = isTop ? 2 : Math.max(2, h - 20);
                waveCtx.fillStyle = "#14141c";
                waveCtx.strokeStyle = "#ffffff";
                waveCtx.lineWidth = 1.4;
                waveCtx.beginPath();
                waveCtx.roundRect(px, py, pillW, 18, 5);
                waveCtx.fill();
                waveCtx.stroke();
                waveCtx.fillStyle = "#ffffff";
                waveCtx.textAlign = "center";
                waveCtx.fillText(txt, px + pillW / 2, py + 12.5);
                waveCtx.textAlign = "start";
            };
            drawHandle(selX0, reg.startTime + pvFadeEditState.startSec, true);
            drawHandle(selX1, reg.startTime + pvFadeEditState.endSec, false);
            if (pvFadeEditState.mode === "dip" && selX1 - selX0 > 12) {
                const dx = (selX0 + selX1) / 2;
                const dy = midY - pvFadeEditState.dipLevel * (boxH * 0.45);
                waveCtx.beginPath();
                waveCtx.arc(dx, dy, 6.5, 0, Math.PI * 2);
                waveCtx.fillStyle = "#ec4899";
                waveCtx.fill();
                waveCtx.lineWidth = 2;
                waveCtx.strokeStyle = "#ffffff";
                waveCtx.stroke();
            } else if (pvFadeEditState.mode === "smoothDip" && selX1 - selX0 > 12) {
                const spanPx = selX1 - selX0;
                const maxHalfH = boxH * 0.45;
                const cx = (selX0 + selX1) / 2;
                const cy = midY - pvFadeEditState.dipLevel * maxHalfH;
                const rx = selX1 - pvFadeEditState.smoothRamp * spanPx;
                const ry = midY - maxHalfH;
                [[cx, cy, "#ec4899", 7], [rx, ry, "#ec4899", 7]].forEach(function(pt) {
                    waveCtx.beginPath();
                    waveCtx.arc(pt[0], pt[1], pt[3], 0, Math.PI * 2);
                    waveCtx.fillStyle = pt[2];
                    waveCtx.fill();
                    waveCtx.lineWidth = 2;
                    waveCtx.strokeStyle = "#ffffff";
                    waveCtx.stroke();
                });
            }
            waveCtx.restore();
        }
    }
}

function pvSyncFadeRangeUI() {
    const reg = timelineRegions.find(r => r.id === pvFadeEditState.regionId) || pvGetSelectedRegion();
    const rangeLbl = document.getElementById("pvInFadeRangeLbl");
    const hintLbl = document.getElementById("pvInFadeHintLbl");
    if (rangeLbl && reg) {
        const sT = (Number(reg.startTime) || 0) + (pvFadeEditState.active ? pvFadeEditState.startSec : 0);
        const eT = (Number(reg.startTime) || 0) + (pvFadeEditState.active ? pvFadeEditState.endSec : Math.min(reg.duration, 1.5));
        const lvl = (pvFadeEditState.mode === "dip" || pvFadeEditState.mode === "smoothDip") ? (" • " + Math.round(pvFadeEditState.dipLevel * 100) + "%") : "";
        rangeLbl.textContent = formatClockTime(sT) + " → " + formatClockTime(eT) + lvl;
    }
    if (hintLbl) {
        hintLbl.textContent = (pvFadeEditState.mode === "dip" || pvFadeEditState.mode === "smoothDip") ? "Drag Handles or Pink Dot Up/Down" : "Drag Start / End Handles on Waveform";
    }
    const act = "pv-rt-gold-btn w-10 h-10 rounded-full flex items-center justify-center";
    const idle = "w-10 h-10 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center";
    const map = { in: "pvInFadeInCircle", out: "pvInFadeOutCircle", dip: "pvInFadeDipCircle", smoothDip: "pvInFadeSmoothDipCircle" };
    Object.keys(map).forEach(function(k) {
        const el = document.getElementById(map[k]);
        if (el) el.className = pvFadeEditState.mode === k ? act : idle;
    });
}

function pvEnterFadeRangeMode(reg) {
    if (!reg) return;
    const dur = Math.max(0.1, Number(reg.duration) || 1);
    const span = Math.min(dur, Math.max(0.35, dur * 0.4));
    let s0 = 0, s1 = span;
    if (playheadTime > reg.startTime + 0.1 && playheadTime < reg.startTime + dur - 0.1) {
        const rel = playheadTime - reg.startTime;
        s0 = Math.max(0, rel - span * 0.5);
        s1 = Math.min(dur, s0 + span);
        s0 = Math.max(0, s1 - span);
    }
    pvFadeEditState.active = true;
    pvFadeEditState.regionId = reg.id;
    pvFadeEditState.startSec = s0;
    pvFadeEditState.endSec = s1;
    pvFadeEditState.mode = "none";
    pvFadeEditState.smoothRamp = 0.28;
    pvFadeEditState.draggingHandle = null;
    if (dawTracksViewport) { dawTracksViewport.style.touchAction = "none"; dawTracksViewport.style.overflowY = "hidden"; }
    pvSyncFadeRangeUI();
}

function pvExitFadeRangeMode(redraw) {
    pvFadeEditState.active = false;
    pvFadeEditState.regionId = null;
    pvFadeEditState.mode = "none";
    pvFadeEditState.draggingHandle = null;
    if (dawTracksViewport) { dawTracksViewport.style.touchAction = ""; dawTracksViewport.style.overflowY = "auto"; }
    pvSyncFadeRangeUI();
    if (redraw) drawTimeline();
}

function pvSyncInlineControls() {
    const reg = pvGetSelectedRegion();
    if (!reg) return;
    if (pvInlineMenuClipTitle) pvInlineMenuClipTitle.textContent = "CLIP TOOLS • " + (reg.label || "Take");
    const titles = { gain: "🔊 Gain", transpose: "♪ Transpose", timestretch: "↔ Stretch", shift: "⇥ Shift", fade: "⊿ Fade & Dip", reverse: "⇄ Reverse" };
    if (pvInlineDockActiveTitle) pvInlineDockActiveTitle.textContent = (titles[pvActiveInlineTool] || pvActiveInlineTool) + " — " + (reg.label || "Take");
    const gDb = Number(reg._gainDb) || 0;
    const gSl = document.getElementById("pvInGainSlider");
    const gLb = document.getElementById("pvInGainValLbl");
    if (gSl) gSl.value = String(gDb);
    if (gLb) gLb.textContent = (gDb >= 0 ? "+" : "") + gDb.toFixed(1) + " dB";
    const trSt = Number(reg._transposeSt) || 0;
    const trSl = document.getElementById("pvInTransposeSlider");
    const trLb = document.getElementById("pvInTransposeValLbl");
    if (trSl) trSl.value = String(trSt);
    if (trLb) trLb.textContent = (trSt >= 0 ? "+" : "") + trSt + " st";
    const stRate = Number(reg.stretchRate) || 1.0;
    const stSl = document.getElementById("pvInStretchSlider");
    const stLb = document.getElementById("pvInStretchValLbl");
    if (stSl) stSl.value = String(stRate);
    if (stLb) stLb.textContent = stRate.toFixed(2) + "x";
    const shSec = Number(reg.startTime) || 0;
    const shSl = document.getElementById("pvInShiftSlider");
    const shLb = document.getElementById("pvInShiftValLbl");
    if (shSl) { shSl.max = String(Math.max(60, Math.ceil(shSec + 30))); shSl.value = String(shSec); }
    if (shLb) shLb.textContent = formatClockTime(shSec);
    pvSyncLoopBarUI();
    pvSyncFadeRangeUI();
}

function pvSyncLoopBarUI() {
    const reg = pvGetSelectedRegion();
    const cnt = reg ? (parseInt(reg.loopCount, 10) || 1) : 1;
    if (pvRegionLoopStatusLbl) pvRegionLoopStatusLbl.textContent = cnt <= 1 ? "No Loop (1x)" : ("Looping " + cnt + "x");
    document.querySelectorAll(".pv-reg-loop-opt-btn").forEach(function(b) {
        const v = parseInt(b.getAttribute("data-pv-reg-loop"), 10) || 1;
        b.className = v === cnt
            ? "pv-reg-loop-opt-btn py-1 rounded-lg text-xs font-black pv-rt-gold-btn cursor-pointer"
            : "pv-reg-loop-opt-btn py-1 rounded-lg text-xs font-black bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 cursor-pointer";
    });
}

function pvPositionExpandedMenu() {
    if (!pvInlineRegionToolsMenu) return;
    const ftr = document.querySelector("footer");
    const ftrTop = ftr ? ftr.getBoundingClientRect().top : (window.innerHeight - 76);
    const dawOpen = pvIsDawOpen();
    let topPx = 56;
    if (dawOpen && dawTracksViewport) {
        const vpRect = dawTracksViewport.getBoundingClientRect();
        topPx = Math.ceil(vpRect.top + 6);
        pvInlineRegionToolsMenu.style.top = topPx + "px";
        pvInlineRegionToolsMenu.style.bottom = "auto";
        pvInlineRegionToolsMenu.style.maxHeight = Math.max(260, Math.floor(ftrTop - topPx - 8)) + "px";
    } else {
        const hdr = document.querySelector("header");
        topPx = hdr ? Math.ceil(hdr.getBoundingClientRect().bottom + 6) : 56;
        pvInlineRegionToolsMenu.style.top = topPx + "px";
        pvInlineRegionToolsMenu.style.bottom = "auto";
        pvInlineRegionToolsMenu.style.maxHeight = Math.max(200, Math.floor(ftrTop - topPx - 8)) + "px";
    }
    if (pvCopyDownSelectPanel) {
        pvCopyDownSelectPanel.style.top = topPx + "px";
    }
}

function pvIsDawOpen() {
    return Boolean(takesDashboardModal && !takesDashboardModal.classList.contains("hidden"));
}

function pvSyncMenuToolsVisibility() {
    const dawOpen = pvIsDawOpen();
    const dawOnlyIds = ["pvSplitRegionBtn", "pvLoopRegionBtn", "pvCopyRegionBtn", "pvCopyDownRegionBtn", "pvDupRegionBtn", "pvDelRegionBtn"];
    dawOnlyIds.forEach(function(id) {
        const el = document.getElementById(id);
        if (el) el.classList.toggle("hidden", !dawOpen);
    });
    const micOnlyTools = new Set(["gain", "transpose", "timestretch", "fade", "reverse"]);
    document.querySelectorAll("#pvInlineRtVerticalList .pv-inline-rt-row[data-pv-inline-rt]").forEach(function(btn) {
        const tool = btn.getAttribute("data-pv-inline-rt");
        if (tool === "shift") {
            btn.classList.toggle("hidden", !dawOpen);
        } else if (micOnlyTools.has(tool)) {
            btn.classList.toggle("hidden", dawOpen);
        }
    });
}

function pvOpenInlineToolsMenu(open, fromBtn) {
    if (!pvInlineRegionToolsMenu) return;
    if (open && !pvIsDawOpen()) return;
    const dockOpen = Boolean(pvInlineRegionToolDock && !pvInlineRegionToolDock.classList.contains("hidden"));
    if (open && !fromBtn && (pvFadeEditState.active || dockOpen)) {
        return;
    }
    const reg = pvGetSelectedRegion();
    if (open && reg) {
        pvEnsureBackup(reg);
        pvSyncInlineControls();
        pvSyncMenuToolsVisibility();
        if (pvInlineMenuClipTitle) {
            pvInlineMenuClipTitle.textContent = "CLIP TOOLS • " + (reg.label || "Take");
        }
        pvPositionExpandedMenu();
        pvMenuReadyForClick = false;
        pvMenuOpenedAt = performance.now();
        pvInlineRegionToolsMenu.classList.remove("hidden");
    } else {
        pvMenuReadyForClick = false;
        pvInlineRegionToolsMenu.classList.add("hidden");
    }
}

function pvSyncHeaderToolButtonsUI() {
    const dockOpen = Boolean(pvInlineRegionToolDock && !pvInlineRegionToolDock.classList.contains("hidden"));
    document.querySelectorAll(".pv-mic-tool-tile[data-pv-hdr-tool]").forEach(function(b) {
        const t = b.getAttribute("data-pv-hdr-tool");
        b.classList.toggle("pv-hdr-active", dockOpen && pvActiveInlineTool === t);
    });
}

function pvMountMicHeaderToolButtons() {
    if (document.getElementById("pvMicAudioToolsBox")) return;
    const hdr = document.querySelector("header");
    const mainEl = document.querySelector("main");
    if (!hdr || !hdr.parentNode) return;
    const box = document.createElement("div");
    box.id = "pvMicAudioToolsBox";
    const defs = [
        { id: "pvHdrToolGainBtn", tool: "gain", label: "Gain", icon: '<svg class="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><path d="M15.54 8.46a5 5 0 010 7.07"/><path d="M19.07 4.93a10 10 0 010 14.14"/></svg>' },
        { id: "pvHdrToolTransposeBtn", tool: "transpose", label: "Transpose", icon: '<svg class="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3" fill="currentColor"/><circle cx="18" cy="16" r="3" fill="currentColor"/></svg>' },
        { id: "pvHdrToolStretchBtn", tool: "timestretch", label: "Stretch", icon: '<svg class="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="7 8 3 12 7 16"/><polyline points="17 8 21 12 17 16"/><line x1="3" y1="12" x2="21" y2="12"/></svg>' },
        { id: "pvHdrToolFadeBtn", tool: "fade", label: "Fade & Dip", icon: '<svg class="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19h16V5L4 19z" fill="currentColor" fill-opacity="0.28"/><path d="M4 19L20 5"/></svg>' },
        { id: "pvHdrToolReverseBtn", tool: "reverse", label: "Reverse", icon: '<svg class="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 5 4 9 8 13"/><line x1="4" y1="9" x2="20" y2="9"/><polyline points="16 11 20 15 16 19"/><line x1="20" y1="15" x2="4" y2="15"/></svg>' }
    ];
    defs.forEach(function(d) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.id = d.id;
        btn.setAttribute("data-pv-hdr-tool", d.tool);
        btn.className = "pv-mic-tool-tile";
        btn.innerHTML = '<span class="pv-rt-gold-btn w-6 h-6 rounded-full flex items-center justify-center shrink-0">' + d.icon + '</span><span class="text-[11px] font-extrabold text-white truncate">' + d.label + '</span>';
        btn.addEventListener("click", function(ev) {
            ev.stopPropagation();
            const dockOpen = Boolean(pvInlineRegionToolDock && !pvInlineRegionToolDock.classList.contains("hidden"));
            if (dockOpen && pvActiveInlineTool === d.tool) {
                if (pvFadeEditState.active) pvExitFadeRangeMode(false);
                if (pvInlineRegionToolDock) pvInlineRegionToolDock.classList.add("hidden");
                pvSyncHeaderToolButtonsUI();
                requestAnimationFrame(function() { resizeCanvases(); drawTimeline(); });
            } else {
                pvOpenInlineToolDock(d.tool);
            }
        });
        box.appendChild(btn);
    });
    if (mainEl && mainEl.parentNode === hdr.parentNode) {
        hdr.parentNode.insertBefore(box, mainEl);
    } else {
        hdr.insertAdjacentElement("afterend", box);
    }
}
pvMountMicHeaderToolButtons();

window.addEventListener("resize", function() {
    if (pvInlineRegionToolsMenu && !pvInlineRegionToolsMenu.classList.contains("hidden")) {
        pvPositionExpandedMenu();
    }
});

// Tap any empty space to hide Clip Tools menu while keeping selected track permanently highlighted in white
document.addEventListener("click", function(ev) {
    if (isRecording || isCountingIn) return;
    const t = ev.target;
    if (!t || typeof t.closest !== "function") return;
    if (t.closest("#waveformScrollArea, #dawTracksCanvas, .daw-track-card, #pvMicAudioToolsBox, #pvInlineRegionToolsMenu, #pvCopyDownSelectPanel, #pvInlineRegionToolDock, #pvRegionLoopControlBar, #pvPasteClipFloatingBar, #pvClipToolsQuickBtn, #pvNsPluginFabBtn, #pvNsPluginModal, header, footer, button, input, select, #audioSettingsModal, #recSetupModal, #vocalChainModal, #fruityLimiterModal, #latencyFixModal, #obsMicModal, #voiceCleanerModal, #timeSigModal, #newTrackModal")) {
        return;
    }
    if (pvInlineRegionToolsMenu && !pvInlineRegionToolsMenu.classList.contains("hidden")) {
        pvOpenInlineToolsMenu(false);
        dawMarkDirty();
    }
});

function pvToggleInlineToolsMenu(fromBtn) {
    if (!pvInlineRegionToolsMenu) return;
    const dockOpen = Boolean(pvInlineRegionToolDock && !pvInlineRegionToolDock.classList.contains("hidden"));
    if (!fromBtn && (pvFadeEditState.active || dockOpen)) {
        return;
    }
    pvOpenInlineToolsMenu(pvInlineRegionToolsMenu.classList.contains("hidden"), fromBtn);
}

function pvHandleWaveformClipTap(hit) {
    if (!pvIsCopyDownSelectMode) return false;
    if (pvCopyDownSelectedIds.has(hit.id)) pvCopyDownSelectedIds.delete(hit.id);
    else pvCopyDownSelectedIds.add(hit.id);
    if (pvCopyDownCountBadge) pvCopyDownCountBadge.textContent = pvCopyDownSelectedIds.size + " selected";
    return true;
}

function pvOpenInlineToolDock(toolName) {
    const reg = pvGetSelectedRegion();
    if (!reg) { showToast("Record or load a take first"); return; }
    pvEnsureBackup(reg);
    pvActiveInlineTool = toolName;
    pvDockFolded = false;
    if (pvInlineToolPanelsHost) pvInlineToolPanelsHost.classList.remove("hidden");
    if (pvFoldDockArrowBtn) pvFoldDockArrowBtn.textContent = "⌄";
    document.querySelectorAll("#pvInlineRtVerticalList .pv-inline-rt-row").forEach(function(r) {
        r.classList.toggle("rt-active", r.getAttribute("data-pv-inline-rt") === toolName);
    });
    document.querySelectorAll("#pvInlineToolPanelsHost .pv-inline-rt-panel").forEach(function(p) {
        p.classList.toggle("hidden", p.getAttribute("data-pv-inline-panel") !== toolName);
    });
    pvOpenInlineToolsMenu(false);
    if (pvInlineDockShowMenuBtn) pvInlineDockShowMenuBtn.classList.toggle("hidden", !pvIsDawOpen());
    if (pvInlineRegionToolDock) pvInlineRegionToolDock.classList.remove("hidden");
    if (toolName === "fade") pvEnterFadeRangeMode(reg);
    else if (pvFadeEditState.active) pvExitFadeRangeMode(false);
    pvSyncInlineControls();
    pvSyncHeaderToolButtonsUI();
    requestAnimationFrame(function() { resizeCanvases(); drawTimeline(); });
}

// Stop propagation inside floating menus so waveform scrubbing never fires accidentally
if (pvInlineRegionToolsMenu) {
    ["mousedown", "touchstart", "pointerdown"].forEach(function(evName) {
        pvInlineRegionToolsMenu.addEventListener(evName, function(ev) {
            ev.stopPropagation();
            if (performance.now() - pvMenuOpenedAt > 80) pvMenuReadyForClick = true;
        });
    });
    pvInlineRegionToolsMenu.addEventListener("click", function(ev) {
        const isKb = ev.detail === 0 && (performance.now() - pvMenuOpenedAt > 250);
        if (!pvMenuReadyForClick && !isKb) { ev.preventDefault(); ev.stopPropagation(); ev.stopImmediatePropagation(); }
    }, true);
}
if (pvCopyDownSelectPanel) {
    ["mousedown", "touchstart", "pointerdown"].forEach(function(evName) {
        pvCopyDownSelectPanel.addEventListener(evName, function(ev) { ev.stopPropagation(); });
    });
}
if (pvClipToolsQuickBtn) {
    ["mousedown", "touchstart", "pointerdown"].forEach(function(evName) {
        pvClipToolsQuickBtn.addEventListener(evName, function(ev) { ev.stopPropagation(); });
    });
    pvClipToolsQuickBtn.addEventListener("click", function(ev) { ev.stopPropagation(); pvToggleInlineToolsMenu(true); });
}
if (pvFoldMenuBtn) pvFoldMenuBtn.addEventListener("click", function() { pvOpenInlineToolsMenu(false); });
if (pvCloseInlineMenuBtn) pvCloseInlineMenuBtn.addEventListener("click", function() { pvOpenInlineToolsMenu(false); });
if (pvInlineDockShowMenuBtn) pvInlineDockShowMenuBtn.addEventListener("click", function() { pvOpenInlineToolsMenu(true, true); });
if (pvFoldDockArrowBtn) {
    pvFoldDockArrowBtn.addEventListener("click", function() {
        pvDockFolded = !pvDockFolded;
        if (pvInlineToolPanelsHost) pvInlineToolPanelsHost.classList.toggle("hidden", pvDockFolded);
        pvFoldDockArrowBtn.textContent = pvDockFolded ? "⌃" : "⌄";
        requestAnimationFrame(function() { resizeCanvases(); drawTimeline(); });
    });
}
if (pvCloseInlineDockBtn) {
    pvCloseInlineDockBtn.addEventListener("click", function() {
        if (pvFadeEditState.active) pvExitFadeRangeMode(false);
        if (pvInlineRegionToolDock) pvInlineRegionToolDock.classList.add("hidden");
        pvSyncHeaderToolButtonsUI();
        requestAnimationFrame(function() { resizeCanvases(); drawTimeline(); });
    });
}

// Capture-phase Fade & Dip Handle Dragging on Waveform
function pvFadePointerDown(ev) {
    if (!pvFadeEditState.active) return;
    const reg = timelineRegions.find(r => r.id === pvFadeEditState.regionId);
    if (!reg) return;
    const rect = waveformScrollArea.getBoundingClientRect();
    const cx = ev.touches && ev.touches.length ? ev.touches[0].clientX : ev.clientX;
    const cy = ev.touches && ev.touches.length ? ev.touches[0].clientY : ev.clientY;
    const lx = cx - rect.left;
    const ly = cy - rect.top;
    const anchorX = getPlayheadAnchorX(rect.width);
    const pps = getPixelsPerSecond();
    const xStart = anchorX + (reg.startTime - playheadTime) * pps;
    const baseW = Math.max(4, reg.duration * pps);
    const selX0 = xStart + (pvFadeEditState.startSec / Math.max(0.05, reg.duration)) * baseW;
    const selX1 = xStart + (pvFadeEditState.endSec / Math.max(0.05, reg.duration)) * baseW;
    const midY = rect.height * 0.5;
    const boxH = rect.height - 20;
    const maxHalfH = boxH * 0.45;
    const cands = [];
    const dStart = Math.abs(lx - selX0);
    const dEnd = Math.abs(lx - selX1);
    if (dStart <= 36) cands.push({ name: "start", dist: dStart });
    if (dEnd <= 36) cands.push({ name: "end", dist: dEnd });
    if ((pvFadeEditState.mode === "dip" || pvFadeEditState.mode === "smoothDip") && selX1 - selX0 > 12) {
        const cxPt = (selX0 + selX1) * 0.5;
        const cyPt = midY - pvFadeEditState.dipLevel * maxHalfH;
        const dC = Math.hypot(lx - cxPt, ly - cyPt);
        if (dC <= 44) cands.push({ name: "depth", dist: dC * 0.9 });
    }
    if (pvFadeEditState.mode === "smoothDip" && selX1 - selX0 > 12) {
        const rxPt = selX1 - pvFadeEditState.smoothRamp * (selX1 - selX0);
        const ryPt = midY - maxHalfH;
        const dR = Math.hypot(lx - rxPt, ly - ryPt);
        if (dR <= 44) cands.push({ name: "smoothRamp", dist: dR * 0.85 });
    }
    if (!cands.length) return;
    cands.sort(function(a, b) { return a.dist - b.dist; });
    let chosen = cands[0].name;
    if (chosen === "start" && dEnd <= 36 && Math.abs(dStart - dEnd) < 10) {
        chosen = lx >= (selX0 + selX1) * 0.5 ? "end" : "start";
    }
    pvFadeEditState.draggingHandle = chosen;
    ev.stopImmediatePropagation();
    if (ev.cancelable) ev.preventDefault();
}

function pvFadePointerMove(ev) {
    if (!pvFadeEditState.active || !pvFadeEditState.draggingHandle || pvIsDawOpen()) return;
    const reg = timelineRegions.find(r => r.id === pvFadeEditState.regionId);
    if (!reg) return;
    ev.stopImmediatePropagation();
    if (ev.cancelable) ev.preventDefault();
    const rect = waveformScrollArea.getBoundingClientRect();
    const cx = ev.touches && ev.touches.length ? ev.touches[0].clientX : ev.clientX;
    const cy = ev.touches && ev.touches.length ? ev.touches[0].clientY : ev.clientY;
    const lx = cx - rect.left;
    const ly = cy - rect.top;
    const anchorX = getPlayheadAnchorX(rect.width);
    const pps = getPixelsPerSecond();
    const xStart = anchorX + (reg.startTime - playheadTime) * pps;
    const baseW = Math.max(4, reg.duration * pps);
    const selX0 = xStart + (pvFadeEditState.startSec / Math.max(0.05, reg.duration)) * baseW;
    const selX1 = xStart + (pvFadeEditState.endSec / Math.max(0.05, reg.duration)) * baseW;
    const midY = rect.height * 0.5;
    const maxHalfH = (rect.height - 20) * 0.45;
    if (pvFadeEditState.draggingHandle === "depth") {
        const norm = (midY - ly) / Math.max(12, maxHalfH);
        pvFadeEditState.dipLevel = +Math.max(0, Math.min(0.95, norm)).toFixed(2);
    } else if (pvFadeEditState.draggingHandle === "smoothRamp") {
        const rawRamp = (selX1 - lx) / Math.max(1, selX1 - selX0);
        pvFadeEditState.smoothRamp = +Math.max(0.04, Math.min(0.48, rawRamp)).toFixed(3);
    } else {
        const tLocal = ((lx - xStart) / Math.max(1, baseW)) * reg.duration;
        const minSpan = Math.min(0.1, reg.duration * 0.08);
        if (pvFadeEditState.draggingHandle === "start") {
            pvFadeEditState.startSec = Math.max(0, Math.min(pvFadeEditState.endSec - minSpan, tLocal));
        } else {
            pvFadeEditState.endSec = Math.max(pvFadeEditState.startSec + minSpan, Math.min(reg.duration, tLocal));
        }
    }
    pvSyncFadeRangeUI();
    drawTimeline();
}

function pvFadePointerUp() {
    if (!pvFadeEditState.draggingHandle || pvIsDawOpen()) return;
    pvFadeEditState.draggingHandle = null;
    if (isPlaying && pvFadeEditState.mode !== "none") startPlayback(playheadTime);
}

if (waveformScrollArea) {
    waveformScrollArea.addEventListener("mousedown", pvFadePointerDown, true);
    waveformScrollArea.addEventListener("touchstart", pvFadePointerDown, { capture: true, passive: false });
}
window.addEventListener("mousemove", pvFadePointerMove, true);
window.addEventListener("touchmove", pvFadePointerMove, { capture: true, passive: false });
window.addEventListener("mouseup", pvFadePointerUp, true);
window.addEventListener("touchend", pvFadePointerUp, true);

// --- 12 Clip & Region Tools Action Handlers ---
const pvSplitBtn = document.getElementById("pvSplitRegionBtn");
if (pvSplitBtn) pvSplitBtn.addEventListener("click", function() {
    const reg = pvGetSelectedRegion();
    if (!reg || !reg.pcmData || reg.pcmData.length < 64) { showToast("Select a clip first"); return; }
    const rel = playheadTime - reg.startTime;
    if (rel <= 0.05 || rel >= reg.duration - 0.05) { showToast("Move playhead inside the clip to split"); return; }
    pushHistorySnapshot();
    const frac = rel / Math.max(0.05, reg.duration);
    const cutIdx = Math.max(1, Math.min(reg.pcmData.length - 1, Math.floor(frac * reg.pcmData.length)));
    const leftPcm = reg.pcmData.slice(0, cutIdx);
    const rightPcm = reg.pcmData.slice(cutIdx);
    const leftDur = rel;
    const rightDur = Math.max(0.05, reg.duration - rel);
    const rightReg = cloneRegion(reg);
    rightReg.id = "take_" + Date.now() + "_r";
    rightReg.trackId = reg.trackId || reg.id;
    rightReg.startTime = reg.startTime + leftDur;
    rightReg.duration = rightDur;
    rightReg.pcmData = rightPcm;
    rightReg.rawPcmData = rightPcm;
    rightReg.origPcmBackup = rightPcm;
    rightReg.visualPcm = rightPcm;
    rightReg._audioBuffer = null;
    rightReg._pvVisPeaks = null;
    rightReg._rtOrigPcmBackup = null;
    reg.duration = leftDur;
    reg.pcmData = leftPcm;
    reg.rawPcmData = leftPcm;
    reg.origPcmBackup = leftPcm;
    reg.visualPcm = leftPcm;
    reg._audioBuffer = null;
    reg._pvVisPeaks = null;
    reg._rtOrigPcmBackup = null;
    const idx = timelineRegions.indexOf(reg);
    timelineRegions.splice(idx + 1, 0, rightReg);
    selectedRegionId = rightReg.id;
    pvOpenInlineToolsMenu(false);
    dawState.lastTrackSig = "";
    renderTakesDashboard(); drawTimeline(); drawVcWaveformPreview();
    if (isPlaying) startPlayback(playheadTime);
    showToast("Split clip on same track!");
});

const pvLoopBtn = document.getElementById("pvLoopRegionBtn");
if (pvLoopBtn) pvLoopBtn.addEventListener("click", function() {
    const reg = pvGetSelectedRegion();
    if (!reg) { showToast("Select a clip first"); return; }
    pvOpenInlineToolsMenu(false);
    if (pvRegionLoopControlBar) pvRegionLoopControlBar.classList.remove("hidden");
    pvSyncLoopBarUI();
});
if (pvCloseRegionLoopBarBtn) pvCloseRegionLoopBarBtn.addEventListener("click", function() {
    if (pvRegionLoopControlBar) pvRegionLoopControlBar.classList.add("hidden");
});
document.querySelectorAll(".pv-reg-loop-opt-btn").forEach(function(btn) {
    btn.addEventListener("click", function() {
        const reg = pvGetSelectedRegion();
        if (!reg) return;
        pushHistorySnapshot();
        reg.loopCount = Math.max(1, Math.min(16, parseInt(btn.getAttribute("data-pv-reg-loop"), 10) || 1));
        pvSyncLoopBarUI();
        dawMarkDirty(); drawTimeline();
        if (isPlaying) startPlayback(playheadTime);
        showToast(reg.loopCount <= 1 ? "Loop cleared (1x)" : ("Region loop set to " + reg.loopCount + "x"));
    });
});

const pvCopyBtn = document.getElementById("pvCopyRegionBtn");
if (pvCopyBtn) pvCopyBtn.addEventListener("click", function() {
    const reg = pvGetSelectedRegion();
    if (!reg) { showToast("Select a clip first"); return; }
    pvCopiedRegionClipboard = cloneRegion(reg);
    pvOpenInlineToolsMenu(false);
    if (pvPasteClipBtnLabel) pvPasteClipBtnLabel.textContent = "Copied: " + (reg.label || "Take");
    if (pvPasteClipFloatingBar) pvPasteClipFloatingBar.classList.remove("hidden");
    showToast("Clip copied — move playhead and tap Paste");
});
if (pvPasteClipHereBtn) pvPasteClipHereBtn.addEventListener("click", function() {
    if (!pvCopiedRegionClipboard) return;
    pushHistorySnapshot();
    const targetReg = pvGetSelectedRegion();
    const pasted = cloneRegion(pvCopiedRegionClipboard);
    pasted.id = "take_" + Date.now() + "_p";
    pasted.trackId = targetReg ? (targetReg.trackId || targetReg.id) : (pvCopiedRegionClipboard.trackId || pasted.id);
    pasted.startTime = Math.max(0, playheadTime);
    timelineRegions.push(pasted);
    selectedRegionId = pasted.id;
    dawState.lastTrackSig = "";
    renderTakesDashboard(); drawTimeline(); drawVcWaveformPreview();
    if (isPlaying) startPlayback(playheadTime);
    showToast("Pasted clip on same track!");
});
if (pvDismissPasteBarBtn) pvDismissPasteBarBtn.addEventListener("click", function() {
    pvCopiedRegionClipboard = null;
    if (pvPasteClipFloatingBar) pvPasteClipFloatingBar.classList.add("hidden");
});

const pvCopyDownBtn = document.getElementById("pvCopyDownRegionBtn");
if (pvCopyDownBtn) pvCopyDownBtn.addEventListener("click", function() {
    const reg = pvGetSelectedRegion();
    if (!reg) { showToast("Select a clip first"); return; }
    pvIsCopyDownSelectMode = true;
    pvCopyDownSelectedIds.clear();
    pvCopyDownSelectedIds.add(reg.id);
    if (pvCopyDownCountBadge) pvCopyDownCountBadge.textContent = "1 selected";
    pvOpenInlineToolsMenu(false);
    pvPositionExpandedMenu();
    if (pvCopyDownSelectPanel) pvCopyDownSelectPanel.classList.remove("hidden");
    dawMarkDirty(); drawTimeline();
    showToast("Tap clips to select, then choose Yes Copy or No Copy");
});
if (pvConfirmCopyDownYesBtn) pvConfirmCopyDownYesBtn.addEventListener("click", function() {
    if (pvCopyDownSelectedIds.size === 0) { showToast("Select at least 1 clip"); return; }
    pushHistorySnapshot();
    let count = 0;
    const existingLanes = pvGetDawTrackLanes().length;
    pvCopyDownSelectedIds.forEach(function(id) {
        const orig = timelineRegions.find(r => r.id === id);
        if (!orig) return;
        const copy = cloneRegion(orig);
        const newId = "take_" + Date.now() + "_cd_" + count;
        copy.id = newId;
        copy.trackId = newId;
        copy.color = DAW_TRACK_COLORS[(existingLanes + count) % DAW_TRACK_COLORS.length];
        timelineRegions.push(copy);
        selectedRegionId = copy.id;
        count++;
    });
    pvIsCopyDownSelectMode = false;
    pvCopyDownSelectedIds.clear();
    if (pvCopyDownSelectPanel) pvCopyDownSelectPanel.classList.add("hidden");
    dawState.lastTrackSig = "";
    renderTakesDashboard(); drawTimeline(); drawVcWaveformPreview();
    if (isPlaying) startPlayback(playheadTime);
    showToast("Copied " + count + " clip(s) down to new track!");
});
if (pvCancelCopyDownNoBtn) pvCancelCopyDownNoBtn.addEventListener("click", function() {
    pvIsCopyDownSelectMode = false;
    pvCopyDownSelectedIds.clear();
    if (pvCopyDownSelectPanel) pvCopyDownSelectPanel.classList.add("hidden");
    dawMarkDirty(); drawTimeline();
});

const pvDupBtn = document.getElementById("pvDupRegionBtn");
if (pvDupBtn) pvDupBtn.addEventListener("click", function() {
    const reg = pvGetSelectedRegion();
    if (!reg) { showToast("Select a clip first"); return; }
    pushHistorySnapshot();
    const dup = cloneRegion(reg);
    dup.id = "take_" + Date.now() + "_d";
    dup.trackId = reg.trackId || reg.id;
    const reps = Math.max(1, Math.min(16, parseInt(reg.loopCount, 10) || 1));
    dup.startTime = reg.startTime + (Number(reg.duration) || 0) * reps;
    timelineRegions.push(dup);
    selectedRegionId = dup.id;
    pvOpenInlineToolsMenu(false);
    dawState.lastTrackSig = "";
    renderTakesDashboard(); drawTimeline(); drawVcWaveformPreview();
    if (isPlaying) startPlayback(playheadTime);
    showToast("Duplicated clip on same track!");
});

const pvDelBtn = document.getElementById("pvDelRegionBtn");
if (pvDelBtn) pvDelBtn.addEventListener("click", function() {
    const reg = pvGetSelectedRegion();
    if (!reg) return;
    const delTid = reg.trackId || reg.id;
    pushHistorySnapshot();
    timelineRegions = timelineRegions.filter(r => r.id !== reg.id);
    const sameTrackRemaining = timelineRegions.filter(r => (r.trackId || r.id) === delTid);
    if (sameTrackRemaining.length === 0) {
        if (typeof window.nsStopTrackCustomFrames === "function") window.nsStopTrackCustomFrames(delTid);
        if (pvLockedRecTrackId === delTid) { pvLockedRecTrackId = null; pvLockedRecColor = null; }
    }
    if (sameTrackRemaining.length > 0) {
        selectedRegionId = sameTrackRemaining[sameTrackRemaining.length - 1].id;
    } else {
        selectedRegionId = timelineRegions.length ? timelineRegions[timelineRegions.length - 1].id : null;
    }
    pvOpenInlineToolsMenu(false);
    if (pvFadeEditState.active) pvExitFadeRangeMode(false);
    if (pvInlineRegionToolDock) pvInlineRegionToolDock.classList.add("hidden");
    dawState.lastTrackSig = "";
    renderTakesDashboard(); dawMarkDirty(); drawTimeline(); drawVcWaveformPreview();
    if (isPlaying) {
        if (timelineRegions.length > 0 && getMaxTimelineEnd() > 0.05) startPlayback(playheadTime);
        else stopPlayback(false);
    }
    showToast("Deleted selected clip");
});

document.querySelectorAll("#pvInlineRtVerticalList .pv-inline-rt-row[data-pv-inline-rt]").forEach(function(btn) {
    btn.addEventListener("click", function() {
        pvOpenInlineToolDock(btn.getAttribute("data-pv-inline-rt"));
    });
});

if (pvInlineResetRegionBtn) pvInlineResetRegionBtn.addEventListener("click", function() {
    const reg = pvGetSelectedRegion();
    if (!reg) return;
    pushHistorySnapshot();
    reg._gainDb = 0;
    reg._transposeSt = 0;
    reg.stretchRate = 1.0;
    if (reg._rtOrigPcmBackup) {
        const restored = new Float32Array(reg._rtOrigPcmBackup);
        reg.pcmData = restored;
        reg.visualPcm = restored;
        reg._audioBuffer = null;
        reg._pvVisPeaks = null;
        if (typeof reg._rtOrigDurBackup === "number") reg.duration = reg._rtOrigDurBackup;
        if (typeof reg._rtOrigStartBackup === "number") reg.startTime = reg._rtOrigStartBackup;
    }
    if (pvFadeEditState.active) pvEnterFadeRangeMode(reg);
    pvSyncInlineControls();
    dawMarkDirty(); drawTimeline();
    if (isPlaying) startPlayback(playheadTime);
    showToast("Reset region adjustments");
});

// Gain, Transpose, Stretch, Shift, Fade & Dip, Reverse Controls
const pvInGainSlider = document.getElementById("pvInGainSlider");
if (pvInGainSlider) {
    pvInGainSlider.addEventListener("input", function() {
        const reg = pvGetSelectedRegion(); if (!reg) return;
        reg._gainDb = parseFloat(pvInGainSlider.value) || 0;
        pvSyncInlineControls(); dawMarkDirty(); drawTimeline();
    });
    pvInGainSlider.addEventListener("change", function() { if (isPlaying) startPlayback(playheadTime); });
}
document.querySelectorAll("[data-pv-gain-preset]").forEach(function(b) {
    b.addEventListener("click", function() {
        const reg = pvGetSelectedRegion(); if (!reg) return;
        pushHistorySnapshot();
        reg._gainDb = parseFloat(b.getAttribute("data-pv-gain-preset")) || 0;
        pvSyncInlineControls(); dawMarkDirty(); drawTimeline();
        if (isPlaying) startPlayback(playheadTime);
    });
});

const pvInTransposeSlider = document.getElementById("pvInTransposeSlider");
if (pvInTransposeSlider) {
    pvInTransposeSlider.addEventListener("input", function() {
        const reg = pvGetSelectedRegion(); if (!reg) return;
        reg._transposeSt = parseInt(pvInTransposeSlider.value, 10) || 0;
        pvSyncInlineControls();
    });
    pvInTransposeSlider.addEventListener("change", function() { if (isPlaying) startPlayback(playheadTime); });
}
document.querySelectorAll("[data-pv-tr-preset]").forEach(function(b) {
    b.addEventListener("click", function() {
        const reg = pvGetSelectedRegion(); if (!reg) return;
        pushHistorySnapshot();
        reg._transposeSt = parseInt(b.getAttribute("data-pv-tr-preset"), 10) || 0;
        pvSyncInlineControls();
        if (isPlaying) startPlayback(playheadTime);
    });
});

const pvInStretchSlider = document.getElementById("pvInStretchSlider");
if (pvInStretchSlider) {
    pvInStretchSlider.addEventListener("input", function() {
        const reg = pvGetSelectedRegion(); if (!reg) return;
        pvEnsureBackup(reg);
        const rate = Math.max(0.5, Math.min(2.0, parseFloat(pvInStretchSlider.value) || 1.0));
        reg.stretchRate = rate;
        if (typeof reg._rtOrigDurBackup === "number") reg.duration = Math.max(0.05, reg._rtOrigDurBackup / rate);
        pvSyncInlineControls(); dawMarkDirty(); drawTimeline();
    });
    pvInStretchSlider.addEventListener("change", function() { if (isPlaying) startPlayback(playheadTime); });
}
document.querySelectorAll("[data-pv-st-preset]").forEach(function(b) {
    b.addEventListener("click", function() {
        const reg = pvGetSelectedRegion(); if (!reg) return;
        pushHistorySnapshot(); pvEnsureBackup(reg);
        const rate = Math.max(0.5, Math.min(2.0, parseFloat(b.getAttribute("data-pv-st-preset")) || 1.0));
        reg.stretchRate = rate;
        if (typeof reg._rtOrigDurBackup === "number") reg.duration = Math.max(0.05, reg._rtOrigDurBackup / rate);
        pvSyncInlineControls(); dawMarkDirty(); drawTimeline();
        if (isPlaying) startPlayback(playheadTime);
    });
});

const pvInShiftSlider = document.getElementById("pvInShiftSlider");
if (pvInShiftSlider) {
    pvInShiftSlider.addEventListener("input", function() {
        const reg = pvGetSelectedRegion(); if (!reg) return;
        reg.startTime = Math.max(0, parseFloat(pvInShiftSlider.value) || 0);
        pvSyncInlineControls(); dawMarkDirty(); drawTimeline();
    });
    pvInShiftSlider.addEventListener("change", function() { if (isPlaying) startPlayback(playheadTime); });
}
document.querySelectorAll("[data-pv-shift-nudge]").forEach(function(b) {
    b.addEventListener("click", function() {
        const reg = pvGetSelectedRegion(); if (!reg) return;
        pushHistorySnapshot();
        reg.startTime = Math.max(0, (Number(reg.startTime) || 0) + (parseFloat(b.getAttribute("data-pv-shift-nudge")) || 0));
        pvSyncInlineControls(); dawMarkDirty(); drawTimeline();
        if (isPlaying) startPlayback(playheadTime);
    });
});

const pvSetFadeMode = function(m) {
    const reg = timelineRegions.find(r => r.id === pvFadeEditState.regionId) || pvGetSelectedRegion();
    if (!reg) return;
    if (!pvFadeEditState.active) pvEnterFadeRangeMode(reg);
    pvFadeEditState.mode = m;
    if (m === "smoothDip") pvFadeEditState.smoothRamp = 0.12;
    pvSyncFadeRangeUI(); dawMarkDirty(); drawTimeline();
    if (isPlaying) startPlayback(playheadTime);
};
const pvFadeInBtn = document.getElementById("pvInFadeInModeBtn");
const pvFadeOutBtn = document.getElementById("pvInFadeOutModeBtn");
const pvFadeDipBtn = document.getElementById("pvInFadeDipModeBtn");
const pvFadeSmoothDipBtn = document.getElementById("pvInFadeSmoothDipModeBtn");
const pvFadeCancelBtn = document.getElementById("pvInFadeCancelBtn");
const pvFadeApplyBtn = document.getElementById("pvInFadeApplyBtn");
if (pvFadeInBtn) pvFadeInBtn.addEventListener("click", function() { pvSetFadeMode("in"); });
if (pvFadeOutBtn) pvFadeOutBtn.addEventListener("click", function() { pvSetFadeMode("out"); });
if (pvFadeDipBtn) pvFadeDipBtn.addEventListener("click", function() { pvSetFadeMode("dip"); });
if (pvFadeSmoothDipBtn) pvFadeSmoothDipBtn.addEventListener("click", function() { pvSetFadeMode("smoothDip"); });
if (pvFadeCancelBtn) pvFadeCancelBtn.addEventListener("click", function() {
    pvExitFadeRangeMode(true);
    if (pvInlineRegionToolDock) pvInlineRegionToolDock.classList.add("hidden");
    pvSyncHeaderToolButtonsUI();
    dawMarkDirty();
});
if (pvFadeApplyBtn) pvFadeApplyBtn.addEventListener("click", function() {
    const reg = timelineRegions.find(r => r.id === pvFadeEditState.regionId) || pvGetSelectedRegion();
    if (!reg || !reg.pcmData || pvFadeEditState.mode === "none") { showToast("Choose Fade In, Fade Out, Dip or Smooth Dip first"); return; }
    pushHistorySnapshot(); pvEnsureBackup(reg);
    const baked = pvApplyCurvedFadeToPcm(reg.pcmData, reg.duration, pvFadeEditState.startSec, pvFadeEditState.endSec, pvFadeEditState.mode, pvFadeEditState.dipLevel, pvFadeEditState);
    reg.pcmData = baked;
    reg.visualPcm = baked;
    reg._audioBuffer = null;
    reg._pvVisPeaks = null;
    pvExitFadeRangeMode(true);
    if (pvInlineRegionToolDock) pvInlineRegionToolDock.classList.add("hidden");
    pvSyncHeaderToolButtonsUI();
    dawMarkDirty(); drawTimeline();
    if (isPlaying) startPlayback(playheadTime);
    showToast("Applied Fade & Dip to clip!");
});

const pvRevBtn = document.getElementById("pvInToggleReverseBtn");
if (pvRevBtn) pvRevBtn.addEventListener("click", function() {
    const reg = pvGetSelectedRegion();
    if (!reg || !reg.pcmData || reg.pcmData.length < 4) return;
    pushHistorySnapshot(); pvEnsureBackup(reg);
    const rev = new Float32Array(reg.pcmData.length);
    for (let i = 0, n = reg.pcmData.length; i < n; i++) rev[i] = reg.pcmData[n - 1 - i];
    reg.pcmData = rev;
    reg.visualPcm = rev;
    reg._audioBuffer = null;
    reg._pvVisPeaks = null;
    dawMarkDirty(); drawTimeline();
    if (isPlaying) startPlayback(playheadTime);
    showToast("Reversed clip audio!");
});

// --- Default First Page (Audio Workstation) + Mic Recorder Navigation ---
function pvSwitchToAudioWorkstation() {
    if (pvFadeEditState.active) pvExitFadeRangeMode(false);
    if (pvInlineRegionToolDock) pvInlineRegionToolDock.classList.add("hidden");
    pvOpenInlineToolsMenu(false);
    pvSyncHeaderToolButtonsUI();
    if (takesDashboardModal) {
        takesDashboardModal.classList.remove("hidden");
        dawState.lastTrackSig = "";
        renderTakesDashboard();
        dawMarkDirty();
    }
    if (typeof pvRefreshDawMixerStrip === "function") pvRefreshDawMixerStrip();
}
function pvSwitchToMicRecorder() {
    if (pvFadeEditState.active) pvExitFadeRangeMode(false);
    if (pvInlineRegionToolDock) pvInlineRegionToolDock.classList.add("hidden");
    pvOpenInlineToolsMenu(false);
    pvSyncHeaderToolButtonsUI();
    if (takesDashboardModal) takesDashboardModal.classList.add("hidden");
    if (typeof pvRefreshDawMixerStrip === "function") pvRefreshDawMixerStrip();
    if (typeof pvLoadEffectsForSelectedTrack === "function") pvLoadEffectsForSelectedTrack();
    requestAnimationFrame(function() { resizeCanvases(); drawTimeline(); });
}

if (openTakesDashboardBtn) {
    openTakesDashboardBtn.addEventListener("click", function(ev) {
        ev.preventDefault();
        ev.stopImmediatePropagation();
        if (pvIsDawOpen()) pvSwitchToMicRecorder();
        else pvSwitchToAudioWorkstation();
    }, true);
}

if (micButton) {
    micButton.addEventListener("click", function(ev) {
        if (isRecording || isCountingIn) return;
        const sel = selectedRegionId ? timelineRegions.find(r => r.id === selectedRegionId) : null;
        if (!sel) {
            ev.preventDefault();
            ev.stopImmediatePropagation();
            showToast("Select a track or tap + to open a new track first!");
            if (pvIsDawOpen() && newTrackModal) newTrackModal.classList.remove("hidden");
            return;
        }
        pvLockedRecTrackId = sel.trackId || sel.id;
        pvLockedRecColor = sel.color || null;
        pvLockedRecVolume = typeof sel.volume === "number" ? sel.volume : 1.0;
        if (pvIsDawOpen()) {
            pvSwitchToMicRecorder();
        }
    }, true);
}

// --- Per-Track Isolated Effects, Stereo Pan & Master Anti-Scratch Soft-Limiter ---
const pvTrackDspStore = new Map();
const pvTrackAudioChains = new Map();
const pvTrackPanners = new Map();
let pvMasterAntiScratchBus = null;
let pvMasterAntiScratchCtx = null;

function pvEnsureMasterAntiScratchBus(ctx) {
    if (pvMasterAntiScratchBus && pvMasterAntiScratchCtx === ctx) return pvMasterAntiScratchBus;
    const inGain = ctx.createGain();
    inGain.gain.value = 1.0;
    const busComp = ctx.createDynamicsCompressor();
    busComp.threshold.value = -10.0;
    busComp.knee.value = 14;
    busComp.ratio.value = 3.5;
    busComp.attack.value = 0.006;
    busComp.release.value = 0.12;
    const lim = ctx.createDynamicsCompressor();
    lim.threshold.value = -1.2;
    lim.knee.value = 3;
    lim.ratio.value = 20;
    lim.attack.value = 0.001;
    lim.release.value = 0.07;
    const safetyOut = ctx.createGain();
    safetyOut.gain.value = 0.96;
    inGain.connect(busComp);
    busComp.connect(lim);
    lim.connect(safetyOut);
    const masterDest = (typeof playAnalyser !== "undefined" && playAnalyser && playAnalyser.context === ctx) ? playAnalyser : ctx.destination;
    safetyOut.connect(masterDest);
    pvMasterAntiScratchBus = { input: inGain, busComp, lim, safetyOut };
    pvMasterAntiScratchCtx = ctx;
    return pvMasterAntiScratchBus;
}

function pvUpdateAntiScratchHeadroom(ctx, activeCount) {
    const bus = pvEnsureMasterAntiScratchBus(ctx);
    const n = Math.max(1, parseInt(activeCount, 10) || 1);
    const targetGain = n <= 1 ? 1.0 : Math.max(0.035, 1.0 / Math.pow(n, 0.82));
    try {
        bus.input.gain.cancelScheduledValues(ctx.currentTime);
        bus.input.gain.setTargetAtTime(targetGain, ctx.currentTime, 0.018);
    } catch (_) { bus.input.gain.value = targetGain; }
}

function pvGetLiveDspStateRefs() {
    return {
        vc: (typeof vocalChainState !== "undefined" && vocalChainState) ? vocalChainState
            : ((typeof vcState !== "undefined" && vcState) ? vcState
            : ((typeof vocalChain !== "undefined" && vocalChain) ? vocalChain : null)),
        fl: (typeof fruityLimiterState !== "undefined" && fruityLimiterState) ? fruityLimiterState
            : ((typeof flState !== "undefined" && flState) ? flState : null),
        obs: (typeof obsMicState !== "undefined" && obsMicState) ? obsMicState
            : ((typeof obsState !== "undefined" && obsState) ? obsState : null),
        vcEn: (typeof voiceCleanerState !== "undefined" && voiceCleanerState) ? voiceCleanerState
            : ((typeof vcCleanerState !== "undefined" && vcCleanerState) ? vcCleanerState : null)
    };
}

function pvCloneDspState() {
    const refs = pvGetLiveDspStateRefs();
    return {
        vc: refs.vc ? JSON.parse(JSON.stringify(refs.vc)) : null,
        fl: refs.fl ? JSON.parse(JSON.stringify(refs.fl)) : null,
        obs: refs.obs ? JSON.parse(JSON.stringify(refs.obs)) : null,
        vcEn: refs.vcEn ? JSON.parse(JSON.stringify(refs.vcEn)) : null
    };
}

function pvTrackHasActiveEffects(st) {
    if (!st) return false;
    if (st.vc && (st.vc.enabled || st.vc.autoTune || st.vc.reverb || st.vc.delay || st.vc.eqEnabled || st.vc.compEnabled || st.vc.deEsser || st.vc.satEnabled || (st.vc.preset && st.vc.preset !== "off" && st.vc.preset !== "none"))) return true;
    if (st.fl && (st.fl.enabled || st.fl.limEnabled || st.fl.compEnabled)) return true;
    if (st.obs && (st.obs.enabled || st.obs.noiseGate || st.obs.compEnabled || st.obs.eqEnabled)) return true;
    if (st.vcEn && (st.vcEn.enabled || (Number(st.vcEn.noisePct) || 0) > 0)) return true;
    return false;
}

function pvApplySavedStateToChainNodes(chain, ctx, st) {
    if (!chain || !ctx || !st) return;
    const refs = pvGetLiveDspStateRefs();
    const bakVC = refs.vc ? JSON.parse(JSON.stringify(refs.vc)) : null;
    const bakFL = refs.fl ? JSON.parse(JSON.stringify(refs.fl)) : null;
    const bakOBS = refs.obs ? JSON.parse(JSON.stringify(refs.obs)) : null;
    const bakVCEn = refs.vcEn ? JSON.parse(JSON.stringify(refs.vcEn)) : null;
    try {
        if (refs.vc && st.vc) Object.assign(refs.vc, st.vc);
        if (refs.fl && st.fl) Object.assign(refs.fl, st.fl);
        if (refs.obs && st.obs) Object.assign(refs.obs, st.obs);
        if (refs.vcEn && st.vcEn) Object.assign(refs.vcEn, st.vcEn);
        if (typeof applyVocalChainToNodes === "function") applyVocalChainToNodes(chain, ctx);
    } finally {
        if (refs.vc && bakVC) Object.assign(refs.vc, bakVC);
        if (refs.fl && bakFL) Object.assign(refs.fl, bakFL);
        if (refs.obs && bakOBS) Object.assign(refs.obs, bakOBS);
        if (refs.vcEn && bakVCEn) Object.assign(refs.vcEn, bakVCEn);
    }
}

function pvCreateSafeTrackDspChain(ctx, destNode) {
    if (typeof createVocalChainNodes !== "function" || !ctx || !destNode) return null;
    try {
        const ch = createVocalChainNodes(ctx, destNode, false);
        if (ch && ch.input) return ch;
    } catch (_) {}
    try {
        const ch = createVocalChainNodes(ctx, false, destNode);
        if (ch && ch.input) return ch;
    } catch (_) {}
    try {
        const ch = createVocalChainNodes(ctx, destNode);
        if (ch && ch.input) return ch;
    } catch (_) {}
    return null;
}

function pvGetTrackDspInput(ctx, reg) {
    const tid = (reg && (reg.trackId || reg.id)) || "_default";
    const masterBus = pvEnsureMasterAntiScratchBus(ctx);
    let entry = pvTrackAudioChains.get(tid);
    if (!entry || entry.ctx !== ctx) {
        const trackIn = ctx.createGain();
        const panner = (typeof ctx.createStereoPanner === "function") ? ctx.createStereoPanner() : ctx.createGain();
        if (panner.pan) panner.pan.value = Math.max(-1, Math.min(1, Number(reg && reg.pan) || 0));
        trackIn.connect(panner);
        panner.connect(masterBus.input);
        entry = { ctx, trackIn, panner, dspChain: null, usingDsp: false };
        pvTrackAudioChains.set(tid, entry);
        pvTrackPanners.set(tid, panner);
    }
    if (entry.panner && entry.panner.pan && reg) {
        entry.panner.pan.value = Math.max(-1, Math.min(1, Number(reg.pan) || 0));
    }
    const st = pvTrackDspStore.get(tid);
    const needsDsp = pvTrackHasActiveEffects(st);
    if (needsDsp) {
        if (!entry.dspChain) {
            entry.dspChain = pvCreateSafeTrackDspChain(ctx, entry.panner);
            if (entry.dspChain && entry.dspChain.output && typeof entry.dspChain.output.connect === "function") {
                try { entry.dspChain.output.disconnect(); } catch (_) {}
                try { entry.dspChain.output.connect(entry.panner); } catch (_) {}
            }
        }
        if (entry.dspChain && entry.dspChain.input) {
            if (!entry.usingDsp) {
                try { entry.trackIn.disconnect(); } catch (_) {}
                try {
                    entry.trackIn.connect(entry.dspChain.input);
                    entry.usingDsp = true;
                } catch (_) {
                    try { entry.trackIn.connect(entry.panner); } catch (__) {}
                    entry.usingDsp = false;
                }
            }
            try { pvApplySavedStateToChainNodes(entry.dspChain, ctx, st); } catch (_) {}
        }
    } else if (entry.usingDsp) {
        try { entry.trackIn.disconnect(); } catch (_) {}
        try { entry.trackIn.connect(entry.panner); } catch (_) {}
        entry.usingDsp = false;
    }
    return entry.trackIn;
}

function pvSetTrackLivePan(trackId, panVal) {
    const p = pvTrackPanners.get(trackId);
    if (p && p.pan) {
        const v = Math.max(-1, Math.min(1, Number(panVal) || 0));
        try { p.pan.setTargetAtTime(v, p.context.currentTime, 0.01); } catch (_) { p.pan.value = v; }
    }
}

function pvSaveCurrentEffectsToSelectedTrack() {
    const reg = pvGetSelectedRegion();
    if (!reg) {
        if (playDspChain && playAudioCtx) applyVocalChainToNodes(playDspChain, playAudioCtx);
        return;
    }
    const tid = reg.trackId || reg.id;
    const snap = pvCloneDspState();
    pvTrackDspStore.set(tid, snap);
    if (playAudioCtx) pvGetTrackDspInput(playAudioCtx, reg);
}

function pvLoadEffectsForSelectedTrack() {
    const reg = pvGetSelectedRegion();
    if (!reg) return;
    const tid = reg.trackId || reg.id;
    const st = pvTrackDspStore.get(tid);
    if (!st) return;
    const refs = pvGetLiveDspStateRefs();
    if (refs.vc && st.vc) Object.assign(refs.vc, JSON.parse(JSON.stringify(st.vc)));
    if (refs.fl && st.fl) Object.assign(refs.fl, JSON.parse(JSON.stringify(st.fl)));
    if (refs.obs && st.obs) Object.assign(refs.obs, JSON.parse(JSON.stringify(st.obs)));
    if (refs.vcEn && st.vcEn) Object.assign(refs.vcEn, JSON.parse(JSON.stringify(st.vcEn)));
    if (typeof updateVocalChainUI === "function") updateVocalChainUI();
    if (typeof updateFruityLimiterUI === "function") updateFruityLimiterUI();
    if (typeof updateObsMicUI === "function") updateObsMicUI();
    if (typeof updateVoiceCleanerUI === "function") updateVoiceCleanerUI();
}

function pvGetSelectedTrackLimComp() {
    const reg = pvGetSelectedRegion();
    if (reg) {
        const entry = pvTrackAudioChains.get(reg.trackId || reg.id);
        if (entry && entry.usingDsp && entry.dspChain && entry.dspChain.limComp) return entry.dspChain.limComp;
    }
    return playDspChain ? playDspChain.limComp : null;
}

// --- Audio Workstation Clip Tools Overlay & Fade/Dip Pointer Engine ---
let pvDawActivePtrId = null;
let pvDawTapDownX = 0;
let pvDawTapDownY = 0;
let pvDawTapMoved = false;

function pvGetDawFadeMetrics() {
    if (!dawTracksCanvas || !pvFadeEditState.active) return null;
    const lanes = pvGetDawTrackLanes();
    let reg = null, laneIdx = -1;
    for (let i = 0; i < lanes.length; i++) {
        const found = lanes[i].regions.find(r => r.id === pvFadeEditState.regionId);
        if (found) { reg = found; laneIdx = i; break; }
    }
    if (!reg || laneIdx < 0) return null;
    const rect = dawTracksCanvas.getBoundingClientRect();
    const isMx = (typeof window.pvIsDawMixerOpen === "function" && window.pvIsDawMixerOpen());
    const rowH = isMx && typeof window.pvGetDawMixerTargetHeight === "function" ? window.pvGetDawMixerTargetHeight() : DAW_TRACK_ROW_HEIGHT;
    const rowTop = (isMx ? 0 : laneIdx * rowH) + 8;
    const clipH = rowH - 16;
    const midY = rowTop + clipH * 0.5;
    const selX0 = dawTimeToScreenX(reg.startTime + pvFadeEditState.startSec);
    const selX1 = dawTimeToScreenX(reg.startTime + pvFadeEditState.endSec);
    return { reg, laneIdx, rect, rowTop, clipH, midY, selX0, selX1 };
}

function pvDrawDawClipToolsOverlay() {
    if (!dawTracksCtx || !dawTracksCanvas) return;
    const allLanes = pvGetDawTrackLanes();
    const isMx = (typeof window.pvIsDawMixerOpen === "function" && window.pvIsDawMixerOpen());
    let lanes = allLanes;
    let rowH = DAW_TRACK_ROW_HEIGHT;
    if (isMx && allLanes.length > 0) {
        const selLane = allLanes.find(l => l.regions.some(r => r.id === selectedRegionId)) || allLanes[0];
        lanes = [selLane];
        rowH = (typeof window.pvGetDawMixerTargetHeight === "function") ? window.pvGetDawMixerTargetHeight() : DAW_TRACK_ROW_HEIGHT;
    }
    lanes.forEach(function(lane, laneIdx) {
        const rowTop = laneIdx * rowH + 8;
        const clipH = rowH - 16;
        const midY = rowTop + clipH * 0.5;
        lane.regions.forEach(function(reg) {
            const x1 = dawTimeToScreenX(reg.startTime);
            const x2 = dawTimeToScreenX(reg.startTime + (Number(reg.duration) || 0));
            const clipW = Math.max(4, x2 - x1);
            const reps = Math.max(1, Math.min(16, parseInt(reg.loopCount, 10) || 1));
            // Toggleable pure-white selection border on selected track clip
            if (reg.id === selectedRegionId && !reg.isEmptyTrack && (typeof window.pvIsClipHighlightVisible !== "function" || window.pvIsClipHighlightVisible(reg.id))) {
                dawTracksCtx.save();
                dawTracksCtx.beginPath();
                dawTracksCtx.roundRect(x1, rowTop, clipW, clipH, 6);
                dawTracksCtx.lineWidth = 2.4;
                dawTracksCtx.strokeStyle = "#ffffff";
                dawTracksCtx.stroke();
                dawTracksCtx.restore();
            }
            for (let rep = 1; rep < reps; rep++) {
                const rx = x1 + rep * clipW;
                dawTracksCtx.save();
                dawTracksCtx.beginPath();
                dawTracksCtx.roundRect(rx, rowTop, clipW, clipH, 6);
                dawTracksCtx.fillStyle = "rgba(172, 142, 15, 0.14)";
                dawTracksCtx.fill();
                dawTracksCtx.lineWidth = 1.2;
                dawTracksCtx.setLineDash([4, 3]);
                dawTracksCtx.strokeStyle = "#fde047";
                dawTracksCtx.stroke();
                dawTracksCtx.restore();
            }
            if (pvIsCopyDownSelectMode && pvCopyDownSelectedIds.has(reg.id)) {
                dawTracksCtx.save();
                dawTracksCtx.beginPath();
                dawTracksCtx.roundRect(x1, rowTop, clipW, clipH, 6);
                dawTracksCtx.fillStyle = "rgba(172, 142, 15, 0.28)";
                dawTracksCtx.fill();
                dawTracksCtx.lineWidth = 2.4;
                dawTracksCtx.strokeStyle = "#fde047";
                dawTracksCtx.stroke();
                dawTracksCtx.restore();
            }
            if (pvFadeEditState.active && reg.id === pvFadeEditState.regionId) {
                const selX0 = dawTimeToScreenX(reg.startTime + pvFadeEditState.startSec);
                const selX1 = dawTimeToScreenX(reg.startTime + pvFadeEditState.endSec);
                dawTracksCtx.save();
                if (pvFadeEditState.mode !== "none" && selX1 - selX0 > 4) {
                    const maxHalfH = clipH * 0.45;
                    const spanSec = Math.max(0.02, pvFadeEditState.endSec - pvFadeEditState.startSec);
                    dawTracksCtx.strokeStyle = "#ffffff";
                    dawTracksCtx.lineWidth = 1.6;
                    for (let dir = -1; dir <= 1; dir += 2) {
                        dawTracksCtx.beginPath();
                        for (let k = 0; k <= 40; k++) {
                            const u = k / 40;
                            const cx = selX0 + u * (selX1 - selX0);
                            const g = pvComputeSmoothFadeGain(pvFadeEditState.startSec + u * spanSec, pvFadeEditState.startSec, pvFadeEditState.endSec, pvFadeEditState.mode, pvFadeEditState.dipLevel, pvFadeEditState);
                            const cy = midY + dir * g * maxHalfH;
                            if (k === 0) dawTracksCtx.moveTo(cx, cy);
                            else dawTracksCtx.lineTo(cx, cy);
                        }
                        dawTracksCtx.stroke();
                    }
                }
                [selX0, selX1].forEach(function(hx) {
                    dawTracksCtx.strokeStyle = "#ffffff";
                    dawTracksCtx.lineWidth = 2;
                    dawTracksCtx.beginPath();
                    dawTracksCtx.moveTo(hx, rowTop - 2);
                    dawTracksCtx.lineTo(hx, rowTop + clipH + 2);
                    dawTracksCtx.stroke();
                    dawTracksCtx.beginPath();
                    dawTracksCtx.arc(hx, midY, 5, 0, Math.PI * 2);
                    dawTracksCtx.fillStyle = "#ec4899";
                    dawTracksCtx.fill();
                    dawTracksCtx.stroke();
                });
                if ((pvFadeEditState.mode === "dip" || pvFadeEditState.mode === "smoothDip") && selX1 - selX0 > 12) {
                    const topY = rowTop + 4;
                    const botY = rowTop + clipH * 0.86;
                    const dy = botY - (pvFadeEditState.dipLevel / 0.95) * (botY - topY);
                    const dx = (selX0 + selX1) * 0.5;
                    dawTracksCtx.beginPath();
                    dawTracksCtx.arc(dx, dy, 6.5, 0, Math.PI * 2);
                    dawTracksCtx.fillStyle = "#ec4899";
                    dawTracksCtx.fill();
                    dawTracksCtx.strokeStyle = "#ffffff";
                    dawTracksCtx.lineWidth = 2;
                    dawTracksCtx.stroke();
                    if (pvFadeEditState.mode === "smoothDip") {
                        const rx = selX1 - pvFadeEditState.smoothRamp * (selX1 - selX0);
                        dawTracksCtx.beginPath();
                        dawTracksCtx.arc(rx, topY, 6.5, 0, Math.PI * 2);
                        dawTracksCtx.fillStyle = "#ec4899";
                        dawTracksCtx.fill();
                        dawTracksCtx.stroke();
                    }
                }
                dawTracksCtx.restore();
            }
        });
    });
}

function pvDawFadePointerDown(ev) {
    if (!pvFadeEditState.active || !pvIsDawOpen()) return;
    const m = pvGetDawFadeMetrics();
    if (!m) return;
    const lx = ev.clientX - m.rect.left;
    const ly = ev.clientY - m.rect.top;
    if (ly < m.rowTop - 16 || ly > m.rowTop + m.clipH + 16) return;
    const cands = [];
    const dStart = Math.abs(lx - m.selX0);
    const dEnd = Math.abs(lx - m.selX1);
    if (dStart <= 38) cands.push({ name: "start", dist: dStart });
    if (dEnd <= 38) cands.push({ name: "end", dist: dEnd });
    if ((pvFadeEditState.mode === "dip" || pvFadeEditState.mode === "smoothDip") && m.selX1 - m.selX0 > 12) {
        const topY = m.rowTop + 4;
        const botY = m.rowTop + m.clipH * 0.86;
        const cyPt = botY - (pvFadeEditState.dipLevel / 0.95) * (botY - topY);
        const cxPt = (m.selX0 + m.selX1) * 0.5;
        const dC = Math.hypot(lx - cxPt, ly - cyPt);
        if (dC <= 48) cands.push({ name: "depth", dist: dC * 0.9 });
    }
    if (pvFadeEditState.mode === "smoothDip" && m.selX1 - m.selX0 > 12) {
        const rxPt = m.selX1 - pvFadeEditState.smoothRamp * (m.selX1 - m.selX0);
        const ryPt = m.rowTop + 4;
        const dR = Math.hypot(lx - rxPt, ly - ryPt);
        if (dR <= 48) cands.push({ name: "smoothRamp", dist: dR * 0.85 });
    }
    if (!cands.length) return;
    cands.sort(function(a, b) { return a.dist - b.dist; });
    let chosen = cands[0].name;
    if (chosen === "start" && dEnd <= 38 && Math.abs(dStart - dEnd) < 10) {
        chosen = lx >= (m.selX0 + m.selX1) * 0.5 ? "end" : "start";
    }
    pvFadeEditState.draggingHandle = chosen;
    pvDawActivePtrId = ev.pointerId;
    try { if (dawTracksViewport) dawTracksViewport.setPointerCapture(ev.pointerId); } catch (_) {}
    ev.stopImmediatePropagation();
    if (ev.cancelable) ev.preventDefault();
}

function pvDawFadePointerMove(ev) {
    if (!pvFadeEditState.active || !pvFadeEditState.draggingHandle || !pvIsDawOpen()) return;
    if (pvDawActivePtrId !== null && ev.pointerId !== pvDawActivePtrId) return;
    const m = pvGetDawFadeMetrics();
    if (!m) return;
    ev.stopImmediatePropagation();
    if (ev.cancelable) ev.preventDefault();
    const lx = ev.clientX - m.rect.left;
    const ly = ev.clientY - m.rect.top;
    if (pvFadeEditState.draggingHandle === "depth") {
        const topY = m.rowTop + 4;
        const botY = m.rowTop + m.clipH * 0.86;
        const norm = 1 - ((ly - topY) / Math.max(12, botY - topY));
        pvFadeEditState.dipLevel = +Math.max(0, Math.min(0.95, norm * 0.95)).toFixed(2);
    } else if (pvFadeEditState.draggingHandle === "smoothRamp") {
        const rawRamp = (m.selX1 - lx) / Math.max(1, m.selX1 - m.selX0);
        pvFadeEditState.smoothRamp = +Math.max(0.04, Math.min(0.48, rawRamp)).toFixed(3);
    } else {
        const tLocal = dawScreenXToTime(lx) - m.reg.startTime;
        const minSpan = Math.min(0.1, m.reg.duration * 0.08);
        if (pvFadeEditState.draggingHandle === "start") {
            pvFadeEditState.startSec = Math.max(0, Math.min(pvFadeEditState.endSec - minSpan, tLocal));
        } else {
            pvFadeEditState.endSec = Math.max(pvFadeEditState.startSec + minSpan, Math.min(m.reg.duration, tLocal));
        }
    }
    pvSyncFadeRangeUI();
    dawMarkDirty();
    drawTimeline();
}

function pvDawFadePointerUp(ev) {
    if (!pvFadeEditState.draggingHandle) return;
    if (pvDawActivePtrId !== null && ev.pointerId !== pvDawActivePtrId) return;
    try { if (dawTracksViewport && pvDawActivePtrId !== null) dawTracksViewport.releasePointerCapture(pvDawActivePtrId); } catch (_) {}
    pvFadeEditState.draggingHandle = null;
    pvDawActivePtrId = null;
    if (isPlaying && pvFadeEditState.mode !== "none") startPlayback(playheadTime);
}

if (dawTracksViewport) {
    dawTracksViewport.addEventListener("pointerdown", pvDawFadePointerDown, true);
    dawTracksViewport.addEventListener("scroll", function() { dawMarkDirty(); }, { passive: true });
}
window.addEventListener("pointermove", pvDawFadePointerMove, true);
window.addEventListener("pointerup", pvDawFadePointerUp, true);
window.addEventListener("pointercancel", pvDawFadePointerUp, true);

if (dawTracksCanvas) {
    dawTracksCanvas.addEventListener("pointerdown", function(ev) {
        if (pvFadeEditState.draggingHandle) return;
        pvDawTapDownX = ev.clientX;
        pvDawTapDownY = ev.clientY;
        pvDawTapMoved = false;
    });
    dawTracksCanvas.addEventListener("pointermove", function(ev) {
        if (Math.hypot(ev.clientX - pvDawTapDownX, ev.clientY - pvDawTapDownY) > 8) pvDawTapMoved = true;
    });
    dawTracksCanvas.addEventListener("pointerup", function(ev) {
        if (pvDawTapMoved || pvFadeEditState.draggingHandle || isRecording || isCountingIn) return;
        const rect = dawTracksCanvas.getBoundingClientRect();
        const hit = pvHitTestDawClipAt(ev.clientX - rect.left, ev.clientY - rect.top);
        const menuVisible = Boolean(pvInlineRegionToolsMenu && !pvInlineRegionToolsMenu.classList.contains("hidden"));
        if (hit.lane && hit.region) {
            if (pvIsCopyDownSelectMode) {
                pvHandleWaveformClipTap(hit.region);
                dawMarkDirty();
                return;
            }
            const wasSame = (selectedRegionId === hit.region.id);
            selectedRegionId = hit.region.id;
            if (typeof pvLoadEffectsForSelectedTrack === "function") pvLoadEffectsForSelectedTrack();
            dawState.lastTrackSig = "";
            renderTakesDashboard();
            drawTimeline();
            drawVcWaveformPreview();
            if (wasSame && menuVisible) {
                pvOpenInlineToolsMenu(false);
            } else {
                pvOpenInlineToolsMenu(true);
            }
        } else {
            // Tap empty area: hide Clip Tools menu ONLY, keep selected track permanently highlighted in white
            pvOpenInlineToolsMenu(false);
            dawMarkDirty();
        }
    });
}
// === AUTO-ATTACH #56: INTERACTIVE TRACK MIXER STRIP ENGINE (AUDIO WORKSTATION) ===
(function initDawInteractiveMixerStrip() {
    const METER_SEGS = 34;
    let mixerOpen = false;
    let meterSegsL = [];
    let meterSegsR = [];
    let curLvlL = 0;
    let curLvlR = 0;
    let mixerRafId = null;
    let savedLeftColWidth = 92;

    window.pvIsDawMixerOpen = function() { return mixerOpen; };

    window.pvGetDawMixerTargetHeight = function() {
        const panel = document.getElementById("pvDawMixerStripPanel");
        const vpH = dawTracksViewport ? (dawTracksViewport.clientHeight || 360) : 360;
        if (panel && !panel.classList.contains("hidden")) {
            const ph = Math.round(panel.getBoundingClientRect().height || panel.offsetHeight || 0);
            if (ph >= DAW_TRACK_ROW_HEIGHT) return Math.min(vpH, ph);
        }
        return Math.max(DAW_TRACK_ROW_HEIGHT, Math.min(vpH, 356));
    };

    function mxGetSelectedLane() {
        const lanes = (typeof pvGetDawTrackLanes === "function") ? pvGetDawTrackLanes() : [];
        if (!lanes.length) return null;
        const found = lanes.find(l => l.regions.some(r => r.id === selectedRegionId));
        return found || lanes[0];
    }

    function mxVolLinearToNorm(vol) {
        const v = Math.max(0, Number(vol) || 0);
        if (v <= 0.002) return 0;
        const db = 20 * Math.log10(v);
        if (db >= 0) return Math.min(1, 0.74 + (db / 6) * 0.26);
        if (db >= -6) return 0.56 + ((db + 6) / 6) * 0.18;
        if (db >= -12) return 0.40 + ((db + 12) / 6) * 0.16;
        if (db >= -24) return 0.24 + ((db + 24) / 12) * 0.16;
        return Math.max(0.02, ((db + 60) / 36) * 0.24);
    }

    function mxNormToDb(norm) {
        if (norm <= 0.02) return -Infinity;
        if (norm >= 0.74) return ((norm - 0.74) / 0.26) * 6;
        if (norm >= 0.56) return -6 + ((norm - 0.56) / 0.18) * 6;
        if (norm >= 0.40) return -12 + ((norm - 0.40) / 0.16) * 6;
        if (norm >= 0.24) return -24 + ((norm - 0.24) / 0.16) * 12;
        return -60 + (norm / 0.24) * 36;
    }

    function mxNormToLinearVol(norm) {
        const db = mxNormToDb(norm);
        if (!isFinite(db)) return 0;
        return Math.max(0, Math.min(2.0, Math.pow(10, db / 20)));
    }

    function mxTrackHasAnyFx(lane) {
        if (!lane) return false;
        const tid = lane.trackId;
        if (typeof pvNsTrackHasActivePlugins === "function" && pvNsTrackHasActivePlugins(tid)) return true;
        if (typeof pvTrackDspStore !== "undefined" && typeof pvTrackHasActiveEffects === "function") {
            if (pvTrackHasActiveEffects(pvTrackDspStore.get(tid))) return true;
        }
        return false;
    }

    function mxFindTrackHeadersColumn() {
        if (!dawTrackHeadersList) return null;
        let cur = dawTrackHeadersList;
        while (cur && cur.parentElement) {
            const p = cur.parentElement;
            if (p === dawTracksViewport || p === takesDashboardModal || p === document.body) break;
            if (dawTracksCanvas && p.contains(dawTracksCanvas)) break;
            cur = p;
        }
        if (dawTracksCanvas && cur.contains(dawTracksCanvas)) return dawTrackHeadersList;
        return cur;
    }

    function mxEnsurePanelMounted() {
        let panel = document.getElementById("pvDawMixerStripPanel");
        if (panel) return panel;
        panel = document.createElement("aside");
        panel.id = "pvDawMixerStripPanel";
        panel.className = "hidden";
        panel.innerHTML =
            '<div id="pvMxPage1" class="flex flex-col">' +
                '<div class="mb-0.5"><input type="text" id="pvMxTrackNameIn" class="pv-mx-track-input" value="Track 1" spellcheck="false" aria-label="Track Name"></div>' +
                '<div class="grid grid-cols-2 gap-1 mt-0.5">' +
                    '<button type="button" id="pvMxMuteBtn" class="pv-mx-hw-btn h-[25px] text-[12px]" title="Mute Track">M</button>' +
                    '<button type="button" id="pvMxSoloBtn" class="pv-mx-hw-btn h-[25px] text-[12px]" title="Solo Track">S</button>' +
                '</div>' +
                '<div class="mt-1"><button type="button" id="pvMxFxBtn" class="pv-mx-hw-btn w-full h-[25px] text-[12px] tracking-wider" title="Open FX / NS PLUGINS for Selected Track">FX</button></div>' +
                '<div class="mt-1">' +
                    '<div class="pv-mx-label">PAN</div>' +
                    '<div id="pvMxPanWell" class="pv-mx-pan-well" title="Track Pan Position (Double-tap to Center)"><div class="pv-mx-pan-groove"></div><div id="pvMxPanKnob" class="pv-mx-pan-knob"></div></div>' +
                    '<div class="pv-mx-range-row"><span>L</span><span class="pv-mx-center-dot"></span><span>R</span></div>' +
                '</div>' +
                '<div class="pv-mx-lower">' +
                    '<div id="pvMxMeterHousing" class="pv-mx-meter-housing" title="Track Output Volume Meter (Stereo L/R)"><div id="pvMxMeterL" class="pv-mx-meter-col"></div><div id="pvMxMeterR" class="pv-mx-meter-col"></div></div>' +
                    '<div class="pv-mx-fader-sec">' +
                        '<div id="pvMxFaderWell" class="pv-mx-fader-well" title="Track Volume Fader (Double-tap for 0 dB)"><div id="pvMxFaderTicks" class="pv-mx-fader-ticks"></div><div class="pv-mx-fader-slot"></div><div id="pvMxFaderCap" class="pv-mx-fader-cap"></div></div>' +
                        '<div class="pv-mx-fader-scale"><span style="top:8%;">6</span><span style="top:26%;">0</span><span style="top:44%;">-6</span><span style="top:60%;">-12</span><span style="top:76%;">-24</span><span style="top:90%;">-inf</span></div>' +
                    '</div>' +
                '</div>' +
            '</div>';

        document.body.appendChild(panel);

        // Build 34 stereo LED meter segments & 11 fader tick rows
        const colL = panel.querySelector("#pvMxMeterL");
        const colR = panel.querySelector("#pvMxMeterR");
        meterSegsL = []; meterSegsR = [];
        for (let i = 0; i < METER_SEGS; i++) {
            const sL = document.createElement("div"); sL.className = "pv-mx-meter-seg"; colL.appendChild(sL); meterSegsL.push(sL);
            const sR = document.createElement("div"); sR.className = "pv-mx-meter-seg"; colR.appendChild(sR); meterSegsR.push(sR);
        }
        const ticksEl = panel.querySelector("#pvMxFaderTicks");
        for (let t = 0; t < 11; t++) {
            const row = document.createElement("div"); row.className = "pv-mx-fader-tick-row";
            row.innerHTML = '<span class="pv-mx-fader-tick"></span><span class="pv-mx-fader-tick"></span>';
            ticksEl.appendChild(row);
        }

        // Track Name live editing
        const nameIn = panel.querySelector("#pvMxTrackNameIn");
        nameIn.addEventListener("input", function() {
            const lane = mxGetSelectedLane(); if (!lane) return;
            const val = nameIn.value;
            lane.regions.forEach(r => { r.label = val; });
            dawState.lastTrackSig = ""; renderTakesDashboard(); dawMarkDirty();
        });

        // Mute (M), Solo (S), FX (opens NS PLUGINS for selected track)
        panel.querySelector("#pvMxMuteBtn").addEventListener("click", function() {
            const lane = mxGetSelectedLane(); if (!lane) return;
            pushHistorySnapshot();
            const nextM = !lane.primary.muted;
            lane.regions.forEach(r => { r.muted = nextM; });
            dawState.lastTrackSig = ""; renderTakesDashboard(); pvRefreshDawMixerStrip(); drawTimeline();
            if (isPlaying) startPlayback(playheadTime);
        });
        panel.querySelector("#pvMxSoloBtn").addEventListener("click", function() {
            const lane = mxGetSelectedLane(); if (!lane) return;
            pushHistorySnapshot();
            const nextS = !lane.primary.soloed;
            lane.regions.forEach(r => { r.soloed = nextS; });
            dawState.lastTrackSig = ""; renderTakesDashboard(); pvRefreshDawMixerStrip(); drawTimeline();
            if (isPlaying) startPlayback(playheadTime);
        });
        panel.querySelector("#pvMxFxBtn").addEventListener("click", function() {
            const lane = mxGetSelectedLane();
            if (!lane) { showToast("Select a track first"); return; }
            if (typeof pvOpenNsPluginStudio === "function") pvOpenNsPluginStudio();
            else showToast("NS PLUGINS rack ready");
        });

        // Horizontal PAN slider (pointer drag + double-click center)
        const panWell = panel.querySelector("#pvMxPanWell");
        let panDrag = false;
        function applyPanClientX(cx) {
            const lane = mxGetSelectedLane(); if (!lane) return;
            const rect = panWell.getBoundingClientRect();
            const pad = 8;
            const norm = Math.max(0, Math.min(1, (cx - rect.left - pad) / Math.max(1, rect.width - pad * 2)));
            const panFloat = Math.round((norm * 2 - 1) * 100) / 100;
            lane.regions.forEach(r => { r.pan = panFloat; });
            if (typeof pvSetTrackLivePan === "function") pvSetTrackLivePan(lane.trackId, panFloat);
            pvRefreshDawMixerStrip();
        }
        panWell.addEventListener("pointerdown", function(ev) {
            ev.preventDefault(); ev.stopPropagation();
            panDrag = true; try { panWell.setPointerCapture(ev.pointerId); } catch (_) {}
            applyPanClientX(ev.clientX);
        });
        panWell.addEventListener("pointermove", function(ev) { if (!panDrag) return; ev.stopPropagation(); applyPanClientX(ev.clientX); });
        panWell.addEventListener("pointerup", function() { panDrag = false; });
        panWell.addEventListener("pointercancel", function() { panDrag = false; });
        panWell.addEventListener("dblclick", function() {
            const lane = mxGetSelectedLane(); if (!lane) return;
            lane.regions.forEach(r => { r.pan = 0; });
            if (typeof pvSetTrackLivePan === "function") pvSetTrackLivePan(lane.trackId, 0);
            pvRefreshDawMixerStrip(); showToast("Pan centered");
        });

        // Vertical Volume Fader (pointer drag + double-click 0 dB)
        const faderWell = panel.querySelector("#pvMxFaderWell");
        let faderDrag = false;
        function applyFaderClientY(cy) {
            const lane = mxGetSelectedLane(); if (!lane) return;
            const rect = faderWell.getBoundingClientRect();
            const pad = rect.height * 0.12;
            const raw = (cy - rect.top - pad) / Math.max(1, rect.height - pad * 2);
            const norm = Math.max(0, Math.min(1, 1 - raw));
            const nextVol = mxNormToLinearVol(norm);
            lane.regions.forEach(r => { r.volume = nextVol; });
            pvRefreshDawMixerStrip();
            const volSlider = dawTrackHeadersList ? dawTrackHeadersList.querySelector('[data-vol-trk="' + lane.trackId + '"]') : null;
            if (volSlider) volSlider.value = String(Math.round(Math.min(1.25, nextVol) * 100));
        }
        faderWell.addEventListener("pointerdown", function(ev) {
            ev.preventDefault(); ev.stopPropagation();
            faderDrag = true; try { faderWell.setPointerCapture(ev.pointerId); } catch (_) {}
            applyFaderClientY(ev.clientY);
        });
        faderWell.addEventListener("pointermove", function(ev) { if (!faderDrag) return; ev.stopPropagation(); applyFaderClientY(ev.clientY); });
        faderWell.addEventListener("pointerup", function() {
            if (!faderDrag) return;
            faderDrag = false;
            if (isPlaying) startPlayback(playheadTime);
        });
        faderWell.addEventListener("pointercancel", function() { faderDrag = false; });
        faderWell.addEventListener("dblclick", function() {
            const lane = mxGetSelectedLane(); if (!lane) return;
            lane.regions.forEach(r => { r.volume = 1.0; });
            pvRefreshDawMixerStrip();
            dawState.lastTrackSig = ""; renderTakesDashboard();
            if (isPlaying) startPlayback(playheadTime);
            showToast("Track volume reset to 0 dB");
        });

        return panel;
    }

    function mxPositionMixerPanel(panel, hdrCol) {
        if (!panel) return;
        const vpRect = dawTracksViewport ? dawTracksViewport.getBoundingClientRect() : null;
        const hRect = hdrCol ? hdrCol.getBoundingClientRect() : null;
        const topPx = (vpRect && vpRect.height > 20) ? Math.round(vpRect.top) : ((hRect && hRect.height > 20) ? Math.round(hRect.top) : 120);
        let leftPx = 0;
        let widthPx = savedLeftColWidth;
        if (vpRect && vpRect.left >= 68 && vpRect.left <= 240) {
            leftPx = 0;
            widthPx = Math.round(vpRect.left);
            savedLeftColWidth = widthPx;
        } else if (hRect && hRect.width >= 68 && hRect.width <= 240) {
            leftPx = Math.round(hRect.left);
            widthPx = Math.round(hRect.width);
            savedLeftColWidth = widthPx;
        }
        const maxH = (vpRect && vpRect.height > 100) ? Math.round(vpRect.height) : Math.max(240, window.innerHeight - topPx - 80);
        panel.style.left = leftPx + "px";
        panel.style.top = topPx + "px";
        panel.style.width = widthPx + "px";
        panel.style.minWidth = widthPx + "px";
        panel.style.maxWidth = widthPx + "px";
        panel.style.maxHeight = maxH + "px";
    }

    function mxRenderMeterColumn(segs, level) {
        const litCount = Math.round(Math.max(0, Math.min(1, level)) * METER_SEGS);
        for (let i = 0; i < segs.length; i++) {
            const fromBottom = METER_SEGS - 1 - i;
            const seg = segs[i];
            if (fromBottom < litCount) {
                const frac = fromBottom / METER_SEGS;
                seg.className = "pv-mx-meter-seg " + (frac > 0.88 ? "lit-red" : (frac > 0.72 ? "lit-amber" : "lit-green"));
            } else {
                seg.className = "pv-mx-meter-seg";
            }
        }
    }

    function mxMeterLoop() {
        if (!mixerOpen || (typeof pvIsDawOpen === "function" && !pvIsDawOpen())) {
            mixerRafId = null;
            curLvlL = 0; curLvlR = 0;
            mxRenderMeterColumn(meterSegsL, 0);
            mxRenderMeterColumn(meterSegsR, 0);
            return;
        }
        const lane = mxGetSelectedLane();
        let tL = 0, tR = 0;
        if (lane && isPlaying && !lane.primary.muted) {
            const anySolo = timelineRegions.some(r => r.soloed);
            if (!anySolo || lane.primary.soloed) {
                let peak = 0;
                for (let i = 0; i < lane.regions.length; i++) {
                    const r = lane.regions[i];
                    if (r.isEmptyTrack || !r.pcmData || !r.pcmData.length) continue;
                    const reps = Math.max(1, Math.min(16, parseInt(r.loopCount, 10) || 1));
                    const rel = playheadTime - (Number(r.startTime) || 0);
                    const rDur = Math.max(0.05, Number(r.duration) || 0.05);
                    if (rel >= 0 && rel < rDur * reps) {
                        const modT = rel % rDur;
                        const sIdx = Math.floor((modT / rDur) * r.pcmData.length);
                        const win = Math.min(512, r.pcmData.length - sIdx);
                        for (let k = 0; k < win; k += 8) {
                            const a = Math.abs(r.pcmData[sIdx + k] || 0);
                            if (a > peak) peak = a;
                        }
                    }
                }
                const vol = typeof lane.primary.volume === "number" ? lane.primary.volume : 1.0;
                const gainDbLin = Math.pow(10, (Number(lane.primary._gainDb) || 0) / 20);
                const amp = Math.min(1, peak * vol * gainDbLin * 1.35);
                const pan = Math.max(-1, Math.min(1, Number(lane.primary.pan) || 0));
                tL = amp * (pan > 0 ? (1 - pan * 0.85) : 1);
                tR = amp * (pan < 0 ? (1 + pan * 0.85) : 1);
            }
        }
        curLvlL += (tL - curLvlL) * (tL > curLvlL ? 0.5 : 0.18);
        curLvlR += (tR - curLvlR) * (tR > curLvlR ? 0.5 : 0.18);
        mxRenderMeterColumn(meterSegsL, curLvlL);
        mxRenderMeterColumn(meterSegsR, curLvlR);
        mixerRafId = requestAnimationFrame(mxMeterLoop);
    }

    function pvRefreshDawMixerStrip() {
        const panel = document.getElementById("pvDawMixerStripPanel");
        const toggleBtn = document.getElementById("pvDawMixerToggleBtn");
        const dawOpen = (typeof pvIsDawOpen === "function") ? pvIsDawOpen() : false;
        const showPanel = Boolean(mixerOpen && dawOpen);
        if (toggleBtn) toggleBtn.classList.toggle("mixer-open", showPanel);
        if (!panel) return;
        const hdrCol = mxFindTrackHeadersColumn();
        panel.classList.toggle("hidden", !showPanel);
        if (hdrCol && hdrCol !== panel && hdrCol !== dawTracksViewport && (!dawTracksCanvas || !hdrCol.contains(dawTracksCanvas))) {
            hdrCol.classList.remove("hidden");
            hdrCol.style.visibility = showPanel ? "hidden" : "";
            hdrCol.style.pointerEvents = showPanel ? "none" : "";
        }
        if (dawTracksViewport) {
            dawTracksViewport.classList.remove("hidden");
        }
        if (!showPanel) return;
        mxPositionMixerPanel(panel, hdrCol);
        const lane = mxGetSelectedLane();
        const nameIn = panel.querySelector("#pvMxTrackNameIn");
        const mBtn = panel.querySelector("#pvMxMuteBtn");
        const sBtn = panel.querySelector("#pvMxSoloBtn");
        const fxBtn = panel.querySelector("#pvMxFxBtn");
        const panKnob = panel.querySelector("#pvMxPanKnob");
        const faderCap = panel.querySelector("#pvMxFaderCap");
        if (lane) {
            const trk = lane.primary;
            const trkCol = trk.color || "#ac8e0f";
            panel.style.borderRightColor = trkCol;
            panel.style.borderBottomColor = trkCol;
            panel.style.color = trkCol;
            panel.querySelectorAll(".pv-mx-label, .pv-mx-range-row, .pv-mx-fader-scale, .pv-mx-fader-scale span").forEach(function(el) {
                el.style.color = trkCol;
            });

            if (nameIn && document.activeElement !== nameIn) {
                nameIn.value = trk.label || "Track 1";
                nameIn.style.color = trkCol;
            }
            if (mBtn) mBtn.classList.toggle("mute-active", Boolean(trk.muted));
            if (sBtn) sBtn.classList.toggle("solo-active", Boolean(trk.soloed));
            if (fxBtn) fxBtn.classList.toggle("fx-active", mxTrackHasAnyFx(lane));
            const panNorm = (Math.max(-1, Math.min(1, Number(trk.pan) || 0)) + 1) / 2;
            if (panKnob) panKnob.style.left = (10 + panNorm * 80) + "%";
            const vNorm = mxVolLinearToNorm(typeof trk.volume === "number" ? trk.volume : 1.0);
            if (faderCap) faderCap.style.top = (12 + (1 - vNorm) * 76) + "%";
        } else if (nameIn) {
            nameIn.value = "No Track";
            nameIn.style.color = "#94a3b8";
        }
    }
    window.pvRefreshDawMixerStrip = pvRefreshDawMixerStrip;

    function mxToggleMixerStrip() {
        mxEnsurePanelMounted();
        mixerOpen = !mixerOpen;
        if (mixerOpen && dawTracksViewport) dawTracksViewport.scrollTop = 0;
        pvRefreshDawMixerStrip();
        if (mixerOpen && !mixerRafId) mixerRafId = requestAnimationFrame(mxMeterLoop);
        requestAnimationFrame(function() {
            pvRefreshDawMixerStrip();
            if (typeof dawResizeCanvases === "function") dawResizeCanvases();
            if (typeof resizeCanvases === "function") resizeCanvases();
            dawMarkDirty();
            drawTimeline();
        });
    }
    window.addEventListener("resize", function() {
        if (mixerOpen) pvRefreshDawMixerStrip();
    });

    function mxMountFooterToggleBtn() {
        if (document.getElementById("pvDawMixerToggleBtn")) return;
        const footer = document.querySelector("footer");
        if (!footer) return;
        const leftGroup = (typeof loopBtn !== "undefined" && loopBtn && loopBtn.parentElement)
            || (typeof playPauseBtn !== "undefined" && playPauseBtn && playPauseBtn.parentElement)
            || footer.firstElementChild
            || footer;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.id = "pvDawMixerToggleBtn";
        btn.className = "pv-rt-gold-btn";
        btn.title = "Open / Close Track Mixer Strip";
        btn.innerHTML = '<svg class="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="5" cy="6" r="1.5" fill="currentColor" stroke="none"/><line x1="10" y1="6" x2="20" y2="6"/><circle cx="5" cy="12" r="1.5" fill="currentColor" stroke="none"/><line x1="10" y1="12" x2="20" y2="12"/><circle cx="5" cy="18" r="1.5" fill="currentColor" stroke="none"/><line x1="10" y1="18" x2="20" y2="18"/></svg>';
        btn.addEventListener("click", function(ev) {
            ev.stopPropagation();
            if (!pvIsDawOpen() && typeof pvSwitchToAudioWorkstation === "function") {
                pvSwitchToAudioWorkstation();
                if (!mixerOpen) mxToggleMixerStrip();
                return;
            }
            mxToggleMixerStrip();
        });
        leftGroup.appendChild(btn);
    }

    mxEnsurePanelMounted();
    mxMountFooterToggleBtn();
})();
// === MASTER LOCK MOD #2: COPY SPLIT TO MIC TOOLS, SOUNDWAVE TAP TOGGLE & CENTERED FOOTER ===
(function applyMasterLockMicToolsAndFooterLayout() {
    // 1. Copy Split button into the 6th slot of #pvMicAudioToolsBox (leaving Audio Workstation Split untouched)
    const toolsBox = document.getElementById("pvMicAudioToolsBox");
    if (toolsBox) {
        toolsBox.classList.add("pv-tools-hidden");
        if (!document.getElementById("pvHdrToolSplitBtn")) {
            const splitTile = document.createElement("button");
            splitTile.type = "button";
            splitTile.id = "pvHdrToolSplitBtn";
            splitTile.className = "pv-mic-tool-tile";
            splitTile.title = "Split Clip at Playhead";
            splitTile.innerHTML =
                '<span class="pv-rt-gold-btn w-6 h-6 rounded-full flex items-center justify-center shrink-0">' +
                    '<svg class="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="2" y1="12" x2="6.5" y2="12" stroke-dasharray="2.2 2.2"/><circle cx="19" cy="6.5" r="2.6"/><circle cx="19" cy="17.5" r="2.6"/><line x1="16.8" y1="8.2" x2="7.5" y2="15.5"/><line x1="16.8" y1="15.8" x2="7.5" y2="8.5"/></svg>' +
                '</span>' +
                '<span class="text-[11px] font-extrabold text-white truncate">Split</span>';
            splitTile.addEventListener("click", function(ev) {
                ev.stopPropagation();
                if (typeof pvMenuReadyForClick !== "undefined") pvMenuReadyForClick = true;
                const origSplit = document.getElementById("pvSplitRegionBtn");
                if (origSplit) origSplit.click();
            });
            toolsBox.appendChild(splitTile);
        }
    }

    function pvSetMicToolsBoxVisible(show) {
        const box = document.getElementById("pvMicAudioToolsBox");
        if (!box) return;
        box.classList.toggle("pv-tools-hidden", !show);
        if (!show) {
            if (typeof pvFadeEditState !== "undefined" && pvFadeEditState.active && typeof pvExitFadeRangeMode === "function") {
                pvExitFadeRangeMode(false);
            }
            if (typeof pvInlineRegionToolDock !== "undefined" && pvInlineRegionToolDock) {
                pvInlineRegionToolDock.classList.add("hidden");
            }
            if (typeof pvSyncHeaderToolButtonsUI === "function") pvSyncHeaderToolButtonsUI();
        }
        requestAnimationFrame(function() {
            if (typeof resizeCanvases === "function") resizeCanvases();
            if (typeof drawTimeline === "function") drawTimeline();
        });
    }

    if (typeof pvSwitchToMicRecorder === "function" && !pvSwitchToMicRecorder._pvToolsHideWrapped) {
        const _origSwitchToMic = pvSwitchToMicRecorder;
        pvSwitchToMicRecorder = function() {
            pvSetMicToolsBoxVisible(false);
            return _origSwitchToMic.apply(this, arguments);
        };
        pvSwitchToMicRecorder._pvToolsHideWrapped = true;
    }

    // 2. Tap soundwave on Mic Recorder to toggle #pvMicAudioToolsBox (appear on tap, disappear on tap)
    if (typeof waveformScrollArea !== "undefined" && waveformScrollArea) {
        let tapPtrId = null;
        let tapDownX = 0;
        let tapDownY = 0;
        let tapMoved = false;
        waveformScrollArea.addEventListener("pointerdown", function(ev) {
            if (isRecording || isCountingIn) return;
            if (ev.target && ev.target.closest && ev.target.closest("button, input, select")) return;
            if (typeof pvFadeEditState !== "undefined" && pvFadeEditState.draggingHandle) return;
            tapPtrId = ev.pointerId;
            tapDownX = ev.clientX;
            tapDownY = ev.clientY;
            tapMoved = false;
        });
        waveformScrollArea.addEventListener("pointermove", function(ev) {
            if (tapPtrId !== ev.pointerId) return;
            if (Math.hypot(ev.clientX - tapDownX, ev.clientY - tapDownY) > 8) tapMoved = true;
        });
        waveformScrollArea.addEventListener("pointerup", function(ev) {
            if (tapPtrId !== ev.pointerId) return;
            tapPtrId = null;
            if (tapMoved || isRecording || isCountingIn) return;
            if (typeof pvIsDawOpen === "function" && pvIsDawOpen()) return;
            if (ev.target && ev.target.closest && ev.target.closest("button, input, select")) return;
            if (typeof pvFadeEditState !== "undefined" && pvFadeEditState.draggingHandle) return;
            const box = document.getElementById("pvMicAudioToolsBox");
            if (!box) return;
            const hit = (typeof hitTestRegionAtX === "function") ? hitTestRegionAtX(ev.clientX) : null;
            const isCurrentlyHidden = box.classList.contains("pv-tools-hidden");
            if (hit) {
                selectedRegionId = hit.id;
                pvSetMicToolsBoxVisible(isCurrentlyHidden);
            } else if (!isCurrentlyHidden) {
                pvSetMicToolsBoxVisible(false);
            }
        });
        waveformScrollArea.addEventListener("pointercancel", function() { tapPtrId = null; });
    }

    // 3. Footer Layout (Explicitly Anchored in <footer>):
    //    Far-Left: ⋮ Switch Button | Center: ⏮ Restart + Gold Mic + ▶ Play | Far-Right: ↩ Undo + ↪ Redo
    function pvArrangeFooterButtons() {
        const ftr = document.querySelector("footer");
        const micWrap = document.getElementById("micWrapper");
        const restBtn = document.getElementById("restart-btn");
        const plBtn = document.getElementById("play-btn");
        const dotsBtn = document.getElementById("openTakesDashboardBtn");
        const undoBtn = document.getElementById("undo-timeline-btn");
        const redoBtn = document.getElementById("redo-timeline-btn");
        if (!ftr || !micWrap || !restBtn || !plBtn) return;

        ftr.classList.add("pv-centered-footer");

        let leftCol = ftr.querySelector(":scope > .pv-footer-left-col");
        let centerCol = ftr.querySelector(":scope > .pv-footer-center-col");
        let rightCol = ftr.querySelector(":scope > .pv-footer-right-col");

        if (!leftCol) {
            leftCol = document.createElement("div");
            leftCol.className = "pv-footer-left-col";
            ftr.appendChild(leftCol);
        }
        if (!centerCol) {
            centerCol = document.createElement("div");
            centerCol.className = "pv-footer-center-col";
            ftr.appendChild(centerCol);
        }
        if (!rightCol) {
            rightCol = document.createElement("div");
            rightCol.className = "pv-footer-right-col";
            ftr.appendChild(rightCol);
        }

        // Far-left: ⋮ (openTakesDashboardBtn) sits permanently in footer left corner
        if (dotsBtn && dotsBtn.parentNode !== leftCol) leftCol.appendChild(dotsBtn);

        // Center: Restart (⏮) on left of Mic, Gold Mic dead-center, Play (▶) on right of Mic
        centerCol.appendChild(restBtn);
        centerCol.appendChild(micWrap);
        centerCol.appendChild(plBtn);

        // Far-right: Undo & Redo untouched
        if (undoBtn) rightCol.appendChild(undoBtn);
        if (redoBtn) rightCol.appendChild(redoBtn);

        // Remove any empty original footer wrapper divs so the 3-column grid stays exact
        Array.from(ftr.children).forEach(function(ch) {
            if (ch !== leftCol && ch !== centerCol && ch !== rightCol && ch.children.length === 0) {
                ch.remove();
            }
        });

        ftr.appendChild(leftCol);
        ftr.appendChild(centerCol);
        ftr.appendChild(rightCol);
    }

    pvArrangeFooterButtons();
    setTimeout(pvArrangeFooterButtons, 80);
})();
// === MASTER LOCK MOD #4: MARQUEE SELECTION BOX -> DIRECT CLIP TOOLS + TAP-TOGGLE HIGHLIGHT + MERGE + TRACK 3-DOT MENU + INSTRUMENT ICON PICKER ===
(function initMasterLockDawMarqueeMenuAndIcons() {
    // 1. Complete Music & Instrument Icon Catalog (Uses Track Soundwave Color)
    const PV_INSTRUMENT_ICONS = [
        { key: "mic", label: "Vocal / Mic", svg: '<svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M12 14a3 3 0 003-3V6a3 3 0 10-6 0v5a3 3 0 003 3zm5-3a1 1 0 10-2 0 3 3 0 11-6 0 1 1 0 10-2 0 5 5 0 004 4.9V19H9a1 1 0 100 2h6a1 1 0 100-2h-2v-3.1A5 5 0 0017 11z"/></svg>' },
        { key: "music", label: "Music Note", svg: '<svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3" fill="currentColor"/><circle cx="18" cy="16" r="3" fill="currentColor"/></svg>' },
        { key: "guitar", label: "Guitar", svg: '<svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 4l-6.5 6.5"/><path d="M18 2l4 4"/><path d="M13.5 10.5c-1.8-1-4.2-.6-5.5 1-1.1 1.4-1 3.3-2.4 4.4-1.3 1-1.9 2.9-.7 4.2 1.3 1.3 3.2.7 4.2-.7 1.1-1.4 3-1.3 4.4-2.4 1.6-1.3 2-3.7 1-5.5z"/><circle cx="9.2" cy="14.8" r="1.2" fill="currentColor"/></svg>' },
        { key: "eguitar", label: "Electric Guitar", svg: '<svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3l-8 8"/><path d="M19 2l3 3"/><path d="M13 11l-3-1.5-2.5 2.5 1 2L5 17.5 6.5 19l3.5-3.5 2 1 2.5-2.5L13 11z"/><line x1="8.5" y1="15.5" x2="10.5" y2="13.5"/></svg>' },
        { key: "piano", label: "Piano / Keys", svg: '<svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><line x1="7.5" y1="5" x2="7.5" y2="19"/><line x1="12" y1="5" x2="12" y2="19"/><line x1="16.5" y1="5" x2="16.5" y2="19"/><rect x="6.2" y="5" width="2.6" height="8" fill="currentColor"/><rect x="10.7" y="5" width="2.6" height="8" fill="currentColor"/><rect x="15.2" y="5" width="2.6" height="8" fill="currentColor"/></svg>' },
        { key: "drums", label: "Drums / Kit", svg: '<svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="11" rx="8" ry="3.2"/><path d="M4 11v6c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2v-6"/><line x1="6" y1="4" x2="11" y2="9.5"/><line x1="18" y1="4" x2="13" y2="9.5"/></svg>' },
        { key: "bass", label: "Bass", svg: '<svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M7 9a5 5 0 019.5-2c1.2 2.4.2 5.7-2.6 8.4L7 21"/><circle cx="19" cy="9" r="1" fill="currentColor"/><circle cx="19" cy="13" r="1" fill="currentColor"/></svg>' },
        { key: "violin", label: "Violin / Strings", svg: '<svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 5l-5 5"/><path d="M14 10c-2-1-4.5 0-5 2 .5 1-.8 2.2-2 2.5-1.5.5-2.5 2-1.5 3.8 1 1.6 3 1.7 4.3.7 1.2-1 1.7-2.4 2.7-2.2 2-.4 3-2.8 1.5-6.8z"/><line x1="4" y1="20" x2="20" y2="4"/></svg>' },
        { key: "sax", label: "Saxophone", svg: '<svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h3l2 11a3 3 0 006 0v-2"/><ellipse cx="17" cy="11" rx="2.8" ry="1.8"/><line x1="10" y1="8.5" x2="12" y2="8.5"/><line x1="10.5" y1="11.5" x2="12.5" y2="11.5"/></svg>' },
        { key: "trumpet", label: "Trumpet / Brass", svg: '<svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h11l6-4v8l-6-4"/><line x1="8" y1="8" x2="8" y2="12"/><line x1="11" y1="8" x2="11" y2="12"/><path d="M7 12v3a2 2 0 002 2h3a2 2 0 002-2v-3"/></svg>' },
        { key: "synth", label: "Synth / Wave", svg: '<svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="2 12 6 12 8.5 5 12 19 15.5 8 18 12 22 12"/></svg>' },
        { key: "headphones", label: "Headphones", svg: '<svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0118 0v6"/><path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z"/></svg>' },
        { key: "pads", label: "Beat Pads / MPC", svg: '<svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="7.5" height="7.5" rx="1.8"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.8"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.8"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.8"/></svg>' },
        { key: "choir", label: "Choir / Harmony", svg: '<svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><path d="M3 20v-1a5 5 0 0110 0v1"/><circle cx="17" cy="9" r="2.5"/><path d="M15 20v-1a4 4 0 016 0v1"/></svg>' },
        { key: "dj", label: "DJ / Vinyl", svg: '<svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M12 3a9 9 0 016.4 2.6"/></svg>' },
        { key: "flute", label: "Flute / Wind", svg: '<svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="19" x2="21" y2="5"/><circle cx="9" cy="14.3" r="1" fill="currentColor"/><circle cx="12.5" cy="11.6" r="1" fill="currentColor"/><circle cx="16" cy="8.9" r="1" fill="currentColor"/></svg>' },
        { key: "speaker", label: "Master / Amp", svg: '<svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="14" r="4"/><circle cx="12" cy="6.5" r="1.2" fill="currentColor"/></svg>' },
        { key: "fx", label: "FX / Studio", svg: '<svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><circle cx="4" cy="12" r="2"/><circle cx="12" cy="10" r="2"/><circle cx="20" cy="14" r="2"/></svg>' }
    ];
    const pvTrackIconStore = new Map();
    function pvGetTrackIconSvg(trackId, primaryReg) {
        const key = (primaryReg && primaryReg.pvTrackIcon) || pvTrackIconStore.get(trackId) || "mic";
        const found = PV_INSTRUMENT_ICONS.find(function(x) { return x.key === key; }) || PV_INSTRUMENT_ICONS[0];
        return found.svg;
    }

    // 2. Mount Floating Overlays (Marquee Box, Track 3-Dot Menu with Move Up & Move Down, Rename & Icon Picker)
    function pvEnsureMod4Elements() {
        if (!document.getElementById("pvDawMarqueeBox")) {
            const mb = document.createElement("div");
            mb.id = "pvDawMarqueeBox";
            mb.className = "hidden";
            document.body.appendChild(mb);
        }
        if (!document.getElementById("pvDawTrackDotsMenu")) {
            const tm = document.createElement("div");
            tm.id = "pvDawTrackDotsMenu";
            tm.className = "hidden";
            tm.innerHTML =
                '<button type="button" data-tm="moveUp" class="pv-pop-menu-item"><svg class="w-4 h-4 text-sky-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="7 10 12 5 17 10"/></svg><span>Move Up</span></button>' +
                '<button type="button" data-tm="moveDown" class="pv-pop-menu-item"><svg class="w-4 h-4 text-sky-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="7 14 12 19 17 14"/></svg><span>Move Down</span></button>' +
                '<button type="button" data-tm="rename" class="pv-pop-menu-item"><svg class="w-4 h-4 text-[#fde047]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 113 3L7 19l-4 1 1-4L16.5 3.5z"/></svg><span>Rename</span></button>' +
                '<button type="button" data-tm="exportWav" class="pv-pop-menu-item"><svg class="w-4 h-4 text-emerald-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg><span>Export as WAV</span></button>' +
                '<button type="button" data-tm="remove" class="pv-pop-menu-item pv-danger"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg><span>Remove</span></button>';
            document.body.appendChild(tm);
        }
        if (!document.getElementById("pvDawRenameTrackModal")) {
            const rm = document.createElement("div");
            rm.id = "pvDawRenameTrackModal";
            rm.className = "hidden";
            rm.innerHTML =
                '<div class="w-full max-w-xs bg-[#121624] border-2 border-[#ac8e0f] rounded-2xl p-4 shadow-2xl space-y-3">' +
                    '<div class="flex items-center justify-between border-b border-slate-800 pb-2"><span class="text-xs font-black uppercase tracking-wider text-[#fde047]">Rename Track</span><button type="button" id="pvRenameCloseBtn" class="w-7 h-7 rounded-lg bg-slate-800 hover:bg-red-600 text-white text-xs font-bold cursor-pointer">✕</button></div>' +
                    '<input type="text" id="pvRenameTrackInput" maxlength="48" placeholder="Enter track name..." class="w-full bg-slate-950 border border-slate-700 focus:border-[#ac8e0f] rounded-xl px-3 py-2 text-sm font-bold text-white outline-none">' +
                    '<div class="flex justify-end gap-2"><button type="button" id="pvRenameCancelBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-200 text-xs font-bold cursor-pointer">Cancel</button><button type="button" id="pvRenameSaveBtn" class="pv-rt-gold-btn px-4 py-1.5 rounded-xl text-xs font-black cursor-pointer">Save Name</button></div>' +
                '</div>';
            document.body.appendChild(rm);
        }
        if (!document.getElementById("pvTrackIconPickerModal")) {
            const im = document.createElement("div");
            im.id = "pvTrackIconPickerModal";
            im.className = "hidden";
            im.innerHTML =
                '<div class="w-full max-w-sm max-h-[82dvh] flex flex-col bg-[#111522] border-2 border-[#ac8e0f] rounded-2xl p-4 shadow-2xl space-y-3">' +
                    '<div class="flex items-center justify-between border-b border-slate-800 pb-2 shrink-0">' +
                        '<div class="flex items-center gap-2 min-w-0"><span id="pvIconPickerSwatch" class="w-3.5 h-3.5 rounded-full shrink-0" style="background:#ef4444;"></span><span id="pvIconPickerTitle" class="text-xs font-black uppercase tracking-wider text-[#fde047] truncate">Choose Track Icon</span></div>' +
                        '<button type="button" id="pvIconPickerCloseBtn" class="w-7 h-7 rounded-lg bg-slate-800 hover:bg-red-600 text-white text-xs font-bold cursor-pointer">✕</button>' +
                    '</div>' +
                    '<div id="pvIconPickerGrid" class="grid grid-cols-3 gap-2 overflow-y-auto pr-0.5"></div>' +
                '</div>';
            document.body.appendChild(im);
        }
    }
    pvEnsureMod4Elements();

    // 3. Multi-Selection, Tap-to-Toggle Clip Highlight, Hold-to-Marquee -> Direct CLIP TOOLS, Group Drag, Trim Handles & Merge Engine
    const pvMultiSelectedIds = new Set();
    const pvActiveViewportPointers = new Set();
    let pvClipHighlightActive = false;
    let pvMultiClipboard = null;
    let pvMarqueeHoldTimer = null;
    let pvMarqueeActive = false;
    let pvMarqueePtrId = null;
    let pvMarqueeStartX = 0;
    let pvMarqueeStartY = 0;
    let pvMarqueeCurX = 0;
    let pvMarqueeCurY = 0;
    let pvIgnoreInternalCancel = false;
    let pvGroupDragState = null;
    let pvTrimDragState = null;
    let pvActiveTrackDotsLaneId = null;
    let pvActiveIconLaneId = null;
    let pvActiveRenameLaneId = null;
    let pvTapDownInfo = null;

    function pvIsClipHighlightVisible(regId) {
        return pvMultiSelectedIds.has(regId) || (pvClipHighlightActive && regId === selectedRegionId);
    }
    window.pvIsClipHighlightVisible = pvIsClipHighlightVisible;

    function pvGetClipBoxScreenRect(reg, laneIdx) {
        if (!dawTracksCanvas) return null;
        const rect = dawTracksCanvas.getBoundingClientRect();
        const isMx = (typeof window.pvIsDawMixerOpen === "function" && window.pvIsDawMixerOpen());
        const rowH = isMx && typeof window.pvGetDawMixerTargetHeight === "function" ? window.pvGetDawMixerTargetHeight() : DAW_TRACK_ROW_HEIGHT;
        const rowTop = (isMx ? 0 : laneIdx * rowH) + 8;
        const clipH = rowH - 16;
        const reps = Math.max(1, Math.min(16, parseInt(reg.loopCount, 10) || 1));
        const x1 = dawTimeToScreenX(reg.startTime);
        const x2 = dawTimeToScreenX(reg.startTime + (Number(reg.duration) || 0) * reps);
        return {
            left: rect.left + x1,
            right: rect.left + Math.max(x1 + 4, x2),
            top: rect.top + rowTop,
            bottom: rect.top + rowTop + clipH,
            localX1: x1,
            localX2: Math.max(x1 + 4, x2),
            localTop: rowTop,
            localH: clipH
        };
    }

    function pvOpenClipToolsForMultiSelect() {
        if (pvMultiSelectedIds.size === 0 || (typeof pvIsDawOpen === "function" && !pvIsDawOpen())) {
            if (typeof pvOpenInlineToolsMenu === "function") pvOpenInlineToolsMenu(false);
            return;
        }
        const firstId = Array.from(pvMultiSelectedIds)[pvMultiSelectedIds.size - 1];
        if (firstId) selectedRegionId = firstId;
        pvClipHighlightActive = true;
        if (typeof pvOpenInlineToolsMenu === "function") {
            pvOpenInlineToolsMenu(true, true);
            if (typeof pvMenuReadyForClick !== "undefined") pvMenuReadyForClick = true;
        }
        if (typeof pvInlineMenuClipTitle !== "undefined" && pvInlineMenuClipTitle && pvMultiSelectedIds.size > 1) {
            pvInlineMenuClipTitle.textContent = "CLIP TOOLS • " + pvMultiSelectedIds.size + " CLIPS";
        }
    }

    function pvClearMultiSelection(redraw) {
        pvMultiSelectedIds.clear();
        pvClipHighlightActive = false;
        if (redraw) dawMarkDirty();
    }

    function pvUpdateMarqueeSelection() {
        const box = document.getElementById("pvDawMarqueeBox");
        const x1 = Math.min(pvMarqueeStartX, pvMarqueeCurX);
        const y1 = Math.min(pvMarqueeStartY, pvMarqueeCurY);
        const x2 = Math.max(pvMarqueeStartX, pvMarqueeCurX);
        const y2 = Math.max(pvMarqueeStartY, pvMarqueeCurY);
        const wBox = Math.max(24, x2 - x1);
        const hBox = Math.max(24, y2 - y1);
        const bx1 = (x2 - x1) < 24 ? (pvMarqueeStartX - 12) : x1;
        const by1 = (y2 - y1) < 24 ? (pvMarqueeStartY - 12) : y1;
        if (box) {
            box.classList.remove("hidden");
            box.style.left = bx1 + "px";
            box.style.top = by1 + "px";
            box.style.width = wBox + "px";
            box.style.height = hBox + "px";
        }
        pvMultiSelectedIds.clear();
        const lanes = pvGetDawTrackLanes();
        let lastHitId = null;
        lanes.forEach(function(lane, laneIdx) {
            lane.regions.forEach(function(reg) {
                if (reg.isEmptyTrack) return;
                const r = pvGetClipBoxScreenRect(reg, laneIdx);
                if (!r) return;
                const overlaps = !(r.right < bx1 || r.left > (bx1 + wBox) || r.bottom < by1 || r.top > (by1 + hBox));
                if (overlaps) {
                    pvMultiSelectedIds.add(reg.id);
                    lastHitId = reg.id;
                }
            });
        });
        if (lastHitId) {
            selectedRegionId = lastHitId;
            pvClipHighlightActive = true;
        }
        dawMarkDirty();
    }

    // Wrap pvDrawDawClipToolsOverlay to draw white borders & circular trim handles ONLY when pvIsClipHighlightVisible is true
    if (typeof pvDrawDawClipToolsOverlay === "function" && !pvDrawDawClipToolsOverlay._pvMod4Wrapped) {
        const _origDrawDawOverlay = pvDrawDawClipToolsOverlay;
        pvDrawDawClipToolsOverlay = function() {
            _origDrawDawOverlay();
            if (!dawTracksCtx || !dawTracksCanvas) return;
            const allLanes = pvGetDawTrackLanes();
            const isMx = (typeof window.pvIsDawMixerOpen === "function" && window.pvIsDawMixerOpen());
            let lanes = allLanes;
            let rowH = DAW_TRACK_ROW_HEIGHT;
            if (isMx && allLanes.length > 0) {
                const selLane = allLanes.find(l => l.regions.some(r => r.id === selectedRegionId)) || allLanes[0];
                lanes = [selLane];
                rowH = (typeof window.pvGetDawMixerTargetHeight === "function") ? window.pvGetDawMixerTargetHeight() : DAW_TRACK_ROW_HEIGHT;
            }
            lanes.forEach(function(lane, laneIdx) {
                const rowTop = laneIdx * rowH + 8;
                const clipH = rowH - 16;
                const midY = rowTop + clipH * 0.5;
                lane.regions.forEach(function(reg) {
                    if (reg.isEmptyTrack) return;
                    if (!pvIsClipHighlightVisible(reg.id)) return;
                    const isMulti = pvMultiSelectedIds.has(reg.id);
                    const reps = Math.max(1, Math.min(16, parseInt(reg.loopCount, 10) || 1));
                    const x1 = dawTimeToScreenX(reg.startTime);
                    const x2 = dawTimeToScreenX(reg.startTime + (Number(reg.duration) || 0) * reps);
                    const clipW = Math.max(4, x2 - x1);
                    dawTracksCtx.save();
                    dawTracksCtx.beginPath();
                    dawTracksCtx.roundRect(x1, rowTop, clipW, clipH, 6);
                    if (isMulti) {
                        dawTracksCtx.fillStyle = "rgba(255, 255, 255, 0.12)";
                        dawTracksCtx.fill();
                    }
                    dawTracksCtx.lineWidth = 2.4;
                    dawTracksCtx.strokeStyle = "#ffffff";
                    dawTracksCtx.stroke();
                    if (clipW >= 18) {
                        [x1, x1 + clipW].forEach(function(hx) {
                            dawTracksCtx.beginPath();
                            dawTracksCtx.arc(hx, midY, 5.5, 0, Math.PI * 2);
                            dawTracksCtx.fillStyle = "#ffffff";
                            dawTracksCtx.fill();
                            dawTracksCtx.lineWidth = 1.6;
                            dawTracksCtx.strokeStyle = "#0b0e17";
                            dawTracksCtx.stroke();
                        });
                    }
                    dawTracksCtx.restore();
                });
            });
        };
        pvDrawDawClipToolsOverlay._pvMod4Wrapped = true;
    }

    function pvHitTestTrimHandle(lx, ly) {
        const lanes = pvGetDawTrackLanes();
        const isMx = (typeof window.pvIsDawMixerOpen === "function" && window.pvIsDawMixerOpen());
        const rowH = isMx && typeof window.pvGetDawMixerTargetHeight === "function" ? window.pvGetDawMixerTargetHeight() : DAW_TRACK_ROW_HEIGHT;
        for (let i = 0; i < lanes.length; i++) {
            const rowTop = (isMx ? 0 : i * rowH) + 8;
            const clipH = rowH - 16;
            const midY = rowTop + clipH * 0.5;
            if (ly < rowTop - 8 || ly > rowTop + clipH + 8) continue;
            for (let j = lanes[i].regions.length - 1; j >= 0; j--) {
                const reg = lanes[i].regions[j];
                if (reg.isEmptyTrack) continue;
                if (!pvIsClipHighlightVisible(reg.id)) continue;
                const x1 = dawTimeToScreenX(reg.startTime);
                const x2 = dawTimeToScreenX(reg.startTime + (Number(reg.duration) || 0));
                const dL = Math.hypot(lx - x1, ly - midY);
                const dR = Math.hypot(lx - x2, ly - midY);
                if (dL <= 18 && dL <= dR) return { reg: reg, side: "left" };
                if (dR <= 18) return { reg: reg, side: "right" };
            }
        }
        return null;
    }

    function pvHitTestExactDawClipAt(lx, ly) {
        const lanes = pvGetDawTrackLanes();
        const isMx = (typeof window.pvIsDawMixerOpen === "function" && window.pvIsDawMixerOpen());
        const rowH = isMx && typeof window.pvGetDawMixerTargetHeight === "function" ? window.pvGetDawMixerTargetHeight() : DAW_TRACK_ROW_HEIGHT;
        let lane = null;
        if (isMx) {
            if (ly < 0 || ly > rowH) return null;
            lane = lanes.find(function(l) { return l.regions.some(function(r) { return r.id === selectedRegionId; }); }) || lanes[0] || null;
        } else {
            const laneIdx = Math.floor(ly / rowH);
            if (laneIdx < 0 || laneIdx >= lanes.length) return null;
            lane = lanes[laneIdx];
        }
        if (!lane) return null;
        for (let i = lane.regions.length - 1; i >= 0; i--) {
            const r = lane.regions[i];
            if (r.isEmptyTrack) continue;
            const reps = Math.max(1, Math.min(16, parseInt(r.loopCount, 10) || 1));
            const x1 = dawTimeToScreenX(r.startTime);
            const x2 = dawTimeToScreenX(r.startTime + (Number(r.duration) || 0) * reps);
            if (lx >= x1 - 6 && lx <= x2 + 6) return r;
        }
        return null;
    }

    function pvApplyNonDestructiveTrim(reg, side, targetSec, origState) {
        if (!reg || !reg._trimFullPcm || !reg._trimFullPcm.length) return;
        const fullDur = Math.max(0.1, reg._trimFullDur || origState.origDur);
        const fullLen = reg._trimFullPcm.length;
        if (side === "left") {
            const delta = targetSec - origState.origStart;
            const nextHead = Math.max(0, Math.min(origState.origTail - 0.12, origState.origHead + delta));
            const applied = nextHead - origState.origHead;
            reg._trimHeadSec = nextHead;
            reg.startTime = Math.max(0, +(origState.origStart + applied).toFixed(3));
            reg.baseStartTime = reg.startTime;
            reg.duration = Math.max(0.12, +(reg._trimTailSec - reg._trimHeadSec).toFixed(3));
        } else {
            const origEnd = origState.origStart + origState.origDur;
            const delta = targetSec - origEnd;
            const nextTail = Math.max(origState.origHead + 0.12, Math.min(fullDur, origState.origTail + delta));
            reg._trimTailSec = nextTail;
            reg.duration = Math.max(0.12, +(reg._trimTailSec - reg._trimHeadSec).toFixed(3));
        }
        const s0 = Math.max(0, Math.min(fullLen - 64, Math.floor((reg._trimHeadSec / fullDur) * fullLen)));
        const s1 = Math.max(s0 + 64, Math.min(fullLen, Math.ceil((reg._trimTailSec / fullDur) * fullLen)));
        const sliced = reg._trimFullPcm.slice(s0, s1);
        reg.pcmData = sliced;
        reg.rawPcmData = sliced;
        reg.visualPcm = buildVisualPcmBuffer(sliced);
        reg._audioBuffer = null;
        reg._pvVisPeaks = null;
    }

    function pvMergeSelectedClips(fallbackToActiveLane) {
        let selectedRegs = timelineRegions.filter(function(r) { return pvMultiSelectedIds.has(r.id) && !r.isEmptyTrack && r.pcmData && r.pcmData.length > 0; });
        if (selectedRegs.length < 2 && fallbackToActiveLane) {
            const activeReg = (typeof pvGetSelectedRegion === "function") ? pvGetSelectedRegion() : null;
            if (activeReg) {
                const tid = activeReg.trackId || activeReg.id;
                const laneClips = timelineRegions.filter(function(r) { return (r.trackId || r.id) === tid && !r.isEmptyTrack && r.pcmData && r.pcmData.length > 0; });
                if (laneClips.length >= 2) {
                    selectedRegs = laneClips;
                }
            }
        }
        if (selectedRegs.length < 2) {
            showToast("Hold screen to draw Selection Box over 2+ clips to Merge");
            return;
        }
        showToast("Merging...");
        if (typeof pvOpenInlineToolsMenu === "function") pvOpenInlineToolsMenu(false);
        pushHistorySnapshot();
        const byTrack = new Map();
        selectedRegs.forEach(function(r) {
            const tid = r.trackId || r.id;
            if (!byTrack.has(tid)) byTrack.set(tid, []);
            byTrack.get(tid).push(r);
        });
        const groupsToMerge = [];
        byTrack.forEach(function(arr) {
            if (arr.length >= 2) groupsToMerge.push(arr);
        });
        if (groupsToMerge.length === 0) groupsToMerge.push(selectedRegs);

        const newSelected = [];
        groupsToMerge.forEach(function(group, gIdx) {
            const sorted = group.slice().sort(function(a, b) { return (Number(a.startTime) || 0) - (Number(b.startTime) || 0); });
            const firstReg = sorted[0];
            const sr = firstReg.sampleRate || DEFAULT_SAMPLE_RATE;
            let minStart = Infinity, maxEnd = 0;
            sorted.forEach(function(r) {
                const st = Math.max(0, Number(r.startTime) || 0);
                const reps = Math.max(1, Math.min(16, parseInt(r.loopCount, 10) || 1));
                const en = st + Math.max(0.05, Number(r.duration) || 0.05) * reps;
                if (st < minStart) minStart = st;
                if (en > maxEnd) maxEnd = en;
            });
            const totalDur = Math.max(0.1, maxEnd - minStart);
            const totalLen = Math.max(256, Math.ceil(totalDur * sr));
            const mergedPcm = new Float32Array(totalLen);
            sorted.forEach(function(r) {
                const rSr = r.sampleRate || sr;
                const rPcm = r.pcmData;
                const gainLin = Math.pow(10, (Number(r._gainDb) || 0) / 20);
                const reps = Math.max(1, Math.min(16, parseInt(r.loopCount, 10) || 1));
                const rDur = Math.max(0.05, Number(r.duration) || (rPcm.length / rSr));
                const segLenOut = Math.max(1, Math.round(rDur * sr));
                for (let rep = 0; rep < reps; rep++) {
                    const segStart = Math.max(0, Number(r.startTime) || 0) + rep * rDur;
                    const off = Math.floor((segStart - minStart) * sr);
                    const ratio = rPcm.length / segLenOut;
                    for (let i = 0; i < segLenOut; i++) {
                        const dst = off + i;
                        if (dst < 0 || dst >= totalLen) continue;
                        const srcPos = i * ratio;
                        const i0 = Math.min(rPcm.length - 1, srcPos | 0);
                        const i1 = Math.min(rPcm.length - 1, i0 + 1);
                        const frac = srcPos - i0;
                        const samp = (rPcm[i0] + (rPcm[i1] - rPcm[i0]) * frac) * gainLin;
                        mergedPcm[dst] = Math.max(-0.98, Math.min(0.98, mergedPcm[dst] + samp));
                    }
                }
            });
            const mergedReg = cloneRegion(firstReg);
            mergedReg.id = "merged_" + Date.now() + "_" + gIdx;
            mergedReg.trackId = firstReg.trackId || firstReg.id;
            mergedReg.startTime = +minStart.toFixed(3);
            mergedReg.baseStartTime = mergedReg.startTime;
            mergedReg.duration = +(totalLen / sr).toFixed(3);
            mergedReg.loopCount = 1;
            mergedReg._gainDb = 0;
            mergedReg.sampleRate = sr;
            mergedReg.pcmData = mergedPcm;
            mergedReg.rawPcmData = new Float32Array(mergedPcm);
            mergedReg.origPcmBackup = new Float32Array(mergedPcm);
            mergedReg.visualPcm = buildVisualPcmBuffer(mergedPcm);
            mergedReg._audioBuffer = null;
            mergedReg._pvVisPeaks = null;
            mergedReg._rtOrigPcmBackup = null;
            mergedReg.pvTrackIcon = firstReg.pvTrackIcon || pvTrackIconStore.get(mergedReg.trackId) || "mic";
            const removeIds = new Set(sorted.map(function(x) { return x.id; }));
            const insertAt = timelineRegions.findIndex(function(x) { return removeIds.has(x.id); });
            timelineRegions = timelineRegions.filter(function(x) { return !removeIds.has(x.id); });
            timelineRegions.splice(Math.max(0, insertAt), 0, mergedReg);
            newSelected.push(mergedReg.id);
        });

        pvMultiSelectedIds.clear();
        pvClipHighlightActive = false;
        newSelected.forEach(function(id) { selectedRegionId = id; });
        dawState.lastTrackSig = "";
        renderTakesDashboard();
        dawMarkDirty();
        drawTimeline();
        drawVcWaveformPreview();
        if (isPlaying) startPlayback(playheadTime);
        showToast("Merged selected clips into 1 clip!");
    }
    window.pvMergeSelectedClips = pvMergeSelectedClips;

    // Wire ALL CLIP TOOLS buttons so multi-selected clips work together in one Undo step
    const ctSplit = document.getElementById("pvSplitRegionBtn");
    if (ctSplit) ctSplit.addEventListener("click", function(ev) {
        if (pvMultiSelectedIds.size < 2) return;
        ev.stopImmediatePropagation();
        const selRegs = timelineRegions.filter(function(r) {
            return pvMultiSelectedIds.has(r.id) && !r.isEmptyTrack && r.pcmData && r.pcmData.length >= 64;
        });
        const splittable = selRegs.filter(function(reg) {
            const rel = playheadTime - reg.startTime;
            return rel > 0.05 && rel < reg.duration - 0.05;
        });
        if (splittable.length === 0) {
            showToast("Move playhead inside selected clips to split them together");
            return;
        }
        pushHistorySnapshot();
        let count = 0;
        splittable.forEach(function(reg, sIdx) {
            const rel = playheadTime - reg.startTime;
            const frac = rel / Math.max(0.05, reg.duration);
            const cutIdx = Math.max(1, Math.min(reg.pcmData.length - 1, Math.floor(frac * reg.pcmData.length)));
            const leftPcm = reg.pcmData.slice(0, cutIdx);
            const rightPcm = reg.pcmData.slice(cutIdx);
            const leftDur = rel;
            const rightDur = Math.max(0.05, reg.duration - rel);
            const rightReg = cloneRegion(reg);
            rightReg.id = "take_" + Date.now() + "_ms_" + sIdx;
            rightReg.trackId = reg.trackId || reg.id;
            rightReg.startTime = reg.startTime + leftDur;
            rightReg.baseStartTime = rightReg.startTime;
            rightReg.duration = rightDur;
            rightReg.pcmData = rightPcm; rightReg.rawPcmData = rightPcm; rightReg.origPcmBackup = rightPcm; rightReg.visualPcm = buildVisualPcmBuffer(rightPcm);
            rightReg._audioBuffer = null; rightReg._pvVisPeaks = null; rightReg._rtOrigPcmBackup = null;
            reg.duration = leftDur;
            reg.pcmData = leftPcm; reg.rawPcmData = leftPcm; reg.origPcmBackup = leftPcm; reg.visualPcm = buildVisualPcmBuffer(leftPcm);
            reg._audioBuffer = null; reg._pvVisPeaks = null; reg._rtOrigPcmBackup = null;
            const idx = timelineRegions.indexOf(reg);
            timelineRegions.splice(idx + 1, 0, rightReg);
            pvMultiSelectedIds.add(rightReg.id);
            selectedRegionId = rightReg.id;
            count++;
        });
        if (typeof pvOpenInlineToolsMenu === "function") pvOpenInlineToolsMenu(false);
        dawState.lastTrackSig = "";
        renderTakesDashboard(); dawMarkDirty(); drawTimeline(); drawVcWaveformPreview();
        if (isPlaying) startPlayback(playheadTime);
        showToast("Split " + count + " selected clip(s) together!");
    }, true);

    const ctDel = document.getElementById("pvDelRegionBtn");
    if (ctDel) ctDel.addEventListener("click", function(ev) {
        if (pvMultiSelectedIds.size < 2) return;
        ev.stopImmediatePropagation();
        const delCount = pvMultiSelectedIds.size;
        pushHistorySnapshot();
        timelineRegions = timelineRegions.filter(function(r) { return !pvMultiSelectedIds.has(r.id); });
        selectedRegionId = timelineRegions.length ? timelineRegions[timelineRegions.length - 1].id : null;
        pvClearMultiSelection(false);
        if (typeof pvOpenInlineToolsMenu === "function") pvOpenInlineToolsMenu(false);
        dawState.lastTrackSig = "";
        renderTakesDashboard(); dawMarkDirty(); drawTimeline(); drawVcWaveformPreview();
        if (isPlaying) {
            if (timelineRegions.length > 0 && getMaxTimelineEnd() > 0.05) startPlayback(playheadTime);
            else stopPlayback(false);
        }
        showToast("Deleted " + delCount + " selected clips!");
    }, true);

    const ctDup = document.getElementById("pvDupRegionBtn");
    if (ctDup) ctDup.addEventListener("click", function(ev) {
        if (pvMultiSelectedIds.size < 2) return;
        ev.stopImmediatePropagation();
        const selRegs = timelineRegions.filter(function(r) { return pvMultiSelectedIds.has(r.id) && !r.isEmptyTrack; });
        if (!selRegs.length) return;
        pushHistorySnapshot();
        const addedIds = [];
        selRegs.forEach(function(orig, i) {
            const dup = cloneRegion(orig);
            dup.id = "dup_" + Date.now() + "_" + i;
            dup.trackId = orig.trackId || orig.id;
            const reps = Math.max(1, Math.min(16, parseInt(orig.loopCount, 10) || 1));
            dup.startTime = orig.startTime + (Number(orig.duration) || 0) * reps;
            dup.baseStartTime = dup.startTime;
            timelineRegions.push(dup);
            addedIds.push(dup.id);
        });
        pvMultiSelectedIds.clear();
        addedIds.forEach(function(id) { pvMultiSelectedIds.add(id); selectedRegionId = id; });
        if (typeof pvOpenInlineToolsMenu === "function") pvOpenInlineToolsMenu(false);
        dawState.lastTrackSig = "";
        renderTakesDashboard(); dawMarkDirty(); drawTimeline(); drawVcWaveformPreview();
        if (isPlaying) startPlayback(playheadTime);
        showToast("Duplicated " + addedIds.length + " selected clips!");
    }, true);

    const ctCopy = document.getElementById("pvCopyRegionBtn");
    if (ctCopy) ctCopy.addEventListener("click", function(ev) {
        if (pvMultiSelectedIds.size < 2) { pvMultiClipboard = null; return; }
        ev.stopImmediatePropagation();
        const selRegs = timelineRegions.filter(function(r) { return pvMultiSelectedIds.has(r.id) && !r.isEmptyTrack; });
        if (!selRegs.length) return;
        let minS = Infinity;
        selRegs.forEach(function(r) { minS = Math.min(minS, Number(r.startTime) || 0); });
        pvMultiClipboard = selRegs.map(function(r) {
            return { reg: cloneRegion(r), relOffset: (Number(r.startTime) || 0) - minS };
        });
        if (typeof pvOpenInlineToolsMenu === "function") pvOpenInlineToolsMenu(false);
        const lbl = document.getElementById("pvPasteClipBtnLabel");
        const bar = document.getElementById("pvPasteClipFloatingBar");
        if (lbl) lbl.textContent = "Copied: " + pvMultiClipboard.length + " clips";
        if (bar) bar.classList.remove("hidden");
        showToast("Copied " + pvMultiClipboard.length + " clips — move playhead and tap Paste");
    }, true);

    const ctPaste = document.getElementById("pvPasteClipHereBtn");
    if (ctPaste) ctPaste.addEventListener("click", function(ev) {
        if (!pvMultiClipboard || !pvMultiClipboard.length) return;
        ev.stopImmediatePropagation();
        pushHistorySnapshot();
        const pastedIds = [];
        pvMultiClipboard.forEach(function(item, i) {
            const p = cloneRegion(item.reg);
            p.id = "take_" + Date.now() + "_mp_" + i;
            p.trackId = item.reg.trackId || item.reg.id;
            p.startTime = Math.max(0, playheadTime + item.relOffset);
            p.baseStartTime = p.startTime;
            timelineRegions.push(p);
            pastedIds.push(p.id);
        });
        pvMultiSelectedIds.clear();
        pastedIds.forEach(function(id) { pvMultiSelectedIds.add(id); selectedRegionId = id; });
        dawState.lastTrackSig = "";
        renderTakesDashboard(); dawMarkDirty(); drawTimeline(); drawVcWaveformPreview();
        if (isPlaying) startPlayback(playheadTime);
        showToast("Pasted " + pastedIds.length + " clips at playhead!");
    }, true);

    const ctDismissPaste = document.getElementById("pvDismissPasteBarBtn");
    if (ctDismissPaste) ctDismissPaste.addEventListener("click", function() { pvMultiClipboard = null; });

    const ctCopyDown = document.getElementById("pvCopyDownRegionBtn");
    if (ctCopyDown) ctCopyDown.addEventListener("click", function() {
        if (pvMultiSelectedIds.size < 2 || typeof pvCopyDownSelectedIds === "undefined") return;
        setTimeout(function() {
            pvCopyDownSelectedIds.clear();
            pvMultiSelectedIds.forEach(function(id) { pvCopyDownSelectedIds.add(id); });
            const b = document.getElementById("pvCopyDownCountBadge");
            if (b) b.textContent = pvCopyDownSelectedIds.size + " selected";
            dawMarkDirty();
        }, 15);
    });

    document.querySelectorAll(".pv-reg-loop-opt-btn").forEach(function(btn) {
        btn.addEventListener("click", function(ev) {
            if (pvMultiSelectedIds.size < 2) return;
            ev.stopImmediatePropagation();
            const cnt = Math.max(1, Math.min(16, parseInt(btn.getAttribute("data-pv-reg-loop"), 10) || 1));
            pushHistorySnapshot();
            timelineRegions.forEach(function(r) {
                if (pvMultiSelectedIds.has(r.id)) r.loopCount = cnt;
            });
            if (typeof pvSyncLoopBarUI === "function") pvSyncLoopBarUI();
            dawMarkDirty(); drawTimeline();
            if (isPlaying) startPlayback(playheadTime);
            showToast(cnt <= 1 ? "Loop cleared on selected clips" : ("Looped " + pvMultiSelectedIds.size + " clips " + cnt + "x"));
        }, true);
    });

    document.querySelectorAll("[data-pv-shift-nudge]").forEach(function(b) {
        b.addEventListener("click", function(ev) {
            if (pvMultiSelectedIds.size < 2) return;
            ev.stopImmediatePropagation();
            const delta = parseFloat(b.getAttribute("data-pv-shift-nudge")) || 0;
            pushHistorySnapshot();
            timelineRegions.forEach(function(r) {
                if (pvMultiSelectedIds.has(r.id)) {
                    r.startTime = Math.max(0, +((Number(r.startTime) || 0) + delta).toFixed(3));
                    r.baseStartTime = r.startTime;
                }
            });
            if (typeof pvSyncInlineControls === "function") pvSyncInlineControls();
            dawMarkDirty(); drawTimeline();
            if (isPlaying) startPlayback(playheadTime);
        }, true);
    });

    const ctShiftSlider = document.getElementById("pvInShiftSlider");
    if (ctShiftSlider) {
        let shiftSlOrigMap = null;
        let shiftSlAnchorStart = 0;
        const initMultiShiftSlider = function() {
            if (pvMultiSelectedIds.size < 2) { shiftSlOrigMap = null; return; }
            shiftSlOrigMap = new Map();
            const activeR = (typeof pvGetSelectedRegion === "function") ? pvGetSelectedRegion() : null;
            shiftSlAnchorStart = activeR ? (Number(activeR.startTime) || 0) : 0;
            timelineRegions.forEach(function(r) {
                if (pvMultiSelectedIds.has(r.id)) shiftSlOrigMap.set(r.id, Number(r.startTime) || 0);
            });
        };
        ctShiftSlider.addEventListener("pointerdown", initMultiShiftSlider, true);
        ctShiftSlider.addEventListener("input", function(ev) {
            if (pvMultiSelectedIds.size < 2) return;
            ev.stopImmediatePropagation();
            if (!shiftSlOrigMap) initMultiShiftSlider();
            if (!shiftSlOrigMap) return;
            const nextAnchor = Math.max(0, parseFloat(ctShiftSlider.value) || 0);
            let dt = nextAnchor - shiftSlAnchorStart;
            let minAllowedDt = -Infinity;
            shiftSlOrigMap.forEach(function(st) { if (-st > minAllowedDt) minAllowedDt = -st; });
            if (dt < minAllowedDt) dt = minAllowedDt;
            timelineRegions.forEach(function(r) {
                if (shiftSlOrigMap.has(r.id)) {
                    const ns = Math.max(0, +(shiftSlOrigMap.get(r.id) + dt).toFixed(3));
                    r.startTime = ns;
                    r.baseStartTime = ns;
                }
            });
            if (typeof pvSyncInlineControls === "function") pvSyncInlineControls();
            dawMarkDirty(); drawTimeline();
        }, true);
        ctShiftSlider.addEventListener("change", function() {
            shiftSlOrigMap = null;
            if (isPlaying) startPlayback(playheadTime);
        });
    }

    function pvReleaseCanvasPointerSafe(ptrId) {
        if (!dawTracksCanvas || ptrId === null || ptrId === undefined) return;
        pvIgnoreInternalCancel = true;
        try {
            dawTracksCanvas.dispatchEvent(new PointerEvent("pointercancel", { pointerId: ptrId, bubbles: false }));
        } catch (_) {}
        pvIgnoreInternalCancel = false;
    }

    // Bind Viewport/Canvas Hold-to-Marquee, Exact-Clip Tap-Toggle Highlight, Multi-Select Group Drag & Clip Trim Handles
    const pvMarqueeTargetEl = dawTracksViewport || dawTracksCanvas;
    if (pvMarqueeTargetEl) {
        pvMarqueeTargetEl.addEventListener("contextmenu", function(ev) {
            if (pvMarqueePtrId !== null || pvMarqueeActive) {
                ev.preventDefault();
            }
        });
        pvMarqueeTargetEl.addEventListener("pointerdown", function(ev) {
            if (isRecording || isCountingIn) return;
            if (typeof pvFadeEditState !== "undefined" && pvFadeEditState.active) return;
            if (typeof pvIsCopyDownSelectMode !== "undefined" && pvIsCopyDownSelectMode) return;
            if (ev.button && ev.button !== 0) return;
            if (ev.target && ev.target.closest && ev.target.closest(".daw-track-card, #dawTrackHeadersOverlay button, #pvDawTrackDotsMenu, #pvInlineRegionToolsMenu, #pvInlineRegionToolDock, #pvRegionLoopControlBar, #pvPasteClipFloatingBar, #pvDawMixerStripPanel, button, input, select")) return;
            if (!dawTracksCanvas) return;

            pvActiveViewportPointers.add(ev.pointerId);
            // Multi-finger pinch-to-zoom detected: immediately cancel hold-marquee & tap state so zoom NEVER hangs
            if (pvActiveViewportPointers.size >= 2) {
                clearTimeout(pvMarqueeHoldTimer);
                pvMarqueePtrId = null;
                pvMarqueeActive = false;
                pvTapDownInfo = null;
                pvGroupDragState = null;
                pvTrimDragState = null;
                const mBox = document.getElementById("pvDawMarqueeBox");
                if (mBox) mBox.classList.add("hidden");
                if (dawTracksViewport) { dawTracksViewport.style.touchAction = ""; dawTracksViewport.style.overflowY = "auto"; }
                return;
            }

            const rect = dawTracksCanvas.getBoundingClientRect();
            const lx = ev.clientX - rect.left;
            const ly = ev.clientY - rect.top;

            const tdMenu = document.getElementById("pvDawTrackDotsMenu");
            if (tdMenu) tdMenu.classList.add("hidden");

            // 1. Check Left / Right Circular Trim Handles First
            const trimHit = pvHitTestTrimHandle(lx, ly);
            if (trimHit) {
                ev.stopImmediatePropagation();
                if (ev.cancelable) ev.preventDefault();
                const reg = trimHit.reg;
                if (!reg._trimFullPcm && reg.pcmData && reg.pcmData.length > 0) {
                    reg._trimFullPcm = new Float32Array(reg.pcmData);
                    reg._trimFullDur = reg.duration;
                    reg._trimHeadSec = 0;
                    reg._trimTailSec = reg.duration;
                }
                pushHistorySnapshot();
                pvTrimDragState = {
                    ptrId: ev.pointerId,
                    reg: reg,
                    side: trimHit.side,
                    origStart: Number(reg.startTime) || 0,
                    origDur: Number(reg.duration) || 0.1,
                    origHead: Number(reg._trimHeadSec) || 0,
                    origTail: typeof reg._trimTailSec === "number" ? reg._trimTailSec : (Number(reg.duration) || 0.1),
                    wasPlaying: isPlaying
                };
                if (dawTracksViewport) { dawTracksViewport.style.touchAction = "none"; }
                if (typeof pvOpenInlineToolsMenu === "function") pvOpenInlineToolsMenu(false);
                try { pvMarqueeTargetEl.setPointerCapture(ev.pointerId); } catch (_) {}
                return;
            }

            // 2. Check Group Drag on Multi-Selected Clips (Touch-drag ANY selected clip to shift all selected clips together)
            const exactHitReg = pvHitTestExactDawClipAt(lx, ly);
            if (pvMultiSelectedIds.size > 0 && exactHitReg && pvMultiSelectedIds.has(exactHitReg.id)) {
                ev.stopImmediatePropagation();
                if (ev.cancelable) ev.preventDefault();
                const origStarts = new Map();
                timelineRegions.forEach(function(r) {
                    if (pvMultiSelectedIds.has(r.id)) origStarts.set(r.id, Number(r.startTime) || 0);
                });
                pvGroupDragState = {
                    ptrId: ev.pointerId,
                    downX: ev.clientX,
                    downY: ev.clientY,
                    moved: false,
                    pushedUndo: false,
                    origStarts: origStarts,
                    wasPlaying: isPlaying
                };
                if (dawTracksViewport) { dawTracksViewport.style.touchAction = "none"; dawTracksViewport.style.overflowY = "hidden"; }
                try { pvMarqueeTargetEl.setPointerCapture(ev.pointerId); } catch (_) {}
                return;
            }

            // Record exact tap state for clean tap-to-toggle white selection border & handles
            pvTapDownInfo = {
                ptrId: ev.pointerId,
                downX: ev.clientX,
                downY: ev.clientY,
                moved: false,
                exactHitId: exactHitReg ? exactHitReg.id : null,
                wasHighlighted: Boolean(exactHitReg && pvIsClipHighlightVisible(exactHitReg.id))
            };

            // Clear selection highlight immediately when pressing empty timeline space
            if (!exactHitReg && (pvMultiSelectedIds.size > 0 || pvClipHighlightActive)) {
                pvClearMultiSelection(true);
                if (typeof pvOpenInlineToolsMenu === "function") pvOpenInlineToolsMenu(false);
            } else if (exactHitReg && pvMultiSelectedIds.size > 0 && !pvMultiSelectedIds.has(exactHitReg.id)) {
                pvMultiSelectedIds.clear();
            }

            // 3. Arm Hold-to-Marquee Selection Box (260ms hold anywhere on timeline area)
            clearTimeout(pvMarqueeHoldTimer);
            pvMarqueePtrId = ev.pointerId;
            pvMarqueeStartX = pvMarqueeCurX = ev.clientX;
            pvMarqueeStartY = pvMarqueeCurY = ev.clientY;
            pvMarqueeActive = false;
            pvMarqueeHoldTimer = setTimeout(function() {
                if (pvMarqueePtrId === null || isRecording || isCountingIn) return;
                pvMarqueeActive = true;
                pvTapDownInfo = null;
                if (navigator.vibrate) { try { navigator.vibrate(18); } catch (_) {} }
                if (typeof pvOpenInlineToolsMenu === "function") pvOpenInlineToolsMenu(false);
                if (dawTracksViewport) { dawTracksViewport.style.touchAction = "none"; dawTracksViewport.style.overflowY = "hidden"; }
                pvIgnoreInternalCancel = true;
                try {
                    dawTracksCanvas.dispatchEvent(new PointerEvent("pointercancel", { pointerId: pvMarqueePtrId, bubbles: false }));
                } catch (_) {}
                pvIgnoreInternalCancel = false;
                try { pvMarqueeTargetEl.setPointerCapture(pvMarqueePtrId); } catch (_) {}
                pvUpdateMarqueeSelection();
            }, 260);
        }, true);
    }

    window.addEventListener("pointermove", function(ev) {
        if (pvTapDownInfo && ev.pointerId === pvTapDownInfo.ptrId) {
            if (Math.hypot(ev.clientX - pvTapDownInfo.downX, ev.clientY - pvTapDownInfo.downY) > 8) {
                pvTapDownInfo.moved = true;
            }
        }
        if (pvTrimDragState && ev.pointerId === pvTrimDragState.ptrId) {
            ev.stopImmediatePropagation();
            if (ev.cancelable) ev.preventDefault();
            const rect = dawTracksCanvas.getBoundingClientRect();
            const targetSec = Math.max(0, dawScreenXToTime(ev.clientX - rect.left));
            pvApplyNonDestructiveTrim(pvTrimDragState.reg, pvTrimDragState.side, targetSec, pvTrimDragState);
            dawMarkDirty();
            drawTimeline();
            return;
        }
        if (pvGroupDragState && ev.pointerId === pvGroupDragState.ptrId) {
            ev.stopImmediatePropagation();
            if (ev.cancelable) ev.preventDefault();
            const dx = ev.clientX - pvGroupDragState.downX;
            if (Math.abs(dx) > 5) {
                if (!pvGroupDragState.pushedUndo) {
                    pushHistorySnapshot();
                    pvGroupDragState.pushedUndo = true;
                }
                pvGroupDragState.moved = true;
                if (typeof pvOpenInlineToolsMenu === "function") pvOpenInlineToolsMenu(false);
                let dt = dx / Math.max(1, dawState.pxPerSec);
                let minAllowedDt = -Infinity;
                pvGroupDragState.origStarts.forEach(function(st) {
                    if (-st > minAllowedDt) minAllowedDt = -st;
                });
                if (dt < minAllowedDt) dt = minAllowedDt;
                timelineRegions.forEach(function(r) {
                    if (pvGroupDragState.origStarts.has(r.id)) {
                        const ns = Math.max(0, +(pvGroupDragState.origStarts.get(r.id) + dt).toFixed(3));
                        r.startTime = ns;
                        r.baseStartTime = ns;
                    }
                });
                dawMarkDirty();
                drawTimeline();
            }
            return;
        }
        if (pvMarqueePtrId !== null && ev.pointerId === pvMarqueePtrId) {
            if (!pvMarqueeActive) {
                if (Math.hypot(ev.clientX - pvMarqueeStartX, ev.clientY - pvMarqueeStartY) > 16) {
                    clearTimeout(pvMarqueeHoldTimer);
                    pvMarqueePtrId = null;
                }
                return;
            }
            ev.stopImmediatePropagation();
            if (ev.cancelable) ev.preventDefault();
            pvMarqueeCurX = ev.clientX;
            pvMarqueeCurY = ev.clientY;
            pvUpdateMarqueeSelection();
        }
    }, true);

    function pvEndAllMod4PointerOps(ev) {
        if (pvIgnoreInternalCancel) return;
        pvActiveViewportPointers.delete(ev.pointerId);
        if (pvTrimDragState && ev.pointerId === pvTrimDragState.ptrId) {
            ev.stopImmediatePropagation();
            const st = pvTrimDragState;
            pvTrimDragState = null;
            if (dawTracksViewport) { dawTracksViewport.style.touchAction = ""; }
            try { if (pvMarqueeTargetEl) pvMarqueeTargetEl.releasePointerCapture(ev.pointerId); } catch (_) {}
            dawMarkDirty();
            drawTimeline();
            if (pvMultiSelectedIds.size > 0) pvOpenClipToolsForMultiSelect();
            if (st.wasPlaying) startPlayback(playheadTime);
            showToast("Trimmed clip (" + st.reg.duration.toFixed(2) + "s)");
            return;
        }
        if (pvGroupDragState && ev.pointerId === pvGroupDragState.ptrId) {
            ev.stopImmediatePropagation();
            const gs = pvGroupDragState;
            pvGroupDragState = null;
            if (dawTracksViewport) { dawTracksViewport.style.touchAction = ""; dawTracksViewport.style.overflowY = "auto"; }
            try { if (pvMarqueeTargetEl) pvMarqueeTargetEl.releasePointerCapture(ev.pointerId); } catch (_) {}
            if (!gs.moved) {
                // Tapped inside already-selected multi-clip -> toggle highlight OFF cleanly
                pvClearMultiSelection(true);
                if (typeof pvOpenInlineToolsMenu === "function") pvOpenInlineToolsMenu(false);
            } else {
                pvOpenClipToolsForMultiSelect();
                showToast("Shifted " + pvMultiSelectedIds.size + " selected clip(s) together");
            }
            dawMarkDirty();
            drawTimeline();
            if (gs.moved && isPlaying) startPlayback(playheadTime);
            return;
        }
        if (pvMarqueePtrId !== null && ev.pointerId === pvMarqueePtrId) {
            clearTimeout(pvMarqueeHoldTimer);
            const wasMarquee = pvMarqueeActive;
            pvMarqueeActive = false;
            pvMarqueePtrId = null;
            const box = document.getElementById("pvDawMarqueeBox");
            if (box) box.classList.add("hidden");
            if (dawTracksViewport) { dawTracksViewport.style.touchAction = ""; dawTracksViewport.style.overflowY = "auto"; }
            try { if (pvMarqueeTargetEl) pvMarqueeTargetEl.releasePointerCapture(ev.pointerId); } catch (_) {}
            if (wasMarquee) {
                pvReleaseCanvasPointerSafe(ev.pointerId);
                ev.stopImmediatePropagation();
                if (pvMultiSelectedIds.size > 0) {
                    dawState.lastTrackSig = "";
                    renderTakesDashboard();
                    pvOpenClipToolsForMultiSelect();
                    showToast("Selected " + pvMultiSelectedIds.size + " clip" + (pvMultiSelectedIds.size === 1 ? "" : "s"));
                } else {
                    pvClearMultiSelection(true);
                    if (typeof pvOpenInlineToolsMenu === "function") pvOpenInlineToolsMenu(false);
                }
                dawMarkDirty();
                return;
            }
        }
        // Handle clean tap-to-toggle clip white border & circular handles WITHOUT leaking ghost pointers to pinch-to-zoom
        if (ev.type === "pointerup" && pvTapDownInfo && ev.pointerId === pvTapDownInfo.ptrId) {
            const info = pvTapDownInfo;
            pvTapDownInfo = null;
            if (!info.moved && !isRecording && !isCountingIn) {
                if (!info.exactHitId) {
                    pvReleaseCanvasPointerSafe(ev.pointerId);
                    pvClearMultiSelection(true);
                    if (typeof pvOpenInlineToolsMenu === "function") pvOpenInlineToolsMenu(false);
                    ev.stopImmediatePropagation();
                    dawMarkDirty();
                } else if (info.wasHighlighted) {
                    pvReleaseCanvasPointerSafe(ev.pointerId);
                    pvClearMultiSelection(true);
                    if (typeof pvOpenInlineToolsMenu === "function") pvOpenInlineToolsMenu(false);
                    ev.stopImmediatePropagation();
                    dawMarkDirty();
                } else {
                    pvMultiSelectedIds.clear();
                    pvClipHighlightActive = true;
                    selectedRegionId = info.exactHitId;
                    dawMarkDirty();
                }
            }
        } else if (ev.type === "pointercancel" && pvTapDownInfo && ev.pointerId === pvTapDownInfo.ptrId) {
            pvTapDownInfo = null;
        }
    }
    window.addEventListener("pointerup", pvEndAllMod4PointerOps, true);
    window.addEventListener("pointercancel", pvEndAllMod4PointerOps, true);

    // 4. Track Card 3-Dot Menu (Move Up, Move Down, Rename, Export as WAV, Remove) + Instrument Icon Picker
    function pvExportTrackLaneAsWav(lane) {
        if (!lane || !lane.regions || !lane.regions.length) return;
        const valid = lane.regions.filter(function(r) { return !r.isEmptyTrack && r.pcmData && r.pcmData.length > 0; });
        if (!valid.length) { showToast("This track has no audio to export yet"); return; }
        const sr = valid[0].sampleRate || DEFAULT_SAMPLE_RATE;
        let maxEnd = 0;
        valid.forEach(function(r) {
            const reps = Math.max(1, Math.min(16, parseInt(r.loopCount, 10) || 1));
            maxEnd = Math.max(maxEnd, (Math.max(0, Number(r.startTime) || 0)) + (Number(r.duration) || 0) * reps);
        });
        const mix = new Float32Array(Math.max(256, Math.ceil(maxEnd * sr)));
        const trkVol = typeof lane.primary.volume === "number" ? lane.primary.volume : 1.0;
        valid.forEach(function(r) {
            const reps = Math.max(1, Math.min(16, parseInt(r.loopCount, 10) || 1));
            const g = trkVol * Math.pow(10, (Number(r._gainDb) || 0) / 20);
            const rDur = Math.max(0.05, Number(r.duration) || (r.pcmData.length / sr));
            for (let rep = 0; rep < reps; rep++) {
                const off = Math.floor(((Math.max(0, Number(r.startTime) || 0)) + rep * rDur) * sr);
                for (let j = 0; j < r.pcmData.length && off + j < mix.length; j++) {
                    mix[off + j] = Math.max(-0.98, Math.min(0.98, mix[off + j] + r.pcmData[j] * g));
                }
            }
        });
        const blob = encodePcmToWavBlob(mix, sr);
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        const safeName = String(lane.primary.label || "track").replace(/[^a-zA-Z0-9_-]+/g, "_");
        a.href = url;
        a.download = safeName + ".wav";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function() { URL.revokeObjectURL(url); }, 2000);
        showToast("Exported " + (lane.primary.label || "Track") + " as WAV");
    }

    function pvMoveTrackLaneUp(trackId) {
        const lanes = pvGetDawTrackLanes();
        const idx = lanes.findIndex(function(l) { return l.trackId === trackId; });
        if (idx < 0 || lanes.length < 2) { showToast("Add another track to move up"); return; }
        if (idx <= 0) { showToast("Track is already at the top"); return; }
        pushHistorySnapshot();
        const tmp = lanes[idx];
        lanes[idx] = lanes[idx - 1];
        lanes[idx - 1] = tmp;
        const reordered = [];
        lanes.forEach(function(l) { l.regions.forEach(function(r) { reordered.push(r); }); });
        timelineRegions = reordered;
        dawState.lastTrackSig = "";
        renderTakesDashboard();
        if (typeof pvRefreshDawMixerStrip === "function") pvRefreshDawMixerStrip();
        dawMarkDirty();
        drawTimeline();
        showToast("Moved " + (tmp.primary.label || "Track") + " up");
    }

    function pvMoveTrackLaneDown(trackId) {
        const lanes = pvGetDawTrackLanes();
        const idx = lanes.findIndex(function(l) { return l.trackId === trackId; });
        if (idx < 0 || lanes.length < 2) { showToast("Add another track to move down"); return; }
        if (idx >= lanes.length - 1) { showToast("Track is already at the bottom"); return; }
        pushHistorySnapshot();
        const tmp = lanes[idx];
        lanes[idx] = lanes[idx + 1];
        lanes[idx + 1] = tmp;
        const reordered = [];
        lanes.forEach(function(l) { l.regions.forEach(function(r) { reordered.push(r); }); });
        timelineRegions = reordered;
        dawState.lastTrackSig = "";
        renderTakesDashboard();
        if (typeof pvRefreshDawMixerStrip === "function") pvRefreshDawMixerStrip();
        dawMarkDirty();
        drawTimeline();
        showToast("Moved " + (tmp.primary.label || "Track") + " down");
    }

    function pvOpenRenameTrackModal(trackId) {
        const lanes = pvGetDawTrackLanes();
        const lane = lanes.find(function(l) { return l.trackId === trackId; });
        if (!lane) return;
        pvActiveRenameLaneId = trackId;
        const modal = document.getElementById("pvDawRenameTrackModal");
        const inp = document.getElementById("pvRenameTrackInput");
        if (!modal || !inp) return;
        inp.value = lane.primary.label || "";
        modal.classList.remove("hidden");
        setTimeout(function() { inp.focus(); inp.select(); }, 30);
    }

    function pvCommitRenameTrack() {
        const modal = document.getElementById("pvDawRenameTrackModal");
        const inp = document.getElementById("pvRenameTrackInput");
        if (!modal || !inp || !pvActiveRenameLaneId) return;
        const nextName = inp.value.trim();
        if (nextName) {
            pushHistorySnapshot();
            timelineRegions.forEach(function(r) {
                if ((r.trackId || r.id) === pvActiveRenameLaneId) r.label = nextName;
            });
            dawState.lastTrackSig = "";
            renderTakesDashboard();
            if (typeof pvRefreshDawMixerStrip === "function") pvRefreshDawMixerStrip();
            dawMarkDirty();
            drawTimeline();
            showToast("Renamed track to " + nextName);
        }
        pvActiveRenameLaneId = null;
        modal.classList.add("hidden");
    }

    const rnClose = document.getElementById("pvRenameCloseBtn");
    const rnCancel = document.getElementById("pvRenameCancelBtn");
    const rnSave = document.getElementById("pvRenameSaveBtn");
    const rnInp = document.getElementById("pvRenameTrackInput");
    if (rnClose) rnClose.addEventListener("click", function() { document.getElementById("pvDawRenameTrackModal").classList.add("hidden"); });
    if (rnCancel) rnCancel.addEventListener("click", function() { document.getElementById("pvDawRenameTrackModal").classList.add("hidden"); });
    if (rnSave) rnSave.addEventListener("click", pvCommitRenameTrack);
    if (rnInp) rnInp.addEventListener("keydown", function(ev) { if (ev.key === "Enter") pvCommitRenameTrack(); });

    function pvOpenTrackIconPicker(trackId) {
        const lanes = pvGetDawTrackLanes();
        const lane = lanes.find(function(l) { return l.trackId === trackId; });
        if (!lane) return;
        pvActiveIconLaneId = trackId;
        const modal = document.getElementById("pvTrackIconPickerModal");
        const grid = document.getElementById("pvIconPickerGrid");
        const sw = document.getElementById("pvIconPickerSwatch");
        const ttl = document.getElementById("pvIconPickerTitle");
        if (!modal || !grid) return;
        const col = lane.primary.color || "#ef4444";
        const curKey = lane.primary.pvTrackIcon || pvTrackIconStore.get(trackId) || "mic";
        if (sw) sw.style.background = col;
        if (ttl) ttl.textContent = "Track Icon • " + (lane.primary.label || "Track");
        grid.innerHTML = "";
        PV_INSTRUMENT_ICONS.forEach(function(ic) {
            const tile = document.createElement("button");
            tile.type = "button";
            tile.className = "pv-icon-pick-tile" + (ic.key === curKey ? " active" : "");
            tile.innerHTML =
                '<span class="w-10 h-10 rounded-full flex items-center justify-center" style="background:' + col + ';border:2px solid rgba(255,255,255,0.85);box-shadow:0 3px 10px ' + col + '88;">' + ic.svg + '</span>' +
                '<span class="text-[10px] font-extrabold text-slate-200 truncate w-full text-center">' + ic.label + '</span>';
            tile.addEventListener("click", function() {
                pvTrackIconStore.set(trackId, ic.key);
                timelineRegions.forEach(function(r) {
                    if ((r.trackId || r.id) === trackId) r.pvTrackIcon = ic.key;
                });
                modal.classList.add("hidden");
                dawState.lastTrackSig = "";
                renderTakesDashboard();
                showToast("Track icon set to " + ic.label);
            });
            grid.appendChild(tile);
        });
        modal.classList.remove("hidden");
    }

    const ipClose = document.getElementById("pvIconPickerCloseBtn");
    const ipModal = document.getElementById("pvTrackIconPickerModal");
    if (ipClose && ipModal) ipClose.addEventListener("click", function() { ipModal.classList.add("hidden"); });
    if (ipModal) ipModal.addEventListener("click", function(ev) { if (ev.target === ipModal) ipModal.classList.add("hidden"); });

    const tdMenu = document.getElementById("pvDawTrackDotsMenu");
    if (tdMenu) {
        ["pointerdown", "mousedown", "touchstart"].forEach(function(evName) {
            tdMenu.addEventListener(evName, function(ev) { ev.stopPropagation(); });
        });
        tdMenu.addEventListener("click", function(ev) {
            const btn = ev.target && ev.target.closest ? ev.target.closest("[data-tm]") : null;
            if (!btn || !pvActiveTrackDotsLaneId) return;
            ev.stopPropagation();
            const act = btn.getAttribute("data-tm");
            const tid = pvActiveTrackDotsLaneId;
            tdMenu.classList.add("hidden");
            const lane = pvGetDawTrackLanes().find(function(l) { return l.trackId === tid; });
            if (act === "moveUp") {
                pvMoveTrackLaneUp(tid);
            } else if (act === "moveDown") {
                pvMoveTrackLaneDown(tid);
            } else if (act === "rename") {
                pvOpenRenameTrackModal(tid);
            } else if (act === "exportWav" && lane) {
                pvExportTrackLaneAsWav(lane);
            } else if (act === "remove") {
                const delBtn = dawTrackHeadersList ? dawTrackHeadersList.querySelector('[data-del-trk="' + tid + '"]') : null;
                if (delBtn) delBtn.click();
            }
        });
    }

    function pvOpenTrackDotsMenu(trackId, anchorEl) {
        const menu = document.getElementById("pvDawTrackDotsMenu");
        if (!menu || !anchorEl) return;
        const isSameOpen = (!menu.classList.contains("hidden") && pvActiveTrackDotsLaneId === trackId);
        if (isSameOpen) { menu.classList.add("hidden"); return; }
        pvActiveTrackDotsLaneId = trackId;
        const r = anchorEl.getBoundingClientRect();
        menu.classList.remove("hidden");
        const mw = menu.offsetWidth || 180;
        const mh = menu.offsetHeight || 215;
        const ftr = document.querySelector("footer");
        const ftrTop = ftr ? ftr.getBoundingClientRect().top : (window.innerHeight - 78);
        const leftPx = Math.max(8, Math.min(window.innerWidth - mw - 8, Math.round(r.right + 6)));
        const topPx = Math.max(52, Math.min(ftrTop - mh - 8, Math.round(r.top)));
        menu.style.left = leftPx + "px";
        menu.style.top = topPx + "px";
    }

    document.addEventListener("click", function(ev) {
        const t = ev.target;
        if (!t || typeof t.closest !== "function") return;
        if (!t.closest("#pvDawTrackDotsMenu, .pv-track-dots-btn")) {
            const m = document.getElementById("pvDawTrackDotsMenu");
            if (m) m.classList.add("hidden");
        }
    });

    function pvEnhanceDawTrackCards() {
        if (!dawTrackHeadersList) return;
        const lanes = pvGetDawTrackLanes();
        const cards = dawTrackHeadersList.querySelectorAll(".daw-track-card");
        cards.forEach(function(card, idx) {
            const lane = lanes[idx];
            if (!lane) return;
            const trk = lane.primary;
            const oldCircle = card.querySelector("[data-rec-trk]");
            if (oldCircle && !oldCircle.getAttribute("data-pv-icon-poster")) {
                const posterBtn = oldCircle.cloneNode(false);
                posterBtn.setAttribute("data-pv-icon-poster", lane.trackId);
                posterBtn.title = "Tap to Choose Track Instrument Icon";
                posterBtn.innerHTML = pvGetTrackIconSvg(lane.trackId, trk);
                posterBtn.style.background = trk.color || "#ef4444";
                posterBtn.style.boxShadow = "0 4px 14px " + (trk.color || "#ef4444") + "88";
                posterBtn.addEventListener("click", function(ev) {
                    ev.stopPropagation();
                    const curInLane = lane.regions.find(function(r) { return r.id === selectedRegionId; }) || trk;
                    selectedRegionId = curInLane.id;
                    pvOpenTrackIconPicker(lane.trackId);
                });
                oldCircle.parentNode.replaceChild(posterBtn, oldCircle);
            }
            if (!card.querySelector(".pv-track-dots-btn")) {
                const centerRow = card.querySelector(".flex-1");
                const dotsBtn = document.createElement("button");
                dotsBtn.type = "button";
                dotsBtn.className = "pv-track-dots-btn";
                dotsBtn.title = "Track Options (Move Up, Move Down, Rename, Export as WAV, Remove)";
                dotsBtn.innerHTML = '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="12" cy="19" r="2.2"/></svg>';
                dotsBtn.addEventListener("click", function(ev) {
                    ev.stopPropagation();
                    pvOpenTrackDotsMenu(lane.trackId, dotsBtn);
                });
                if (centerRow) {
                    centerRow.style.gap = "6px";
                    centerRow.appendChild(dotsBtn);
                } else {
                    card.appendChild(dotsBtn);
                }
            }
        });
    }

    if (typeof renderTakesDashboard === "function" && !renderTakesDashboard._pvMod4Wrapped) {
        const _origRenderTakesDash = renderTakesDashboard;
        renderTakesDashboard = function() {
            const out = _origRenderTakesDash.apply(this, arguments);
            pvEnhanceDawTrackCards();
            return out;
        };
        renderTakesDashboard._pvMod4Wrapped = true;
    }

    if (typeof pvSwitchToMicRecorder === "function" && !pvSwitchToMicRecorder._pvMod4Wrapped) {
        const _origToMic = pvSwitchToMicRecorder;
        pvSwitchToMicRecorder = function() {
            pvClearMultiSelection(false);
            const m = document.getElementById("pvDawTrackDotsMenu");
            if (m) m.classList.add("hidden");
            return _origToMic.apply(this, arguments);
        };
        pvSwitchToMicRecorder._pvMod4Wrapped = true;
    }

    pvEnhanceDawTrackCards();
})();
// === MASTER LOCK MOD #6: SWAP ☰ BESIDE + / DIRECTLY BELOW MIXER STRIP + KEEP ⋮ IN FOOTER + ADD MERGE TO CLIP TOOLS ===
(function applyMasterLockRelocateMixerAndClipToolsMerge() {
    // 1. Add Merge row directly below Shift inside CLIP TOOLS (#pvInlineRtVerticalList)
    const rtList = document.getElementById("pvInlineRtVerticalList");
    if (rtList && !document.getElementById("pvMergeRegionBtn")) {
        const mergeBtn = document.createElement("button");
        mergeBtn.id = "pvMergeRegionBtn";
        mergeBtn.type = "button";
        mergeBtn.className = "pv-inline-rt-row w-full flex items-center rounded-xl overflow-hidden cursor-pointer text-left";
        mergeBtn.innerHTML =
            '<span class="w-11 py-1 flex items-center justify-center shrink-0"><span class="pv-rt-gold-btn w-8 h-8 rounded-full flex items-center justify-center"><svg class="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 12 9 12 7 9"/><polyline points="9 12 7 15"/><polyline points="20 12 15 12 17 9"/><polyline points="15 12 17 15"/><line x1="12" y1="5" x2="12" y2="19"/></svg></span></span>' +
            '<span class="flex-1 px-2.5 py-1.5 text-[13px] font-extrabold text-white">Merge</span>';
        mergeBtn.addEventListener("click", function(ev) {
            ev.stopPropagation();
            if (typeof window.pvMergeSelectedClips === "function") {
                window.pvMergeSelectedClips(true);
            }
        });
        const shiftRow = rtList.querySelector('[data-pv-inline-rt="shift"]');
        if (shiftRow && shiftRow.parentNode === rtList) {
            if (shiftRow.nextSibling) rtList.insertBefore(mergeBtn, shiftRow.nextSibling);
            else rtList.appendChild(mergeBtn);
        } else {
            rtList.appendChild(mergeBtn);
        }
    }

    if (typeof pvSyncMenuToolsVisibility === "function" && !pvSyncMenuToolsVisibility._pvMod6Wrapped) {
        const _origSyncMenuVis = pvSyncMenuToolsVisibility;
        pvSyncMenuToolsVisibility = function() {
            _origSyncMenuVis();
            const mBtn = document.getElementById("pvMergeRegionBtn");
            if (mBtn) mBtn.classList.toggle("hidden", !(typeof pvIsDawOpen === "function" && pvIsDawOpen()));
        };
        pvSyncMenuToolsVisibility._pvMod6Wrapped = true;
    }

    // 2. Swapped Placement:
    //    - ⋮ (#openTakesDashboardBtn) stays permanently in bottom-left footer corner
    //    - ☰ (#pvDawMixerToggleBtn) sits beside + (#addTrackBtn) when Mixer Strip is closed,
    //      and shifts directly underneath the Mixer Strip panel (on document.body) when Mixer Strip is open
    let pvSyncPlacementInProgress = false;
    function pvSyncSwappedButtonPlacement() {
        if (pvSyncPlacementInProgress) return;
        pvSyncPlacementInProgress = true;
        try {
            const dotsBtn = document.getElementById("openTakesDashboardBtn");
            const mixerBtn = document.getElementById("pvDawMixerToggleBtn");
            const addBtn = document.getElementById("addTrackBtn");
            const footerLeft = document.querySelector("footer > .pv-footer-left-col") || document.querySelector("footer > div");

            if (dotsBtn && footerLeft && dotsBtn.parentNode !== footerLeft) {
                footerLeft.insertBefore(dotsBtn, footerLeft.firstChild);
            }

            let slot = document.getElementById("pvMixerDotsSlot");
            if (!slot) {
                slot = document.createElement("div");
                slot.id = "pvMixerDotsSlot";
                slot.className = "hidden";
                document.body.appendChild(slot);
            } else if (slot.parentNode !== document.body) {
                document.body.appendChild(slot);
            }

            if (mixerBtn) {
                const dawOpen = (typeof pvIsDawOpen === "function") ? pvIsDawOpen() : false;
                const panel = document.getElementById("pvDawMixerStripPanel");
                const panelVisible = Boolean(panel && !panel.classList.contains("hidden"));
                const mixerOpen = panelVisible || (typeof window.pvIsDawMixerOpen === "function" && window.pvIsDawMixerOpen());
                if (dawOpen && mixerOpen && panel && panelVisible) {
                    const ftr = document.querySelector("footer");
                    const ftrTop = ftr ? ftr.getBoundingClientRect().top : (window.innerHeight - 78);
                    let pRect = panel.getBoundingClientRect();
                    const maxPanelH = Math.max(200, Math.floor(ftrTop - pRect.top - 58));
                    if (pRect.height > maxPanelH) {
                        panel.style.maxHeight = maxPanelH + "px";
                        pRect = panel.getBoundingClientRect();
                    }
                    const leftPx = Math.round(pRect.left);
                    const widthPx = Math.round(pRect.width || 104);
                    const topPx = Math.max(Math.round(pRect.top + 48), Math.min(Math.floor(ftrTop - 52), Math.round(pRect.bottom + 8)));
                    slot.style.left = leftPx + "px";
                    slot.style.width = widthPx + "px";
                    slot.style.top = topPx + "px";
                    slot.classList.remove("hidden");
                    if (mixerBtn.parentNode !== slot) slot.appendChild(mixerBtn);
                } else {
                    slot.classList.add("hidden");
                    if (addBtn && addBtn.parentElement) {
                        const row = addBtn.parentElement;
                        row.classList.add("pv-add-dots-row");
                        if (mixerBtn.parentNode !== row) row.appendChild(mixerBtn);
                    }
                }
            }

            const ftr = document.querySelector("footer");
            if (ftr) {
                Array.from(ftr.children).forEach(function(ch) {
                    if (!ch.classList.contains("pv-footer-left-col") && !ch.classList.contains("pv-footer-center-col") && !ch.classList.contains("pv-footer-right-col") && ch.children.length === 0) {
                        ch.remove();
                    }
                });
            }
        } finally {
            pvSyncPlacementInProgress = false;
        }
    }

    function pvScheduleSwapSync() {
        pvSyncSwappedButtonPlacement();
        requestAnimationFrame(pvSyncSwappedButtonPlacement);
        setTimeout(pvSyncSwappedButtonPlacement, 70);
    }

    const mixerBtnEl = document.getElementById("pvDawMixerToggleBtn");
    if (mixerBtnEl && !mixerBtnEl._pvMod6ClickBound) {
        mixerBtnEl.addEventListener("click", pvScheduleSwapSync);
        mixerBtnEl._pvMod6ClickBound = true;
    }

    const mixerPanelEl = document.getElementById("pvDawMixerStripPanel");
    if (mixerPanelEl && !mixerPanelEl._pvMod6Observed && typeof MutationObserver !== "undefined") {
        const mo = new MutationObserver(function() { requestAnimationFrame(pvSyncSwappedButtonPlacement); });
        mo.observe(mixerPanelEl, { attributes: true, attributeFilter: ["class", "style"] });
        mixerPanelEl._pvMod6Observed = true;
    }
    // Watch #takesDashboardModal & #closeTakesDashboardBtn so Mixer Strip & ☰ ALWAYS hide immediately when leaving Audio Workstation
    const dawModalEl = document.getElementById("takesDashboardModal");
    if (dawModalEl && !dawModalEl._pvMod6DawObserved && typeof MutationObserver !== "undefined") {
        const dawMo = new MutationObserver(function() {
            if (typeof window.pvRefreshDawMixerStrip === "function") window.pvRefreshDawMixerStrip();
            pvScheduleSwapSync();
        });
        dawMo.observe(dawModalEl, { attributes: true, attributeFilter: ["class"] });
        dawModalEl._pvMod6DawObserved = true;
    }
    const closeDawBtnEl = document.getElementById("closeTakesDashboardBtn");
    if (closeDawBtnEl && !closeDawBtnEl._pvMod6CloseBound) {
        closeDawBtnEl.addEventListener("click", function() {
            setTimeout(function() {
                if (typeof window.pvRefreshDawMixerStrip === "function") window.pvRefreshDawMixerStrip();
                pvScheduleSwapSync();
            }, 0);
        });
        closeDawBtnEl._pvMod6CloseBound = true;
    }
    window.addEventListener("resize", pvSyncSwappedButtonPlacement);

    if (typeof pvRefreshDawMixerStrip === "function" && !pvRefreshDawMixerStrip._pvMod6Wrapped) {
        const _origRefreshMx = pvRefreshDawMixerStrip;
        pvRefreshDawMixerStrip = function() {
            const res = _origRefreshMx.apply(this, arguments);
            pvScheduleSwapSync();
            return res;
        };
        window.pvRefreshDawMixerStrip = pvRefreshDawMixerStrip;
        pvRefreshDawMixerStrip._pvMod6Wrapped = true;
    }
    if (typeof pvSwitchToAudioWorkstation === "function" && !pvSwitchToAudioWorkstation._pvMod6Wrapped) {
        const _origToDaw = pvSwitchToAudioWorkstation;
        pvSwitchToAudioWorkstation = function() {
            const res = _origToDaw.apply(this, arguments);
            pvScheduleSwapSync();
            return res;
        };
        pvSwitchToAudioWorkstation._pvMod6Wrapped = true;
    }
    if (typeof pvSwitchToMicRecorder === "function" && !pvSwitchToMicRecorder._pvMod6Wrapped) {
        const _origToMic6 = pvSwitchToMicRecorder;
        pvSwitchToMicRecorder = function() {
            const res = _origToMic6.apply(this, arguments);
            pvScheduleSwapSync();
            return res;
        };
        pvSwitchToMicRecorder._pvMod6Wrapped = true;
    }

    pvSyncSwappedButtonPlacement();
    setTimeout(pvSyncSwappedButtonPlacement, 140);
})();
// === MASTER LOCK MOD #10: PURE VOICE EFFECTS & CATEGORIES DASHBOARD (ON MIXER FX BUTTON) + MULTI-FX .NSSTUDIO AUTO-UNPACK & COPY DROPDOWN ===
(function initPureVoiceFxDashboardOnMixerFx() {
    const FX_STORAGE_KEY = "pv_fx_dash_installed_nsstudio_v1";
    const FX_BUNDLES_KEY = "pv_fx_dash_bundles_v1";
    const FX_CATEGORIES = [
        "Auto-Tune",
        "Dynamics & Leveling",
        "Vocal EQ & Clarity",
        "Pitch, Harmony & Choir",
        "Stereo Width & Modulation",
        "Warmth & Saturation",
        "Reverb & Delay"
    ];
    function fxEnsureCategoryRegistered(catName) {
        const clean = String(catName || "").replace(/\s+/g, " ").trim();
        if (!clean || /^all(\s+categories)?$/i.test(clean)) return "";
        const low = clean.toLowerCase();
        for (let i = 0; i < FX_CATEGORIES.length; i++) {
            if (FX_CATEGORIES[i].toLowerCase() === low) return FX_CATEGORIES[i];
        }
        FX_CATEGORIES.push(clean);
        return clean;
    }

    const fxBundleHtmlMemory = new Map(); /* bundleId -> full 100% preserved HTML string */
    const fxTrackStateMap = new Map();    /* trackId -> { blendPct: 100, chainIds: [], activeMap: {}, copiesByBase: {}, focusedInstByBase: {} } */
    const fxLiveFrames = new Map();       /* frameKey -> entry */
    const fxMixedBufCache = new Map();    /* frameKey -> { ctx, sig, buf } */
    let fxVisibleFrameKey = null;
    let fxBrowserOpen = false;
    let fxSelectedCategory = "All Categories";
    let fxFocusedId = null;
    let fxOpenCopyDropdownPkgId = null;
    let fxOpenCopyDropdownAnchor = null;

    function fxLoadBundlesStore() {
        try {
            const raw = localStorage.getItem(FX_BUNDLES_KEY);
            const obj = raw ? JSON.parse(raw) : {};
            return (obj && typeof obj === "object") ? obj : {};
        } catch (_) { return {}; }
    }
    function fxSaveBundleHtml(bundleId, htmlStr) {
        if (!bundleId || !htmlStr) return;
        fxBundleHtmlMemory.set(bundleId, htmlStr);
        try {
            const obj = fxLoadBundlesStore();
            obj[bundleId] = htmlStr;
            localStorage.setItem(FX_BUNDLES_KEY, JSON.stringify(obj));
        } catch (_) {}
    }
    function fxGetPkgHtml(pkg) {
        if (!pkg) return "";
        if (pkg.html) return pkg.html;
        if (pkg.bundleId) {
            if (fxBundleHtmlMemory.has(pkg.bundleId)) return fxBundleHtmlMemory.get(pkg.bundleId);
            const obj = fxLoadBundlesStore();
            if (obj[pkg.bundleId]) {
                fxBundleHtmlMemory.set(pkg.bundleId, obj[pkg.bundleId]);
                return obj[pkg.bundleId];
            }
        }
        return "";
    }
    function fxPruneUnusedBundles(installedList) {
        const used = new Set((installedList || []).map(function(x) { return x.bundleId; }).filter(Boolean));
        Array.from(fxBundleHtmlMemory.keys()).forEach(function(k) { if (!used.has(k)) fxBundleHtmlMemory.delete(k); });
        try {
            const obj = fxLoadBundlesStore();
            let changed = false;
            Object.keys(obj).forEach(function(k) { if (!used.has(k)) { delete obj[k]; changed = true; } });
            if (changed) localStorage.setItem(FX_BUNDLES_KEY, JSON.stringify(obj));
        } catch (_) {}
    }

    function fxLoadInstalled() {
        try {
            const raw = localStorage.getItem(FX_STORAGE_KEY);
            const arr = raw ? JSON.parse(raw) : [];
            return Array.isArray(arr) ? arr : [];
        } catch (_) { return []; }
    }
    function fxSaveInstalled(arr) {
        try { localStorage.setItem(FX_STORAGE_KEY, JSON.stringify(arr || [])); } catch (_) {}
    }

    function fxAutoDetectCategory(name, subtitle, preferredCat) {
        const explicitCat = fxEnsureCategoryRegistered(preferredCat);
        if (explicitCat) return explicitCat;
        const s = (String(name || "") + " " + String(subtitle || "")).toLowerCase();
        if (/auto-?\s*tune|autotune|efx\+|dva.*vibrato|retune/.test(s)) return "Auto-Tune";
        if (/comp|limit|gate|level|maxim|de-?breath|dynamic|loud/.test(s)) return "Dynamics & Leveling";
        if (/eq|clarit|de-?ess|air|filter|bright|clean|denoise|noise|voice/.test(s)) return "Vocal EQ & Clarity";
        if (/pitch|tune|harmon|choir|formant|octave|vocalist|key|scale/.test(s)) return "Pitch, Harmony & Choir";
        if (/stereo|width|chorus|flang|phaser|tremolo|vibrato|pan|mod|doubl|widen|rotary/.test(s)) return "Stereo Width & Modulation";
        if (/warm|sat|tube|tape|dist|drive|overdrive|fuzz|excit|crush|analog|preamp/.test(s)) return "Warmth & Saturation";
        if (/reverb|delay|echo|hall|room|plate|space|slap|ambien|shimmer/.test(s)) return "Reverb & Delay";
        return "Dynamics & Leveling";
    }

    function fxGetTrackInfo() {
        const reg = (typeof pvGetSelectedRegion === "function") ? pvGetSelectedRegion() : null;
        if (!reg) return { trackId: "_default", label: "No Track", color: "#ac8e0f", reg: null };
        return { trackId: reg.trackId || reg.id, label: reg.label || "Selected Track", color: reg.color || "#3b82f6", reg: reg };
    }

    function fxGetTrackState(trackId) {
        let st = fxTrackStateMap.get(trackId);
        if (!st) {
            st = { blendPct: 100, chainIds: [], activeMap: {}, copiesByBase: {}, focusedInstByBase: {} };
            fxTrackStateMap.set(trackId, st);
        }
        if (!st.copiesByBase) st.copiesByBase = {};
        if (!st.focusedInstByBase) st.focusedInstByBase = {};
        return st;
    }

    function fxCloseCopyDropdown() {
        fxOpenCopyDropdownPkgId = null;
        fxOpenCopyDropdownAnchor = null;
        const dd = document.getElementById("pvFxCopyDropdown");
        if (dd) { dd.classList.add("hidden"); dd.innerHTML = ""; }
    }

    function fxTrackHasActiveEffects(trackId) {
        const st = fxTrackStateMap.get(trackId);
        if (!st || !st.chainIds.length) return false;
        return st.chainIds.some(function(id) { return Boolean(st.activeMap[id]); });
    }

    function fxGetTrackCounts(trackId) {
        const st = fxTrackStateMap.get(trackId);
        if (!st || !st.chainIds.length) return { total: 0, active: 0 };
        const installed = fxLoadInstalled();
        const validIds = st.chainIds.filter(function(id) { return installed.some(function(p) { return p.id === id; }); });
        const activeCnt = validIds.filter(function(id) { return Boolean(st.activeMap[id]); }).length;
        return { total: validIds.length, active: activeCnt };
    }

    function fxRefreshDryMuteForTrack(trackId) {
        if (!trackId || typeof pvTrackAudioChains === "undefined") return;
        let anyLiveFxPlaying = false;
        fxLiveFrames.forEach(function(e) {
            if (e.trackId !== trackId) return;
            if (e.audioPlaying && !e.renderedBuf && isPlaying && fxTrackHasActiveEffects(trackId)) {
                anyLiveFxPlaying = true;
            }
        });
        const trkEntry = pvTrackAudioChains.get(trackId);
        if (!trkEntry || !trkEntry.trackIn || !trkEntry.trackIn.gain) return;
        const target = anyLiveFxPlaying ? 0.0001 : 1.0;
        try {
            const c = trkEntry.ctx || playAudioCtx;
            if (c) {
                trkEntry.trackIn.gain.cancelScheduledValues(c.currentTime);
                trkEntry.trackIn.gain.setTargetAtTime(target, c.currentTime, 0.008);
            } else {
                trkEntry.trackIn.gain.value = target;
            }
        } catch (_) { trkEntry.trackIn.gain.value = target; }
    }

    function fxSyncTrackCardBadges() {
        if (typeof dawTrackHeadersList === "undefined" || !dawTrackHeadersList) return;
        const lanes = (typeof pvGetDawTrackLanes === "function") ? pvGetDawTrackLanes() : [];
        const cards = dawTrackHeadersList.querySelectorAll(".daw-track-card");
        cards.forEach(function(card, idx) {
            const lane = lanes[idx];
            const oldBadge = card.querySelector(".pv-track-fx-badge");
            if (!lane) { if (oldBadge) oldBadge.remove(); return; }
            const cnt = fxGetTrackCounts(lane.trackId);
            if (cnt.total <= 0) {
                if (oldBadge) oldBadge.remove();
                return;
            }
            const dispNum = cnt.active > 0 ? cnt.active : cnt.total;
            let badge = oldBadge;
            if (!badge) {
                badge = document.createElement("button");
                badge.type = "button";
                badge.className = "pv-track-fx-badge";
                card.appendChild(badge);
            }
            badge.textContent = "FX " + dispNum;
            badge.title = "Open FX Dashboard (" + cnt.active + "/" + cnt.total + " active)";
            badge.classList.toggle("pv-fx-bypassed", cnt.active === 0);
            badge.onclick = function(ev) {
                ev.stopPropagation();
                const curInLane = lane.regions.find(function(r) { return r.id === selectedRegionId; }) || lane.primary;
                if (curInLane) selectedRegionId = curInLane.id;
                if (typeof dawState !== "undefined") dawState.lastTrackSig = "";
                if (typeof renderTakesDashboard === "function") renderTakesDashboard();
                pvOpenPureVoiceFxDashboard();
            };
        });
    }

    function fxSyncMixerFxButtonGlow() {
        const mxBtn = document.getElementById("pvMxFxBtn");
        const info = fxGetTrackInfo();
        const cnt = fxGetTrackCounts(info.trackId);
        if (mxBtn) {
            const dispNum = cnt.active > 0 ? cnt.active : cnt.total;
            mxBtn.textContent = dispNum > 0 ? ("FX " + dispNum) : "FX";
            mxBtn.classList.toggle("fx-active", cnt.active > 0);
        }
        fxSyncTrackCardBadges();
    }

    function fxBuildIconHtml(pkg) {
        if (pkg.svgIcon) {
            return pkg.svgIcon;
        }
        if (pkg.iconMode === "image" && pkg.iconImageDataUrl) {
            return '<img src="' + pkg.iconImageDataUrl + '" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:9999px;">';
        }
        if (pkg.iconMode === "emoji" && pkg.iconEmoji) {
            return '<span style="font-size:15px;line-height:1;">' + pkg.iconEmoji + '</span>';
        }
        return (pkg.iconText || "FX").toUpperCase().slice(0, 4);
    }

    function fxLockDecodeV2(b64) {
        const bin = atob(String(b64 || "").replace(/\s+/g, ""));
        const key = [78, 83, 83, 84, 85, 68, 73, 79, 50, 48, 50, 54];
        const out = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i) ^ key[i % key.length];
        return new TextDecoder().decode(out);
    }
    function fxCalcLockSigV2(payloadB64) {
        let h = 2166136261;
        for (let i = 0; i < payloadB64.length; i++) { h ^= payloadB64.charCodeAt(i); h = Math.imul(h, 16777619); }
        return "NSV2-" + (h >>> 0).toString(16).padStart(8, "0").toUpperCase();
    }
    function fxDecodeBlindBinaryV3(arrayBuf) {
        try {
            const bytes = new Uint8Array(arrayBuf);
            if (bytes.length < 16) return null;
            const magic = [0x4E, 0x53, 0x53, 0x54, 0x00, 0x03, 0xFF, 0xA5];
            for (let i = 0; i < magic.length; i++) { if (bytes[i] !== magic[i]) return null; }
            const expectedSig = ((bytes[8] << 24) | (bytes[9] << 16) | (bytes[10] << 8) | bytes[11]) >>> 0;
            const key = [0x9D, 0x4E, 0x73, 0xC1, 0x2A, 0x8F, 0x55, 0xE3, 0x19, 0xB7, 0x62, 0xD4, 0x3C, 0xA8, 0x71, 0x0E];
            const plain = new Uint8Array(bytes.length - 12);
            let prev = 0x5A, h = 2166136261;
            for (let i = 0; i < plain.length; i++) {
                const enc = bytes[12 + i];
                const k = key[i % key.length] ^ ((i * 31) & 0xFF) ^ prev;
                const b = (enc ^ k) & 0xFF;
                plain[i] = b; prev = enc;
                h ^= b; h = Math.imul(h, 16777619);
            }
            if ((h >>> 0) !== expectedSig) return null;
            const decoded = JSON.parse(new TextDecoder().decode(plain));
            if (decoded && decoded.format === "NS_STUDIO_PLUGIN_V3" && decoded.html) return decoded;
        } catch (_) {}
        return null;
    }

    function fxDecodeAnyNsStudio(arrayBuf) {
        if (!arrayBuf) return null;
        const pkgV3 = fxDecodeBlindBinaryV3(arrayBuf);
        if (pkgV3) return pkgV3;
        try {
            const txt = new TextDecoder().decode(arrayBuf);
            const lockM = txt.match(/<!--NS_STUDIO_LOCKED_V2:(NSV2-[0-9A-F]{8}):([A-Za-z0-9+/=\s]+):END_NS_STUDIO_LOCKED_V2-->/);
            if (lockM && fxCalcLockSigV2(lockM[2].replace(/\s+/g, "")) === lockM[1]) {
                const dec = JSON.parse(fxLockDecodeV2(lockM[2].replace(/\s+/g, "")));
                if (dec && dec.format === "NS_STUDIO_PLUGIN_V2" && dec.html) return dec;
            }
            try { const p = JSON.parse(txt); if (p && p.format === "NS_STUDIO_PLUGIN_V1" && p.sourceSha256 && p.html) return p; } catch (_) {}
        } catch (_) {}
        return null;
    }

    function fxIsEffectFxPkg(pkg) {
        if (!pkg || typeof pkg !== "object" || !pkg.html) return false;
        return true;
    }

    let fxStatusRafId = null;
    let fxStatusFinishTimer = null;
    let fxStatusDoneCallback = null;
    let fxStatusTheme = "dark";
    function fxEnsureFullStatusOverlay() {
        let ov = document.getElementById("pvFxFullStatusOverlay");
        if (ov) return ov;
        ov = document.createElement("div");
        ov.id = "pvFxFullStatusOverlay";
        ov.className = "hidden";
        ov.setAttribute("data-fso-theme", fxStatusTheme);
        ov.innerHTML =
            '<div class="pv-fso-top-bar">' +
                '<button id="pvFsoThemeToggle" type="button" class="pv-fso-pill-toggle" aria-label="Switch Black or White Background">' +
                    '<span id="pvFsoThemeSwatch" class="pv-fso-swatch-dot"></span>' +
                    '<span id="pvFsoThemeLabel">Black</span>' +
                '</button>' +
            '</div>' +
            '<div id="pvFsoEmblemWrap" class="pv-fso-brand-stage" aria-label="Loading Brand Icon">' +
                '<div class="pv-fso-brand-spin-wrapper">' +
                    '<svg class="pv-fso-brand-svg" viewBox="0 0 600 520" xmlns="http://www.w3.org/2000/svg" aria-label="Pure Voice Brand Icon">' +
                        '<path class="pv-fso-piece-tl" d="M 241 198 L 241 366 Q 195 290, 160 230 C 145 206, 128 214, 112 224 C 85 240, 56 226, 40 198 C 25 170, 32 140, 55 130 C 78 120, 102 142, 126 164 C 155 190, 195 218, 241 198 Z" />' +
                        '<path class="pv-fso-piece-bl" d="M 252 200 L 341 342 C 300 342, 275 362, 256 402 C 242 432, 234 468, 212 486 C 190 502, 162 492, 154 464 C 146 436, 156 398, 182 384 C 204 374, 224 384, 238 372 C 248 364, 252 350, 252 332 L 252 200 Z" />' +
                        '<path class="pv-fso-piece-tr" d="M 351 336 L 260 191 C 302 192, 326 172, 344 130 C 356 100, 364 62, 386 44 C 408 26, 434 38, 440 66 C 446 94, 436 132, 412 146 C 392 156, 372 148, 360 158 C 352 166, 351 180, 351 198 L 351 336 Z" />' +
                        '<path class="pv-fso-piece-br" d="M 361 168 L 361 334 C 402 314, 435 328, 466 356 C 492 380, 514 404, 538 398 C 562 392, 576 364, 562 336 C 548 308, 520 290, 494 302 C 474 312, 460 322, 444 300 Q 405 240, 361 168 Z" />' +
                    '</svg>' +
                '</div>' +
            '</div>' +
            '<div id="pvFsoDupBadge" class="hidden flex items-center justify-center w-24 h-24 rounded-full bg-amber-950/90 border-2 border-[#fde047] shadow-[0_0_32px_rgba(253,224,71,0.45)]">' +
                '<svg class="w-12 h-12 text-[#fde047]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12.5l2.7 2.7L16.5 9.5"/></svg>' +
            '</div>' +
            '<div id="pvFsoRejectBadge" class="hidden flex items-center justify-center w-24 h-24 rounded-full bg-red-950/90 border-2 border-red-500 shadow-[0_0_34px_rgba(239,68,68,0.55)]">' +
                '<svg class="w-12 h-12 text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>' +
            '</div>' +
            '<div class="pv-fso-progress-wrap">' +
                '<div id="pvFsoBarTrack" class="pv-fso-bar-track"><div id="pvFsoBarFill" class="pv-fso-bar-fill"></div></div>' +
                '<div class="pv-fso-label-row">' +
                    '<span id="pvFsoStatusLabel">LOADING</span>' +
                    '<span id="pvFsoDotsSpan" style="letter-spacing:0;font-weight:900;"><span class="pv-fso-dot-1">.</span><span class="pv-fso-dot-2">.</span><span class="pv-fso-dot-3">.</span></span>' +
                '</div>' +
                '<div id="pvFsoTitleLabel" class="pv-fso-sub-label">INITIALIZING PURE VOICE AUDIO ENGINE</div>' +
                '<div id="pvFsoDetailLabel" style="font-size:10.5px;color:var(--pv-fso-muted);text-align:center;max-width:300px;line-height:1.45;"></div>' +
                '<button type="button" id="pvFsoDoneBtn" class="hidden pv-fso-done-btn">✓ DONE — OPEN</button>' +
            '</div>';
        document.body.appendChild(ov);
        const thBtn = ov.querySelector("#pvFsoThemeToggle");
        if (thBtn) {
            thBtn.addEventListener("click", function(ev) {
                ev.stopPropagation();
                fxStatusTheme = (fxStatusTheme === "dark") ? "light" : "dark";
                ov.setAttribute("data-fso-theme", fxStatusTheme);
                const lbl = ov.querySelector("#pvFsoThemeLabel");
                if (lbl) lbl.textContent = (fxStatusTheme === "dark") ? "Black" : "White";
            });
        }
        const doneBtn = ov.querySelector("#pvFsoDoneBtn");
        if (doneBtn) {
            doneBtn.addEventListener("click", function(ev) {
                ev.stopPropagation();
                clearTimeout(fxStatusFinishTimer);
                cancelAnimationFrame(fxStatusRafId);
                ov.classList.add("hidden");
                const cb = fxStatusDoneCallback;
                fxStatusDoneCallback = null;
                if (typeof cb === "function") cb();
            });
        }
        return ov;
    }

    function fxShowFullStatusOverlay(opts) {
        const ov = fxEnsureFullStatusOverlay();
        clearTimeout(fxStatusFinishTimer);
        cancelAnimationFrame(fxStatusRafId);
        fxStatusDoneCallback = null;
        const emblemWrap = ov.querySelector("#pvFsoEmblemWrap");
        const dupBadge = ov.querySelector("#pvFsoDupBadge");
        const rejectBadge = ov.querySelector("#pvFsoRejectBadge");
        const barTrack = ov.querySelector("#pvFsoBarTrack");
        const barFill = ov.querySelector("#pvFsoBarFill");
        const statusLbl = ov.querySelector("#pvFsoStatusLabel");
        const dotsSpan = ov.querySelector("#pvFsoDotsSpan");
        const titleLbl = ov.querySelector("#pvFsoTitleLabel");
        const detailLbl = ov.querySelector("#pvFsoDetailLabel");
        const doneBtn = ov.querySelector("#pvFsoDoneBtn");
        ov.classList.remove("hidden");

        if (opts && opts.mode === "rejected") {
            if (emblemWrap) emblemWrap.classList.add("hidden");
            if (dupBadge) dupBadge.classList.add("hidden");
            if (rejectBadge) rejectBadge.classList.remove("hidden");
            if (barTrack) barTrack.classList.remove("hidden");
            if (barFill) { barFill.style.background = "linear-gradient(90deg, #dc2626 0%, #ef4444 65%, #fca5a5 100%)"; barFill.style.transform = "scaleX(1)"; }
            if (statusLbl) { statusLbl.textContent = opts.status || "DOES NOT BELONG HERE"; statusLbl.style.color = "#f87171"; }
            if (dotsSpan) dotsSpan.style.display = "none";
            if (titleLbl) titleLbl.textContent = (opts.area || "STUDIO") + " • " + String(opts.title || "REJECTED").toUpperCase();
            if (detailLbl) detailLbl.textContent = opts.detail || "This file does not belong to this section.";
            if (doneBtn) { doneBtn.textContent = "✓ OK — CLOSE"; doneBtn.classList.remove("hidden"); }
            fxStatusDoneCallback = opts.onDone || null;
            return;
        }

        if (rejectBadge) rejectBadge.classList.add("hidden");
        if (barFill) barFill.style.background = "";
        if (statusLbl) statusLbl.style.color = "";

        if (opts && opts.mode === "duplicate") {
            if (emblemWrap) emblemWrap.classList.add("hidden");
            if (dupBadge) dupBadge.classList.remove("hidden");
            if (barTrack) barTrack.classList.remove("hidden");
            if (barFill) barFill.style.transform = "scaleX(1)";
            if (statusLbl) statusLbl.textContent = "ALREADY UPLOADED";
            if (dotsSpan) dotsSpan.style.display = "none";
            if (titleLbl) titleLbl.textContent = (opts.area || "STUDIO") + " • " + String(opts.title || "FILE").toUpperCase();
            if (detailLbl) detailLbl.textContent = opts.detail || "This file is already installed. Duplicate upload skipped.";
            if (doneBtn) { doneBtn.textContent = "✓ DONE"; doneBtn.classList.remove("hidden"); }
            fxStatusDoneCallback = opts.onDone || null;
            return;
        }

        if (emblemWrap) emblemWrap.classList.remove("hidden");
        if (dupBadge) dupBadge.classList.add("hidden");
        if (barTrack) barTrack.classList.remove("hidden");
        if (barFill) barFill.style.transform = "scaleX(0.08)";
        if (statusLbl) statusLbl.textContent = "LOADING";
        if (dotsSpan) dotsSpan.style.display = "inline";
        if (titleLbl) titleLbl.textContent = "INSTALLING " + (opts.area || "EFFECT FX") + " • " + String(opts.title || "FX").toUpperCase();
        if (detailLbl) detailLbl.textContent = opts.detail || "Unpacking & sorting into Categories A–Z...";
        if (doneBtn) { doneBtn.textContent = "✓ DONE — OPEN"; doneBtn.classList.add("hidden"); }
        fxStatusDoneCallback = opts.onDone || null;

        const dur = 1200;
        const startTime = performance.now();
        function stepProgress(now) {
            const ratio = Math.min(1, 0.08 + ((now - startTime) / dur) * 0.92);
            if (barFill) barFill.style.transform = "scaleX(" + ratio.toFixed(3) + ")";
            if (ratio < 1) fxStatusRafId = requestAnimationFrame(stepProgress);
        }
        fxStatusRafId = requestAnimationFrame(stepProgress);

        fxStatusFinishTimer = setTimeout(function() {
            cancelAnimationFrame(fxStatusRafId);
            if (barFill) barFill.style.transform = "scaleX(1)";
            if (typeof opts.onCommit === "function") {
                try { opts.onCommit(); } catch (_) {}
            }
            if (statusLbl) statusLbl.textContent = "READY";
            if (dotsSpan) dotsSpan.style.display = "none";
            if (titleLbl) titleLbl.textContent = (opts.area || "EFFECT FX") + " INSTALLED • " + String(opts.title || "FX").toUpperCase();
            if (detailLbl) detailLbl.textContent = opts.readyDetail || "Tap DONE — OPEN to view in your Categories list.";
            if (doneBtn) doneBtn.classList.remove("hidden");
        }, dur);
    }

    function fxCheckEffectFxDuplicate(pkg) {
        if (!pkg) return { isDuplicate: false };
        const saved = fxLoadInstalled();
        if (!saved.length) return { isDuplicate: false };
        const pkgSha = String(pkg.sourceSha256 || "").trim();
        const normName = String(pkg.name || "").trim().toLowerCase();

        if (pkg.isFxBundle && Array.isArray(pkg.fxItems) && pkg.fxItems.length > 0) {
            let alreadyCount = 0;
            pkg.fxItems.forEach(function(item) {
                const iBase = String(item.baseFxId || "").trim();
                const iName = String(item.name || "").trim().toLowerCase();
                const exists = saved.some(function(s) {
                    if (iBase && s.baseFxId && s.baseFxId === iBase) return true;
                    if (iName && String(s.name || "").trim().toLowerCase() === iName) return true;
                    return false;
                });
                if (exists) alreadyCount++;
            });
            if (alreadyCount >= pkg.fxItems.length) {
                return {
                    isDuplicate: true,
                    reason: "All " + pkg.fxItems.length + " Effect FX in this file are already uploaded and installed in your Categories."
                };
            }
            return { isDuplicate: false };
        }

        const dupSingle = saved.some(function(s) {
            if (pkgSha && s.sourceSha256 && s.sourceSha256 === pkgSha) return true;
            if (pkg.id && s.id && s.id === pkg.id) return true;
            if (normName && String(s.name || "").trim().toLowerCase() === normName) return true;
            return false;
        });
        if (dupSingle) {
            return {
                isDuplicate: true,
                reason: (pkg.name || "This Effect FX") + " is already uploaded and installed in your Effect FX Categories."
            };
        }
        return { isDuplicate: false };
    }

    function fxIsNsPluginAlreadyInstalled(pkg) {
        if (!pkg) return false;
        const pkgSha = String(pkg.sourceSha256 || "").trim();
        const pkgId = String(pkg.id || "").trim();
        const normName = String(pkg.name || "").trim().toLowerCase();
        // 1. Check installed NS PLUGINS stored in localStorage (excluding Effect FX storage keys)
        try {
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (!k || k === FX_STORAGE_KEY || k === FX_BUNDLES_KEY || k.indexOf("pv_empty_preservation") === 0) continue;
                const raw = localStorage.getItem(k);
                if (!raw || raw.charAt(0) !== "[") continue;
                let arr = null;
                try { arr = JSON.parse(raw); } catch (_) { continue; }
                if (!Array.isArray(arr) || !arr.length) continue;
                const hit = arr.some(function(item) {
                    if (!item || typeof item !== "object") return false;
                    if (!item.html && !item.sourceSha256 && !item.format) return false;
                    if (pkgSha && item.sourceSha256 && item.sourceSha256 === pkgSha) return true;
                    if (pkgId && item.id && item.id === pkgId) return true;
                    if (normName && String(item.name || "").trim().toLowerCase() === normName) return true;
                    return false;
                });
                if (hit) return true;
            }
        } catch (_) {}
        // 2. Check currently visible NS PLUGINS cards in the DOM (built-in & custom)
        if (normName) {
            try {
                const allCards = document.querySelectorAll("[id*=nsPlugin] .font-extrabold, [id*=nsPlugin] .font-bold, [id*=NsPlugin] .font-extrabold, [id*=NsPlugin] .font-bold, [data-ns-plugin-id]");
                for (let j = 0; j < allCards.length; j++) {
                    const el = allCards[j];
                    const txt = String(el.textContent || "").trim().toLowerCase();
                    if (txt === normName) return true;
                }
            } catch (_) {}
        }
        return false;
    }

    function fxEncodeMonoWav(pcm, sr) {
        let usePcm = pcm, useSr = sr || 44100;
        const durSec = pcm.length / Math.max(8000, useSr);
        /* Preserve native studio sample rate (up to 48kHz) so long vocals never alias, crackle, or scratch */
        const targetSr = Math.min(48000, useSr);
        if (useSr > targetSr) {
            const ratio = useSr / targetSr;
            const outLen = Math.max(256, Math.floor(pcm.length / ratio));
            const ds = new Float32Array(outLen);
            for (let i = 0; i < outLen; i++) {
                const pos = i * ratio, idx = pos | 0, frac = pos - idx;
                const s0 = pcm[idx] || 0, s1 = pcm[idx + 1] !== undefined ? pcm[idx + 1] : s0;
                ds[i] = s0 + (s1 - s0) * frac;
            }
            usePcm = ds; useSr = targetSr;
        }
        const len = usePcm.length, buf = new ArrayBuffer(44 + len * 2), v = new DataView(buf);
        const ws = function(off, s) { for (let i = 0; i < s.length; i++) v.setUint8(off + i, s.charCodeAt(i)); };
        ws(0, "RIFF"); v.setUint32(4, 36 + len * 2, true); ws(8, "WAVE");
        ws(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
        v.setUint32(24, useSr, true); v.setUint32(28, useSr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
        ws(36, "data"); v.setUint32(40, len * 2, true);
        let o = 44;
        for (let i = 0; i < len; i++, o += 2) {
            const s = Math.max(-1, Math.min(1, usePcm[i]));
            v.setInt16(o, s < 0 ? s * 0x8000 : s * 0x7fff, true);
        }
        return buf;
    }

    function fxEnsureIframeLayer() {
        const host = document.getElementById("pvFxEditorStage");
        if (!host) return null;
        let layer = document.getElementById("pvFxPersistentIframeLayer");
        if (!layer) {
            layer = document.createElement("div");
            layer.id = "pvFxPersistentIframeLayer";
            layer.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;overflow:hidden;";
            host.appendChild(layer);
        } else if (layer.parentNode !== host) {
            host.appendChild(layer);
        }
        return layer;
    }

    function fxSetVisibleFrame(activeKey) {
        fxVisibleFrameKey = activeKey || null;
        const layer = fxEnsureIframeLayer();
        if (layer) layer.style.pointerEvents = (activeKey && fxLiveFrames.has(activeKey)) ? "auto" : "none";
        fxLiveFrames.forEach(function(entry, key) {
            const show = (key === activeKey);
            if (!entry.frame) return;
            entry.frame.style.visibility = show ? "visible" : "hidden";
            entry.frame.style.opacity = show ? "1" : "0";
            entry.frame.style.pointerEvents = show ? "auto" : "none";
            entry.frame.style.zIndex = show ? "2" : "-1";
        });
    }

    function fxBuildBridgedHtml(pkg, frameKey) {
        const safeKey = String(frameKey || "").replace(/['\\]/g, "");
        const faderBoostCss = "<style>input[type=range]{touch-action:none!important;cursor:pointer!important;}input[type=range]::-webkit-slider-thumb{width:26px!important;height:26px!important;border-radius:9999px!important;border:2.5px solid #ffffff!important;box-shadow:0 0 12px rgba(250,204,21,0.75),0 2px 6px rgba(0,0,0,0.8)!important;cursor:grab!important;}input[type=range]::-moz-range-thumb{width:26px!important;height:26px!important;border-radius:9999px!important;border:2.5px solid #ffffff!important;box-shadow:0 0 12px rgba(250,204,21,0.75),0 2px 6px rgba(0,0,0,0.8)!important;cursor:grab!important;}[class*=fader-track],[class*=v-fader],[class*=vertical-fader],[data-fader]{touch-action:none!important;min-width:28px!important;cursor:ns-resize!important;}[class*=fader-thumb],[class*=fader-handle],[class*=fader-knob],[class*=slider-thumb]{width:26px!important;height:26px!important;min-width:26px!important;min-height:26px!important;border-radius:9999px!important;border:2.5px solid #ffffff!important;box-shadow:0 0 12px rgba(250,204,21,0.75),0 2px 6px rgba(0,0,0,0.85)!important;touch-action:none!important;}</style>";
        const hideCss = (pkg.hideStandaloneBars !== false
            ? "<style>header, footer, #bottom-transport-bar, #load-voice-btn, #loaded-audio-badge, #bl-open-browser-plus-btn, #bl-close-fx-panel-btn, #bl-effects-browser-drawer, #importVocalBtn, #recordVocalBtn, #playDryBtn, #exportWavBtn { display: none !important; } #effects-dashboard-main { padding-top: 0 !important; } #effects-dashboard-main > div:nth-child(1), #effects-dashboard-main > div:nth-child(2) { display: none !important; }</style>"
            : "") + faderBoostCss;
        const bridge = [
            "<script>(function(){",
            "var FX_KEY='" + safeKey + "',fxTrackedCtxs=[],fxActiveSrcs=[],fxCaptured=false,fxMasterMuted=false,fxGainScale=1,fxAutoPlay=false,fxHeadSec=0,fxRegStartSec=0,fxRegEndSec=0,fxPlayEpochWall=0,fxPlayEpochHead=0,fxDelayTimer=null,fxSyncCheckTimer=null,fxWaitSrcTimer=null,fxBundleInitialized=false,fxRenderSeq=0;",
            "try{",
            "  var OAC=window.AudioContext||window.webkitAudioContext;",
            "  var fxGenderMode='male';",
            "  function fxApplyGenderFilters(ctx){",
            "    if(!ctx||!ctx.__fxGLow||!ctx.__fxGMid||!ctx.__fxGHi)return;",
            "    var now=ctx.currentTime||0;",
            "    if(fxGenderMode==='female'){",
            "      ctx.__fxGLow.frequency.setTargetAtTime(165,now,0.03);ctx.__fxGLow.gain.setTargetAtTime(-3.8,now,0.03);",
            "      ctx.__fxGMid.frequency.setTargetAtTime(2950,now,0.03);ctx.__fxGMid.gain.setTargetAtTime(3.6,now,0.03);",
            "      ctx.__fxGHi.frequency.setTargetAtTime(7800,now,0.03);ctx.__fxGHi.gain.setTargetAtTime(2.6,now,0.03);",
            "    }else{",
            "      ctx.__fxGLow.frequency.setTargetAtTime(175,now,0.03);ctx.__fxGLow.gain.setTargetAtTime(3.2,now,0.03);",
            "      ctx.__fxGMid.frequency.setTargetAtTime(2600,now,0.03);ctx.__fxGMid.gain.setTargetAtTime(-1.8,now,0.03);",
            "      ctx.__fxGHi.frequency.setTargetAtTime(7800,now,0.03);ctx.__fxGHi.gain.setTargetAtTime(-0.8,now,0.03);",
            "    }",
            "  }",
            "  if(OAC&&!OAC._fxW){var W=function(){var i=arguments.length?new OAC(arguments[0]):new OAC();try{var gIn=i.createGain();var gLow=i.createBiquadFilter();gLow.type='lowshelf';gLow.frequency.value=175;gLow.gain.value=0;var gMid=i.createBiquadFilter();gMid.type='peaking';gMid.frequency.value=2600;gMid.Q.value=1.0;gMid.gain.value=0;var gHi=i.createBiquadFilter();gHi.type='highshelf';gHi.frequency.value=7800;gHi.gain.value=0;var g=i.createGain();g.gain.value=fxMasterMuted?0:fxGainScale;gIn._isFxOut=true;gLow._isFxOut=true;gMid._isFxOut=true;gHi._isFxOut=true;g._isFxOut=true;AudioNode.prototype.connect.call(gIn,gLow);AudioNode.prototype.connect.call(gLow,gMid);AudioNode.prototype.connect.call(gMid,gHi);AudioNode.prototype.connect.call(gHi,g);AudioNode.prototype.connect.call(g,i.destination);i.__fxIn=gIn;i.__fxGLow=gLow;i.__fxGMid=gMid;i.__fxGHi=gHi;i.__fxOut=g;fxApplyGenderFilters(i);}catch(_){}fxTrackedCtxs.push(i);return i;};W.prototype=OAC.prototype;W._fxW=true;window.AudioContext=W;if(window.webkitAudioContext)window.webkitAudioContext=W;}",
            "  document.addEventListener('click',function(ev){",
            "    var b=ev.target&&ev.target.closest?ev.target.closest('button'):null;if(!b)return;",
            "    var txt=(b.textContent||'').toLowerCase().trim();",
            "    if(txt==='male'||txt==='female'||(txt.indexOf('male')!==-1&&txt.length<12)){",
            "      fxGenderMode=txt.indexOf('female')!==-1?'female':'male';",
            "      for(var k=0;k<fxTrackedCtxs.length;k++)fxApplyGenderFilters(fxTrackedCtxs[k]);",
            "    }",
            "  },true);",
            "  function fxEnsureHwFaderCss(){",
            "    if(document.getElementById('pvFxHwFaderCss'))return;",
            "    var st=document.createElement('style');st.id='pvFxHwFaderCss';",
            "    st.textContent='.pv-fx-hw-fader-well{position:relative!important;width:34px!important;min-width:34px!important;background:transparent!important;border:none!important;box-shadow:none!important;overflow:visible!important;cursor:ns-resize!important;touch-action:none!important;user-select:none!important;-webkit-user-select:none!important;} .pv-fx-hw-fader-well>.pv-fx-orig-hidden{opacity:0!important;pointer-events:none!important;} .pv-fx-hw-fader-ticks{position:absolute;inset:8px 1px 8px 1px;pointer-events:none;display:flex;flex-direction:column;justify-content:space-between;z-index:1;} .pv-fx-hw-fader-tick-row{display:flex;justify-content:space-between;align-items:center;} .pv-fx-hw-fader-tick{width:6px;height:1px;background:rgba(200,168,107,0.45);} .pv-fx-hw-fader-slot{position:absolute;left:50%;top:8px;bottom:8px;width:5px;transform:translateX(-50%);background:#0a0a0a;border-radius:3px;box-shadow:inset 0 1px 4px rgba(0,0,0,0.95),1px 0 0 rgba(255,255,255,0.14);pointer-events:none;z-index:2;} .pv-fx-hw-fader-cap{position:absolute;left:50%;top:50%;width:26px;height:36px;transform:translate(-50%,-50%);border-radius:3px;background:repeating-linear-gradient(180deg,rgba(255,255,255,0.24) 0px,rgba(255,255,255,0.24) 2px,rgba(0,0,0,0.14) 2px,rgba(0,0,0,0.14) 4px),linear-gradient(180deg,#d2d2d2 0%,#969696 18%,#bababa 46%,#585858 50%,#e8e8e8 54%,#cccccc 82%,#757575 100%);border:1px solid #2b2b2b;box-shadow:0 4px 8px rgba(0,0,0,0.75),inset 0 1px 0 rgba(255,255,255,0.88);pointer-events:none;z-index:4;will-change:top;} .pv-fx-hw-fader-line{position:absolute;left:0;right:0;top:50%;height:2.5px;transform:translateY(-50%);background:#1a1a1a;box-shadow:0 1px 0 rgba(255,255,255,0.45);pointer-events:none;}';",
            "    document.head.appendChild(st);",
            "  }",
            "  function fxReadFaderNorm(el){",
            "    var rng=el.querySelector('input[type=range]');",
            "    if(rng){var mn=parseFloat(rng.min)||0,mx=parseFloat(rng.max)||100,v=parseFloat(rng.value)||0;return Math.max(0,Math.min(1,(v-mn)/Math.max(1e-6,mx-mn)));}",
            "    var nodes=el.querySelectorAll('.pv-fx-orig-hidden, .pv-fx-orig-hidden *');",
            "    for(var i=0;i<nodes.length;i++){",
            "      var s=nodes[i].style;if(!s)continue;",
            "      if(s.height&&s.height.indexOf('%')!==-1){var ph=parseFloat(s.height);if(isFinite(ph))return Math.max(0,Math.min(1,ph/100));}",
            "      if(s.bottom&&s.bottom.indexOf('%')!==-1){var pb=parseFloat(s.bottom);if(isFinite(pb))return Math.max(0,Math.min(1,pb/100));}",
            "      if(s.top&&s.top.indexOf('%')!==-1){var pt=parseFloat(s.top);if(isFinite(pt))return Math.max(0,Math.min(1,1-pt/100));}",
            "    }",
            "    return 0.5;",
            "  }",
            "  function fxUpgradeOneFader(el){",
            "    if(!el||el.dataset.pvHwFader)return;",
            "    el.dataset.pvHwFader='1';",
            "    Array.prototype.forEach.call(el.children,function(ch){ch.classList.add('pv-fx-orig-hidden');});",
            "    el.classList.add('pv-fx-hw-fader-well');",
            "    var ticks=document.createElement('div');ticks.className='pv-fx-hw-fader-ticks';",
            "    for(var t=0;t<9;t++){var r=document.createElement('div');r.className='pv-fx-hw-fader-tick-row';r.innerHTML='<span class=pv-fx-hw-fader-tick></span><span class=pv-fx-hw-fader-tick></span>';ticks.appendChild(r);}",
            "    var slot=document.createElement('div');slot.className='pv-fx-hw-fader-slot';",
            "    var cap=document.createElement('div');cap.className='pv-fx-hw-fader-cap';",
            "    var ln=document.createElement('div');ln.className='pv-fx-hw-fader-line';cap.appendChild(ln);",
            "    el.appendChild(ticks);el.appendChild(slot);el.appendChild(cap);",
            "    var syncCap=function(){var n=fxReadFaderNorm(el);cap.style.top=(14+(1-n)*72)+'%';};",
            "    syncCap();",
            "    try{var mo=new MutationObserver(syncCap);mo.observe(el,{attributes:true,attributeFilter:['style','value'],subtree:true});}catch(_){}",
            "    el.addEventListener('pointerdown',function(ev){try{el.setPointerCapture(ev.pointerId);}catch(_){}setTimeout(syncCap,0);},true);",
            "    el.addEventListener('pointermove',function(){syncCap();},true);",
            "    el.addEventListener('touchmove',function(ev){if(ev.cancelable)ev.preventDefault();syncCap();},{passive:false});",
            "    el.addEventListener('input',syncCap,true);",
            "  }",
            "  function fxBoostFaderThumbsDom(){",
            "    try{",
            "      fxEnsureHwFaderCss();",
            "      document.querySelectorAll('div').forEach(function(d){",
            "        if(d.dataset.pvHwFader||d.closest('.pv-fx-hw-fader-well,header,footer'))return;",
            "        var h=d.offsetHeight,w=d.offsetWidth;",
            "        if(h<55||h>230||w<6||w>46||h<w*1.7)return;",
            "        var hasInnerTrack=false;",
            "        Array.prototype.forEach.call(d.children,function(ch){",
            "          if(ch.tagName==='DIV'&&ch.offsetHeight>=55&&ch.offsetWidth>=6&&ch.offsetWidth<=40&&ch.offsetHeight>ch.offsetWidth*1.7&&ch.children.length>0)hasInnerTrack=true;",
            "        });",
            "        if(hasInnerTrack)return;",
            "        var hasPct=false;",
            "        var desc=d.querySelectorAll('div,span,input[type=range]');",
            "        for(var i=0;i<desc.length;i++){",
            "          var el=desc[i];",
            "          if(el.tagName==='INPUT'||(el.style&&((el.style.height&&el.style.height.indexOf('%')!==-1)||(el.style.bottom&&el.style.bottom.indexOf('%')!==-1)||(el.style.top&&el.style.top.indexOf('%')!==-1)))){hasPct=true;break;}",
            "        }",
            "        if(hasPct)fxUpgradeOneFader(d);",
            "      });",
            "    }catch(_){}",
            "  }",
            "  window.addEventListener('load',function(){",
            "    setTimeout(fxBoostFaderThumbsDom,80);",
            "    setInterval(fxBoostFaderThumbsDom,650);",
            "    try{var bmo=new MutationObserver(function(){setTimeout(fxBoostFaderThumbsDom,20);});bmo.observe(document.body,{childList:true,subtree:true});}catch(_){}",
            "  });",
            "  if(typeof AudioNode!=='undefined'&&AudioNode.prototype.connect&&!AudioNode.prototype.connect._fxT){var oc=AudioNode.prototype.connect;AudioNode.prototype.connect=function(d){if(!this._isFxOut&&this.context&&(this.context.__fxIn||this.context.__fxOut)&&d===this.context.destination){var a=Array.prototype.slice.call(arguments);a[0]=this.context.__fxIn||this.context.__fxOut;return oc.apply(this,a);}return oc.apply(this,arguments);};AudioNode.prototype.connect._fxT=true;}",
            "  if(typeof OfflineAudioContext!=='undefined'&&OfflineAudioContext.prototype.startRendering){var osr=OfflineAudioContext.prototype.startRendering;OfflineAudioContext.prototype.startRendering=function(){var sq=++fxRenderSeq;var p=osr.apply(this,arguments);if(p&&p.then)p.then(function(buf){try{if(sq!==fxRenderSeq)return;if(buf&&buf.length>256){fxCaptured=true;var cL=new Float32Array(buf.getChannelData(0));var cR=buf.numberOfChannels>1?new Float32Array(buf.getChannelData(1)):null;parent.postMessage({type:'PV_FX_RENDERED_BUFFER',key:FX_KEY,sr:buf.sampleRate,chL:cL.buffer,chR:cR?cR.buffer:null},'*',cR?[cL.buffer,cR.buffer]:[cL.buffer]);}}catch(_){}});return p;};}",
            "  if(typeof AudioBufferSourceNode!=='undefined'&&AudioBufferSourceNode.prototype.start){var obs=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(){try{if(fxCaptured&&this.context&&!(this.context instanceof OfflineAudioContext))return;if(this.context&&!(this.context instanceof OfflineAudioContext)){var s=this;fxActiveSrcs.push(s);if(fxActiveSrcs.length>64)fxActiveSrcs.shift();parent.postMessage({type:'PV_FX_PLAYING',key:FX_KEY,playing:true},'*');}}catch(_){}return obs.apply(this,arguments);};}",
            "}catch(_){}",
            "function fxMute(m){fxMasterMuted=Boolean(m);var tgt=fxMasterMuted?0:fxGainScale;for(var i=0;i<fxTrackedCtxs.length;i++){try{var c=fxTrackedCtxs[i];if(c&&c.__fxOut){c.__fxOut.gain.cancelScheduledValues(c.currentTime);c.__fxOut.gain.setTargetAtTime(tgt,c.currentTime,0.008);}}catch(_){}}}",
            "function fxResume(){for(var i=0;i<fxTrackedCtxs.length;i++){try{if(fxTrackedCtxs[i]&&fxTrackedCtxs[i].state==='suspended')fxTrackedCtxs[i].resume();}catch(_){}}}",
            "function fxSuspendAll(){for(var i=0;i<fxTrackedCtxs.length;i++){try{if(fxTrackedCtxs[i]&&fxTrackedCtxs[i].state==='running')fxTrackedCtxs[i].suspend();}catch(_){}}}",
            "function fxStopAll(){clearTimeout(fxDelayTimer);clearInterval(fxSyncCheckTimer);clearInterval(fxWaitSrcTimer);var a=fxActiveSrcs.splice(0);for(var i=0;i<a.length;i++){try{a[i].stop();}catch(_){}}try{if(typeof pauseAudioPlayback==='function')pauseAudioPlayback();}catch(_){}try{document.querySelectorAll('audio,video').forEach(function(e){try{e.pause();}catch(_){}});}catch(_){}}",
            "function fxFindPlay(){var ids=['play-btn','ppAuditionBtn','whAuditionBtn','pvPlayStopBtn','playPauseBtn','playBtn','auditionBtn'];for(var i=0;i<ids.length;i++){var b=document.getElementById(ids[i]);if(b)return b;}return null;}",
            "function fxBaseOf(id){var s=String(id||'');var ix=s.indexOf('__');return ix>0?s.slice(0,ix):s;}",
            "var fxLastCopiesSig='';",
            "function fxPostCopiesState(force){",
            "  if(!fxBundleInitialized)return;",
            "  try{",
            "    var list=(typeof activeChainModIds!=='undefined'&&Array.isArray(activeChainModIds))?activeChainModIds:[];",
            "    var byBase={};",
            "    for(var i=0;i<list.length;i++){",
            "      var instId=list[i];",
            "      var b=fxBaseOf(instId);",
            "      if(!byBase[b])byBase[b]=[];",
            "      var isOn=Boolean(typeof moduleStates!=='undefined'&&moduleStates[instId]&&moduleStates[instId].active);",
            "      byBase[b].push({instId:instId,copyNum:byBase[b].length+1,active:isOn});",
            "    }",
            "    var cur=(typeof currentFocusedModuleId!=='undefined')?currentFocusedModuleId:null;",
            "    var sig=JSON.stringify([cur,byBase]);",
            "    if(!force&&sig===fxLastCopiesSig)return;",
            "    fxLastCopiesSig=sig;",
            "    parent.postMessage({type:'PV_FX_COPIES_STATE',key:FX_KEY,focusedInstId:cur,focusedBaseId:cur?fxBaseOf(cur):null,copiesByBase:byBase},'*');",
            "  }catch(_){}",
            "}",
            "function fxSyncBundleState(d){",
            "  try{",
            "    fxBundleInitialized=true;",
            "    if(typeof d.blendPct==='number'&&typeof globalFxChainBlendPct!=='undefined'){globalFxChainBlendPct=d.blendPct;}",
            "    var actIds=Array.isArray(d.activeBaseIds)?d.activeBaseIds:[];",
            "    var chainBases=Array.isArray(d.chainBaseIds)?d.chainBaseIds:actIds;",
            "    var curList=(typeof activeChainModIds!=='undefined'&&Array.isArray(activeChainModIds))?activeChainModIds.slice():[];",
            "    var nextList=[];",
            "    for(var i=0;i<curList.length;i++){",
            "      var cid=curList[i];",
            "      if(chainBases.indexOf(fxBaseOf(cid))!==-1&&nextList.indexOf(cid)===-1)nextList.push(cid);",
            "    }",
            "    for(var j=0;j<chainBases.length;j++){",
            "      var bId=chainBases[j];",
            "      var hasAny=nextList.some(function(x){return fxBaseOf(x)===bId;});",
            "      if(!hasAny)nextList.push(bId);",
            "    }",
            "    if(typeof moduleStates!=='undefined'&&moduleStates){",
            "      Object.keys(moduleStates).forEach(function(k){",
            "        var b=fxBaseOf(k);",
            "        if(actIds.indexOf(b)===-1){if(moduleStates[k])moduleStates[k].active=false;}",
            "      });",
            "      actIds.forEach(function(b){",
            "        var cInit=nextList.filter(function(x){return fxBaseOf(x)===b;});",
            "        cInit.forEach(function(x){if(!moduleStates[x])moduleStates[x]={active:true};});",
            "        var copies=nextList.filter(function(x){return fxBaseOf(x)===b;});",
            "        var anyAlreadyOn=copies.some(function(x){return moduleStates[x]&&moduleStates[x].active;});",
            "        if(!anyAlreadyOn){copies.forEach(function(x){if(moduleStates[x])moduleStates[x].active=true;});}",
            "      });",
            "    }",
            "    if(typeof activeChainModIds!=='undefined'){activeChainModIds=nextList;}",
            "    if(typeof isBrowserDrawerOpen!=='undefined'){isBrowserDrawerOpen=false;}",
            "    if(typeof currentFocusedModuleId!=='undefined'){",
            "      if(d.focusedInstId&&nextList.indexOf(d.focusedInstId)!==-1){currentFocusedModuleId=d.focusedInstId;}",
            "      else if(d.focusedBaseId){",
            "        if(currentFocusedModuleId&&fxBaseOf(currentFocusedModuleId)===d.focusedBaseId&&nextList.indexOf(currentFocusedModuleId)!==-1){}",
            "        else{var sameC=nextList.filter(function(x){return fxBaseOf(x)===d.focusedBaseId;});currentFocusedModuleId=sameC.length?sameC[sameC.length-1]:d.focusedBaseId;}",
            "      }else{currentFocusedModuleId=nextList[0]||null;}",
            "    }",
            "    if(typeof updateAudioGraph==='function'){updateAudioGraph();}",
            "    if(typeof renderDashboardView==='function'){renderDashboardView();}",
            "    if(typeof resizeLiveCanvas==='function'){requestAnimationFrame(resizeLiveCanvas);}",
            "    fxPostCopiesState(true);",
            "  }catch(_){}",
            "}",
            "function fxSelectCopyInst(instId){",
            "  try{",
            "    if(typeof isBrowserDrawerOpen!=='undefined')isBrowserDrawerOpen=false;",
            "    if(typeof currentFocusedModuleId!=='undefined'&&instId)currentFocusedModuleId=instId;",
            "    if(typeof renderDashboardView==='function')renderDashboardView();",
            "    if(typeof resizeLiveCanvas==='function')requestAnimationFrame(resizeLiveCanvas);",
            "    fxPostCopiesState(true);",
            "  }catch(_){}",
            "}",
            "function fxAddCopyForBase(baseId){",
            "  try{",
            "    if(typeof window._pvAddEffectInstance==='function'){window._pvAddEffectInstance(baseId);}",
            "    fxPostCopiesState(true);",
            "  }catch(_){}",
            "}",
            "function fxDeleteCopyInst(instId){",
            "  try{",
            "    var b=fxBaseOf(instId);",
            "    if(typeof moduleStates!=='undefined'&&moduleStates[instId])moduleStates[instId].active=false;",
            "    if(typeof disposeModuleDsp==='function')disposeModuleDsp(instId);",
            "    if(typeof activeChainModIds!=='undefined')activeChainModIds=activeChainModIds.filter(function(x){return x!==instId;});",
            "    if(instId!==b&&typeof moduleStates!=='undefined')delete moduleStates[instId];",
            "    if(typeof currentFocusedModuleId!=='undefined'&&currentFocusedModuleId===instId){",
            "      var rem=(typeof activeChainModIds!=='undefined')?activeChainModIds.filter(function(x){return fxBaseOf(x)===b;}):[];",
            "      currentFocusedModuleId=rem.length?rem[rem.length-1]:((typeof activeChainModIds!=='undefined'&&activeChainModIds.length)?activeChainModIds[activeChainModIds.length-1]:null);",
            "    }",
            "    if(typeof updateAudioGraph==='function')updateAudioGraph();",
            "    if(typeof renderDashboardView==='function')renderDashboardView();",
            "    fxPostCopiesState(true);",
            "  }catch(_){}",
            "}",
            "function fxToggleCopyInst(instId){",
            "  try{",
            "    if(typeof moduleStates!=='undefined'&&moduleStates[instId]){",
            "      moduleStates[instId].active=!moduleStates[instId].active;",
            "      if(typeof updateAudioGraph==='function')updateAudioGraph();",
            "      if(typeof renderDashboardView==='function')renderDashboardView();",
            "      fxPostCopiesState(true);",
            "    }",
            "  }catch(_){}",
            "}",
            "function fxTransport(act,sec,meta){",
            "  clearTimeout(fxDelayTimer);clearInterval(fxSyncCheckTimer);clearInterval(fxWaitSrcTimer);",
            "  if(meta&&typeof meta==='object'){",
            "    if(typeof meta.regStartSec==='number')fxRegStartSec=Math.max(0,meta.regStartSec);",
            "    if(typeof meta.regEndSec==='number')fxRegEndSec=Math.max(0,meta.regEndSec);",
            "    if(typeof meta.gain==='number')fxGainScale=Math.max(0,Math.min(2,meta.gain));",
            "  }",
            "  var pb=fxFindPlay();",
            "  var ma=document.getElementById('pv-media-audio');",
            "  if(act==='stop'){",
            "    fxAutoPlay=false;",
            "    fxMute(true);",
            "    if(ma){try{ma.pause();}catch(_){}}",
            "    fxStopAll();",
            "    fxSuspendAll();",
            "    try{parent.postMessage({type:'PV_FX_PLAYING',key:FX_KEY,playing:false},'*');}catch(_){}",
            "    return true;",
            "  }",
            "  if(act==='restart'){",
            "    if(ma){try{ma.currentTime=0;}catch(_){}}",
            "    try{document.querySelectorAll('audio,video').forEach(function(e){e.currentTime=0;});}catch(_){}",
            "    return true;",
            "  }",
            "  if(act==='play'){",
            "    var drift=(meta&&meta.startWallMs)?Math.max(0,(Date.now()-meta.startWallMs)/1000):0;",
            "    var nowHead=Math.max(0,(Number(sec)||0)+drift);",
            "    fxPlayEpochWall=Date.now();fxPlayEpochHead=nowHead;",
            "    fxResume();",
            "    fxMute(false);",
            "    if(ma){",
            "      ma.loop=false;",
            "      if(!ma.src){",
            "        fxAutoPlay=true;fxHeadSec=nowHead;",
            "        var wStart=Date.now();",
            "        fxWaitSrcTimer=setInterval(function(){",
            "          if(!fxAutoPlay||fxMasterMuted){clearInterval(fxWaitSrcTimer);return;}",
            "          if(ma&&ma.src){",
            "            clearInterval(fxWaitSrcTimer);fxAutoPlay=false;",
            "            var liveH=fxPlayEpochHead+(Date.now()-fxPlayEpochWall)/1000;",
            "            fxTransport('play',liveH,{regStartSec:fxRegStartSec,regEndSec:fxRegEndSec,gain:fxGainScale,startWallMs:Date.now()});",
            "          }else if(Date.now()-wStart>3500){clearInterval(fxWaitSrcTimer);}",
            "        },25);",
            "        return false;",
            "      }",
            "      if(fxRegEndSec>fxRegStartSec&&nowHead>=fxRegEndSec-0.02){try{ma.pause();}catch(_){}parent.postMessage({type:'PV_FX_PLAYING',key:FX_KEY,playing:true},'*');return true;}",
            "      function startMediaAt(targetHead){",
            "        if(fxMasterMuted)return;",
            "        clearInterval(fxWaitSrcTimer);",
            "        var rel=Math.max(0,targetHead-fxRegStartSec);",
            "        var wasPaused=ma.paused;",
            "        try{if(typeof ensureMediaElementConnected==='function')ensureMediaElementConnected();}catch(_){}",
            "        try{if(typeof updateAudioGraph==='function')updateAudioGraph();}catch(_){}",
            "        fxResume();",
            "        if(wasPaused){",
            "          try{ma.currentTime=rel;}catch(_){}",
            "          for(var ci=0;ci<fxTrackedCtxs.length;ci++){try{var cc=fxTrackedCtxs[ci];if(cc&&cc.__fxOut){cc.__fxOut.gain.cancelScheduledValues(cc.currentTime);cc.__fxOut.gain.setValueAtTime(0.0001,cc.currentTime);}}catch(_){}}",
            "          var pr=ma.play();",
            "          var onLiveOk=function(){",
            "            if(fxMasterMuted){try{ma.pause();}catch(_){}return;}",
            "            for(var cj=0;cj<fxTrackedCtxs.length;cj++){try{var cc2=fxTrackedCtxs[cj];if(cc2&&cc2.__fxOut){cc2.__fxOut.gain.cancelScheduledValues(cc2.currentTime);cc2.__fxOut.gain.setTargetAtTime(fxGainScale,cc2.currentTime,0.025);}}catch(_){}}",
            "            parent.postMessage({type:'PV_FX_PLAYING',key:FX_KEY,playing:true},'*');",
            "          };",
            "          if(pr&&pr.then){",
            "            pr.then(onLiveOk).catch(function(){",
            "              parent.postMessage({type:'PV_FX_PLAYING',key:FX_KEY,playing:false},'*');",
            "            });",
            "          }else{onLiveOk();}",
            "        }else{",
            "          fxMute(false);",
            "          if(Math.abs((ma.currentTime||0)-rel)>1.5){try{ma.currentTime=rel;}catch(_){}}",
            "          parent.postMessage({type:'PV_FX_PLAYING',key:FX_KEY,playing:true},'*');",
            "        }",
            "        clearInterval(fxSyncCheckTimer);",
            "        fxSyncCheckTimer=setInterval(function(){",
            "          if(fxMasterMuted||!ma||ma.paused){return;}",
            "          var curH=fxPlayEpochHead+(Date.now()-fxPlayEpochWall)/1000;",
            "          if(fxRegEndSec>fxRegStartSec&&curH>=fxRegEndSec){try{ma.pause();}catch(_){}clearInterval(fxSyncCheckTimer);return;}",
            "          var expRel=Math.max(0,curH-fxRegStartSec);",
            "          if(Math.abs((ma.currentTime||0)-expRel)>2.0){try{ma.currentTime=expRel;}catch(_){}}",
            "        },600);",
            "      }",
            "      if(nowHead<fxRegStartSec-0.02){",
            "        try{ma.pause();ma.currentTime=0;}catch(_){}",
            "        parent.postMessage({type:'PV_FX_PLAYING',key:FX_KEY,playing:true},'*');",
            "        var waitMs=Math.max(10,Math.round((fxRegStartSec-nowHead)*1000));",
            "        fxDelayTimer=setTimeout(function(){startMediaAt(fxRegStartSec);},waitMs);",
            "        return true;",
            "      }",
            "      startMediaAt(nowHead);",
            "      return true;",
            "    }else{",
            "      if(pb){pb.click();return true;}",
            "      var au=document.querySelector('audio,video');",
            "      var rel=Math.max(0,nowHead-fxRegStartSec);",
            "      if(au){try{if(Math.abs((au.currentTime||0)-rel)>0.18||au.paused)au.currentTime=rel;au.play();parent.postMessage({type:'PV_FX_PLAYING',key:FX_KEY,playing:true},'*');return true;}catch(_){}}",
            "      return false;",
            "    }",
            "  }",
            "  return false;",
            "}",
            "window.__PV_FX_BRIDGE__={transport:fxTransport,syncBundle:fxSyncBundleState,selectCopy:fxSelectCopyInst,addCopy:fxAddCopyForBase,deleteCopy:fxDeleteCopyInst,toggleCopy:fxToggleCopyInst,mute:fxMute,stopAll:fxStopAll};",
            "window.addEventListener('message',function(ev){var d=ev.data||{};if(d.type==='PV_FX_INJECT_WAV'&&d.wavBuffer){try{fxAutoPlay=false;fxHeadSec=Math.max(0,Number(d.playheadTime)||0);fxRegStartSec=Math.max(0,Number(d.regStartSec)||0);fxRegEndSec=Math.max(0,Number(d.regEndSec)||0);if(typeof d.gain==='number')fxGainScale=Math.max(0,Math.min(2,d.gain));var inp=document.getElementById('voice-file-input')||document.querySelector('input[type=file][accept*=audio],input[type=file]');if(inp){var f=new File([d.wavBuffer],(d.trackName||'track')+'.wav',{type:'audio/wav'});var dt=new DataTransfer();dt.items.add(f);inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}));var doneSent=false;var maEl=document.getElementById('pv-media-audio');var finishInj=function(){if(doneSent)return;if(maEl&&!maEl.src)return;doneSent=true;try{parent.postMessage({type:'PV_FX_DECODED',key:FX_KEY},'*');}catch(_){}};if(maEl){maEl.addEventListener('canplaythrough',finishInj,{once:true});maEl.addEventListener('canplay',finishInj,{once:true});var pollStart=Date.now();var srcPoll=setInterval(function(){if(doneSent){clearInterval(srcPoll);return;}if(maEl.src&&maEl.readyState>=3){clearInterval(srcPoll);finishInj();}else if(Date.now()-pollStart>2500){clearInterval(srcPoll);doneSent=true;try{parent.postMessage({type:'PV_FX_DECODED',key:FX_KEY},'*');}catch(_){}}},25);}else{setTimeout(finishInj,35);}}}catch(_){}}else if(d.type==='PV_FX_TRANSPORT'&&d.action){fxTransport(d.action,d.playheadTime,d.meta);}else if(d.type==='PV_FX_BUNDLE_SYNC'){fxSyncBundleState(d);}else if(d.type==='PV_FX_BUNDLE_SELECT_COPY'){fxSelectCopyInst(d.instId);}else if(d.type==='PV_FX_BUNDLE_ADD_COPY'){fxAddCopyForBase(d.baseId);}else if(d.type==='PV_FX_BUNDLE_DELETE_COPY'){fxDeleteCopyInst(d.instId);}else if(d.type==='PV_FX_BUNDLE_TOGGLE_COPY'){fxToggleCopyInst(d.instId);}else if(d.type==='PV_FX_BUNDLE_RESET'){var rb=document.getElementById('active-fx-reset-btn');if(rb)rb.click();}});",
            "window.addEventListener('load',function(){",
            "  try{",
            "    if(typeof window.renderDashboardView==='function'&&!window.renderDashboardView._fxRepW){var ordv=window.renderDashboardView;window.renderDashboardView=function(){var r=ordv.apply(this,arguments);setTimeout(function(){fxPostCopiesState(false);},10);return r;};window.renderDashboardView._fxRepW=true;}",
            "    if(typeof window._pvAddEffectInstance==='function'&&!window._pvAddEffectInstance._fxRepW){var oaei=window._pvAddEffectInstance;window._pvAddEffectInstance=function(){var r=oaei.apply(this,arguments);setTimeout(function(){fxPostCopiesState(true);},15);return r;};window._pvAddEffectInstance._fxRepW=true;}",
            "    document.addEventListener('click',function(ev){if(ev.target&&ev.target.closest&&ev.target.closest('#active-fx-copy-btn,#active-fx-delete-btn,#active-fx-power-toggle')){setTimeout(function(){fxPostCopiesState(true);},30);}},true);",
            "  }catch(_){}",
            "  setTimeout(function(){try{parent.postMessage({type:'PV_FX_READY',key:FX_KEY},'*');}catch(_){}},15);",
            "});",
            "})();<\/script>"
        ].join("\n");
        const raw = String(fxGetPkgHtml(pkg) || "");
        if (/<head[^>]*>/i.test(raw)) return raw.replace(/<head[^>]*>/i, function(m) { return m + "\n" + hideCss + "\n" + bridge; });
        return hideCss + "\n" + bridge + "\n" + raw;
    }

    function fxGetTrackPlaybackMeta(trackId) {
        const regs = Array.isArray(timelineRegions)
            ? timelineRegions.filter(function(r) { return (r.trackId || r.id) === trackId && !r.isEmptyTrack && r.pcmData && r.pcmData.length > 128; })
            : [];
        if (!regs.length) return { hasAudio: false, regs: [], primary: null, regStartSec: 0, regEndSec: 0, gain: 1, sig: "empty" };
        const anySolo = timelineRegions.some(function(r) { return Boolean(r && r.solo); });
        const primary = regs[0];
        const isMuted = Boolean(primary.muted) || (anySolo && !primary.solo);
        const vol = (typeof primary.volume === "number" && isFinite(primary.volume)) ? Math.max(0, Math.min(2, primary.volume)) : 1.0;
        let minS = Infinity, maxE = 0;
        const sigParts = [];
        regs.forEach(function(r) {
            const st = Math.max(0, Number(r.startTime) || 0);
            const reps = Math.max(1, Math.min(16, parseInt(r.loopCount, 10) || 1));
            const dur = Math.max(0.05, Number(r.duration) || (r.pcmData.length / (r.sampleRate || DEFAULT_SAMPLE_RATE)));
            if (st < minS) minS = st;
            if (st + dur * reps > maxE) maxE = st + dur * reps;
            sigParts.push(r.id + ":" + r.pcmData.length + ":" + reps);
        });
        if (!isFinite(minS)) minS = 0;
        return {
            hasAudio: true,
            regs: regs,
            primary: primary,
            regStartSec: minS,
            regEndSec: maxE,
            gain: isMuted ? 0 : vol,
            sig: regs.length === 1 ? sigParts[0] : (sigParts.join("|") + "@" + minS.toFixed(2) + "-" + maxE.toFixed(2))
        };
    }

    function fxBuildTrackCombinedPcm(meta) {
        if (!meta || !meta.hasAudio || !meta.regs.length) return null;
        if (meta.regs.length === 1 && (parseInt(meta.regs[0].loopCount, 10) || 1) <= 1) {
            return { pcm: meta.regs[0].pcmData, sr: meta.regs[0].sampleRate || DEFAULT_SAMPLE_RATE };
        }
        const sr = meta.regs[0].sampleRate || DEFAULT_SAMPLE_RATE;
        const totalDur = Math.max(0.1, meta.regEndSec - meta.regStartSec);
        const totalLen = Math.max(256, Math.ceil(totalDur * sr));
        const mix = new Float32Array(totalLen);
        meta.regs.forEach(function(r) {
            const rPcm = r.pcmData;
            const rSr = r.sampleRate || sr;
            const g = Math.pow(10, (Number(r._gainDb) || 0) / 20);
            const reps = Math.max(1, Math.min(16, parseInt(r.loopCount, 10) || 1));
            const rDur = Math.max(0.05, Number(r.duration) || (rPcm.length / rSr));
            const segLen = Math.max(1, Math.round(rDur * sr));
            const ratio = rPcm.length / segLen;
            for (let rep = 0; rep < reps; rep++) {
                const off = Math.floor(((Math.max(0, Number(r.startTime) || 0) + rep * rDur) - meta.regStartSec) * sr);
                for (let i = 0; i < segLen; i++) {
                    const dst = off + i;
                    if (dst < 0 || dst >= totalLen) continue;
                    const pos = i * ratio, i0 = Math.min(rPcm.length - 1, pos | 0), i1 = Math.min(rPcm.length - 1, i0 + 1);
                    const s = (rPcm[i0] + (rPcm[i1] - rPcm[i0]) * (pos - i0)) * g;
                    mix[dst] = Math.max(-0.98, Math.min(0.98, mix[dst] + s));
                }
            }
        });
        return { pcm: mix, sr: sr };
    }

    function fxGetFrameKeyForPkg(trackId, pkg) {
        if (pkg && pkg.bundleId) return trackId + "::bundle::" + pkg.bundleId;
        return trackId + "::" + (pkg ? pkg.id : "");
    }

    function fxSyncBundleIframeState(trackId, bundleId, focusedBaseId, focusedInstId) {
        if (!bundleId) return;
        const key = trackId + "::bundle::" + bundleId;
        const entry = fxLiveFrames.get(key);
        if (!entry || !entry.frame || !entry.frame.contentWindow) return;
        const st = fxGetTrackState(trackId);
        const installed = fxLoadInstalled();
        const chainBaseIds = [];
        const activeBaseIds = [];
        st.chainIds.forEach(function(id) {
            const p = installed.find(function(x) { return x.id === id; });
            if (p && p.bundleId === bundleId && p.baseFxId) {
                if (chainBaseIds.indexOf(p.baseFxId) === -1) chainBaseIds.push(p.baseFxId);
                if (st.activeMap[id] && activeBaseIds.indexOf(p.baseFxId) === -1) activeBaseIds.push(p.baseFxId);
            }
        });
        let fBase = focusedBaseId || null;
        if (!fBase && fxFocusedId) {
            const fp = installed.find(function(x) { return x.id === fxFocusedId; });
            if (fp && fp.bundleId === bundleId) fBase = fp.baseFxId;
        }
        const fInst = focusedInstId || (fBase && st.focusedInstByBase && st.focusedInstByBase[fBase]) || null;
        entry.syncedOnce = true;
        entry.lastSyncPayload = { type: "PV_FX_BUNDLE_SYNC", chainBaseIds: chainBaseIds, focusedBaseId: fBase, focusedInstId: fInst, activeBaseIds: activeBaseIds, blendPct: st.blendPct };
        try {
            const br = entry.frame.contentWindow.__PV_FX_BRIDGE__;
            if (br && typeof br.syncBundle === "function") br.syncBundle(entry.lastSyncPayload);
            else entry.frame.contentWindow.postMessage(entry.lastSyncPayload, "*");
        } catch (_) {}
    }

    function fxInjectTrackIntoEntry(entry, trackInfo, autoPlay) {
        if (!entry || !entry.frame || !entry.frame.contentWindow) return;
        const meta = fxGetTrackPlaybackMeta(entry.trackId);
        if (!meta.hasAudio) { entry.decoded = true; entry.regSig = "empty"; return; }
        const combined = fxBuildTrackCombinedPcm(meta);
        if (!combined || !combined.pcm || combined.pcm.length <= 128) { entry.decoded = true; return; }
        entry.regSig = meta.sig;
        const injWall = Date.now();
        try {
            const wavBuf = fxEncodeMonoWav(combined.pcm, combined.sr);
            entry.frame.contentWindow.postMessage({ type: "PV_FX_INJECT_WAV", wavBuffer: wavBuf, trackName: (trackInfo && trackInfo.label) || (meta.primary && meta.primary.label) || "Track", autoPlay: Boolean(autoPlay), playheadTime: playheadTime, regStartSec: meta.regStartSec, regEndSec: meta.regEndSec, gain: meta.gain, startWallMs: injWall }, "*", [wavBuf]);
        } catch (_) {}
    }

    function fxMountOrReuseFrame(pkg, trackInfo, forceReload) {
        const tid = (trackInfo && trackInfo.trackId) || "_default";
        const key = fxGetFrameKeyForPkg(tid, pkg);
        const layer = fxEnsureIframeLayer();
        if (!layer) return null;
        const meta = fxGetTrackPlaybackMeta(tid);
        const regSig = meta.sig;
        let entry = fxLiveFrames.get(key);
        if (!entry || forceReload) {
            if (entry && entry.frame && entry.frame.parentNode) entry.frame.parentNode.removeChild(entry.frame);
            fxMixedBufCache.delete(key);
            const frame = document.createElement("iframe");
            frame.className = "w-full h-full border-0 bg-black";
            frame.style.cssText = "position:absolute;inset:0;width:100%;height:100%;visibility:hidden;opacity:0;pointer-events:none;z-index:-1;";
            frame.setAttribute("allow", "microphone *; autoplay *; midi *");
            frame.srcdoc = fxBuildBridgedHtml(pkg, key);
            layer.appendChild(frame);
            entry = { key: key, frame: frame, pkg: pkg, bundleId: pkg.bundleId || "", trackId: tid, regSig: regSig, ready: false, syncedOnce: false, decoded: false, audioPlaying: false, renderedBuf: null, renderedSig: "", lastSyncPayload: null };
            fxLiveFrames.set(key, entry);
        } else if (entry.ready && entry.regSig !== regSig && meta.hasAudio) {
            entry.renderedBuf = null; entry.renderedSig = ""; fxMixedBufCache.delete(key);
            fxInjectTrackIntoEntry(entry, trackInfo, Boolean(isPlaying && fxTrackHasActiveEffects(tid)));
        }
        if (pkg.bundleId && entry.ready) {
            fxSyncBundleIframeState(tid, pkg.bundleId, pkg.baseFxId);
        }
        return { key: key, entry: entry };
    }

    function fxIsEntryActive(entry) {
        const trkExists = Array.isArray(timelineRegions) && timelineRegions.some(function(r) { return (r.trackId || r.id) === entry.trackId && !r.isEmptyTrack; });
        if (!trkExists) return false;
        const st = fxTrackStateMap.get(entry.trackId);
        if (!st) return false;
        if (entry.bundleId) {
            const installed = fxLoadInstalled();
            return st.chainIds.some(function(id) {
                const p = installed.find(function(x) { return x.id === id; });
                return p && p.bundleId === entry.bundleId && Boolean(st.activeMap[id]);
            });
        }
        return st.chainIds.indexOf(entry.pkg.id) !== -1 && Boolean(st.activeMap[entry.pkg.id]);
    }

    function fxSendTransportSync(entry, action, ph, meta) {
        if (!entry || !entry.frame || !entry.frame.contentWindow) return false;
        try {
            const br = entry.frame.contentWindow.__PV_FX_BRIDGE__;
            if (br && typeof br.transport === "function") {
                return Boolean(br.transport(action, ph, meta));
            }
        } catch (_) {}
        try {
            entry.frame.contentWindow.postMessage({ type: "PV_FX_TRANSPORT", action: action, playheadTime: ph, meta: meta || null }, "*");
            return true;
        } catch (_) { return false; }
    }

    function fxSyncAllFramesPlayback(playingNow, isRestart, targetTime) {
        const ph = (typeof targetTime === "number" && isFinite(targetTime)) ? Math.max(0, targetTime) : Math.max(0, playheadTime);
        const wallNow = Date.now();
        fxLiveFrames.forEach(function(entry) {
            const isOn = fxIsEntryActive(entry);
            const meta = fxGetTrackPlaybackMeta(entry.trackId);
            if (!playingNow || !isOn || entry.renderedBuf || !meta.hasAudio) {
                entry.audioPlaying = false;
                fxSendTransportSync(entry, "stop", ph, null);
                fxRefreshDryMuteForTrack(entry.trackId);
            } else {
                if (entry.ready && entry.regSig !== meta.sig) {
                    entry.decoded = false;
                    fxInjectTrackIntoEntry(entry, null, true);
                    return;
                }
                if (entry.bundleId) fxSyncBundleIframeState(entry.trackId, entry.bundleId, null);
                const playMeta = { regStartSec: meta.regStartSec, regEndSec: meta.regEndSec, gain: meta.gain, startWallMs: wallNow };
                if (isRestart) fxSendTransportSync(entry, "restart", 0, playMeta);
                if (entry.decoded) {
                    entry.audioPlaying = true;
                    fxRefreshDryMuteForTrack(entry.trackId);
                }
                const started = fxSendTransportSync(entry, "play", ph, playMeta);
                if (!started) {
                    entry.audioPlaying = false;
                    fxRefreshDryMuteForTrack(entry.trackId);
                }
            }
        });
    }

    window.addEventListener("message", function(ev) {
        const d = ev.data || {};
        if (!d || !d.type) return;
        if (d.type === "PV_FX_READY" && d.key) {
            const e = fxLiveFrames.get(d.key);
            if (!e) return;
            e.ready = true;
            if (e.bundleId) fxSyncBundleIframeState(e.trackId, e.bundleId, null);
            fxInjectTrackIntoEntry(e, null, Boolean(isPlaying && fxIsEntryActive(e)));
        } else if (d.type === "PV_FX_DECODED" && d.key) {
            const e = fxLiveFrames.get(d.key);
            if (!e) return;
            e.decoded = true;
            if (e.bundleId) fxSyncBundleIframeState(e.trackId, e.bundleId, null);
            if (isPlaying && fxIsEntryActive(e) && !e.renderedBuf) {
                const m = fxGetTrackPlaybackMeta(e.trackId);
                e.audioPlaying = true;
                fxRefreshDryMuteForTrack(e.trackId);
                fxSendTransportSync(e, "play", playheadTime, { regStartSec: m.regStartSec, regEndSec: m.regEndSec, gain: m.gain, startWallMs: Date.now() });
            } else {
                fxSendTransportSync(e, "stop", playheadTime, null);
            }
        } else if (d.type === "PV_FX_RENDERED_BUFFER" && d.key && d.chL) {
            const e = fxLiveFrames.get(d.key);
            if (!e) return;
            e.renderedBuf = { chL: new Float32Array(d.chL), chR: d.chR ? new Float32Array(d.chR) : null, sr: Number(d.sr) || 44100 };
            e.renderedSig = String(Date.now());
            e.audioPlaying = false;
            fxMixedBufCache.delete(d.key);
            try { e.frame.contentWindow.postMessage({ type: "PV_FX_TRANSPORT", action: "stop" }, "*"); } catch (_) {}
            fxRefreshDryMuteForTrack(e.trackId);
            if (isPlaying && fxIsEntryActive(e)) startPlayback(playheadTime);
        } else if (d.type === "PV_FX_PLAYING" && d.key) {
            const e = fxLiveFrames.get(d.key);
            if (e) {
                e.audioPlaying = Boolean(d.playing);
                fxRefreshDryMuteForTrack(e.trackId);
            }
        } else if (d.type === "PV_FX_COPIES_STATE" && d.key) {
            const e = fxLiveFrames.get(d.key);
            if (!e || !e.syncedOnce) return;
            const st = fxGetTrackState(e.trackId);
            const byBase = (d.copiesByBase && typeof d.copiesByBase === "object") ? d.copiesByBase : {};
            e.copiesByBase = byBase;
            e.focusedInstId = d.focusedInstId || null;
            const installed = fxLoadInstalled();
            // Sync per-base copies & active status back into parent track state without re-triggering iframe sync
            st.chainIds.slice().forEach(function(pkgId) {
                const p = installed.find(function(x) { return x.id === pkgId; });
                if (!p || !p.bundleId || p.bundleId !== e.bundleId || !p.baseFxId) return;
                const copies = byBase[p.baseFxId] || [];
                st.copiesByBase[p.baseFxId] = copies;
                if (copies.length === 0) {
                    st.chainIds = st.chainIds.filter(function(x) { return x !== pkgId; });
                    st.activeMap[pkgId] = false;
                    delete st.focusedInstByBase[p.baseFxId];
                    if (fxFocusedId === pkgId) fxFocusedId = st.chainIds[st.chainIds.length - 1] || null;
                } else {
                    st.activeMap[pkgId] = copies.some(function(c) { return c.active; });
                }
            });
            if (d.focusedBaseId && d.focusedInstId) {
                st.focusedInstByBase[d.focusedBaseId] = d.focusedInstId;
            }
            if (st.chainIds.length === 0) {
                fxFocusedId = null;
                fxSetVisibleFrame(null);
                fxSyncAllFramesPlayback(false, false, playheadTime);
                fxRefreshDryMuteForTrack(e.trackId);
                fxSyncMixerFxButtonGlow();
                fxRenderDashboard();
                return;
            }
            if (isPlaying) {
                const hasAct = fxTrackHasActiveEffects(e.trackId);
                if (hasAct && !e.audioPlaying) {
                    fxSyncAllFramesPlayback(true, false, playheadTime);
                } else if (!hasAct && e.audioPlaying) {
                    fxSyncAllFramesPlayback(false, false, playheadTime);
                }
                fxRefreshDryMuteForTrack(e.trackId);
            }
            fxRefreshChainTilesAndHeaderUI();
            fxSyncMixerFxButtonGlow();
            if (fxOpenCopyDropdownPkgId && fxOpenCopyDropdownAnchor) {
                const ddPkg = installed.find(function(x) { return x.id === fxOpenCopyDropdownPkgId; });
                const ddCopies = ddPkg && ddPkg.baseFxId ? (st.copiesByBase[ddPkg.baseFxId] || []) : [];
                if (ddPkg && ddCopies.length > 1) fxOpenCopyDropdown(ddPkg, fxOpenCopyDropdownAnchor);
                else fxCloseCopyDropdown();
            }
        }
    });

    // Hook pvGetPreviewAudioBufferForRegion so captured offline FX buffers also mix cleanly with Blend
    if (typeof pvGetPreviewAudioBufferForRegion === "function" && !pvGetPreviewAudioBufferForRegion._pvFxDashWrapped) {
        const _origPrevFxDash = pvGetPreviewAudioBufferForRegion;
        pvGetPreviewAudioBufferForRegion = function(ctx, reg) {
            const baseBuf = _origPrevFxDash(ctx, reg);
            if (!reg || !ctx) return baseBuf;
            const tid = reg.trackId || reg.id;
            const st = fxTrackStateMap.get(tid);
            if (!st || !st.chainIds.length) return baseBuf;
            const blend = Math.max(0, Math.min(1, (Number(st.blendPct) || 0) / 100));
            if (blend <= 0.005) return baseBuf;
            const installed = fxLoadInstalled();
            for (let i = st.chainIds.length - 1; i >= 0; i--) {
                const fxId = st.chainIds[i];
                if (!st.activeMap[fxId]) continue;
                const p = installed.find(function(x) { return x.id === fxId; });
                const key = fxGetFrameKeyForPkg(tid, p || { id: fxId });
                const entry = fxLiveFrames.get(key);
                if (entry && entry.renderedBuf && entry.renderedBuf.chL && entry.renderedBuf.chL.length > 64) {
                    const sig = entry.renderedSig + "|b" + Math.round(blend * 100);
                    const cached = fxMixedBufCache.get(key);
                    if (cached && cached.ctx === ctx && cached.sig === sig) return cached.buf;
                    const rb = entry.renderedBuf;
                    const len = rb.chL.length;
                    const chCnt = rb.chR ? 2 : 1;
                    const ab = ctx.createBuffer(chCnt, len, rb.sr);
                    const dryPcm = reg.pcmData;
                    const outL = ab.getChannelData(0);
                    const outR = rb.chR ? ab.getChannelData(1) : null;
                    if (blend >= 0.99 || !dryPcm || !dryPcm.length) {
                        outL.set(rb.chL);
                        if (outR) outR.set(rb.chR);
                    } else {
                        const dryScale = 1 - blend;
                        const ratio = dryPcm.length / len;
                        for (let k = 0; k < len; k++) {
                            const dS = dryPcm[Math.min(dryPcm.length - 1, (k * ratio) | 0)] || 0;
                            outL[k] = dS * dryScale + rb.chL[k] * blend;
                            if (outR) outR[k] = dS * dryScale + rb.chR[k] * blend;
                        }
                    }
                    fxMixedBufCache.set(key, { ctx: ctx, sig: sig, buf: ab });
                    return ab;
                }
            }
            return baseBuf;
        };
        pvGetPreviewAudioBufferForRegion._pvFxDashWrapped = true;
    }

    let fxInStartPb = false;
    if (typeof startPlayback === "function" && !startPlayback._pvFxDashWrapped) {
        const _origStartFx = startPlayback;
        startPlayback = function(fromTime) {
            fxInStartPb = true;
            let res;
            try { res = _origStartFx.apply(this, arguments); } finally { fxInStartPb = false; }
            const t = (typeof fromTime === "number" && isFinite(fromTime)) ? Math.max(0, fromTime) : Math.max(0, playheadTime);
            fxSyncAllFramesPlayback(true, t <= 0.02, t);
            return res;
        };
        startPlayback._pvFxDashWrapped = true;
    }
    if (typeof stopPlayback === "function" && !stopPlayback._pvFxDashWrapped) {
        const _origStopFx = stopPlayback;
        stopPlayback = function() {
            if (!fxInStartPb) fxSyncAllFramesPlayback(false, false, playheadTime);
            return _origStopFx.apply(this, arguments);
        };
        stopPlayback._pvFxDashWrapped = true;
    }

    // Mount Pure Voice Studio — Effects & Categories Dashboard Modal
    function fxEnsureDashboardMounted() {
        if (!document.getElementById("pvFxInstallFileInput")) {
            const inp = document.createElement("input");
            inp.type = "file"; inp.id = "pvFxInstallFileInput"; inp.accept = "*/*"; inp.className = "hidden";
            document.body.appendChild(inp);
        }
        if (!document.getElementById("pvFxCopyDropdown")) {
            const dd = document.createElement("div");
            dd.id = "pvFxCopyDropdown";
            dd.className = "hidden pv-fx-scroll";
            document.body.appendChild(dd);
            document.addEventListener("click", function(ev) {
                if (!fxOpenCopyDropdownPkgId) return;
                if (dd.contains(ev.target)) return;
                if (ev.target && ev.target.closest && ev.target.closest("[data-pv-fx-tile]")) return;
                fxCloseCopyDropdown();
            });
        }
        if (!document.getElementById("pvFxDashboardModal")) {
            const modal = document.createElement("div");
            modal.id = "pvFxDashboardModal";
            modal.className = "hidden";
            modal.innerHTML =
                '<div class="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 border-b border-slate-800/80 shrink-0 bg-black">' +
                    '<div class="flex items-center gap-2 min-w-0">' +
                        '<span class="px-2 py-0.5 rounded bg-[#ac8e0f] text-white text-[10px] font-black uppercase shrink-0">FX</span>' +
                        '<span id="pvFxChainTitle" class="text-xs sm:text-sm font-extrabold text-white truncate max-w-[140px]">None</span>' +
                        '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-[10px] font-bold shrink-0"><span id="pvFxTrackDot" class="w-2 h-2 rounded-full" style="background:#ac8e0f;"></span><span id="pvFxTrackName" class="max-w-[75px] truncate">Track</span></span>' +
                    '</div>' +
                    '<div class="flex items-center gap-2 flex-1 max-w-[220px] ml-auto">' +
                        '<span class="text-[11px] font-bold text-[#fde047] shrink-0">✦ Blend</span>' +
                        '<input type="range" id="pvFxBlendSlider" min="0" max="100" value="100" class="flex-1">' +
                        '<span id="pvFxBlendLabel" class="text-xs font-mono font-bold text-white w-9 text-right">100%</span>' +
                    '</div>' +
                    '<button type="button" id="pvFxCloseModalBtn" class="w-8 h-8 rounded-lg bg-slate-800/90 hover:bg-[#ac8e0f] text-white font-extrabold text-sm border border-white/40 flex items-center justify-center cursor-pointer transition-all ml-1" title="Close">✕</button>' +
                '</div>' +
                '<div class="flex items-center gap-2 px-3 py-2 overflow-x-auto pv-fx-no-scroll shrink-0 border-b border-slate-900 bg-black">' +
                    '<div id="pvFxActiveChainTiles" class="flex items-center gap-2"></div>' +
                    '<button type="button" id="pvFxOpenBrowserPlusBtn" class="w-10 h-10 rounded-xl bg-slate-800/90 hover:bg-[#ac8e0f] text-white font-black text-2xl border border-[#ac8e0f]/70 flex items-center justify-center shrink-0 cursor-pointer transition-all shadow-md" title="Browse Effects by Category">+</button>' +
                '</div>' +
                '<div id="pvFxEmptyPrompt" class="flex-1 flex flex-col items-center justify-center text-center py-8 px-4 bg-black">' +
                    '<div class="w-14 h-14 rounded-2xl bg-[#ac8e0f]/20 border border-[#ac8e0f] flex items-center justify-center text-lg font-black text-[#fde047] mb-3">FX</div>' +
                    '<div class="text-base font-extrabold text-white">Add your first effect</div>' +
                    '<div class="text-xs text-slate-400 mt-1 max-w-xs leading-relaxed">Tap the <span class="text-white font-bold">+</span> button above to browse all Categories and add <span class="font-bold text-[#fde047]">NS Studio Effect FX</span> modules.</div>' +
                '</div>' +
                '<div id="pvFxFocusedEditor" class="hidden flex-1 min-h-0 flex flex-col bg-black overflow-hidden">' +
                    '<div id="pvFxFocusedHeaderBar" class="hidden flex-wrap items-center justify-between gap-2 px-3 py-1.5 border-b border-white/10 shrink-0 bg-black">' +
                        '<div class="flex items-center gap-2 min-w-0">' +
                            '<span id="pvFxFocusIcon" class="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black text-white shrink-0 border border-white/50">FX</span>' +
                            '<span id="pvFxFocusTitle" class="text-xs sm:text-sm font-bold text-white truncate">Effect</span>' +
                            '<span id="pvFxFocusCat" class="hidden sm:inline-block text-[10px] font-semibold text-[#ac8e0f] uppercase tracking-wider shrink-0">Category</span>' +
                        '</div>' +
                        '<div class="flex items-center gap-1.5 shrink-0">' +
                            '<button type="button" id="pvFxFocusPowerBtn" class="px-2.5 py-1 rounded-full text-[10px] font-mono font-black bg-emerald-600 text-white border border-emerald-300 cursor-pointer">ON</button>' +
                            '<button type="button" id="pvFxFocusResetBtn" class="px-2 py-1 rounded-lg bg-neutral-950 hover:bg-neutral-900 border border-white/20 text-[10px] font-bold text-white cursor-pointer" title="Reset FX">↺</button>' +
                            '<button type="button" id="pvFxFocusDeleteBtn" class="px-2 py-1 rounded-lg bg-neutral-950 hover:bg-red-600/80 border border-white/20 text-[10px] font-bold text-white cursor-pointer" title="Remove from Track Chain">🗑</button>' +
                        '</div>' +
                    '</div>' +
                    '<div id="pvFxEditorStage" class="flex-1 min-h-0 relative w-full bg-black overflow-hidden"></div>' +
                '</div>' +
                '<div id="pvFxBrowserDrawer" class="hidden flex-1 min-h-0 flex flex-col px-3 pt-2 bg-black overflow-hidden">' +
                    '<div class="flex items-center justify-between gap-2 mb-2 shrink-0">' +
                        '<span class="text-xs font-extrabold uppercase tracking-wider text-[#fde047]">Select Effect by Category</span>' +
                        '<button type="button" id="pvFxCloseBrowserBtn" class="text-xs font-bold text-slate-200 hover:text-white px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 cursor-pointer">✕ Close List</button>' +
                    '</div>' +
                    '<div id="pvFxCategoryTabs" class="flex items-center gap-1.5 overflow-x-auto pv-fx-no-scroll pb-2.5 mb-1 border-b border-slate-800 shrink-0"></div>' +
                    '<div id="pvFxBrowserItemsList" class="flex-1 min-h-0 overflow-y-auto pv-fx-scroll pr-1 pb-8"></div>' +
                '</div>' +
                '<div class="w-full bg-[#0b0e17] border-t border-slate-800/90 py-2.5 px-4 flex items-center justify-center gap-4 shrink-0 relative">' +
                    '<span id="pvFxTimeDisplay" class="absolute left-3 sm:left-5 font-mono text-[11px] sm:text-xs font-bold text-slate-300">00:00.0</span>' +
                    '<button type="button" id="pvFxRestartBtn" class="pv-fx-gold-transport w-10 h-10 rounded-full flex items-center justify-center cursor-pointer" title="Restart"><svg class="w-4 h-4 text-white fill-current" viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg></button>' +
                    '<button type="button" id="pvFxPlayBtn" class="pv-fx-gold-transport w-12 h-12 rounded-full flex items-center justify-center cursor-pointer" title="Play / Pause"><svg id="pvFxPlayIcon" class="w-6 h-6 text-white fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></button>' +
                '</div>';
            document.body.appendChild(modal);
            fxBindDashboardEvents(modal);
        }
    }

    function fxSyncTransportUI() {
        const td = document.getElementById("pvFxTimeDisplay");
        const pi = document.getElementById("pvFxPlayIcon");
        if (td) td.textContent = (typeof formatClockTime === "function") ? formatClockTime(playheadTime) : "00:00.0";
        if (pi) pi.innerHTML = isPlaying ? '<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>' : '<path d="M8 5v14l11-7z"/>';
    }

    function fxInstallPackageIntoCategory(pkg, forcedCategory) {
        if (!pkg || !pkg.html) return;
        let saved = fxLoadInstalled();
        if (pkg.isFxBundle && Array.isArray(pkg.fxItems) && pkg.fxItems.length > 0) {
            const bId = pkg.bundleId || ("fxb_" + Date.now().toString(36));
            fxSaveBundleHtml(bId, pkg.html);
            const incomingBaseIds = new Set(pkg.fxItems.map(function(x) { return x.baseFxId; }).filter(Boolean));
            saved = saved.filter(function(x) { if (x.baseFxId && incomingBaseIds.has(x.baseFxId)) return false; return true; });
            pkg.fxItems.forEach(function(item, idx) {
                const cat = fxAutoDetectCategory(item.name, item.subtitle, item.fxCategory || forcedCategory);
                saved.push({
                    id: item.id || ("ns_fxi_" + (item.baseFxId || idx) + "_" + bId),
                    baseFxId: item.baseFxId || "",
                    bundleId: bId,
                    sourceSha256: pkg.sourceSha256 || "",
                    name: item.name || ("Effect #" + (idx + 1)),
                    subtitle: item.subtitle || cat,
                    fxCategory: cat,
                    svgIcon: item.svgIcon || "",
                    iconMode: item.svgIcon ? "svg" : (item.iconMode || pkg.iconMode || "text"),
                    iconText: item.iconText || pkg.iconText || "FX",
                    iconEmoji: item.iconEmoji || pkg.iconEmoji || "🎛",
                    iconImageDataUrl: item.iconImageDataUrl || "",
                    iconBg: item.iconBg || pkg.iconBg || "linear-gradient(180deg,#c2a114,#876f0a)",
                    hideStandaloneBars: pkg.hideStandaloneBars !== false,
                    autoInjectTrack: pkg.autoInjectTrack !== false
                });
            });
            saved.sort(function(a, b) { return String(a.name || "").localeCompare(String(b.name || ""), undefined, { sensitivity: "base" }); });
            fxSaveInstalled(saved);
            fxPruneUnusedBundles(saved);
            fxSelectedCategory = "All Categories";
            fxBrowserOpen = true;
            try { const firstBundleItem = saved.find(function(x) { return x.bundleId === bId; }); if (firstBundleItem) fxMountOrReuseFrame(firstBundleItem, fxGetTrackInfo(), false); } catch (_) {}
            fxRenderDashboard();
            fxSyncMixerFxButtonGlow();
            showToast("Installed " + pkg.fxItems.length + " FX sorted A-Z into Categories!");
            return;
        }
        const cat = fxAutoDetectCategory(pkg.name, pkg.subtitle, forcedCategory || pkg.fxCategory);
        pkg.fxCategory = cat;
        saved = saved.filter(function(x) { return x.id !== pkg.id; });
        saved.push(pkg);
        saved.sort(function(a, b) { return String(a.name || "").localeCompare(String(b.name || ""), undefined, { sensitivity: "base" }); });
        fxSaveInstalled(saved);
        fxSelectedCategory = cat;
        fxBrowserOpen = true;
        fxRenderDashboard();
        fxSyncMixerFxButtonGlow();
        showToast("Installed " + pkg.name + " into " + cat + "!");
    }

    function fxOpenCopyDropdown(pkg, anchorEl) {
        const dd = document.getElementById("pvFxCopyDropdown");
        if (!dd || !pkg || !pkg.baseFxId || !anchorEl) { fxCloseCopyDropdown(); return; }
        const info = fxGetTrackInfo();
        const st = fxGetTrackState(info.trackId);
        const copies = st.copiesByBase[pkg.baseFxId] || [];
        if (copies.length <= 1) { fxCloseCopyDropdown(); return; }
        const key = fxGetFrameKeyForPkg(info.trackId, pkg);
        const entry = fxLiveFrames.get(key);
        const curFocusedInst = st.focusedInstByBase[pkg.baseFxId] || (entry && entry.focusedInstId) || copies[0].instId;
        const shortName = String(pkg.name || "FX").split("(")[0].trim();
        fxOpenCopyDropdownPkgId = pkg.id;
        fxOpenCopyDropdownAnchor = anchorEl;
        dd.innerHTML = "";

        const hdr = document.createElement("div");
        hdr.className = "flex items-center justify-between px-2 py-1 border-b border-white/10 mb-0.5";
        hdr.innerHTML =
            '<span class="text-[10px] font-extrabold uppercase tracking-wider text-[#fde047] truncate">' + shortName + " (" + copies.length + " Copies)</span>" +
            '<button type="button" class="text-[10px] font-bold text-slate-400 hover:text-white px-1 cursor-pointer">✕</button>';
        hdr.querySelector("button").addEventListener("click", function(ev) { ev.stopPropagation(); fxCloseCopyDropdown(); });
        dd.appendChild(hdr);

        const iconHtml = pkg.svgIcon
            ? '<span class="w-6 h-4 rounded bg-black border border-neutral-800 flex items-center justify-center overflow-hidden shrink-0">' + pkg.svgIcon + '</span>'
            : '<span class="w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-black text-white overflow-hidden shrink-0 border border-white/50" style="background:' + (pkg.iconBg || "linear-gradient(180deg,#c2a114,#876f0a)") + ';">' + fxBuildIconHtml(pkg) + '</span>';

        copies.forEach(function(cp) {
            const isSel = (!fxBrowserOpen && fxFocusedId === pkg.id && curFocusedInst === cp.instId);
            const row = document.createElement("div");
            row.className = "flex items-center justify-between gap-1.5 px-2 py-1.5 rounded-lg border cursor-pointer transition-all " + (isSel ? "bg-[#ac8e0f]/25 border-[#fde047] text-white" : "bg-black/80 border-slate-800 hover:border-[#ac8e0f]/70 text-slate-200");
            row.innerHTML =
                '<div class="flex items-center gap-2 min-w-0 flex-1">' +
                    '<span class="px-1.5 py-0.5 rounded bg-[#ac8e0f] text-black text-[10px] font-mono font-black shrink-0">#' + cp.copyNum + '</span>' +
                    iconHtml +
                    '<span class="text-[11px] font-bold truncate">' + shortName + " #" + cp.copyNum + '</span>' +
                '</div>' +
                '<div class="flex items-center gap-1.5 shrink-0">' +
                    '<button type="button" data-cp-pwr="1" class="w-3.5 h-3.5 rounded-full border border-white/40 cursor-pointer ' + (cp.active ? "bg-emerald-400" : "bg-slate-600") + '" title="Toggle Copy #' + cp.copyNum + ' ON/OFF"></button>' +
                    '<button type="button" data-cp-del="1" class="px-1.5 py-0.5 rounded bg-neutral-900 hover:bg-red-600 text-[9px] font-bold text-slate-300 hover:text-white cursor-pointer" title="Remove Copy #' + cp.copyNum + '">✕</button>' +
                '</div>';
            row.addEventListener("click", function(ev) {
                if (ev.target.closest("button")) return;
                ev.stopPropagation();
                fxBrowserOpen = false;
                fxFocusedId = pkg.id;
                st.focusedInstByBase[pkg.baseFxId] = cp.instId;
                fxCloseCopyDropdown();
                const mounted = fxMountOrReuseFrame(pkg, info, false);
                if (mounted) {
                    fxSetVisibleFrame(mounted.key);
                    try {
                        const br = mounted.entry.frame.contentWindow.__PV_FX_BRIDGE__;
                        if (br && typeof br.selectCopy === "function") br.selectCopy(cp.instId);
                        else mounted.entry.frame.contentWindow.postMessage({ type: "PV_FX_BUNDLE_SELECT_COPY", instId: cp.instId }, "*");
                    } catch (_) {}
                }
                fxRenderDashboard();
            });
            row.querySelector("[data-cp-pwr]").addEventListener("click", function(ev) {
                ev.stopPropagation();
                if (entry && entry.frame && entry.frame.contentWindow) {
                    try {
                        const br = entry.frame.contentWindow.__PV_FX_BRIDGE__;
                        if (br && typeof br.toggleCopy === "function") br.toggleCopy(cp.instId);
                        else entry.frame.contentWindow.postMessage({ type: "PV_FX_BUNDLE_TOGGLE_COPY", instId: cp.instId }, "*");
                    } catch (_) {}
                }
            });
            row.querySelector("[data-cp-del]").addEventListener("click", function(ev) {
                ev.stopPropagation();
                if (entry && entry.frame && entry.frame.contentWindow) {
                    try {
                        const br = entry.frame.contentWindow.__PV_FX_BRIDGE__;
                        if (br && typeof br.deleteCopy === "function") br.deleteCopy(cp.instId);
                        else entry.frame.contentWindow.postMessage({ type: "PV_FX_BUNDLE_DELETE_COPY", instId: cp.instId }, "*");
                    } catch (_) {}
                }
            });
            dd.appendChild(row);
        });

        const addMore = document.createElement("button");
        addMore.type = "button";
        addMore.className = "w-full mt-1 py-1.5 rounded-lg bg-[#ac8e0f]/20 hover:bg-[#ac8e0f] border border-[#ac8e0f]/70 text-[11px] font-extrabold text-[#fde047] hover:text-black cursor-pointer transition-colors";
        addMore.textContent = "+ Add Copy #" + (copies.length + 1);
        addMore.addEventListener("click", function(ev) {
            ev.stopPropagation();
            if (entry && entry.frame && entry.frame.contentWindow) {
                try {
                    const br = entry.frame.contentWindow.__PV_FX_BRIDGE__;
                    if (br && typeof br.addCopy === "function") br.addCopy(pkg.baseFxId);
                    else entry.frame.contentWindow.postMessage({ type: "PV_FX_BUNDLE_ADD_COPY", baseId: pkg.baseFxId }, "*");
                } catch (_) {}
            }
            fxCloseCopyDropdown();
        });
        dd.appendChild(addMore);

        const rect = anchorEl.getBoundingClientRect();
        dd.style.top = Math.min(window.innerHeight - 170, Math.round(rect.bottom + 6)) + "px";
        dd.style.left = Math.max(8, Math.min(window.innerWidth - 245, Math.round(rect.left))) + "px";
        dd.classList.remove("hidden");
    }

    function fxRenderChainTilesAndHeaderUI() {
        const modal = document.getElementById("pvFxDashboardModal");
        if (!modal || modal.classList.contains("hidden")) return;
        const info = fxGetTrackInfo();
        const st = fxGetTrackState(info.trackId);
        const installed = fxLoadInstalled().slice().sort(function(a, b) {
            return String(a.name || "").localeCompare(String(b.name || ""), undefined, { sensitivity: "base" });
        });
        const tilesEl = document.getElementById("pvFxActiveChainTiles");
        if (tilesEl) {
            tilesEl.innerHTML = "";
            st.chainIds = st.chainIds.filter(function(id) { return installed.some(function(p) { return p.id === id; }); });
            st.chainIds.forEach(function(id) {
                const pkg = installed.find(function(p) { return p.id === id; });
                if (!pkg) return;
                const copies = (pkg.baseFxId && st.copiesByBase[pkg.baseFxId]) ? st.copiesByBase[pkg.baseFxId] : [];
                const copyCnt = copies.length;
                const isSel = !fxBrowserOpen && fxFocusedId === id;
                const isOn = copyCnt > 0 ? copies.some(function(c) { return c.active; }) : Boolean(st.activeMap[id]);
                const btn = document.createElement("button");
                btn.type = "button";
                btn.setAttribute("data-pv-fx-tile", id);
                btn.className = "flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-left shrink-0 cursor-pointer transition-all " + (isSel ? "bg-[#ac8e0f]/25 border-[#fde047] text-white shadow-[0_0_10px_rgba(172,142,15,0.45)]" : "bg-neutral-950 border-slate-800 hover:border-[#ac8e0f]/70 text-slate-200");
                const tileIconHtml = pkg.svgIcon
                    ? '<span class="w-8 h-5 rounded bg-black border border-neutral-800 flex items-center justify-center overflow-hidden shrink-0">' + pkg.svgIcon + '</span>'
                    : '<span class="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-black text-white overflow-hidden shrink-0 border border-white/50" style="background:' + (pkg.iconBg || "linear-gradient(180deg,#c2a114,#876f0a)") + ';">' + fxBuildIconHtml(pkg) + '</span>';
                const countBadge = copyCnt > 1
                    ? '<span class="px-1.5 py-0.5 rounded bg-[#ac8e0f] text-black text-[10px] font-mono font-black shrink-0">' + copyCnt + ' ▾</span>'
                    : "";
                btn.innerHTML =
                    tileIconHtml +
                    '<span class="text-[11px] font-bold max-w-[115px] truncate">' + String(pkg.name || "").split("(")[0].trim() + '</span>' +
                    countBadge +
                    '<span class="w-1.5 h-1.5 rounded-full shrink-0 ' + (isOn ? "bg-emerald-400" : "bg-slate-600") + '"></span>';
                btn.addEventListener("click", function(ev) {
                    ev.stopPropagation();
                    if (copyCnt > 1) {
                        if (fxOpenCopyDropdownPkgId === pkg.id) {
                            fxCloseCopyDropdown();
                        } else {
                            fxOpenCopyDropdown(pkg, btn);
                        }
                    } else {
                        fxCloseCopyDropdown();
                        fxBrowserOpen = false;
                        fxFocusedId = id;
                        fxRenderDashboard();
                    }
                });
                tilesEl.appendChild(btn);
                if (fxOpenCopyDropdownPkgId === id) fxOpenCopyDropdownAnchor = btn;
            });
        }

        const chainTitle = document.getElementById("pvFxChainTitle");
        const ft = document.getElementById("pvFxFocusTitle");
        const fp = document.getElementById("pvFxFocusPowerBtn");
        const fPkg = installed.find(function(p) { return p.id === fxFocusedId; });
        let totalInstances = 0, activeInstances = 0;
        st.chainIds.forEach(function(id) {
            const p = installed.find(function(x) { return x.id === id; });
            const cps = (p && p.baseFxId && st.copiesByBase[p.baseFxId] && st.copiesByBase[p.baseFxId].length) ? st.copiesByBase[p.baseFxId] : null;
            if (cps) {
                totalInstances += cps.length;
                activeInstances += cps.filter(function(c) { return c.active; }).length;
            } else {
                totalInstances += 1;
                if (st.activeMap[id]) activeInstances += 1;
            }
        });
        let copySuffix = "";
        if (fPkg && fPkg.baseFxId && st.copiesByBase[fPkg.baseFxId] && st.copiesByBase[fPkg.baseFxId].length > 1) {
            const fInst = st.focusedInstByBase[fPkg.baseFxId];
            const foundCp = st.copiesByBase[fPkg.baseFxId].find(function(c) { return c.instId === fInst; });
            if (foundCp) copySuffix = " #" + foundCp.copyNum;
        }
        if (chainTitle) {
            if (!st.chainIds.length) chainTitle.textContent = "None";
            else chainTitle.textContent = fPkg ? (String(fPkg.name || "").split("(")[0].trim() + copySuffix + " (" + activeInstances + "/" + totalInstances + " ON)") : (activeInstances + " Active FX");
        }
        if (ft && fPkg) ft.textContent = fPkg.name + (copySuffix ? (" — Copy" + copySuffix) : "");
        if (fp && fPkg) {
            const fOn = Boolean(st.activeMap[fPkg.id]);
            fp.textContent = fOn ? "ON" : "OFF";
            fp.className = "px-2.5 py-1 rounded-full text-[10px] font-mono font-black cursor-pointer " + (fOn ? "bg-emerald-600 text-white border border-emerald-300" : "bg-slate-900 text-slate-400 border border-slate-600");
        }
    }

    function fxRefreshChainTilesAndHeaderUI() {
        fxRenderChainTilesAndHeaderUI();
    }

    function fxRenderDashboard() {
        const modal = document.getElementById("pvFxDashboardModal");
        if (!modal || modal.classList.contains("hidden")) return;
        const info = fxGetTrackInfo();
        const st = fxGetTrackState(info.trackId);
        const installed = fxLoadInstalled().slice().sort(function(a, b) {
            return String(a.name || "").localeCompare(String(b.name || ""), undefined, { sensitivity: "base" });
        });

        const tDot = document.getElementById("pvFxTrackDot");
        const tName = document.getElementById("pvFxTrackName");
        const bSl = document.getElementById("pvFxBlendSlider");
        const bLbl = document.getElementById("pvFxBlendLabel");
        if (tDot) tDot.style.background = info.color;
        if (tName) { tName.textContent = info.label; tName.style.color = info.color; }
        if (bSl) bSl.value = String(st.blendPct);
        if (bLbl) bLbl.textContent = st.blendPct + "%";

        // 1. Render Active Chain Strip Tiles (with N ▾ Copy Count Badge & Dropdown)
        fxRenderChainTilesAndHeaderUI();

        const emptyEl = document.getElementById("pvFxEmptyPrompt");
        const editorEl = document.getElementById("pvFxFocusedEditor");
        const browserEl = document.getElementById("pvFxBrowserDrawer");

        // 2. Category Browser View (Alphabetical A–Z with Exact Console SVG Icons)
        if (fxBrowserOpen) {
            fxSetVisibleFrame(null);
            if (emptyEl) emptyEl.classList.add("hidden");
            if (editorEl) editorEl.classList.add("hidden");
            if (browserEl) browserEl.classList.remove("hidden");
            const tabsEl = document.getElementById("pvFxCategoryTabs");
            if (tabsEl) {
                tabsEl.innerHTML = "";
                installed.forEach(function(p) { if (p && p.fxCategory) fxEnsureCategoryRegistered(p.fxCategory); });
                ["All Categories"].concat(FX_CATEGORIES).forEach(function(cat) {
                    const cnt = cat === "All Categories" ? installed.length : installed.filter(function(p) { return p.fxCategory === cat; }).length;
                    const act = fxSelectedCategory === cat;
                    const tb = document.createElement("button");
                    tb.type = "button";
                    tb.className = "px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap border cursor-pointer transition-all " + (act ? "bg-[#ac8e0f] text-white border-white/60 shadow-md" : "bg-neutral-950 text-slate-300 border-slate-800 hover:border-[#ac8e0f]/60");
                    tb.textContent = cat + " (" + cnt + ")";
                    tb.addEventListener("click", function() { fxSelectedCategory = cat; fxRenderDashboard(); });
                    tabsEl.appendChild(tb);
                });
            }
            const listEl = document.getElementById("pvFxBrowserItemsList");
            if (listEl) {
                listEl.innerHTML = "";
                const filtered = fxSelectedCategory === "All Categories" ? installed : installed.filter(function(p) { return p.fxCategory === fxSelectedCategory; });
                if (filtered.length === 0) {
                    const empty = document.createElement("div");
                    empty.className = "flex flex-col items-center justify-center text-center py-8 px-4 text-slate-400";
                    empty.innerHTML = '<div class="text-xs font-extrabold uppercase tracking-wider text-[#fde047] mb-1">No Effects Added Yet</div><div class="text-[11px] text-slate-500 max-w-xs">Tap the gold <span class="text-white font-bold">+</span> button below to add <span class="font-bold text-[#fde047]">NS Studio Effect FX</span> into this category.</div>';
                    listEl.appendChild(empty);
                } else {
                    filtered.forEach(function(pkg) {
                        const inChain = st.chainIds.indexOf(pkg.id) !== -1;
                        const isOn = Boolean(inChain && st.activeMap[pkg.id]);
                        const row = document.createElement("div");
                        row.className = "pv-fx-browser-row w-full flex items-center justify-between gap-2.5 cursor-pointer";
                        const iconHtml = pkg.svgIcon
                            ? '<span class="pv-fx-svg-box">' + pkg.svgIcon + '</span>'
                            : '<span class="w-9 h-9 rounded-full flex items-center justify-center text-xs font-black text-white overflow-hidden shrink-0 border border-white/55" style="background:' + (pkg.iconBg || "linear-gradient(180deg,#c2a114,#876f0a)") + ';">' + fxBuildIconHtml(pkg) + '</span>';
                        row.innerHTML =
                            '<div class="flex items-center gap-3 min-w-0 flex-1">' +
                                iconHtml +
                                '<div class="min-w-0">' +
                                    '<div class="text-xs sm:text-sm font-bold ' + (inChain ? "text-[#fde047]" : "text-white") + ' truncate">' + pkg.name + '</div>' +
                                    '<div class="text-[10px] text-slate-400 truncate">' + (pkg.fxCategory || FX_CATEGORIES[0]) + '</div>' +
                                '</div>' +
                            '</div>' +
                            '<div class="flex items-center gap-1.5 shrink-0">' +
                                '<button type="button" data-fx-pwr="1" class="px-2.5 py-1 rounded-full text-[10px] font-mono font-black cursor-pointer ' + (isOn ? "bg-emerald-600 text-white border border-emerald-300" : "bg-slate-900 text-slate-400 border border-slate-600") + '">' + (isOn ? "ON" : "OFF") + '</button>' +
                                '<button type="button" data-fx-uninst="1" class="w-7 h-7 rounded-full bg-slate-900 hover:bg-red-600 text-slate-400 hover:text-white text-xs font-black border border-slate-700 cursor-pointer" title="Uninstall FX">✕</button>' +
                            '</div>';
                        row.addEventListener("click", function(ev) {
                            if (ev.target.closest("button")) return;
                            if (st.chainIds.indexOf(pkg.id) === -1) st.chainIds.push(pkg.id);
                            st.activeMap[pkg.id] = true;
                            fxFocusedId = pkg.id;
                            fxBrowserOpen = false;
                            fxSyncMixerFxButtonGlow();
                            fxRenderDashboard();
                            if (isPlaying) {
                                const key = fxGetFrameKeyForPkg(info.trackId, pkg);
                                const entry = fxLiveFrames.get(key);
                                if (pkg.bundleId && entry && entry.audioPlaying) {
                                    fxSyncBundleIframeState(info.trackId, pkg.bundleId, pkg.baseFxId);
                                    fxRefreshDryMuteForTrack(info.trackId);
                                } else {
                                    fxSyncAllFramesPlayback(true, false, playheadTime);
                                }
                            }
                        });
                        row.querySelector("[data-fx-pwr]").addEventListener("click", function(ev) {
                            ev.stopPropagation();
                            if (st.chainIds.indexOf(pkg.id) === -1) st.chainIds.push(pkg.id);
                            st.activeMap[pkg.id] = !isOn;
                            if (st.activeMap[pkg.id]) fxMountOrReuseFrame(pkg, info, false);
                            else if (pkg.bundleId) fxSyncBundleIframeState(info.trackId, pkg.bundleId, null);
                            fxSyncAllFramesPlayback(isPlaying, false, playheadTime);
                            fxRefreshDryMuteForTrack(info.trackId);
                            fxSyncMixerFxButtonGlow();
                            fxRenderDashboard();
                        });
                        row.querySelector("[data-fx-uninst]").addEventListener("click", function(ev) {
                            ev.stopPropagation();
                            const nextList = fxLoadInstalled().filter(function(x) { return x.id !== pkg.id; });
                            fxSaveInstalled(nextList);
                            fxPruneUnusedBundles(nextList);
                            st.chainIds = st.chainIds.filter(function(x) { return x !== pkg.id; });
                            delete st.activeMap[pkg.id];
                            if (pkg.bundleId) {
                                const stillHasBundle = nextList.some(function(x) { return x.bundleId === pkg.bundleId; });
                                if (!stillHasBundle) {
                                    Array.from(fxLiveFrames.keys()).forEach(function(k) {
                                        if (k.endsWith("::bundle::" + pkg.bundleId)) {
                                            const e = fxLiveFrames.get(k);
                                            try { e.frame.contentWindow.postMessage({ type: "PV_FX_TRANSPORT", action: "stop" }, "*"); } catch (_) {}
                                            if (e.frame && e.frame.parentNode) e.frame.parentNode.removeChild(e.frame);
                                            fxLiveFrames.delete(k); fxMixedBufCache.delete(k);
                                        }
                                    });
                                } else {
                                    fxSyncBundleIframeState(info.trackId, pkg.bundleId, null);
                                }
                            } else {
                                Array.from(fxLiveFrames.keys()).forEach(function(k) {
                                    if (k.endsWith("::" + pkg.id)) {
                                        const e = fxLiveFrames.get(k);
                                        try { e.frame.contentWindow.postMessage({ type: "PV_FX_TRANSPORT", action: "stop" }, "*"); } catch (_) {}
                                        if (e.frame && e.frame.parentNode) e.frame.parentNode.removeChild(e.frame);
                                        fxLiveFrames.delete(k); fxMixedBufCache.delete(k);
                                    }
                                });
                            }
                            if (fxFocusedId === pkg.id) fxFocusedId = st.chainIds[st.chainIds.length - 1] || null;
                            fxRefreshDryMuteForTrack(info.trackId);
                            fxRenderDashboard();
                            if (isPlaying) startPlayback(playheadTime);
                            showToast("Removed " + pkg.name);
                        });
                        listEl.appendChild(row);
                    });
                }
                // Prominent Gold "+" Installer Button inside Category Browser
                const plusWrap = document.createElement("div");
                plusWrap.className = "pt-5 pb-3 flex flex-col items-center justify-center gap-2";
                plusWrap.innerHTML =
                    '<button type="button" id="pvFxBrowserAddPlusBtn" class="pv-fx-gold-transport w-13 h-13 rounded-full flex items-center justify-center text-2xl font-black text-white cursor-pointer" style="width:52px;height:52px;" title="Add NS Studio Effect FX">+</button>' +
                    '<span class="text-[10.5px] font-bold text-slate-400">Tap <span class="text-[#fde047]">+</span> to Add <span class="text-white">NS Studio Effect FX</span></span>';
                plusWrap.querySelector("#pvFxBrowserAddPlusBtn").addEventListener("click", function() {
                    const inp = document.getElementById("pvFxInstallFileInput");
                    if (inp) inp.click();
                });
                listEl.appendChild(plusWrap);
            }
            fxSyncTransportUI();
            return;
        }

        if (browserEl) browserEl.classList.add("hidden");
        if (!fxFocusedId && st.chainIds.length > 0) fxFocusedId = st.chainIds[st.chainIds.length - 1];
        const fPkg = installed.find(function(p) { return p.id === fxFocusedId; });
        if (!fPkg) {
            fxSetVisibleFrame(null);
            if (editorEl) editorEl.classList.add("hidden");
            if (emptyEl) emptyEl.classList.remove("hidden");
            fxSyncTransportUI();
            return;
        }

        // 3. Focused Full-Screen Installed FX View
        if (emptyEl) emptyEl.classList.add("hidden");
        if (editorEl) editorEl.classList.remove("hidden");
        const isOn = Boolean(st.activeMap[fPkg.id]);
        const fi = document.getElementById("pvFxFocusIcon");
        const ft = document.getElementById("pvFxFocusTitle");
        const fc = document.getElementById("pvFxFocusCat");
        const fp = document.getElementById("pvFxFocusPowerBtn");
        if (fi) {
            if (fPkg.svgIcon) {
                fi.className = "w-9 h-6 rounded-md bg-black border border-neutral-700 flex items-center justify-center overflow-hidden shrink-0";
                fi.style.background = "#000000";
                fi.innerHTML = fPkg.svgIcon;
            } else {
                fi.className = "w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black text-white overflow-hidden shrink-0 border border-white/50";
                fi.style.background = fPkg.iconBg || "linear-gradient(180deg,#c2a114,#876f0a)";
                fi.innerHTML = fxBuildIconHtml(fPkg);
            }
        }
        if (ft) ft.textContent = fPkg.name;
        if (fc) fc.textContent = fPkg.fxCategory || FX_CATEGORIES[0];
        if (fp) {
            fp.textContent = isOn ? "ON" : "OFF";
            fp.className = "px-2.5 py-1 rounded-full text-[10px] font-mono font-black cursor-pointer " + (isOn ? "bg-emerald-600 text-white border border-emerald-300" : "bg-slate-900 text-slate-400 border border-slate-600");
        }
        const mounted = fxMountOrReuseFrame(fPkg, info, false);
        if (mounted) fxSetVisibleFrame(mounted.key);
        fxSyncTransportUI();
    }

    function fxBindDashboardEvents(modal) {
        const closeBtn = modal.querySelector("#pvFxCloseModalBtn");
        if (closeBtn) closeBtn.addEventListener("click", function() {
            fxCloseCopyDropdown();
            if (fxBrowserOpen) { fxBrowserOpen = false; fxRenderDashboard(); return; }
            fxSetVisibleFrame(null);
            modal.classList.add("hidden");
            fxSyncMixerFxButtonGlow();
        });
        const openPlus = modal.querySelector("#pvFxOpenBrowserPlusBtn");
        if (openPlus) openPlus.addEventListener("click", function() {
            fxCloseCopyDropdown();
            fxBrowserOpen = !fxBrowserOpen;
            fxRenderDashboard();
        });
        const closeBrowser = modal.querySelector("#pvFxCloseBrowserBtn");
        if (closeBrowser) closeBrowser.addEventListener("click", function() {
            fxCloseCopyDropdown();
            fxBrowserOpen = false;
            fxRenderDashboard();
        });
        const blendSl = modal.querySelector("#pvFxBlendSlider");
        if (blendSl) blendSl.addEventListener("input", function() {
            const info = fxGetTrackInfo();
            const st = fxGetTrackState(info.trackId);
            st.blendPct = parseInt(blendSl.value, 10) || 0;
            const lbl = document.getElementById("pvFxBlendLabel");
            if (lbl) lbl.textContent = st.blendPct + "%";
            const fPkg = fxLoadInstalled().find(function(p) { return p.id === fxFocusedId; });
            if (fPkg && fPkg.bundleId) fxSyncBundleIframeState(info.trackId, fPkg.bundleId, fPkg.baseFxId);
            else if (isPlaying) startPlayback(playheadTime);
        });
        const pwrBtn = modal.querySelector("#pvFxFocusPowerBtn");
        if (pwrBtn) pwrBtn.addEventListener("click", function() {
            if (!fxFocusedId) return;
            const info = fxGetTrackInfo();
            const st = fxGetTrackState(info.trackId);
            st.activeMap[fxFocusedId] = !st.activeMap[fxFocusedId];
            const fPkg = fxLoadInstalled().find(function(p) { return p.id === fxFocusedId; });
            if (fPkg && fPkg.bundleId) fxSyncBundleIframeState(info.trackId, fPkg.bundleId, fPkg.baseFxId);
            fxSyncAllFramesPlayback(isPlaying, false, playheadTime);
            fxRefreshDryMuteForTrack(info.trackId);
            fxSyncMixerFxButtonGlow();
            fxRenderDashboard();
        });
        const rstBtn = modal.querySelector("#pvFxFocusResetBtn");
        if (rstBtn) rstBtn.addEventListener("click", function() {
            if (!fxFocusedId) return;
            const info = fxGetTrackInfo();
            const pkg = fxLoadInstalled().find(function(p) { return p.id === fxFocusedId; });
            if (!pkg) return;
            if (pkg.bundleId) {
                const key = fxGetFrameKeyForPkg(info.trackId, pkg);
                const entry = fxLiveFrames.get(key);
                if (entry && entry.frame && entry.frame.contentWindow) {
                    try { entry.frame.contentWindow.postMessage({ type: "PV_FX_BUNDLE_RESET", baseFxId: pkg.baseFxId }, "*"); } catch (_) {}
                }
            } else {
                const mounted = fxMountOrReuseFrame(pkg, info, true);
                if (mounted) fxSetVisibleFrame(mounted.key);
            }
            showToast("↺ Reset " + pkg.name);
        });
        const delBtn = modal.querySelector("#pvFxFocusDeleteBtn");
        if (delBtn) delBtn.addEventListener("click", function() {
            if (!fxFocusedId) return;
            fxCloseCopyDropdown();
            const info = fxGetTrackInfo();
            const st = fxGetTrackState(info.trackId);
            const remId = fxFocusedId;
            const remPkg = fxLoadInstalled().find(function(p) { return p.id === remId; });
            st.chainIds = st.chainIds.filter(function(x) { return x !== remId; });
            st.activeMap[remId] = false;
            if (remPkg && remPkg.baseFxId) {
                delete st.copiesByBase[remPkg.baseFxId];
                delete st.focusedInstByBase[remPkg.baseFxId];
            }
            fxFocusedId = st.chainIds[st.chainIds.length - 1] || null;
            if (remPkg && remPkg.bundleId) fxSyncBundleIframeState(info.trackId, remPkg.bundleId, null);
            fxSyncAllFramesPlayback(isPlaying, false, playheadTime);
            fxRefreshDryMuteForTrack(info.trackId);
            fxSyncMixerFxButtonGlow();
            fxRenderDashboard();
        });
        const fxRestart = modal.querySelector("#pvFxRestartBtn");
        if (fxRestart) fxRestart.addEventListener("click", function() {
            const wasPl = isPlaying;
            fxSyncAllFramesPlayback(false, false, 0);
            const mainR = document.getElementById("restart-btn");
            if (mainR && !mainR.disabled) mainR.click();
            else { playheadTime = 0; if (wasPl) startPlayback(0); }
            if (wasPl) fxSyncAllFramesPlayback(true, true, 0);
            setTimeout(fxSyncTransportUI, 30);
        });
        const fxPlay = modal.querySelector("#pvFxPlayBtn");
        if (fxPlay) fxPlay.addEventListener("click", function() {
            const mainP = document.getElementById("play-btn");
            if (isPlaying) {
                fxSyncAllFramesPlayback(false, false, playheadTime);
                if (mainP && !mainP.disabled) mainP.click();
                else stopPlayback(false);
            } else {
                if (mainP && !mainP.disabled) mainP.click();
                else startPlayback(playheadTime);
                fxSyncAllFramesPlayback(true, playheadTime <= 0.02, playheadTime);
            }
            fxSyncTransportUI();
            setTimeout(fxSyncTransportUI, 30);
        });
        const fileInp = document.getElementById("pvFxInstallFileInput");
        if (fileInp && !fileInp._fxBound) {
            fileInp._fxBound = true;
            fileInp.addEventListener("change", async function(ev) {
                const f = ev.target.files && ev.target.files[0];
                if (!f) return;
                try {
                    const arrBuf = await f.arrayBuffer();
                    let pkg = fxDecodeBlindBinaryV3(arrBuf);
                    if (!pkg) {
                        const txt = new TextDecoder().decode(arrBuf);
                        const lockM = txt.match(/<!--NS_STUDIO_LOCKED_V2:(NSV2-[0-9A-F]{8}):([A-Za-z0-9+/=\s]+):END_NS_STUDIO_LOCKED_V2-->/);
                        if (lockM && fxCalcLockSigV2(lockM[2].replace(/\s+/g, "")) === lockM[1]) {
                            const dec = JSON.parse(fxLockDecodeV2(lockM[2].replace(/\s+/g, "")));
                            if (dec && dec.format === "NS_STUDIO_PLUGIN_V2" && dec.html) pkg = dec;
                        }
                        if (!pkg) {
                            try { const p = JSON.parse(txt); if (p && p.format === "NS_STUDIO_PLUGIN_V1" && p.sourceSha256 && p.html) pkg = p; } catch (_) {}
                        }
                    }
                    if (!pkg) {
                        fxShowFullStatusOverlay({
                            mode: "rejected",
                            area: "EFFECT FX",
                            status: "UNCONVERTED FILE REJECTED",
                            title: f.name || "INVALID FILE",
                            detail: "This file is not a valid NS Studio Effect FX module. Please upload an NS Studio Effect FX package."
                        });
                        return;
                    }
                    if (!fxIsEffectFxPkg(pkg)) {
                        fxShowFullStatusOverlay({
                            mode: "rejected",
                            area: "EFFECT FX",
                            status: "DOES NOT BELONG TO EFFECT FX",
                            title: pkg.name || "NS PLUGIN FILE",
                            detail: "NO — " + (pkg.name || "This file") + " belongs to NS PLUGINS, not Effect FX. Please upload it inside NS PLUGINS or re-convert it for Effect FX in NS Studio Converter."
                        });
                        return;
                    }
                    const dupCheck = fxCheckEffectFxDuplicate(pkg);
                    if (dupCheck.isDuplicate) {
                        fxShowFullStatusOverlay({
                            mode: "duplicate",
                            area: "EFFECT FX",
                            title: pkg.name || "Effect FX",
                            detail: dupCheck.reason
                        });
                        return;
                    }
                    const targetCat = pkg.fxCategory || (fxSelectedCategory !== "All Categories" ? fxSelectedCategory : "");
                    const isMulti = Boolean(pkg.isFxBundle && Array.isArray(pkg.fxItems) && pkg.fxItems.length > 0);
                    fxShowFullStatusOverlay({
                        mode: "installing",
                        area: "EFFECT FX",
                        title: pkg.name || "Effect FX",
                        detail: isMulti ? ("Unpacking " + pkg.fxItems.length + " FX sorted A–Z into Categories...") : ("Installing into " + (targetCat || "Effect FX Categories") + "..."),
                        readyDetail: isMulti ? (pkg.fxItems.length + " FX modules ready in your Categories list.") : ((pkg.name || "Effect FX") + " is ready in your Categories list."),
                        onCommit: function() {
                            fxInstallPackageIntoCategory(pkg, targetCat);
                        },
                        onDone: function() {
                            fxBrowserOpen = true;
                            fxRenderDashboard();
                        }
                    });
                } catch (_) {
                    fxShowFullStatusOverlay({
                        mode: "rejected",
                        area: "EFFECT FX",
                        status: "INVALID FILE REJECTED",
                        title: f.name || "INVALID FILE",
                        detail: "Could not read this file. Please upload a valid NS Studio Effect FX package."
                    });
                } finally {
                    fileInp.value = "";
                }
            });
        }
        setInterval(function() {
            const m = document.getElementById("pvFxDashboardModal");
            if (m && !m.classList.contains("hidden")) fxSyncTransportUI();
        }, 200);
    }

    function pvOpenPureVoiceFxDashboard() {
        fxEnsureDashboardMounted();
        const modal = document.getElementById("pvFxDashboardModal");
        if (!modal) return;
        const info = fxGetTrackInfo();
        const st = fxGetTrackState(info.trackId);
        fxBrowserOpen = false;
        fxFocusedId = st.chainIds.length ? st.chainIds[st.chainIds.length - 1] : null;
        modal.classList.remove("hidden");
        // Pre-warm installed Effect FX bundle iframe immediately so selecting any FX applies in milliseconds
        try {
            const installed = fxLoadInstalled();
            const bundlePkg = installed.find(function(p) { return Boolean(p && p.bundleId); });
            if (bundlePkg) fxMountOrReuseFrame(bundlePkg, info, false);
        } catch (_) {}
        fxRenderDashboard();
    }
    window.pvOpenPureVoiceFxDashboard = pvOpenPureVoiceFxDashboard;

    // Intercept ONLY the Mixer Strip FX button (#pvMxFxBtn) so it opens the Effects & Categories Dashboard
    document.addEventListener("click", function(ev) {
        const btn = ev.target && ev.target.closest ? ev.target.closest("#pvMxFxBtn") : null;
        if (!btn) return;
        ev.preventDefault();
        ev.stopPropagation();
        ev.stopImmediatePropagation();
        pvOpenPureVoiceFxDashboard();
    }, true);

    // Strict file separation guard: reject Effect FX .nsstudio files when uploading into NS PLUGINS
    document.addEventListener("change", function(ev) {
        const inp = ev.target;
        if (!inp || inp.tagName !== "INPUT" || inp.type !== "file") return;
        if (inp.id === "pvFxInstallFileInput") return;
        if (inp._pvNsTargetGuardPass) return;
        if (inp.accept && /audio|image|video/i.test(inp.accept)) return;
        const f = inp.files && inp.files[0];
        if (!f) return;
        const fname = String(f.name || "").toLowerCase();
        const isMediaFile = /\.(wav|mp3|m4a|ogg|flac|aac|webm|mp4|opus|amr|3gp|aiff?|wma|caf|png|jpe?g|gif|svg|webp)$/i.test(fname);
        const mightBeNs = fname.endsWith(".nsstudio") || (!isMediaFile && (!inp.accept || inp.accept === "*/*" || inp.accept.indexOf("nsstudio") !== -1));
        if (!mightBeNs) return;
        ev.stopImmediatePropagation();
        ev.stopPropagation();
        f.arrayBuffer().then(function(arrBuf) {
            const pkg = fxDecodeAnyNsStudio(arrBuf);
            if (!pkg && fname.endsWith(".nsstudio")) {
                inp.value = "";
                fxShowFullStatusOverlay({
                    mode: "rejected",
                    area: "NS PLUGINS",
                    status: "INVALID .NSSTUDIO FILE",
                    title: f.name || "REJECTED",
                    detail: "This .nsstudio file is damaged or invalid. Please re-convert it for NS PLUGINS in NS Studio Converter."
                });
                return;
            }
            if (pkg && fxIsEffectFxPkg(pkg)) {
                inp.value = "";
                fxShowFullStatusOverlay({
                    mode: "rejected",
                    area: "NS PLUGINS",
                    status: "DOES NOT BELONG TO NS PLUGINS",
                    title: pkg.name || "EFFECT FX FILE",
                    detail: "NO — " + (pkg.name || "This file") + " belongs to Effect FX (Mixer FX), NOT NS PLUGINS. Upload it inside Mixer FX, or convert it for NS PLUGINS in NS Studio Converter."
                });
                return;
            }
            if (pkg && fxIsNsPluginAlreadyInstalled(pkg)) {
                inp.value = "";
                fxShowFullStatusOverlay({
                    mode: "duplicate",
                    area: "NS PLUGINS",
                    title: pkg.name || "NS Studio Plugin",
                    detail: (pkg.name || "This plugin") + " is already uploaded and installed in NS PLUGINS."
                });
                return;
            }
            inp._pvNsTargetGuardPass = true;
            try { inp.dispatchEvent(new Event("change", { bubbles: true })); } finally { inp._pvNsTargetGuardPass = false; }
        }).catch(function() {
            inp._pvNsTargetGuardPass = true;
            try { inp.dispatchEvent(new Event("change", { bubbles: true })); } finally { inp._pvNsTargetGuardPass = false; }
        });
    }, true);

    if (typeof window.pvRefreshDawMixerStrip === "function" && !window.pvRefreshDawMixerStrip._pvMod10Wrapped) {
        const _origRef10 = window.pvRefreshDawMixerStrip;
        window.pvRefreshDawMixerStrip = function() {
            const r = _origRef10.apply(this, arguments);
            fxSyncMixerFxButtonGlow();
            return r;
        };
        window.pvRefreshDawMixerStrip._pvMod10Wrapped = true;
    }
    if (typeof renderTakesDashboard === "function" && !renderTakesDashboard._pvMod10Wrapped) {
        const _origRend10 = renderTakesDashboard;
        renderTakesDashboard = function() {
            const r = _origRend10.apply(this, arguments);
            fxSyncTrackCardBadges();
            return r;
        };
        renderTakesDashboard._pvMod10Wrapped = true;
    }
})();
;(function pvRepair2RemoveAccountAdminFabAndSyncPgCounter() {
    "use strict";
    if (window.__pvRepair2V4Installed) return;
    window.__pvRepair2V4Installed = true;

    var REMOVE_IDS = ["pvUserAccountBtn", "pvDiscreetGateBtn", "pvUserDashModal", "pvAdminLoginModal", "pvAdminDashboardRoot", "pvNsPluginFabBtn"];
    function purgeRemovedElements() {
        for (var i = 0; i < REMOVE_IDS.length; i++) {
            var el = document.getElementById(REMOVE_IDS[i]);
            if (el && el.parentNode) el.parentNode.removeChild(el);
        }
        if (window.location.hash && window.location.hash.toLowerCase().indexOf("admin") !== -1) {
            try { history.replaceState(null, "", window.location.pathname + window.location.search); } catch (_) { window.location.hash = ""; }
        }
    }

    /* Block Admin keyboard shortcut (Ctrl+Shift+A) */
    window.addEventListener("keydown", function(ev) {
        if (ev.ctrlKey && ev.shiftKey && (ev.key === "A" || ev.key === "a")) {
            ev.preventDefault();
            ev.stopImmediatePropagation();
        }
    }, true);

    function countActiveNsPluginsForTrack(trackId) {
        if (!trackId || typeof pvNsTrackPluginState === "undefined") return 0;
        var tMap = pvNsTrackPluginState.get(trackId);
        if (!tMap) return 0;
        var count = 0;
        var installed = Array.isArray(window.pvNsPlugins) ? window.pvNsPlugins : [];
        for (var i = 0; i < installed.length; i++) {
            var def = installed[i];
            if (!def || !def.id) continue;
            var st = tMap.get(def.id);
            if (st && st.enabled && !st.bypassed) count++;
        }
        return count;
    }

    function syncPgButtonActiveCount() {
        var pgBtn = document.getElementById("pvMixerPgBtn");
        if (!pgBtn) return;
        var reg = (typeof pvGetSelectedRegion === "function") ? pvGetSelectedRegion() : null;
        var tid = reg ? (reg.trackId || reg.id) : "_default";
        var cnt = countActiveNsPluginsForTrack(tid);
        var nextLabel = cnt > 0 ? ("PG " + cnt) : "PG";
        if (pgBtn.textContent !== nextLabel) pgBtn.textContent = nextLabel;
        pgBtn.classList.toggle("pv-pg-has-active", cnt > 0);
        pgBtn.title = cnt > 0 ? ("NS PLUGINS (" + cnt + " Active on Track)") : "Open NS PLUGINS for Selected Track";
    }
    window.pvSyncPgButtonActiveCount = syncPgButtonActiveCount;

    if (typeof pvRefreshDawMixerStrip === "function" && !pvRefreshDawMixerStrip._pvPgCntWrapped) {
        var _origRefMx = pvRefreshDawMixerStrip;
        pvRefreshDawMixerStrip = function() {
            var r = _origRefMx.apply(this, arguments);
            syncPgButtonActiveCount();
            return r;
        };
        window.pvRefreshDawMixerStrip = pvRefreshDawMixerStrip;
        pvRefreshDawMixerStrip._pvPgCntWrapped = true;
    }
    if (typeof pvNsRenderModalContent === "function" && !pvNsRenderModalContent._pvPgCntWrapped) {
        var _origNsRend = pvNsRenderModalContent;
        pvNsRenderModalContent = function() {
            var r = _origNsRend.apply(this, arguments);
            syncPgButtonActiveCount();
            return r;
        };
        pvNsRenderModalContent._pvPgCntWrapped = true;
    }
    if (typeof pvCloseNsPluginStudio === "function" && !pvCloseNsPluginStudio._pvPgCntWrapped) {
        var _origNsClose = pvCloseNsPluginStudio;
        pvCloseNsPluginStudio = function() {
            var r = _origNsClose.apply(this, arguments);
            syncPgButtonActiveCount();
            return r;
        };
        pvCloseNsPluginStudio._pvPgCntWrapped = true;
    }
    if (typeof pvNsSyncLiveAudioForTrack === "function" && !pvNsSyncLiveAudioForTrack._pvPgCntWrapped) {
        var _origNsSync = pvNsSyncLiveAudioForTrack;
        pvNsSyncLiveAudioForTrack = function() {
            var r = _origNsSync.apply(this, arguments);
            syncPgButtonActiveCount();
            return r;
        };
        pvNsSyncLiveAudioForTrack._pvPgCntWrapped = true;
    }

    document.addEventListener("click", function(ev) {
        var t = ev.target;
        if (t && t.closest && t.closest("#pvNsPluginModal, #pvDawMixerToggleBtn, #pvDawMixerStripPanel, .daw-track-card")) {
            setTimeout(syncPgButtonActiveCount, 20);
        }
    }, true);

    var moDeb = null;
    try {
        var mo = new MutationObserver(function() {
            if (moDeb) return;
            moDeb = setTimeout(function() {
                moDeb = null;
                purgeRemovedElements();
                syncPgButtonActiveCount();
            }, 80);
        });
        if (document.body) mo.observe(document.body, { childList: true, subtree: false });
    } catch (_) {}

    purgeRemovedElements();
    setTimeout(purgeRemovedElements, 120);
    setTimeout(syncPgButtonActiveCount, 150);
})();
;(function pvRepair3RealtimePitchproofAndHarmonyWorklet() {
    "use strict";
    if (window.__pvRepair3V4Installed) return;
    window.__pvRepair3V4Installed = true;

    var WORKLET_NAME = "pv-rt-studio-harmonizer";
    var WORKLET_CODE = [
        "class PvRtStudioHarmonizer extends AudioWorkletProcessor {",
        "  constructor() {",
        "    super();",
        "    this.bufSize = 16384;",
        "    this.mask = this.bufSize - 1;",
        "    this.ring = new Float32Array(this.bufSize);",
        "    this.wp = 0;",
        "    this.winLen = 1024;",
        "    this.ppActive = false;",
        "    this.ppStereo = true;",
        "    this.ppCurRatio = 1.0;",
        "    this.ppTgtRatio = 1.0;",
        "    this.ppCurWet = 0.0;",
        "    this.ppTgtWet = 0.0;",
        "    this.ppCurDry = 1.0;",
        "    this.ppTgtDry = 1.0;",
        "    this.ppPh1 = 0.0;",
        "    this.ppLp = 0.0;",
        "    this.haasBuf = new Float32Array(1024);",
        "    this.haasWp = 0;",
        "    this.whActive = false;",
        "    this.whStereo = true;",
        "    this.whCurDry = 1.0;",
        "    this.whTgtDry = 1.0;",
        "    this.whCurWet = 0.0;",
        "    this.whTgtWet = 0.0;",
        "    this.whVoices = [];",
        "    for (var i = 0; i < 4; i++) {",
        "      this.whVoices.push({ on: false, curRatio: 1.0, tgtRatio: 1.0, ph: i * 0.23, curGL: 0.0, tgtGL: 0.0, curGR: 0.0, tgtGR: 0.0 });",
        "    }",
        "    this.port.onmessage = (e) => {",
        "      var d = e.data || {};",
        "      if (d.pp) {",
        "        this.ppActive = Boolean(d.pp.active);",
        "        this.ppStereo = d.pp.stereo !== false;",
        "        this.ppTgtRatio = Math.max(0.25, Math.min(4.0, Number(d.pp.ratio) || 1.0));",
        "        this.ppTgtWet = Math.max(0, Math.min(1, Number(d.pp.wet) || 0));",
        "        this.ppTgtDry = Math.max(0, Math.min(1, Number(d.pp.dry) || 1));",
        "      }",
        "      if (d.wh) {",
        "        this.whActive = Boolean(d.wh.active);",
        "        this.whStereo = d.wh.stereo !== false;",
        "        this.whTgtDry = Math.max(0, Math.min(2, Number(d.wh.dry) || 1));",
        "        this.whTgtWet = Math.max(0, Math.min(2, Number(d.wh.wet) || 0));",
        "        var list = Array.isArray(d.wh.voices) ? d.wh.voices : [];",
        "        for (var k = 0; k < 4; k++) {",
        "          var src = list[k];",
        "          var dst = this.whVoices[k];",
        "          if (src && src.on) {",
        "            dst.on = true;",
        "            dst.tgtRatio = Math.max(0.25, Math.min(4.0, Number(src.ratio) || 1.0));",
        "            dst.tgtGL = Number(src.gL) || 0;",
        "            dst.tgtGR = Number(src.gR) || 0;",
        "          } else {",
        "            dst.on = false;",
        "            dst.tgtGL = 0;",
        "            dst.tgtGR = 0;",
        "          }",
        "        }",
        "      }",
        "    };",
        "  }",
        "  readInterp(delay) {",
        "    var rp = this.wp - delay;",
        "    while (rp < 0) rp += this.bufSize;",
        "    var i0 = (rp | 0) & this.mask;",
        "    var i1 = (i0 + 1) & this.mask;",
        "    var f = rp - Math.floor(rp);",
        "    return this.ring[i0] + (this.ring[i1] - this.ring[i0]) * f;",
        "  }",
        "  shiftGrain(ph, win) {",
        "    var ph2 = ph + 0.5;",
        "    if (ph2 >= 1.0) ph2 -= 1.0;",
        "    var w1 = 0.5 * (1.0 - Math.cos(6.28318530718 * ph));",
        "    var w2 = 0.5 * (1.0 - Math.cos(6.28318530718 * ph2));",
        "    return this.readInterp(24 + ph * win) * w1 + this.readInterp(24 + ph2 * win) * w2;",
        "  }",
        "  process(inputs, outputs) {",
        "    var inpL = inputs[0] && inputs[0][0];",
        "    var inpR = (inputs[0] && inputs[0][1]) || inpL;",
        "    var outL = outputs[0] && outputs[0][0];",
        "    var outR = outputs[0] && outputs[0][1];",
        "    if (!outL) return true;",
        "    if (!inpL) { outL.fill(0); if (outR) outR.fill(0); return true; }",
        "    if (!this.ppActive && !this.whActive && this.ppCurWet < 0.0005 && this.whCurWet < 0.0005) {",
        "      outL.set(inpL); if (outR) outR.set(inpR); return true;",
        "    }",
        "    var n = inpL.length;",
        "    var win = this.winLen;",
        "    var ring = this.ring;",
        "    var mask = this.mask;",
        "    var haas = this.haasBuf;",
        "    for (var i = 0; i < n; i++) {",
        "      var xL = inpL[i];",
        "      var xR = inpR[i];",
        "      var mono = 0.5 * (xL + xR);",
        "      ring[this.wp] = mono;",
        "      this.wp = (this.wp + 1) & mask;",
        "      var pTW = this.ppActive ? this.ppTgtWet : 0.0;",
        "      var pTD = this.ppActive ? this.ppTgtDry : 1.0;",
        "      this.ppCurRatio += (this.ppTgtRatio - this.ppCurRatio) * 0.005;",
        "      this.ppCurWet += (pTW - this.ppCurWet) * 0.005;",
        "      this.ppCurDry += (pTD - this.ppCurDry) * 0.005;",
        "      var yL = xL, yR = xR;",
        "      if (this.ppActive || this.ppCurWet > 0.0005) {",
        "        this.ppPh1 += (1.0 - this.ppCurRatio) / win;",
        "        if (this.ppPh1 >= 1.0) this.ppPh1 -= 1.0;",
        "        if (this.ppPh1 < 0.0) this.ppPh1 += 1.0;",
        "        var ppRaw = this.shiftGrain(this.ppPh1, win);",
        "        this.ppLp += (ppRaw - this.ppLp) * 0.65;",
        "        haas[this.haasWp] = this.ppLp;",
        "        var ppRight = this.ppStereo ? haas[(this.haasWp - 360) & 1023] : this.ppLp;",
        "        this.haasWp = (this.haasWp + 1) & 1023;",
        "        yL = xL * this.ppCurDry + this.ppLp * this.ppCurWet;",
        "        yR = xR * this.ppCurDry + ppRight * this.ppCurWet;",
        "      }",
        "      var wTD = this.whActive ? this.whTgtDry : 1.0;",
        "      var wTW = this.whActive ? this.whTgtWet : 0.0;",
        "      this.whCurDry += (wTD - this.whCurDry) * 0.005;",
        "      this.whCurWet += (wTW - this.whCurWet) * 0.005;",
        "      if (this.whActive || this.whCurWet > 0.0005) {",
        "        var hSumL = 0.0, hSumR = 0.0;",
        "        for (var v = 0; v < 4; v++) {",
        "          var vc = this.whVoices[v];",
        "          vc.curRatio += (vc.tgtRatio - vc.curRatio) * 0.005;",
        "          vc.curGL += (vc.tgtGL - vc.curGL) * 0.005;",
        "          vc.curGR += (vc.tgtGR - vc.curGR) * 0.005;",
        "          if (!vc.on && vc.curGL < 0.0005 && vc.curGR < 0.0005) continue;",
        "          vc.ph += (1.0 - vc.curRatio) / win;",
        "          if (vc.ph >= 1.0) vc.ph -= 1.0;",
        "          if (vc.ph < 0.0) vc.ph += 1.0;",
        "          var vs = this.shiftGrain(vc.ph, win);",
        "          hSumL += vs * vc.curGL;",
        "          hSumR += vs * vc.curGR;",
        "        }",
        "        if (!this.whStereo) { var hm = 0.5 * (hSumL + hSumR); hSumL = hm; hSumR = hm; }",
        "        yL = yL * this.whCurDry + hSumL * this.whCurWet;",
        "        yR = yR * this.whCurDry + hSumR * this.whCurWet;",
        "      }",
        "      outL[i] = Math.tanh(yL * 0.96) / 0.96;",
        "      if (outR) outR[i] = Math.tanh(yR * 0.96) / 0.96;",
        "    }",
        "    return true;",
        "  }",
        "}",
        "registerProcessor('" + WORKLET_NAME + "', PvRtStudioHarmonizer);"
    ].join("\n");

    var rtTrackNodes = new Map(); /* trackId -> { ctx, input, node, baseIn } */
    var rtWorkletLoadedCtxs = new WeakSet();
    var rtWorkletLoadingCtxs = new WeakMap();
    var rtSuppressRestartUntil = 0;

    var PP_SCALES_MAP = { major: [0,2,4,5,7,9,11], minor: [0,2,3,5,7,8,10], harmMinor: [0,2,3,5,7,8,11], pentMajor: [0,2,4,7,9] };
    var PP_DEGREE_MAP = { "h+7": 6, "h+6": 5, "h+5": 4, "h+4": 3, "h+3": 2, "h+2": 1, "h-2": -1, "h-3": -2, "h-4": -3, "h-5": -4, "h-6": -5, "h-7": -6 };

    function computePitchproofPayload(st) {
        if (!st || !st.enabled || st.bypassed) {
            return { active: false, stereo: true, ratio: 1.0, wet: 0.0, dry: 1.0 };
        }
        var shiftSt = 0;
        var optId = String(st.pitchOptionId || "h+3");
        var semiMatch = optId.match(/^s([+-]?\d+)$/);
        if (st.serviceMode === "kbd-force") {
            shiftSt = Math.max(-12, Math.min(12, ((Number(st.midiNote) || 60) - 60) + (Number(st.pitchBendSt) || 0)));
        } else {
            if (semiMatch) {
                shiftSt = parseInt(semiMatch[1], 10) || 0;
            } else if (typeof PP_DEGREE_MAP[optId] === "number") {
                var sc = PP_SCALES_MAP[st.scaleMode] || PP_SCALES_MAP.major;
                var deg = PP_DEGREE_MAP[optId];
                var oct = Math.floor(deg / sc.length);
                var idx = ((deg % sc.length) + sc.length) % sc.length;
                shiftSt = oct * 12 + sc[idx];
            }
            if (st.serviceMode === "kbd-modu") {
                shiftSt = Math.max(-14, Math.min(14, shiftSt + ((Number(st.midiNote) || 60) - 60) + (Number(st.pitchBendSt) || 0)));
            }
        }
        var totalSt = shiftSt + (Number(st.detuneCents) || 0) / 100;
        var b = Math.max(0, Math.min(100, Number(st.blendPct) || 0)) / 100;
        return {
            active: true,
            stereo: st.channelMode !== "mono",
            ratio: Math.pow(2, Math.max(-18, Math.min(18, totalSt)) / 12),
            wet: Math.sin(b * Math.PI * 0.5),
            dry: Math.cos(b * Math.PI * 0.5)
        };
    }

    function computeWavesHarmonyPayload(st) {
        if (!st || !st.enabled || st.bypassed) {
            return { active: false, stereo: true, dry: 1.0, wet: 0.0, voices: [] };
        }
        var dryLin = Math.pow(10, (Number(st.sourceLevelDb) || 0) / 20);
        var wetLin = Math.pow(10, (Number(st.harmonyLevelDb) || -2.5) / 20) * Math.max(0, Math.min(1, (Number(st.masterMixPct) || 55) / 100));
        var wScale = Math.max(0, Math.min(2, (Number(st.stereoWidthPct) || 120) / 100));
        var allV = Array.isArray(st.voices) ? st.voices : [];
        var anySolo = allV.some(function(v) { return Boolean(v && v.solo); });
        var activeV = allV.filter(function(v) { return v && (anySolo ? v.solo : !v.mute); }).slice(0, 4);
        var norm = activeV.length > 0 ? (1.0 / Math.sqrt(activeV.length + 0.5)) : 1.0;
        var midiOff = (st.serviceMode === "midi" && Array.isArray(st.activeMidiNotes) && st.activeMidiNotes.length > 0) ? (st.activeMidiNotes[0] - 60) : 0;
        var outVoices = activeV.map(function(v) {
            var pSt = (Number(v.pitch) || 0) + (Number(st.globalPitchSt) || 0) + (Number(st.pitchBendSt) || 0) + midiOff + ((Number(v.fine) || 0) / 100);
            var vGain = Math.pow(10, (Number(v.level) || -5.5) / 20) * norm;
            var panN = Math.max(-1, Math.min(1, ((Number(v.pan) || 0) / 100) * wScale));
            var ang = (panN + 1) * 0.25 * Math.PI;
            return { on: true, ratio: Math.pow(2, Math.max(-18, Math.min(18, pSt)) / 12), gL: Math.cos(ang) * vGain, gR: Math.sin(ang) * vGain };
        });
        return { active: true, stereo: st.channelMode !== "mono", dry: dryLin, wet: wetLin, voices: outVoices };
    }

    function buildTrackRtPayload(trackId) {
        var tMap = (typeof pvNsTrackPluginState !== "undefined") ? pvNsTrackPluginState.get(trackId) : null;
        var ppSt = tMap ? tMap.get("aegean_pitchproof") : null;
        var whSt = tMap ? tMap.get("waves_harmony") : null;
        return { pp: computePitchproofPayload(ppSt), wh: computeWavesHarmonyPayload(whSt) };
    }

    function pushTrackRtParams(trackId) {
        var entry = rtTrackNodes.get(trackId);
        if (!entry || !entry.node) return;
        var payload = buildTrackRtPayload(trackId);
        try {
            if (entry.node.port) entry.node.port.postMessage(payload);
            else if (entry.node._pvRtPayload) { entry.node._pvRtPayload.pp = payload.pp; entry.node._pvRtPayload.wh = payload.wh; }
        } catch (_) {}
    }

    function pushAllTracksRtParams() {
        rtTrackNodes.forEach(function(_, tid) { pushTrackRtParams(tid); });
    }

    function createFallbackRtNode(ctx, initPayload) {
        var sp = ctx.createScriptProcessor(512, 2, 2);
        var bufSize = 16384, mask = bufSize - 1, ring = new Float32Array(bufSize);
        var wp = 0, win = 1024, ppPh = 0, ppCurR = 1, ppCurW = 0, ppCurD = 1, ppLp = 0;
        var vPh = [0, 0.25, 0.5, 0.75];
        sp._pvRtPayload = { pp: initPayload.pp, wh: initPayload.wh };
        sp.onaudioprocess = function(ev) {
            var inL = ev.inputBuffer.getChannelData(0);
            var inR = ev.inputBuffer.numberOfChannels > 1 ? ev.inputBuffer.getChannelData(1) : inL;
            var outL = ev.outputBuffer.getChannelData(0);
            var outR = ev.outputBuffer.numberOfChannels > 1 ? ev.outputBuffer.getChannelData(1) : null;
            var pp = sp._pvRtPayload.pp, wh = sp._pvRtPayload.wh;
            if (!pp.active && !wh.active && ppCurW < 0.0005) {
                outL.set(inL); if (outR) outR.set(inR); return;
            }
            for (var i = 0; i < inL.length; i++) {
                var xL = inL[i], xR = inR[i];
                ring[wp] = 0.5 * (xL + xR); wp = (wp + 1) & mask;
                var tW = pp.active ? pp.wet : 0, tD = pp.active ? pp.dry : 1;
                ppCurR += (pp.ratio - ppCurR) * 0.005;
                ppCurW += (tW - ppCurW) * 0.005;
                ppCurD += (tD - ppCurD) * 0.005;
                var yL = xL, yR = xR;
                if (pp.active || ppCurW > 0.0005) {
                    ppPh += (1 - ppCurR) / win;
                    if (ppPh >= 1) ppPh -= 1; if (ppPh < 0) ppPh += 1;
                    var ph2 = ppPh + 0.5; if (ph2 >= 1) ph2 -= 1;
                    var r1 = wp - (24 + ppPh * win); while (r1 < 0) r1 += bufSize;
                    var r2 = wp - (24 + ph2 * win); while (r2 < 0) r2 += bufSize;
                    var w1 = 0.5 * (1 - Math.cos(6.2831853 * ppPh)), w2 = 0.5 * (1 - Math.cos(6.2831853 * ph2));
                    ppLp += ((ring[(r1 | 0) & mask] * w1 + ring[(r2 | 0) & mask] * w2) - ppLp) * 0.65;
                    yL = xL * ppCurD + ppLp * ppCurW; yR = xR * ppCurD + ppLp * ppCurW;
                }
                if (wh.active && wh.voices && wh.voices.length) {
                    var hL = 0, hR = 0;
                    for (var v = 0; v < wh.voices.length && v < 4; v++) {
                        var vc = wh.voices[v];
                        vPh[v] += (1 - vc.ratio) / win;
                        if (vPh[v] >= 1) vPh[v] -= 1; if (vPh[v] < 0) vPh[v] += 1;
                        var vp2 = vPh[v] + 0.5; if (vp2 >= 1) vp2 -= 1;
                        var vr1 = wp - (24 + vPh[v] * win); while (vr1 < 0) vr1 += bufSize;
                        var vr2 = wp - (24 + vp2 * win); while (vr2 < 0) vr2 += bufSize;
                        var vw1 = 0.5 * (1 - Math.cos(6.2831853 * vPh[v])), vw2 = 0.5 * (1 - Math.cos(6.2831853 * vp2));
                        var vs = ring[(vr1 | 0) & mask] * vw1 + ring[(vr2 | 0) & mask] * vw2;
                        hL += vs * vc.gL; hR += vs * vc.gR;
                    }
                    yL = yL * wh.dry + hL * wh.wet; yR = yR * wh.dry + hR * wh.wet;
                }
                outL[i] = Math.tanh(yL * 0.96) / 0.96;
                if (outR) outR[i] = Math.tanh(yR * 0.96) / 0.96;
            }
        };
        return sp;
    }

    function ensureWorkletModule(ctx) {
        if (!ctx || !ctx.audioWorklet || typeof Blob === "undefined") return Promise.resolve(false);
        if (rtWorkletLoadedCtxs.has(ctx)) return Promise.resolve(true);
        if (rtWorkletLoadingCtxs.has(ctx)) return rtWorkletLoadingCtxs.get(ctx);
        var blob = new Blob([WORKLET_CODE], { type: "application/javascript" });
        var url = URL.createObjectURL(blob);
        var pr = ctx.audioWorklet.addModule(url).then(function() {
            URL.revokeObjectURL(url);
            rtWorkletLoadedCtxs.add(ctx);
            return true;
        }).catch(function() {
            URL.revokeObjectURL(url);
            return false;
        });
        rtWorkletLoadingCtxs.set(ctx, pr);
        return pr;
    }

    function getOrCreateTrackRtInput(ctx, trackId, baseIn) {
        var entry = rtTrackNodes.get(trackId);
        if (entry && entry.ctx === ctx) {
            if (entry.baseIn !== baseIn) {
                try { entry.node.disconnect(); } catch (_) {}
                try { entry.node.connect(baseIn); } catch (_) {}
                entry.baseIn = baseIn;
            }
            pushTrackRtParams(trackId);
            return entry.input;
        }
        var inGain = ctx.createGain();
        var payload = buildTrackRtPayload(trackId);
        var initNode;
        if (rtWorkletLoadedCtxs.has(ctx)) {
            initNode = new AudioWorkletNode(ctx, WORKLET_NAME, { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [2] });
            initNode.port.postMessage(payload);
        } else {
            initNode = createFallbackRtNode(ctx, payload);
            ensureWorkletModule(ctx).then(function(ok) {
                if (!ok) return;
                var cur = rtTrackNodes.get(trackId);
                if (!cur || cur.ctx !== ctx || cur.node !== initNode) return;
                try {
                    var aw = new AudioWorkletNode(ctx, WORKLET_NAME, { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [2] });
                    aw.port.postMessage(buildTrackRtPayload(trackId));
                    cur.input.disconnect();
                    cur.input.connect(aw);
                    aw.connect(cur.baseIn);
                    try { initNode.disconnect(); } catch (_) {}
                    cur.node = aw;
                } catch (_) {}
            });
        }
        inGain.connect(initNode);
        initNode.connect(baseIn);
        rtTrackNodes.set(trackId, { ctx: ctx, input: inGain, node: initNode, baseIn: baseIn });
        return inGain;
    }

    /* 1. Wrap LOCAL pvGetTrackDspInput so EVERY track has its own isolated 0ms real-time Pitchproof + Waves Harmony processor */
    if (typeof pvGetTrackDspInput === "function" && !pvGetTrackDspInput._pvRtV4Wrapped) {
        var _origLocalDspIn = pvGetTrackDspInput;
        pvGetTrackDspInput = function(ctx, reg) {
            var baseIn = _origLocalDspIn(ctx, reg);
            if (!ctx || !baseIn) return baseIn;
            var tid = (reg && (reg.trackId || reg.id)) || "_default";
            return getOrCreateTrackRtInput(ctx, tid, baseIn);
        };
        pvGetTrackDspInput._pvRtV4Wrapped = true;
    }

    /* 2. Bypass slow offline PSOLA buffer baking ONLY for aegean_pitchproof & waves_harmony (leaving custom .nsstudio & Effect FX 100% intact!) */
    if (typeof pvGetPreviewAudioBufferForRegion === "function" && !pvGetPreviewAudioBufferForRegion._pvRtV4Bypassed) {
        var _origLocalPrevBuf = pvGetPreviewAudioBufferForRegion;
        pvGetPreviewAudioBufferForRegion = function(ctx, reg) {
            var tid = reg ? (reg.trackId || reg.id) : null;
            var tMap = (tid && typeof pvNsTrackPluginState !== "undefined") ? pvNsTrackPluginState.get(tid) : null;
            var ppSt = tMap ? tMap.get("aegean_pitchproof") : null;
            var whSt = tMap ? tMap.get("waves_harmony") : null;
            var oldPpByp = ppSt ? ppSt.bypassed : true;
            var oldWhByp = whSt ? whSt.bypassed : true;
            if (ppSt) ppSt.bypassed = true;
            if (whSt) whSt.bypassed = true;
            try {
                return _origLocalPrevBuf(ctx, reg);
            } finally {
                if (ppSt) ppSt.bypassed = oldPpByp;
                if (whSt) whSt.bypassed = oldWhByp;
            }
        };
        pvGetPreviewAudioBufferForRegion._pvRtV4Bypassed = true;
    }

    /* 3. Suppress unwanted audio STOP/RESTART from Pitchproof/Waves Harmony knob/dropdown debouncers while playing */
    if (typeof startPlayback === "function" && !startPlayback._pvRtV4Guard) {
        var _origStartForRt = startPlayback;
        startPlayback = function(fromTime) {
            if (isPlaying && performance.now() < rtSuppressRestartUntil) {
                pushAllTracksRtParams();
                return;
            }
            var res = _origStartForRt.apply(this, arguments);
            pushAllTracksRtParams();
            return res;
        };
        startPlayback._pvRtV4Guard = true;
    }

    /* Clear suppression immediately on explicit Play / Pause / Restart clicks */
    document.addEventListener("pointerdown", function(ev) {
        var t = ev.target;
        if (t && t.closest && t.closest("#pvNsPlayPauseBtn, #pvNsRestartBtn, #play-btn, #restart-btn, #pvFxPlayBtn, #pvFxRestartBtn")) {
            rtSuppressRestartUntil = 0;
        }
    }, true);

    /* 4. Push 0ms real-time updates whenever user interacts with Pitchproof, Waves Harmony, or their ON/OFF cards */
    ["input", "change", "click", "pointerdown", "pointermove", "pointerup", "wheel"].forEach(function(evName) {
        document.addEventListener(evName, function(ev) {
            var t = ev.target;
            if (!t || !t.closest) return;
            var inNsModal = t.closest("#pvNsPluginModal");
            if (!inNsModal) return;
            if (t.closest("#pvNsPlayPauseBtn, #pvNsRestartBtn, #pvNsCancelCloseBtn")) return;
            var isPpOrWh = (typeof pvNsActivePluginId !== "undefined") && (pvNsActivePluginId === "aegean_pitchproof" || pvNsActivePluginId === "waves_harmony");
            var cardEl = t.closest(".pv-ns-plugin-card");
            var isBuiltinCardPwr = Boolean(t.closest("[data-ns-power-toggle]") && cardEl && (cardEl.textContent.indexOf("Aegean Pitchproof") !== -1 || cardEl.textContent.indexOf("Waves Harmony") !== -1));
            if (isPpOrWh || isBuiltinCardPwr) {
                if (isPlaying) rtSuppressRestartUntil = performance.now() + 900;
                setTimeout(function() {
                    pushAllTracksRtParams();
                    if (typeof window.pvSyncPgButtonActiveCount === "function") window.pvSyncPgButtonActiveCount();
                }, 0);
            }
        }, true);
    });
})();
;(function pvRepair4EffectFxMetallicFaderOnly() {
    "use strict";
    if (window.__pvRepair4V5Installed) return;
    window.__pvRepair4V5Installed = true;

    var METALLIC_ONLY_CSS = [
        ".pv-fx-hw-fader-well {",
        "    width: 24px !important;",
        "    min-width: 24px !important;",
        "    max-width: 24px !important;",
        "    margin-left: 6px !important;",
        "    margin-right: 2px !important;",
        "    flex-shrink: 0 !important;",
        "    background: transparent !important;",
        "    border: none !important;",
        "    box-shadow: none !important;",
        "    overflow: visible !important;",
        "    z-index: 20 !important;",
        "}",
        ".pv-fx-hw-fader-well::before, .pv-fx-hw-fader-well::after {",
        "    display: none !important;",
        "    content: none !important;",
        "    background: transparent !important;",
        "}",
        ".pv-fx-hw-fader-well *:not(.pv-fx-hw-fader-ticks):not(.pv-fx-hw-fader-tick-row):not(.pv-fx-hw-fader-tick):not(.pv-fx-hw-fader-slot):not(.pv-fx-hw-fader-cap):not(.pv-fx-hw-fader-line):not(input) {",
        "    opacity: 0 !important;",
        "    background: transparent !important;",
        "    background-color: transparent !important;",
        "    background-image: none !important;",
        "    border-color: transparent !important;",
        "    box-shadow: none !important;",
        "    pointer-events: none !important;",
        "}",
        ".pv-fx-hw-fader-well input[type=range], .pv-fx-stealth-range, .pv-fx-stealth-range:hover, .pv-fx-stealth-range:active, .pv-fx-stealth-range:focus {",
        "    opacity: 0 !important;",
        "    background: transparent !important;",
        "    background-image: none !important;",
        "    border: none !important;",
        "    box-shadow: none !important;",
        "    outline: none !important;",
        "    -webkit-appearance: none !important;",
        "    appearance: none !important;",
        "}",
        ".pv-fx-hw-fader-well input[type=range]::-webkit-slider-thumb, .pv-fx-stealth-range::-webkit-slider-thumb {",
        "    opacity: 0 !important;",
        "    background: transparent !important;",
        "    border: none !important;",
        "    box-shadow: none !important;",
        "}",
        ".pv-fx-hw-fader-well input[type=range]::-webkit-slider-runnable-track, .pv-fx-stealth-range::-webkit-slider-runnable-track {",
        "    opacity: 0 !important;",
        "    background: transparent !important;",
        "    border: none !important;",
        "    box-shadow: none !important;",
        "}",
        ".pv-fx-hw-fader-well input[type=range]::-moz-range-thumb, .pv-fx-stealth-range::-moz-range-thumb {",
        "    opacity: 0 !important;",
        "    background: transparent !important;",
        "    border: none !important;",
        "    box-shadow: none !important;",
        "}",
        ".pv-fx-hidden-yellow-bar, .pv-fx-hidden-yellow-bar * {",
        "    opacity: 0 !important;",
        "    background: transparent !important;",
        "    background-image: none !important;",
        "    border-color: transparent !important;",
        "    box-shadow: none !important;",
        "}",
        ".pv-fx-hw-fader-cap {",
        "    width: 20px !important;",
        "    height: 28px !important;",
        "    z-index: 25 !important;",
        "}",
        ".pv-fx-hw-fader-slot { z-index: 22 !important; }",
        ".pv-fx-hw-fader-ticks { inset: 8px 0px 8px 0px !important; z-index: 21 !important; }",
        ".pv-fx-hw-fader-tick { width: 4px !important; }",
        ".pv-fx-no-overlap-row {",
        "    display: flex !important;",
        "    align-items: center !important;",
        "    justify-content: center !important;",
        "    gap: 6px !important;",
        "    overflow: visible !important;",
        "}",
        ".pv-fx-no-overlap-row svg {",
        "    max-width: 64px !important;",
        "    max-height: 64px !important;",
        "    flex-shrink: 1 !important;",
        "}"
    ].join("\n");

    function patchFxIframe(iframe) {
        if (!iframe) return;
        try {
            var win = iframe.contentWindow;
            var doc = iframe.contentDocument;
            if (!win || !doc || !doc.head || !doc.body) return;

            if (!doc.getElementById("pvFxMetallicOnlyCssV5")) {
                var st = doc.createElement("style");
                st.id = "pvFxMetallicOnlyCssV5";
                st.textContent = METALLIC_ONLY_CSS;
                doc.head.appendChild(st);
            }

            function isYellowishCss(str) {
                var s = String(str || "").toLowerCase();
                return s.indexOf("250, 204") !== -1 || s.indexOf("234, 179") !== -1 || s.indexOf("245, 158") !== -1 || s.indexOf("172, 142") !== -1 || s.indexOf("facc15") !== -1 || s.indexOf("eab308") !== -1 || s.indexOf("fde047") !== -1 || s.indexOf("ac8e0f") !== -1 || s.indexOf("amber") !== -1 || s.indexOf("yellow") !== -1;
            }

            function enforceMetallicOnlyNow() {
                try {
                    /* 1. Trigger native upgrade immediately if a fader was re-rendered */
                    if (typeof win.fxBoostFaderThumbsDom === "function") {
                        win.fxBoostFaderThumbsDom();
                    }
                    /* 2. Hide any vertical native <input type="range"> thumbs/tracks (keep pointer drag active!) */
                    var ranges = doc.querySelectorAll("input[type=range]");
                    for (var r = 0; r < ranges.length; r++) {
                        var rng = ranges[r];
                        var rect = rng.getBoundingClientRect();
                        var inWell = Boolean(rng.closest(".pv-fx-hw-fader-well"));
                        var isVertical = (rect.height > rect.width * 1.2 && rect.height >= 40) || rng.getAttribute("orient") === "vertical";
                        if (inWell || isVertical) {
                            rng.classList.add("pv-fx-stealth-range");
                            var wrap = rng.parentElement;
                            if (wrap && !wrap.classList.contains("pv-fx-hw-fader-well") && wrap.offsetHeight >= 45 && wrap.offsetWidth <= 48 && typeof win.fxUpgradeOneFader === "function") {
                                win.fxUpgradeOneFader(wrap);
                            }
                        }
                    }
                    /* 3. Inspect every metallic fader well + hide any yellow pill/sibling bar inside the same parameter card */
                    var wells = doc.querySelectorAll(".pv-fx-hw-fader-well");
                    for (var i = 0; i < wells.length; i++) {
                        var w = wells[i];
                        w.style.background = "transparent";
                        w.style.border = "none";
                        w.style.boxShadow = "none";
                        var parent = w.parentElement;
                        if (parent && parent !== doc.body) {
                            if (parent.querySelector("svg")) parent.classList.add("pv-fx-no-overlap-row");
                            if (parent.offsetWidth <= 46 && parent.offsetHeight >= 50) {
                                parent.style.background = "transparent";
                                parent.style.border = "none";
                                parent.style.boxShadow = "none";
                            }
                            var sibs = parent.children;
                            for (var j = 0; j < sibs.length; j++) {
                                var sb = sibs[j];
                                if (sb === w || sb.tagName === "SVG" || sb.querySelector("svg") || sb.tagName === "BUTTON") continue;
                                var sw = sb.offsetWidth, sh = sb.offsetHeight;
                                if (sh >= 42 && sw > 0 && sw <= 46 && sh > sw * 1.3) {
                                    sb.classList.add("pv-fx-hidden-yellow-bar");
                                }
                            }
                        }
                    }
                    /* 4. Catch any standalone vertical yellow drag overlay pill created dynamically during pointerdown/drag */
                    var divs = doc.querySelectorAll("div");
                    for (var k = 0; k < divs.length; k++) {
                        var d = divs[k];
                        if (d.classList.contains("pv-fx-hw-fader-well") || d.closest(".pv-fx-hw-fader-well, header, footer")) continue;
                        var dw = d.offsetWidth, dh = d.offsetHeight;
                        if (dh >= 48 && dh <= 240 && dw >= 6 && dw <= 44 && dh > dw * 1.5) {
                            var stAttr = (d.getAttribute("style") || "") + " " + (d.className || "");
                            var bg = "";
                            try { bg = win.getComputedStyle(d).backgroundColor + " " + win.getComputedStyle(d).backgroundImage; } catch (_) {}
                            if (isYellowishCss(stAttr) || isYellowishCss(bg)) {
                                if (d.parentElement && d.parentElement.querySelector(".pv-fx-hw-fader-well")) {
                                    d.classList.add("pv-fx-hidden-yellow-bar");
                                } else if (typeof win.fxUpgradeOneFader === "function") {
                                    win.fxUpgradeOneFader(d);
                                }
                            }
                        }
                    }
                } catch (_) {}
            }

            enforceMetallicOnlyNow();
            if (!win.__pvFxMetallicV5Bound) {
                win.__pvFxMetallicV5Bound = true;
                var mo = new win.MutationObserver(function() { enforceMetallicOnlyNow(); });
                mo.observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "style"] });
                ["pointerdown", "pointermove", "pointerup", "touchstart", "touchmove", "input", "change"].forEach(function(evName) {
                    doc.addEventListener(evName, function() {
                        enforceMetallicOnlyNow();
                        win.requestAnimationFrame(enforceMetallicOnlyNow);
                    }, true);
                });
            }
        } catch (_) {}
    }

    function scanFxIframes() {
        var frames = document.querySelectorAll("#pvFxDashboardModal iframe, #pvFxPersistentIframeLayer iframe");
        for (var i = 0; i < frames.length; i++) {
            var f = frames[i];
            if (!f.dataset.pvFxV5Hooked) {
                f.dataset.pvFxV5Hooked = "1";
                f.addEventListener("load", function() { patchFxIframe(this); });
            }
            patchFxIframe(f);
        }
    }

    document.addEventListener("click", function(ev) {
        if (ev.target && ev.target.closest && ev.target.closest("#pvMxFxBtn, .pv-track-fx-badge, #pvFxDashboardModal")) {
            setTimeout(scanFxIframes, 40);
            setTimeout(scanFxIframes, 220);
        }
    }, true);
    setTimeout(scanFxIframes, 250);
})();
;(function pvRepair5UniversalCustomNsAccelerator() {
    "use strict";
    if (window.__pvRepair5V6Installed) return;
    window.__pvRepair5V6Installed = true;

    /* 1. Pause invisible background DAW canvas redraws while NS PLUGINS or Effect FX modal is full-screen open */
    function isFullscreenOverlayOpen() {
        var nsM = document.getElementById("pvNsPluginModal");
        if (nsM && !nsM.classList.contains("hidden")) return true;
        var fxM = document.getElementById("pvFxDashboardModal");
        if (fxM && !fxM.classList.contains("hidden")) return true;
        return false;
    }
    if (typeof dawDrawRuler === "function" && !dawDrawRuler._pvNsPauseWrap) {
        var _origDawDrawRuler = dawDrawRuler;
        dawDrawRuler = function() {
            if (isFullscreenOverlayOpen()) return;
            return _origDawDrawRuler.apply(this, arguments);
        };
        dawDrawRuler._pvNsPauseWrap = true;
    }
    if (typeof dawDrawTopTracks === "function" && !dawDrawTopTracks._pvNsPauseWrap) {
        var _origDawDrawTracks = dawDrawTopTracks;
        dawDrawTopTracks = function() {
            if (isFullscreenOverlayOpen()) return;
            return _origDawDrawTracks.apply(this, arguments);
        };
        dawDrawTopTracks._pvNsPauseWrap = true;
    }

    /* 2. One-Time Loading Dashboard Guard (only show on .nsstudio file upload/install) */
    var allowUploadLoaderUntil = 0;
    document.addEventListener("change", function(ev) {
        var el = ev.target;
        if (el && el.tagName === "INPUT" && el.type === "file" && el.files && el.files.length > 0) {
            var fn = String(el.files[0].name || "").toLowerCase();
            if (fn.indexOf(".nsstudio") !== -1 || el.id === "pvNsStudioFileInput" || el.id === "pvFxInstallFileInput") {
                allowUploadLoaderUntil = Date.now() + 9000;
            }
        }
    }, true);

    function enforceOneTimeLoader() {
        if (Date.now() < allowUploadLoaderUntil) return;
        var nsOv = document.getElementById("pvNsInstallLoaderOverlay");
        if (nsOv && !nsOv.classList.contains("pv-nsld-hidden") && nsOv.getAttribute("data-open-mode") === "1") {
            nsOv.classList.add("pv-nsld-hidden");
            nsOv.removeAttribute("data-open-mode");
        }
    }

    /* 3. Pre-Boot Mobile Audio Accelerator injected into EVERY custom .nsstudio iframe BEFORE execution */
    var PREBOOT_ACCEL_SCRIPT = [
        "<script>(function(){",
        "  try {",
        "    var BProto = (typeof BaseAudioContext !== \"undefined\" && BaseAudioContext.prototype) || (typeof AudioContext !== \"undefined\" && AudioContext.prototype);",
        "    if (BProto && typeof BProto.createScriptProcessor === \"function\" && !BProto.createScriptProcessor._pvAccel) {",
        "      var origCsp = BProto.createScriptProcessor;",
        "      BProto.createScriptProcessor = function(bufSize, inCh, outCh) {",
        "        var req = parseInt(bufSize, 10) || 0;",
        "        var safeBuf = (req > 0 && req >= 4096) ? req : 4096;",
        "        var node = origCsp.call(this, safeBuf, inCh, outCh);",
        "        if (req > 0 && req < safeBuf) {",
        "          try {",
        "            var desc = Object.getOwnPropertyDescriptor(ScriptProcessorNode.prototype, \"onaudioprocess\");",
        "            if (desc && desc.set) {",
        "              var needSlice = false;",
        "              Object.defineProperty(node, \"onaudioprocess\", {",
        "                configurable: true,",
        "                get: function() { return this._pvUserOap || null; },",
        "                set: function(fn) {",
        "                  this._pvUserOap = fn;",
        "                  if (typeof fn !== \"function\") { desc.set.call(this, fn); return; }",
        "                  var selfNode = this;",
        "                  desc.set.call(this, function(ev) {",
        "                    if (!needSlice) {",
        "                      try { fn.call(selfNode, ev); return; }",
        "                      catch (err) { if (err && err.name === \"RangeError\") { needSlice = true; } else { return; } }",
        "                    }",
        "                    try {",
        "                      var inB = ev.inputBuffer, outB = ev.outputBuffer;",
        "                      var total = inB.length, step = req;",
        "                      var nIn = inB.numberOfChannels, nOut = outB.numberOfChannels;",
        "                      for (var off = 0; off < total; off += step) {",
        "                        var subLen = Math.min(step, total - off);",
        "                        var fakeEv = {",
        "                          playbackTime: ev.playbackTime,",
        "                          inputBuffer: { length: subLen, sampleRate: inB.sampleRate, numberOfChannels: nIn, getChannelData: function(c) { return inB.getChannelData(c).subarray(off, off + subLen); } },",
        "                          outputBuffer: { length: subLen, sampleRate: outB.sampleRate, numberOfChannels: nOut, getChannelData: function(c) { return outB.getChannelData(c).subarray(off, off + subLen); } }",
        "                        };",
        "                        fn.call(selfNode, fakeEv);",
        "                      }",
        "                    } catch (_) {}",
        "                  });",
        "                }",
        "              });",
        "            }",
        "          } catch (_) {}",
        "        }",
        "        return node;",
        "      };",
        "      BProto.createScriptProcessor._pvAccel = true;",
        "    }",
        "  } catch (_) {}",
        "})();<\/script>"
    ].join("\n");

    function upgradeCustomNsSrcdoc(rawHtml) {
        var html = String(rawHtml || "");
        if (html.indexOf("var NS_KEY =") === -1 || html.indexOf("BProto.createScriptProcessor._pvAccel") !== -1) {
            return html;
        }
        /* A. Always create custom plugin AudioContexts with smooth playback latencyHint on mobile */
        html = html.replace(
            "var inst = arguments.length ? new OrigAC(arguments[0]) : new OrigAC();",
            "var acOpts = (arguments.length && arguments[0] && typeof arguments[0] === \"object\") ? Object.assign({}, arguments[0], { latencyHint: \"playback\" }) : { latencyHint: \"playback\" }; var inst = new OrigAC(acOpts);"
        );
        /* B. Prevent short reverb IR OfflineAudioContext renders from muting real-time AudioBufferSourceNodes */
        html = html.replace(
            "if (buf && buf.length > 256 && buf.numberOfChannels >= 1) {",
            "if (buf && buf.length >= 44100 && buf.duration >= 2.0 && buf.numberOfChannels >= 1) {"
        );
        /* C. Stop 50x/sec NS_AUDIO_PLAYING postMessage storms on granular plugins */
        html = html.replace(
            "parent.postMessage({ type: 'NS_AUDIO_PLAYING', key: NS_KEY, playing: true }, '*');",
            "if (!window.__nsPostedPlaying) { window.__nsPostedPlaying = true; parent.postMessage({ type: 'NS_AUDIO_PLAYING', key: NS_KEY, playing: true }, '*'); }"
        );
        html = html.replace(
            "parent.postMessage({ type: 'NS_AUDIO_PLAYING', key: NS_KEY, playing: false }, '*');",
            "window.__nsPostedPlaying = false; parent.postMessage({ type: 'NS_AUDIO_PLAYING', key: NS_KEY, playing: false }, '*');"
        );
        /* D. Apply nsForceSyncOffset ONCE on full-track buffer only (never corrupt short granular grains!) */
        html = html.replace(
            "if (nsForceSyncOffset && age >= 0 && age < 1800 && this.buffer && this.buffer.duration > 0.2) {",
            "if (nsForceSyncOffset && age >= 0 && age < 1800 && this.buffer && this.buffer.duration > 1.5 && !(typeof duration === \"number\" && duration < 1.0)) { nsForceSyncOffset = false;"
        );
        /* E. Eliminate the 80ms full-DOM MutationObserver textContent scan that choked mobile CPU */
        html = html.replace(
            "if (document.body) mo.observe(document.body, { childList: true, subtree: true });",
            "origSetTimeout(nsHideInternalStandaloneUI, 320);"
        );
        /* F. Route autoPlayAfterDecode through __NS_BRIDGE__.transport to prevent double-play stop/restart race */
        html = html.replace(
            "nsHandleTransport('play', nsAutoPlayHeadSec);",
            "if (window.__NS_BRIDGE__ && window.__NS_BRIDGE__.transport) window.__NS_BRIDGE__.transport('play', nsAutoPlayHeadSec); else nsHandleTransport('play', nsAutoPlayHeadSec);"
        );
        /* G. Expose nsTrackedAudioCtxs cleanly on __NS_BRIDGE__ for idle suspension & smooth headroom */
        html = html.replace(
            "setVisible: function(v){ nsFrameVisible = Boolean(v); }",
            "setVisible: function(v){ nsFrameVisible = Boolean(v); }, getTrackedContexts: function(){ return nsTrackedAudioCtxs; }, clearPlayingFlag: function(){ window.__nsPostedPlaying = false; }"
        );
        /* H. Inject Pre-Boot ScriptProcessor(>=4096) accelerator right at the top of <head> */
        if (/<head[^>]*>/i.test(html)) {
            html = html.replace(/<head[^>]*>/i, function(m) { return m + "\n" + PREBOOT_ACCEL_SCRIPT; });
        } else {
            html = PREBOOT_ACCEL_SCRIPT + "\n" + html;
        }
        return html;
    }

    try {
        var srcdocDesc = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, "srcdoc");
        if (srcdocDesc && srcdocDesc.set && !srcdocDesc.set._pvNsV6Hooked) {
            var origSrcdocSet = srcdocDesc.set;
            var wrappedSrcdocSet = function(val) {
                var nextVal = (typeof val === "string" && val.indexOf("var NS_KEY =") !== -1) ? upgradeCustomNsSrcdoc(val) : val;
                return origSrcdocSet.call(this, nextVal);
            };
            wrappedSrcdocSet._pvNsV6Hooked = true;
            Object.defineProperty(HTMLIFrameElement.prototype, "srcdoc", {
                configurable: true,
                enumerable: srcdocDesc.enumerable,
                get: srcdocDesc.get,
                set: wrappedSrcdocSet
            });
        }
    } catch (_) {}

    /* 4. Multi-Plugin Headroom & Zero-Hang Coordinator for ALL Custom .nsstudio Plugins */
    function getTrackNsPluginBreakdown(trackId) {
        var builtinCount = 0, customActiveIds = [];
        var tMap = (trackId && typeof pvNsTrackPluginState !== "undefined") ? pvNsTrackPluginState.get(trackId) : null;
        var list = Array.isArray(window.pvNsPlugins) ? window.pvNsPlugins : [];
        if (tMap) {
            for (var i = 0; i < list.length; i++) {
                var def = list[i];
                if (!def || !def.id) continue;
                var st = tMap.get(def.id);
                if (!st || !st.enabled || st.bypassed) continue;
                if (def.isCustomNsStudio) customActiveIds.push(def.id);
                else builtinCount++;
            }
        }
        return { builtinCount: builtinCount, customActiveIds: customActiveIds };
    }

    function patchCustomNsIframeZeroHang(iframe) {
        if (!iframe) return;
        try {
            var win = iframe.contentWindow;
            if (!win || !win.__NS_BRIDGE__ || win.__NS_BRIDGE__._pvV6ZeroHang) return;
            var br = win.__NS_BRIDGE__;
            var origTransport = br.transport;
            var lastPlayWall = 0;
            var lastPlayHead = -1;
            var isCurrentlyLive = false;
            var suspendTimer = null;

            if (typeof br.setVisible === "function") {
                var origSetVis = br.setVisible;
                br.setVisible = function(v) {
                    origSetVis(Boolean(v) || Boolean(isCurrentlyLive));
                };
            }

            br.setHeadroomGain = function(gainVal) {
                try {
                    var g = Math.max(0.0001, Math.min(1.0, Number(gainVal) || 1.0));
                    var ctxList = (typeof br.getTrackedContexts === "function") ? br.getTrackedContexts() : [];
                    for (var i = 0; i < ctxList.length; i++) {
                        var c = ctxList[i];
                        if (c && c.__nsMasterOut && c.__nsMasterOut.gain) {
                            c.__nsMasterOut.gain.cancelScheduledValues(c.currentTime);
                            c.__nsMasterOut.gain.setTargetAtTime(g, c.currentTime, 0.02);
                        }
                    }
                } catch (_) {}
            };

            br.suspendIdleContexts = function() {
                try {
                    var ctxList = (typeof br.getTrackedContexts === "function") ? br.getTrackedContexts() : [];
                    for (var i = 0; i < ctxList.length; i++) {
                        var c = ctxList[i];
                        if (c && c.state === "running") c.suspend().catch(function() {});
                    }
                } catch (_) {}
            };

            br.transport = function(action, ph) {
                clearTimeout(suspendTimer);
                var now = performance.now();
                var head = Math.max(0, Number(ph) || 0);
                if (action === "play") {
                    var estHead = lastPlayHead >= 0 ? (lastPlayHead + (now - lastPlayWall) / 1000) : -10;
                    if (isCurrentlyLive && Math.abs(estHead - head) < 1.5) {
                        if (typeof br.resumeAll === "function") br.resumeAll();
                        if (typeof br.setMasterMute === "function") br.setMasterMute(false);
                        lastPlayWall = now;
                        lastPlayHead = head;
                        return;
                    }
                    isCurrentlyLive = true;
                    lastPlayWall = now;
                    lastPlayHead = head;
                    if (typeof br.setVisible === "function") br.setVisible(true);
                    return origTransport.call(br, "play", head);
                }
                if (action === "stop") {
                    isCurrentlyLive = false;
                    lastPlayHead = -1;
                    if (typeof br.clearPlayingFlag === "function") br.clearPlayingFlag();
                    var res = origTransport.call(br, "stop", head);
                    suspendTimer = setTimeout(function() {
                        if (!isCurrentlyLive) br.suspendIdleContexts();
                    }, 100);
                    return res;
                }
                if (action === "restart") {
                    isCurrentlyLive = true;
                    lastPlayWall = now;
                    lastPlayHead = 0;
                    return origTransport.call(br, "restart", 0);
                }
                return origTransport.call(br, action, head);
            };

            br._pvV6ZeroHang = true;
        } catch (_) {}
    }

    function syncParentAndCustomHeadroom() {
        var reg = (typeof pvGetSelectedRegion === "function") ? pvGetSelectedRegion() : null;
        var tid = reg ? (reg.trackId || reg.id) : null;
        if (!tid) return;
        var brk = getTrackNsPluginBreakdown(tid);
        var customCount = brk.customActiveIds.length;
        var hasBuiltin = brk.builtinCount > 0;
        if (typeof pvTrackAudioChains !== "undefined") {
            var trkEntry = pvTrackAudioChains.get(tid);
            if (trkEntry && trkEntry.trackIn && trkEntry.trackIn.gain) {
                var ctx = trkEntry.ctx || (typeof playAudioCtx !== "undefined" ? playAudioCtx : null);
                var tgtDry = (customCount > 0 && isPlaying) ? (hasBuiltin ? 0.68 : 0.0001) : 1.0;
                try {
                    if (ctx) trkEntry.trackIn.gain.setTargetAtTime(tgtDry, ctx.currentTime, 0.02);
                    else trkEntry.trackIn.gain.value = tgtDry;
                } catch (_) {}
            }
        }
        var frames = document.querySelectorAll("#pvNsPersistentIframeLayer iframe");
        var perFrameGain = customCount > 0 ? Math.min(1.0, 1.0 / Math.sqrt(customCount + (hasBuiltin ? 0.75 : 0))) : 1.0;
        for (var i = 0; i < frames.length; i++) {
            var f = frames[i];
            patchCustomNsIframeZeroHang(f);
            try {
                var w = f.contentWindow;
                if (w && w.__NS_BRIDGE__ && typeof w.__NS_BRIDGE__.setHeadroomGain === "function") {
                    w.__NS_BRIDGE__.setHeadroomGain(perFrameGain);
                }
            } catch (_) {}
        }
    }

    function scanCustomNsIframes() {
        enforceOneTimeLoader();
        var frames = document.querySelectorAll("#pvNsPersistentIframeLayer iframe");
        for (var i = 0; i < frames.length; i++) {
            var f = frames[i];
            if (!f.dataset.pvNsV6LoadHooked) {
                f.dataset.pvNsV6LoadHooked = "1";
                f.addEventListener("load", function() {
                    var selfF = this;
                    setTimeout(function() { patchCustomNsIframeZeroHang(selfF); syncParentAndCustomHeadroom(); }, 35);
                });
            }
            patchCustomNsIframeZeroHang(f);
        }
    }

    window.addEventListener("message", function(ev) {
        if (ev.data && (ev.data.type === "NS_FRAME_READY" || ev.data.type === "NS_AUDIO_PLAYING" || ev.data.type === "NS_AUDIO_DECODED")) {
            setTimeout(function() { scanCustomNsIframes(); syncParentAndCustomHeadroom(); }, 20);
        }
    });
    document.addEventListener("click", function(ev) {
        if (ev.target && ev.target.closest && ev.target.closest("#pvNsPluginModal, #pvFxDashboardModal, #play-btn, #pvNsPlayPauseBtn, #pvNsCancelCloseBtn, #pvFxCloseModalBtn")) {
            setTimeout(function() {
                scanCustomNsIframes();
                syncParentAndCustomHeadroom();
                if (!isFullscreenOverlayOpen() && typeof dawMarkDirty === "function") dawMarkDirty();
            }, 40);
        }
    }, true);

    setInterval(enforceOneTimeLoader, 450);
    setTimeout(scanCustomNsIframes, 200);
})();
            ;(function pvRepair5EffectFxZeroFlashAndSmoothMultiFx() {
                "use strict";
                if (window.__pvRepair5V10Installed) return;
                window.__pvRepair5V10Installed = true;

                function isFxModalOpen() {
                    var fxM = document.getElementById("pvFxDashboardModal");
                    return Boolean(fxM && !fxM.classList.contains("hidden"));
                }
                if (typeof dawDrawRuler === "function" && !dawDrawRuler._pvFxPauseWrap) {
                    var _origRuler = dawDrawRuler;
                    dawDrawRuler = function() {
                        if (isFxModalOpen()) return;
                        return _origRuler.apply(this, arguments);
                    };
                    dawDrawRuler._pvFxPauseWrap = true;
                }
                if (typeof dawDrawTopTracks === "function" && !dawDrawTopTracks._pvFxPauseWrap) {
                    var _origTracks = dawDrawTopTracks;
                    dawDrawTopTracks = function() {
                        if (isFxModalOpen()) return;
                        return _origTracks.apply(this, arguments);
                    };
                    dawDrawTopTracks._pvFxPauseWrap = true;
                }
                if (typeof drawTimeline === "function" && !drawTimeline._pvFxPauseWrap) {
                    var _origTimeline = drawTimeline;
                    drawTimeline = function() {
                        if (isFxModalOpen()) return;
                        return _origTimeline.apply(this, arguments);
                    };
                    drawTimeline._pvFxPauseWrap = true;
                }

                var METALLIC_ONLY_CSS = [
                    ".pv-fx-hw-fader-well {",
                    "    width: 24px !important;",
                    "    min-width: 24px !important;",
                    "    max-width: 24px !important;",
                    "    margin-left: 6px !important;",
                    "    margin-right: 2px !important;",
                    "    flex-shrink: 0 !important;",
                    "    background: transparent !important;",
                    "    border: none !important;",
                    "    box-shadow: none !important;",
                    "    overflow: visible !important;",
                    "    z-index: 20 !important;",
                    "}",
                    ".pv-fx-hw-fader-well::before, .pv-fx-hw-fader-well::after {",
                    "    display: none !important;",
                    "    content: none !important;",
                    "    background: transparent !important;",
                    "}",
                    ".pv-fx-hw-fader-well *:not(.pv-fx-hw-fader-ticks):not(.pv-fx-hw-fader-tick-row):not(.pv-fx-hw-fader-tick):not(.pv-fx-hw-fader-slot):not(.pv-fx-hw-fader-cap):not(.pv-fx-hw-fader-line):not(input) {",
                    "    opacity: 0 !important;",
                    "    background: transparent !important;",
                    "    background-color: transparent !important;",
                    "    background-image: none !important;",
                    "    border-color: transparent !important;",
                    "    box-shadow: none !important;",
                    "    pointer-events: none !important;",
                    "}",
                    ".pv-fx-hw-fader-well input[type=range], .pv-fx-stealth-range, .pv-fx-stealth-range:hover, .pv-fx-stealth-range:active, .pv-fx-stealth-range:focus {",
                    "    opacity: 0 !important;",
                    "    background: transparent !important;",
                    "    background-image: none !important;",
                    "    border: none !important;",
                    "    box-shadow: none !important;",
                    "    outline: none !important;",
                    "    -webkit-appearance: none !important;",
                    "    appearance: none !important;",
                    "}",
                    ".pv-fx-hw-fader-well input[type=range]::-webkit-slider-thumb, .pv-fx-stealth-range::-webkit-slider-thumb {",
                    "    opacity: 0 !important;",
                    "    background: transparent !important;",
                    "    border: none !important;",
                    "    box-shadow: none !important;",
                    "}",
                    ".pv-fx-hw-fader-well input[type=range]::-webkit-slider-runnable-track, .pv-fx-stealth-range::-webkit-slider-runnable-track {",
                    "    opacity: 0 !important;",
                    "    background: transparent !important;",
                    "    border: none !important;",
                    "    box-shadow: none !important;",
                    "}",
                    ".pv-fx-hw-fader-well input[type=range]::-moz-range-thumb, .pv-fx-stealth-range::-moz-range-thumb {",
                    "    opacity: 0 !important;",
                    "    background: transparent !important;",
                    "    border: none !important;",
                    "    box-shadow: none !important;",
                    "}",
                    ".pv-fx-hidden-yellow-bar, .pv-fx-hidden-yellow-bar * {",
                    "    opacity: 0 !important;",
                    "    background: transparent !important;",
                    "    background-image: none !important;",
                    "    border-color: transparent !important;",
                    "    box-shadow: none !important;",
                    "}",
                    ".pv-fx-hw-fader-cap {",
                    "    width: 20px !important;",
                    "    height: 28px !important;",
                    "    z-index: 25 !important;",
                    "}",
                    ".pv-fx-hw-fader-slot { z-index: 22 !important; }",
                    ".pv-fx-hw-fader-ticks { inset: 8px 0px 8px 0px !important; z-index: 21 !important; }",
                    ".pv-fx-hw-fader-tick { width: 4px !important; }",
                    ".pv-fx-no-overlap-row {",
                    "    display: flex !important;",
                    "    align-items: center !important;",
                    "    justify-content: center !important;",
                    "    gap: 6px !important;",
                    "    overflow: visible !important;",
                    "}",
                    ".pv-fx-no-overlap-row svg {",
                    "    max-width: 64px !important;",
                    "    max-height: 64px !important;",
                    "    flex-shrink: 1 !important;",
                    "}"
                ].join("\n");

                function pvFxIframePrebootV10(cssText, isStandaloneSingleFx) {
                    try {
                        var ow = console.warn;
                        console.warn = function() {
                            if (arguments[0] && String(arguments[0]).indexOf("cdn.tailwindcss.com") !== -1) return;
                            return ow.apply(console, arguments);
                        };
                    } catch (_) {}
                    function ensureCss() {
                        try {
                            if (!document.head || document.getElementById("pvFxMetallicOnlyCssV10")) return;
                            var st = document.createElement("style");
                            st.id = "pvFxMetallicOnlyCssV10";
                            st.textContent = cssText;
                            document.head.appendChild(st);
                        } catch (_) {}
                    }
                    function hideStandaloneTransportAndLoaders() {
                        if (!isStandaloneSingleFx || !document.body) return;
                        try {
                            var btns = document.querySelectorAll("button, label");
                            for (var i = 0; i < btns.length; i++) {
                                var el = btns[i];
                                var id = (el.id || "").toLowerCase();
                                var txt = (el.textContent || "").toLowerCase().replace(/\s+/g, " ").trim();
                                if (txt === "live" || txt === "dark" || txt === "light") continue;
                                var isRedundant =
                                    id.indexOf("loadvocal") !== -1 || id.indexOf("importvocal") !== -1 ||
                                    id.indexOf("recordvocal") !== -1 || id.indexOf("recordmic") !== -1 ||
                                    id.indexOf("exportwav") !== -1 || id.indexOf("restoredry") !== -1 ||
                                    id.indexOf("applyefx") !== -1 || id.indexOf("audition") !== -1 ||
                                    txt === "load vocal" || txt === "record mic" || txt === "wav" ||
                                    txt === "restore dry voice" || txt.indexOf("apply efx") === 0 ||
                                    txt.indexOf("upload vocal") !== -1 || txt.indexOf("export wav") !== -1;
                                if (isRedundant) {
                                    el.style.setProperty("display", "none", "important");
                                    var p = el.parentElement;
                                    if (p && p.children.length <= 5 && p.textContent && p.textContent.toLowerCase().indexOf("load a vocal file") !== -1) {
                                        p.style.setProperty("display", "none", "important");
                                    }
                                }
                            }
                            document.querySelectorAll("canvas").forEach(function(cv) {
                                var w = cv.offsetWidth, h = cv.offsetHeight;
                                if (w > 220 && h > 20 && h < 72 && cv.parentElement && cv.parentElement.textContent && cv.parentElement.textContent.toLowerCase().indexOf("load a vocal") !== -1) {
                                    cv.parentElement.style.setProperty("display", "none", "important");
                                }
                            });
                        } catch (_) {}
                    }
                    function isYellowish(str) {
                        var s = String(str || "").toLowerCase();
                        return s.indexOf("250, 204") !== -1 || s.indexOf("234, 179") !== -1 || s.indexOf("245, 158") !== -1 || s.indexOf("172, 142") !== -1 || s.indexOf("facc15") !== -1 || s.indexOf("eab308") !== -1 || s.indexOf("fde047") !== -1 || s.indexOf("ac8e0f") !== -1 || s.indexOf("amber") !== -1 || s.indexOf("yellow") !== -1;
                    }
                    function enforceMetallicNow() {
                        try {
                            ensureCss();
                            if (!document.body) return;
                            if (typeof window.fxBoostFaderThumbsDom === "function") {
                                window.fxBoostFaderThumbsDom();
                            }
                            var ranges = document.querySelectorAll("input[type=range]");
                            for (var r = 0; r < ranges.length; r++) {
                                var rng = ranges[r];
                                var rect = rng.getBoundingClientRect();
                                var inWell = Boolean(rng.closest(".pv-fx-hw-fader-well"));
                                var isVert = (rect.height > rect.width * 1.2 && rect.height >= 40) || rng.getAttribute("orient") === "vertical";
                                if (inWell || isVert) {
                                    rng.classList.add("pv-fx-stealth-range");
                                    var wrap = rng.parentElement;
                                    if (wrap && !wrap.classList.contains("pv-fx-hw-fader-well") && wrap.offsetHeight >= 45 && wrap.offsetWidth <= 48 && typeof window.fxUpgradeOneFader === "function") {
                                        window.fxUpgradeOneFader(wrap);
                                    }
                                }
                            }
                            var wells = document.querySelectorAll(".pv-fx-hw-fader-well");
                            for (var i = 0; i < wells.length; i++) {
                                var w = wells[i];
                                w.style.background = "transparent";
                                w.style.border = "none";
                                w.style.boxShadow = "none";
                                var parent = w.parentElement;
                                if (parent && parent !== document.body) {
                                    if (parent.querySelector("svg")) parent.classList.add("pv-fx-no-overlap-row");
                                    if (parent.offsetWidth <= 46 && parent.offsetHeight >= 50) {
                                        parent.style.background = "transparent";
                                        parent.style.border = "none";
                                        parent.style.boxShadow = "none";
                                    }
                                    var sibs = parent.children;
                                    for (var j = 0; j < sibs.length; j++) {
                                        var sb = sibs[j];
                                        if (sb === w || sb.tagName === "SVG" || sb.querySelector("svg") || sb.tagName === "BUTTON") continue;
                                        var sw = sb.offsetWidth, sh = sb.offsetHeight;
                                        if (sh >= 42 && sw > 0 && sw <= 46 && sh > sw * 1.3) {
                                            sb.classList.add("pv-fx-hidden-yellow-bar");
                                        }
                                    }
                                }
                            }
                            var divs = document.querySelectorAll("div");
                            for (var k = 0; k < divs.length; k++) {
                                var d = divs[k];
                                if (d.classList.contains("pv-fx-hw-fader-well") || d.closest(".pv-fx-hw-fader-well, header, footer")) continue;
                                var dw = d.offsetWidth, dh = d.offsetHeight;
                                if (dh >= 48 && dh <= 240 && dw >= 6 && dw <= 46 && dh > dw * 1.45) {
                                    var stAttr = (d.getAttribute("style") || "") + " " + (d.className || "");
                                    var bg = "";
                                    try { bg = window.getComputedStyle(d).backgroundColor + " " + window.getComputedStyle(d).backgroundImage; } catch (_) {}
                                    if (isYellowish(stAttr) || isYellowish(bg)) {
                                        if (d.parentElement && d.parentElement.querySelector(".pv-fx-hw-fader-well")) {
                                            d.classList.add("pv-fx-hidden-yellow-bar");
                                        } else if (typeof window.fxUpgradeOneFader === "function") {
                                            window.fxUpgradeOneFader(d);
                                        } else {
                                            d.classList.add("pv-fx-hidden-yellow-bar");
                                        }
                                    }
                                }
                            }
                        } catch (_) {}
                    }
                    function wrapRenderDashboardSync() {
                        if (typeof window.renderDashboardView === "function" && !window.renderDashboardView._pvV10SyncWrap) {
                            var origRdv = window.renderDashboardView;
                            window.renderDashboardView = function() {
                                var r = origRdv.apply(this, arguments);
                                enforceMetallicNow();
                                return r;
                            };
                            window.renderDashboardView._pvV10SyncWrap = true;
                        }
                    }
                    window.__pvFxEnforceMetallicNow = enforceMetallicNow;
                    ensureCss();
                    document.addEventListener("DOMContentLoaded", function() {
                        ensureCss(); wrapRenderDashboardSync(); enforceMetallicNow(); hideStandaloneTransportAndLoaders();
                        try {
                            var mo = new MutationObserver(function() { enforceMetallicNow(); });
                            if (document.body) mo.observe(document.body, { childList: true, subtree: true });
                        } catch (_) {}
                    });
                    window.addEventListener("load", function() {
                        ensureCss(); wrapRenderDashboardSync(); enforceMetallicNow(); hideStandaloneTransportAndLoaders();
                        setTimeout(hideStandaloneTransportAndLoaders, 200);
                        ["pointerdown", "pointermove", "pointerup", "touchstart", "touchmove", "input", "change"].forEach(function(evName) {
                            document.addEventListener(evName, function() { enforceMetallicNow(); }, true);
                        });
                    });
                }

                function upgradeEffectFxSrcdoc(rawHtml) {
                    var html = String(rawHtml || "");
                    if (html.indexOf("var FX_KEY=") === -1 || html.indexOf("__pvFxEnforceMetallicNow") !== -1) {
                        return html;
                    }
                    var isStandaloneSingleFx = html.indexOf("modulesConfig") === -1;
                    html = html.replace(
                        "if(typeof renderDashboardView==='function'){renderDashboardView();}",
                        "var _pvUiSig=JSON.stringify([nextList,typeof currentFocusedModuleId!=='undefined'?currentFocusedModuleId:null,actIds]);if(_pvUiSig!==window.__pvLastFxUiSig){window.__pvLastFxUiSig=_pvUiSig;if(typeof renderDashboardView==='function'){renderDashboardView();if(typeof window.__pvFxEnforceMetallicNow==='function')window.__pvFxEnforceMetallicNow();}}"
                    );
                    html = html.replace(
                        "stopAll:fxStopAll};",
                        "stopAll:fxStopAll,setHeadroomGain:function(g){fxGainScale=Math.max(0.05,Math.min(1.5,Number(g)||1));if(!fxMasterMuted)fxMute(false);},isPlayingNow:function(){return !fxMasterMuted;}};"
                    );
                    var prebootTag = "<script>(" + pvFxIframePrebootV10.toString() + ")(" + JSON.stringify(METALLIC_ONLY_CSS) + "," + (isStandaloneSingleFx ? "true" : "false") + ");<" + "/script>";
                    if (/<head[^>]*>/i.test(html)) {
                        html = html.replace(/<head[^>]*>/i, function(m) { return m + "\n" + prebootTag; });
                    } else {
                        html = prebootTag + "\n" + html;
                    }
                    return html;
                }

                try {
                    var fxSrcdocDesc = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, "srcdoc");
                    if (fxSrcdocDesc && fxSrcdocDesc.set && !fxSrcdocDesc.set._pvFxV10Hooked) {
                        var origFxSrcdocSet = fxSrcdocDesc.set;
                        var wrappedFxSrcdocSet = function(val) {
                            var nextVal = (typeof val === "string" && val.indexOf("var FX_KEY=") !== -1) ? upgradeEffectFxSrcdoc(val) : val;
                            return origFxSrcdocSet.call(this, nextVal);
                        };
                        wrappedFxSrcdocSet._pvFxV10Hooked = true;
                        Object.defineProperty(HTMLIFrameElement.prototype, "srcdoc", {
                            configurable: true,
                            enumerable: fxSrcdocDesc.enumerable,
                            get: fxSrcdocDesc.get,
                            set: wrappedFxSrcdocSet
                        });
                    }
                } catch (_) {}

                function balanceActiveFxIframesHeadroom() {
                    var frames = document.querySelectorAll("#pvFxDashboardModal iframe, #pvFxPersistentIframeLayer iframe");
                    var active = [];
                    for (var i = 0; i < frames.length; i++) {
                        try {
                            var br = frames[i].contentWindow && frames[i].contentWindow.__PV_FX_BRIDGE__;
                            if (br && typeof br.isPlayingNow === "function" && br.isPlayingNow()) active.push(br);
                        } catch (_) {}
                    }
                    var gain = active.length > 1 ? (1.0 / Math.sqrt(active.length)) : 1.0;
                    for (var j = 0; j < active.length; j++) {
                        try { if (typeof active[j].setHeadroomGain === "function") active[j].setHeadroomGain(gain); } catch (_) {}
                    }
                }
                window.addEventListener("message", function(ev) {
                    if (ev.data && ev.data.type === "PV_FX_PLAYING") setTimeout(balanceActiveFxIframesHeadroom, 25);
                });
                document.addEventListener("click", function(ev) {
                    if (ev.target && ev.target.closest && ev.target.closest("#pvFxCloseModalBtn, #pvFxDashboardModal")) {
                        setTimeout(function() {
                            balanceActiveFxIframesHeadroom();
                            if (!isFxModalOpen()) {
                                if (typeof dawMarkDirty === "function") dawMarkDirty();
                                if (typeof drawTimeline === "function") drawTimeline();
                            }
                        }, 40);
                    }
                }, true);
            })();
            ;(function pvRepair7HdDawSoundwaveEngine() {
                "use strict";
                if (window.__pvRepair7HdWaveInstalled) return;
                window.__pvRepair7HdWaveInstalled = true;

                var hdPyramidCache = new WeakMap();
                var hdRevealStartMap = new Map();
                var hdPcmPulseEma = 0;
                var hdScratchXs = new Float32Array(2048);
                var hdScratchTopYs = new Float32Array(2048);
                var hdScratchBotYs = new Float32Array(2048);

                function getHdPyramid(data) {
                    var cached = hdPyramidCache.get(data);
                    if (cached && cached.len === data.length) return cached;
                    var len = data.length;
                    var n64 = Math.ceil(len / 64);
                    var min64 = new Float32Array(n64);
                    var max64 = new Float32Array(n64);
                    for (var b = 0; b < n64; b++) {
                        var s0 = b * 64;
                        var s1 = s0 + 64 < len ? s0 + 64 : len;
                        var mn = 1.0, mx = -1.0;
                        for (var i = s0; i < s1; i++) {
                            var v = data[i];
                            if (v < mn) mn = v;
                            if (v > mx) mx = v;
                        }
                        min64[b] = mn;
                        max64[b] = mx;
                    }
                    var n1024 = Math.ceil(n64 / 16);
                    var min1024 = new Float32Array(n1024);
                    var max1024 = new Float32Array(n1024);
                    for (var c = 0; c < n1024; c++) {
                        var b0 = c * 16;
                        var b1 = b0 + 16 < n64 ? b0 + 16 : n64;
                        var mn2 = 1.0, mx2 = -1.0;
                        for (var j = b0; j < b1; j++) {
                            if (min64[j] < mn2) mn2 = min64[j];
                            if (max64[j] > mx2) mx2 = max64[j];
                        }
                        min1024[c] = mn2;
                        max1024[c] = mx2;
                    }
                    var entry = { len: len, min64: min64, max64: max64, n64: n64, min1024: min1024, max1024: max1024, n1024: n1024 };
                    hdPyramidCache.set(data, entry);
                    return entry;
                }

                function queryExactMinMax(data, pyr, sStart, sEnd, outPair) {
                    var len = data.length;
                    if (sStart < 0) sStart = 0;
                    if (sEnd > len) sEnd = len;
                    if (sEnd <= sStart) sEnd = sStart + 1 < len ? sStart + 1 : len;
                    var span = sEnd - sStart;
                    var mn = 1.0, mx = -1.0;
                    if (span <= 128) {
                        for (var i = sStart; i < sEnd; i++) {
                            var v = data[i];
                            if (v < mn) mn = v;
                            if (v > mx) mx = v;
                        }
                    } else if (span < 2048) {
                        var bFirst = (sStart >> 6) + 1;
                        var bLast = sEnd >> 6;
                        var headEnd = bFirst << 6;
                        if (headEnd > sEnd) headEnd = sEnd;
                        for (var i1 = sStart; i1 < headEnd; i1++) {
                            var v1 = data[i1];
                            if (v1 < mn) mn = v1;
                            if (v1 > mx) mx = v1;
                        }
                        for (var b = bFirst; b < bLast && b < pyr.n64; b++) {
                            if (pyr.min64[b] < mn) mn = pyr.min64[b];
                            if (pyr.max64[b] > mx) mx = pyr.max64[b];
                        }
                        var tailStart = bLast << 6;
                        if (tailStart < headEnd) tailStart = headEnd;
                        for (var i2 = tailStart; i2 < sEnd; i2++) {
                            var v2 = data[i2];
                            if (v2 < mn) mn = v2;
                            if (v2 > mx) mx = v2;
                        }
                    } else {
                        var cFirst = (sStart >> 10) + 1;
                        var cLast = sEnd >> 10;
                        var bHeadStart = sStart >> 6;
                        var bHeadEnd = cFirst << 4;
                        if (bHeadEnd > pyr.n64) bHeadEnd = pyr.n64;
                        for (var bh = bHeadStart; bh < bHeadEnd; bh++) {
                            if (pyr.min64[bh] < mn) mn = pyr.min64[bh];
                            if (pyr.max64[bh] > mx) mx = pyr.max64[bh];
                        }
                        for (var c = cFirst; c < cLast && c < pyr.n1024; c++) {
                            if (pyr.min1024[c] < mn) mn = pyr.min1024[c];
                            if (pyr.max1024[c] > mx) mx = pyr.max1024[c];
                        }
                        var bTailStart = cLast << 4;
                        var bTailEnd = (sEnd + 63) >> 6;
                        if (bTailEnd > pyr.n64) bTailEnd = pyr.n64;
                        for (var bt = bTailStart; bt < bTailEnd; bt++) {
                            if (pyr.min64[bt] < mn) mn = pyr.min64[bt];
                            if (pyr.max64[bt] > mx) mx = pyr.max64[bt];
                        }
                    }
                    if (mn > mx) { mn = 0; mx = 0; }
                    outPair[0] = mn;
                    outPair[1] = mx;
                }

                function getRevealProgressForReg(reg) {
                    if (!reg || !reg.id) return 1.0;
                    var now = performance.now();
                    var t0 = hdRevealStartMap.get(reg.id);
                    if (t0 === undefined) {
                        hdRevealStartMap.set(reg.id, now);
                        t0 = now;
                    }
                    var raw = Math.max(0, Math.min(1, (now - t0) / 420));
                    if (raw < 1) {
                        if (typeof dawMarkDirty === "function") dawMarkDirty();
                        requestAnimationFrame(function() {
                            if (typeof dawMarkDirty === "function") dawMarkDirty();
                            if (typeof drawTimeline === "function" && !(typeof pvIsDawOpen === "function" && pvIsDawOpen())) drawTimeline();
                        });
                    }
                    return 1 - Math.pow(1 - raw, 3);
                }

                function getEffectiveLivePulse(reg, data) {
                    if (!isPlaying) { hdPcmPulseEma *= 0.7; return 0; }
                    var p = (typeof voicePulse === "number" && isFinite(voicePulse)) ? voicePulse : 0;
                    if (p < 0.015 && reg && data && data.length > 0 && reg.duration > 0) {
                        var rel = playheadTime - (Number(reg.startTime) || 0);
                        if (rel >= 0 && rel <= reg.duration) {
                            var idx = Math.min(data.length - 1, Math.floor((rel / reg.duration) * data.length));
                            var acc = 0, cnt = 0;
                            for (var k = Math.max(0, idx - 64); k < Math.min(data.length, idx + 64); k += 4) {
                                acc += Math.abs(data[k]); cnt++;
                            }
                            var inst = cnt > 0 ? Math.min(1, (acc / cnt) * 1.45) : 0;
                            hdPcmPulseEma += (inst - hdPcmPulseEma) * 0.28;
                            p = Math.max(p, hdPcmPulseEma);
                        }
                    }
                    return p;
                }

                function renderHdDawWaveform(ctx, data, xStart, clipW, drawStartPx, drawEndPx, midY, halfH, anchorX, colorStyle, reg, useLiveRise) {
                    if (!data || data.length === 0 || drawEndPx < drawStartPx || clipW <= 0) return;
                    var totalSamples = data.length;
                    var samplesPerPixel = totalSamples / Math.max(1, clipW);
                    var reveal = getRevealProgressForReg(reg);
                    var baseHalf = halfH * reveal;
                    var livePulse = useLiveRise ? getEffectiveLivePulse(reg, data) : 0;
                    var hasFadeFn = typeof pvGetVisualAmpMultiplierAtPx === "function";

                    if (samplesPerPixel < 1.15) {
                        ctx.save();
                        ctx.strokeStyle = colorStyle;
                        ctx.fillStyle = colorStyle;
                        ctx.lineWidth = 1.45;
                        ctx.lineJoin = "round";
                        ctx.lineCap = "round";
                        ctx.beginPath();
                        var firstPt = true;
                        for (var px = drawStartPx; px <= drawEndPx; px++) {
                            var sFloat = ((px - xStart) / clipW) * totalSamples;
                            if (sFloat < 0 || sFloat >= totalSamples) continue;
                            var i0 = Math.floor(sFloat);
                            var i1 = i0 + 1 < totalSamples ? i0 + 1 : i0;
                            var frac = sFloat - i0;
                            var val = data[i0] + (data[i1] - data[i0]) * frac;
                            var dyn = 1.0;
                            if (useLiveRise && isPlaying && livePulse > 0.002) {
                                var distPx = Math.abs(px - anchorX);
                                var focusBell = Math.exp(-(distPx * distPx) / (2 * 95 * 95));
                                var phaseRipple = 1 + 0.14 * Math.sin(px * 0.065 - playheadTime * 16);
                                dyn = 1.0 + livePulse * (0.24 + 0.72 * focusBell * phaseRipple);
                            }
                            var pvAmp = (reg && hasFadeFn) ? pvGetVisualAmpMultiplierAtPx(reg, px, xStart, clipW) : 1.0;
                            var y = midY - val * baseHalf * dyn * pvAmp;
                            if (firstPt) { ctx.moveTo(px, y); firstPt = false; }
                            else { ctx.lineTo(px, y); }
                        }
                        ctx.stroke();
                        ctx.restore();
                        return;
                    }

                    var pyr = getHdPyramid(data);
                    var pair = [0, 0];
                    var count = (drawEndPx - drawStartPx) + 1;
                    if (count > hdScratchXs.length) {
                        hdScratchXs = new Float32Array(count + 256);
                        hdScratchTopYs = new Float32Array(count + 256);
                        hdScratchBotYs = new Float32Array(count + 256);
                    }
                    var xs = hdScratchXs;
                    var topYs = hdScratchTopYs;
                    var botYs = hdScratchBotYs;
                    var nPts = 0;

                    for (var px2 = drawStartPx; px2 <= drawEndPx; px2++) {
                        var sStart = Math.max(0, Math.floor(((px2 - xStart) / clipW) * totalSamples));
                        var sEnd = Math.min(totalSamples, Math.max(sStart + 1, Math.ceil(((px2 + 1 - xStart) / clipW) * totalSamples)));
                        queryExactMinMax(data, pyr, sStart, sEnd, pair);
                        var dyn2 = 1.0;
                        if (useLiveRise && isPlaying && livePulse > 0.002) {
                            var dist2 = Math.abs(px2 - anchorX);
                            var bell2 = Math.exp(-(dist2 * dist2) / (2 * 95 * 95));
                            var ripple2 = 1 + 0.14 * Math.sin(px2 * 0.065 - playheadTime * 16);
                            dyn2 = 1.0 + livePulse * (0.24 + 0.72 * bell2 * ripple2);
                        }
                        var pvAmp2 = (reg && hasFadeFn) ? pvGetVisualAmpMultiplierAtPx(reg, px2, xStart, clipW) : 1.0;
                        var localHalf = baseHalf * dyn2 * pvAmp2;
                        var yTop = midY - pair[1] * localHalf;
                        var yBot = midY - pair[0] * localHalf;
                        if (yBot - yTop < 1.1) {
                            var cMid = 0.5 * (yTop + yBot);
                            yTop = cMid - 0.55;
                            yBot = cMid + 0.55;
                        }
                        xs[nPts] = px2;
                        topYs[nPts] = yTop;
                        botYs[nPts] = yBot;
                        nPts++;
                    }

                    if (nPts === 0) return;
                    ctx.fillStyle = colorStyle;
                    ctx.beginPath();
                    ctx.moveTo(xs[0], topYs[0]);
                    for (var t = 1; t < nPts; t++) ctx.lineTo(xs[t], topYs[t]);
                    for (var b = nPts - 1; b >= 0; b--) ctx.lineTo(xs[b], botYs[b]);
                    ctx.closePath();
                    ctx.fill();
                }

                drawRegionBlock = function(reg, anchorX, w, h, isLiveRec) {
                    var pps = getPixelsPerSecond();
                    var xStart = anchorX + (reg.startTime - playheadTime) * pps;
                    var widthPx = Math.max(4, reg.duration * pps);
                    var xEnd = xStart + widthPx;
                    if (xEnd < -10 || xStart > w + 10) return;

                    var isSelected = !isLiveRec && reg.id === selectedRegionId;
                    var isDraggingThis = !isLiveRec && draggingRegionId === reg.id;
                    var topPad = 10, botPad = 10;
                    var boxH = h - topPad - botPad;
                    var midY = h * 0.5;
                    var halfH = boxH * 0.45;

                    if (isDraggingThis) {
                        waveCtx.fillStyle = "rgba(255, 255, 255, 0.10)";
                        waveCtx.fillRect(xStart, 0, widthPx, h);
                    }

                    waveCtx.save();
                    waveCtx.beginPath();
                    waveCtx.roundRect(xStart, topPad, widthPx, boxH, 8);
                    var pvTrackCol = isLiveRec ? "#ef4444" : (reg.color || "#ef4444");
                    waveCtx.fillStyle = isLiveRec ? "rgba(239, 68, 68, 0.24)" : (pvTrackCol + "22");
                    waveCtx.fill();
                    waveCtx.lineWidth = isSelected || isLiveRec ? 2.2 : 1.2;
                    waveCtx.strokeStyle = isLiveRec ? "#ef4444" : (isSelected ? "#ffffff" : pvTrackCol);
                    waveCtx.stroke();
                    waveCtx.clip();

                    waveCtx.strokeStyle = isLiveRec ? "rgba(239, 68, 68, 0.36)" : (pvTrackCol + "55");
                    waveCtx.lineWidth = 1;
                    waveCtx.beginPath();
                    waveCtx.moveTo(xStart, Math.round(midY) + 0.5);
                    waveCtx.lineTo(xEnd, Math.round(midY) + 0.5);
                    waveCtx.stroke();

                    var drawStartPx = Math.max(0, Math.floor(xStart));
                    var drawEndPx = Math.min(w, Math.ceil(xEnd));

                    if (isLiveRec && reg.liveMinPeaks && reg.liveMinPeaks.length > 0) {
                        var count = reg.liveMinPeaks.length;
                        var topPts = [], botPts = [];
                        for (var px = drawStartPx; px <= drawEndPx; px++) {
                            var tNorm = Math.max(0, Math.min(1, (px - xStart) / Math.max(1, widthPx)));
                            var idx0 = Math.min(count - 1, Math.floor(tNorm * count));
                            var idx1 = Math.min(count, Math.max(idx0 + 1, Math.ceil(((px + 1 - xStart) / Math.max(1, widthPx)) * count)));
                            var mn = 0, mx = 0;
                            for (var i = idx0; i < idx1; i++) {
                                if (reg.liveMinPeaks[i] < mn) mn = reg.liveMinPeaks[i];
                                if (reg.liveMaxPeaks[i] > mx) mx = reg.liveMaxPeaks[i];
                            }
                            topPts.push({ x: px, y: midY - mx * halfH });
                            botPts.push({ x: px, y: midY - mn * halfH });
                        }
                        if (topPts.length > 0) {
                            waveCtx.fillStyle = "#ef4444";
                            waveCtx.beginPath();
                            waveCtx.moveTo(topPts[0].x, topPts[0].y);
                            for (var a = 1; a < topPts.length; a++) waveCtx.lineTo(topPts[a].x, topPts[a].y);
                            for (var b = botPts.length - 1; b >= 0; b--) waveCtx.lineTo(botPts[b].x, botPts[b].y);
                            waveCtx.closePath();
                            waveCtx.fill();
                        }
                    } else {
                        var srcData = (reg.visualPcm && reg.visualPcm.length > 0) ? reg.visualPcm : reg.pcmData;
                        renderHdDawWaveform(waveCtx, srcData, xStart, widthPx, drawStartPx, drawEndPx, midY, halfH, anchorX, pvTrackCol, reg, true);
                    }

                    if (widthPx > 36) {
                        waveCtx.fillStyle = "rgba(11, 14, 23, 0.8)";
                        waveCtx.fillRect(xStart + 6, topPad + 5, Math.min(widthPx - 12, 58), 16);
                        waveCtx.fillStyle = "#fde047";
                        waveCtx.font = "700 10px Inter, sans-serif";
                        waveCtx.fillText(reg.label || "Take", xStart + 10, topPad + 16);
                    }

                    waveCtx.restore();

                    if (isSelected && widthPx >= 12) {
                        waveCtx.fillStyle = "#ffffff";
                        waveCtx.beginPath();
                        waveCtx.arc(xStart, midY, 5.5, 0, Math.PI * 2);
                        waveCtx.arc(xEnd, midY, 5.5, 0, Math.PI * 2);
                        waveCtx.fill();
                    }
                };

                dawDrawRegionClip = function(ctx, reg, colorHex, yTop, clipH, isSelected, isLiveRec, isBottomStage) {
                    if (reg.isEmptyTrack && !isLiveRec) return;
                    var w = ctx.canvas.clientWidth;
                    var rStart = Math.max(0, Number(reg.startTime) || 0);
                    var rDur = Math.max(0.05, Number(reg.duration) || 0);
                    var reps = isLiveRec ? 1 : Math.max(1, Math.min(16, parseInt(reg.loopCount, 10) || 1));
                    var col = isLiveRec ? "#ef4444" : (colorHex || "#ef4444");
                    var midY = yTop + clipH * 0.5;
                    var halfH = clipH * 0.45;
                    var anchorX = dawState.playheadScreenX;

                    for (var rep = 0; rep < reps; rep++) {
                        var segStart = rStart + rep * rDur;
                        var x1 = dawTimeToScreenX(segStart);
                        var x2 = dawTimeToScreenX(segStart + rDur);
                        if (x2 < -10 || x1 > w + 10) continue;

                        var clipW = Math.max(4, x2 - x1);
                        var drawStartPx = Math.max(0, Math.floor(x1));
                        var drawEndPx = Math.min(w, Math.ceil(x2));

                        ctx.save();
                        ctx.beginPath();
                        if (typeof ctx.roundRect === "function") ctx.roundRect(x1, yTop, clipW, clipH, isBottomStage ? 8 : 6);
                        else ctx.rect(x1, yTop, clipW, clipH);

                        ctx.fillStyle = isLiveRec
                            ? "rgba(239, 68, 68, 0.24)"
                            : (isBottomStage ? "rgba(239, 68, 68, 0.16)" : (rep === 0 ? (col + "22") : (col + "16")));
                        ctx.fill();
                        ctx.lineWidth = isSelected || isLiveRec ? (isBottomStage ? 2.2 : 1.8) : 1.2;
                        ctx.strokeStyle = isLiveRec ? "#ef4444" : (isSelected ? "#ffffff" : (isBottomStage ? "#ac8e0f" : col));
                        ctx.stroke();
                        ctx.clip();

                        ctx.strokeStyle = isBottomStage ? "rgba(239, 68, 68, 0.36)" : "rgba(255, 255, 255, 0.16)";
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(x1, Math.round(midY) + 0.5);
                        ctx.lineTo(x2, Math.round(midY) + 0.5);
                        ctx.stroke();

                        if (isLiveRec && reg.liveMinPeaks && reg.liveMinPeaks.length > 0) {
                            var cnt = reg.liveMinPeaks.length;
                            var topPts = [], botPts = [];
                            for (var px = drawStartPx; px <= drawEndPx; px++) {
                                var tn = Math.max(0, Math.min(1, (px - x1) / Math.max(1, clipW)));
                                var i0 = Math.min(cnt - 1, Math.floor(tn * cnt));
                                var i1 = Math.min(cnt, Math.max(i0 + 1, Math.ceil(((px + 1 - x1) / Math.max(1, clipW)) * cnt)));
                                var mn = 0, mx = 0;
                                for (var k = i0; k < i1; k++) {
                                    if (reg.liveMinPeaks[k] < mn) mn = reg.liveMinPeaks[k];
                                    if (reg.liveMaxPeaks[k] > mx) mx = reg.liveMaxPeaks[k];
                                }
                                topPts.push({ x: px, y: midY - mx * halfH });
                                botPts.push({ x: px, y: midY - mn * halfH });
                            }
                            if (topPts.length > 0) {
                                ctx.fillStyle = "#ef4444";
                                ctx.beginPath();
                                ctx.moveTo(topPts[0].x, topPts[0].y);
                                for (var a = 1; a < topPts.length; a++) ctx.lineTo(topPts[a].x, topPts[a].y);
                                for (var b = botPts.length - 1; b >= 0; b--) ctx.lineTo(botPts[b].x, botPts[b].y);
                                ctx.closePath();
                                ctx.fill();
                            }
                        } else {
                            var srcData = (reg.visualPcm && reg.visualPcm.length > 0) ? reg.visualPcm : reg.pcmData;
                            var waveCol = isBottomStage ? "#ef4444" : col;
                            renderHdDawWaveform(ctx, srcData, x1, clipW, drawStartPx, drawEndPx, midY, halfH, anchorX, waveCol, reg, true);
                        }

                        if (isBottomStage && clipW > 36) {
                            ctx.fillStyle = "rgba(11, 14, 23, 0.8)";
                            ctx.fillRect(x1 + 6, yTop + 5, Math.min(clipW - 12, 64), 16);
                            ctx.fillStyle = "#fde047";
                            ctx.font = "700 10px Inter, sans-serif";
                            ctx.fillText(reg.label || "Take", x1 + 10, yTop + 16);
                        }

                        ctx.restore();

                        if (isBottomStage && isSelected && clipW >= 12) {
                            ctx.fillStyle = "#ffffff";
                            ctx.beginPath();
                            ctx.arc(x1, midY, 5.5, 0, Math.PI * 2);
                            ctx.arc(x2, midY, 5.5, 0, Math.PI * 2);
                            ctx.fill();
                        }
                    }
                };

                if (typeof drawVcWaveformPreview === "function") {
                    drawVcWaveformPreview = function() {
                        if (!vcWaveformCanvas) return;
                        var rect = vcWaveformCanvas.getBoundingClientRect();
                        var w = Math.max(200, Math.floor(rect.width || 360));
                        var h = Math.max(48, Math.floor(rect.height || 64));
                        var dpr = Math.min(window.devicePixelRatio || 1, 2);
                        if (vcWaveformCanvas.width !== w * dpr || vcWaveformCanvas.height !== h * dpr) {
                            vcWaveformCanvas.width = w * dpr;
                            vcWaveformCanvas.height = h * dpr;
                        }
                        var vCtx = vcWaveformCanvas.getContext("2d");
                        vCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
                        vCtx.clearRect(0, 0, w, h);
                        var midY = h * 0.5;
                        vCtx.strokeStyle = "rgba(148, 163, 184, 0.22)";
                        vCtx.lineWidth = 1;
                        vCtx.beginPath();
                        vCtx.moveTo(0, Math.round(midY) + 0.5);
                        vCtx.lineTo(w, Math.round(midY) + 0.5);
                        vCtx.stroke();
                        var reg = (typeof getActiveVoiceCleanerRegion === "function") ? getActiveVoiceCleanerRegion() : null;
                        if (!reg || !reg.pcmData || reg.pcmData.length < 32) {
                            if (vcTrackNameLbl) vcTrackNameLbl.textContent = "No audio loaded yet (Record or Load Audio)";
                            if (vcDownloadWavBtn) vcDownloadWavBtn.disabled = true;
                            vCtx.fillStyle = "rgba(148, 163, 184, 0.55)";
                            vCtx.font = "600 11px Inter, sans-serif";
                            vCtx.textAlign = "center";
                            vCtx.textBaseline = "middle";
                            vCtx.fillText("Record a take or click \"Load Audio\" to inspect and clean", w / 2, midY);
                            return;
                        }
                        if (vcTrackNameLbl) vcTrackNameLbl.textContent = (reg.label || "Vocal Take") + " (" + (Number(reg.duration) || 0).toFixed(1) + "s)" + (reg.isVoiceCleaned ? " • Cleaned" : "");
                        if (vcDownloadWavBtn) vcDownloadWavBtn.disabled = false;
                        var src = (reg.visualPcm && reg.visualPcm.length > 0) ? reg.visualPcm : reg.pcmData;
                        renderHdDawWaveform(vCtx, src, 0, w, 0, w - 1, midY, h * 0.44, w * 0.5, "#10b981", null, false);
                    };
                }

                if (typeof dawMarkDirty === "function") dawMarkDirty();
                if (typeof drawTimeline === "function") drawTimeline();
            })();
            ;(function pvRepair12VoiceCleanerAndNsLimiterRealWave() {
                "use strict";
                if (window.__pvRepair12Installed) return;
                window.__pvRepair12Installed = true;

                /* === PART A: REPAIRED PRO VOICE CLEANER DSP (SKIPS PURE SILENCE FOR NOISE PROFILE + HARMONIC VOICE GUARD) === */
                if (typeof runBandLabVoiceCleanerOnPcm === "function") {
                    runBandLabVoiceCleanerOnPcm = function(inputPcm, sr, opts) {
                        opts = opts || {};
                        var len = inputPcm ? inputPcm.length : 0;
                        if (!inputPcm || len < 512) return { pcm: new Float32Array(inputPcm || 0), breathsRemoved: 0, noiseFloorDb: -90 };
                        var noiseStrength = Math.max(0, Math.min(1, (opts.noisePct !== undefined ? opts.noisePct : 85) / 100));
                        var edisonThreshDb = opts.edisonThreshDb !== undefined ? opts.edisonThreshDb : -36;
                        var gateThreshDb = opts.gateThreshDb !== undefined ? opts.gateThreshDb : -40;
                        var gateReleaseSec = Math.max(0.015, Math.min(0.35, (opts.gateReleaseMs !== undefined ? opts.gateReleaseMs : 85) / 1000));
                        var breathMode = opts.breathMode || "remove_all";
                        var breathStrength = breathMode === "keep" ? 0 : Math.max(0, Math.min(1, (opts.breathDepthPct !== undefined ? opts.breathDepthPct : 100) / 100));
                        var roomClean = Math.max(0, Math.min(1, (opts.roomCleanPct !== undefined ? opts.roomCleanPct : 65) / 100));
                        var hpCutoff = Math.max(40, Math.min(180, opts.hpFreqHz !== undefined ? opts.hpFreqHz : 85));

                        var hpOut = new Float32Array(len);
                        var rc = 1.0 / (2.0 * Math.PI * hpCutoff);
                        var hpAlpha = rc / (rc + (1.0 / sr));
                        var fwd = new Float32Array(len);
                        var prevX = inputPcm[0], prevY = 0;
                        for (var i = 0; i < len; i++) {
                            var y = hpAlpha * (prevY + inputPcm[i] - prevX);
                            fwd[i] = y; prevX = inputPcm[i]; prevY = y;
                        }
                        prevX = fwd[len - 1]; prevY = 0;
                        for (var i2 = len - 1; i2 >= 0; i2--) {
                            var y2 = hpAlpha * (prevY + fwd[i2] - prevX);
                            hpOut[i2] = y2; prevX = fwd[i2]; prevY = y2;
                        }

                        var N = 512, hop = 128, halfN = (N >> 1) + 1;
                        var hann = new Float32Array(N);
                        for (var w = 0; w < N; w++) hann[w] = 0.5 * (1 - Math.cos(2 * Math.PI * w / N));
                        var numSpecFrames = Math.max(1, Math.floor((len - N) / hop) + 1);
                        var frameEnergies = new Float32Array(numSpecFrames);
                        var nonSilentIdx = [];
                        for (var f = 0; f < numSpecFrames; f++) {
                            var s0 = f * hop, e = 0;
                            for (var k = 0; k < N; k += 4) { var v = hpOut[s0 + k]; e += v * v; }
                            var rms2 = e / (N / 4);
                            frameEnergies[f] = rms2;
                            if (rms2 > 1e-8) nonSilentIdx.push(f);
                        }
                        var re = new Float32Array(N), im = new Float32Array(N);
                        var noiseProfile = new Float32Array(halfN);
                        var edisonSens = Math.max(0.75, Math.min(3.4, Math.pow(10, (edisonThreshDb + 36) / 28)));
                        if (opts.acquiredNoiseProfile && opts.acquiredNoiseProfile.length === halfN) {
                            for (var b = 0; b < halfN; b++) noiseProfile[b] = opts.acquiredNoiseProfile[b] * (1.2 + noiseStrength * 1.45) * edisonSens;
                        } else {
                            var cand = nonSilentIdx.length >= 6 ? nonSilentIdx : Array.from({ length: numSpecFrames }, function(_, ix) { return ix; });
                            cand.sort(function(a, b) { return frameEnergies[a] - frameEnergies[b]; });
                            var nCnt = Math.max(3, Math.min(90, Math.floor(cand.length * 0.24)));
                            for (var nf = 0; nf < nCnt; nf++) {
                                var ns0 = cand[nf] * hop;
                                for (var m = 0; m < N; m++) { re[m] = hpOut[ns0 + m] * hann[m]; im[m] = 0; }
                                vcRadix2FFT(re, im, false);
                                for (var bk = 0; bk < halfN; bk++) noiseProfile[bk] += Math.hypot(re[bk], im[bk]);
                            }
                            for (var bk2 = 0; bk2 < halfN; bk2++) noiseProfile[bk2] = (noiseProfile[bk2] / nCnt) * (1.2 + noiseStrength * 1.45) * edisonSens;
                        }

                        var out = new Float32Array(len);
                        var normBuf = new Float32Array(len);
                        if (noiseStrength > 0.02 && numSpecFrames >= 3) {
                            var prevGain = new Float32Array(halfN);
                            prevGain.fill(1.0);
                            var minSpecGain = Math.max(0.008, 1.0 - noiseStrength * 0.985);
                            var overSub = 1.15 + noiseStrength * 1.85 + roomClean * 0.45;
                            for (var sf = 0; sf < numSpecFrames; sf++) {
                                var ss0 = sf * hop;
                                for (var sm = 0; sm < N; sm++) { re[sm] = hpOut[ss0 + sm] * hann[sm]; im[sm] = 0; }
                                vcRadix2FFT(re, im, false);
                                for (var sk = 0; sk < halfN; sk++) {
                                    var mag = Math.hypot(re[sk], im[sk]) + 1e-9;
                                    var snrR = (noiseProfile[sk] * overSub) / mag;
                                    var rawG = Math.max(minSpecGain, 1.0 - Math.min(1.0, snrR * snrR));
                                    var smG = 0.58 * prevGain[sk] + 0.42 * rawG;
                                    prevGain[sk] = smG;
                                    re[sk] *= smG; im[sk] *= smG;
                                    if (sk > 0 && sk < (N >> 1)) { re[N - sk] = re[sk]; im[N - sk] = -im[sk]; }
                                }
                                vcRadix2FFT(re, im, true);
                                for (var si = 0; si < N && (ss0 + si) < len; si++) {
                                    var hw = hann[si];
                                    out[ss0 + si] += re[si] * hw;
                                    normBuf[ss0 + si] += hw * hw;
                                }
                            }
                            for (var oi = 0; oi < len; oi++) out[oi] = normBuf[oi] > 1e-5 ? (out[oi] / normBuf[oi]) : hpOut[oi];
                        } else {
                            out.set(hpOut);
                        }

                        var frameLen = Math.max(256, Math.round(sr * 0.015));
                        var numFrames = Math.ceil(len / frameLen);
                        var frameRms = new Float32Array(numFrames);
                        var frameZcr = new Float32Array(numFrames);
                        var frameVoiced = new Uint8Array(numFrames);
                        var sortedRms = [];
                        var peakRms = 0;
                        var minLag = Math.max(20, Math.floor(sr / 540));
                        var maxLag = Math.min(frameLen - 2, Math.ceil(sr / 75));
                        var lpAlpha = Math.exp(-2 * Math.PI * 950 / sr);
                        for (var gf = 0; gf < numFrames; gf++) {
                            var gs0 = gf * frameLen, gs1 = Math.min(len, gs0 + frameLen), fl = gs1 - gs0;
                            if (fl < 32) continue;
                            var sumSq = 0, lowSq = 0, hiSq = 0, zc = 0, lpV = 0;
                            for (var gi = gs0; gi < gs1; gi++) {
                                var gv = out[gi];
                                sumSq += gv * gv;
                                lpV = lpAlpha * lpV + (1 - lpAlpha) * gv;
                                var hv = gv - lpV;
                                lowSq += lpV * lpV; hiSq += hv * hv;
                                if (gi > gs0 && ((gv >= 0) !== (out[gi - 1] >= 0))) zc++;
                            }
                            var rms = Math.sqrt(sumSq / fl);
                            var zcr = zc / fl;
                            var lowRatio = lowSq / Math.max(1e-9, lowSq + hiSq);
                            frameRms[gf] = rms; frameZcr[gf] = zcr;
                            if (rms > peakRms) peakRms = rms;
                            if (rms > 0.0004) sortedRms.push(rms);
                            var isVoice = false;
                            if (rms > Math.max(0.006, peakRms * 0.03) && zcr < 0.21 && lowRatio > 0.34 && fl > maxLag + 8) {
                                var bestCorr = 0;
                                for (var lag = minLag; lag <= maxLag; lag += 3) {
                                    var num = 0, d1 = 0, d2 = 0;
                                    for (var j = 0; j < fl - lag; j += 2) {
                                        var a = out[gs0 + j], bb = out[gs0 + j + lag];
                                        num += a * bb; d1 += a * a; d2 += bb * bb;
                                    }
                                    var den = Math.sqrt(d1 * d2);
                                    if (den > 1e-8) { var c = num / den; if (c > bestCorr) bestCorr = c; }
                                }
                                if (bestCorr > 0.54) isVoice = true;
                            }
                            frameVoiced[gf] = isVoice ? 1 : 0;
                        }
                        sortedRms.sort(function(a, b) { return a - b; });
                        var noiseFloor = sortedRms.length > 0 ? sortedRms[Math.floor(sortedRms.length * 0.18)] : 0.002;
                        var userGateLin = Math.pow(10, gateThreshDb / 20);
                        var edisonGateLin = Math.pow(10, edisonThreshDb / 20) * (0.4 + 0.6 * noiseStrength);
                        var gateThresh = Math.max(userGateLin, edisonGateLin, noiseFloor * (2.0 + noiseStrength * 2.5));
                        var frameGainTarget = new Float32Array(numFrames);
                        frameGainTarget.fill(1.0);
                        for (var tf = 0; tf < numFrames; tf++) {
                            var trms = frameRms[tf];
                            if (!frameVoiced[tf] && trms < gateThresh) {
                                var rr = Math.max(0, trms / Math.max(1e-6, gateThresh));
                                var floorG = Math.max(0.0003, 1.0 - noiseStrength * 0.9995);
                                frameGainTarget[tf] = Math.max(floorG, Math.min(1.0, Math.pow(rr, 2.4 + noiseStrength * 3.0)));
                            } else if (!frameVoiced[tf] && roomClean > 0.1 && trms < gateThresh * 1.8) {
                                frameGainTarget[tf] = Math.max(0.10, 1.0 - roomClean * 0.78);
                            }
                        }
                        var breathsRemoved = 0;
                        if (breathStrength > 0.01) {
                            var minBF = Math.max(2, Math.round(0.045 / 0.015));
                            var maxBF = Math.round(1.50 / 0.015);
                            var bMaxRms = peakRms * 0.52;
                            var bMinRms = Math.max(noiseFloor * 0.7, peakRms * 0.006);
                            var bf = 0;
                            while (bf < numFrames) {
                                if (!frameVoiced[bf] && frameRms[bf] >= bMinRms && frameRms[bf] <= bMaxRms && frameZcr[bf] >= 0.055) {
                                    var endF = bf;
                                    while (endF < numFrames && !frameVoiced[endF] && frameRms[endF] <= bMaxRms && frameZcr[endF] >= 0.048) endF++;
                                    var sLen = endF - bf;
                                    if (sLen >= minBF && sLen <= maxBF) {
                                        breathsRemoved++;
                                        var bg = breathMode === "soften" ? Math.max(0.14, 1.0 - breathStrength * 0.82) : Math.max(0.0003, 1.0 - breathStrength * 0.9995);
                                        for (var bk3 = bf; bk3 < endF; bk3++) frameGainTarget[bk3] = Math.min(frameGainTarget[bk3], bg);
                                    }
                                    bf = endF;
                                } else bf++;
                            }
                        }
                        for (var vf = 1; vf < numFrames - 1; vf++) {
                            if (frameVoiced[vf]) {
                                frameGainTarget[vf] = 1.0;
                                if (frameGainTarget[vf - 1] < 0.78) frameGainTarget[vf - 1] = 0.78;
                                if (frameGainTarget[vf + 1] < 0.78) frameGainTarget[vf + 1] = 0.78;
                            }
                        }
                        var atkC = Math.exp(-1.0 / (sr * 0.005));
                        var relC = Math.exp(-1.0 / (sr * gateReleaseSec));
                        var envG = frameGainTarget[0] !== undefined ? frameGainTarget[0] : 1.0;
                        for (var pi = 0; pi < len; pi++) {
                            var fi = Math.min(numFrames - 1, Math.floor(pi / frameLen));
                            var tg = frameGainTarget[fi];
                            envG = tg > envG ? (atkC * envG + (1 - atkC) * tg) : (relC * envG + (1 - relC) * tg);
                            out[pi] = Math.max(-0.96, Math.min(0.96, out[pi] * envG));
                        }
                        var nfDb = Math.round(20 * Math.log10(Math.max(1e-5, noiseFloor)));
                        return { pcm: out, breathsRemoved: breathsRemoved, noiseFloorDb: nfDb };
                    };
                }

                /* === PART B: PRO VOICE CLEANER 4-PIECE FULL-SCREEN LOADING DASHBOARD + DONE === */
                var cleanBtn = document.getElementById("vcApplyCleanBtn");
                if (cleanBtn && !cleanBtn._pvLoaderWrapped) {
                    var freshCleanBtn = cleanBtn.cloneNode(true);
                    cleanBtn.parentNode.replaceChild(freshCleanBtn, cleanBtn);
                    freshCleanBtn._pvLoaderWrapped = true;
                    freshCleanBtn.addEventListener("click", function(ev) {
                        ev.preventDefault();
                        ev.stopPropagation();
                        var reg = (typeof getActiveVoiceCleanerRegion === "function") ? getActiveVoiceCleanerRegion() : null;
                        if (!reg || !reg.pcmData || reg.pcmData.length < 512) {
                            if (typeof showToast === "function") showToast("Record or load a vocal audio file first to use Voice Cleaner.");
                            return;
                        }
                        if (typeof fxShowFullStatusOverlay === "function") {
                            fxShowFullStatusOverlay({
                                mode: "loading",
                                title: "CLEANING VOCAL TRACK",
                                subtitle: "Running Edison Denoise, Limiter Gate & Breath Removal..."
                            });
                            setTimeout(function() {
                                try { if (typeof applyVoiceCleanerToActiveTrack === "function") applyVoiceCleanerToActiveTrack(); } catch (_) {}
                                fxShowFullStatusOverlay({
                                    mode: "ready",
                                    title: "VOCAL CLEANED",
                                    subtitle: (reg.label || "Vocal Track") + " is cleaned and ready.",
                                    doneLabel: "DONE",
                                    onDone: function() {
                                        if (typeof drawVcWaveformPreview === "function") drawVcWaveformPreview();
                                        if (typeof dawMarkDirty === "function") dawMarkDirty();
                                        if (typeof drawTimeline === "function") drawTimeline();
                                    }
                                });
                            }, 180);
                        } else if (typeof applyVoiceCleanerToActiveTrack === "function") {
                            applyVoiceCleanerToActiveTrack();
                        }
                    });
                }

                /* === PART C: NS LIMITER BALANCED AUTO-LEVELING + REAL ACTIVE TRACK SOUNDWAVE === */
                if (typeof updateFruityLimiterDerivedParams === "function") {
                    updateFruityLimiterDerivedParams = function(source) {
                        source = source || "master";
                        if (source === "master") {
                            fruityLimiter.loudPct = fruityLimiter.masterPct;
                            fruityLimiter.quietPct = fruityLimiter.masterPct;
                        } else {
                            fruityLimiter.masterPct = Math.round((fruityLimiter.loudPct + fruityLimiter.quietPct) * 0.5);
                        }
                        var lNorm = fruityLimiter.loudPct / 100;
                        var qNorm = fruityLimiter.quietPct / 100;
                        fruityLimiter.thresDb = +(-lNorm * 24.0).toFixed(1);
                        fruityLimiter.ratio = +(1.0 + lNorm * 5.0).toFixed(1);
                        fruityLimiter.kneePct = Math.round(lNorm * 45);
                        fruityLimiter.gainDb = +(qNorm * 18.0).toFixed(1);
                        fruityLimiter.ceilDb = +(-0.3 - lNorm * 0.9).toFixed(1);
                        fruityLimiter.satPct = Math.round(qNorm * 22);
                        fruityLimiter.attMs = +(5.0 - lNorm * 3.0).toFixed(1);
                        fruityLimiter.relMs = Math.round(120 - lNorm * 40);
                        fruityLimiter.aheadMs = +(2.0 + lNorm * 1.5).toFixed(1);
                        if (flLimMasterAmountSlider) flLimMasterAmountSlider.value = String(fruityLimiter.masterPct);
                        if (flLimMasterAmountLbl) flLimMasterAmountLbl.textContent = fruityLimiter.masterPct + "%";
                        if (flLimLoudSlider) flLimLoudSlider.value = String(fruityLimiter.loudPct);
                        if (flLimLoudLbl) flLimLoudLbl.textContent = fruityLimiter.loudPct + "%";
                        if (flLimQuietSlider) flLimQuietSlider.value = String(fruityLimiter.quietPct);
                        if (flLimQuietLbl) flLimQuietLbl.textContent = fruityLimiter.quietPct + "%";
                        if (flLimThresReadout) flLimThresReadout.textContent = "THRES: " + fruityLimiter.thresDb.toFixed(1) + " dB";
                        if (flLimRatioReadout) flLimRatioReadout.textContent = "RATIO: " + fruityLimiter.ratio.toFixed(1) + ":1";
                        if (flLimKneeReadout) flLimKneeReadout.textContent = "KNEE: " + fruityLimiter.kneePct + "%";
                        if (flLimGainReadout) flLimGainReadout.textContent = "GAIN: +" + fruityLimiter.gainDb.toFixed(1) + " dB";
                        if (flLimCeilReadout) flLimCeilReadout.textContent = "CEIL: " + fruityLimiter.ceilDb.toFixed(1) + " dB";
                        if (flLimSatReadout) flLimSatReadout.textContent = "SAT: " + fruityLimiter.satPct + "%";
                        if (flLimAttReadout) flLimAttReadout.textContent = "ATT: " + fruityLimiter.attMs.toFixed(1) + " ms";
                        if (flLimRelReadout) flLimRelReadout.textContent = "REL: " + fruityLimiter.relMs + " ms";
                        if (flLimAheadReadout) flLimAheadReadout.textContent = "AHEAD: " + fruityLimiter.aheadMs.toFixed(1) + " ms";
                        if (flLimMasterToggle) flLimMasterToggle.checked = fruityLimiter.on;
                        if (fruityLimiterBadge) {
                            fruityLimiterBadge.textContent = fruityLimiter.on ? (fruityLimiter.masterPct + "%") : "OFF";
                            fruityLimiterBadge.className = fruityLimiter.on ? "text-[9px] font-mono px-1 rounded bg-[#ac8e0f] text-white font-bold" : "text-[9px] font-mono px-1 rounded bg-slate-800 text-slate-400";
                        }
                        if (typeof drawFruityLimiterGraph === "function") drawFruityLimiterGraph();
                        if (typeof updateLatencySvgAndReadout === "function") updateLatencySvgAndReadout();
                        if (typeof syncAllActiveDspChains === "function") syncAllActiveDspChains();
                    };
                }

                function getLimiterTargetRegion() {
                    if (typeof timelineRegions === "undefined" || !timelineRegions.length) return null;
                    var sel = timelineRegions.find(function(r) { return r && r.id === selectedRegionId && r.pcmData && r.pcmData.length > 64; });
                    if (sel) return sel;
                    for (var i = timelineRegions.length - 1; i >= 0; i--) {
                        if (timelineRegions[i] && timelineRegions[i].pcmData && timelineRegions[i].pcmData.length > 64) return timelineRegions[i];
                    }
                    return null;
                }

                if (typeof drawFruityLimiterGraph === "function") {
                    drawFruityLimiterGraph = function() {
                        if (!flLimGraphCanvas) return;
                        var rect = flLimGraphCanvas.getBoundingClientRect();
                        var w = Math.max(240, Math.floor(rect.width || 360));
                        var h = Math.max(120, Math.floor(rect.height || 165));
                        var dpr = Math.min(window.devicePixelRatio || 1, 2);
                        if (flLimGraphCanvas.width !== w * dpr || flLimGraphCanvas.height !== h * dpr) {
                            flLimGraphCanvas.width = w * dpr;
                            flLimGraphCanvas.height = h * dpr;
                        }
                        var ctx = flLimGraphCanvas.getContext("2d");
                        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                        ctx.clearRect(0, 0, w, h);
                        ctx.fillStyle = "#080b14";
                        ctx.fillRect(0, 0, w, h);

                        var midY = h * 0.5;
                        var maxHalf = h * 0.44;
                        ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
                        ctx.lineWidth = 1;
                        for (var g = 1; g < 4; g++) {
                            var gy = (h / 4) * g;
                            ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
                        }

                        var thresLin = Math.pow(10, fruityLimiter.thresDb / 20);
                        var ceilLin = Math.pow(10, fruityLimiter.ceilDb / 20);
                        var makeupLin = Math.pow(10, fruityLimiter.gainDb / 20);
                        var ratio = Math.max(1.0, fruityLimiter.ratio);
                        var thresOff = Math.max(6, Math.min(maxHalf, thresLin * maxHalf));
                        var ceilOff = Math.max(6, Math.min(maxHalf, ceilLin * maxHalf));

                        var reg = getLimiterTargetRegion();
                        if (reg && reg.pcmData && reg.pcmData.length > 64) {
                            var pcm = reg.pcmData;
                            var bins = Math.min(w, 420);
                            var colW = w / bins;
                            var spp = pcm.length / bins;
                            var peaks = new Float32Array(bins);
                            var maxP = 0.001;
                            for (var b = 0; b < bins; b++) {
                                var s0 = Math.floor(b * spp);
                                var s1 = Math.min(pcm.length, Math.max(s0 + 1, Math.floor((b + 1) * spp)));
                                var stride = (s1 - s0) > 120 ? Math.floor((s1 - s0) / 60) : 1;
                                var pk = 0;
                                for (var k = s0; k < s1; k += stride) {
                                    var a = Math.abs(pcm[k]);
                                    if (a > pk) pk = a;
                                }
                                peaks[b] = pk;
                                if (pk > maxP) maxP = pk;
                            }
                            var normScale = maxP > 0.02 ? Math.min(1.8, 0.92 / maxP) : 1.0;
                            for (var bn = 0; bn < bins; bn++) peaks[bn] = Math.min(1.0, peaks[bn] * normScale);

                            ctx.fillStyle = "rgba(148, 163, 184, 0.18)";
                            ctx.beginPath();
                            ctx.moveTo(0, midY);
                            for (var o = 0; o < bins; o++) ctx.lineTo(o * colW, midY - peaks[o] * maxHalf);
                            for (var o2 = bins - 1; o2 >= 0; o2--) ctx.lineTo(o2 * colW, midY + peaks[o2] * maxHalf);
                            ctx.closePath();
                            ctx.fill();

                            var procPeaks = new Float32Array(bins);
                            ctx.beginPath();
                            ctx.moveTo(0, midY);
                            for (var p = 0; p < bins; p++) {
                                var amp = peaks[p];
                                if (fruityLimiter.on && amp > 1e-5) {
                                    var cGain = 1.0;
                                    if (amp > thresLin) {
                                        var overDb = 20 * Math.log10(amp / thresLin);
                                        var redDb = overDb / ratio;
                                        cGain = Math.pow(10, (redDb - overDb) / 20);
                                    }
                                    amp = amp * cGain * makeupLin;
                                    if (amp > ceilLin) amp = ceilLin;
                                }
                                procPeaks[p] = Math.min(1.0, amp);
                                ctx.lineTo(p * colW, midY - procPeaks[p] * maxHalf);
                            }
                            for (var p2 = bins - 1; p2 >= 0; p2--) ctx.lineTo(p2 * colW, midY + procPeaks[p2] * maxHalf);
                            ctx.closePath();
                            ctx.fillStyle = fruityLimiter.on ? "rgba(239, 68, 68, 0.72)" : "rgba(239, 68, 68, 0.50)";
                            ctx.fill();
                            ctx.strokeStyle = fruityLimiter.on ? "#fde047" : "#ef4444";
                            ctx.lineWidth = 1.15;
                            ctx.stroke();

                            if (typeof playheadTime === "number" && reg.duration > 0) {
                                var rel = (playheadTime - (Number(reg.startTime) || 0)) / reg.duration;
                                if (rel >= 0 && rel <= 1) {
                                    var phX = rel * w;
                                    ctx.strokeStyle = "#ffffff";
                                    ctx.lineWidth = 1.6;
                                    ctx.beginPath(); ctx.moveTo(phX, 0); ctx.lineTo(phX, h); ctx.stroke();
                                }
                            }
                        } else {
                            ctx.fillStyle = "rgba(148, 163, 184, 0.65)";
                            ctx.font = "700 11px Inter, sans-serif";
                            ctx.textAlign = "center";
                            ctx.textBaseline = "middle";
                            ctx.fillText("Record or load a track to shape its live soundwave here", w / 2, midY);
                        }

                        ctx.save();
                        ctx.strokeStyle = "#f59e0b";
                        ctx.setLineDash([4, 3]);
                        ctx.lineWidth = 1.2;
                        ctx.beginPath();
                        ctx.moveTo(0, midY - thresOff); ctx.lineTo(w, midY - thresOff);
                        ctx.moveTo(0, midY + thresOff); ctx.lineTo(w, midY + thresOff);
                        ctx.stroke();
                        ctx.strokeStyle = "#34d399";
                        ctx.setLineDash([]);
                        ctx.beginPath();
                        ctx.moveTo(0, midY - ceilOff); ctx.lineTo(w, midY - ceilOff);
                        ctx.moveTo(0, midY + ceilOff); ctx.lineTo(w, midY + ceilOff);
                        ctx.stroke();
                        ctx.restore();
                    };
                }

                /* Keep NS Limiter live soundwave playhead synced while playing */
                setInterval(function() {
                    if (typeof fruityLimiterModal !== "undefined" && fruityLimiterModal && !fruityLimiterModal.classList.contains("hidden") && typeof isPlaying !== "undefined" && isPlaying) {
                        if (typeof drawFruityLimiterGraph === "function") drawFruityLimiterGraph();
                    }
                }, 60);
            })();
            ;(function pvRepair13FastMicEngineAndSameTrackRecord() {
                "use strict";
                if (window.__pvRepair13MicInstalled) return;
                window.__pvRepair13MicInstalled = true;

                var micAcquireInFlight = null;
                var lastMicBtnTap = 0;
                var micCaptureFramesSeen = 0;
                var micWatchdogTimer = null;

                function resolveTargetTrackForRecording() {
                    var sel = (typeof timelineRegions !== "undefined" && selectedRegionId)
                        ? timelineRegions.find(function(r) { return r && r.id === selectedRegionId; })
                        : null;
                    if (!sel && typeof timelineRegions !== "undefined" && timelineRegions.length > 0) {
                        sel = timelineRegions[timelineRegions.length - 1];
                    }
                    if (sel) {
                        return {
                            trackId: sel.trackId || sel.id,
                            color: sel.color || "#ef4444",
                            trackName: sel.trackName || sel.label || "Voice Track",
                            emptyPlaceholderId: sel.isEmptyTrack ? sel.id : null
                        };
                    }
                    return {
                        trackId: "trk_main_voice",
                        color: "#ef4444",
                        trackName: "Voice Track",
                        emptyPlaceholderId: null
                    };
                }

                /* Fast strided buildVisualPcmBuffer (<1ms even on long takes) */
                if (typeof buildVisualPcmBuffer === "function") {
                    buildVisualPcmBuffer = function(pcmData) {
                        if (!pcmData || pcmData.length === 0) return new Float32Array(0);
                        var len = pcmData.length;
                        var step = len > 48000 ? Math.max(4, Math.floor(len / 12000)) : 2;
                        var peak = 0.001;
                        for (var i = 0; i < len; i += step) {
                            var a = Math.abs(pcmData[i]);
                            if (a > peak) peak = a;
                        }
                        var gain = Math.min(2.2, 0.94 / peak);
                        var vis = new Float32Array(len);
                        for (var j = 0; j < len; j++) {
                            var v = pcmData[j] * gain;
                            vis[j] = v > 1 ? 1 : (v < -1 ? -1 : v);
                        }
                        return vis;
                    };
                }

                /* Serialize acquireMicStreamIfNeeded to eliminate Count-In vs Record race conditions */
                if (typeof acquireMicStreamIfNeeded === "function" && !acquireMicStreamIfNeeded._pvFastWrapped) {
                    var _origAcquireMic = acquireMicStreamIfNeeded;
                    acquireMicStreamIfNeeded = function(forRecording) {
                        if (micAcquireInFlight) return micAcquireInFlight;
                        var pr = Promise.resolve(_origAcquireMic.call(this, forRecording)).finally(function() {
                            micAcquireInFlight = null;
                        });
                        micAcquireInFlight = pr;
                        return pr;
                    };
                    acquireMicStreamIfNeeded._pvFastWrapped = true;
                }

                /* Defer hidden Takes Dashboard DOM rebuilds until actually opened */
                if (typeof renderTakesDashboard === "function" && !renderTakesDashboard._pvFastDefer) {
                    var _origRenderDash = renderTakesDashboard;
                    renderTakesDashboard = function() {
                        if (typeof takesDashboardModal !== "undefined" && takesDashboardModal && takesDashboardModal.classList.contains("hidden")) {
                            if (typeof updateTransportButtonsUI === "function") updateTransportButtonsUI();
                            return;
                        }
                        return _origRenderDash.apply(this, arguments);
                    };
                    renderTakesDashboard._pvFastDefer = true;
                }

                /* Wrap startRecording so takes stay on the selected track + non-zero sink prevents Chrome culling + 220ms watchdog */
                if (typeof startRecording === "function" && !startRecording._pvFastV13) {
                    var _origStartRec = startRecording;
                    startRecording = async function() {
                        var targetTrack = resolveTargetTrackForRecording();
                        window.__pvActiveRecTargetTrack = targetTrack;
                        micCaptureFramesSeen = 0;
                        clearTimeout(micWatchdogTimer);
                        var res = await _origStartRec.apply(this, arguments);
                        if (typeof activeRecRegion !== "undefined" && activeRecRegion) {
                            activeRecRegion.trackId = targetTrack.trackId;
                            activeRecRegion.color = targetTrack.color;
                            activeRecRegion.trackName = targetTrack.trackName;
                        }
                        if (typeof recWorkletNode !== "undefined" && recWorkletNode && recWorkletNode.port) {
                            var origOnMsg = recWorkletNode.port.onmessage;
                            recWorkletNode.port.onmessage = function(ev) {
                                micCaptureFramesSeen++;
                                if (origOnMsg) origOnMsg.call(this, ev);
                            };
                        }
                        micWatchdogTimer = setTimeout(function() {
                            if (!isRecording || micCaptureFramesSeen > 0 || !recAudioCtx || !recMixBus) return;
                            try {
                                if (typeof scriptProcessorNode !== "undefined" && !scriptProcessorNode) {
                                    var sp = recAudioCtx.createScriptProcessor(4096, 1, 1);
                                    var keepAliveSink = recAudioCtx.createGain();
                                    keepAliveSink.gain.value = 0.00001;
                                    sp.onaudioprocess = function(ev) {
                                        var out = ev.outputBuffer.getChannelData(0);
                                        out.fill(0);
                                        if (typeof pushCapturedPcmFrame === "function") pushCapturedPcmFrame(ev.inputBuffer.getChannelData(0));
                                    };
                                    recMixBus.connect(sp);
                                    sp.connect(keepAliveSink);
                                    keepAliveSink.connect(recAudioCtx.destination);
                                    scriptProcessorNode = sp;
                                }
                            } catch (_) {}
                        }, 220);
                        return res;
                    };
                    startRecording._pvFastV13 = true;
                }

                /* Wrap stopRecording so finished take stays strictly on targetTrack & replaces any empty armed placeholder */
                if (typeof stopRecording === "function" && !stopRecording._pvFastV13) {
                    var _origStopRec = stopRecording;
                    stopRecording = async function() {
                        clearTimeout(micWatchdogTimer);
                        var targetTrack = window.__pvActiveRecTargetTrack || resolveTargetTrackForRecording();
                        var res = await _origStopRec.apply(this, arguments);
                        try {
                            if (typeof timelineRegions !== "undefined" && selectedRegionId) {
                                var recReg = timelineRegions.find(function(r) { return r && r.id === selectedRegionId; });
                                if (recReg && targetTrack) {
                                    recReg.trackId = targetTrack.trackId;
                                    recReg.color = targetTrack.color;
                                    recReg.trackName = targetTrack.trackName;
                                    if (targetTrack.emptyPlaceholderId && targetTrack.emptyPlaceholderId !== recReg.id) {
                                        timelineRegions = timelineRegions.filter(function(r) { return r && r.id !== targetTrack.emptyPlaceholderId; });
                                    }
                                }
                            }
                            if (typeof dawMarkDirty === "function") dawMarkDirty();
                            if (typeof drawTimeline === "function") drawTimeline();
                        } catch (_) {}
                        return res;
                    };
                    stopRecording._pvFastV13 = true;
                }

                /* Prevent rapid double-tap bounce on Mic Button */
                document.addEventListener("click", function(ev) {
                    if (ev.target && ev.target.closest && ev.target.closest("#micButton")) {
                        var now = Date.now();
                        if (now - lastMicBtnTap < 180) {
                            ev.stopImmediatePropagation();
                            ev.preventDefault();
                            return;
                        }
                        lastMicBtnTap = now;
                    }
                }, true);
            })();
            ;(function pvRepair14RebrandPureVoiceToNsStudio() {
                "use strict";
                if (window.__pvRepair14BrandInstalled) return;
                window.__pvRepair14BrandInstalled = true;

                function toNsStudioText(str) {
                    if (typeof str !== "string" || str.length < 6) return str;
                    if (!/(pure\s*voice|\bfruity\b)/i.test(str)) return str;
                    return str
                        .replace(/PURE\s*VOICE(?:\s*STUDIO)?/g, "NS STUDIO")
                        .replace(/Pure\s*Voice(?:\s*Studio)?/gi, "NS Studio")
                        .replace(/\bFRUITY\b/g, "NS")
                        .replace(/\bFruity\b/gi, "NS");
                }

                function rebrandNodeTree(rootNode, ownerDoc) {
                    if (!rootNode || !ownerDoc) return;
                    try {
                        var walker = ownerDoc.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT, null);
                        var node;
                        while ((node = walker.nextNode())) {
                            var p = node.parentNode;
                            if (p && (p.nodeName === "SCRIPT" || p.nodeName === "STYLE")) continue;
                            var val = node.nodeValue;
                            if (val && /(pure\s*voice|\bfruity\b)/i.test(val)) {
                                var nv = toNsStudioText(val);
                                if (nv !== val) node.nodeValue = nv;
                            }
                        }
                        if (rootNode.querySelectorAll) {
                            var els = rootNode.querySelectorAll("[title], [placeholder], [aria-label]");
                            for (var i = 0; i < els.length; i++) {
                                ["title", "placeholder", "aria-label"].forEach(function(attr) {
                                    var av = els[i].getAttribute(attr);
                                    if (av && /(pure\s*voice|\bfruity\b)/i.test(av)) {
                                        els[i].setAttribute(attr, toNsStudioText(av));
                                    }
                                });
                            }
                        }
                    } catch (_) {}
                }

                function rebrandDocument(docRef) {
                    if (!docRef) return;
                    try {
                        if (docRef.title) docRef.title = toNsStudioText(docRef.title);
                        if (docRef.body) rebrandNodeTree(docRef.body, docRef);
                    } catch (_) {}
                }

                function rebrandAllFxIframes() {
                    var frames = document.querySelectorAll("iframe");
                    for (var i = 0; i < frames.length; i++) {
                        try {
                            var d = frames[i].contentDocument;
                            if (d && d.body) rebrandDocument(d);
                        } catch (_) {}
                    }
                }

                if (typeof showToast === "function" && !showToast._pvBrandWrap) {
                    var _origToast = showToast;
                    showToast = function(msg) {
                        return _origToast.call(this, typeof msg === "string" ? toNsStudioText(msg) : msg);
                    };
                    showToast._pvBrandWrap = true;
                }

                var brandDeb = null;
                try {
                    var mo = new MutationObserver(function() {
                        if (brandDeb) return;
                        brandDeb = setTimeout(function() {
                            brandDeb = null;
                            rebrandDocument(document);
                            rebrandAllFxIframes();
                        }, 90);
                    });
                    if (document.body) mo.observe(document.body, { childList: true, subtree: true });
                } catch (_) {}

                rebrandDocument(document);
                setTimeout(function() { rebrandDocument(document); rebrandAllFxIframes(); }, 180);
            })();
            ;(function pvRepair15StripAllEmojisTextOnly() {
                "use strict";
                if (window.__pvRepair15NoEmojiInstalled) return;
                window.__pvRepair15NoEmojiInstalled = true;

                var EMOJI_RE = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{2714}\u{2717}-\u{27BF}\u{231A}-\u{23FF}\u{2B05}-\u{2B55}\uFE0E\uFE0F\u200D\u20E3]/gu;
                function stripEmojisText(str) {
                    if (typeof str !== "string" || !str) return str;
                    var cleaned = str.replace(EMOJI_RE, "");
                    if (cleaned === str) return str;
                    cleaned = cleaned.replace(/[ \t]{2,}/g, " ");
                    if (cleaned.trim() === "" && str.trim() !== "") return "";
                    if (/^\s+/.test(cleaned) && !/^\s+/.test(str)) cleaned = cleaned.replace(/^\s+/, "");
                    return cleaned;
                }

                function restoreEmptyCloseButtons(docRef) {
                    if (!docRef) return;
                    try {
                        var closeIds = ["closeFruityLimiterBtn", "closeVoiceCleanerBtn", "closeAudioSettingsBtn", "closeRecSetupBtn", "closeVocalChainBtn", "closeLatencyFixBtn", "closeObsMicBtn", "closeTakesDashboardBtn", "pvFxCloseModalBtn", "pvDawCloseBtn", "pvMxCloseBtn"];
                        for (var i = 0; i < closeIds.length; i++) {
                            var b = docRef.getElementById(closeIds[i]);
                            if (b && (!b.textContent || !b.textContent.trim())) b.textContent = "\u2715";
                        }
                    } catch (_) {}
                }

                function cleanNodeTree(rootNode, ownerDoc) {
                    if (!rootNode || !ownerDoc) return;
                    try {
                        var walker = ownerDoc.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT, null);
                        var node;
                        while ((node = walker.nextNode())) {
                            var p = node.parentNode;
                            if (p && (p.nodeName === "SCRIPT" || p.nodeName === "STYLE")) continue;
                            var val = node.nodeValue;
                            if (val) {
                                var nv = stripEmojisText(val);
                                if (nv !== val) node.nodeValue = nv;
                            }
                        }
                    } catch (_) {}
                }

                function cleanDocument(docRef) {
                    if (!docRef) return;
                    try {
                        if (docRef.title) docRef.title = stripEmojisText(docRef.title);
                        if (docRef.body) cleanNodeTree(docRef.body, docRef);
                        restoreEmptyCloseButtons(docRef);
                    } catch (_) {}
                }

                function cleanAllIframes() {
                    var frames = document.querySelectorAll("iframe");
                    for (var i = 0; i < frames.length; i++) {
                        try {
                            var d = frames[i].contentDocument;
                            if (d && d.body) cleanDocument(d);
                        } catch (_) {}
                    }
                }

                if (typeof showToast === "function" && !showToast._pvNoEmojiWrap) {
                    var _origT2 = showToast;
                    showToast = function(msg) {
                        return _origT2.call(this, typeof msg === "string" ? stripEmojisText(msg) : msg);
                    };
                    showToast._pvNoEmojiWrap = true;
                }

                var cleanDeb = null;
                try {
                    var mo = new MutationObserver(function() {
                        if (cleanDeb) return;
                        cleanDeb = setTimeout(function() {
                            cleanDeb = null;
                            cleanDocument(document);
                            cleanAllIframes();
                        }, 90);
                    });
                    if (document.body) mo.observe(document.body, { childList: true, subtree: true });
                } catch (_) {}

                cleanDocument(document);
                setTimeout(function() { cleanDocument(document); cleanAllIframes(); }, 180);
            })();
// --- 14. Initialization ---
            function safeInitApp() {
                try {
                    resizeCanvases();
                    updateTrackModePill();
                    updatePlayTrackWhileRecUI();
                    updateRecordSoundsModeUI();
                    updateVocalChainSvgGenerators();
                    updateObsMicSvgGenerators();
                    updateObsMicBadgeUI();
                    syncVcBreathModeUI();
                    updateProVoiceCleanerBadgeUI();
                    updateFruityLimiterDerivedParams('master');
                    updateLatencySvgAndReadout();
                    updateTransportButtonsUI();
                    updateUndoRedoButtonsUI();
                } catch (err) {
                    console.error('Init error:', err);
                }
            }

            window.addEventListener('resize', () => {
                resizeCanvases();
                drawVcWaveformPreview();
                if (takesDashboardModal && !takesDashboardModal.classList.contains('hidden')) {
                    dawResizeCanvases();
                }
            });
            window.addEventListener('load', safeInitApp);
            setTimeout(function() {
                safeInitApp();
                if (typeof pvSwitchToAudioWorkstation === "function") pvSwitchToAudioWorkstation();
            }, 60);
        })();
    
