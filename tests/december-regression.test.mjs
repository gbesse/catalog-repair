import test from 'node:test';
import assert from 'node:assert/strict';
import {importCatalog} from '../src/index.mjs';
test('UTF-8 bound applies before parsing CSV',async()=>{
 await assert.rejects(importCatalog('é'.repeat(1_000_001)),/CSV too large/);
 const imported=await importCatalog('ID,Name,Categories\n1,Fixture,Hardware');
 assert.equal(imported.document.rows.length,1);
});
