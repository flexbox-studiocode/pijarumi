// These are offline dashboard patches, not an email-sending service.
// Never embed SMTP passwords, API keys, tokens or recipient addresses here.
const condition='or (eq .RedirectTo "https://pijarumi.flexbox.web.id/") (eq .RedirectTo "https://l51sthuqypfjehjz8k1jbvio.217.216.146.40.sslip.io/")';
const branch=(pijarumi,existing)=>'{{ if '+condition+' }}'+pijarumi+'{{ else }}'+existing+'{{ end }}';
const subjects={confirmation:'Verifikasi emailmu untuk mulai memakai '+branch('Pijarumi','SakuPintar'),recovery:branch('Pulihkan kata sandi Pijarumi','Reset your password')};
function confirmation(source){
 if(typeof source!=='string'||!source.includes('{{ .ConfirmationURL }}'))throw Error('Supply the current confirmation template without live tokens.');
 if(source.includes(condition))return source;
 return source.replace(/\r\n/g,'\n')
  .replaceAll('SakuPintar',branch('Pijarumi','SakuPintar'))
  .replace('https://saku-pintar-scc-fix.vercel.app/icons/icon-192.png',branch('https://pijarumi.flexbox.web.id/icons/icon-192.png','https://saku-pintar-scc-fix.vercel.app/icons/icon-192.png'))
  .replace('Catat uangmu. Rencanakan tabunganmu.',branch('Belajar bahasa Inggris bersama Lumi.','Catat uangmu. Rencanakan tabunganmu.'))
  .replace(/Catat pemasukan dan pengeluaran, pantau tabungan,\s+lalu unduh rekap keuanganmu\./,branch('Baca materi bahasa Inggris, berlatih soal, dan ikuti petualangan bersama Lumi.','Catat pemasukan dan pengeluaran, pantau tabungan, lalu unduh rekap keuanganmu.'));
}
module.exports={condition,branch,subjects,confirmation};
