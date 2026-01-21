// CSV Master - Common JavaScript Functions
// Light Mode Only - Clean & Simple

// ===== DRAG & DROP =====
function initDragAndDrop(uploadAreaId, fileInputId, handleFileCallback) {
    const uploadArea = document.getElementById(uploadAreaId);
    const fileInput = document.getElementById(fileInputId);

    if (!uploadArea || !fileInput) return;

    // Prevent default drag behaviors
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, preventDefaults, false);
        document.body.addEventListener(eventName, preventDefaults, false);
    });

    // Highlight drop area
    ['dragenter', 'dragover'].forEach(eventName => {
        uploadArea.addEventListener(eventName, () => {
            uploadArea.classList.add('drag-over');
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, () => {
            uploadArea.classList.remove('drag-over');
        }, false);
    });

    // Handle dropped files
    uploadArea.addEventListener('drop', (e) => {
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileCallback(files[0]);
        }
    }, false);
}

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

// ===== MESSAGES =====
function showMessage(type, title, message, suggestions = []) {
    // Remove existing messages
    const existing = document.querySelector('.message-container');
    if (existing) existing.remove();

    const icons = {
        error: '❌',
        success: '✅',
        warning: '⚠️',
        info: 'ℹ️'
    };

    const messageDiv = document.createElement('div');
    messageDiv.className = 'message-container animate-fade-in';
    messageDiv.innerHTML = `
        <div class="message message-${type}">
            <span class="message-icon">${icons[type]}</span>
            <div class="message-content">
                <strong>${title}</strong>
                <p>${message}</p>
                ${suggestions.length ? `
                    <div class="message-suggestions">
                        <p><strong>Suggestions:</strong></p>
                        <ul>
                            ${suggestions.map(s => `<li>${s}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}
            </div>
            <button class="message-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;

    const container = document.querySelector('.container');
    if (container) {
        container.insertBefore(messageDiv, container.firstChild);
    }

    // Auto-remove after 8 seconds
    setTimeout(() => {
        if (messageDiv.parentElement) {
            messageDiv.classList.add('fade-out');
            setTimeout(() => messageDiv.remove(), 300);
        }
    }, 8000);
}

// ===== PROGRESS INDICATORS =====
function showProgress(message = 'Processing...') {
    let progressDiv = document.getElementById('progress-indicator');

    if (!progressDiv) {
        progressDiv = document.createElement('div');
        progressDiv.id = 'progress-indicator';
        progressDiv.className = 'progress-indicator animate-fade-in';
        document.querySelector('.container')?.appendChild(progressDiv);
    }

    progressDiv.innerHTML = `
        <div class="progress-content">
            <div class="loading-spinner"></div>
            <p>${message}</p>
        </div>
    `;
    progressDiv.style.display = 'block';
}

function updateProgress(message) {
    const progressDiv = document.getElementById('progress-indicator');
    if (progressDiv) {
        const p = progressDiv.querySelector('p');
        if (p) p.textContent = message;
    }
}

function hideProgress() {
    const progressDiv = document.getElementById('progress-indicator');
    if (progressDiv) {
        progressDiv.classList.add('fade-out');
        setTimeout(() => {
            progressDiv.style.display = 'none';
            progressDiv.classList.remove('fade-out');
        }, 300);
    }
}

// ===== FILE VALIDATION =====
function validateCSVFile(file) {
    const errors = [];
    const suggestions = [];

    // Check file type
    if (!file.name.toLowerCase().endsWith('.csv')) {
        errors.push('File must be a CSV file');
        suggestions.push('Make sure your file has a .csv extension');
    }

    // Check file size (warn if > 50MB)
    const maxSize = 50 * 1024 * 1024; // 50MB
    if (file.size > maxSize) {
        errors.push('File is very large and may take time to process');
        suggestions.push('Consider splitting the file first using our CSV Splitter tool');
    }

    // Check if file is empty
    if (file.size === 0) {
        errors.push('File appears to be empty');
        suggestions.push('Make sure the file contains data');
    }

    return { valid: errors.length === 0, errors, suggestions };
}

// ===== SAMPLE DATA =====
const SAMPLE_DATA = {
    viewer: `Name,Email,Age,City,Department
John Doe,john.doe@example.com,30,New York,Engineering
Jane Smith,jane.smith@example.com,28,San Francisco,Marketing
Bob Johnson,bob.johnson@example.com,35,Chicago,Sales
Alice Williams,alice.williams@example.com,32,Boston,Engineering
Charlie Brown,charlie.brown@example.com,29,Seattle,Design
Diana Prince,diana.prince@example.com,31,Los Angeles,Product
Eve Davis,eve.davis@example.com,27,Austin,Marketing
Frank Miller,frank.miller@example.com,33,Denver,Engineering
Grace Lee,grace.lee@example.com,26,Portland,Design
Henry Wilson,henry.wilson@example.com,34,Miami,Sales
Ivy Chen,ivy.chen@example.com,30,Phoenix,Engineering
Jack Taylor,jack.taylor@example.com,29,Atlanta,Marketing
Kate Anderson,kate.anderson@example.com,31,Dallas,Product
Leo Martinez,leo.martinez@example.com,28,Houston,Sales
Maya Patel,maya.patel@example.com,32,San Diego,Engineering`,

    extractor: `Product,Category,Price,Stock,Supplier,SKU
Laptop Pro 15,Electronics,1299.99,45,TechCorp,LP15-001
Wireless Mouse,Accessories,29.99,230,GadgetCo,WM-002
USB-C Cable,Accessories,12.99,500,CablePlus,UC-003
Monitor 27",Electronics,399.99,67,ScreenTech,M27-004
Keyboard Mechanical,Accessories,89.99,120,TypeMaster,KM-005
Webcam HD,Electronics,79.99,85,VisionPro,WH-006
Desk Lamp LED,Furniture,45.99,150,LightCo,DL-007
Office Chair,Furniture,249.99,32,ComfortSeats,OC-008
Standing Desk,Furniture,599.99,18,DeskPro,SD-009
Headphones Wireless,Electronics,149.99,95,AudioMax,HW-010
Phone Stand,Accessories,19.99,200,HoldIt,PS-011
Cable Organizer,Accessories,14.99,300,TidyTech,CO-012
External SSD 1TB,Electronics,129.99,75,StoragePro,ES-013
Laptop Sleeve,Accessories,24.99,180,ProtectIt,LS-014
Desk Mat,Accessories,34.99,140,SurfacePro,DM-015`,

    splitter: generateLargeSampleData(100),

    converter: `ID,Name,Category,Value,Status
1,Project Alpha,Development,15000,Active
2,Project Beta,Marketing,8500,Active
3,Project Gamma,Research,12000,Pending
4,Project Delta,Development,20000,Active
5,Project Epsilon,Design,9500,Completed
6,Project Zeta,Marketing,11000,Active
7,Project Eta,Research,7500,Pending
8,Project Theta,Development,18000,Active
9,Project Iota,Design,13500,Completed
10,Project Kappa,Marketing,10000,Active`
};

function generateLargeSampleData(rows) {
    const names = ['John', 'Jane', 'Bob', 'Alice', 'Charlie', 'Diana', 'Eve', 'Frank'];
    const cities = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia'];
    const departments = ['Sales', 'Engineering', 'Marketing', 'HR', 'Finance'];

    let csv = 'ID,Name,Email,Age,City,Department,Salary\n';

    for (let i = 1; i <= rows; i++) {
        const name = names[Math.floor(Math.random() * names.length)];
        const city = cities[Math.floor(Math.random() * cities.length)];
        const dept = departments[Math.floor(Math.random() * departments.length)];
        const age = 25 + Math.floor(Math.random() * 20);
        const salary = 50000 + Math.floor(Math.random() * 100000);

        csv += `${i},${name} ${i},${name.toLowerCase()}${i}@example.com,${age},${city},${dept},${salary}\n`;
    }

    return csv;
}

function loadSampleData(toolName, callback) {
    showProgress('Loading sample data...');

    setTimeout(() => {
        const csvText = SAMPLE_DATA[toolName];
        if (!csvText) {
            hideProgress();
            showMessage('error', 'Error', 'Sample data not available for this tool');
            return;
        }

        Papa.parse(csvText, {
            header: true,
            skipEmptyLines: true,
            complete: function (results) {
                hideProgress();
                showMessage('success', 'Sample Data Loaded', 'You can now explore the tool with sample data');
                callback(results.data, 'sample-data.csv');
            },
            error: function (error) {
                hideProgress();
                showMessage('error', 'Error Loading Sample Data', error.message);
            }
        });
    }, 500); // Small delay to show progress indicator
}

// ===== UTILITY FUNCTIONS =====
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
