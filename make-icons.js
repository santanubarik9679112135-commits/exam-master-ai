const fs = require('fs');
fs.mkdirSync('public/icons', { recursive: true });
const pngBuffer = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAMAAAADAQMAAAACzu7vAAAABlBMVEUAAAD///+l2Z/dAAAACXBIWXMAAA7DAAAOwwHHb6hkAAAANElEQVRIx2NgGAWjYBSMglEwCkYBSw4wMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMABNqwLBPp39HAAAAABJRU5ErkJggg==', 'base64');
fs.writeFileSync('public/icons/icon-192.png', pngBuffer);
fs.writeFileSync('public/icons/icon-512.png', pngBuffer);
console.log('Icons generated successfully');
