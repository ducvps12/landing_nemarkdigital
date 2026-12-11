const fs = require('fs');
const content = fs.readFileSync('components/common/modal/LiveWebsiteSimulator.tsx', 'utf8');
const lines = content.split('\n');

for (let i = 2719; i < 5330 && i < lines.length; i++) {
    const line = lines[i];
    if (line.includes('isMobileView')) {
        console.log('Line ' + (i + 1) + ': ' + line.trim());
    }
}
