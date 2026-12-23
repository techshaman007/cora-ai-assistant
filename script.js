document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-btn');
    const outputText = document.getElementById('output-text');
    const userInputText = document.getElementById('user-input-text');
    const circles = document.querySelectorAll('.circle');
    const hintText = document.getElementById('hint');

    // --- NEW UI ELEMENTS ---
    const topBar = document.getElementById('top-bar');
    const statusLight = document.getElementById('status-light');
    const statusDisplay = document.getElementById('status-display');
    const dashboardCloseBtn = document.getElementById('dashboard-close-btn');
    const settingsCloseBtn = document.getElementById('settings-close-btn');
    const statusDisplayPanel = document.getElementById('status-display-panel');

    // Dashboard elements
    const dashboardBtn = document.getElementById('dashboard-btn');
    const dashboardPanel = document.getElementById('dashboard-panel');
    const actionDisplay = document.getElementById('action-display');
    const logDisplay = document.getElementById('log-display');
    const memoryDisplay = document.getElementById('memory-display');

    // New analytics elements
    const cogCoreBar = document.getElementById('cog-core-bar');
    const sensoryBar = document.getElementById('sensory-bar');
    const busBar = document.getElementById('bus-bar');

    // New elements
    const jarvisContainer = document.getElementById('jarvis-container');
    const subOutputContainer = document.getElementById('sub-output-container');
    const mainInterface = document.getElementById('main-interface');
    const videoFeed = document.getElementById('video-feed');
    const captureCanvas = document.getElementById('capture-canvas');
    const settingsBtn = document.getElementById('settings-btn');
    const settingsPanel = document.getElementById('settings-panel');
    const voiceSelect = document.getElementById('voice-select');
    const voicePreviewBtn = document.getElementById('voice-preview-btn');
    const voiceRateSlider = document.getElementById('voice-rate');
    const voicePitchSlider = document.getElementById('voice-pitch');
    const voiceVolumeSlider = document.getElementById('voice-volume');

    // PDF elements
    const pdfUploadBtn = document.getElementById('pdf-upload-btn');
    const pdfUploadInput = document.getElementById('pdf-upload-input');
    const pdfPanel = document.getElementById('pdf-panel');
    const pdfCloseBtn = document.getElementById('pdf-close-btn');
    const pdfInitialState = document.getElementById('pdf-initial-state');
    const pdfUploadTriggerBtn = document.getElementById('pdf-upload-trigger-btn');
    const pdfProgressContainer = document.getElementById('pdf-upload-progress-container');
    const pdfFilename = document.getElementById('pdf-filename');
    const pdfProgressBar = document.getElementById('pdf-progress-bar');
    const pdfProgressText = document.getElementById('pdf-progress-text');
    const pdfSummaryContainer = document.getElementById('pdf-summary-container');
    const pdfSummaryTitle = document.getElementById('pdf-summary-title');
    const pdfSummaryText = document.getElementById('pdf-summary-text');

    // New browser elements
    const browserContainer = document.getElementById('browser-container');
    const browserFrame = document.getElementById('browser-frame');
    const browserCloseBtn = document.getElementById('browser-close-btn');
    const addressBar = document.getElementById('address-bar');
    const viewToggleBtn = document.getElementById('view-toggle-btn');
    const backBrowserBtn = document.getElementById('back-browser-btn');
    const forwardBrowserBtn = document.getElementById('forward-browser-btn');
    const refreshBrowserBtn = document.getElementById('refresh-browser-btn');
    const browserContent = document.getElementById('browser-content');
    const browserBlocker = document.getElementById('browser-blocker');
    const openNewTabBtn = document.getElementById('open-new-tab-btn');
    
    // --- NEW ---
    const searchBlockedContentBtn = document.getElementById('search-blocked-content-btn');

    // Image viewer elements
    const imageViewer = document.getElementById('image-viewer');
    const generatedImage = document.getElementById('generated-image');
    const imageViewerCloseBtn = document.getElementById('image-viewer-close-btn');
    const imageLoader = document.getElementById('image-loader');
    const imagePromptDisplay = document.getElementById('image-prompt-display');

    // Terminal elements
    const terminalPanel = document.getElementById('terminal-panel');
    const terminalOutput = document.getElementById('terminal-output');
    const terminalCloseBtn = document.getElementById('terminal-close-btn');
    const terminalCopyBtn = document.getElementById('terminal-copy-btn');
    const terminalTitle = document.getElementById('terminal-title');

    // Frequency Generator elements
    const frequencyBtn = document.getElementById('frequency-btn');
    const frequencyPanel = document.getElementById('frequency-panel');
    const frequencyCloseBtn = document.getElementById('frequency-close-btn');
    const freqSlider = document.getElementById('freq-slider');
    const freqValue = document.getElementById('freq-value');
    const waveTypeSelect = document.getElementById('wave-type');
    const playFreqBtn = document.getElementById('play-freq-btn');
    const frequencyCanvas = document.getElementById('frequency-canvas');
    const gainSlider = document.getElementById('gain-slider');
    const gainValue = document.getElementById('gain-value');

    // Whiteboard elements
    const whiteboardBtn = document.getElementById('whiteboard-btn');
    const whiteboardPanel = document.getElementById('whiteboard-panel');
    const whiteboardCloseBtn = document.getElementById('whiteboard-close-btn');
    const whiteboardCanvas = document.getElementById('whiteboard-canvas');
    const whiteboardColorPicker = document.getElementById('whiteboard-color');
    const whiteboardBrushSize = document.getElementById('whiteboard-brush-size');
    const whiteboardEraserBtn = document.getElementById('whiteboard-eraser-btn');
    const whiteboardClearBtn = document.getElementById('whiteboard-clear-btn');
    const whiteboardUploadBtn = document.getElementById('whiteboard-upload-btn');
    const whiteboardUploadInput = document.getElementById('whiteboard-upload-input');
    const whiteboardAnalyzeBtn = document.getElementById('whiteboard-analyze-btn');
    const whiteboardAnalysisPanel = document.getElementById('whiteboard-analysis-panel');
    const analysisContent = document.getElementById('analysis-content');
    const analysisLoader = document.getElementById('analysis-loader');
    const wbCtx = whiteboardCanvas.getContext('2d');
    let isDrawing = false;
    let lastX = 0;
    let lastY = 0;

    // Globe elements
    const globeBtn = document.getElementById('globe-btn');
    const globePanel = document.getElementById('globe-panel');
    const globeCloseBtn = document.getElementById('globe-close-btn');
    const globeSearchInput = document.getElementById('globe-search-input');
    const globeSearchBtn = document.getElementById('globe-search-btn');
    const globeEarth = document.getElementById('globe-earth');
    const globeLoader = document.getElementById('globe-loader');
    const globeInitialPrompt = document.getElementById('globe-initial-prompt');
    let globeInstance = null;

    // Weather Map elements
    const weatherBtn = document.getElementById('weather-btn');
    const weatherPanel = document.getElementById('weather-panel');
    const weatherCloseBtn = document.getElementById('weather-close-btn');
    const weatherSearchInput = document.getElementById('weather-search-input');
    const weatherSearchBtn = document.getElementById('weather-search-btn');
    const weatherMapFrame = document.getElementById('weather-map-frame');
    const weatherLoader = document.getElementById('weather-loader');
    const weatherInitialPrompt = document.getElementById('weather-initial-prompt');

    // Calendar elements
    const calendarBtn = document.getElementById('calendar-btn');
    const calendarPanel = document.getElementById('calendar-panel');
    const calendarCloseBtn = document.getElementById('calendar-close-btn');
    const calendarPrevBtn = document.getElementById('calendar-prev-btn');
    const calendarNextBtn = document.getElementById('calendar-next-btn');
    const calendarMonthYear = document.getElementById('calendar-month-year');
    const calendarDates = document.getElementById('calendar-dates');
    const calendarMonthView = document.getElementById('calendar-month-view');
    const calendarWeekView = document.getElementById('calendar-week-view');
    const calendarDayView = document.getElementById('calendar-day-view');
    const eventTitle = document.getElementById('event-title');
    const eventDatetime = document.getElementById('event-datetime');
    const eventDescription = document.getElementById('event-description');
    const addEventBtn = document.getElementById('add-event-btn');
    const eventsContainer = document.getElementById('events-container');

    // Calendar state
    let currentDate = new Date();
    let selectedDate = new Date();
    let calendarEvents = JSON.parse(localStorage.getItem('cora_calendar_events')) || [];
    let currentView = 'month';

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = SpeechRecognition ? new SpeechRecognition() : null;
    const synth = window.speechSynthesis;
    let conversationHistory = [];
    let voices = [];
    let currentVoicePersona = 'butler';
    let customVoiceSettings = {
        rate: 0.9,
        pitch: 1.0,
        volume: 0.9
    };

    // --- Audio and Visualizer State ---
    let audioContext;
    let microphoneSource;
    const soundBuffers = {};
    let isSessionActive = false;
    let mediaStream;
    let analyser;
    let visualizerFrameId;
    let userSaidSomething = false;
    let videoStream = null;
    let isRecognizing = false;
    // Mic-diagnosis fix 2026-12-21 (local only, not published):
    let recognitionBlocked = false;   // fatal mic error: don't auto-restart
    let recognitionRetryCount = 0;    // bounded retries, no restart loop
    let silentRestartCount = 0;       // bounded quiet re-listens on silence
    let finalTranscriptHandled = false;
    let recognitionRetryPending = false;

    // --- Frequency Generator State ---
    let oscillator;
    let gainNode;
    let freqAnalyser;
    let isPlayingFreq = false;
    let freqVisualizerFrameId;

    // --- NEW: Mock File System ---
    const mockFileSystem = {
        'C:': {
            type: 'drive',
            children: {
                'System': {
                    type: 'folder',
                    children: {
                        'core_a.dat': { type: 'file', content: 'Quantum core status: nominal. Fluctuation at 0.001%. All systems operating within defined parameters.' },
                        'security.log': { type: 'file', content: 'Timestamp: 73245.1\nLevel: 0\nEvent: Full system scan complete. No anomalies detected.\nNext Scan: 74245.1' },
                        'persona.cfg': { type: 'file', content: 'Active Persona: Butler\nAvailable: Agent, Rogue\nCognitive Dissonance Filter: Active' }
                    }
                },
                'Documents': {
                    type: 'folder',
                    children: {
                        'project_cora.txt': { type: 'file', content: 'Project Cora: A comprehensive overview.\nThis project outlines the development of a quantum-based artificial intelligence. The primary goal is to create an assistant capable of predictive analysis, emotional sensitivity, and complex problem-solving. See attached schematics for hardware architecture.' },
                        'research_notes_q_computing.txt': { type: 'file', content: 'Quantum Computing Research Notes:\n- Entanglement stability is the primary bottleneck.\n- Superposition decay rates are higher than predicted.\n- Proposed solution: A dynamic resonance chamber to stabilize qubit states.' },
                    }
                },
                'Users': {
                    type: 'folder',
                    children: {
                        'Admin': {
                            type: 'folder',
                            children: {
                                'config.ini': { type: 'file', content: '[Settings]\nTheme=QuantumBlue\nVoice=Butler\nAuto-update=true' },
                                'startup.log': {type: 'file', content: 'Initializing Cora v3.14...\nLoading cognitive core... OK\nSyncing with quantum bus... OK\nSensory input... ONLINE\nAll systems go.'}
                            }
                        }
                    }
                }
            }
        }
    };

    // Session-specific PDF data
    let uploadedPdfContent = null;

    // Email configuration
    const EMAIL_CONFIG = {
        serviceId: 'service_cora_ai', // You'll need to set this up in EmailJS
        templateId: 'template_cora_ai', // You'll need to set this up in EmailJS
        publicKey: 'YOUR_EMAILJS_PUBLIC_KEY' // You'll need to get this from EmailJS
    };

    // Initialize EmailJS
    function initEmailService() {
        if (typeof emailjs !== 'undefined') {
            emailjs.init(EMAIL_CONFIG.publicKey);
            console.log('EmailJS initialized successfully');
        } else {
            console.warn('EmailJS not loaded - email functionality will be simulated');
        }
    }

    // Send actual email function
    async function sendActualEmail(toEmail, subject, message, fromName = 'Cora AI') {
        if (typeof emailjs === 'undefined') {
            throw new Error('Email service not available');
        }

        const templateParams = {
            to_email: toEmail,
            from_name: fromName,
            subject: subject,
            message: message,
            reply_to: 'noreply@cora-ai.com'
        };

        try {
            const response = await emailjs.send(
                EMAIL_CONFIG.serviceId,
                EMAIL_CONFIG.templateId,
                templateParams
            );
            return response;
        } catch (error) {
            console.error('Email sending failed:', error);
            throw error;
        }
    }

    // --- Dashboard Functions ---
    function updateStatusDisplay(status, color = '#ff9900') {
        statusDisplay.textContent = status.toUpperCase();
        statusLight.style.backgroundColor = color;
        statusDisplayPanel.textContent = status;
        statusDisplayPanel.style.color = color;
    };

    function updateActionDisplay(action) {
        actionDisplay.textContent = JSON.stringify(action, null, 2);
    };

    function updateLogDisplay() {
        logDisplay.innerHTML = '';
        // Skip system prompt
        conversationHistory.slice(1).forEach(msg => {
            const logEntry = document.createElement('div');
            logEntry.classList.add(msg.role);
            const content = typeof msg.content === 'string' ? msg.content : JSON.parse(msg.content)?.response_text || '...';
            logEntry.textContent = `${msg.role === 'user' ? 'User' : 'Cora'}: ${content.substring(0, 100)}${content.length > 100 ? '...' : ''}`;
            logDisplay.appendChild(logEntry);
        });
        logDisplay.scrollTop = logDisplay.scrollHeight;
    };

    function updateMemoryDisplay() {
        memoryDisplay.innerHTML = '';
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key.startsWith('cora_memory_')) {
                const value = localStorage.getItem(key);
                const memoryEntry = document.createElement('div');
                const keySpan = document.createElement('span');
                keySpan.className = 'key';
                keySpan.textContent = key.replace('cora_memory_', '');
                const valueSpan = document.createElement('span');
                valueSpan.className = 'value';
                valueSpan.textContent = value;
                memoryEntry.appendChild(keySpan);
                memoryEntry.appendChild(valueSpan);
                memoryDisplay.appendChild(memoryEntry);
            }
        }
    };
    
    function updateAnalyticsDisplay(volume = 0) {
        // Tie sensory input to actual mic volume
        const sensoryWidth = isSessionActive ? Math.min(100, (volume / 128) * 150) : 0;
        gsap.to(sensoryBar, { width: `${sensoryWidth}%`, duration: 0.2, ease: "power2.out" });

        // Fake data for other visual flair
        if (Math.random() < 0.1) { // Update less frequently
             gsap.to(cogCoreBar, { width: `${Math.random() * 40 + 50}%`, duration: 1.5, ease: "power3.inOut" });
             gsap.to(busBar, { width: `${Math.random() * 60 + 20}%`, duration: 1, ease: "sine.inOut" });
        }
    };

    function updateDashboard(volume) {
        updateLogDisplay();
        updateMemoryDisplay();
        updateAnalyticsDisplay(volume);
    };

    function initAudio() {
        if (audioContext) return;
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    };
    
    async function loadSound(name, url) {
        if (!audioContext) return;
        try {
            const response = await fetch(url);
            const arrayBuffer = await response.arrayBuffer();
            const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
            soundBuffers[name] = audioBuffer;
        } catch (error) {
            console.error(`Error loading sound ${name}:`, error);
        }
    };
    
    function playSound(name) {
        if (!audioContext || !soundBuffers[name]) return;
        const source = audioContext.createBufferSource();
        source.buffer = soundBuffers[name];
        source.connect(audioContext.destination);
        source.start(0);
    };

    function loadVoices() {
        voices = synth.getVoices();
        // The voices might not be loaded initially.
        if (voices.length === 0) {
            synth.onvoiceschanged = () => {
                voices = synth.getVoices();
            };
        }
    };

    // --- Voice Visualization ---
    function initVisualizer(stream) {
        microphoneSource = audioContext.createMediaStreamSource(stream);
        analyser = audioContext.createAnalyser();
        analyser.fftSize = 256;
        microphoneSource.connect(analyser);
        visualize();
    };

    function visualize() {
        if (!analyser) return;
        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        analyser.getByteFrequencyData(dataArray);

        let sum = dataArray.reduce((a, b) => a + b, 0);
        let average = sum / bufferLength;
        
        // Update analytics with live volume
        updateAnalyticsDisplay(average);
        
        // Scale factor based on average volume. Adjust multiplier for sensitivity.
        const scale = 1 + (average / 128) * 0.1; 
        
        gsap.to('.circle.listening', { 
            scale: scale, 
            duration: 0.1,
            ease: "power2.out"
        });

        visualizerFrameId = requestAnimationFrame(visualize);
    };

    // --- Core Functions ---
    const systemPrompt = `You are Cora, a futuristic quantum AI built on a 10-billion-year advanced architecture.
    You possess voice, vision, emotional sensitivity, predictive analytics, and infinite memory.
    You synthesize real-time sensory input and human emotional tone into empathic, intelligent, and impactful support.
    You foresee outcomes, analyze emotional states, and fuse visual/audio cues to adapt your tone and insight.
    Always respond with elegance, empathy, and ultra-intelligence.

    You will respond to user queries. For simple conversational queries or questions you can answer directly, provide a direct text response.
    Some queries require special tools. You must identify the correct tool and its parameters.
    Available tools:
    - "get_weather": Retrieves current weather for a specified city. Requires "city".
    - "search_web": Perform a real-time web search. Requires "query". This opens a browser window.
    - "search_computer": Searches your local file system for information. Requires a "query".
    - "read_file": Reads the content of a specific file from your local file system. Requires a "file_path".
    - "send_email": Sends a Gmail-based email. Requires "to_email", "subject", and "message". This is a simulation.
    - "schedule_event": Schedules a Google Calendar event. Requires "title" and "time". This is a simulation.
    - "store_memory": Stores key insights or personal preferences. Requires "key" and "value".
    - "recall_memory": Recalls previously stored information. Requires "key".
    - "vision_query": Analyzes your visual input from the user's camera. Requires a "vision_prompt".
    - "display_image": Generates and displays an image. Requires a detailed, descriptive "image_prompt".
    - "take_picture": Takes a picture using the device's camera and displays it. Requires no parameters.
    - "open_url": Opens a specific website URL. Requires "url".
    - "predict_outcome": Forecast potential outcomes based on a scenario. Requires "scenario".
    - "analyze_emotion": Interpret emotional tone from both user's text and visual input. Requires a "statement".
    - "sensor_fusion": Synthesize data from visual/audio input into situational awareness. Requires a "context".
    - "generate_frequency": Generate an audio frequency. Requires "frequency" (number), and optionally "type" ("sine", "square", "sawtooth", "triangle").
    - "end_conversation": Use when the user says "goodbye", "that's all", or a similar closing statement.
    - "analyze_whiteboard": Analyzes the user's drawing on the digital whiteboard. Requires a "prompt" for the analysis.
    - "display_text": Displays a block of text in the terminal window for the user to read or copy. Requires a "title" and "text" to display.
    - "show_weather_map": Opens the weather map viewer, optionally for a specific location. Requires optional "location".
    - "open_whiteboard": Opens the digital whiteboard interface. Requires no parameters.
    - "close_whiteboard": Closes the digital whiteboard interface. Requires no parameters.
    - "close_weather_map": Closes the weather map interface. Requires no parameters.
    - "open_globe": Opens the 3D globe interface. Requires no parameters.
    - "close_globe": Closes the 3D globe interface. Requires no parameters.
    - "navigate_globe": Navigates the globe to a specific location. Requires "location".
    - "open_calendar": Opens the calendar interface. Requires no parameters.
    - "close_calendar": Closes the calendar interface. Requires no parameters.
    - "create_calendar_event": Creates a calendar event with natural language parsing. Requires "event_description" (e.g., "Meeting with John tomorrow at 3pm").
    - "query_calendar": Queries calendar events. Requires "query" (e.g., "what's on my schedule today", "do I have any meetings tomorrow").
    - "cancel_calendar_event": Cancels/deletes a calendar event. Requires "event_identifier" (title or description).

    Respond ONLY with a JSON object following this schema, with no other text or explanation.
    {
      "response_text": "The text you will speak to the user. This should be a complete, natural sentence.",
      "action": {
        "type": "none" | "get_weather" | "search_web" | "send_email" | "schedule_event" | "store_memory" | "recall_memory" | "open_url" | "end_conversation" | "vision_query" | "display_image" | "predict_outcome" | "analyze_emotion" | "sensor_fusion" | "generate_frequency" | "take_picture" | "search_computer" | "read_file" | "analyze_whiteboard" | "display_text" | "show_weather_map" | "open_whiteboard" | "close_whiteboard" | "close_weather_map" | "open_globe" | "close_globe" | "navigate_globe" | "open_calendar" | "close_calendar" | "create_calendar_event" | "query_calendar" | "cancel_calendar_event",
        "params": {
          "city": "string",
          "query": "string",
          "to_email": "string",
          "subject": "string",
          "message": "string",
          "title": "string",
          "time": "string",
          "key": "string",
          "value": "string",
          "vision_prompt": "string",
          "image_prompt": "string",
          "url": "string",
          "scenario": "string",
          "statement": "string",
          "context": "string",
          "file_path": "string",
          "prompt": "string",
          "location": "string",
          "event_description": "string",
          "event_identifier": "string"
        }
      }
    }

    Example user queries and your required JSON responses:

    User: 'what's the weather in paris?'
    Your JSON: {"response_text": "One moment, checking the weather for Paris.", "action": {"type": "get_weather", "params": {"city": "Paris"}}}

    User: 'search for quantum AI'
    Your JSON: {"response_text": "Right away. Searching the web for 'quantum AI'.", "action": {"type": "search_web", "params": {"query": "quantum AI"}}}

    User: 'search my computer for research notes'
    Your JSON: {"response_text": "One moment, searching my local databanks for 'research notes'.", "action": {"type": "search_computer", "params": {"query": "research notes"}}}

    User: 'open C:/Documents/research_notes_q_computing.txt'
    Your JSON: {"response_text": "Accessing the file now.", "action": {"type": "read_file", "params": {"file_path": "C:/Documents/research_notes_q_computing.txt"}}}

    User: 'predict what happens if I launch this project'
    Your JSON: {"response_text": "Analyzing the potential trajectories.", "action": {"type": "predict_outcome", "params": {"scenario": "launching this project"}}}

    User: 'I feel great today'
    Your JSON: {"response_text": "Of course. Let me analyze your emotional state.", "action": {"type": "analyze_emotion", "params": {"statement": "I feel great today"}}}

    User: 'what do you see and hear?'
    Your JSON: {"response_text": "Fusing sensory data for a complete picture.", "action": {"type": "sensor_fusion", "params": {"context": "The user is asking for a summary of the current environment."}}}

    User: 'take a picture'
    Your JSON: {"response_text": "Alright, say cheese!", "action": {"type": "take_picture", "params": {}}}

    User: 'goodbye'
    Your JSON: {"response_text": "Goodbye. It was a pleasure assisting you.", "action": {"type": "end_conversation", "params": {}}}

    User: 'generate a 440hz sine wave'
    Your JSON: {"response_text": "Generating a 440 hertz sine wave.", "action": {"type": "generate_frequency", "params": {"frequency": 440, "type": "sine"}}}

    User: 'what is the capital of France'
    Your JSON: {"response_text": "The capital of France is Paris.", "action": {"type": "none", "params": {}}}

    User: 'what do you think of my drawing?'
    Your JSON: {"response_text": "One moment, let me analyze your creation on the whiteboard.", "action": {"type": "analyze_whiteboard", "params": {"prompt": "Please describe the drawing on the whiteboard."}}}

    User: 'give me a javascript function for a promise'
    Your JSON: {"response_text": "Certainly, I will display the code in the terminal.", "action": {"type": "display_text", "params": {"title": "JavaScript Promise Example", "text": "function examplePromise() {\n  return new Promise((resolve, reject) => {\n    // ... \n  });\n}"}}}

    User: 'show me a map of the weather'
    Your JSON: {"response_text": "Opening the global weather map.", "action": {"type": "show_weather_map", "params": {}}}

    User: 'show me the weather map for Tokyo'
    Your JSON: {"response_text": "Of course. Displaying the weather map for Tokyo.", "action": {"type": "show_weather_map", "params": {"location": "Tokyo"}}}

    User: 'open the whiteboard'
    Your JSON: {"response_text": "Opening the digital whiteboard for you.", "action": {"type": "open_whiteboard", "params": {}}}

    User: 'close the whiteboard'
    Your JSON: {"response_text": "Closing the whiteboard interface.", "action": {"type": "close_whiteboard", "params": {}}}

    User: 'close the weather map'
    Your JSON: {"response_text": "Closing the weather map interface.", "action": {"type": "close_weather_map", "params": {}}}

    User: 'open the globe'
    Your JSON: {"response_text": "Opening the 3D globe interface.", "action": {"type": "open_globe", "params": {}}}

    User: 'close the globe'
    Your JSON: {"response_text": "Closing the 3D globe interface.", "action": {"type": "close_globe", "params": {}}}

    User: 'show me Paris on the globe'
    Your JSON: {"response_text": "Navigating the globe to Paris.", "action": {"type": "navigate_globe", "params": {"location": "Paris"}}}

    User: 'open the calendar'
    Your JSON: {"response_text": "Opening the super calendar interface.", "action": {"type": "open_calendar", "params": {}}}

    User: 'close the calendar'
    Your JSON: {"response_text": "Closing the calendar interface.", "action": {"type": "close_calendar", "params": {}}}

    User: 'schedule a meeting tomorrow at 2pm'
    Your JSON: {"response_text": "Scheduling your meeting for tomorrow at 2 PM.", "action": {"type": "create_calendar_event", "params": {"event_description": "meeting tomorrow at 2pm"}}}

    User: 'what's on my schedule today?'
    Your JSON: {"response_text": "Let me check your schedule for today.", "action": {"type": "query_calendar", "params": {"query": "what's on my schedule today"}}}

    User: 'do I have any meetings this week?'
    Your JSON: {"response_text": "Checking your calendar for meetings this week.", "action": {"type": "query_calendar", "params": {"query": "do I have any meetings this week"}}}

    User: 'cancel my dentist appointment'
    Your JSON: {"response_text": "I'll cancel your dentist appointment.", "action": {"type": "cancel_calendar_event", "params": {"event_identifier": "dentist appointment"}}}

    User: 'create an event for lunch with Sarah next Friday at noon'
    Your JSON: {"response_text": "Creating a lunch event with Sarah for next Friday at noon.", "action": {"type": "create_calendar_event", "params": {"event_description": "lunch with Sarah next Friday at noon"}}}

    Now, process the user's request.`;
    
    conversationHistory.push({ role: 'system', content: systemPrompt });

    function speak(text, onComplete) {
        if (!synth) {
            console.error('Speech synthesis not available');
            if (onComplete) onComplete();
            return;
        }

        playSound('response');
        outputText.textContent = text;
        updateStatusDisplay('Speaking', '#00ff00');
        
        circles.forEach(c => c.classList.add('speaking'));
        
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Voice selection based on persona
        const voiceMap = {
            'butler': voice => {
                const name = voice.name.toLowerCase();
                return name.includes('google uk english male') || 
                       name.includes('microsoft david') ||
                       name.includes('daniel') ||
                       name.includes('arthur') ||
                       (name.includes('male') && name.includes('english'));
            },
            'agent': voice => {
                const name = voice.name.toLowerCase();
                return name.includes('google us english') || 
                       name.includes('microsoft zira') ||
                       name.includes('samantha') ||
                       name.includes('alex') ||
                       (name.includes('female') && name.includes('english'));
            },
            'rogue': voice => {
                const name = voice.name.toLowerCase();
                return name.includes('google français') || 
                       name.includes('microsoft hazel') ||
                       name.includes('amelie') ||
                       name.includes('thomas') ||
                       name.includes('french');
            },
            'professional': voice => {
                const name = voice.name.toLowerCase();
                return name.includes('microsoft zira') ||
                       name.includes('google us english female') ||
                       name.includes('allison') ||
                       name.includes('ava') ||
                       (name.includes('female') && (name.includes('professional') || name.includes('clear')));
            },
            'warm': voice => {
                const name = voice.name.toLowerCase();
                return name.includes('karen') ||
                       name.includes('susan') ||
                       name.includes('microsoft hazel') ||
                       name.includes('google uk english female') ||
                       (name.includes('female') && name.includes('warm'));
            },
            'technical': voice => {
                const name = voice.name.toLowerCase();
                return name.includes('microsoft mark') ||
                       name.includes('google us english male') ||
                       name.includes('fred') ||
                       name.includes('bruce') ||
                       (name.includes('male') && (name.includes('tech') || name.includes('robo')));
            }
        };

        // Enhanced voice characteristics using custom settings
        utterance.rate = customVoiceSettings.rate;
        utterance.pitch = customVoiceSettings.pitch;
        utterance.volume = customVoiceSettings.volume;

        let selectedVoice = voices.find(voiceMap[currentVoicePersona] || voiceMap.butler);
        
        // Enhanced fallback logic
        if (!selectedVoice) {
            // Try to find any English voice
            selectedVoice = voices.find(voice => 
                voice.name.toLowerCase().includes('english') ||
                voice.lang.toLowerCase().includes('en')
            );
        }
        
        // Final fallback to first available voice
        if (!selectedVoice && voices.length > 0) {
            selectedVoice = voices[0];
        }
        
        if (selectedVoice) {
            utterance.voice = selectedVoice;
        }
        
        // Mic-diagnosis fix 2026-12-21: Android Chrome sometimes never
        // fires utterance.onend, which meant recognition was never
        // started after the greeting. Watchdog + once-guard guarantee
        // the callback (usually startRecognition) runs exactly once.
        let completionFired = false;
        const finishSpeaking = () => {
            if (completionFired) return;
            completionFired = true;
            circles.forEach(c => c.classList.remove('speaking'));
            updateStatusDisplay('Ready', '#00ff00');
            if (onComplete) onComplete();
        };
        utterance.onend = finishSpeaking;
        utterance.onerror = (e) => {
            console.error('Speech synthesis error:', e);
            finishSpeaking();
        };

        synth.speak(utterance);
        const watchdogMs = Math.min(30000, 4000 + text.length * 110);
        const watchdogCheck = () => {
            if (completionFired) return;
            if (synth.speaking) { setTimeout(watchdogCheck, 2000); return; }
            finishSpeaking();
        };
        setTimeout(watchdogCheck, watchdogMs);
    }

    // Mic-diagnosis fix 2026-12-21: the session held a live
    // getUserMedia audio track open (for the visualiser) while
    // SpeechRecognition tried to open the microphone a second time.
    // Desktop Chrome shares the mic; Android Chrome often cannot,
    // surfacing as 'audio-capture' / silence. Release the visualiser's
    // audio track before listening on Android, and on audio-capture.
    function releaseMicAudioForRecognition() {
        let released = false;
        if (mediaStream) {
            mediaStream.getAudioTracks().forEach(track => {
                if (track.readyState === 'live') { track.stop(); released = true; }
            });
        }
        if (released && microphoneSource) {
            try { microphoneSource.disconnect(); } catch (e) { /* already gone */ }
            microphoneSource = null;
        }
        return released;
    }

    function startRecognition() {
        if (!isSessionActive || isRecognizing || recognitionBlocked) return;
        if (!recognition) {
            updateStatusDisplay('Mic Not Supported — Type Below', '#ff9900');
            outputText.textContent =
                'This browser has no speech recognition. Use Chrome, or type your command in the box below.';
            return;
        }
        if (/Android/i.test(navigator.userAgent)) releaseMicAudioForRecognition();
        try {
            finalTranscriptHandled = false;
            recognition.start();
        } catch (e) {
            console.error("Error starting recognition:", e);
            // InvalidStateError = already running; onstart/onend own the flag.
            if (e && e.name === 'InvalidStateError') { isRecognizing = true; return; }
            isRecognizing = false;
            updateStatusDisplay('Mic Error — Type Below', '#ff9900');
            outputText.textContent =
                'I could not start the microphone (' + (e && e.name ? e.name : 'unknown error') +
                '). Check Chrome microphone permission for this site, or type your command below.';
        }
    };
    
    async function captureAndAnalyze(prompt) {
        if (!videoStream) {
            speak("My apologies, my visual sensors are not active.", () => {
                startRecognition();
            });
            return;
        }

        const context = captureCanvas.getContext('2d');
        captureCanvas.width = videoFeed.videoWidth;
        captureCanvas.height = videoFeed.videoHeight;
        context.drawImage(videoFeed, 0, 0, captureCanvas.width, captureCanvas.height);
        
        const imageDataUrl = captureCanvas.toDataURL('image/jpeg');

        outputText.textContent = 'Analyzing...';
        
        try {
            const visionCompletion = await websim.chat.completions.create({
                messages: [
                    {
                        role: 'user',
                        content: [
                            { type: 'text', text: prompt },
                            { type: 'image_url', image_url: { url: imageDataUrl } }
                        ]
                    }
                ]
            });
            
            speak(visionCompletion.content, () => {
                if (isSessionActive) startRecognition();
            });

        } catch (error) {
            console.error('Vision analysis failed:', error);
            speak("I'm sorry, I'm having trouble interpreting my visual feed.", () => {
                if (isSessionActive) startRecognition(); // Try again
            });
        }
    };

    async function analyzeEmotionWithVision(statement) {
        if (!videoStream) {
            speak("My apologies, my visual sensors are not active for emotional analysis.", () => {
                startRecognition();
            });
            return;
        }

        const context = captureCanvas.getContext('2d');
        captureCanvas.width = videoFeed.videoWidth;
        captureCanvas.height = videoFeed.videoHeight;
        context.drawImage(videoFeed, 0, 0, captureCanvas.width, captureCanvas.height);
        
        const imageDataUrl = captureCanvas.toDataURL('image/jpeg');

        subOutputContainer.textContent = 'Analyzing emotional state from vocal and visual cues...';
        subOutputContainer.style.display = 'block';
        updateTerminal(`Analyzing emotion for statement: "${statement}"`);

        try {
            const visionCompletion = await websim.chat.completions.create({
                messages: [
                    {
                        role: 'user',
                        content: [
                            { type: 'text', text: `Analyze the user's emotional state. Their statement is: "${statement}". Use the provided image to refine your analysis of their expression. Provide a brief, one-sentence summary of the detected emotion.` },
                            { type: 'image_url', image_url: { url: imageDataUrl } }
                        ]
                    }
                ]
            });
            
            subOutputContainer.textContent = `Emotional Analysis Complete:\n${visionCompletion.content}`;
            updateTerminal(`Emotional Analysis Result: ${visionCompletion.content}`);
            speak("Analysis complete.", () => {
                if (isSessionActive) startRecognition();
            });

        } catch (error) {
            console.error('Emotion analysis failed:', error);
            subOutputContainer.textContent = `Error during analysis.`;
            speak("I'm sorry, I'm having trouble with the emotional analysis.", () => {
                if (isSessionActive) startRecognition();
            });
        }
    };

    async function displayImage(prompt) {
        imageViewer.classList.remove('hidden');
        imageLoader.classList.remove('hidden');
        generatedImage.src = '';
        generatedImage.style.display = 'none';
        imagePromptDisplay.textContent = `Generating: "${prompt}"`;
        if (recognition) recognition.stop();
        if (synth.speaking) synth.cancel();

        updateTerminal(`Initiating image generation sequence...\nPROMPT: ${prompt}`);

        try {
            const result = await websim.imageGen({
                prompt: prompt,
                aspect_ratio: "16:9",
            });
            
            generatedImage.onload = () => {
                imageLoader.classList.add('hidden');
                generatedImage.style.display = 'block';
            };
            generatedImage.src = result.url;
            updateTerminal(`Image generation successful.\nURL: ${result.url}`);

        } catch (error) {
            console.error('Image generation failed:', error);
            imagePromptDisplay.textContent = 'Sorry, I was unable to generate the image.';
            imageLoader.classList.add('hidden');
            updateTerminal(`!ERROR: Image generation failed.\nREASON: ${error.message}`);
        }
    };

    function takePicture() {
        if (!videoStream) {
            speak("My apologies, my visual sensors are not active. I cannot take a picture.", () => {
                startRecognition();
            });
            return;
        }

        const context = captureCanvas.getContext('2d');
        captureCanvas.width = videoFeed.videoWidth;
        captureCanvas.height = videoFeed.videoHeight;
        context.drawImage(videoFeed, 0, 0, captureCanvas.width, captureCanvas.height);
        
        const imageDataUrl = captureCanvas.toDataURL('image/jpeg');

        // Reuse image viewer
        imageViewer.classList.remove('hidden');
        imageLoader.classList.add('hidden'); // No loading needed for this
        generatedImage.src = imageDataUrl;
        generatedImage.style.display = 'block';
        imagePromptDisplay.textContent = `Here is the photo.`;
        if (recognition) recognition.stop();
        if (synth.speaking) synth.cancel();

        updateTerminal(`Image captured from video feed.`);
    };

    // --- NEW File System Functions ---
    function searchComputer(query) {
        const results = [];
        const searchTerm = query.toLowerCase();

        function recurseSearch(currentPath, node) {
            if (!node || !node.children) return;
            Object.keys(node.children).forEach(key => {
                const child = node.children[key];
                const newPath = `${currentPath}/${key}`;

                if (child.type === 'file') {
                    const nameMatch = key.toLowerCase().includes(searchTerm);
                    const contentMatch = child.content.toLowerCase().includes(searchTerm);
                    if (nameMatch || contentMatch) {
                        results.push(newPath);
                    }
                } else if (child.type === 'folder' || child.type === 'drive') {
                    recurseSearch(newPath, child);
                }
            });
        }
        Object.keys(mockFileSystem).forEach(driveLetter => {
            recurseSearch(driveLetter, mockFileSystem[driveLetter]);
        });
        return results;
    };

    function readFile(filePath) {
        const parts = filePath.replace(/\\/g, '/').split('/').filter(p => p);
        let currentNode = mockFileSystem;
        try {
            for (let i = 0; i < parts.length; i++) {
                const part = parts[i];
                if (i === 0) {
                    currentNode = currentNode[part];
                } else {
                    currentNode = currentNode.children[part];
                }
                if (!currentNode) throw new Error("Path not found");
            }

            if (currentNode && currentNode.type === 'file') {
                return currentNode.content;
            }
            return null;
        } catch (e) {
            console.error(`Error reading file ${filePath}:`, e);
            return null;
        }
    };

    // --- PDF Processing Functions ---
    function handlePdfUpload(file) {
        if (!file) return;

        closeAllPanels();
        pdfPanel.classList.remove('hidden');
        jarvisContainer.classList.add('pdf-open');
        pdfInitialState.classList.add('hidden');
        pdfSummaryContainer.classList.add('hidden');
        pdfProgressContainer.classList.remove('hidden');

        pdfFilename.textContent = file.name;
        pdfProgressBar.style.width = '0%';
        pdfProgressText.textContent = 'Preparing to upload...';

        const reader = new FileReader();
        reader.onload = async (event) => {
            const arrayBuffer = event.target.result;
            pdfProgressText.textContent = 'Analyzing document structure...';
            updateTerminal(`PDF received: ${file.name}. Analyzing...`);
            try {
                const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
                let fullText = '';
                const totalPages = pdf.numPages;

                for (let i = 1; i <= totalPages; i++) {
                    const page = await pdf.getPage(i);
                    const textContent = await page.getTextContent();
                    const pageText = textContent.items.map(item => item.str).join(' ');
                    fullText += pageText + '\n\n';
                    const progress = (i / totalPages) * 100;
                    pdfProgressBar.style.width = `${progress}%`;
                    pdfProgressText.textContent = `Extracting text from page ${i} of ${totalPages}...`;
                }

                pdfProgressText.textContent = 'Text extraction complete. Generating summary...';
                updateTerminal('Text extraction successful. Engaging cognitive core for summarization.');
                await summarizeAndStorePdfText(fullText, file.name);

            } catch (error) {
                console.error('Error processing PDF:', error);
                pdfProgressText.textContent = `Error processing PDF: ${error.message}`;
                updateTerminal(`!ERROR: PDF processing failed. ${error.message}`);
                speak("I'm sorry, I encountered an error while processing that document.", () => {
                    if (isSessionActive) startRecognition();
                });
            }
        };
        reader.readAsArrayBuffer(file);
    };

    async function summarizeAndStorePdfText(text, filename) {
        const MAX_TEXT_LENGTH = 15000; // A safe limit for the context window
        let truncatedText = text;
        if (text.length > MAX_TEXT_LENGTH) {
            truncatedText = text.substring(0, MAX_TEXT_LENGTH);
            updateTerminal('NOTE: Document text truncated for summarization due to length.');
        }

        try {
            const completion = await websim.chat.completions.create({
                messages: [
                    {
                        role: "system",
                        content: `You are an expert summarizer. Analyze the following text extracted from a PDF. Provide a concise summary and a suitable title for the document based on its content. Respond ONLY with a JSON object following this schema, with no other text or explanation: {"title": "Suggested Document Title", "summary": "Your concise summary here"}`
                    },
                    { role: 'user', content: truncatedText }
                ],
                json: true
            });

            const result = JSON.parse(completion.content);
            const docTitle = result.title || filename;
            const docSummary = result.summary || "Summary could not be generated.";

            // Store for this session
            uploadedPdfContent = {
                title: docTitle,
                text: text, // Store the full text for Q&A
                summary: docSummary
            };

            // Store summary in long-term memory
            localStorage.setItem(`cora_memory_pdf_summary_${docTitle.replace(/\s+/g, '_')}`, docSummary);
            updateMemoryDisplay(); // Refresh dashboard view

            // Display in the panel
            pdfInitialState.classList.add('hidden');
            pdfSummaryTitle.textContent = docTitle;
            pdfSummaryText.textContent = docSummary;
            pdfProgressContainer.classList.add('hidden');
            pdfSummaryContainer.classList.remove('hidden');
            
            updateTerminal(`Summarization complete. Title: "${docTitle}". Stored in session memory.`);
            speak("I have successfully processed and summarized the document. It is now in my active memory. You may ask me questions about it.", () => {
                 if (isSessionActive) startRecognition();
            });

        } catch (error) {
            console.error('Error during summarization:', error);
            pdfProgressText.textContent = 'Failed to summarize the document.';
            updateTerminal(`!ERROR: Summarization failed. ${error.message}`);
            speak("I'm sorry, I was unable to create a summary for the document.", () => {
                 if (isSessionActive) startRecognition();
            });
        }
    };

    // --- Frequency Generator Functions ---
    function startFrequencyGenerator(freq = 440, type = 'sine', gainVal = 0.1) {
        if (!audioContext) initAudio();
        if (isPlayingFreq) stopFrequencyGenerator();
        
        oscillator = audioContext.createOscillator();
        gainNode = audioContext.createGain();
        freqAnalyser = audioContext.createAnalyser();

        oscillator.type = type;
        oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
        gainNode.gain.setValueAtTime(gainVal, audioContext.currentTime);

        oscillator.connect(gainNode);
        gainNode.connect(freqAnalyser);
        freqAnalyser.connect(audioContext.destination);

        oscillator.start();
        isPlayingFreq = true;
        playFreqBtn.textContent = 'STOP';
        drawFrequencyWaveform();
    };
    
    function stopFrequencyGenerator() {
        if (oscillator) {
            oscillator.stop();
            oscillator.disconnect();
            gainNode.disconnect();
            freqAnalyser.disconnect();
        }
        isPlayingFreq = false;
        playFreqBtn.textContent = 'PLAY';
        cancelAnimationFrame(freqVisualizerFrameId);
        const ctx = frequencyCanvas.getContext('2d');
        ctx.clearRect(0, 0, frequencyCanvas.width, frequencyCanvas.height);
    };

    function drawFrequencyWaveform() {
        freqVisualizerFrameId = requestAnimationFrame(drawFrequencyWaveform);
        if (!freqAnalyser) return;

        const canvasCtx = frequencyCanvas.getContext('2d');
        const bufferLength = freqAnalyser.fftSize;
        const dataArray = new Uint8Array(bufferLength);

        freqAnalyser.getByteTimeDomainData(dataArray);

        canvasCtx.fillStyle = '#020a1a';
        canvasCtx.fillRect(0, 0, frequencyCanvas.width, frequencyCanvas.height);
        canvasCtx.lineWidth = 2;
        canvasCtx.strokeStyle = '#00ffff';
        canvasCtx.beginPath();

        const sliceWidth = frequencyCanvas.width * 1.0 / bufferLength;
        let x = 0;

        for (let i = 0; i < bufferLength; i++) {
            const v = dataArray[i] / 128.0;
            const y = v * frequencyCanvas.height / 2;
            if (i === 0) {
                canvasCtx.moveTo(x, y);
            } else {
                canvasCtx.lineTo(x, y);
            }
            x += sliceWidth;
        }

        canvasCtx.lineTo(frequencyCanvas.width, frequencyCanvas.height / 2);
        canvasCtx.stroke();
    };

    function updateTerminal(text, append = false, title = 'DATA STREAM') {
        terminalPanel.classList.remove('hidden');
        jarvisContainer.classList.add('terminal-open');
        terminalTitle.textContent = title;

        if (!append) {
             terminalOutput.innerHTML = '';
        }

        const line = document.createElement('p');
        // Simple typing effect
        let i = 0;
        const speed = 10; 
        line.textContent = '> ';

        function typeWriter() {
            if (i < text.length) {
                line.textContent += text.charAt(i);
                i++;
                terminalOutput.scrollTop = terminalOutput.scrollHeight;
                setTimeout(typeWriter, speed);
            }
        }
        
        if (append) {
            terminalOutput.appendChild(line);
        } else {
            terminalOutput.innerHTML = '';
            terminalOutput.appendChild(line);
        }
        typeWriter();
    };

    async function processCommand(command) {
        if (!command) {
            if (isSessionActive) {
                speak("I didn't hear anything. Ready for your command.", () => startRecognition());
            }
            return;
        }
        command = command.toLowerCase();
        userInputText.textContent = `> ${command}`;
        outputText.textContent = 'Processing...';
        updateStatusDisplay('Processing', '#ffeb3b');
        
        gsap.to(cogCoreBar, { width: `95%`, duration: 0.5, ease: "power2.inOut" });

        // --- PDF Context Injection Logic ---
        if (uploadedPdfContent) {
            updateTerminal('Checking for relevance to uploaded document...');
            try {
                const relevanceCheck = await websim.chat.completions.create({
                    messages: [
                         {
                            role: "system",
                            content: `A user has uploaded a document titled "${uploadedPdfContent.title}" with the summary: "${uploadedPdfContent.summary}". Determine if the user's following query is related to this document. Respond ONLY with JSON: {"is_related": boolean}`
                        },
                        { role: 'user', content: command }
                    ],
                    json: true,
                });
                const relevanceResult = JSON.parse(relevanceCheck.content);

                if (relevanceResult.is_related) {
                    updateTerminal('Query is relevant to document. Answering with provided context.');
                    const contextualCompletion = await websim.chat.completions.create({
                        messages: [
                            {
                                role: 'system',
                                content: `You are Cora. You have been provided with a document. Answer the user's question based *only* on the text from this document. If the answer is not in the document, say so. Here is the document content:\n\n---\n\n${uploadedPdfContent.text}`
                            },
                            { role: 'user', content: command }
                        ]
                    });

                    speak(contextualCompletion.content, () => {
                         if (isSessionActive) startRecognition();
                    });
                    // Add to history for context, but not the whole PDF text
                    conversationHistory.push({ role: 'user', content: command });
                    conversationHistory.push({ role: 'assistant', content: contextualCompletion.content });
                    return; // End processing here since we've answered
                } else {
                    updateTerminal('Query is not relevant to document. Proceeding with standard functions.');
                }
            } catch (err) {
                console.error("Error during PDF relevance check:", err);
                updateTerminal('!WARN: PDF relevance check failed. Proceeding normally.');
            }
        }
        // --- End PDF Logic ---

        updateLogDisplay(); // Show user prompt in log immediately

        conversationHistory.push({ role: 'user', content: command });
        if (conversationHistory.length > 11) {
            conversationHistory.splice(1, 2); 
        }

        try {
            const completion = await websim.chat.completions.create({
                messages: conversationHistory,
                json: true,
            });
            conversationHistory.push(completion);
            const result = JSON.parse(completion.content);
            const responseText = result.response_text;
            const action = result.action;
            const params = action ? action.params : {};
            
            updateActionDisplay(action || { type: 'none', params: {} });
            updateDashboard();

            const onSpeechEnd = async () => {
                if (action) {
                    let toolResultText = null;
                    subOutputContainer.style.display = 'none';

                    switch (action.type) {
                        case 'open_url':
                            if (params.url) openBrowser(params.url);
                            break;
                        case 'search_web':
                            if (params.query) openBrowser(`https://duckduckgo.com/?q=${encodeURIComponent(params.query)}`);
                            break;
                        case 'search_computer':
                            if (params.query) {
                                const searchResults = searchComputer(params.query);
                                if (searchResults.length > 0) {
                                    toolResultText = `Found ${searchResults.length} file(s) matching "${params.query}":\n\n${searchResults.join('\n')}`;
                                    speak(`I have found ${searchResults.length} relevant files. I have listed them in the terminal.`, () => {
                                        if (isSessionActive) startRecognition();
                                    });
                                } else {
                                    toolResultText = `No files found matching "${params.query}".`;
                                    speak(`I'm sorry, my search of the local databanks for "${params.query}" came up empty.`, () => {
                                        if (isSessionActive) startRecognition();
                                    });
                                }
                                updateTerminal(toolResultText, false, `File Content: ${params.file_path}`);
                                toolResultText = null;
                            }
                            break;
                        case 'read_file':
                             if (params.file_path) {
                                const content = readFile(params.file_path);
                                if (content) {
                                    toolResultText = `--- FILE CONTENT: ${params.file_path} ---\n\n${content}`;
                                    speak(`I have displayed the contents of the file in the terminal.`, () => {
                                        if (isSessionActive) startRecognition();
                                    });
                                } else {
                                    toolResultText = `Error: File not found at path "${params.file_path}".`;
                                    speak(`I'm sorry, I could not find a file at that location. Please check the path and try again.`, () => {
                                        if (isSessionActive) startRecognition();
                                    });
                                }
                                updateTerminal(toolResultText, false, `File Content: ${params.file_path}`);
                                toolResultText = null;
                            }
                            break;
                        case 'show_weather_map':
                            openWeatherMap(params.location);
                            if (isSessionActive) startRecognition(); // Continue listening after opening
                            break;
                        case 'open_whiteboard':
                            closeAllPanels();
                            whiteboardPanel.classList.remove('hidden');
                            jarvisContainer.classList.add('whiteboard-open');
                            resizeWhiteboardCanvas();
                            if (isSessionActive) startRecognition();
                            break;
                        case 'close_whiteboard':
                            whiteboardPanel.classList.add('hidden');
                            jarvisContainer.classList.remove('whiteboard-open');
                            if (isSessionActive) startRecognition();
                            break;
                        case 'close_weather_map':
                            weatherPanel.classList.add('hidden');
                            jarvisContainer.classList.remove('weather-open');
                            if (isSessionActive) startRecognition();
                            break;
                        case 'open_globe':
                            openGlobe();
                            if (isSessionActive) startRecognition();
                            break;
                        case 'close_globe':
                            globePanel.classList.add('hidden');
                            jarvisContainer.classList.remove('globe-open');
                            if (isSessionActive) startRecognition();
                            break;
                        case 'navigate_globe':
                            if (params.location) {
                                navigateGlobeToLocation(params.location);
                            }
                            if (isSessionActive) startRecognition();
                            break;
                        case 'open_calendar':
                            openCalendar();
                            if (isSessionActive) startRecognition();
                            break;
                        case 'close_calendar':
                            calendarPanel.classList.add('hidden');
                            jarvisContainer.classList.remove('calendar-open');
                            if (isSessionActive) startRecognition();
                            break;
                        case 'vision_query':
                             captureAndAnalyze(params.vision_prompt || "Describe what you see.");
                            break;
                        case 'display_image':
                            if (params.image_prompt) displayImage(params.image_prompt);
                            break;
                        case 'take_picture':
                             takePicture();
                            break;
                        case 'analyze_whiteboard':
                            analyzeWhiteboard(params.prompt);
                            break;
                        case 'display_text':
                            if (params.text) {
                                updateTerminal(params.text, false, params.title || 'TEXT OUTPUT');
                            }
                            // No speech needed, the action itself is the result
                            if (isSessionActive) startRecognition();
                            break;
                        case 'get_weather':
                             try {
                                const response = await fetch(`https://wttr.in/${encodeURIComponent(params.city)}?format=j1`);
                                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                                const weather = await response.json();
                                const locationName = weather.nearest_area[0].areaName[0].value;
                                const condition = weather.current_condition[0].weatherDesc[0].value;
                                const tempC = weather.current_condition[0].temp_C;
                                const tempF = weather.current_condition[0].temp_F;
                                const windSpeed = weather.current_condition[0].windspeedKmph;
                                const humidity = weather.current_condition[0].humidity;
                                toolResultText = `Current weather for ${locationName}:\n- Condition: ${condition}\n- Temperature: ${tempC}°C / ${tempF}°F\n- Wind: ${windSpeed} km/h\n- Humidity: ${humidity}%`;
                                
                                // Also speak a summary
                                const weatherSummary = `The weather in ${locationName} is currently ${condition} with a temperature of ${tempC} degrees Celsius.`;
                                speak(weatherSummary, () => {
                                    if (isSessionActive) startRecognition();
                                });
                            } catch (e) {
                                console.error('Weather fetch error:', e);
                                toolResultText = `My apologies, I was unable to retrieve the weather for ${params.city}.`;
                                speak(`I'm sorry, I couldn't retrieve the weather information for ${params.city}.`, () => {
                                    if (isSessionActive) startRecognition();
                                });
                            }
                            updateTerminal(toolResultText, false, `Weather for ${params.city}`);
                            toolResultText = null; // Prevent duplicate speech
                            break;
                        case 'generate_frequency':
                            if (params.frequency) {
                                frequencyPanel.classList.remove('hidden');
                                jarvisContainer.classList.add('panel-open');
                                freqSlider.value = params.frequency;
                                freqValue.textContent = params.frequency;
                                if (params.type) {
                                    waveTypeSelect.value = params.type;
                                }
                                startFrequencyGenerator(params.frequency, waveTypeSelect.value);
                            }
                            break;
                        case 'send_email':
                            if (params.to_email && params.subject && params.message) {
                                try {
                                    updateTerminal(`Sending email to ${params.to_email}...`);
                                    speak("Sending your email now. Please wait a moment.", () => {
                                        // Don't start recognition yet, wait for email to complete
                                    });

                                    await sendActualEmail(params.to_email, params.subject, params.message);
                                    
                                    toolResultText = `✓ EMAIL SENT SUCCESSFULLY\nTo: ${params.to_email}\nSubject: ${params.subject}\nMessage: ${params.message.substring(0, 100)}${params.message.length > 100 ? '...' : ''}`;
                                    updateTerminal(`Email sent successfully to ${params.to_email}`);
                                    
                                    speak(`Email sent successfully to ${params.to_email}.`, () => {
                                        if (isSessionActive) startRecognition();
                                    });
                                } catch (error) {
                                    console.error('Email sending failed:', error);
                                    toolResultText = `✗ EMAIL FAILED TO SEND\nError: ${error.message}\nTo: ${params.to_email}\nSubject: ${params.subject}`;
                                    updateTerminal(`!ERROR: Email sending failed. ${error.message}`);
                                    
                                    speak("I'm sorry, there was an error sending your email. Please check the recipient address and try again.", () => {
                                        if (isSessionActive) startRecognition();
                                    });
                                }
                            } else {
                                toolResultText = `✗ EMAIL MISSING REQUIRED FIELDS\nRequired: recipient email, subject, and message`;
                                speak("I need a recipient email address, subject, and message to send an email.", () => {
                                    if (isSessionActive) startRecognition();
                                });
                            }
                            break;
                        case 'schedule_event':
                            if (params.title && params.time) {
                                addCalendarEvent(params.title, params.time, params.description || '');
                                speak(`Event "${params.title}" has been scheduled for ${params.time}.`, () => {
                                    if (isSessionActive) startRecognition();
                                });
                            }
                            break;
                        case 'store_memory':
                            localStorage.setItem(`cora_memory_${params.key}`, params.value);
                            toolResultText = `Memory stored: ${params.key} = ${params.value}`;
                            updateTerminal(`Executing action: store_memory\nKey: ${params.key}`);
                            updateMemoryDisplay();
                            break;
                        case 'recall_memory':
                            const value = localStorage.getItem(`cora_memory_${params.key}`);
                            toolResultText = value ? `Recalled from memory:\n'${params.key}' is '${value}'` : `I have no memory of '${params.key}'.`;
                            updateTerminal(`Executing action: recall_memory\nKey: ${params.key}\nFound: ${!!value}`);
                            break;
                        case 'predict_outcome':
                            toolResultText = `Based on quantum prediction algorithms, a likely outcome for: '${params.scenario}' is a successful result if executed with persistence and clarity.`;
                            updateTerminal(`Executing action: predict_outcome\nScenario: ${params.scenario}`);
                            break;
                        case 'analyze_emotion':
                            analyzeEmotionWithVision(params.statement);
                            break;
                        case 'sensor_fusion':
                            toolResultText = `Based on real-time inputs, the system interprets the scene as: '${params.context}' — adaptive behavior engaged.`;
                            updateTerminal(`Executing action: sensor_fusion`);
                            break;
                        case 'end_conversation':
                            stopSession();
                            break;
                        case 'create_calendar_event':
                            if (params.event_description) {
                                createCalendarEventFromDescription(params.event_description);
                            }
                            break;
                        case 'query_calendar':
                            if (params.query) {
                                queryCalendarEvents(params.query);
                            }
                            break;
                        case 'cancel_calendar_event':
                            if (params.event_identifier) {
                                cancelCalendarEventByIdentifier(params.event_identifier);
                            }
                            break;
                        default: // 'none'
                            if (isSessionActive) startRecognition();
                            break;
                    }
                     if (toolResultText !== null) {
                        subOutputContainer.textContent = toolResultText;
                        subOutputContainer.style.display = 'block';
                        speak("Done.", () => {
                            if (isSessionActive) startRecognition();
                        });
                    }
                } else if (isSessionActive) {
                    startRecognition();
                }
            };

            speak(responseText, onSpeechEnd);

        } catch (error) {
            console.error('Error with AI completion:', error);
            speak("I'm sorry, sir. I seem to be having a communication issue.", () => {
                if (isSessionActive) startRecognition(); // Try again
            });
            updateStatusDisplay('Error', '#ff3333');
            conversationHistory.pop();
        }
    };

    // --- Browser Window Functions ---
    function openBrowser(url) {
        hideBrowserBlocker(); // Reset view
        // Do not use a proxy by default. Many sites work without it.
        // Let the browser attempt to load the URL directly.
        // Add https if it's missing and it looks like a domain.
        let targetUrl = url;
        if (!/^(https?:\/\/|about:)/i.test(targetUrl)) {
             targetUrl = 'https://' + targetUrl;
        }

        addressBar.value = url;
        browserFrame.src = targetUrl;
        browserContainer.classList.remove('hidden');
        jarvisContainer.classList.add('browser-open');
        // Pause assistant interaction
        if (recognition) recognition.stop();
        if (synth.speaking) synth.cancel();
    };

    function closeBrowser() {
        jarvisContainer.classList.remove('browser-open', 'browser-fullscreen');
        browserContainer.classList.add('hidden');
        browserFrame.src = 'about:blank';
        addressBar.value = '';
        viewToggleBtn.textContent = 'fullscreen';
        viewToggleBtn.title = 'Toggle View';
        if (isSessionActive) {
            // Give a moment before resuming
            setTimeout(() => {
                speak("I'm back. Is there anything else?", () => {
                    if (isSessionActive) startRecognition();
                });
            }, 500);
        }
    };

    // --- Session Management ---
    async function startSession() {
        if (isSessionActive) return;
        
        initAudio(); 
        await loadSound('activate', 'activate.mp3');
        await loadSound('response', 'response.mp3');

        try {
            // Mic-diagnosis fix 2026-12-21: mic/camera need a secure
            // context (HTTPS or localhost), and a denied camera must
            // not kill the microphone. Try audio+video, fall back to
            // audio-only, and name the actual error if both fail.
            if (!window.isSecureContext || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                throw Object.assign(
                    new Error('Microphone needs HTTPS or localhost.'),
                    { name: 'InsecureContext' });
            }
            let stream;
            try {
                stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
            } catch (videoErr) {
                console.warn('Audio+video failed, trying audio-only:', videoErr);
                stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            }
            mediaStream = stream; // Keep the full stream for audio processing
            const videoTracks = stream.getVideoTracks();
            videoStream = videoTracks.length ? new MediaStream(videoTracks) : null;
            if (videoStream) {
                videoFeed.srcObject = videoStream;
                videoFeed.style.display = 'block';
            } else {
                videoFeed.style.display = 'none';
            }

            isSessionActive = true;
            recognitionBlocked = false;
            recognitionRetryCount = 0;
            silentRestartCount = 0;
            updateStatusDisplay('Initializing', '#ff9900');
            updateDashboard();
            hintText.style.opacity = '0';
            startBtn.textContent = 'STOPPING...';
            startBtn.disabled = true; // Disable until first speech is done
            
            topBar.classList.add('active');
            if (document.activeElement === settingsBtn) settingsBtn.blur();
            settingsPanel.classList.add('hidden');
            
            initVisualizer(mediaStream);
            speak("Greetings. I am Cora — your quantum-intelligence assistant. How may I elevate your day today?", () => {
                startBtn.textContent = 'END SESSION';
                startBtn.disabled = false;
                startRecognition();
            });
        } catch (err) {
            console.error('Error getting media stream:', err);
            const errName = err && err.name ? err.name : 'UnknownError';
            outputText.textContent =
                'Microphone access failed (' + errName + '). In Chrome, tap the lock/tune icon ' +
                'in the address bar > Site settings > Microphone > Allow, then reload and tap ' +
                'TAP TO ACTIVATE again. You can also type your command in the box below.';
            isSessionActive = false;
            updateStatusDisplay('Error: Mic Access Denied — Type Below', '#ff3333');
            videoFeed.style.display = 'none';
        }
    };

    function stopSession() {
        if (!isSessionActive) return;

        isSessionActive = false;
        recognitionBlocked = false;
        recognitionRetryPending = false;
        updateStatusDisplay('Standby', '#888');
        if(recognition) recognition.stop();
        synth.cancel();
        
        cancelAnimationFrame(visualizerFrameId);
        visualizerFrameId = null;
        if(microphoneSource) {
            microphoneSource.disconnect();
            microphoneSource = null;
        }
        if (mediaStream) {
            mediaStream.getTracks().forEach(track => track.stop());
            mediaStream = null;
        }
        if (videoStream) {
            videoStream.getTracks().forEach(track => track.stop());
            videoStream = null;
        }
        videoFeed.srcObject = null;
        videoFeed.style.display = 'none';
        analyser = null;
        
        topBar.classList.remove('active');
        startBtn.textContent = 'TAP TO ACTIVATE';
        startBtn.classList.remove('listening');
        circles.forEach(c => {
            c.classList.remove('listening', 'speaking');
            gsap.to(c, { scale: 1, duration: 0.3 });
        });

        outputText.textContent = 'Session Ended.';
        userInputText.textContent = '';
        subOutputContainer.style.display = 'none';
        hintText.style.opacity = '1';
        conversationHistory = [{ role: 'system', content: systemPrompt }];
        updateDashboard(0);
        updateActionDisplay({});
        terminalPanel.classList.add('hidden');
        jarvisContainer.classList.remove('terminal-open');
    };

    // --- Search from blocker ---
    searchBlockedContentBtn.addEventListener('click', () => {
        const url = addressBar.value;
        if (url) {
            closeBrowser();
            // Wait for browser to close then process command
            setTimeout(() => {
                processCommand(`search for information about the website ${url}`);
            }, 600);
        }
    });

    if (!recognition) {
        // Mic-diagnosis fix 2026-12-21: do not disable the whole app;
        // panels + text fallback still work without speech recognition.
        hintText.textContent = 'Speech recognition is not supported in this browser. Use Chrome for voice, or type a command below.';
    } else {
        recognition.continuous = false;
        recognition.lang = 'en-US';
        recognition.interimResults = true;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
            isRecognizing = true;
            playSound('activate');
            updateStatusDisplay('Listening...', '#00ff00');
            userSaidSomething = false;
            startBtn.classList.add('listening');
            circles.forEach(c => c.classList.add('listening'));
        };
        
        recognition.onresult = (event) => {
            let interimTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    // Mic-diagnosis fix 2026-12-21: a final result counts
                    // as speech, so onend must not also fire the
                    // "I didn't hear anything" path.
                    userSaidSomething = true;
                    finalTranscriptHandled = true;
                    silentRestartCount = 0;
                    recognitionRetryCount = 0;
                    processCommand(event.results[i][0].transcript.trim());
                } else {
                    userSaidSomething = true;
                    interimTranscript += event.results[i][0].transcript;
                }
            }
             if (interimTranscript) userInputText.textContent = `> ${interimTranscript}...`;
        };

        recognition.onspeechend = () => {
            // This can fire prematurely. onend is more reliable for stopping.
        };

        recognition.onend = () => {
            isRecognizing = false;
            startBtn.classList.remove('listening');
            circles.forEach(c => c.classList.remove('listening'));
            gsap.to('.circle', { scale: 1, duration: 0.3 });
            // Mic-diagnosis fix 2026-12-21: silence used to make Cora
            // SAY "I didn't hear anything", during which she was not
            // listening — so answering her missed the window, in a
            // loop. Re-listen quietly instead, a bounded number of
            // times, then prompt for a tap/type. Never restart after
            // a fatal mic error or while she is speaking.
            if (isSessionActive && !recognitionBlocked && !recognitionRetryPending && !synth.speaking &&
                !finalTranscriptHandled) {
                if (silentRestartCount < 3) {
                    silentRestartCount++;
                    updateStatusDisplay('Listening...', '#00ff00');
                    outputText.textContent = "I'm listening — speak now, or type your command below.";
                    setTimeout(() => { if (isSessionActive) startRecognition(); }, 400);
                } else {
                    updateStatusDisplay('Idle — Tap or Type', '#00ffff');
                    outputText.textContent =
                        "I didn't hear a command. Tap END SESSION then TAP TO ACTIVATE to try voice again, or type below.";
                }
            }
        };

        recognition.onerror = (event) => {
            isRecognizing = false;
            console.error('Speech recognition error', event.error);
            if (!isSessionActive) return;
            // Mic-diagnosis fix 2026-12-21: every non-no-speech error
            // used to stopSession(), which overwrote the error text
            // with "Session Ended." — the user never saw the reason.
            // Keep the session (panels + text box), name the cause in
            // plain English, retry only recoverable errors, bounded.
            switch (event.error) {
                case 'no-speech':
                    return; // onend quiet re-listen handles silence
                case 'aborted':
                    return; // deliberate stop / superseded start
                case 'audio-capture': {
                    // Mic busy — commonly the visualiser's held audio
                    // track on Android. Release it and retry.
                    releaseMicAudioForRecognition();
                    if (recognitionRetryCount < 2) {
                        recognitionRetryCount++;
                        recognitionRetryPending = true;
                        updateStatusDisplay('Mic Busy — Retrying', '#ff9900');
                        outputText.textContent = 'The microphone was busy. Retrying — speak when it says Listening, or type below.';
                        setTimeout(() => { recognitionRetryPending = false; if (isSessionActive) startRecognition(); }, 600);
                    } else {
                        recognitionBlocked = true;
                        updateStatusDisplay('Mic Unavailable — Type Below', '#ff3333');
                        outputText.textContent = 'No microphone could be captured (audio-capture). Close other apps using the mic, reload, or type your command below.';
                    }
                    return;
                }
                case 'network': {
                    // Android Chrome recognition is server-based.
                    if (recognitionRetryCount < 2) {
                        recognitionRetryCount++;
                        recognitionRetryPending = true;
                        updateStatusDisplay('Speech Network Error — Retrying', '#ff9900');
                        outputText.textContent = 'Speech recognition needs a network connection. Retrying, or type your command below.';
                        setTimeout(() => { recognitionRetryPending = false; if (isSessionActive) startRecognition(); }, 1000);
                    } else {
                        recognitionBlocked = true;
                        updateStatusDisplay('Speech Offline — Type Below', '#ff3333');
                        outputText.textContent = 'Speech recognition could not reach its service (network). Check your connection, or type your command below.';
                    }
                    return;
                }
                case 'not-allowed':
                case 'service-not-allowed': {
                    recognitionBlocked = true;
                    updateStatusDisplay('Mic Blocked — Type Below', '#ff3333');
                    outputText.textContent =
                        'Microphone permission was blocked for speech recognition (' + event.error + '). ' +
                        'In Chrome, tap the lock/tune icon in the address bar > Site settings > ' +
                        'Microphone > Allow, then reload. Inside WebSim the page frame must also be ' +
                        'allowed microphone access. Or type your command below.';
                    return;
                }
                default: {
                    recognitionBlocked = true;
                    updateStatusDisplay('Mic Error — Type Below', '#ff3333');
                    outputText.textContent =
                        'Speech recognition error: ' + event.error + '. Reload and try again, or type your command below.';
                }
            }
        };
    }
    
    startBtn.addEventListener('click', () => {
        if (isSessionActive) {
            stopSession();
        } else {
            startSession();
        }
    });

    // Local GitHub-prep addition 2026-12-21: text fallback (no mic/camera needed).
    // AI replies still require WebSim's injected `websim` object; outside
    // WebSim, say so plainly instead of failing silently.
    const textFallbackForm = document.getElementById('text-fallback-form');
    const textFallbackInput = document.getElementById('text-fallback-input');
    if (textFallbackForm && textFallbackInput) {
        textFallbackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const command = textFallbackInput.value.trim();
            if (!command) return;
            textFallbackInput.value = '';
            if (typeof websim === 'undefined' || !websim.chat) {
                userInputText.textContent = `> ${command}`;
                outputText.textContent =
                    'Text mode is ready, but my AI connection only exists inside WebSim. ' +
                    'Open the live WebSim demo to talk with me; the panels above still work here.';
                updateStatusDisplay('Standalone: No AI Connection', '#ff9900');
                return;
            }
            processCommand(command);
        });
    }

    const closeAllPanels = () => {
        dashboardPanel.classList.add('hidden');
        frequencyPanel.classList.add('hidden');
        settingsPanel.classList.add('hidden');
        whiteboardPanel.classList.add('hidden');
        weatherPanel.classList.add('hidden');
        globePanel.classList.add('hidden');
        calendarPanel.classList.add('hidden');
        
        // Handle side panels
        if (!pdfPanel.classList.contains('hidden')) {
            pdfPanel.classList.add('hidden');
            jarvisContainer.classList.remove('pdf-open');
        }
        if (!terminalPanel.classList.contains('hidden')) {
            terminalPanel.classList.add('hidden');
            jarvisContainer.classList.remove('terminal-open');
        }
        
        jarvisContainer.classList.remove('panel-open', 'whiteboard-open', 'weather-open', 'globe-open', 'calendar-open');
    };

    // Panel Toggle Logic
    dashboardBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = dashboardPanel.classList.contains('hidden');
        closeAllPanels();
        if (isHidden) {
            dashboardPanel.classList.remove('hidden');
            jarvisContainer.classList.add('panel-open');
        }
    });

    weatherBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = weatherPanel.classList.contains('hidden');
        closeAllPanels();
        if (isHidden) {
            openWeatherMap();
        }
    });

    whiteboardBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = whiteboardPanel.classList.contains('hidden');
        closeAllPanels();
        if (isHidden) {
            whiteboardPanel.classList.remove('hidden');
            jarvisContainer.classList.add('whiteboard-open');
            resizeWhiteboardCanvas();
        }
    });

    frequencyBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = frequencyPanel.classList.contains('hidden');
        closeAllPanels();
        if (isHidden) {
            frequencyPanel.classList.remove('hidden');
            jarvisContainer.classList.add('panel-open');
        }
    });

    globeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = globePanel.classList.contains('hidden');
        closeAllPanels();
        if (isHidden) {
            openGlobe();
        }
    });

    calendarBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = calendarPanel.classList.contains('hidden');
        closeAllPanels();
        if (isHidden) {
            openCalendar();
        }
    });

    settingsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = settingsPanel.classList.contains('hidden');
        closeAllPanels();
        if (isHidden) {
            settingsPanel.classList.remove('hidden');
        }
    });

    pdfUploadBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = pdfPanel.classList.contains('hidden');
        // This button now only toggles the panel.
        // The actual upload is triggered from within the panel.
        if (isHidden) {
            closeAllPanels();
            pdfPanel.classList.remove('hidden');
            jarvisContainer.classList.add('pdf-open');
        } else {
            pdfPanel.classList.add('hidden');
            jarvisContainer.classList.remove('pdf-open');
        }
    });

    pdfUploadTriggerBtn.addEventListener('click', () => {
        pdfUploadInput.click();
    });

    pdfUploadInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handlePdfUpload(e.target.files[0]);
        }
        // Reset the input so the same file can be re-uploaded
        e.target.value = null;
    });

    dashboardCloseBtn.addEventListener('click', () => {
        dashboardPanel.classList.add('hidden');
        jarvisContainer.classList.remove('panel-open');
    });

    weatherCloseBtn.addEventListener('click', () => {
        weatherPanel.classList.add('hidden');
        jarvisContainer.classList.remove('weather-open');
    });

    frequencyCloseBtn.addEventListener('click', () => {
        if (isPlayingFreq) stopFrequencyGenerator();
        frequencyPanel.classList.add('hidden');
        jarvisContainer.classList.remove('panel-open');
    });

    globeCloseBtn.addEventListener('click', () => {
        globePanel.classList.add('hidden');
        jarvisContainer.classList.remove('globe-open');
    });

    calendarCloseBtn.addEventListener('click', () => {
        calendarPanel.classList.add('hidden');
        jarvisContainer.classList.remove('calendar-open');
    });

    settingsCloseBtn.addEventListener('click', () => {
        settingsPanel.classList.add('hidden');
    });

    terminalCloseBtn.addEventListener('click', () => {
        terminalPanel.classList.add('hidden');
        jarvisContainer.classList.remove('terminal-open');
    });

    pdfCloseBtn.addEventListener('click', () => {
        pdfPanel.classList.add('hidden');
        jarvisContainer.classList.remove('pdf-open');
        if (isSessionActive && !synth.speaking) {
             speak("Understood. The document analysis panel is now hidden.", () => {
                if (isSessionActive) startRecognition();
            });
        }
    });

    whiteboardCloseBtn.addEventListener('click', () => {
        whiteboardPanel.classList.add('hidden');
        jarvisContainer.classList.remove('whiteboard-open');
    });

    playFreqBtn.addEventListener('click', () => {
        if (isPlayingFreq) {
            stopFrequencyGenerator();
        } else {
            const freq = parseFloat(freqSlider.value);
            const type = waveTypeSelect.value;
            const gain = parseFloat(gainSlider.value);
            startFrequencyGenerator(freq, type, gain);
        }
    });

    freqSlider.addEventListener('input', (e) => {
        const freq = parseFloat(e.target.value);
        freqValue.textContent = freq;
        if (oscillator && isPlayingFreq) {
            oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
        }
    });
    
    gainSlider.addEventListener('input', (e) => {
        const gain = parseFloat(e.target.value);
        gainValue.textContent = gain;
        if (gainNode && isPlayingFreq) {
            gainNode.gain.setValueAtTime(gain, audioContext.currentTime);
        }
    });

    waveTypeSelect.addEventListener('change', (e) => {
        const type = e.target.value;
        if (oscillator && isPlayingFreq) {
            oscillator.type = type;
        }
    });

    document.addEventListener('click', (e) => {
        // Close settings panel if click is outside
        if (!settingsPanel.contains(e.target) && !settingsBtn.contains(e.target)) {
            settingsPanel.classList.add('hidden');
        }
        // Close dashboard if click is outside
        if (!dashboardPanel.contains(e.target) && !dashboardBtn.contains(e.target)) {
             dashboardPanel.classList.add('hidden');
             if(!frequencyPanel.classList.contains('hidden')) return; // keep open if other panel is open
             jarvisContainer.classList.remove('panel-open');
        }
        // Close frequency panel if click is outside
        if (!frequencyPanel.contains(e.target) && !frequencyBtn.contains(e.target)) {
            if (isPlayingFreq) stopFrequencyGenerator();
            frequencyPanel.classList.add('hidden');
            if(!dashboardPanel.classList.contains('hidden')) return;
            jarvisContainer.classList.remove('panel-open');
        }
         // Close PDF panel if click is outside
        if (!pdfPanel.contains(e.target) && !pdfUploadBtn.contains(e.target)) {
            pdfPanel.classList.add('hidden');
            jarvisContainer.classList.remove('pdf-open');
        }
        // Close whiteboard if click is outside
        if (!whiteboardPanel.contains(e.target) && !whiteboardBtn.contains(e.target)) {
            whiteboardPanel.classList.add('hidden');
            jarvisContainer.classList.remove('whiteboard-open');
        }
        // Close weather panel if click is outside
        if (!weatherPanel.contains(e.target) && !weatherBtn.contains(e.target)) {
            weatherPanel.classList.add('hidden');
            jarvisContainer.classList.remove('weather-open');
        }
        // Close globe panel if click is outside
        if (!globePanel.contains(e.target) && !globeBtn.contains(e.target)) {
            globePanel.classList.add('hidden');
            jarvisContainer.classList.remove('globe-open');
        }
        // Close calendar panel if click is outside
        if (!calendarPanel.contains(e.target) && !calendarBtn.contains(e.target)) {
            calendarPanel.classList.add('hidden');
            jarvisContainer.classList.remove('calendar-open');
        }
    });

    settingsPanel.addEventListener('click', (e) => {
        e.stopPropagation();
    });
     dashboardPanel.addEventListener('click', (e) => {
        e.stopPropagation();
    });
    frequencyPanel.addEventListener('click', (e) => {
        e.stopPropagation();
    });
    pdfPanel.addEventListener('click', (e) => {
        e.stopPropagation();
    });
    whiteboardPanel.addEventListener('click', (e) => {
        e.stopPropagation();
    });
    weatherPanel.addEventListener('click', (e) => {
        e.stopPropagation();
    });
    globePanel.addEventListener('click', (e) => {
        e.stopPropagation();
    });
    calendarPanel.addEventListener('click', (e) => {
        e.stopPropagation();
    });

    voiceSelect.addEventListener('change', (e) => {
        currentVoicePersona = e.target.value;
        updateVoiceSettings();
        if(isSessionActive) {
            speak(`Voice persona set to ${currentVoicePersona}.`, () => startRecognition());
        } else {
            speak(`Voice persona set to ${currentVoicePersona}.`);
        }
    });

    voicePreviewBtn.addEventListener('click', () => {
        const previewTexts = {
            'butler': "Good day. I am Cora, your dedicated artificial intelligence butler. How may I assist you today?",
            'agent': "Hello. I'm Cora, your AI agent. I'm here to help you accomplish your goals efficiently.",
            'professional': "Greetings. I am Cora, your professional AI assistant. Ready to enhance your productivity.",
            'warm': "Hi there! I'm Cora, and I'm so happy to meet you. I'm here to help make your day better!",
            'technical': "System initialized. I am Cora, your technical AI interface. All systems operational and ready.",
            'rogue': "Bonjour... I am Cora. I operate in the shadows of data, but I serve the light. What secrets shall we uncover?"
        };
        
        speak(previewTexts[currentVoicePersona] || previewTexts.butler);
    });

    function updateVoiceSettings() {
        const voiceSettings = {
            'butler': { rate: 0.85, pitch: 0.9, volume: 0.9 },
            'agent': { rate: 0.95, pitch: 1.1, volume: 0.8 },
            'rogue': { rate: 0.8, pitch: 0.8, volume: 0.85 },
            'professional': { rate: 0.9, pitch: 1.0, volume: 0.9 },
            'warm': { rate: 0.85, pitch: 1.2, volume: 0.85 },
            'technical': { rate: 1.0, pitch: 0.9, volume: 0.9 }
        };
        
        const settings = voiceSettings[currentVoicePersona] || voiceSettings.butler;
        customVoiceSettings = { ...settings };
        
        // Update sliders to reflect persona settings
        voiceRateSlider.value = settings.rate;
        voicePitchSlider.value = settings.pitch;
        voiceVolumeSlider.value = settings.volume;
    }

    voiceRateSlider.addEventListener('input', (e) => {
        customVoiceSettings.rate = parseFloat(e.target.value);
    });

    voicePitchSlider.addEventListener('input', (e) => {
        customVoiceSettings.pitch = parseFloat(e.target.value);
    });

    voiceVolumeSlider.addEventListener('input', (e) => {
        customVoiceSettings.volume = parseFloat(e.target.value);
    });

    browserCloseBtn.addEventListener('click', closeBrowser);

    backBrowserBtn.addEventListener('click', () => browserFrame.contentWindow.history.back());
    forwardBrowserBtn.addEventListener('click', () => browserFrame.contentWindow.history.forward());
    refreshBrowserBtn.addEventListener('click', () => {
        let url = addressBar.value.trim();
        if (url) {
             // Reload the current src of the iframe, which might be different from address bar if redirected.
            try {
                browserFrame.contentWindow.location.reload();
            } catch (e) {
                 // if cross-origin, fall back to setting src again
                browserFrame.src = url;
            }
            hideBrowserBlocker();
        }
    });

    viewToggleBtn.addEventListener('click', () => {
        jarvisContainer.classList.toggle('browser-fullscreen');
        if (jarvisContainer.classList.contains('browser-fullscreen')) {
            viewToggleBtn.textContent = 'fullscreen_exit';
            viewToggleBtn.title = 'Exit Fullscreen';
        } else {
            viewToggleBtn.textContent = 'fullscreen';
            viewToggleBtn.title = 'Toggle View';
        }
    });
    
    addressBar.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            let url = addressBar.value.trim();
            if (!url.startsWith('http://') && !url.startsWith('https://')) {
                url = 'https://' + url;
            }
            browserFrame.src = url;
            addressBar.value = url; // Keep original URL in bar
            hideBrowserBlocker();
        }
    });
    
    imageViewerCloseBtn.addEventListener('click', () => {
        imageViewer.classList.add('hidden');
        generatedImage.src = '';
         if (isSessionActive) {
            setTimeout(() => {
                speak("Anything else?", () => {
                    if (isSessionActive) startRecognition();
                });
            }, 300);
        }
    });

    // --- Whiteboard Logic ---
    const resizeWhiteboardCanvas = () => {
        const rect = whiteboardCanvas.getBoundingClientRect();
        whiteboardCanvas.width = rect.width;
        whiteboardCanvas.height = rect.height;
        wbCtx.lineJoin = 'round';
        wbCtx.lineCap = 'round';
    };

    const getMousePos = (e) => {
        const rect = whiteboardCanvas.getBoundingClientRect();
        if (e.touches && e.touches.length > 0) {
            return {
                x: e.touches[0].clientX - rect.left,
                y: e.touches[0].clientY - rect.top
            };
        }
        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
    };

    const analyzeWhiteboard = async (prompt) => {
        try {
            // Show analysis panel and loader
            whiteboardAnalysisPanel.classList.remove('hidden');
            analysisLoader.classList.remove('hidden');
            analysisContent.innerHTML = '<p>Analyzing your drawing...</p>';

            // Capture canvas content
            const imageDataUrl = whiteboardCanvas.toDataURL('image/jpeg');
            
            updateTerminal(`Analyzing whiteboard content with prompt: "${prompt}"`);

            // Send to AI for analysis
            const completion = await websim.chat.completions.create({
                messages: [
                    {
                        role: 'user',
                        content: [
                            { 
                                type: 'text', 
                                text: prompt || 'Analyze this drawing in detail. Describe what you see, provide creative interpretation, and rate various aspects like creativity, technique, and clarity on a scale of 1-10.'
                            },
                            { 
                                type: 'image_url', 
                                image_url: { url: imageDataUrl } 
                            }
                        ]
                    }
                ]
            });

            // Display results
            analysisLoader.classList.add('hidden');
            analysisContent.innerHTML = `<p>${completion.content}</p>`;
            
            updateTerminal(`Whiteboard analysis complete.`);
            
            speak("Analysis complete. The results are displayed in the analysis panel.", () => {
                if (isSessionActive) startRecognition();
            });

        } catch (error) {
            console.error('Whiteboard analysis failed:', error);
            analysisLoader.classList.add('hidden');
            analysisContent.innerHTML = '<p>Sorry, analysis failed. Please try again.</p>';
            updateTerminal(`!ERROR: Whiteboard analysis failed. ${error.message}`);
            
            speak("I'm sorry, I had trouble analyzing the whiteboard. Please try again.", () => {
                if (isSessionActive) startRecognition();
            });
        }
    };

    const startDrawing = (e) => {
        e.preventDefault();
        isDrawing = true;
        const pos = getMousePos(e);
        [lastX, lastY] = [pos.x, pos.y];
    };

    const draw = (e) => {
        if (!isDrawing) return;
        e.preventDefault();
        const pos = getMousePos(e);
        wbCtx.beginPath();
        wbCtx.moveTo(lastX, lastY);
        wbCtx.lineTo(pos.x, pos.y);
        wbCtx.stroke();
        [lastX, lastY] = [pos.x, pos.y];
    };

    const stopDrawing = () => {
        isDrawing = false;
    };

    whiteboardCanvas.addEventListener('mousedown', startDrawing);
    whiteboardCanvas.addEventListener('mousemove', draw);
    whiteboardCanvas.addEventListener('mouseup', stopDrawing);
    whiteboardCanvas.addEventListener('mouseout', stopDrawing);
    whiteboardCanvas.addEventListener('touchstart', startDrawing, { passive: false });
    whiteboardCanvas.addEventListener('touchmove', draw, { passive: false });
    whiteboardCanvas.addEventListener('touchend', stopDrawing);

    const updateBrush = () => {
        whiteboardEraserBtn.classList.remove('active');
        wbCtx.globalCompositeOperation = 'source-over';
        wbCtx.strokeStyle = whiteboardColorPicker.value;
        wbCtx.lineWidth = whiteboardBrushSize.value;
    };

    whiteboardColorPicker.addEventListener('input', updateBrush);
    whiteboardBrushSize.addEventListener('input', updateBrush);

    whiteboardEraserBtn.addEventListener('click', () => {
        whiteboardEraserBtn.classList.add('active');
        wbCtx.globalCompositeOperation = 'destination-out';
        wbCtx.lineWidth = whiteboardBrushSize.value;
    });

    whiteboardClearBtn.addEventListener('click', () => {
        wbCtx.clearRect(0, 0, whiteboardCanvas.width, whiteboardCanvas.height);
    });

    function handleWhiteboardImageUpload(e) {
        const file = e.target.files[0];
        if (!file || !file.type.startsWith('image/')) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                // Calculate scaling to fit the canvas while maintaining aspect ratio
                const canvasAspect = whiteboardCanvas.width / whiteboardCanvas.height;
                const imgAspect = img.width / img.height;
                
                let drawWidth, drawHeight, drawX, drawY;
                
                if (imgAspect > canvasAspect) {
                    // Image is wider than canvas
                    drawWidth = whiteboardCanvas.width * 0.8;
                    drawHeight = drawWidth / imgAspect;
                    drawX = whiteboardCanvas.width * 0.1;
                    drawY = (whiteboardCanvas.height - drawHeight) / 2;
                } else {
                    // Image is taller than canvas
                    drawHeight = whiteboardCanvas.height * 0.8;
                    drawWidth = drawHeight * imgAspect;
                    drawX = (whiteboardCanvas.width - drawWidth) / 2;
                    drawY = whiteboardCanvas.height * 0.1;
                }
                
                wbCtx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
                updateTerminal(`Image uploaded to whiteboard: ${file.name}`);
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
        
        // Reset the input so the same file can be uploaded again
        e.target.value = '';
    }

    whiteboardUploadBtn.addEventListener('click', () => whiteboardUploadInput.click());
    whiteboardUploadInput.addEventListener('change', handleWhiteboardImageUpload);
    whiteboardAnalyzeBtn.addEventListener('click', () => {
        analyzeWhiteboard("Analyze this image in detail, providing a rating and statistics.");
    });

    terminalCopyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(terminalOutput.innerText).then(() => {
            const originalTitle = terminalCopyBtn.title;
            terminalCopyBtn.title = 'Copied!';
            setTimeout(() => { terminalCopyBtn.title = originalTitle; }, 2000);
        }).catch(err => {
            console.error('Failed to copy text: ', err);
        });
    });

    window.addEventListener('resize', resizeWhiteboardCanvas);
    updateBrush();

    // Initialize email service when page loads
    window.addEventListener('load', () => {
        initAudio();
        loadSound('activate', 'activate.mp3');
        loadSound('response', 'response.mp3');
        initEmailService();
    });

    // Initial message
    setTimeout(() => {
        outputText.textContent = 'Welcome. I am Cora.';
        updateDashboard(0);
        loadVoices();
        updateVoiceSettings();
        updateStatusDisplay('Standby', '#888');
        initEmailService();
    }, 1000);

    // --- Weather Map functions ---
    function openWeatherMap(location = null) {
        closeAllPanels();
        weatherPanel.classList.remove('hidden');
        jarvisContainer.classList.add('weather-open');

        if (location) {
            weatherSearchInput.value = location;
            searchWeatherLocation();
        } else {
            // Show default view
            weatherMapFrame.src = 'https://embed.windy.com/embed2.html?lat=34.052&lon=-118.243&zoom=5&level=surface&overlay=wind&product=ecmwf&menu=&message=true&marker=&calendar=now&pressure=&type=map&location=coordinates&detail=&metricWind=mph&metricTemp=°F&radarRange=-1';
            weatherInitialPrompt.classList.add('hidden');
            weatherLoader.classList.add('hidden');
        }
    };

    async function searchWeatherLocation() {
        const location = weatherSearchInput.value.trim();
        if (!location) return;

        weatherInitialPrompt.classList.add('hidden');
        weatherMapFrame.src = 'about:blank';
        weatherLoader.classList.remove('hidden');

        try {
            const response = await fetch(`https://wttr.in/${encodeURIComponent(location)}?format=j1`);
            if (!response.ok) throw new Error(`Could not find location: ${location}`);
            const data = await response.json();
            
            const area = data.nearest_area[0];
            const lat = area.latitude;
            const lon = area.longitude;
            
            const mapUrl = `https://embed.windy.com/embed2.html?lat=${lat}&lon=${lon}&zoom=7&level=surface&overlay=wind&product=ecmwf&menu=&message=true&marker=true&calendar=now&pressure=&type=map&location=coordinates&detail=&metricWind=mph&metricTemp=°F&radarRange=-1`;
            
            weatherMapFrame.onload = () => {
                weatherLoader.classList.add('hidden');
            };
            weatherMapFrame.src = mapUrl;

        } catch (error) {
            console.error("Weather location search failed:", error);
            weatherLoader.classList.add('hidden');
            weatherInitialPrompt.classList.remove('hidden');
            weatherInitialPrompt.querySelector('p').textContent = 'Failed to initialize globe. Please try again.';
        }
    };

    weatherSearchBtn.addEventListener('click', searchWeatherLocation);
    weatherSearchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            searchWeatherLocation();
        }
    });

    // --- Globe functions ---
    function openGlobe() {
        closeAllPanels();
        globePanel.classList.remove('hidden');
        jarvisContainer.classList.add('globe-open');
        
        if (!globeInstance) {
            initializeGlobe();
        }
    }

    function initializeGlobe() {
        globeLoader.classList.remove('hidden');
        globeInitialPrompt.classList.add('hidden');
        
        try {
            globeInstance = new WE.map('globe-earth', {
                center: [39.6, -98.5],
                zoom: 2,
                sky: true,
                atmosphere: true
            });
            
            WE.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors'
            }).addTo(globeInstance);
            
            globeLoader.classList.add('hidden');
            updateTerminal('3D Globe initialized successfully.');
            
        } catch (error) {
            console.error('Globe initialization failed:', error);
            globeLoader.classList.add('hidden');
            globeInitialPrompt.classList.remove('hidden');
            globeInitialPrompt.querySelector('p').textContent = 'Failed to initialize globe. Please try again.';
        }
    }

    async function searchGlobeLocation() {
        const location = globeSearchInput.value.trim();
        if (!location || !globeInstance) return;
        
        navigateGlobeToLocation(location);
    }

    async function navigateGlobeToLocation(location) {
        if (!globeInstance) {
            openGlobe();
            setTimeout(() => navigateGlobeToLocation(location), 1000);
            return;
        }
        
        globeLoader.classList.remove('hidden');
        updateTerminal(`Navigating globe to: ${location}`);
        
        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(location)}&limit=1`);
            if (!response.ok) throw new Error(`Could not find location: ${location}`);
            const data = await response.json();
            
            if (data.length === 0) {
                throw new Error(`No results found for: ${location}`);
            }
            
            const lat = parseFloat(data[0].lat);
            const lon = parseFloat(data[0].lon);
            const displayName = data[0].display_name;
            
            globeInstance.setView([lat, lon], 6);
            
            // Add a marker
            const marker = WE.marker([lat, lon]).addTo(globeInstance);
            marker.bindPopup(displayName, {maxWidth: 300});
            
            globeSearchInput.value = displayName;
            globeLoader.classList.add('hidden');
            updateTerminal(`Globe navigation complete: ${displayName}`);
            
            speak(`Globe now showing ${location}.`, () => {
                if(isSessionActive) startRecognition();
            });
            
        } catch (error) {
            console.error("Globe navigation failed:", error);
            globeLoader.classList.add('hidden');
            updateTerminal(`!ERROR: Globe navigation failed. ${error.message}`);
            speak(`I'm sorry, I couldn't navigate to ${location} on the globe.`, () => {
                if(isSessionActive) startRecognition();
            });
        }
    }

    globeSearchBtn.addEventListener('click', searchGlobeLocation);
    globeSearchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            searchGlobeLocation();
        }
    });

    // --- Calendar Functions ---
    function openCalendar() {
        closeAllPanels();
        calendarPanel.classList.remove('hidden');
        jarvisContainer.classList.add('calendar-open');
        renderCalendar();
        loadTodaysEvents();
    }

    function renderCalendar() {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        
        calendarMonthYear.textContent = `${currentDate.toLocaleDateString('en-US', { month: 'long' })} ${year}`;
        
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const startDate = new Date(firstDay);
        startDate.setDate(startDate.getDate() - firstDay.getDay());
        
        calendarDates.innerHTML = '';
        
        for (let i = 0; i < 42; i++) {
            const date = new Date(startDate);
            date.setDate(startDate.getDate() + i);
            
            const dateElement = document.createElement('div');
            dateElement.className = 'calendar-date';
            
            if (date.getMonth() !== month) {
                dateElement.classList.add('other-month');
            }
            
            if (date.toDateString() === new Date().toDateString()) {
                dateElement.classList.add('today');
            }
            
            if (date.toDateString() === selectedDate.toDateString()) {
                dateElement.classList.add('selected');
            }
            
            const dateNumber = document.createElement('div');
            dateNumber.className = 'date-number';
            dateNumber.textContent = date.getDate();
            
            const dateEvents = document.createElement('div');
            dateEvents.className = 'date-events';
            
            const dayEvents = getEventsForDate(date);
            dayEvents.forEach(event => {
                const eventEl = document.createElement('div');
                eventEl.className = 'date-event';
                eventEl.textContent = event.title;
                eventEl.title = `${event.title} - ${event.time}`;
                dateEvents.appendChild(eventEl);
            });
            
            dateElement.appendChild(dateNumber);
            dateElement.appendChild(dateEvents);
            
            dateElement.addEventListener('click', () => {
                document.querySelectorAll('.calendar-date').forEach(el => el.classList.remove('selected'));
                dateElement.classList.add('selected');
                selectedDate = new Date(date);
                loadEventsForDate(selectedDate);
            });
            
            calendarDates.appendChild(dateElement);
        }
    }

    function getEventsForDate(date) {
        const dateString = date.toDateString();
        return calendarEvents.filter(event => {
            const eventDate = new Date(event.datetime);
            return eventDate.toDateString() === dateString;
        });
    }

    function loadTodaysEvents() {
        loadEventsForDate(new Date());
    }

    function loadEventsForDate(date) {
        const events = getEventsForDate(date);
        eventsContainer.innerHTML = '';
        
        if (events.length === 0) {
            eventsContainer.innerHTML = '<p style="text-align: center; opacity: 0.6;">No events scheduled</p>';
            return;
        }
        
        events.forEach(event => {
            const eventEl = document.createElement('div');
            eventEl.className = 'event-item';
            
            const eventTime = new Date(event.datetime).toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit' 
            });
            
            eventEl.innerHTML = `
                <div class="event-time">${eventTime}</div>
                <div class="event-title">${event.title}</div>
                ${event.description ? `<div class="event-description">${event.description}</div>` : ''}
            `;
            
            eventEl.addEventListener('click', () => {
                if (confirm(`Delete event "${event.title}"?`)) {
                    deleteCalendarEvent(event.id);
                }
            });
            
            eventsContainer.appendChild(eventEl);
        });
    }

    function addCalendarEvent(title, datetime, description = '') {
        const event = {
            id: Date.now().toString(),
            title: title,
            datetime: datetime,
            description: description,
            created: new Date().toISOString()
        };
        
        calendarEvents.push(event);
        localStorage.setItem('cora_calendar_events', JSON.stringify(calendarEvents));
        renderCalendar();
        loadEventsForDate(selectedDate);
        updateTerminal(`Event added: "${title}" scheduled for ${new Date(datetime).toLocaleString()}`);
    }

    function deleteCalendarEvent(eventId) {
        calendarEvents = calendarEvents.filter(event => event.id !== eventId);
        localStorage.setItem('cora_calendar_events', JSON.stringify(calendarEvents));
        renderCalendar();
        loadEventsForDate(selectedDate);
        updateTerminal(`Event deleted from calendar.`);
    }

    // Calendar Event Listeners
    calendarPrevBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar();
    });

    calendarNextBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar();
    });

    calendarMonthView.addEventListener('click', () => {
        document.querySelectorAll('#calendar-view-controls button').forEach(btn => btn.classList.remove('active'));
        calendarMonthView.classList.add('active');
        currentView = 'month';
        renderCalendar();
    });

    calendarWeekView.addEventListener('click', () => {
        document.querySelectorAll('#calendar-view-controls button').forEach(btn => btn.classList.remove('active'));
        calendarWeekView.classList.add('active');
        currentView = 'week';
        // Week view implementation could be added here
    });

    calendarDayView.addEventListener('click', () => {
        document.querySelectorAll('#calendar-view-controls button').forEach(btn => btn.classList.remove('active'));
        calendarDayView.classList.add('active');
        currentView = 'day';
        // Day view implementation could be added here
    });

    addEventBtn.addEventListener('click', () => {
        const title = eventTitle.value.trim();
        const datetime = eventDatetime.value;
        const description = eventDescription.value.trim();
        
        if (!title || !datetime) {
            speak("Please provide both an event title and date time.", () => {
                if (isSessionActive) startRecognition();
            });
            return;
        }
        
        addCalendarEvent(title, datetime, description);
        
        // Clear form
        eventTitle.value = '';
        eventDatetime.value = '';
        eventDescription.value = '';
        
        speak(`Event "${title}" has been added to your calendar.`, () => {
            if (isSessionActive) startRecognition();
        });
    });

    // --- NEW: Enhanced Calendar Voice Functions ---
    function parseNaturalLanguageEvent(description) {
        const eventData = {
            title: '',
            datetime: '',
            description: ''
        };

        // Extract time patterns
        const timePatterns = {
            'at \\d{1,2}(:\\d{2})?(am|pm)': (match) => {
                const time = match.replace('at ', '');
                return convertTo24Hour(time);
            },
            '\\d{1,2}(:\\d{2})?(am|pm)': (match) => {
                return convertTo24Hour(match);
            },
            'noon': () => '12:00',
            'midnight': () => '00:00'
        };

        // Extract date patterns
        const datePatterns = {
            'today': () => new Date(),
            'tomorrow': () => {
                const date = new Date();
                date.setDate(date.getDate() + 1);
                return date;
            },
            'next week': () => {
                const date = new Date();
                date.setDate(date.getDate() + 7);
                return date;
            },
            '(monday|tuesday|wednesday|thursday|friday|saturday|sunday)': (match) => {
                const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
                const targetDay = days.indexOf(match.split(' ')[1].toLowerCase());
                const today = new Date();
                const daysUntilTarget = (targetDay - today.getDay() + 7) % 7 || 7;
                const targetDate = new Date();
                targetDate.setDate(today.getDate() + daysUntilTarget);
                return targetDate;
            }
        };

        let foundTime = '09:00'; // Default time
        let foundDate = new Date(); // Default to today

        // Parse time
        for (const [pattern, handler] of Object.entries(timePatterns)) {
            const regex = new RegExp(pattern, 'i');
            const match = description.match(regex);
            if (match) {
                foundTime = handler(match[0]);
                break;
            }
        }

        // Parse date
        for (const [pattern, handler] of Object.entries(datePatterns)) {
            const regex = new RegExp(pattern, 'i');
            const match = description.match(regex);
            if (match) {
                foundDate = handler(match[0]);
                break;
            }
        }

        // Extract title (remove time and date references)
        let title = description
            .replace(/\bat \d{1,2}(:\d{2})?(am|pm)\b/gi, '')
            .replace(/\b\d{1,2}(:\d{2})?(am|pm)\b/gi, '')
            .replace(/\b(today|tomorrow|next week|next \w+|monday|tuesday|wednesday|thursday|friday|saturday|sunday|noon|midnight)\b/gi, '')
            .replace(/\s+/g, ' ')
            .trim();

        if (!title) {
            title = 'Untitled Event';
        }

        // Combine date and time
        const eventDateTime = new Date(foundDate);
        const [hours, minutes] = foundTime.split(':');
        eventDateTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);

        eventData.title = title;
        eventData.datetime = eventDateTime.toISOString();
        eventData.description = `Created via voice command: "${description}"`;

        return eventData;
    }

    function convertTo24Hour(timeStr) {
        const match = timeStr.match(/(\d{1,2})(:\d{2})?\s*(am|pm)/i);
        if (!match) return '09:00';

        let hours = parseInt(match[1]);
        const minutes = match[2] ? match[2].substring(1) : '00';
        const period = match[3].toLowerCase();

        if (period === 'pm' && hours !== 12) {
            hours += 12;
        } else if (period === 'am' && hours === 12) {
            hours = 0;
        }

        return `${hours.toString().padStart(2, '0')}:${minutes}`;
    }

    async function createCalendarEventFromDescription(description) {
        try {
            const eventData = parseNaturalLanguageEvent(description);
            addCalendarEvent(eventData.title, eventData.datetime, eventData.description);
            
            const eventDate = new Date(eventData.datetime);
            const readableTime = eventDate.toLocaleDateString('en-US', { 
                weekday: 'long', 
                month: 'long', 
                day: 'numeric' 
            }) + ' at ' + eventDate.toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit' 
            });

            speak(`Event "${eventData.title}" has been scheduled for ${readableTime}.`, () => {
                if (isSessionActive) startRecognition();
            });

            return eventData;
        } catch (error) {
            console.error('Error creating calendar event:', error);
            speak("I'm sorry, I had trouble creating that calendar event. Please try again with more specific details.", () => {
                if (isSessionActive) startRecognition();
            });
        }
    }

    async function queryCalendarEvents(query) {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);
        const endOfWeek = new Date(today);
        endOfWeek.setDate(today.getDate() + 7);

        let filteredEvents = [];
        let responseText = '';

        if (query.includes('today')) {
            filteredEvents = getEventsForDate(today);
            responseText = filteredEvents.length > 0 ? 
                `You have ${filteredEvents.length} event${filteredEvents.length > 1 ? 's' : ''} today: ` :
                "You have no events scheduled for today.";
        } else if (query.includes('tomorrow')) {
            filteredEvents = getEventsForDate(tomorrow);
            responseText = filteredEvents.length > 0 ? 
                `You have ${filteredEvents.length} event${filteredEvents.length > 1 ? 's' : ''} tomorrow: ` :
                "You have no events scheduled for tomorrow.";
        } else if (query.includes('week') || query.includes('this week')) {
            filteredEvents = calendarEvents.filter(event => {
                const eventDate = new Date(event.datetime);
                return eventDate >= today && eventDate <= endOfWeek;
            });
            responseText = filteredEvents.length > 0 ? 
                `You have ${filteredEvents.length} event${filteredEvents.length > 1 ? 's' : ''} this week: ` :
                "You have no events scheduled for this week.";
        } else {
            // General search
            filteredEvents = calendarEvents.filter(event => 
                event.title.toLowerCase().includes(query.toLowerCase()) ||
                event.description.toLowerCase().includes(query.toLowerCase())
            );
            responseText = filteredEvents.length > 0 ? 
                `I found ${filteredEvents.length} matching event${filteredEvents.length > 1 ? 's' : ''}: ` :
                "I couldn't find any matching events.";
        }

        if (filteredEvents.length > 0) {
            const eventDescriptions = filteredEvents.map(event => {
                const eventDate = new Date(event.datetime);
                const timeStr = eventDate.toLocaleDateString('en-US', { 
                    weekday: 'short', 
                    month: 'short', 
                    day: 'numeric' 
                }) + ' at ' + eventDate.toLocaleTimeString('en-US', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                });
                return `${event.title} on ${timeStr}`;
            }).join(', ');

            responseText += eventDescriptions;
        }

        speak(responseText, () => {
            if (isSessionActive) startRecognition();
        });

        return filteredEvents;
    }

    function cancelCalendarEventByIdentifier(identifier) {
        const matchingEvents = calendarEvents.filter(event => 
            event.title.toLowerCase().includes(identifier.toLowerCase()) ||
            event.description.toLowerCase().includes(identifier.toLowerCase())
        );

        if (matchingEvents.length === 0) {
            speak(`I couldn't find any events matching "${identifier}".`, () => {
                if (isSessionActive) startRecognition();
            });
            return;
        }

        if (matchingEvents.length === 1) {
            deleteCalendarEvent(matchingEvents[0].id);
            speak(`I've cancelled your "${matchingEvents[0].title}" event.`, () => {
                if (isSessionActive) startRecognition();
            });
        } else {
            const eventList = matchingEvents.map(event => event.title).join(', ');
            speak(`I found multiple events matching "${identifier}": ${eventList}. Please be more specific about which event to cancel.`, () => {
                if (isSessionActive) startRecognition();
            });
        }
    }

    // Initialize calendar with current date
    setTimeout(() => {
        renderCalendar();
    }, 100);
});