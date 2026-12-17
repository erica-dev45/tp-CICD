import {test} from 'node:test';
import assert from 'node:assert/strict';
import {titre, bulletin} from './bulletin.mjs';

test('le titre du bulletin est affiche', ()=>{
    assert.equal(titre(), 'Bulletin du Campus');
});

test('le Bulletin annonce un atelier Git',()=>{
    assert.match(bulletin(), /Atelier Git -14 h/);
});
