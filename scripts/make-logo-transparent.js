const sharp = require('sharp');
const path = require('path');

const logoPath = path.join(__dirname, '../assets/img/logo.png');
const splashPath = path.join(__dirname, '../assets/splash.png');

function makeTransparent(imagePath) {
  return sharp(imagePath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
    .then(({ data, info }) => {
      const { width, height, channels } = info;
      const isWhiteText = (r, g, b) => r >= 240 && g >= 240 && b >= 240;

      for (let i = 0; i < data.length; i += channels) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        if (!isWhiteText(r, g, b)) {
          data[i + 3] = 0;
        }
      }

      return sharp(data, { raw: { width, height, channels } })
        .png()
        .toFile(imagePath);
    })
    .then(() => {
      console.log('Saved with transparent background:', imagePath);
    });
}

async function main() {
  await makeTransparent(logoPath);
  await makeTransparent(splashPath);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
