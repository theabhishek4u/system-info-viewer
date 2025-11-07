document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const startBtn = document.getElementById('startBtn');
    const loadingScreen = document.getElementById('loadingScreen');
    const appContainer = document.getElementById('appContainer');
    const progressBar = document.getElementById('progressBar');
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;
    
    // Check for saved user preference
    if (localStorage.getItem('darkMode') === 'enabled') {
        body.classList.add('dark-mode');
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    // Start button click handler
    startBtn.addEventListener('click', function() {
        // Show loading screen
        loadingScreen.classList.add('active');
        
        // Simulate loading progress
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 10;
            if (progress > 100) progress = 100;
            progressBar.style.width = `${progress}%`;
            
            if (progress === 100) {
                clearInterval(interval);
                
                // Hide loading screen after a short delay
                setTimeout(() => {
                    loadingScreen.classList.remove('active');
                    
                    // Show the app container
                    appContainer.style.display = 'block';
                    
                    // Initialize the app
                    initializeApp();
                }, 500);
            }
        }, 200);
    });
    
    // Dark mode toggle
    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDarkMode = body.classList.contains('dark-mode');
        
        if (isDarkMode) {
            darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('darkMode', 'enabled');
        } else {
            darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('darkMode', 'disabled');
        }
    });
    
    function initializeApp() {
        // Refresh button
        const refreshBtn = document.getElementById('refreshBtn');
        refreshBtn.addEventListener('click', updateAllInfo);

        // Get location button
        const getLocationBtn = document.getElementById('getLocationBtn');
        getLocationBtn.addEventListener('click', getGeolocation);

        // Initial update
        updateAllInfo();
        startClock();

        // Update network status in real-time
        window.addEventListener('online', updateNetworkStatus);
        window.addEventListener('offline', updateNetworkStatus);
    }

    function updateAllInfo() {
        updateSystemInfo();
        updateBrowserInfo();
        updatePerformanceInfo();
        updateNetworkInfo();
        updateScreenInfo();
        updateLocationInfo();
    }

    function updateSystemInfo() {
        // Platform and CPU info
        document.getElementById('platform').textContent = navigator.platform || 'Not available';
        document.getElementById('userAgent').textContent = navigator.userAgent || 'Not available';
        
        // Hardware concurrency (logical CPU cores)
        const logicalCores = navigator.hardwareConcurrency || 'Not available';
        document.getElementById('logicalCores').textContent = logicalCores;
        
        // Device memory (in GB)
        const deviceMemory = navigator.deviceMemory || 'Not available';
        document.getElementById('deviceMemory').textContent = deviceMemory !== 'Not available' ? `${deviceMemory} GB` : deviceMemory;
        
        // Max touch points
        document.getElementById('maxTouchPoints').textContent = navigator.maxTouchPoints || 'Not available';
    }

    function updateBrowserInfo() {
        // Parse user agent to get browser name and version
        const userAgent = navigator.userAgent;
        let browserName = 'Unknown';
        let browserVersion = 'Unknown';
        
        // Detect browser
        if (userAgent.indexOf('Firefox') > -1) {
            browserName = 'Firefox';
            browserVersion = userAgent.match(/Firefox\/([0-9.]+)/)[1];
        } else if (userAgent.indexOf('SamsungBrowser') > -1) {
            browserName = 'Samsung Browser';
            browserVersion = userAgent.match(/SamsungBrowser\/([0-9.]+)/)[1];
        } else if (userAgent.indexOf('Opera') > -1 || userAgent.indexOf('OPR') > -1) {
            browserName = 'Opera';
            browserVersion = userAgent.match(/(?:Opera|OPR)\/([0-9.]+)/)[1];
        } else if (userAgent.indexOf('Trident') > -1) {
            browserName = 'Internet Explorer';
            browserVersion = userAgent.match(/rv:([0-9.]+)/)[1];
        } else if (userAgent.indexOf('Edge') > -1) {
            browserName = 'Microsoft Edge';
            browserVersion = userAgent.match(/Edge\/([0-9.]+)/)[1];
        } else if (userAgent.indexOf('Chrome') > -1) {
            browserName = 'Google Chrome';
            browserVersion = userAgent.match(/Chrome\/([0-9.]+)/)[1];
        } else if (userAgent.indexOf('Safari') > -1) {
            browserName = 'Safari';
            browserVersion = userAgent.match(/Version\/([0-9.]+)/)[1];
        }
        
        document.getElementById('browserName').textContent = browserName;
        document.getElementById('browserVersion').textContent = browserVersion;
        
        // Cookies enabled
        document.getElementById('cookiesEnabled').textContent = navigator.cookieEnabled ? 'Yes' : 'No';
        
        // Online status
        updateNetworkStatus();
        
        // Language
        document.getElementById('language').textContent = navigator.language || 'Not available';
    }

    function updatePerformanceInfo() {
        // CPU cores (same as logical cores)
        const logicalCores = navigator.hardwareConcurrency || 'Not available';
        document.getElementById('cpuCores').textContent = logicalCores;
        
        // RAM usage (simulated as browsers don't provide direct RAM info)
        simulateRAMUsage();
        
        // Battery status
        if ('getBattery' in navigator) {
            navigator.getBattery().then(battery => {
                updateBatteryStatus(battery);
                
                // Add event listeners for battery changes
                battery.addEventListener('chargingchange', () => updateBatteryStatus(battery));
                battery.addEventListener('levelchange', () => updateBatteryStatus(battery));
            });
        } else {
            document.getElementById('batteryStatus').textContent = 'API not available';
            document.getElementById('batteryPercent').textContent = 'N/A';
            document.getElementById('batteryContainer').style.display = 'none';
        }
    }

    function simulateRAMUsage() {
        // Since browsers don't provide direct RAM usage, we'll simulate it
        const totalRAM = navigator.deviceMemory * 1024 || 8192; // in MB (default to 8GB if not available)
        const usedRAM = Math.floor(Math.random() * totalRAM * 0.7 + totalRAM * 0.3); // Random between 30%-100%
        const ramPercent = Math.round((usedRAM / totalRAM) * 100);
        
        document.getElementById('ramUsage').textContent = `${usedRAM} MB / ${totalRAM} MB`;
        document.getElementById('ramPercent').textContent = `${ramPercent}%`;
        
        const ramProgress = document.getElementById('ramProgress');
        ramProgress.style.width = `${ramPercent}%`;
        
        // Change color based on usage
        if (ramPercent > 80) {
            ramProgress.style.background = 'linear-gradient(90deg, var(--danger-color), #ff6b6b)';
        } else if (ramPercent > 60) {
            ramProgress.style.background = 'linear-gradient(90deg, var(--warning-color), #ff922b)';
        } else {
            ramProgress.style.background = 'linear-gradient(90deg, var(--primary-color), var(--accent-color))';
        }
    }

    function updateBatteryStatus(battery) {
        const batteryPercent = Math.round(battery.level * 100);
        let status = '';
        
        if (battery.charging) {
            status = `Charging (${batteryPercent}%)`;
            if (battery.level === 1) status = 'Fully charged';
        } else {
            status = `${batteryPercent}% remaining`;
            // Estimate time remaining
            if (battery.dischargingTime !== Infinity) {
                const hours = Math.floor(battery.dischargingTime / 3600);
                const minutes = Math.floor((battery.dischargingTime % 3600) / 60);
                status += `, ~${hours}h ${minutes}m remaining`;
            }
        }
        
        document.getElementById('batteryStatus').textContent = status;
        document.getElementById('batteryPercent').textContent = `${batteryPercent}%`;
        
        const batteryLevel = document.getElementById('batteryLevel');
        batteryLevel.style.width = `${batteryPercent}%`;
        
        // Change color based on battery level
        if (batteryPercent <= 20) {
            batteryLevel.style.background = 'var(--danger-color)';
        } else if (batteryPercent <= 50) {
            batteryLevel.style.background = 'var(--warning-color)';
        } else {
            batteryLevel.style.background = 'var(--success-color)';
        }
    }

    function updateNetworkInfo() {
        const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        
        if (connection) {
            document.getElementById('connectionType').textContent = connection.type || 'Unknown';
            document.getElementById('effectiveType').textContent = connection.effectiveType || 'Unknown';
            document.getElementById('downlink').textContent = connection.downlink ? `${connection.downlink} Mbps` : 'Unknown';
            document.getElementById('rtt').textContent = connection.rtt ? `${connection.rtt} ms` : 'Unknown';
            document.getElementById('saveData').textContent = connection.saveData ? 'Enabled' : 'Disabled';
            
            // Add event listener for connection changes
            connection.addEventListener('change', updateNetworkInfo);
        } else {
            document.getElementById('connectionType').textContent = 'API not available';
            document.getElementById('effectiveType').textContent = 'N/A';
            document.getElementById('downlink').textContent = 'N/A';
            document.getElementById('rtt').textContent = 'N/A';
            document.getElementById('saveData').textContent = 'N/A';
        }
        
        updateNetworkStatus();
    }

    function updateNetworkStatus() {
        const isOnline = navigator.onLine;
        const networkIcon = document.getElementById('networkIcon');
        const onlineStatus = document.getElementById('onlineStatus');
        
        if (isOnline) {
            onlineStatus.textContent = 'Online';
            onlineStatus.style.color = 'var(--success-color)';
            networkIcon.className = 'fas fa-circle network-icon';
            networkIcon.style.color = 'var(--success-color)';
        } else {
            onlineStatus.textContent = 'Offline';
            onlineStatus.style.color = 'var(--danger-color)';
            networkIcon.className = 'fas fa-circle network-icon pulse';
            networkIcon.style.color = 'var(--danger-color)';
        }
    }

    function updateScreenInfo() {
        // Screen resolution
        const width = window.screen.width;
        const height = window.screen.height;
        document.getElementById('screenResolution').textContent = `${width} × ${height} pixels`;
        
        // Color depth
        document.getElementById('colorDepth').textContent = `${window.screen.colorDepth} bit`;
        
        // Orientation
        let orientation = 'Portrait';
        if (window.screen.orientation) {
            orientation = window.screen.orientation.type.includes('landscape') ? 'Landscape' : 'Portrait';
        } else if (window.innerWidth > window.innerHeight) {
            orientation = 'Landscape';
        }
        document.getElementById('orientation').textContent = orientation;
        
        // Pixel ratio
        document.getElementById('pixelRatio').textContent = window.devicePixelRatio || '1';
        
        // Viewport size
        document.getElementById('viewportSize').textContent = `${window.innerWidth} × ${window.innerHeight} pixels`;
        
        // Add event listeners for changes
        window.addEventListener('resize', () => {
            document.getElementById('viewportSize').textContent = `${window.innerWidth} × ${window.innerHeight} pixels`;
            
            // Update orientation if changed
            let newOrientation = 'Portrait';
            if (window.screen.orientation) {
                newOrientation = window.screen.orientation.type.includes('landscape') ? 'Landscape' : 'Portrait';
            } else if (window.innerWidth > window.innerHeight) {
                newOrientation = 'Landscape';
            }
            
            if (newOrientation !== orientation) {
                orientation = newOrientation;
                document.getElementById('orientation').textContent = orientation;
            }
        });
        
        if (window.screen.orientation) {
            window.screen.orientation.addEventListener('change', () => {
                const newOrientation = window.screen.orientation.type.includes('landscape') ? 'Landscape' : 'Portrait';
                document.getElementById('orientation').textContent = newOrientation;
            });
        }
    }

    function updateLocationInfo() {
        // Timezone
        document.getElementById('timezone').textContent = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Not available';
        
        // Update clock continuously
        startClock();
        
        // IP address (simulated as this requires a backend service)
        simulateIPAddress();
    }

    function startClock() {
        updateClock();
        setInterval(updateClock, 1000);
    }

    function updateClock() {
        const now = new Date();
        const timeString = now.toLocaleTimeString();
        const dateString = now.toLocaleDateString();
        document.getElementById('localTime').textContent = `${dateString} ${timeString}`;
    }

    function simulateIPAddress() {
        // In a real app, you would call an IP API service
        // This is a simulated response
        const fakeIPs = [
            '192.168.1.1',
            '10.0.0.1',
            '172.16.0.1',
            '203.0.113.42',
            '198.51.100.1'
        ];
        
        const randomIP = fakeIPs[Math.floor(Math.random() * fakeIPs.length)];
        document.getElementById('ipAddress').textContent = randomIP;
    }

    function getGeolocation() {
        const geolocationElement = document.getElementById('geolocation');
        const button = document.getElementById('getLocationBtn');
        
        if (!navigator.geolocation) {
            geolocationElement.textContent = 'Geolocation is not supported by this browser.';
            return;
        }
        
        geolocationElement.textContent = 'Detecting location...';
        button.disabled = true;
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Detecting...';
        
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const latitude = position.coords.latitude.toFixed(6);
                const longitude = position.coords.longitude.toFixed(6);
                const accuracy = Math.round(position.coords.accuracy);
                
                geolocationElement.innerHTML = `
                    <span>Lat: ${latitude}°, Long: ${longitude}°</span><br>
                    <small>(Accuracy: ~${accuracy} meters)</small>
                `;
                
                button.disabled = false;
                button.innerHTML = '<i class="fas fa-location-arrow"></i> Get Location';
            },
            (error) => {
                let errorMessage = 'Error getting location: ';
                switch(error.code) {
                    case error.PERMISSION_DENIED:
                        errorMessage += 'User denied the request for Geolocation.';
                        break;
                    case error.POSITION_UNAVAILABLE:
                        errorMessage += 'Location information is unavailable.';
                        break;
                    case error.TIMEOUT:
                        errorMessage += 'The request to get user location timed out.';
                        break;
                    case error.UNKNOWN_ERROR:
                        errorMessage += 'An unknown error occurred.';
                        break;
                }
                
                geolocationElement.textContent = errorMessage;
                button.disabled = false;
                button.innerHTML = '<i class="fas fa-location-arrow"></i> Get Location';
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    }
});