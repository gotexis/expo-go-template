import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

export async function generatePdf(title, htmlContent) {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; padding: 40px; color: #1A1A1A; }
        h1 { color: #C5A572; border-bottom: 2px solid #C5A572; padding-bottom: 10px; }
        h2 { color: #A8884D; margin-top: 24px; }
        .field { margin: 8px 0; }
        .label { font-weight: 600; color: #666; }
        .value { margin-left: 8px; }
        .signature { margin-top: 20px; border-top: 1px solid #E0E0E0; padding-top: 10px; }
        .signature img { max-width: 300px; max-height: 150px; }
        table { width: 100%; border-collapse: collapse; margin: 16px 0; }
        td, th { border: 1px solid #E0E0E0; padding: 8px; text-align: left; }
        th { background: #FAFAFA; color: #666; }
        .footer { margin-top: 40px; font-size: 12px; color: #999; text-align: center; }
      </style>
    </head>
    <body>
      <h1>${title}</h1>
      ${htmlContent}
      <div class="footer">Generated on ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}</div>
    </body>
    </html>
  `;

  const { uri } = await Print.printToFileAsync({ html });
  return uri;
}

export async function sharePdf(uri) {
  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(uri, { mimeType: 'application/pdf', UTI: 'com.adobe.pdf' });
  }
}

export function fieldHtml(label, value) {
  if (!value) return '';
  return `<div class="field"><span class="label">${label}:</span> <span class="value">${value}</span></div>`;
}

export function signatureHtml(signatureBase64) {
  if (!signatureBase64) return '';
  return `<div class="signature"><p class="label">Signature:</p><img src="${signatureBase64}" /></div>`;
}
