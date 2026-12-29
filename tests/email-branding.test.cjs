const {test}=require('node:test'),assert=require('node:assert/strict'),patch=require('../ops/email-template-patches.cjs');
test('email branding patch preserves link variables, fallback app and exact origins',()=>{
 const source='<title>SakuPintar</title><img src="https://saku-pintar-scc-fix.vercel.app/icons/icon-192.png"><p>Catat uangmu. Rencanakan tabunganmu.</p><p>Catat pemasukan dan pengeluaran, pantau tabungan,\n lalu unduh rekap keuanganmu.</p><a href="{{ .ConfirmationURL }}">Verify</a>';
 const output=patch.confirmation(source);assert.ok(output.includes(patch.branch('Pijarumi','SakuPintar')));assert.ok(output.includes('Belajar bahasa Inggris bersama Lumi.'));assert.ok(output.includes('Baca materi bahasa Inggris'));assert.equal(output.split('{{ .ConfirmationURL }}').length,2);assert.ok(output.includes('https://saku-pintar-scc-fix.vercel.app/icons/icon-192.png'));assert.equal(patch.confirmation(output),output);assert.throws(()=>patch.confirmation('<p>missing link</p>'));
 assert.ok(patch.subjects.confirmation.includes('Pijarumi'));assert.ok(patch.subjects.recovery.includes('Reset your password'));assert.ok(!patch.condition.includes('.Data'));
});
